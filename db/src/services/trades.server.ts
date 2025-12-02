import { and, eq } from "drizzle-orm"
import { db } from "../client"
import type { NewTrade, Trade, TradeOperation } from "../interfaces/trades"
import { trades } from "../schemas/trades"
import { users } from "../schemas"

export class TradeService implements TradeOperation {
  async getTrades(payload: Partial<NewTrade>) {
    if (!payload.userId) throw new Error("User id required")

    const rows = await db.query.trades.findMany({
      where: eq(trades.userId, payload.userId)
    })

    return rows
  }

  async getTradesByTicker(payload: Partial<NewTrade>) {
    if (!payload.userId) throw new Error("userId is required")
    if (!payload.ticker) throw new Error("ticker is required")

    const rows = await db.query.trades.findMany({
      where: and(
        eq(trades.userId, payload.userId),
        eq(trades.ticker, payload.ticker)
      )
    })

    return rows
  }
  async buyShares(payload: NewTrade) {
    if (!payload.userId) throw new Error("userId is required")
    if (!payload.ticker) throw new Error("ticker is required")
    if (!payload.quantity) throw new Error("quantity is required")
    if (!payload.price) throw new Error("price is required")
    if (!payload.executedAt) throw new Error("executedAt is required")

    const correctedQuantity = Math.abs(parseInt(payload.quantity)).toFixed(2)
    const correctedPrice = Math.abs(parseInt(payload.price)).toFixed(2)

    const correctedPayload = {
      ...payload,
      quantity: correctedQuantity,
      price: correctedPrice
    }

    const result = await db.insert(trades).values(correctedPayload).returning()

    if (!result.length) throw new Error("Buying Shares Error")

    return result[0]
  }

  async sellShares(payload: NewTrade) {
    const { userId, ticker, quantity, price, executedAt } = payload
    if (!userId) throw new Error("userId is required")
    if (!ticker) throw new Error("ticker is required")
    if (!/^[A-Z]{1,8}$/.test(ticker)) throw new Error("Invalid ticker")
    if (!executedAt) throw new Error("executedAt is required")

    const qty = Number(quantity)
    if (!Number.isFinite(qty)) throw new Error("quantity is required")

    const pr = Number(price)
    if (!Number.isFinite(pr)) throw new Error("price is required")

    const date = new Date(executedAt)
    if (Number.isNaN(date.getTime())) throw new Error("Invalid date")

    const correctedPayload = {
      ...payload,
      quantity: (-Math.abs(qty)).toString(),
      executedAt: date
    }

    const result = await db.insert(trades).values(correctedPayload).returning()

    if (!result.length) throw new Error("Buying Shares Error")

    return result[0]
  }

  async deleteTrade(payload: Partial<Trade>) {
    const { userId, id } = payload
    if (!id) throw new Error("Trade id required.")
    if (!userId) throw new Error("userId required.")

    const user = await db.query.users.findFirst({ where: eq(users.id, userId) })
    if (!user) throw new Error("User not found")

    const trade = await db.query.trades.findFirst({ where: eq(trades.id, id) })
    if (!trade || trade.userId !== userId)
      throw new Error("Trade not found for this user")
    await db
      .delete(trades)
      .where(and(eq(trades.id, id), eq(trades.userId, userId)))
  }
}
