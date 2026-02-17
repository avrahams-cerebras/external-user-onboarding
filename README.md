# external-user-onboarding

Backend scaffold for external user onboarding automation.

## Milestone 1 scope
- Prisma schema for users, projects, and project access events.
- Authenticated API scaffolding with Express.
- Environment setup for future Outlook integration.

## Prerequisites
- Node.js 20+
- PostgreSQL

## Setup
```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run dev
```

## Auth
All `/api/v1/*` routes require:
```bash
Authorization: Bearer <ADMIN_API_TOKEN>
```

## Endpoints
- `GET /health`
- `GET /api/v1/users`
- `GET /api/v1/users/:id`
- `POST /api/v1/users`
- `GET /api/v1/projects`
- `GET /api/v1/projects/:id`
- `POST /api/v1/projects`
- `GET /api/v1/access-events`
- `POST /api/v1/access-events`

See `docs/milestone-1.md` for design details and `docs/code-tour.md` for a request-flow walkthrough.
