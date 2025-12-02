import { type RouteConfig } from "@react-router/dev/routes"
import globalRoutes from "./routes/globalRoutes/globalRoutes"
import protectedRoutes from "./routes/protectedRoutes/protectedRoutes"

export default [...globalRoutes, ...protectedRoutes] satisfies RouteConfig
