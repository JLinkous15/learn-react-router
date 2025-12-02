import { redirect } from "react-router"

export const action = async () => {
  const headers = new Headers()
  headers.append(
    "Set-Cookie",
    `session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  )
  return redirect("/", { headers })
}

const Logout = () => {
  return <></>
}

export default Logout
