"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Link2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProfileRadar } from "@/components/ProfileRadar";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useLocale, useT } from "@/lib/i18n";
import {
  MIN_TESTS_TO_SHARE,
  PROFILE_AXES,
  countPlayed,
  encodeProfile,
  getGlobalScore,
  getProfilePoints,
} from "@/lib/profile";
import { getTest } from "@/lib/tests";
import type { PerformanceHistory } from "@/types/history";

const translations = {
  en: {
    title: "Brain score",
    outOf: "/ 100",
    basis: (n: number, total: number) => `Based on your best result in ${n} of ${total} tests`,
    empty: "Finish a test to start your profile.",
    unlock: (n: number) => `Play ${n} more ${n === 1 ? "test" : "tests"} to share your profile.`,
    next: "Still to play",
    share: "Share my profile",
    copy: "Copy link",
    copied: "Link copied",
    shareText: (score: number) => `My brain score is ${score}/100 on Mindful Metrics. What's yours?`,
    method: "Each test is converted to 0–100 points from its grade thresholds; the brain score is their average.",
  },
  fr: {
    title: "Score cérébral",
    outOf: "/ 100",
    basis: (n: number, total: number) => `Calculé sur votre meilleur résultat dans ${n} tests sur ${total}`,
    empty: "Terminez un test pour démarrer votre profil.",
    unlock: (n: number) => `Encore ${n} ${n === 1 ? "test" : "tests"} pour pouvoir partager votre profil.`,
    next: "Reste à jouer",
    share: "Partager mon profil",
    copy: "Copier le lien",
    copied: "Lien copié",
    shareText: (score: number) => `Mon score cérébral est de ${score}/100 sur Mindful Metrics. Et le vôtre ?`,
    method: "Chaque test est converti en points de 0 à 100 à partir des seuils de note ; le score cérébral en est la moyenne.",
  },
};

const emptyHistory: PerformanceHistory = {
  reflex: [],
  typing: [],
  timePerception: [],
  aimTrainer: [],
  colorSensitivity: [],
  colorMemory: [],
  circleMemory: [],
  peripheralVision: [],
};

/** Radar of the eight tests plus the single "brain score", with a shareable link. */
export function CognitiveProfile() {
  const t = useT(translations);
  const { locale } = useLocale();
  const [history] = useLocalStorage<PerformanceHistory>("performance-history", emptyHistory);
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  if (!mounted) {
    return <Card className="mb-6 h-72 animate-pulse bg-secondary/20" />;
  }

  const points = getProfilePoints(history);
  const played = countPlayed(points);
  const score = getGlobalScore(points);
  const missing = PROFILE_AXES.filter((_, i) => points[i] === null);
  const shareable = played >= MIN_TESTS_TO_SHARE && score !== null;
  const path = `/p/${encodeProfile(points)}`;

  const copyLink = async () => {
    const url = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t.copy, url);
    }
  };

  const share = async () => {
    if (!canShare || score === null) return copyLink();
    try {
      await navigator.share({
        title: "Mindful Metrics",
        text: t.shareText(score),
        url: `${window.location.origin}${path}`,
      });
    } catch {
      // Share sheet dismissed.
    }
  };

  return (
    <Card className="mb-6">
      <CardContent className="grid items-center gap-6 p-4 sm:p-6 md:grid-cols-2">
        <div className="flex justify-center">
          <ProfileRadar points={points} />
        </div>

        <div className="text-center md:text-left">
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{t.title}</div>
          <div className="mt-1 flex items-baseline justify-center gap-2 md:justify-start">
            <span className="text-6xl font-black tabular-nums tracking-tight text-primary sm:text-7xl">
              {score ?? "--"}
            </span>
            <span className="text-lg font-medium text-muted-foreground">{t.outOf}</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground" title={t.method}>
            {played === 0 ? t.empty : t.basis(played, PROFILE_AXES.length)}
          </p>

          {shareable ? (
            <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
              <Button onClick={share} className="rounded-full">
                <Share2 className="mr-2 h-4 w-4" />
                {t.share}
              </Button>
              <Button onClick={copyLink} variant="outline" className="rounded-full">
                {copied ? <Check className="mr-2 h-4 w-4" /> : <Link2 className="mr-2 h-4 w-4" />}
                {copied ? t.copied : t.copy}
              </Button>
            </div>
          ) : (
            played > 0 && <p className="mt-4 text-sm font-medium">{t.unlock(MIN_TESTS_TO_SHARE - played)}</p>
          )}

          {missing.length > 0 && (
            <div className="mt-5">
              <div className="mb-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{t.next}</div>
              <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                {missing.map((slug) => (
                  <Button key={slug} asChild size="sm" variant="secondary" className="rounded-full">
                    <Link href={`/${slug}`}>
                      {getTest(slug)?.name[locale]}
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
