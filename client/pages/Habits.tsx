import { NutriMindLayout } from "@/components/layout/NutriMindLayout";

const habitPreview = [
  {
    title: "Energy Ring",
    emoji: "🔆",
    status: "72% glowing",
    note: "Dance breaks and berry snacks boost your shine.",
  },
  {
    title: "Mood Meter",
    emoji: "😊",
    status: "Happy waves",
    note: "Journaling and herbal tea keep the vibes bright.",
  },
  {
    title: "Veggie Quest",
    emoji: "🥒",
    status: "5 colors today",
    note: "Crunchy carrots unlocked the Rainbow Rookie badge!",
  },
];

export default function HabitsPage() {
  return (
    <NutriMindLayout
      pageEmoji="📊"
      pageTitle="Habit Tracker Dashboard"
      pageDescription="Soon you'll see bubbly charts, celebratory streaks, and daily encouragement. Let me know what to highlight first!"
    >
      <section className="rounded-[3rem] bg-white/70 p-6 text-center shadow-candy backdrop-blur-xl sm:p-8">
        <p className="mx-auto max-w-2xl text-base font-medium text-foreground/70">
          This dashboard shell is ready for deeper tracking. Tell me the widgets, charts, or streak
          mechanics you care about so I can craft them in the next pass.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {habitPreview.map((habit) => (
            <div
              key={habit.title}
              className="flex flex-col gap-3 rounded-[2.5rem] border border-white/60 bg-white/80 p-6 text-left shadow-bubble"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{habit.emoji}</span>
                <span className="rounded-full bg-playful-mint/40 px-3 py-1 text-xs font-semibold text-primary">
                  {habit.status}
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground">{habit.title}</h3>
              <p className="text-sm font-medium text-foreground/70">{habit.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm font-semibold text-primary">
          Request the next set of charts and we’ll build them together—ready when you are! 🌞
        </p>
      </section>
    </NutriMindLayout>
  );
}
