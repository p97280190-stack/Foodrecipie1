import { NutriMindLayout } from "@/components/layout/NutriMindLayout";
import { AuthCard } from "@/components/nutrimind/AuthCard";

export default function LoginPage() {
  return (
    <NutriMindLayout pageEmoji="🍎" pageTitle="Welcome back to NutriMind" pageDescription="Hop in to keep your playful plans, streaks, and happy meals sparkling.">
      <section className="flex justify-center">
        <AuthCard mode="login" />
      </section>
    </NutriMindLayout>
  );
}
