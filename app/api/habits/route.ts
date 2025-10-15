import { NextResponse } from "next/server"
import { db } from "../_db"

export async function GET() {
  return NextResponse.json(db.listHabits())
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const { title, done = false } = body ?? {}
  if (!title || typeof title !== "string") {
    return NextResponse.json({ error: "title is required (string)" }, { status: 400 })
  }
  const created = db.createHabit({ title, done: !!done })
  return NextResponse.json(created, { status: 201 })
}
