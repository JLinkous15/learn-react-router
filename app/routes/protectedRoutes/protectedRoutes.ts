import { type RouteConfig, layout, route } from "@react-router/dev/routes"

export default [
  layout("routes/protectedRoutes/routes/app-layout.tsx", [
    route("home", "routes/protectedRoutes/routes/home.tsx"),
    route("research", "routes/protectedRoutes/routes/research.tsx")
  ])
] satisfies RouteConfig
