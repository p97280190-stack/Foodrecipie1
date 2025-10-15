import { useMemo, useState } from "react";
import { NutriMindLayout } from "@/components/layout/NutriMindLayout";
import { MoodButton } from "@/components/nutrimind/MoodButton";
import { cn } from "@/lib/utils";

type MoodKey = "happy" | "stressed" | "tired" | "sad" | "excited" | "balanced";

type MoodMeal = {
  title: string;
  emoji: string;
  highlights: string[];
  colors: string;
  benefit: string;
};

type MoodOption = {
  mood: MoodKey;
  emoji: string;
  label: string;
  tagline: string;
};

const moodOptions: MoodOption[] = [
  {
    mood: "happy",
    emoji: "😍",
    label: "Happy",
    tagline: "Keep the joy flowing with sparkly plates!",
  },
  {
    mood: "stressed",
    emoji: "😡",
    label: "Stressed",
    tagline: "Relax your shoulders and your tummy.",
  },
  {
    mood: "tired",
    emoji: "😴",
    label: "Tired",
    tagline: "Recharge with energizing nibbles.",
  },
  {
    mood: "sad",
    emoji: "😭",
    label: "Blue",
    tagline: "Cheer up with serotonin sprinkles.",
  },
  {
    mood: "excited",
    emoji: "🤩",
    label: "Excited",
    tagline: "Balance the buzz with cozy comfort foods.",
  },
  {
    mood: "balanced",
    emoji: "🧘",
    label: "Zen",
    tagline: "Stay centered with gentle nutrients.",
  },
];

const moodMeals: Record<MoodKey, MoodMeal[]> = {
  happy: [
    {
      title: "Sunburst Smoothie Bowl",
      emoji: "🍍",
      benefit: "Vitamin-rich fruits keep dopamine dancing all morning.",
      highlights: ["Mango + pineapple", "Coconut chia confetti", "Granola crunchies"],
      colors: "from-playful-lemon via-playful-peach to-playful-pink",
    },
    {
      title: "Rainbow Sushi Wraps",
      emoji: "🌈",
      benefit: "Omega-3s and crunchy veggies lock in the good vibes.",
      highlights: ["Avocado cuddle", "Pickled carrot ribbons", "Sesame sparkle"],
      colors: "from-playful-mint via-playful-sky to-playful-lemon",
    },
    {
      title: "Berry Confetti Yogurt",
      emoji: "🫐",
      benefit: "Probiotic party keeps your gut and mood besties.",
      highlights: ["Blueberry burst", "Greek yogurt cloud", "Honey drizzle"],
      colors: "from-playful-sky via-playful-pink to-playful-peach",
    },
  ],
  stressed: [
    {
      title: "Calm Cloud Soup",
      emoji: "🥣",
      benefit: "Warm broth and magnesium veggies quiet busy thoughts.",
      highlights: ["Miso hug", "Spinach pillows", "Tofu cubes"],
      colors: "from-playful-sky via-playful-mint to-playful-peach",
    },
    {
      title: "Chamomile Citrus Tea",
      emoji: "🍋",
      benefit: "Citrus lifts mood while herbs ease tense shoulders.",
      highlights: ["Chamomile blossoms", "Tangerine zest", "Clover honey"],
      colors: "from-playful-lemon via-playful-peach to-playful-pink",
    },
    {
      title: "Crunchy Zen Bento",
      emoji: "🍱",
      benefit: "Protein and fiber balance stress hormones gently.",
      highlights: ["Edamame pop", "Brown rice hearts", "Pickled radish"],
      colors: "from-playful-mint via-playful-sky to-playful-lemon",
    },
  ],
  tired: [
    {
      title: "Rocket Fuel Oats",
      emoji: "🚀",
      benefit: "Complex carbs and iron wake up every cell kindly.",
      highlights: ["Cocoa oats", "Banana coins", "Pumpkin seed crunch"],
      colors: "from-playful-mint via-playful-peach to-playful-lemon",
    },
    {
      title: "Citrus Sparkle Salad",
      emoji: "🍊",
      benefit: "Vitamin C and folate refill energy banks fast.",
      highlights: ["Grapefruit gems", "Baby greens", "Quinoa puff"],
      colors: "from-playful-lemon via-playful-sky to-playful-mint",
    },
    {
      title: "Matcha Dream Latte",
      emoji: "🍵",
      benefit: "Gentle caffeine with L-theanine keeps focus calm.",
      highlights: ["Oat milk foam", "Vanilla kiss", "Hemp dust"],
      colors: "from-playful-sky via-playful-mint to-playful-lemon",
    },
  ],
  sad: [
    {
      title: "Sunshine Toast",
      emoji: "☀️",
      benefit: "Tryptophan-rich toppings cuddle your serotonin.",
      highlights: ["Turmeric hummus", "Roasted chickpea crunch", "Microgreen confetti"],
      colors: "from-playful-lemon via-playful-peach to-playful-pink",
    },
    {
      title: "Berry Hug Parfait",
      emoji: "🍓",
      benefit: "Antioxidants comfort your immune system and heart.",
      highlights: ["Strawberry swirls", "Coconut yogurt", "Almond praline"],
      colors: "from-playful-pink via-playful-peach to-playful-sky",
    },
    {
      title: "Lavender Moon Milk",
      emoji: "🌙",
      benefit: "Lavender and calcium settle emotions into a cozy calm.",
      highlights: ["Lavender petals", "Almond milk", "Maple twirl"],
      colors: "from-playful-sky via-playful-mint to-playful-peach",
    },
  ],
  excited: [
    {
      title: "Grounding Glow Bowl",
      emoji: "🥗",
      benefit: "Root veggies and hearty grains balance the sparkle.",
      highlights: ["Roasted sweet potato", "Farro beads", "Tahini drizzle"],
      colors: "from-playful-peach via-playful-mint to-playful-lemon",
    },
    {
      title: "Cocoa Chill Bites",
      emoji: "🍫",
      benefit: "Magnesium-rich cacao keeps excitement joyful, not jittery.",
      highlights: ["Raw cacao", "Nut butter core", "Sea salt flakes"],
      colors: "from-playful-pink via-playful-sky to-playful-mint",
    },
    {
      title: "Zen Garden Roll",
      emoji: "🥬",
      benefit: "Crunchy greens and herbs soothe pumped-up nerves.",
      highlights: ["Cucumber ribbons", "Mint leaves", "Lime zest"],
      colors: "from-playful-mint via-playful-sky to-playful-peach",
    },
  ],
  balanced: [
    {
      title: "Harmony Bento",
      emoji: "⚖️",
      benefit: "Perfect macro balance keeps your day steady and glowing.",
      highlights: ["Sesame soba", "Rainbow slaw", "Ginger drizzle"],
      colors: "from-playful-sky via-playful-mint to-playful-lemon",
    },
    {
      title: "Glow Watermelon Sipper",
      emoji: "🍉",
      benefit: "Hydrating electrolytes support focused chill.",
      highlights: ["Watermelon cubes", "Basil sparkle", "Lime mist"],
      colors: "from-playful-pink via-playful-peach to-playful-sky",
    },
    {
      title: "Sunset Buddha Bowl",
      emoji: "🌅",
      benefit: "Colorful veggies and protein pearls keep everything balanced.",
      highlights: ["Turmeric cauliflower", "Chickpea crunch", "Citrus tahini"],
      colors: "from-playful-lemon via-playful-peach to-playful-mint",
    },
  ],
};

