import "dotenv/config"
import { db, client } from "./src/client"
import { trades, users } from "./src/schemas"

async function seed() {
  await db.delete(trades).execute()
  await db.delete(users).execute()

  const seedEmail = process.env.SEED_EMAIL

  if (!seedEmail) throw new Error(".env file requires SEED_EMAIL value")

  const [user] = await db
    .insert(users)
    .values({
      name: "James",
      email: seedEmail,
      password: "password"
    })
    .returning()

  await db.insert(trades).values({
    userId: user.id,
    ticker: "AAPL",
    quantity: "10",
    price: "150",
    executedAt: new Date()
  })
}

seed().finally(async () => {
  await client.end()
  process.exit(0)
})
