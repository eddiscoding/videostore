import { drizzle } from "drizzle-orm/node-postgres";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { Pool } from "pg";
import { getEnv } from "@/api/env";

// Create a pool (one per app, not per request!)
const databasePool = new Pool({
  connectionString: getEnv().DB_URL,
  max: Number(getEnv().DB_POOL_SIZE),
});

const databaseHandler = drizzle(databasePool, {
  casing: "snake_case",
});

const drizzlePlugin: FastifyPluginAsync = fp(async (fastify, _options) => {
  console.info("Registering Drizzle ORM into Fastify...");

  // Initialize Drizzle ORM
  fastify.decorate("database", databaseHandler);

  fastify.addHook("onClose", async () => {
    await databasePool.end();
  });
});

// --- Type augmentation lives here ---
declare module "fastify" {
  interface FastifyInstance {
    database: typeof databaseHandler;
  }
}

export { databasePool, databaseHandler, drizzlePlugin };
