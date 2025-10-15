import { NutriMindLayout } from "@/components/layout/NutriMindLayout";

const badges = [
  { emoji: "🏅", title: "Streak Sprout", detail: "Logged mood check-ins five days in a row." },
  { emoji: "🍇", title: "Fruit Fanatic", detail: "Tried four new produce pals this week." },
  { emoji: "💧", title: "Hydration Hero", detail: "Hit water goals with sparkle reminders." },
];

export default function ProfilePage() {
  return (
    <NutriMindLayout
      pageEmoji="😊"
      pageTitle="Your NutriMind Profile"
      pageDescription="Soon you’ll edit goals, measurements, and cheer-worthy badges here. Point me to the data you want captured first."
    >
      <section className="rounded-[3rem] bg-white/70 p-6 text-center shadow-candy backdrop-blur-xl sm:p-8">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
          <div className="relative flex h-32 w-32 items-center justify-center rounded-[2.75rem] bg-gradient-to-br from-playful-pink/70 via-playful-peach/70 to-playful-sky/70 text-5xl shadow-candy">
            <span>👩‍🚀</span>
            <div className="absolute -bottom-4 right-0 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-primary shadow-bubble">
              Edit soon!
            </div>
          </div>
          <p className="text-base font-medium text-foreground/70">
            Let me know the profile inputs, charts, or celebratory badges you’d like and I’ll weave them
            into this space on the next build.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className="flex flex-col gap-3 rounded-[2.5rem] border border-white/60 bg-white/80 p-6 text-left shadow-bubble"
            >
              <span className="text-3xl">{badge.emoji}</span>
              <h3 className="text-xl font-bold text-foreground">{badge.title}</h3>
              <p className="text-sm font-medium text-foreground/70">{badge.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm font-semibold text-primary">
          Ask for the exact fields or badges you need and we’ll craft them next! 🌈
        </p>
      </section>
    </NutriMindLayout>
  );
}
