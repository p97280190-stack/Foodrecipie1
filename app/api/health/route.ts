import { NextResponse } from "next/server"

export async function GET() {
  const body = {
    ok: true,
    message: process.env.PING_MESSAGE ?? "ok",
    timestamp: new Date().toISOString(),
  }
  return new NextResponse(JSON.stringify(body), {
    status: 200,
    headers: {
      "content-type": "application/json",
      // Prevent any caching for a reliable health signal
      "cache-control": "no-store, max-age=0",
    },
  })
}
