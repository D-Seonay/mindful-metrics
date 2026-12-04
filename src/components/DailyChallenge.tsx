"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, Flame, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDailyStreak } from "@/hooks/useDailyStreak";
import { useLocale, useT } from "@/lib/i18n";
import { getGrade, getTest, sharePath, type TestSlug } from "@/lib/tests";
import { cn } from "@/lib/utils";

const translations = {
  en: {
    title: (n: number) => `Daily challenge #${n}`,
    same: "Same test for everyone today",
    play: "Play today's test",
    done: "Done for today",
    again: "Improve my score",
    share: "Share",
    copied: "Copied",
    streak: (n: number) => `${n}-day streak`,
    noStreak: "Play today to start a streak",
    keep: "Come back tomorrow to keep your streak.",
    banner: (n: number) => `Daily challenge #${n}: this run counts for your streak`,
    bannerDone: (n: number) => `Daily challenge #${n} done. You can still improve your score.`,
    shareText: (n: number, name: string, value: string, grade: string, streak: number) =>
      `Mindful Metrics #${n}\n${name}: ${value} (grade ${grade}) 🔥${streak}`,
  },
  fr: {
    title: (n: number) => `Défi du jour n° ${n}`,
    same: "Le même test pour tout le monde aujourd'hui",
    play: "Jouer le test du jour",
    done: "Fait pour aujourd'hui",
    again: "Améliorer mon score",
    share: "Partager",
    copied: "Copié",
    streak: (n: number) => `Série de ${n} ${n > 1 ? "jours" : "jour"}`,
    noStreak: "Jouez aujourd'hui pour lancer une série",
    keep: "Revenez demain pour garder votre série.",
    banner: (n: number) => `Défi du jour n° ${n} : cette partie compte pour votre série`,
    bannerDone: (n: number) => `Défi du jour n° ${n} réussi. Vous pouvez encore améliorer votre score.`,
    shareText: (n: number, name: string, value: string, grade: string, streak: number) =>
      `Mindful Metrics n° ${n}\n${name} : ${value} (note ${grade}) 🔥${streak}`,
  },
};

/** Card presenting today's test, the player's result on it and their streak. */
export function DailyChallengeCard({ className }: { className?: string }) {
  const t = useT(translations);
  const { locale } = useLocale();
  const { streak, dayNumber, dailySlug, todayResult } = useDailyStreak();
  const [copied, setCopied] = useState(false);
  const test = dailySlug ? getTest(dailySlug) : undefined;

  // The date is only known on the client.
  if (!test || dayNumber === null) {
    return <div className={cn("h-36 animate-pulse rounded-2xl border border-border bg-secondary/20", className)} />;
  }

  const share = async () => {
    if (!todayResult) return;
    const value = test.format(todayResult.score);
    const text = t.shareText(dayNumber, test.name[locale], value, getGrade(test, todayResult.score), streak);
    const url = `${window.location.origin}${sharePath(test, todayResult.score)}`;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ text, url });
      } catch {
        // Share sheet dismissed.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t.share, `${text}\n${url}`);
    }
  };

  return (
    <div className={cn("rounded-2xl border border-primary/30 bg-card p-5 text-card-foreground sm:p-6", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary">
          <CalendarCheck className="h-4 w-4" />
          {t.title(dayNumber)}
        </div>
        <div className={cn("flex items-center gap-1.5 text-sm font-medium", streak > 0 ? "text-orange-500" : "text-muted-foreground")}>
          <Flame className={cn("h-4 w-4", streak > 0 && "fill-orange-500")} />
          {streak > 0 ? t.streak(streak) : t.noStreak}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="text-left">
          <div className="text-2xl font-bold">{test.name[locale]}</div>
          {todayResult ? (
            <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-emerald-500" />
              <span>
                {t.done} · <span className="font-semibold text-foreground">{test.format(todayResult.score)}</span> ·{" "}
                {getGrade(test, todayResult.score)}
              </span>
            </div>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">{t.same}</p>
          )}
          {todayResult && <p className="mt-1 text-xs text-muted-foreground">{t.keep}</p>}
        </div>

        <div className="flex flex-wrap gap-2">
          {todayResult ? (
            <>
              <Button onClick={share} className="rounded-full">
                {copied ? <Check className="mr-2 h-4 w-4" /> : <Share2 className="mr-2 h-4 w-4" />}
                {copied ? t.copied : t.share}
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <Link href={`/${test.slug}`}>{t.again}</Link>
              </Button>
            </>
          ) : (
            <Button asChild size="lg" className="rounded-full">
              <Link href={`/${test.slug}`}>
                {t.play}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Thin banner shown above the test that is today's challenge. */
export function DailyBanner({ slug }: { slug: TestSlug }) {
  const t = useT(translations);
  const { dayNumber, dailySlug, todayResult } = useDailyStreak();

  if (dayNumber === null || dailySlug !== slug) return null;

  return (
    <div className="container max-w-5xl mx-auto px-4 pt-6">
      <div className="flex items-center justify-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-500">
        <Flame className="h-4 w-4 shrink-0" />
        <span>{todayResult ? t.bannerDone(dayNumber) : t.banner(dayNumber)}</span>
      </div>
    </div>
  );
}
