# Milestone 1: DB Schema + API Scaffolding + Auth

## Goals
- Stand up a backend service with authenticated API routes.
- Define the core schema for:
  - Global users (shared Cerebras credentials across projects)
  - Projects (each with its own `userNodeAddress` string)
  - Access history as events (`GRANTED`/`REVOKED`)
- Keep Outlook integration in configuration placeholders for Milestone 2+.

## Data Model

### `User`
- `email` unique
- `cerebrasUsername` unique
- `vpnPasswordEncrypted` (stored encrypted)
- optional `fullName`
- `isActive`

### `Project`
- `key` unique (short identifier)
- `name`
- `userNodeAddress` (alphanumeric address string)
- `isActive`

### `ProjectAccessEvent`
- links user and project over time
- `eventType`: `GRANTED` or `REVOKED`
- `reason` optional
- `occurredAt`
- `createdBy`

This event table is the source of truth for project access history and supports users joining/leaving projects multiple times.

## API Surface (Scaffold)

All routes below are protected by bearer token auth (`ADMIN_API_TOKEN`) except health.

- `GET /health`
- `GET /api/v1/users`
- `GET /api/v1/users/:id`
- `POST /api/v1/users`
- `GET /api/v1/projects`
- `GET /api/v1/projects/:id`
- `POST /api/v1/projects`
- `GET /api/v1/access-events?userId=&projectId=&limit=`
- `POST /api/v1/access-events`

## Auth
- Middleware expects `Authorization: Bearer <token>`
- Token value is configured via `ADMIN_API_TOKEN`

## Outlook Readiness
The `.env` includes placeholders for future Microsoft Graph integration:
- `MS_TENANT_ID`
- `MS_CLIENT_ID`
- `MS_CLIENT_SECRET`
- `MS_SENDER_EMAIL`

## Notes for Next Milestone
- Add CSV bulk import and validation.
- Add email template rendering and preview endpoint.
- Add queued send pipeline using Outlook (Graph API).
