import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type MoodType = "happy" | "stressed" | "tired" | "sad" | "excited" | "balanced";

const moodGradient: Record<MoodType, string> = {
  happy: "from-playful-lemon via-playful-peach to-playful-pink",
  stressed: "from-playful-pink via-playful-peach to-playful-sky",
  tired: "from-playful-sky via-playful-mint to-playful-lemon",
  sad: "from-playful-sky via-playful-pink to-playful-mint",
  excited: "from-playful-peach via-playful-lemon to-playful-mint",
  balanced: "from-playful-mint via-playful-sky to-playful-lemon",
};

const moodAura: Record<MoodType, string> = {
  happy: "from-playful-lemon/70 to-playful-pink/60",
  stressed: "from-playful-pink/70 to-playful-sky/60",
  tired: "from-playful-sky/70 to-playful-lemon/60",
  sad: "from-playful-sky/70 to-playful-mint/60",
  excited: "from-playful-peach/70 to-playful-mint/60",
  balanced: "from-playful-mint/70 to-playful-lemon/60",
};

export interface MoodButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  emoji: string;
  label: string;
  mood: MoodType;
  active?: boolean;
}

export const MoodButton = ({
  emoji,
  label,
  mood,
  active,
  className,
  ...props
}: MoodButtonProps) => {
  return (
    <button
      type="button"
      className={cn(
        "group relative flex min-w-[140px] flex-col items-center gap-2 overflow-hidden rounded-[2.25rem] border border-white/70 bg-white/85 px-5 py-4 text-sm font-semibold text-foreground/80 shadow-bubble transition-all duration-200 hover:-translate-y-1 hover:shadow-candy focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40",
        active && "scale-[1.05] border-primary bg-white text-primary",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "absolute inset-0 rounded-[2.25rem] bg-gradient-to-br opacity-0 transition duration-200 group-hover:opacity-100",
          moodGradient[mood]
        )}
      />
      <div className="absolute inset-[6px] rounded-[2rem] bg-white/90" />
      <div
        className={cn(
          "absolute inset-x-6 top-2 h-6 rounded-full bg-gradient-to-r opacity-0 blur-md transition duration-200 group-hover:opacity-90",
          moodAura[mood]
        )}
      />
      <div className="relative z-10 flex flex-col items-center gap-2">
        <span className="text-3xl drop-shadow-sm">{emoji}</span>
        <span className="text-base font-bold">{label}</span>
      </div>
    </button>
  );
};
