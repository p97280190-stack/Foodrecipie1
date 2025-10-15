"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { callOpenRouter } from "@/shared/api"
import { RecipeCard, safeParseRecipes, type Recipe } from "@/components/recipes/recipe-card"
import { Stethoscope, ArrowLeft, Home } from "lucide-react"

const CONDITIONS = [
  "Skin problem 🧴",
  "Hair fall 💇‍♀️",
  "Eye problem 👀",
  "Body pain 🤕",
  "Headache 🤯",
  "Diabetes-friendly",
  "Hypertension-friendly",
  "Low FODMAP",
  "Gluten-free",
  "Heart-healthy",
  "Anti-inflammatory",
]

export default function HealthPage() {
  const [conditions, setConditions] = useState<string[]>(["Heart-healthy"])
  const [avoid, setAvoid] = useState("")
  const [notes, setNotes] = useState("")
  const [count, setCount] = useState(3)
  const [loading, setLoading] = useState(false)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [error, setError] = useState("")

  function toggle(c: string) {
    setConditions((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))
  }

  async function onGenerate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setRecipes([])

    const sys = "You are a culinary assistant that crafts approachable, healthy recipes with clear steps."
    const prompt = `
Create ${count} recipes that are suitable for: ${conditions.join(", ") || "general wellness"}.
Avoid: ${avoid || "none specified"}.
Notes: ${notes || "none"}.
Return ONLY JSON with { "recipes": [ { "title": string, "description"?: string, "ingredients": string[], "steps": string[], "prepTime"?: string, "cookTime"?: string, "servings"?: number } ] }.
No markdown, no commentary, just JSON.
`.trim()

    try {
      const res = await callOpenRouter({ prompt, model: "deepseek/deepseek-chat-v3.1:free" })
      const parsed = safeParseRecipes(res.output)
      setRecipes(parsed)
    } catch (err: any) {
      setError(err?.message ?? "Failed to generate recipes.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen px-6 py-10 max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-semibold text-pretty">Health-related recipes</h1>
        <p className="text-muted-foreground">Target recipes to your dietary needs and health goals.</p>
      </header>

      <form onSubmit={onGenerate} className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-pretty flex items-center gap-2">
              <Stethoscope className="size-5 text-primary" aria-hidden /> Select concerns
            </CardTitle>
            <CardDescription>Combine a few to fine-tune suggestions.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="flex flex-wrap gap-2">
              {CONDITIONS.map((c) => {
                const active = conditions.includes(c)
                return (
                  <Button
                    key={c}
                    type="button"
                    variant="secondary"
                    onClick={() => toggle(c)}
                    className={
                      "text-sm transition-all " +
                      (active
                        ? "bg-(--brand-blue) text-(--brand-onblue) hover:bg-(--brand-blue) ring-2 ring-(--brand-blue)/40"
                        : "bg-card hover:bg-muted")
                    }
                    aria-pressed={active}
                  >
                    {c}
                  </Button>
                )
              })}
            </div>

            <label className="text-sm font-medium">Ingredients to avoid (comma-separated)</label>
            <Input value={avoid} onChange={(e) => setAvoid(e.target.value)} placeholder="e.g., peanuts, shellfish" />

            <label className="text-sm font-medium">Extra notes (optional)</label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="e.g., high protein, easy weeknight"
            />

            <div className="grid gap-2 max-w-xs">
              <label className="text-sm font-medium">How many recipes?</label>
              <Input
                type="number"
                min={1}
                max={6}
                value={count}
                onChange={(e) => setCount(Number(e.target.value || 3))}
              />
            </div>

            <div className="flex items-center gap-3">
              <Button
                type="submit"
                disabled={loading}
                className={
                  "transition-colors " +
                  (loading
                    ? "bg-(--brand-green-dark) text-(--brand-ongreen) hover:bg-(--brand-green-dark)"
                    : "bg-(--brand-green) text-(--brand-ongreen) hover:bg-(--brand-green)")
                }
              >
                {loading ? "Generating..." : "Generate recipes"}
              </Button>
              <Link
                href="/"
                className="group inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/60 px-4 py-2 text-sm font-medium hover:bg-card hover:shadow-md hover:-translate-y-0.5 ring-1 ring-primary/20 hover:ring-primary/40 transition-all"
                aria-label="Back to home"
              >
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
                <span>Back to home</span>
                <Home className="size-4 opacity-80" aria-hidden />
              </Link>
            </div>
          </CardContent>
        </Card>
      </form>

      <section className="mt-8 grid gap-6">
        {error ? <p className="text-sm text-destructive-foreground">{error}</p> : null}
        {recipes.map((r, i) => (
          <RecipeCard key={i} recipe={r} />
        ))}
      </section>
    </main>
  )
}
