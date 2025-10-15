import { NextResponse } from "next/server"
import { db } from "../../_db"

export async function PUT(_: Request, { params }: { params: { id: string } }) {
  const body = await _.json().catch(() => ({}))
  const updated = db.updateMood(params.id, body)
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(updated)
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const ok = db.deleteMood(params.id)
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json({ ok: true })
}
