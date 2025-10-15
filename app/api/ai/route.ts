import type { NextRequest } from "next/server"
import { generateText } from "ai"
import type { AiGenerateRequest, AiGenerateResponse } from "@/shared/api"

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AiGenerateRequest

    if (!body?.prompt || typeof body.prompt !== "string") {
      return Response.json({ error: "Missing 'prompt' string" }, { status: 400 })
    }

    const useOpenRouter =
      body?.provider === "openrouter" || (typeof body?.model === "string" && body.model.startsWith("openrouter/"))

    if (useOpenRouter) {
      const apiKey = process.env.OPENROUTER_API_KEY
      if (!apiKey) {
        return Response.json({ error: "Missing OPENROUTER_API_KEY. Add it in Vars (server-only)." }, { status: 500 })
      }

      const model = body.model || "openrouter/auto"
      const messages = [
        ...(body.system ? [{ role: "system", content: body.system }] : []),
        { role: "user", content: body.prompt },
      ]

      const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          // Recommended by OpenRouter for routing/attribution
          "HTTP-Referer": req.headers.get("origin") || "http://localhost",
          "X-Title": "cosmoszone1",
        },
        body: JSON.stringify({
          model,
          messages,
        }),
      })

      if (!resp.ok) {
        const errText = await resp.text().catch(() => "")
        return Response.json({ error: `OpenRouter request failed (${resp.status})`, details: errText }, { status: 502 })
      }

      const data = await resp.json()
      const text = data?.choices?.[0]?.message?.content ?? data?.choices?.[0]?.text ?? ""

      const res: AiGenerateResponse = { model, text }
      return Response.json(res, { status: 200 })
    }

    // Model defaults to a supported provider on the AI Gateway.
    // You can change this value in the request body.
    const model = body.model || "openai/gpt-5-mini"

    const { text } = await generateText({
      model,
      system: body.system,
      prompt: body.prompt,
    })

    const res: AiGenerateResponse = {
      model,
      text,
    }
    return Response.json(res, { status: 200 })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    // Avoid leaking sensitive info
    return Response.json({ error: message }, { status: 500 })
  }
}
