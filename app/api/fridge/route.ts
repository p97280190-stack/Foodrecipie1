import { NextResponse } from "next/server"
import { db } from "../_db"

export async function GET() {
  return NextResponse.json(db.listFridge())
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const { name, quantity = 1, expiresAt } = body ?? {}
  if (!name || typeof name !== "string") {
    return NextResponse.json({ error: "name is required (string)" }, { status: 400 })
  }
  const qty = Number.isFinite(quantity) ? Number(quantity) : 1
  const created = db.createFridgeItem({ name, quantity: qty, expiresAt })
  return NextResponse.json(created, { status: 201 })
}
