import { Link } from "react-router-dom";
import { NutriMindLayout } from "@/components/layout/NutriMindLayout";
import { FeatureCard } from "@/components/nutrimind/FeatureCard";

const heroImageUrl =
  "https://image.pollinations.ai/prompt/NutriMind%20bright%20cartoon%20fruits%20and%20veggies%20celebrating%20healthy%20meals%20digital%20illustration%20pastel%20colors";

const playfulFacts = [
  {
    emoji: "💫",
    label: "Weekly Boost",
    value: "+18%",
    note: "energy sparkle",
  },
  {
    emoji: "🧠",
    label: "Mood Match",
    value: "92%",
    note: "happy bites",
  },
  {
    emoji: "🍽️",
    label: "Meals Crafted",
    value: "1.4k",
    note: "joyful plates",
  },
];

const glowSteps = [
  {
    emoji: "🎈",
    title: "Tell NutriMind your vibes",
    description: "Share moods, goals, and the foods you love. NutriMind listens like your bubbly bestie.",
  },
  {
    emoji: "🪄",
    title: "Watch the magic mix",
    description: "Our AI sprinkles science with giggles to craft rainbow-bright meal plans just for you.",
  },
  {
    emoji: "🌈",
    title: "Glow, munch, and celebrate",
    description: "Track fun progress, unlock badges, and cheer with friends as your body beams!",
  },
];

