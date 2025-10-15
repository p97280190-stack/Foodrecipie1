"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Check,
  CheckCircle2,
  Copy,
  List,
  Play,
  Timer,
  Utensils,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

export type Recipe = {
  title: string
  description?: string
  ingredients: string[]
  steps: string[]
  prepTime?: string
  cookTime?: string
  servings?: number
  nutrition?: Record<string, string>
}

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const [stepsOpen, setStepsOpen] = useState(true)
  const [cookOpen, setCookOpen] = useState(false)
  const [current, setCurrent] = useState(0)
  const [done, setDone] = useState<Set<number>>(new Set())

  const normalizedSteps = useMemo(() => {
    const src = Array.isArray(recipe.steps) ? recipe.steps : []
    const out: string[] = []
    for (const step of src) {
      if (!step) continue
      // Split first by explicit newlines, then by sentence boundaries (., !, ?, ;)
      const lines = step
        .split(/\r?\n+/)
        .map((t) => t.trim())
        .filter(Boolean)
      for (const line of lines) {
        const parts = line.match(/[^.!?;]+[.!?;]?/g) || []
        for (const p of parts) {
          const t = p.trim()
          if (t) out.push(t)
        }
      }
    }
    return out
  }, [recipe.steps])

  const totalSteps = normalizedSteps.length
  const progress = useMemo(() => (totalSteps ? Math.round((done.size / totalSteps) * 100) : 0), [done.size, totalSteps])

  const toggleDone = (idx: number) =>
    setDone((prev) => {
      const next = new Set(prev)
      next.has(idx) ? next.delete(idx) : next.add(idx)
      return next
    })

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      console.error("[v0] Copy failed for", label)
    }
  }

  const copyIngredients = () => copyText((recipe.ingredients ?? []).join("\n"), "ingredients")
  const copySteps = () => copyText(normalizedSteps.join("\n"), "steps")

  const next = () => setCurrent((i) => Math.min(i + 1, totalSteps - 1))
  const prev = () => setCurrent((i) => Math.max(i - 1, 0))

  return (
    <Card className="bg-card/60 backdrop-blur-sm border-accent/30">
      <CardHeader className="space-y-2">
        <CardTitle className="text-pretty flex items-center gap-2">
          <Utensils className="size-5 text-primary" aria-hidden />
          {recipe.title}
        </CardTitle>
        {recipe.description ? <CardDescription className="text-pretty">{recipe.description}</CardDescription> : null}
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          {recipe.prepTime ? (
            <span className="inline-flex items-center gap-1">
              <Timer className="size-4" aria-hidden />
              Prep: {recipe.prepTime}
            </span>
          ) : null}
          {recipe.cookTime ? (
            <span className="inline-flex items-center gap-1">
              <Timer className="size-4" aria-hidden />
              Cook: {recipe.cookTime}
            </span>
          ) : null}
          {recipe.servings ? <span>Servings: {recipe.servings}</span> : null}
          {totalSteps ? <span aria-live="polite">Progress: {progress}%</span> : null}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Ingredients */}
        <section aria-labelledby="ingredients-title" className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h4 id="ingredients-title" className="font-medium flex items-center gap-2">
              <List className="size-4 text-accent-foreground" aria-hidden />
              Ingredients
            </h4>
            <Button variant="secondary" size="sm" onClick={copyIngredients}>
              <Copy className="me-1 size-4" aria-hidden /> Copy
            </Button>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {recipe.ingredients?.map((ing, i) => (
              <li key={i} className="text-sm leading-relaxed flex items-start gap-2">
                <Check className="size-4 mt-0.5 text-primary/80" aria-hidden />
                <span>{ing}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Steps */}
        <section aria-labelledby="steps-title" className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h4 id="steps-title" className="font-medium">
              Step-by-step
            </h4>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => setStepsOpen((s) => !s)} aria-expanded={stepsOpen}>
                {stepsOpen ? (
                  <>
                    Hide steps <ChevronUp className="ms-1 size-4" aria-hidden />
                  </>
                ) : (
                  <>
                    Show steps <ChevronDown className="ms-1 size-4" aria-hidden />
                  </>
                )}
              </Button>
              {totalSteps > 0 ? (
                <Button variant="default" size="sm" onClick={() => setCookOpen(true)}>
                  <Play className="me-1 size-4" aria-hidden /> Start cooking
                </Button>
              ) : null}
              <Button variant="secondary" size="sm" onClick={copySteps}>
                <Copy className="me-1 size-4" aria-hidden /> Copy steps
              </Button>
            </div>
          </div>

          {stepsOpen ? (
            <ol className="grid gap-3">
              {normalizedSteps.map((s, i) => {
                const checked = done.has(i)
                return (
                  <li key={i} className="rounded-lg border border-border/60 bg-muted/10 p-3 sm:p-4 transition-colors">
                    <div className="flex items-start gap-3">
                      <span
                        className={`shrink-0 inline-grid place-items-center size-7 rounded-full text-xs font-semibold ${
                          checked ? "bg-primary text-primary-foreground" : "bg-primary/15 text-primary"
                        }`}
                        aria-hidden
                      >
                        {i + 1}
                      </span>
                      <div className="flex-1">
                        <p
                          className={`text-sm leading-relaxed whitespace-pre-line ${checked ? "opacity-70 line-through" : ""}`}
                        >
                          {s}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <Checkbox
                            id={`step-${i}`}
                            checked={checked}
                            onCheckedChange={() => toggleDone(i)}
                            aria-describedby={`step-text-${i}`}
                          />
                          <label htmlFor={`step-${i}`} className="text-xs text-muted-foreground">
                            Mark as done
                          </label>
                          {checked ? (
                            <span className="inline-flex items-center text-xs text-primary/80">
                              <CheckCircle2 className="ms-1 size-4" aria-hidden />
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
          ) : null}
        </section>
      </CardContent>

      {/* Focused Cook Mode */}
      <Dialog open={cookOpen} onOpenChange={setCookOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Utensils className="size-5 text-primary" aria-hidden />
              {recipe.title}
            </DialogTitle>
            <DialogDescription>
              Step {current + 1} of {totalSteps} &middot; {progress}% complete
            </DialogDescription>
          </DialogHeader>

          <div className="my-2 rounded-lg border border-border/60 bg-muted/10 p-4">
            <p className="text-base leading-relaxed whitespace-pre-line">{normalizedSteps[current]}</p>
          </div>

          <DialogFooter className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={prev} disabled={current === 0} aria-label="Previous step">
                <ChevronLeft className="me-1 size-4" aria-hidden /> Prev
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={next}
                disabled={current >= totalSteps - 1}
                aria-label="Next step"
              >
                Next <ChevronRight className="ms-1 size-4" aria-hidden />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => toggleDone(current)}
                aria-label="Toggle done for current step"
              >
                {done.has(current) ? "Unmark" : "Mark done"}
              </Button>
              <Button variant="default" size="sm" onClick={() => setCookOpen(false)} aria-label="Close cook mode">
                Done
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}

function extractFirstJson(text: string): string | null {
  if (!text) return null

  // Remove code fences and obvious tokens the model might add
  const cleaned = text
    .replace(/```json/gi, "```")
    .replace(/```/g, "")
    .replace(/<\u2502?begin[\s\S]*?>/gi, "")
    .replace(/<\u2502?end[\s\S]*?>/gi, "")
    .replace(/<\uFFFD[^>]*>/g, "")
    .trim()

  // If the whole thing is already JSON, try directly first
  try {
    JSON.parse(cleaned)
    return cleaned
  } catch {
    // fall through
  }

  // Try to locate a balanced top-level object {...}
  const objStart = cleaned.indexOf("{")
  if (objStart !== -1) {
    let depth = 0
    for (let i = objStart; i < cleaned.length; i++) {
      const ch = cleaned[i]
      if (ch === "{") depth++
      else if (ch === "}") {
        depth--
        if (depth === 0) {
          const candidate = cleaned.slice(objStart, i + 1)
          try {
            JSON.parse(candidate)
            return candidate
          } catch {
            // continue searching
          }
        }
      }
    }
  }

  // Try to locate a balanced top-level array [...]
  const arrStart = cleaned.indexOf("[")
  if (arrStart !== -1) {
    let depth = 0
    for (let i = arrStart; i < cleaned.length; i++) {
      const ch = cleaned[i]
      if (ch === "[") depth++
      else if (ch === "]") {
        depth--
        if (depth === 0) {
          const candidate = cleaned.slice(arrStart, i + 1)
          try {
            JSON.parse(candidate)
            return candidate
          } catch {
            // continue searching
          }
        }
      }
    }
  }

  return null
}

export function safeParseRecipes(text: string): Recipe[] {
  try {
    const extracted = extractFirstJson(text) ?? text
    const json = JSON.parse(extracted)
    const arr = Array.isArray(json?.recipes) ? json.recipes : Array.isArray(json) ? json : []
    return arr
      .map((r: any) => ({
        title: String(r?.title ?? "Untitled Recipe"),
        description: r?.description ? String(r.description) : undefined,
        ingredients: Array.isArray(r?.ingredients) ? r.ingredients.map(String) : [],
        steps: Array.isArray(r?.steps) ? r.steps.map(String) : [],
        prepTime: r?.prepTime ? String(r.prepTime) : undefined,
        cookTime: r?.cookTime ? String(r.cookTime) : undefined,
        servings: typeof r?.servings === "number" ? r.servings : undefined,
        nutrition: r?.nutrition && typeof r.nutrition === "object" ? r.nutrition : undefined,
      }))
      .filter((r: Recipe) => r.steps.length > 0)
  } catch {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)

    // Heuristics for steps and ingredients
    const steps = lines
      .filter((l) => /^\d+[).\s]/.test(l) || /^step\s*\d+/i.test(l) || l.startsWith("- "))
      .map((s) =>
        s
          .replace(/^\d+[).\s]\s*/i, "")
          .replace(/^step\s*\d+[:.)-]?\s*/i, "")
          .replace(/^- /, ""),
      )

    const ingredients = lines
      .filter((l) => /^(\*|-)\s/.test(l) || /\b(cup|tsp|tbsp|grams?|ml|oz)\b/i.test(l))
      .map((s) => s.replace(/^(\*|-)\s/, ""))

    const fallbackSteps = steps.length
      ? steps
      : // As a last resort split first few lines into sentences
        lines
          .slice(0, 6)
          .flatMap((ln) => (ln.match(/[^.!?;]+[.!?;]?/g) || []).map((x) => x.trim()))
          .filter(Boolean)

    return [
      {
        title: "AI Recipe",
        description: "Generated from AI output",
        ingredients: ingredients.length ? ingredients : ["Ingredients based on your input"],
        steps: fallbackSteps,
      },
    ]
  }
}
