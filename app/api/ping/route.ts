export async function GET() {
  const ping = process.env.PING_MESSAGE ?? "ping"
  return Response.json(
    { ok: true, message: ping, time: new Date().toISOString() },
    { headers: { "Cache-Control": "no-store" } },
  )
}
