import { AccessEventType } from "@prisma/client";
import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db.js";

// Handles user<->project access history as immutable events.
export const accessEventsRouter = Router();

// POST payload contract for adding one access event.
const createEventSchema = z.object({
  userId: z.string().uuid(),
  projectId: z.string().uuid(),
  eventType: z.nativeEnum(AccessEventType),
  reason: z.string().optional(),
  createdBy: z.string().min(1),
  occurredAt: z.coerce.date().optional()
});

// GET query parameters for filtering event history.
const listEventQuerySchema = z.object({
  userId: z.string().uuid().optional(),
  projectId: z.string().uuid().optional(),
  limit: z.coerce.number().int().positive().max(500).default(100)
});

// GET /api/v1/access-events
// Returns latest events, optionally filtered by user/project.
accessEventsRouter.get("/", async (req, res, next) => {
  try {
    const parsed = listEventQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid query params", details: parsed.error.flatten() });
      return;
    }

    const where = {
      userId: parsed.data.userId,
      projectId: parsed.data.projectId
    };

    // Event stream ordered by occurredAt so callers can reconstruct state over time.
    const events = await prisma.projectAccessEvent.findMany({
      where,
      take: parsed.data.limit,
      orderBy: { occurredAt: "desc" }
    });

    res.json(events);
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/access-events
// Appends one GRANTED/REVOKED event.
accessEventsRouter.post("/", async (req, res, next) => {
  try {
    const parsed = createEventSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid request body", details: parsed.error.flatten() });
      return;
    }

    const created = await prisma.projectAccessEvent.create({
      data: {
        ...parsed.data,
        // If no explicit event timestamp is provided, record "now".
        occurredAt: parsed.data.occurredAt ?? new Date()
      }
    });

    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
});
