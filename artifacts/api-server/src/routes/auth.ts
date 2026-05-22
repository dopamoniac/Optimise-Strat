import { Router } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { adminAuthMiddleware, getJwtSecret } from "../middleware/adminAuth";

const router = Router();

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env["NODE_ENV"] === "production",
  maxAge: 8 * 60 * 60 * 1000,
  path: "/",
};

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post("/auth/admin-login", async (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const isProduction = process.env["NODE_ENV"] === "production";

    if (isProduction && (!process.env["ADMIN_EMAIL"] || !process.env["ADMIN_PASSWORD"])) {
      req.log.error("ADMIN_EMAIL or ADMIN_PASSWORD env var missing in production — login disabled for safety.");
      return res.status(503).json({ error: "Configuration serveur manquante" });
    }

    if (!isProduction && !process.env["ADMIN_PASSWORD"]) {
      req.log.warn("ADMIN_PASSWORD env var not set — using insecure dev default. Set ADMIN_EMAIL and ADMIN_PASSWORD in production.");
    }

    const adminEmail = process.env["ADMIN_EMAIL"] ?? "admin@optimise.com";
    const adminPassword = process.env["ADMIN_PASSWORD"] ?? "optimise2024";

    if (email !== adminEmail || password !== adminPassword) {
      await new Promise((r) => setTimeout(r, 400));
      return res.status(401).json({ error: "Identifiants incorrects" });
    }

    const token = jwt.sign({ role: "admin", email }, getJwtSecret(), { expiresIn: "8h" });
    res.cookie("optimise_admin_token", token, COOKIE_OPTIONS);
    return res.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Données invalides" });
    }
    req.log.error({ error }, "Login error");
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post("/auth/admin-logout", (_req, res) => {
  res.clearCookie("optimise_admin_token", { httpOnly: true, sameSite: "lax", path: "/" });
  return res.json({ success: true });
});

router.get("/auth/admin-check", adminAuthMiddleware, (_req, res) => {
  return res.json({ authenticated: true });
});

export default router;
