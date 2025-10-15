import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type AccentTone = "pink" | "mint" | "sky" | "lemon" | "peach";

const accentGradient: Record<AccentTone, string> = {
  pink: "from-playful-pink/70 via-playful-peach/60 to-playful-pink/80",
  mint: "from-playful-mint/70 via-playful-sky/60 to-playful-mint/80",
  sky: "from-playful-sky/70 via-playful-mint/60 to-playful-sky/80",
  lemon: "from-playful-lemon/70 via-playful-peach/60 to-playful-lemon/80",
  peach: "from-playful-peach/70 via-playful-pink/60 to-playful-peach/80",
};

interface FeatureCardProps {
  emoji: string;
  title: string;
  description: string;
  to: string;
  accent?: AccentTone;
  cta?: string;
}

export const FeatureCard = ({
  emoji,
  title,
  description,
  to,
  accent = "mint",
  cta = "Dive in",
}: FeatureCardProps) => {
  return (
    <Link
      to={to}
      className="group relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-[2.5rem] border border-white/60 bg-white/70 p-6 shadow-bubble transition-transform duration-200 hover:-translate-y-1 hover:shadow-candy"
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-32 w-full bg-gradient-to-br opacity-70 blur-2xl transition duration-300 group-hover:opacity-95",
          accentGradient[accent]
        )}
      />
      <div className="relative z-10 flex flex-1 flex-col gap-5">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/80 text-4xl shadow-md">
          {emoji}
        </span>
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-foreground">{title}</h3>
          <p className="text-sm font-medium text-foreground/70 md:text-base">
            {description}
          </p>
        </div>
        <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary">
          {cta} <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
};
