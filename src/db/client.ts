import { drizzle } from "drizzle-orm/postgres-js"
import pg from "pg"
import * as schema from "./schema"

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL
})

await client.connect()

export const db = drizzle(client, { schema })
