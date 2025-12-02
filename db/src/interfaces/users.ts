import { users } from "../schemas"

export type NewUser = typeof users.$inferInsert
export type User = typeof users.$inferSelect
export type Symbol = {
  id: User["id"]
  symbol: string
}

export interface UserOperation {
  getSession: (request: Request) => any
  login: (data: Partial<NewUser>) => Promise<User>
  getAll: () => Promise<User[] | undefined>
  get: (id: User["id"]) => Promise<User | undefined>
  create: (data: NewUser) => Promise<User | undefined>
  update: (id: User["id"], data: User) => Promise<User | undefined>
  delete: (id: User["id"]) => Promise<string>
  destroy: (id: User["id"]) => Promise<void>
  addFuture: ({ id, symbol }: Symbol) => Promise<User>
  removeFuture: ({ id, symbol }: Symbol) => Promise<User>
  addOption: ({ id, symbol }: Symbol) => Promise<User>
  removeOption: ({ id, symbol }: Symbol) => Promise<User>
  addStock: ({ id, symbol }: Symbol) => Promise<User>
  removeStock: ({ id, symbol }: Symbol) => Promise<User>
}
