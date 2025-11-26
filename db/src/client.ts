import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "./schemas"

const connectionString = process.env.DATABASE_URL ?? ""

const client = postgres(connectionString, {
  user: "admin",
  password: "password",
  db: "rr-db",
  host: "localhost",
  port: 8001
})

export const db = drizzle(client, { schema })
