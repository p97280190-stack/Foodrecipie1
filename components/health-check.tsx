"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

type HealthResponse = {
  ok: boolean
  message?: string
  timestamp?: string
  time?: string
}

export default function HealthCheck() {
  const [result, setResult] = useState<string>("")

  async function call(path: string) {
    setResult("Loading...")
    try {
      const res = await fetch(path, { cache: "no-store" })
      const text = await res.text()
      setResult(`${res.status} ${res.statusText}\n${text}`)
    } catch (e: any) {
      setResult(`Error: ${e?.message || String(e)}`)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3 flex-wrap">
        <Button onClick={() => call("/api/health")}>GET /api/health</Button>
        <Button variant="secondary" onClick={() => call("/api/ping")}>
          GET /api/ping
        </Button>
      </div>
      <pre className="whitespace-pre-wrap text-sm border rounded-md p-3 bg-background/50">
        {result || "Click a button to test an endpoint."}
      </pre>
    </div>
  )
}
