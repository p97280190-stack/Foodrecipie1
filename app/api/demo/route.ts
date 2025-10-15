import type { DemoResponse } from "@/shared/api"

export async function GET() {
  const response: DemoResponse = { message: "Hello from Next.js route handler" }
  return Response.json(response, { status: 200 })
}
