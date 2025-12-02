import { Form } from "react-router"
import { userContext } from "../middleware/auth"
import type { Route } from "./+types/research"

export const loader = ({ context }: Route.LoaderArgs) => {
  const user = context.get(userContext)

  return { user }
}

export const action = (args: Route.ActionArgs) => {}

const Research = ({ loaderData }: Route.ComponentProps) => {
  return (
    <div>
      <h2 className="text-white">Research</h2>
      <Form>
        <select></select>
      </Form>
    </div>
  )
}

export default Research
