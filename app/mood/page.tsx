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
import { ArrowLeft, Home } from "lucide-react"

const MOODS = [
  { key: "happy", label: "Happy", emoji: "😀" },
  { key: "calm", label: "Calm", emoji: "😌" },
  { key: "romantic", label: "Romantic", emoji: "💖" },
  { key: "meh", label: "Meh", emoji: "🙂" },
  { key: "sad", label: "Sad", emoji: "😢" },
] as const

export default function MoodPage() {
  const [mood, setMood] = useState<(typeof MOODS)[number]["key"]>("happy")
  const [note, setNote] = useState("")
  const [count, setCount] = useState(3)
  const [loading, setLoading] = useState(false)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [error, setError] = useState("")

  async function onGenerate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setRecipes([])
    const moodLabel = MOODS.find((m) => m.key === mood)?.label ?? "Happy"
    const sys = "You are a culinary assistant that crafts approachable, delicious recipes."
    const prompt = `
Create ${count} recipes that match the mood "${moodLabel}".
${note ? `Extra context: ${note}` : ""}
Return ONLY valid JSON with the following shape:
{"recipes":[{"title":"string","description":"string (optional)","ingredients":["string","..."],"steps":["string","..."],"prepTime":"string (optional)","cookTime":"string (optional)","servings":2}]}
Do not include markdown, code fences, or commentary. Only JSON.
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
        <h1 className="text-3xl md:text-4xl font-semibold text-pretty">Mood-based recipes</h1>
        <p className="text-muted-foreground">Pick your vibe and let AI cook up something delightful.</p>
      </header>

      <form onSubmit={onGenerate} className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-pretty">Choose mood</CardTitle>
            <CardDescription>We’ll tailor flavors and textures to your current vibe.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="flex flex-wrap gap-3">
              {MOODS.map(({ key, label, emoji }) => (
                <Button
                  key={key}
                  type="button"
                  variant={mood === key ? "default" : "secondary"}
                  onClick={() => setMood(key)}
                  className="inline-flex items-center gap-2"
                  aria-pressed={mood === key}
                >
                  <span className="text-lg" aria-hidden="true">
                    {emoji}
                  </span>
                  <span>{label}</span>
                </Button>
              ))}
            </div>
            <label className="text-sm font-medium">Optional note</label>
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., cozy, rainy day, want something warm and creamy"
              rows={3}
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
              <Button type="submit" disabled={loading}>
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