const moodTagline: Record<MoodKey, string> = moodOptions.reduce(
  (acc, option) => ({ ...acc, [option.mood]: option.tagline }),
  {} as Record<MoodKey, string>
);

export default function MoodPage() {
  const [activeMood, setActiveMood] = useState<MoodKey>("happy");

  const meals = useMemo(() => moodMeals[activeMood], [activeMood]);

  return (
    <NutriMindLayout
      pageEmoji="💖"
      pageTitle="Mood-Based Nutrition Station"
      pageDescription="Tap your current mood and NutriMind instantly crafts cheerful meals that hug your feelings while balancing your body."
    >
      <section className="rounded-[3rem] bg-white/70 p-6 shadow-candy backdrop-blur-2xl sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
              How are you feeling right now?
            </h2>
            <p className="max-w-xl text-base font-medium text-foreground/70">
              Pick a mood bubble to unlock instantly curated meals, snacks, and sips that keep your
              mind bright and your body buzzing.
            </p>
          </div>
          <span className="inline-flex max-w-fit items-center gap-2 rounded-full bg-gradient-to-r from-playful-sky/70 via-playful-mint/70 to-playful-lemon/70 px-4 py-2 text-sm font-semibold text-primary shadow-bubble">
            <span role="img" aria-hidden>
              🧠
            </span>
            AI mood matcher online
          </span>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {moodOptions.map((option) => (
            <MoodButton
              key={option.mood}
              emoji={option.emoji}
              label={option.label}
              mood={option.mood}
              active={activeMood === option.mood}
              onClick={() => setActiveMood(option.mood)}
            />
          ))}
        </div>
        <p className="mt-6 rounded-[2.5rem] bg-gradient-to-r from-playful-peach/40 via-playful-pink/40 to-playful-sky/40 px-6 py-4 text-base font-semibold text-foreground">
          {moodTagline[activeMood]}
        </p>
      </section>

      <section className="mt-10">
        <div className="flex flex-col items-center gap-3 text-center">
          <h3 className="text-3xl font-extrabold text-foreground sm:text-4xl">
            Cheerful plates for your {activeMood} mood
          </h3>
          <p className="max-w-3xl text-base font-medium text-foreground/70">
            Each suggestion is science-backed and emoji-certified. Tap a card to explore swaps, recipes,
            and mindful moments to keep your glow.
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {meals.map((meal, index) => (
            <MoodMealCard key={meal.title} meal={meal} delay={index * 0.12} />
          ))}
        </div>
      </section>
    </NutriMindLayout>
  );
}

type MoodMealCardProps = {
  meal: MoodMeal;
  delay?: number;
};

const MoodMealCard = ({ meal, delay = 0 }: MoodMealCardProps) => {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col gap-5 overflow-hidden rounded-[2.75rem] border border-white/60 bg-white/85 p-6 text-left shadow-bubble transition duration-200 hover:-translate-y-1 hover:shadow-candy",
        "animate-floaty"
      )}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-60", meal.colors)} />
      <div className="absolute inset-2 rounded-[2.5rem] bg-white/80" />
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-3xl">{meal.emoji}</span>
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground/60">
            Mood boost
          </span>
        </div>
        <h4 className="text-xl font-bold text-foreground">{meal.title}</h4>
        <p className="text-sm font-medium text-foreground/70">{meal.benefit}</p>
        <ul className="space-y-3 text-sm font-semibold text-foreground/80">
          {meal.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-3">
              <span className="text-lg">✨</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
