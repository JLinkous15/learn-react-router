import { eq, sql } from "drizzle-orm"
import { db } from "../client"
import type { NewUser, Symbol, User, UserOperation } from "../interfaces/users"
import { users } from "../schemas"

export class UserService implements UserOperation {
  async getAll() {
    // fetch user from DB
    const rows = await db.select().from(users)
    return rows
  }

  async get(id: User["id"]) {
    if (!id) throw new Error("User id required")
    const result = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1)
    if (!result.length) throw new Error(`User ${id} not found`)

    return result[0]
  }

  async create(data: NewUser) {
    const result = await db.insert(users).values(data).returning()
    if (!result.length) throw new Error("User creation error")

    return result[0]
  }
  async update(id: User["id"], data: User) {
    if (!id) throw new Error("User id required")
    const result = await db
      .update(users)
      .set(data)
      .where(eq(users.id, id))
      .returning()
    if (!result.length) throw new Error(`User ${id} update error`)

    return result[0]
  }
  async delete(id: User["id"]) {
    if (!id) throw new Error("User id required")
    const result = await db
      .update(users)
      .set({ isActive: false })
      .where(eq(users.id, id))
      .returning()
    if (!result.length) throw new Error(`User ${id} delete error`)

    return result[0].id
  }
  async destroy(id: User["id"]) {
    if (!id) throw new Error("User id required")
    await db.delete(users).where(eq(users.id, id))
  }
  async addFuture(args: Symbol) {
    const { id, symbol: futureSymbol } = args
    if (!id) throw new Error("User id required")
    if (!futureSymbol) throw new Error("Futures Symbol required")
    const result = await db
      .update(users)
      .set({
        futures: sql`ARRAY(
        SELECT DISTINCT unnest(${users.futures}) 
        UNION 
        SELECT UPPER(${futureSymbol})
      )`
      })
      .where(eq(users.id, id))
      .returning()

    if (!result.length) throw new Error("User futures update failure")

    return result[0]
  }
  async removeFuture(args: Symbol) {
    const { id, symbol: futureSymbol } = args
    if (!id) throw new Error("User id required")
    if (!futureSymbol) throw new Error("Futures Symbol required")

    const result = await db
      .update(users)
      .set({ futures: sql`array_remove(${users.futures}, ${futureSymbol})` })
      .where(eq(users.id, id))
      .returning()

    if (!result.length) throw new Error("User futures removal failure")

    return result[0]
  }
  async addOption(args: Symbol) {
    const { id, symbol: optionSymbol } = args
    if (!id) throw new Error("User id required")
    if (!optionSymbol) throw new Error("Options Symbol required")
    const result = await db
      .update(users)
      .set({
        options: sql`ARRAY(
        SELECT DISTINCT unnest(${users.options}) 
        UNION 
        SELECT UPPER(${optionSymbol})
      )`
      })
      .where(eq(users.id, id))
      .returning()

    if (!result.length) throw new Error("User options update failure")

    return result[0]
  }
  async removeOption(args: Symbol) {
    const { id, symbol: optionSymbol } = args
    if (!id) throw new Error("User id required")
    if (!optionSymbol) throw new Error("Options Symbol required")

    const result = await db
      .update(users)
      .set({ options: sql`array_remove(${users.options}, ${optionSymbol})` })
      .where(eq(users.id, id))
      .returning()

    if (!result.length) throw new Error("User futures removal failure")

    return result[0]
  }
  async addStock(args: Symbol) {
    const { id, symbol: stockSymbol } = args
    if (!id) throw new Error("User id required")
    if (!stockSymbol) throw new Error("Stock Symbol required")
    const result = await db
      .update(users)
      .set({
        options: sql`ARRAY(
        SELECT DISTINCT unnest(${users.stocks}) 
        UNION 
        SELECT UPPER(${stockSymbol})
      )`
      })
      .where(eq(users.id, id))
      .returning()

    if (!result.length) throw new Error("User stocks update failure")

    return result[0]
  }
  async removeStock(args: Symbol) {
    const { id, symbol: stockSymbol } = args
    if (!id) throw new Error("User id required")
    if (!stockSymbol) throw new Error("Stock Symbol required")

    const result = await db
      .update(users)
      .set({ stocks: sql`array_remove(${users.stocks}, ${stockSymbol})` })
      .where(eq(users.id, id))
      .returning()

    if (!result.length) throw new Error("User stocks removal failure")

    return result[0]
  }
}
