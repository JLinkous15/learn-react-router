import { relations } from "drizzle-orm"
import {
  integer,
  numeric,
  pgTable,
  timestamp,
  varchar
} from "drizzle-orm/pg-core"
import { coreColumns } from "./base"
import { users } from "./users"

export const trades = pgTable("trades", {
  ...coreColumns(),
  userId: integer("user_id").notNull(),
  ticker: varchar("ticker", { length: 10 }).notNull(),
  quantity: numeric("quantity", { precision: 12, scale: 4 }).notNull(),
  price: numeric("price", { precision: 12, scale: 4 }).notNull(),
  executedAt: timestamp("executed_at").defaultNow().notNull()
})

export const tradesRelations = relations(trades, ({ one }) => ({
  user: one(users, {
    fields: [trades.userId],
    references: [users.id]
  })
}))
