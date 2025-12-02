import { Form, href, NavLink, Outlet, redirect } from "react-router"
import { authMiddleware, userContext } from "../middleware/auth"
import type { Route } from "./+types/app-layout"

export const middleware = [authMiddleware]

export async function loader({ context }: Route.LoaderArgs) {
  const user = context.get(userContext)

  if (!user) redirect("/")

  return { user }
}

function AppLayout(args: Route.ComponentProps) {
  return (
    <div className="h-screen w-screen">
      <nav>
        <div className="w-full flex justify-between px-5 py-3">
          <div className="flex gap-5">
            <NavLink
              to={href("/home")}
              style={({ isActive }) => ({
                color: isActive ? "red" : "inherit"
              })}
            >
              Home
            </NavLink>
            <NavLink
              to={href("/research")}
              style={({ isActive }) => ({
                color: isActive ? "red" : "inherit"
              })}
            >
              Research
            </NavLink>
          </div>
          <Form method="POST" action="/logout">
            <button type="submit">Logout</button>
          </Form>
        </div>
      </nav>
      <div className="w-full flex flex-col items-center py-4 px-8">
        <Outlet />
      </div>
    </div>
  )
}

export default AppLayout
