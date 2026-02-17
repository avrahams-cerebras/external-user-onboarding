# Code Tour (Milestone 1)

This document explains how a request flows through the current backend scaffold.

## 1) Process startup
- `src/index.ts` starts the HTTP server on `env.PORT`.
- `src/config/env.ts` loads `.env`, validates required values with zod, and exits early if config is invalid.

## 2) App wiring
- `src/app.ts` creates the Express app.
- `express.json()` enables JSON request parsing.
- `/health` is public.
- `/api/v1/*` routes are protected by `requireAdminAuth` middleware.

## 3) Auth
- `src/middleware/auth.ts` reads `Authorization` header.
- It requires `Bearer <ADMIN_API_TOKEN>`.
- Missing token returns 401; wrong token returns 403.

## 4) Database access
- `src/db.ts` exports a shared Prisma client.
- Route handlers call Prisma methods (for example `prisma.user.findMany`).

## 5) Route groups
- `src/routes/users.ts`: list/get/create global users.
- `src/routes/projects.ts`: list/get/create projects.
- `src/routes/access-events.ts`: list/create GRANTED/REVOKED events for user-project access history.

## 6) Data model
- `User`: global identity and shared Cerebras credentials.
- `Project`: project metadata and `userNodeAddress` string.
- `ProjectAccessEvent`: append-only history connecting users and projects over time.

## 7) Error handling
- Any thrown route error is forwarded to the global Express error handler in `src/app.ts`.
- Current behavior returns HTTP 500 with a generic error message.
