import { NutriMindLayout } from "@/components/layout/NutriMindLayout";

const readyIdeas = [
  {
    emoji: "🥦",
    title: "Veggie Jam Session",
    text: "Roast, blend, and remix leftover greens into creamy soup beats.",
  },
  {
    emoji: "🍌",
    title: "Banana Pancake Parade",
    text: "Two bananas, one egg, and a sprinkle of oats make fluffy smiles.",
  },
  {
    emoji: "🥚",
    title: "Egg-cited Bento",
    text: "Layer boiled eggs, crunchy veggies, and grain confetti for lunch joy.",
  },
];

export default function FridgePage() {
  return (
    <NutriMindLayout
      pageEmoji="🧊"
      pageTitle="Fridge-to-Meal Playground"
      pageDescription="Type what's in your fridge and NutriMind will paint instant recipes with emojis, cute art, and nutrient notes."
    >
      <section className="rounded-[3rem] bg-white/70 p-6 text-center shadow-candy backdrop-blur-xl sm:p-8">
        <p className="mx-auto max-w-2xl text-base font-medium text-foreground/70">
          This cheerful kitchen is warming up. Share the ingredients or interactions you want to see, and
          I’ll whisk up tailored recipe cards, grocery tips, and animations in the next iteration.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {readyIdeas.map((idea) => (
            <div
              key={idea.title}
              className="flex flex-col gap-4 rounded-[2.5rem] border border-white/60 bg-white/80 p-6 text-left shadow-bubble"
            >
              <span className="text-4xl">{idea.emoji}</span>
              <h3 className="text-xl font-bold text-foreground">{idea.title}</h3>
              <p className="text-sm font-medium text-foreground/70">{idea.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm font-semibold text-primary">
          Ready for specific recipe cards? Let me know and this page will blossom with them next! 🍳
        </p>
      </section>
    </NutriMindLayout>
  );
}
