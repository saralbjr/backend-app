// Import PrismaClient from the generated Prisma client library
import { PrismaClient } from "@prisma/client";
// Import the Prisma adapter for PostgreSQL
import { PrismaPg } from "@prisma/adapter-pg";
// Import the Pool class from the 'pg' library to manage database connections
import { Pool } from "pg";

// Create a new connection pool using the DATABASE_URL environment variable
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Initialize the Prisma adapter with the PostgreSQL connection pool
const adapter = new PrismaPg(pool);

// Define a global object to store the Prisma instance, preventing multiple instances
// in development during hot-reloading (a common Next.js/Fastify/Express pattern)
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Export the prisma instance. Reuse the existing global instance if it exists,
// otherwise create a new PrismaClient with the configured adapter.
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

// In non-production environments, store the prisma instance globally to avoid
// exhausting database connections during code changes (hot-reloading)
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}