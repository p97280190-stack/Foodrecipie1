import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { NutriMindLayout } from "@/components/layout/NutriMindLayout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <NutriMindLayout pageEmoji="🧭" pageTitle="Lost in the snack jungle?" pageDescription="That page isn’t baked yet, but tap a cheerful button below to hop back into your NutriMind adventures.">
      <section className="flex flex-col items-center gap-6 rounded-[3rem] bg-white/70 p-6 text-center shadow-candy backdrop-blur-xl sm:p-10">
        <div className="flex items-center gap-3 rounded-full bg-gradient-to-r from-playful-sky/70 via-playful-mint/70 to-playful-peach/70 px-5 py-2 text-sm font-semibold text-primary">
          <span role="img" aria-hidden>
            🛟
          </span>
          404 — page not found
        </div>
        <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
          Whoops! That rainbow road isn’t ready.
        </h2>
        <p className="max-w-2xl text-base font-medium text-foreground/70">
          Maybe the link did a silly flip or the page hasn’t been sprinkled with magic yet. Let’s jump
          somewhere fun!
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="glow-button">
            Take me home 🍉
          </Link>
          <Link
            to="/mood"
            className="rounded-full border border-primary/20 bg-white/80 px-6 py-3 text-base font-semibold text-primary shadow-sm transition hover:border-primary hover:shadow-bubble"
          >
            Explore moods 😋
          </Link>
        </div>
      </section>
    </NutriMindLayout>
  );
};

export default NotFound;
