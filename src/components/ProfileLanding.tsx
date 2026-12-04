"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProfileRadar } from "@/components/ProfileRadar";
import { useT } from "@/lib/i18n";
import { PROFILE_AXES, countPlayed, getGlobalScore, type ProfilePoints } from "@/lib/profile";

const translations = {
  en: {
    eyebrow: "Someone shared their profile",
    title: "Brain score",
    basis: (n: number, total: number) => `Across ${n} of ${total} tests`,
    cta: "Find out mine",
    mine: "My profile",
    disclaimer: "Shared profiles are self-reported.",
  },
  fr: {
    eyebrow: "On vous partage un profil",
    title: "Score cérébral",
    basis: (n: number, total: number) => `Sur ${n} tests sur ${total}`,
    cta: "Découvrir le mien",
    mine: "Mon profil",
    disclaimer: "Les profils partagés sont déclaratifs.",
  },
};

export function ProfileLanding({ points }: { points: ProfilePoints }) {
  const t = useT(translations);
  const score = getGlobalScore(points);

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mb-6 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
        {t.eyebrow}
      </div>

      <h1 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground">{t.title}</h1>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-7xl font-black tabular-nums tracking-tight sm:text-8xl">{score}</span>
        <span className="text-xl text-muted-foreground">/ 100</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{t.basis(countPlayed(points), PROFILE_AXES.length)}</p>

      <ProfileRadar points={points} className="mt-6" />

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Button asChild size="lg" className="rounded-full px-8">
          <Link href="/reflexes">
            {t.cta}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="ghost" className="rounded-full">
          <Link href="/profile">{t.mine}</Link>
        </Button>
      </div>

      <p className="mt-8 text-xs text-muted-foreground/70">{t.disclaimer}</p>
    </div>
  );
}
