"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
// Import PrismaClient from the generated Prisma client library
const client_1 = require("@prisma/client");
// Import the Prisma adapter for PostgreSQL
const adapter_pg_1 = require("@prisma/adapter-pg");
// Import the Pool class from the 'pg' library to manage database connections
const pg_1 = require("pg");
// Create a new connection pool using the DATABASE_URL environment variable
const pool = new pg_1.Pool({
    connectionString: process.env.DATABASE_URL,
});
// Initialize the Prisma adapter with the PostgreSQL connection pool
const adapter = new adapter_pg_1.PrismaPg(pool);
// Define a global object to store the Prisma instance, preventing multiple instances
// in development during hot-reloading (a common Next.js/Fastify/Express pattern)
const globalForPrisma = globalThis;
// Export the prisma instance. Reuse the existing global instance if it exists,
// otherwise create a new PrismaClient with the configured adapter.
exports.prisma = globalForPrisma.prisma ??
    new client_1.PrismaClient({
        adapter,
    });
// In non-production environments, store the prisma instance globally to avoid
// exhausting database connections during code changes (hot-reloading)
if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = exports.prisma;
}
