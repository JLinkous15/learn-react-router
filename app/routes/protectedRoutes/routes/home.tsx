import type { Route } from "./+types/home"
import { userContext } from "../middleware/auth"

export const loader = (loaderArgs: Route.LoaderArgs) => {
  const { context } = loaderArgs

  const user = context.get(userContext)

  return { user }
}

function Home({ loaderData }: Route.ComponentProps) {
  const { user } = loaderData
  return <h2 className="text-white">Home</h2>
}

export default Home
