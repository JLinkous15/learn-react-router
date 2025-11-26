import { boolean, pgTable, varchar } from "drizzle-orm/pg-core"
import { coreColumns } from "./base"

export const users = pgTable("user", {
  ...coreColumns(),
  name: varchar("name", { length: 30 }),
  email: varchar("email", { length: 50 }),
  isActive: boolean().default(true),
  futures: varchar("futures", { length: 8 }).array().notNull().default([]),
  options: varchar("options", { length: 8 }).array().notNull().default([]),
  stocks: varchar("stocks", { length: 8 }).array().notNull().default([])
})
