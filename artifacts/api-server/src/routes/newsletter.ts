import { Router } from "express";
import { db } from "@workspace/db";
import { newsletterSubscribersTable } from "@workspace/db";
import { z } from "zod";

const router = Router();

const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_WINDOW = 60 * 1000;

const newsletterSchema = z.object({
  email: z.string().email(),
  honeypot: z.string().optional(),
});

router.post("/newsletter", async (req, res) => {
  try {
    const body = req.body;

    if (body.honeypot && body.honeypot.length > 0) {
      return res.json({ success: true });
    }

    const ip = req.headers["x-forwarded-for"] as string || req.headers["x-real-ip"] as string || "unknown";
    const now = Date.now();
    const lastSubmission = rateLimitMap.get(ip);
    if (lastSubmission && now - lastSubmission < RATE_LIMIT_WINDOW) {
      return res.status(429).json({ error: "Soumission trop fréquente. Veuillez réessayer dans quelques instants." });
    }

    const validated = newsletterSchema.parse(body);
    rateLimitMap.set(ip, now);

    for (const [key, timestamp] of rateLimitMap.entries()) {
      if (now - timestamp > RATE_LIMIT_WINDOW) rateLimitMap.delete(key);
    }

    try {
      await db.insert(newsletterSubscribersTable).values({ email: validated.email });
    } catch {
      return res.json({ success: true, message: "Vous êtes déjà inscrit à notre newsletter." });
    }

    return res.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Données invalides", details: error.issues });
    }
    req.log.error({ error }, "Error subscribing to newsletter");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
