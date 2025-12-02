import { boolean, pgTable, varchar } from "drizzle-orm/pg-core"
import { coreColumns } from "./base"
import { relations } from "drizzle-orm"
import { trades } from "./trades"

export const users = pgTable("user", {
  ...coreColumns(),
  name: varchar("name", { length: 30 }),
  email: varchar("email", { length: 50 }).unique().notNull(),
  password: varchar("password", { length: 50 }).notNull(),
  isActive: boolean().default(true),
  futures: varchar("futures", { length: 8 }).array().notNull().default([]),
  options: varchar("options", { length: 8 }).array().notNull().default([]),
  stocks: varchar("stocks", { length: 8 }).array().notNull().default([])
})

export const usersRelations = relations(users, ({ many }) => ({
  purchases: many(trades)
}))
