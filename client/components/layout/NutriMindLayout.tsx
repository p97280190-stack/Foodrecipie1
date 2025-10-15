import { PropsWithChildren } from "react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Mood Plans", to: "/mood" },
  { label: "Body Fixer", to: "/body" },
  { label: "Fridge Magic", to: "/fridge" },
  { label: "Habit Glow", to: "/habits" },
  { label: "My Profile", to: "/profile" },
];

type NutriMindLayoutProps = PropsWithChildren<{
  pageEmoji?: string;
  pageTitle?: string;
  pageDescription?: string;
}>;

export const NutriMindLayout = ({
  children,
  pageEmoji,
  pageTitle,
  pageDescription,
}: NutriMindLayoutProps) => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <PlayfulBackdrop />
      <FloatingDecoration />
      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-white/50">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
            <Link to="/" className="flex items-center gap-3">
              <span className="text-3xl md:text-4xl animate-bounceTwist">🍉</span>
              <div>
                <p className="text-xl font-bold leading-none text-primary md:text-2xl">
                  NutriMind
                </p>
                <p className="text-xs font-medium uppercase tracking-wide text-foreground/70 md:text-sm">
                  Healthy feels happy
                </p>
              </div>
            </Link>
            <nav className="hidden items-center gap-1 rounded-full bg-white/70 px-2 py-1 shadow-candy backdrop-blur-xl md:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
                      isActive
                        ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-bubble"
                        : "text-foreground/70 hover:text-foreground hover:bg-white/80"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="hidden rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-foreground/80 shadow-sm transition hover:bg-white md:inline-flex"
              >
                Log in
              </Link>
              <Link to="/signup" className="glow-button">
                Start Now
              </Link>
            </div>
          </div>
        </header>
        {(pageTitle || pageDescription || pageEmoji) && (
          <div className="mx-auto mt-6 w-full max-w-5xl rounded-[2.75rem] bg-white/70 px-6 py-6 text-center shadow-bubble backdrop-blur-2xl sm:px-10 sm:py-10">
            <div className="flex flex-col items-center gap-4">
              {pageEmoji && (
                <span className="text-5xl animate-floaty drop-shadow-sm">{pageEmoji}</span>
              )}
              {pageTitle && (
                <h1 className="text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
                  {pageTitle}
                </h1>
              )}
              {pageDescription && (
                <p className="max-w-2xl text-base text-foreground/70 sm:text-lg">
                  {pageDescription}
                </p>
              )}
            </div>
          </div>
        )}
        <main className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-10">
          {children}
        </main>
        <footer className="mt-10 bg-gradient-to-r from-playful-sky via-playful-peach to-playful-pink/90">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8 text-foreground">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🌿</span>
                <p className="text-lg font-semibold">
                  NutriMind keeps your meals merry & your body glowing!
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {navItems.map((item) => (
                  <NavLink
                    key={`footer-${item.to}`}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-foreground/75 transition hover:shadow-lg",
                        isActive && "bg-white text-primary"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
            <p className="text-sm font-medium text-foreground/70">
              Made with sprinkles of joy, a pinch of science, and lots of love 💛
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

const floatingEmojis = [
  { emoji: "🍎", position: "left-[5%] top-28" },
  { emoji: "🥕", position: "left-[12%] top-[55%]" },
  { emoji: "🍉", position: "left-[45%] top-16" },
  { emoji: "🥑", position: "right-[14%] top-32" },
  { emoji: "🫐", position: "right-[6%] top-[60%]" },
  { emoji: "😋", position: "right-[25%] top-[80%]" },
];

const FloatingDecoration = () => {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {floatingEmojis.map((item, index) => (
        <span
          key={item.emoji + index}
          className={cn(
            "absolute text-4xl sm:text-5xl md:text-6xl opacity-75",
            item.position
          )}
          style={{ animationDelay: `${index * 0.6}s` }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
};

const PlayfulBackdrop = () => {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute left-[-10%] top-[-10%] h-[280px] w-[280px] rounded-full bg-playful-pink/60 blur-3xl" />
      <div className="absolute right-[-12%] top-32 h-[320px] w-[320px] rounded-full bg-playful-mint/60 blur-3xl" />
      <div className="absolute left-[20%] top-[60%] h-[240px] w-[240px] rounded-full bg-playful-lemon/55 blur-3xl" />
      <div className="absolute right-[30%] bottom-[-12%] h-[280px] w-[280px] rounded-full bg-playful-sky/60 blur-3xl" />
      <div className="absolute bottom-[-48px] left-0 h-[160px] w-full overflow-hidden">
        <div className="animate-waveSlide h-full w-[200%] rounded-[46%] bg-gradient-to-r from-playful-lemon/60 via-playful-sky/50 to-playful-peach/60 blur-2xl" />
      </div>
    </div>
  );
};
