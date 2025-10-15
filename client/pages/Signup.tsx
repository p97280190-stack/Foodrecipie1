import { NutriMindLayout } from "@/components/layout/NutriMindLayout";
import { AuthCard } from "@/components/nutrimind/AuthCard";

export default function SignupPage() {
  return (
    <NutriMindLayout
      pageEmoji="🌈"
      pageTitle="Join the NutriMind glow crew"
      pageDescription="Answer a few playful prompts and unlock AI-designed meals matched to your moods and body wishes."
    >
      <section className="flex justify-center">
        <AuthCard mode="signup" />
      </section>
    </NutriMindLayout>
  );
}
