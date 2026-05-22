import { Router } from "express";
import { db } from "@workspace/db";
import { leadsTable, leadNotesTable } from "@workspace/db";
import { eq, desc, count } from "drizzle-orm";
import { z } from "zod";
import { adminAuthMiddleware } from "../middleware/adminAuth";

const router = Router();

const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_WINDOW = 5 * 60 * 1000;

const leadSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  country: z.string().max(100).optional(),
  currentStatus: z.string().max(100).optional(),
  businessActivity: z.string().max(500).optional(),
  revenueRange: z.string().max(100).optional(),
  countriesOfOperation: z.string().max(500).optional(),
  objectives: z.array(z.string()).default([]),
  timeline: z.string().max(100).optional(),
  budgetRange: z.string().max(100).optional(),
  message: z.string().max(5000).optional(),
  consent: z.boolean().refine(v => v === true),
  honeypot: z.string().max(0).optional().default(""),
});

// ─── PUBLIC: Submit lead ────────────────────────────────────────────────────
router.post("/leads", async (req, res) => {
  try {
    const body = req.body;

    if (body.honeypot && body.honeypot.length > 0) {
      return res.json({ success: true, leadId: "spam" });
    }

    const now = Date.now();
    const lastSubmission = rateLimitMap.get(body.email);
    if (lastSubmission && now - lastSubmission < RATE_LIMIT_WINDOW) {
      return res.status(429).json({ error: "Soumission trop fréquente. Veuillez réessayer dans quelques minutes." });
    }

    const validated = leadSchema.parse(body);
    rateLimitMap.set(validated.email, now);

    for (const [key, timestamp] of rateLimitMap.entries()) {
      if (now - timestamp > RATE_LIMIT_WINDOW) rateLimitMap.delete(key);
    }

    const ip = req.headers["x-forwarded-for"] as string || req.headers["x-real-ip"] as string || "unknown";
    const ipHash = Buffer.from(ip).toString("base64").slice(0, 64);

    const [lead] = await db.insert(leadsTable).values({
      firstName: validated.firstName,
      lastName: validated.lastName,
      email: validated.email,
      phone: validated.phone,
      country: validated.country,
      currentStatus: validated.currentStatus,
      businessActivity: validated.businessActivity,
      revenueRange: validated.revenueRange,
      countriesOfOperation: validated.countriesOfOperation,
      objectives: JSON.stringify(validated.objectives),
      timeline: validated.timeline,
      budgetRange: validated.budgetRange,
      message: validated.message,
      consent: validated.consent,
      ipHash,
    }).returning();

    return res.json({ success: true, leadId: lead.id });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Données invalides", details: error.issues });
    }
    req.log.error({ error }, "Error creating lead");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

// ─── ADMIN: List / detail leads (protected) ────────────────────────────────
router.get("/admin/leads", adminAuthMiddleware, async (req, res) => {
  try {
    const action = req.query.action as string;
    const leadId = req.query.leadId as string;

    if (action === "notes" && leadId) {
      const notes = await db.select().from(leadNotesTable)
        .where(eq(leadNotesTable.leadId, leadId))
        .orderBy(desc(leadNotesTable.createdAt));
      return res.json({ notes });
    }

    if (action === "detail" && leadId) {
      const leads = await db.select().from(leadsTable).where(eq(leadsTable.id, leadId));
      if (!leads.length) return res.status(404).json({ error: "Lead introuvable" });
      const notes = await db.select().from(leadNotesTable)
        .where(eq(leadNotesTable.leadId, leadId))
        .orderBy(desc(leadNotesTable.createdAt));
      return res.json({ lead: { ...leads[0], notes } });
    }

    const status = req.query.status as string;
    const limit = parseInt(req.query.limit as string || "50");
    const offset = parseInt(req.query.offset as string || "0");

    let leads;
    let total;

    if (status && status !== "all") {
      leads = await db.select().from(leadsTable)
        .where(eq(leadsTable.status, status))
        .orderBy(desc(leadsTable.createdAt))
        .limit(limit).offset(offset);
      const [{ value }] = await db.select({ value: count() }).from(leadsTable).where(eq(leadsTable.status, status));
      total = value;
    } else {
      leads = await db.select().from(leadsTable)
        .orderBy(desc(leadsTable.createdAt))
        .limit(limit).offset(offset);
      const [{ value }] = await db.select({ value: count() }).from(leadsTable);
      total = value;
    }

    return res.json({ leads, total });
  } catch (error) {
    req.log.error({ error }, "Error fetching leads");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

// ─── ADMIN: Update lead status (protected) ─────────────────────────────────
router.put("/admin/leads", adminAuthMiddleware, async (req, res) => {
  try {
    const body = req.body;
    if (!body.id) return res.status(400).json({ error: "ID requis" });

    const { id, ...updateData } = body;
    const allowedFields = ["status", "firstName", "lastName", "email", "phone", "country",
      "currentStatus", "businessActivity", "revenueRange", "countriesOfOperation",
      "objectives", "timeline", "budgetRange", "message"];

    const cleanData: Record<string, unknown> = {};
    for (const key of allowedFields) {
      if (key in updateData) cleanData[key] = updateData[key];
    }

    const [lead] = await db.update(leadsTable).set(cleanData).where(eq(leadsTable.id, id)).returning();
    return res.json({ success: true, lead });
  } catch (error) {
    req.log.error({ error }, "Error updating lead");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

// ─── ADMIN: Add note to lead (protected) ───────────────────────────────────
router.post("/admin/leads", adminAuthMiddleware, async (req, res) => {
  try {
    const action = req.query.action as string;

    if (action === "add-note") {
      const { leadId, content } = req.body;
      if (!leadId || !content) return res.status(400).json({ error: "leadId et content requis" });

      const [note] = await db.insert(leadNotesTable).values({ leadId, content }).returning();
      return res.json({ success: true, note });
    }

    return res.status(400).json({ error: "Action non reconnue" });
  } catch (error) {
    req.log.error({ error }, "Error in admin leads POST");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
