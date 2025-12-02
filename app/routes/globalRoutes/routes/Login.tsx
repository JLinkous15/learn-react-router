import { UserService } from "db/src/services/users.server"
import { Form, redirect } from "react-router"
import type { Route } from "./+types/Login"

const userService = new UserService()

export const loader = async ({ request }: Route.LoaderArgs) => {
  const session = await userService.getSession(request)
  const userId = session.get("userId")

  if (!userId) return

  const user = await userService.get(userId)

  if (!user) return

  if (session && userId && user) return redirect("/home")
}

export async function action({ request }: Route.ActionArgs) {
  try {
    const formData = await request.formData()
    const userName = formData.get("username") as string | undefined
    const password = formData.get("password") as string | undefined
    if (!userName || !password) throw new Error("woops")

    const user = await userService.login({ email: userName, password })

    console.log(user)

    if (!user) {
      throw new Error("User not found.")
    }

    const headers = new Headers()
    headers.append(
      "Set-Cookie",
      `session=${user.id}; Path=/; HttpOnly; SameSite=Lax`
    )

    return redirect("/home", { headers })
  } catch (err: any) {
    return { error: err.message }
  }
}

function Login({ actionData }: Route.ComponentProps) {
  return (
    <div className="flex justify-center items-center w-screen p-5 h-screen">
      <Form method="POST">
        <div className="bg-gray-800 h-90 flex flex-col items-center justify-evenly border-amber-50 py-5 px-8 rounded-md">
          <label htmlFor="username" className="self-start">
            Username
          </label>
          <input
            name="username"
            type="email"
            className="input"
            required
            aria-required
          />
          <label htmlFor="password" className="self-start">
            Password
          </label>
          <input
            name="password"
            type="password"
            className="input"
            required
            aria-required
          />
          <button
            type="submit"
            aria-label="login-button"
            className="btn btn-secondary self-end"
          >
            Login
          </button>
        </div>
      </Form>
      {actionData?.error && <p className="text-red-600">{actionData.error}</p>}
    </div>
  )
}

export default Login
