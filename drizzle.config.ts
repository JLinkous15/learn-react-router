import "dotenv/config"
import { defineConfig, type Config } from "drizzle-kit"

export default defineConfig({
  schema: "./db/src/schemas",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!
  }
} satisfies Config)
