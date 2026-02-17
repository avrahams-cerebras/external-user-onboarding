import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db.js";

// Router = a mini application that handles all /api/v1/users endpoints.
export const usersRouter = Router();

// Request body contract for creating a user.
// zod gives us runtime validation (similar to schema validation in ML pipelines),
// so malformed inputs fail fast before touching the database.
const createUserSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(1).optional(),
  cerebrasUsername: z.string().min(1),
  vpnPasswordEncrypted: z.string().min(1),
  isActive: z.boolean().optional()
});

// GET /api/v1/users
// Returns all users ordered by most recently created first.
usersRouter.get("/", async (_req, res, next) => {
  try {
    const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
    res.json(users);
  } catch (error) {
    // Passes errors to the global error handler in app.ts.
    next(error);
  }
});

// GET /api/v1/users/:id
// Returns one user by UUID.
usersRouter.get("/:id", async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/users
// Creates one global Cerebras user record.
usersRouter.post("/", async (req, res, next) => {
  try {
    const parsed = createUserSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid request body", details: parsed.error.flatten() });
      return;
    }

    // parsed.data is now guaranteed to match createUserSchema.
    const created = await prisma.user.create({ data: parsed.data });
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
});
