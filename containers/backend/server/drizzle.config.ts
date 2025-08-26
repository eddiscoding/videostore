import { defineConfig } from "drizzle-kit";
import { getEnv } from "@/api/env";

export default defineConfig({
  dialect: "postgresql",
  schema: "./database/",
  casing: "snake_case",
  out: "./drizzle",
  dbCredentials: {
    url: getEnv().DB_URL,
  },
});
