import { NextResponse } from "next/server"
import { db } from "../_db"

export async function GET() {
  return NextResponse.json(db.listMoods())
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const { value, note } = body ?? {}
  if (!value || typeof value !== "string") {
    return NextResponse.json({ error: "value is required (string)" }, { status: 400 })
  }
  const created = db.createMood({ value, note })
  return NextResponse.json(created, { status: 201 })
}
