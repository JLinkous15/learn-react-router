import type { User } from "db/src/interfaces/users"
import { UserService } from "db/src/services/users.server"
import { createContext, redirect } from "react-router"

export const userContext = createContext<User>()
const userService = new UserService()

export const authMiddleware = async ({ request, context }: any) => {
  const session = await userService.getSession(request)
  const userId = session.get("userId")

  if (!userId) {
    throw redirect("/")
  }

  const user = await userService.get(userId)
  if (!user) throw redirect("/")

  context.set(userContext, user)
}
