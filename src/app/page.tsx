import type { Metadata } from "next";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Footer } from "@/components/landing/Footer";
import { DailyChallengeCard } from "@/components/DailyChallenge";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Mindful Metrics: reaction time, typing, aim and memory tests" },
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Mindful Metrics",
  url: SITE_URL,
  inLanguage: ["en", "fr"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <section className="container mx-auto max-w-6xl px-4">
        <DailyChallengeCard />
      </section>
      <FeaturesSection />
      <Footer />
    </>
  );
}
