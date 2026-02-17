import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db.js";

// Handles /api/v1/projects endpoints.
export const projectsRouter = Router();

// Request body schema for project creation.
// userNodeAddress stays as a string to support non-IP node identifiers.
const createProjectSchema = z.object({
  key: z.string().min(1),
  name: z.string().min(1),
  userNodeAddress: z.string().min(1),
  isActive: z.boolean().optional()
});

// GET /api/v1/projects
// Lists all projects in reverse creation order.
projectsRouter.get("/", async (_req, res, next) => {
  try {
    const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });
    res.json(projects);
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/projects/:id
// Returns one project by UUID.
projectsRouter.get("/:id", async (req, res, next) => {
  try {
    const project = await prisma.project.findUnique({ where: { id: req.params.id } });
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    res.json(project);
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/projects
// Creates one project record.
projectsRouter.post("/", async (req, res, next) => {
  try {
    const parsed = createProjectSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid request body", details: parsed.error.flatten() });
      return;
    }

    const created = await prisma.project.create({ data: parsed.data });
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
});
