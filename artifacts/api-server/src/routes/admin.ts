import { Router } from "express";
import { db } from "@workspace/db";
import { leadsTable, blogPostsTable, caseStudiesTable } from "@workspace/db";
import { eq, desc, count, gte, inArray } from "drizzle-orm";
import { z } from "zod";
import { adminAuthMiddleware } from "../middleware/adminAuth";

const router = Router();

// ─── ADMIN: Stats (protected) ──────────────────────────────────────────────
router.get("/admin/stats", adminAuthMiddleware, async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [{ value: totalLeads }] = await db.select({ value: count() }).from(leadsTable);
    const [{ value: leadsThisMonth }] = await db.select({ value: count() }).from(leadsTable)
      .where(gte(leadsTable.createdAt, startOfMonth));

    const allLeads = await db.select({ status: leadsTable.status }).from(leadsTable);
    const statusCounts = new Map<string, number>();
    for (const l of allLeads) {
      statusCounts.set(l.status, (statusCounts.get(l.status) || 0) + 1);
    }
    const leadsByStatus = Array.from(statusCounts.entries()).map(([status, count]) => ({ status, count }));

    const conversionStatuses = ["Qualifié", "Audit planifié", "Client"];
    const [{ value: clientCount }] = await db.select({ value: count() }).from(leadsTable)
      .where(inArray(leadsTable.status, conversionStatuses));
    const conversionRate = totalLeads > 0 ? Math.round((Number(clientCount) / Number(totalLeads)) * 100) : 0;

    const leadsWithObjectives = await db.select({ objectives: leadsTable.objectives }).from(leadsTable);
    const objectiveCounts: Record<string, number> = {};
    for (const lead of leadsWithObjectives) {
      try {
        const objectives: string[] = JSON.parse(lead.objectives || "[]");
        for (const obj of objectives) {
          objectiveCounts[obj] = (objectiveCounts[obj] || 0) + 1;
        }
      } catch { /* skip */ }
    }
    const mostCommonObjectives = Object.entries(objectiveCounts)
      .sort(([, a], [, b]) => b - a).slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    const recentLeads = await db.select().from(leadsTable).orderBy(desc(leadsTable.createdAt)).limit(10);

    return res.json({ totalLeads, leadsThisMonth, conversionRate, leadsByStatus, mostCommonObjectives, recentLeads });
  } catch (error) {
    req.log.error({ error }, "Error fetching stats");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

// ─── Blog schemas ───────────────────────────────────────────────────────────
const blogSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(1).max(200),
  title: z.string().min(1).max(300),
  excerpt: z.string().max(1000).optional(),
  content: z.string().default(""),
  category: z.string().max(100).default("Fiscalité"),
  coverImage: z.string().max(500).optional(),
  published: z.boolean().default(false),
});

router.get("/admin/blog", adminAuthMiddleware, async (_req, res) => {
  try {
    const posts = await db.select().from(blogPostsTable).orderBy(desc(blogPostsTable.createdAt));
    return res.json({ posts });
  } catch {
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post("/admin/blog", adminAuthMiddleware, async (req, res) => {
  try {
    const validated = blogSchema.parse(req.body);
    const [post] = await db.insert(blogPostsTable).values({
      slug: validated.slug,
      title: validated.title,
      excerpt: validated.excerpt,
      content: validated.content,
      category: validated.category,
      coverImage: validated.coverImage,
      published: validated.published,
    }).returning();
    return res.json({ success: true, post });
  } catch (error) {
    if (error instanceof z.ZodError) return res.status(400).json({ error: "Données invalides", details: error.issues });
    req.log.error({ error }, "Error creating blog post");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

router.put("/admin/blog", adminAuthMiddleware, async (req, res) => {
  try {
    const { id, ...data } = req.body;
    if (!id) return res.status(400).json({ error: "ID requis" });
    const [post] = await db.update(blogPostsTable).set({ ...data, updatedAt: new Date() })
      .where(eq(blogPostsTable.id, id)).returning();
    return res.json({ success: true, post });
  } catch (error) {
    req.log.error({ error }, "Error updating blog post");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

router.delete("/admin/blog", adminAuthMiddleware, async (req, res) => {
  try {
    const id = req.query.id as string;
    if (!id) return res.status(400).json({ error: "ID requis" });
    await db.delete(blogPostsTable).where(eq(blogPostsTable.id, id));
    return res.json({ success: true });
  } catch (error) {
    req.log.error({ error }, "Error deleting blog post");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

// ─── Case Studies ───────────────────────────────────────────────────────────
const caseStudySchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(1).max(200),
  title: z.string().min(1).max(300),
  summary: z.string().max(2000).optional(),
  initialSituation: z.string().default(""),
  objective: z.string().default(""),
  strategy: z.string().default(""),
  structureImplemented: z.string().default(""),
  result: z.string().default(""),
  complianceNote: z.string().default(""),
  published: z.boolean().default(false),
});

router.get("/admin/case-studies", adminAuthMiddleware, async (_req, res) => {
  try {
    const studies = await db.select().from(caseStudiesTable).orderBy(desc(caseStudiesTable.createdAt));
    return res.json({ studies });
  } catch {
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post("/admin/case-studies", adminAuthMiddleware, async (req, res) => {
  try {
    const { id: _id, ...data } = caseStudySchema.parse(req.body);
    const [study] = await db.insert(caseStudiesTable).values(data).returning();
    return res.json({ success: true, study });
  } catch (error) {
    if (error instanceof z.ZodError) return res.status(400).json({ error: "Données invalides", details: error.issues });
    req.log.error({ error }, "Error creating case study");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

router.put("/admin/case-studies", adminAuthMiddleware, async (req, res) => {
  try {
    const { id, ...data } = req.body;
    if (!id) return res.status(400).json({ error: "ID requis" });
    const [study] = await db.update(caseStudiesTable).set({ ...data, updatedAt: new Date() })
      .where(eq(caseStudiesTable.id, id)).returning();
    return res.json({ success: true, study });
  } catch (error) {
    req.log.error({ error }, "Error updating case study");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

router.delete("/admin/case-studies", adminAuthMiddleware, async (req, res) => {
  try {
    const id = req.query.id as string;
    if (!id) return res.status(400).json({ error: "ID requis" });
    await db.delete(caseStudiesTable).where(eq(caseStudiesTable.id, id));
    return res.json({ success: true });
  } catch (error) {
    req.log.error({ error }, "Error deleting case study");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
