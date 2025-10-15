"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import type { OpenRouterRequest, OpenRouterResponse } from "@/shared/api"
import { callOpenRouter } from "@/shared/api"

export default function AiPlayground() {
  const [prompt, setPrompt] = useState<string>("Write a friendly, two-sentence nutrition tip.")
  const [model, setModel] = useState<string>("openrouter/auto")
  const [output, setOutput] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>("")

  async function onGenerate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setOutput("")

    try {
      const req: OpenRouterRequest = { prompt, model: model?.trim() || "openrouter/auto" }
      const res: OpenRouterResponse = await callOpenRouter(req)
      setOutput(res.output || "")
    } catch (err: any) {
      setError(err?.message || "Unknown error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="flex flex-col gap-3" onSubmit={onGenerate}>
      <label className="text-sm font-medium">Prompt</label>
      <Textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={5} placeholder="Ask something..." />

      <label className="text-sm font-medium">Model (optional)</label>
      <Input value={model} onChange={(e) => setModel(e.target.value)} placeholder="openrouter/auto" />

      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            setPrompt("")
            setOutput("")
            setError("")
          }}
        >
          Reset
        </Button>
      </div>

      {error ? (
        <pre className="text-sm text-red-600 whitespace-pre-wrap border rounded-md p-3 bg-background/50">{error}</pre>
      ) : (
        <pre className="text-sm whitespace-pre-wrap border rounded-md p-3 bg-background/50">
          {output || "Output will appear here."}
        </pre>
      )}
    </form>
  )
}
