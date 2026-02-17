import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";

// Simple admin auth for Milestone 1.
// Any /api/v1 route must provide:
// Authorization: Bearer <ADMIN_API_TOKEN>
export function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.header("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing bearer token" });
    return;
  }

  const token = authHeader.slice("Bearer ".length).trim();
  if (token !== env.ADMIN_API_TOKEN) {
    res.status(403).json({ error: "Invalid token" });
    return;
  }

  // Token is valid; continue to the matched route handler.
  next();
}
