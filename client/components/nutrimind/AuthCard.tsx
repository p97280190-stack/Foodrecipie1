import { Link } from "react-router-dom";

interface AuthCardProps {
  mode: "login" | "signup";
}

const floatingBits = ["🍎", "🥕", "🍇", "🥑", "😋", "💪", "🌿"];

export const AuthCard = ({ mode }: AuthCardProps) => {
  const isSignup = mode === "signup";

  return (
    <div className="relative mx-auto flex w-full max-w-xl flex-col items-center gap-6 overflow-hidden rounded-[3rem] border border-white/70 bg-white/75 p-8 text-center shadow-candy backdrop-blur-xl">
      <div className="absolute inset-0">
        {floatingBits.map((bit, index) => (
          <span
            key={bit + index}
            className="absolute text-3xl opacity-70"
            style={{
              top: `${15 + (index * 13) % 70}%`,
              left: `${10 + (index * 17) % 80}%`,
              animation: `floaty 4.5s ease-in-out ${index * 0.35}s infinite`,
            }}
          >
            {bit}
          </span>
        ))}
      </div>
      <div className="relative z-10 flex flex-col gap-4">
        <div className="inline-flex items-center justify-center gap-3 self-center rounded-full bg-gradient-to-r from-playful-pink/60 via-playful-lemon/60 to-playful-sky/60 px-4 py-2 text-sm font-semibold text-primary">
          <span role="img" aria-hidden>
            🍇
          </span>
          {isSignup ? "Welcome to the glow fam" : "Welcome back, glow friend"}
        </div>
        <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl">
          {isSignup ? "Let’s start your healthy journey!" : "Ready to keep glowing?"}
        </h1>
        <p className="text-base font-medium text-foreground/70">
          {isSignup
            ? "Create your NutriMind buddy account and unlock colorful meal magic tailored to your moods."
            : "Log in to continue your playful plans, streaks, and joyful food adventures."}
        </p>
      </div>
      <form className="relative z-10 flex w-full flex-col gap-4 text-left">
        {isSignup && (
          <label className="flex flex-col gap-2 text-sm font-semibold text-foreground/70">
            Display Name
            <input
              type="text"
              placeholder="Sunny Superstar"
              className="rounded-[1.8rem] border border-white/70 bg-white/90 px-5 py-3 text-base font-medium text-foreground shadow-bubble focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/30"
            />
          </label>
        )}
        <label className="flex flex-col gap-2 text-sm font-semibold text-foreground/70">
          Email
          <input
            type="email"
            placeholder="you@nutrimind.fun"
            className="rounded-[1.8rem] border border-white/70 bg-white/90 px-5 py-3 text-base font-medium text-foreground shadow-bubble focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/30"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-foreground/70">
          Password
          <input
            type="password"
            placeholder={isSignup ? "Create a sparkle password" : "Enter your sparkle password"}
            className="rounded-[1.8rem] border border-white/70 bg-white/90 px-5 py-3 text-base font-medium text-foreground shadow-bubble focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/30"
          />
        </label>
        {isSignup && (
          <label className="flex flex-col gap-2 text-sm font-semibold text-foreground/70">
            Wellness Goal
            <input
              type="text"
              placeholder="Boost energy & happy skin"
              className="rounded-[1.8rem] border border-white/70 bg-white/90 px-5 py-3 text-base font-medium text-foreground shadow-bubble focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/30"
            />
          </label>
        )}
        <button type="button" className="glow-button mt-2 w-full justify-center">
          {isSignup ? "Create my NutriMind" : "Log me in"}
        </button>
      </form>
      <p className="relative z-10 text-sm font-medium text-foreground/70">
        {isSignup ? (
          <>
            Already glowing with us? <Link to="/login" className="text-primary">Log in</Link>
          </>
        ) : (
          <>
            New to NutriMind? <Link to="/signup" className="text-primary">Create an account</Link>
          </>
        )}
      </p>
    </div>
  );
};
