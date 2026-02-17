import { PrismaClient } from "@prisma/client";

// Single shared Prisma client for database access.
export const prisma = new PrismaClient();
