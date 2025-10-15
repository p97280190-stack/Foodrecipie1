import { NutriMindLayout } from "@/components/layout/NutriMindLayout";

const bodyFocus = [
  {
    icon: "💇",
    title: "Shiny Hair",
    blurb: "Protein pals, omega hugs, and biotin sprinkles queued to pamper your strands.",
  },
  {
    icon: "💅",
    title: "Glow Skin",
    blurb: "Hydrating fruits and collagen friends waiting to join the spa party on your skin.",
  },
  {
    icon: "🦴",
    title: "Strong Bones",
    blurb: "Calcium cuties and vitamin D sunshine ready to build sturdy superpowers.",
  },
  {
    icon: "⚡",
    title: "Super Energy",
    blurb: "Iron, B12, and friendly fats ready to recharge every single cell.",
  },
];

export default function BodyPage() {
  return (
    <NutriMindLayout
      pageEmoji="🌟"
      pageTitle="Body Fixer Lab"
      pageDescription="Pick a body boost and NutriMind will pop open a carousel of foods, habits, and mini-celebrations tailored to your glow goals."
    >
      <section className="rounded-[3rem] bg-white/70 p-6 text-center shadow-candy backdrop-blur-xl sm:p-8">
        <p className="mx-auto max-w-2xl text-base font-medium text-foreground/70">
          This playful lab is primed for more detail. Tell me which boosters you want first and we’ll
          spin up interactive pop-ups, ingredient stories, and bubbly progress games just for you.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {bodyFocus.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-3 rounded-[2.5rem] border border-white/60 bg-white/80 p-6 text-left shadow-bubble"
            >
              <span className="text-4xl">{item.icon}</span>
              <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
              <p className="text-sm font-medium text-foreground/70">{item.blurb}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm font-semibold text-primary">
          Want a specific flow here? Just ask and we’ll craft it on the next pass! 💚
        </p>
      </section>
    </NutriMindLayout>
  );
}
