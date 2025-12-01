import { and, eq } from "drizzle-orm"
import { db } from "../client"
import type { NewTrade, Trade, TradeOperation } from "../interfaces/trades"
import { trades } from "../schemas/trades"

export class TradeService implements TradeOperation {
  async getTrades(payload: Partial<NewTrade>) {
    if (!payload.userId) {
      throw new Error("User id required")
    }
    const rows = await db
      .select()
      .from(trades)
      .where(eq(trades.userId, payload.userId))
    return rows
  }
  async getTradesByTicker(payload: Partial<NewTrade>) {
    if (!payload.userId) throw new Error("userId is required")
    if (!payload.ticker) throw new Error("ticker is required")
    const rows = await db
      .select()
      .from(trades)
      .where(
        and(
          eq(trades.userId, payload.userId),
          eq(trades.ticker, payload.ticker)
        )
      )
    return rows
  }
  async buyShares(payload: NewTrade) {
    if (!payload.userId) throw new Error("userId is required")
    if (!payload.ticker) throw new Error("ticker is required")
    if (!payload.quantity) throw new Error("quantity is required")
    if (!payload.price) throw new Error("price is required")
    if (!payload.executedAt) throw new Error("executedAt is required")

    const result = await db.insert(trades).values(payload).returning()

    if (!result.length) throw new Error("Buying Shares Error")

    return result[0]
  }
  async sellShares(payload: NewTrade) {
    if (!payload.userId) throw new Error("userId is required")
    if (!payload.ticker) throw new Error("ticker is required")
    if (!payload.quantity) throw new Error("quantity is required")
    if (!payload.price) throw new Error("price is required")
    if (!payload.executedAt) throw new Error("executedAt is required")

    const result = await db.insert(trades).values(payload).returning()

    if (!result.length) throw new Error("Buying Shares Error")

    return result[0]
  }
  async deleteTrade(id: Trade["id"]) {
    if (!id) throw new Error("Trade id required.")
    await db.delete(trades).where(eq(trades.id, id))
  }
}
