import express from "express";
import { healthRouter } from "./routes/health.js";
import { requireAdminAuth } from "./middleware/auth.js";
import { usersRouter } from "./routes/users.js";
import { projectsRouter } from "./routes/projects.js";
import { accessEventsRouter } from "./routes/access-events.js";

export const app = express();

// Parses incoming JSON request bodies.
app.use(express.json());

// Public endpoint used for uptime checks.
app.use("/health", healthRouter);

// All API endpoints below require admin bearer auth.
app.use("/api/v1", requireAdminAuth);
app.use("/api/v1/users", usersRouter);
app.use("/api/v1/projects", projectsRouter);
app.use("/api/v1/access-events", accessEventsRouter);

// Last-resort error handler.
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});
