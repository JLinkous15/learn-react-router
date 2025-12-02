import { type RouteConfig, index, route } from "@react-router/dev/routes"

export default [
  index("routes/globalRoutes/routes/Login.tsx"),
  route("/logout", "routes/globalRoutes/routes/Logout.tsx")
] satisfies RouteConfig
