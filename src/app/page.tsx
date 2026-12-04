import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Footer } from "@/components/landing/Footer";
import { DailyChallengeCard } from "@/components/DailyChallenge";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <main>
        <HeroSection />
        {/* The landing page is always dark, whatever theme the rest of the app uses. */}
        <section className="dark bg-slate-950 px-4">
          <DailyChallengeCard className="container mx-auto max-w-3xl" />
        </section>
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
