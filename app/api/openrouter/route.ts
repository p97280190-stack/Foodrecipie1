import { NextResponse } from "next/server"

type Incoming = {
  prompt?: string
  model?: string
  system?: string
}

const DEFAULT_OPENROUTER_MODEL = "deepseek/deepseek-chat-v3.1:free"
const OPENROUTER_MAX_RETRIES = Number(process.env.OPENROUTER_MAX_RETRIES ?? 3)
const OPENROUTER_RETRY_BASE_MS = Number(process.env.OPENROUTER_RETRY_BASE_MS ?? 400)

async function fetchWithRetry(
  url: string,
  init: RequestInit,
  maxRetries = OPENROUTER_MAX_RETRIES,
  baseDelay = OPENROUTER_RETRY_BASE_MS,
) {
  let attempt = 0
  // Basic exponential backoff with jitter for 429/5xx
  while (true) {
    const res = await fetch(url, init)
    if (res.ok) return res

    const retriable = res.status === 429 || (res.status >= 500 && res.status < 600)
    attempt++

    if (!retriable || attempt > maxRetries) {
      return res
    }

    const delay = baseDelay * Math.pow(2, attempt - 1) + Math.floor(Math.random() * 100)
    await new Promise((r) => setTimeout(r, delay))
  }
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "Missing OPENROUTER_API_KEY. Add it in Vars." }, { status: 500 })
  }

  let payload: Incoming = {}
  try {
    payload = await req.json()
  } catch {
    // ignored - handled by validation below
  }

  const prompt = payload?.prompt
  if (!prompt || typeof prompt !== "string") {
    return NextResponse.json({ error: 'Invalid request. Expected JSON: { "prompt": "..." }' }, { status: 400 })
  }

  // Ensure DeepSeek is the default model using constant
  const model =
    typeof payload?.model === "string" && payload.model.length > 0 ? payload.model : DEFAULT_OPENROUTER_MODEL

  const baseUrl = process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1"

  const origin = req.headers.get("origin") || ""
  const referer = origin || "https://v0.app"

  try {
    const resp = await fetchWithRetry(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
        // Recommended OpenRouter headers for attribution
        "HTTP-Referer": referer,
        "X-Title": "cosmoszone1",
      },
      body: JSON.stringify({
        model,
        messages: [
          ...(payload?.system ? [{ role: "system", content: payload.system }] : []),
          { role: "user", content: prompt },
        ],
      }),
    })

    const data = await resp.json().catch(() => ({}))

    if (!resp.ok) {
      return NextResponse.json(
        { error: data?.error || "OpenRouter request failed", details: data },
        { status: resp.status },
      )
    }

    const text = data?.choices?.[0]?.message?.content ?? data?.choices?.[0]?.text ?? ""

    return NextResponse.json(
      {
        model: data?.model ?? model,
        output: text,
        usage: data?.usage ?? null,
      },
      {
        status: 200,
        headers: { "cache-control": "no-store, max-age=0" },
      },
    )
  } catch (err: any) {
    return NextResponse.json(
      { error: "Unexpected server error", message: err?.message ?? String(err) },
      { status: 500 },
    )
  }
}
