import "dotenv/config";
import { defineConfig } from "drizzle-kit";
export default defineConfig({
  driver: "pglite",
  out: "./drizzle",
  schema: "./src/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
