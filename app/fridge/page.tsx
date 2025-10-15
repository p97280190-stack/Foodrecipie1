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
import { Refrigerator, Plus, Minus, ArrowLeft, Home } from "lucide-react"

export default function FridgePage() {
  const [items, setItems] = useState<string[]>(["eggs", "spinach", "tomato"])
  const [newItem, setNewItem] = useState("")
  const [notes, setNotes] = useState("")
  const [count, setCount] = useState(3)
  const [loading, setLoading] = useState(false)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [error, setError] = useState("")

  function addItem() {
    const next = newItem.trim()
    if (!next) return
    setItems((prev) => Array.from(new Set([...prev, next])))
    setNewItem("")
  }
  function removeItem(name: string) {
    setItems((prev) => prev.filter((i) => i !== name))
  }

  async function onGenerate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setRecipes([])

    const sys = "You are a culinary assistant that creates tasty recipes using only the provided ingredients."
    const prompt = `
Create ${count} recipes using ONLY these available ingredients: ${items.join(", ") || "none"}.
You may assume pantry basics (salt, pepper, oil, water).
${notes ? `Notes: ${notes}` : ""}
Return ONLY JSON with { "recipes": [ { "title": string, "description"?: string, "ingredients": string[], "steps": string[], "prepTime"?: string, "cookTime"?: string, "servings"?: number } ] }.
No markdown or extra text.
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
        <h1 className="text-3xl md:text-4xl font-semibold text-pretty">Fridge recipes</h1>
        <p className="text-muted-foreground">Tell us what’s in your fridge—we’ll craft recipes to match.</p>
      </header>

      <form onSubmit={onGenerate} className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-pretty flex items-center gap-2">
              <Refrigerator className="size-5 text-primary" aria-hidden /> Your ingredients
            </CardTitle>
            <CardDescription>Add items, then generate recipes.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center gap-2 max-w-xl">
              <Input
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                placeholder="Add an ingredient"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    addItem()
                  }
                }}
              />
              <Button type="button" variant="secondary" onClick={addItem} className="inline-flex items-center gap-1">
                <Plus className="size-4" aria-hidden /> Add
              </Button>
            </div>

            <ul className="flex flex-wrap gap-2">
              {items.map((i) => (
                <li
                  key={i}
                  className="inline-flex items-center gap-2 rounded-full bg-accent/60 text-foreground px-3 py-1"
                >
                  <span className="text-sm">{i}</span>
                  <button
                    type="button"
                    onClick={() => removeItem(i)}
                    className="rounded-full p-1 hover:bg-accent/80"
                    aria-label={`Remove ${i}`}
                  >
                    <Minus className="size-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>

            <label className="text-sm font-medium">Notes (optional)</label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., high protein, quick lunch"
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
