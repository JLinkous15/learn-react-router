import type { trades } from "../schemas/trades"

export type Trade = typeof trades.$inferSelect
export type NewTrade = typeof trades.$inferInsert

export interface TradeOperation {
  getTrades: (payload: Partial<NewTrade>) => Promise<Trade[]>
  getTradesByTicker: (payload: Partial<NewTrade>) => Promise<Trade[]>
  buyShares: (payload: NewTrade) => Promise<Trade>
  sellShares: (payload: NewTrade) => Promise<Trade>
  deleteTrade: (payload: Partial<Trade>) => void
}
