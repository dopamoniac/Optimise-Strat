import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function getJwtSecret(): string {
  const secret = process.env["ADMIN_JWT_SECRET"];
  if (!secret) {
    if (process.env["NODE_ENV"] === "production") {
      throw new Error("ADMIN_JWT_SECRET env var is required in production");
    }
    return "dev-jwt-secret-change-in-production";
  }
  return secret;
}

export function adminAuthMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.["optimise_admin_token"];
  if (!token) {
    return res.status(401).json({ error: "Accès non autorisé" });
  }

  try {
    jwt.verify(token, getJwtSecret());
    return next();
  } catch {
    res.clearCookie("optimise_admin_token", { httpOnly: true, sameSite: "lax", path: "/" });
    return res.status(401).json({ error: "Session expirée" });
  }
}
