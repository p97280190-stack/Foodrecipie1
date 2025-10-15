import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, HeartPulse, Refrigerator } from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* page intro overlay */}
      <div className="pointer-events-none fixed inset-0 z-40 bg-background animate-page-intro" aria-hidden />

      <section className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-12">
        <header className="flex flex-col items-center gap-4 text-center animate-hero-reveal">
          {/* larger hero logo */}
          <img src="/images/nutrimind-logo.png" alt="NutriMind logo" className="h-56 w-auto drop-shadow-md" />
          <h1 className="text-4xl md:text-5xl font-semibold text-pretty tracking-tight">
            <span className="text-primary">Nutri</span>
            <span className="text-accent">Mind</span>
          </h1>
          <p className="text-muted-foreground text-pretty md:max-w-[70ch]">
            Discover mood-based dishes, health-focused meals, and fridge-powered recipes—each with a clear step-by-step
            guide. Let’s make cooking fun, fast, and flavorful.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <Link href="/mood" className="focus:outline-none group">
            <Card className="h-full transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-xl border-primary/30 ring-1 ring-transparent hover:ring-primary/30 animate-float-slow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-pretty">
                  <Sparkles className="size-5 text-primary" aria-hidden /> Mood recipes
                </CardTitle>
                <CardDescription className="text-pretty">Pick your vibe, get delicious ideas.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-pretty">Fun, fast suggestions with step-by-step guidance.</div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/health" className="focus:outline-none group">
            <Card className="h-full transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-xl border-accent/30 ring-1 ring-transparent hover:ring-accent/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-pretty">
                  <HeartPulse className="size-5 text-accent" aria-hidden /> Health recipes
                </CardTitle>
                <CardDescription className="text-pretty">Match meals to your goals.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-pretty">Diabetes-friendly, low FODMAP, and more.</div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/fridge" className="focus:outline-none group">
            <Card className="h-full transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-xl border-primary/30 ring-1 ring-transparent hover:ring-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-pretty">
                  <Refrigerator className="size-5 text-primary" aria-hidden /> Fridge recipes
                </CardTitle>
                <CardDescription className="text-pretty">Use what you already have.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-pretty">Enter ingredients, get step-by-step meals.</div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* small dedication below main menu */}
        <div className="text-center text-xs text-muted-foreground">
          {"(From our hearts, Pritam & Ankur) "}
          <span aria-hidden="true">❤️</span>
        </div>

        {/* centered gradient tagline */}
        <div className="flex items-center justify-center">
          <span className="font-mono font-extrabold text-2xl md:text-3xl text-gradient-primary curved-underline text-center">
            {"Greens . Gains . Glory"}
            <svg viewBox="0 0 500 50" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="taglineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--accent)" />
                </linearGradient>
              </defs>
              <path
                d="M5,25 C120,55 380,-5 495,25"
                stroke="url(#taglineGrad)"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                opacity="0.9"
              />
            </svg>
          </span>
        </div>

        {/* descriptive copy and highlights */}
        <section className="mx-auto max-w-4xl space-y-6 text-center">
          <p className="text-lg md:text-xl leading-relaxed tracking-wide">
            Tired of staring into your fridge like it owes you money?{" "}
            <span className="font-semibold text-primary">NutriMind</span> is here to rescue your leftovers, your diet,
            and your sanity. We make eating smarter and feeling better surprisingly easy—by turning what you already
            have into delicious meals.{" "}
            <span className="font-semibold text-accent">Tweak your food, tweak your mood!</span>
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border bg-card/40 p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg">
              <h3 className="text-pretty font-semibold">Mood Boosters</h3>
              <p className="text-sm text-muted-foreground">
                Recipes and tips to positively influence your mood and energy.
              </p>
            </div>
            <div className="rounded-lg border bg-card/40 p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg">
              <h3 className="text-pretty font-semibold">Health Hacks</h3>
              <p className="text-sm text-muted-foreground">
                Simple, professional guidance for achieving your health goals.
              </p>
            </div>
            <div className="rounded-lg border bg-card/40 p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg">
              <h3 className="text-pretty font-semibold">Fridge Recipes</h3>
              <p className="text-sm text-muted-foreground">
                No shopping required! Get amazing meals using only what's in your fridge.
              </p>
            </div>
          </div>
        </section>
      </section>
    </main>
  )
}