export default function Index() {
  return (
    <NutriMindLayout>
      <section className="grid gap-10 rounded-[3rem] bg-white/70 p-8 shadow-candy backdrop-blur-2xl md:grid-cols-[1.05fr_0.95fr] md:p-12">
        <div className="flex flex-col gap-8">
          <div className="inline-flex max-w-fit items-center gap-3 rounded-full bg-gradient-to-r from-playful-sky/80 via-playful-mint/80 to-white px-5 py-2 text-sm font-semibold text-primary shadow-bubble">
            <span className="text-lg">🤖</span>
            AI BFF for happy bellies
          </div>
          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold leading-tight text-foreground md:text-5xl lg:text-6xl">
              Let’s make healthy fun!
            </h1>
            <p className="max-w-xl text-base font-medium text-foreground/70 md:text-lg">
              NutriMind turns moods, cravings, and body whispers into playful meal adventures.
              Skip boring diets—let’s giggle, munch, and glow up together! 🍓
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/signup" className="glow-button">
              Start My Plan 🍉
            </Link>
            <Link
              to="/mood"
              className="rounded-full border border-primary/20 bg-white/80 px-6 py-3 text-base font-semibold text-primary shadow-sm transition hover:border-primary hover:shadow-bubble"
            >
              I Feel… 😋
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {playfulFacts.map((fact) => (
              <div
                key={fact.label}
                className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br from-white/90 via-white/70 to-white/80 p-5 text-center shadow-bubble"
              >
                <span className="text-3xl">{fact.emoji}</span>
                <p className="mt-3 text-3xl font-black text-primary">{fact.value}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-foreground/60">
                  {fact.label}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground/60">{fact.note}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex flex-col items-center justify-center">
          <div className="relative flex w-full max-w-[420px] flex-col items-center gap-6 rounded-[3rem] border border-white/70 bg-gradient-to-br from-playful-sky/70 via-white/85 to-playful-mint/70 p-6 text-center shadow-candy">
            <div className="absolute -left-6 top-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/80 text-3xl shadow-lg animate-floaty">
              🌿
            </div>
            <img
              src={heroImageUrl}
              alt="Joyful fruits cheering for a healthy meal"
              className="h-[240px] w-full rounded-[2.5rem] object-cover shadow-lg"
              loading="lazy"
            />
            <div className="flex w-full flex-col items-center gap-4 rounded-[2.25rem] bg-white/80 px-6 py-5 shadow-bubble">
              <div className="flex items-center gap-3">
                <span className="text-3xl">💪</span>
                <div className="text-left">
                  <p className="text-sm font-semibold text-foreground/70">Glow forecast</p>
                  <p className="text-lg font-bold text-foreground">Energy supercharge today!</p>
                </div>
              </div>
              <div className="flex w-full items-center gap-3">
                <div className="relative h-20 w-20 rounded-full bg-gradient-to-br from-primary to-playful-peach/70 p-[6px] shadow-bubble">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-white font-extrabold text-2xl text-primary">
                    86%
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <ProgressLine label="Mood Sparkle" value={92} tone="from-playful-pink to-playful-peach" />
                  <ProgressLine label="Body Boost" value={78} tone="from-playful-mint to-primary" />
                </div>
              </div>
            </div>
            <div className="w-full rounded-[2.25rem] bg-white/75 px-6 py-4 text-left shadow-bubble">
              <p className="text-sm font-semibold text-foreground/60">Today’s cheer</p>
              <p className="text-lg font-semibold text-foreground">
                "You’re glowing today! 🌞 Keep sipping that lemon-ginger sparkle."
              </p>
            </div>
          </div>
          <div className="absolute -bottom-8 right-10 hidden rounded-full bg-white/80 px-4 py-3 text-sm font-semibold text-foreground shadow-bubble sm:flex animate-wiggle">
            ⭐ 12-day streak!
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:mt-16">
        <div className="flex flex-col gap-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary/75">
            Pick your playground
          </p>
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
            Moods, body goals, recipes—NutriMind has a rainbow path for you
          </h2>
          <p className="mx-auto max-w-2xl text-base font-medium text-foreground/70">
            Tap a card to start your colorful journey. Each path bubbles with AI-sweetened tips,
            cartoons, and cheerleader emojis.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            emoji="😍"
            title="Mood-Based Nutrition"
            description="Yums that match your feelings—calm, energize, or celebrate with emoji-guided plates."
            to="/mood"
            accent="mint"
            cta="Match my mood"
          />
          <FeatureCard
            emoji="💇"
            title="Body Fixer"
            description="Boost hair, skin, and bones with cute nutrient squads cheering you on."
            to="/body"
            accent="peach"
            cta="Fix my sparkle"
          />
          <FeatureCard
            emoji="🥦"
            title="Fridge-to-Meal"
            description="Turn leftovers into rainbow recipes—AI transforms your fridge into a fiesta."
            to="/fridge"
            accent="pink"
            cta="Mix my fridge"
          />
        </div>
      </section>

      <section className="mt-16 grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
        <div className="bubble-card flex flex-col gap-6 p-8">
          <div className="flex items-center gap-3">
            <span className="text-4xl">📈</span>
            <h3 className="text-2xl font-bold text-foreground">Glow Dashboard Preview</h3>
          </div>
          <p className="text-base font-medium text-foreground/70">
            Track energy, mood, hydration, and veggie victories with fireworks of color. NutriMind turns
            progress into a game you’ll actually want to play every day.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <StatBubble title="Mood" percent={88} caption="Smiles today" tone="bg-playful-pink/60" />
            <StatBubble title="Hydration" percent={72} caption="Sip sparkle" tone="bg-playful-sky/60" />
            <StatBubble title="Veggie Hero" percent={94} caption="Crunch power" tone="bg-playful-mint/60" />
            <StatBubble title="Sleep" percent={76} caption="Dream happy" tone="bg-playful-lemon/60" />
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-playful-peach/70 via-playful-pink/70 to-playful-sky/70 p-8 text-white shadow-candy">
          <div className="relative z-10 flex flex-col gap-6">
            <div className="inline-flex max-w-fit items-center gap-2 rounded-full bg-white/30 px-4 py-2 text-sm font-semibold text-white">
              <span>🌟</span> Why it feels like play
            </div>
            <h3 className="text-3xl font-extrabold leading-snug">
              Every step is a mini celebration with confetti, cheers, and motivational sparkle.
            </h3>
            <ul className="space-y-4 text-base font-medium">
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                Personalized goals with cheerful reminders, not scary alerts.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎁</span>
                Unlock fruity badges and shiny streaks as you keep glowing.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎶</span>
                Gentle animations and sound nudges make staying healthy feel like a game night.
              </li>
            </ul>
          </div>
          <div className="absolute left-10 top-10 h-24 w-24 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute right-12 bottom-12 h-28 w-28 rounded-full bg-white/30 blur-2xl" />
        </div>
      </section>

      <section className="mt-16">
        <div className="flex flex-col items-center gap-4 text-center">
          <h3 className="text-3xl font-extrabold text-foreground sm:text-4xl">
            How NutriMind sprinkles joy on every bite
          </h3>
          <p className="max-w-2xl text-base font-medium text-foreground/70">
            Just three quick moments stand between you and a playlist of delicious, mood-hugging meals.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {glowSteps.map((step) => (
            <div
              key={step.title}
              className="relative overflow-hidden rounded-[2.75rem] border border-white/60 bg-white/80 p-6 text-left shadow-bubble"
            >
              <div className="absolute right-6 top-6 h-16 w-16 rounded-full bg-gradient-to-br from-playful-sky/60 to-playful-mint/60 blur-md" />
              <div className="relative z-10 flex flex-col gap-4">
                <span className="text-4xl">{step.emoji}</span>
                <h4 className="text-xl font-bold text-foreground">{step.title}</h4>
                <p className="text-sm font-medium text-foreground/70">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </NutriMindLayout>
  );
}

type ProgressLineProps = {
  label: string;
  value: number;
  tone: string;
};

const ProgressLine = ({ label, value, tone }: ProgressLineProps) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold text-foreground/60">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-white/80">
        <div
          className={"h-full rounded-full bg-gradient-to-r " + tone}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};

type StatBubbleProps = {
  title: string;
  percent: number;
  caption: string;
  tone: string;
};

const StatBubble = ({ title, percent, caption, tone }: StatBubbleProps) => {
  return (
    <div className={"flex flex-col items-center gap-3 rounded-[2.5rem] bg-white/80 p-6 text-center shadow-bubble " + tone}>
      <span className="text-sm font-semibold uppercase tracking-wide text-foreground/60">
        {title}
      </span>
      <span className="text-4xl font-extrabold text-foreground">{percent}%</span>
      <span className="text-sm font-medium text-foreground/70">{caption}</span>
    </div>
  );
};
