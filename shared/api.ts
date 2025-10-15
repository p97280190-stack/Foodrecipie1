/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string
}

export interface AiGenerateRequest {
  prompt: string
  system?: string
  /**
   * Supported model strings:
   * - Vercel AI Gateway providers (recommended): e.g. "openai/gpt-5-mini", "anthropic/claude-3.7-sonnet"
   * - OpenRouter (set provider: "openrouter"): e.g. "openrouter/auto" or specific OpenRouter model ids
   */
  model?: string
  /**
   * Optional provider override:
   * - "openrouter" to route via OpenRouter (requires OPENROUTER_API_KEY in Vars)
   * - omit for default AI Gateway providers
   */
  provider?: "openrouter"
}

export interface AiGenerateResponse {
  model: string
  text: string
}

export interface OpenRouterRequest {
  prompt: string
  model?: string
}

export interface OpenRouterResponse {
  model: string
  output: string
  usage?: unknown | null
}

/**
 * Default OpenRouter model for DeepSeek free
 */
export const DEFAULT_OPENROUTER_MODEL = "deepseek/deepseek-chat-v3.1:free" as const

/**
 * Call the server OpenRouter proxy.
 * Note: requires OPENROUTER_API_KEY in Vars on the server. Never pass the key from the client.
 */
export async function callOpenRouter(req: OpenRouterRequest, init?: RequestInit): Promise<OpenRouterResponse> {
  const resp = await fetch("/api/openrouter", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      // ensure DeepSeek is used by default
      model: req.model ?? DEFAULT_OPENROUTER_MODEL,
      prompt: req.prompt,
    }),
    ...init,
  })
  if (!resp.ok) {
    const err = await resp.text().catch(() => "")
    throw new Error(`OpenRouter error ${resp.status}: ${err || resp.statusText}`)
  }
  return resp.json()
}

// This avoids OpenRouter credits issues while keeping a single call site for pages.
export async function callAiGenerate(req: AiGenerateRequest, init?: RequestInit): Promise<AiGenerateResponse> {
  const resp = await fetch("/api/ai", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(req),
    ...init,
  })
  if (!resp.ok) {
    const msg = await resp.text().catch(() => "")
    throw new Error(msg || resp.statusText || "Failed to generate text")
  }
  return resp.json()
}
