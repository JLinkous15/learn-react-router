import "dotenv/config"
import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "./schemas"

const connectionString = process.env.DATABASE_URL ?? ""

export const client = postgres(connectionString, {
  user: "admin",
  password: "password",
  db: "appdb",
  host: "localhost",
  port: 8001
})

export const db = drizzle(client, { schema })
