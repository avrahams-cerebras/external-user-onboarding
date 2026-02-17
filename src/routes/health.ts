import { Router } from "express";

export const healthRouter = Router();

// GET /health
// Minimal endpoint for container orchestrators and smoke tests.
healthRouter.get("/", (_req, res) => {
  res.json({ status: "ok" });
});
