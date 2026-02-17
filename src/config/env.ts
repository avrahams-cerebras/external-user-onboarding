import dotenv from "dotenv";
import { z } from "zod";

// Loads .env values into process.env for local development.
dotenv.config();

// Centralized environment contract.
// This keeps configuration explicit and fails fast at startup if anything is missing.
const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.string().min(1),
  ADMIN_API_TOKEN: z.string().min(24),
  MS_TENANT_ID: z.string().optional(),
  MS_CLIENT_ID: z.string().optional(),
  MS_CLIENT_SECRET: z.string().optional(),
  MS_SENDER_EMAIL: z.string().email().optional()
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment configuration", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

// Use env.<NAME> everywhere else in the app.
export const env = parsed.data;
