"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Download, Flame, Link2, Share2, Swords } from "lucide-react";
import { useDailyStreak, useRecordResult } from "@/hooks/useDailyStreak";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocale, useT } from "@/lib/i18n";
import {
  getGrade,
  getPercentile,
  getTest,
  isBetter,
  parseScore,
  sharePath,
  type Grade,
  type TestSlug,
} from "@/lib/tests";

const translations = {
  en: {
    grade: "Grade",
    gradeLabel: { S: "Elite", A: "Excellent", B: "Solid", C: "Average", D: "Warming up" } as Record<Grade, string>,
    percentile: (p: number) => `Better than about ${p}% of people`,
    percentileNote: "Estimate based on published averages",
    share: "Challenge a friend",
    copy: "Copy link",
    copied: "Link copied",
    image: "Image",
    shareText: (name: string, value: string, grade: Grade) =>
      `I got ${value} on ${name} (grade ${grade}). Can you beat me?`,
    challengeWon: (value: string) => `Challenge won: you beat ${value}`,
    challengeLost: (value: string) => `Challenge lost: ${value} still stands`,
    challengeTied: (value: string) => `Dead heat at ${value}`,
    target: (value: string) => `Challenge: beat ${value}`,
    daily: (n: number, streak: number) => `Daily challenge #${n} done · ${streak}-day streak`,
  },
  fr: {
    grade: "Note",
    gradeLabel: { S: "Élite", A: "Excellent", B: "Solide", C: "Dans la moyenne", D: "En rodage" } as Record<Grade, string>,
    percentile: (p: number) => `Mieux qu'environ ${p} % des gens`,
    percentileNote: "Estimation fondée sur des moyennes publiées",
    share: "Défier un ami",
    copy: "Copier le lien",
    copied: "Lien copié",
    image: "Image",
    shareText: (name: string, value: string, grade: Grade) =>
      `J'ai fait ${value} à ${name} (note ${grade}). Tu fais mieux ?`,
    challengeWon: (value: string) => `Défi gagné : vous battez ${value}`,
    challengeLost: (value: string) => `Défi perdu : ${value} tient toujours`,
    challengeTied: (value: string) => `Égalité parfaite à ${value}`,
    target: (value: string) => `Défi : faites mieux que ${value}`,
    daily: (n: number, streak: number) => `Défi du jour n° ${n} réussi · série de ${streak} ${streak > 1 ? "jours" : "jour"}`,
  },
};

const gradeColor: Record<Grade, string> = {
  S: "text-amber-400 border-amber-400/40 bg-amber-400/10",
  A: "text-emerald-400 border-emerald-400/40 bg-emerald-400/10",
  B: "text-sky-400 border-sky-400/40 bg-sky-400/10",
  C: "text-violet-400 border-violet-400/40 bg-violet-400/10",
  D: "text-muted-foreground border-border bg-secondary/40",
};

/** Score to beat, taken from the `?challenge=` query of a challenge link (null when absent). */
export function useChallenge(slug: TestSlug): number | null {
  const [target, setTarget] = useState<number | null>(null);

  useEffect(() => {
    const test = getTest(slug);
    if (!test) return;
    const raw = new URLSearchParams(window.location.search).get("challenge");
    setTarget(parseScore(test, raw));
  }, [slug]);

  return target;
}

/** Thin banner shown above a test when the player arrived through a challenge link. */
export function ChallengeBanner({ slug }: { slug: TestSlug }) {
  const t = useT(translations);
  const target = useChallenge(slug);
  const test = getTest(slug);

  if (!test || target === null) return null;

  return (
    <div className="container max-w-5xl mx-auto px-4 pt-6">
      <div className="flex items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
        <Swords className="h-4 w-4 shrink-0" />
        <span>{t.target(test.format(target))}</span>
      </div>
    </div>
  );
}

interface ResultShareProps {
  slug: TestSlug;
  /** The number that gets shared, in the unit defined for this test in `lib/tests`. */
  score: number;
  className?: string;
}

/** Grade, estimated percentile and share actions for a finished test. */
export function ResultShare({ slug, score, className }: ResultShareProps) {
  const t = useT(translations);
  const { locale } = useLocale();
  const challenge = useChallenge(slug);
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  const record = useRecordResult();
  const { dayNumber, dailySlug, todayResult, streak } = useDailyStreak();
  const recorded = useRef(false);

  // This component mounts once per finished run: count the run for the activity
  // heatmap and, when it is today's test, for the daily challenge and the streak.
  useEffect(() => {
    if (recorded.current || !Number.isFinite(score)) return;
    recorded.current = true;
    record(slug, Math.round(score));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const test = getTest(slug);
  if (!test || !Number.isFinite(score)) return null;

  const rounded = Math.round(score);
  // A result outside the plausible range (e.g. 0 targets hit) is not worth a share link.
  const shareable = rounded >= test.min && rounded <= test.max;
  const grade = getGrade(test, rounded);
  const percentile = shareable ? getPercentile(test, rounded) : null;
  const value = test.format(rounded);
  const path = sharePath(test, rounded);

  const copyLink = async () => {
    const url = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (insecure context, permissions): let the user copy it by hand.
      window.prompt(t.copy, url);
    }
  };

  const share = async () => {
    const url = `${window.location.origin}${path}`;
    const text = t.shareText(test.name[locale], value, grade);
    if (canShare) {
      try {
        await navigator.share({ title: "Mindful Metrics", text, url });
      } catch {
        // The user closed the share sheet: nothing to do.
      }
      return;
    }
    await copyLink();
  };

  let challengeLine: { text: string; won: boolean } | null = null;
  if (challenge !== null) {
    const target = test.format(challenge);
    if (rounded === challenge) challengeLine = { text: t.challengeTied(target), won: true };
    else if (isBetter(test, rounded, challenge)) challengeLine = { text: t.challengeWon(target), won: true };
    else challengeLine = { text: t.challengeLost(target), won: false };
  }

  return (
    <div
      className={cn("mx-auto flex w-full max-w-md flex-col items-center gap-4", className)}
      // Tests listen for Space/Enter on window to restart: keep those keys usable on our buttons.
      onKeyDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "flex h-16 w-16 items-center justify-center rounded-2xl border text-4xl font-black",
            gradeColor[grade],
          )}
          aria-label={`${t.grade} ${grade}`}
        >
          {grade}
        </div>
        <div className="text-left">
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{t.grade}</div>
          <div className="text-lg font-bold">{t.gradeLabel[grade]}</div>
          {percentile !== null && (
            <div className="text-sm text-muted-foreground" title={t.percentileNote}>
              {t.percentile(percentile)}*
            </div>
          )}
        </div>
      </div>

      {challengeLine && (
        <div
          className={cn(
            "flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium",
            challengeLine.won
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
              : "border-destructive/40 bg-destructive/10 text-destructive",
          )}
        >
          <Swords className="h-4 w-4 shrink-0" />
          {challengeLine.text}
        </div>
      )}

      {dayNumber !== null && dailySlug === slug && todayResult && (
        <div className="flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500">
          <Flame className="h-4 w-4 shrink-0 fill-orange-500" />
          {t.daily(dayNumber, streak)}
        </div>
      )}

      {shareable && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button onClick={share} className="rounded-full">
            <Share2 className="mr-2 h-4 w-4" />
            {t.share}
          </Button>
          <Button onClick={copyLink} variant="outline" className="rounded-full">
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Link2 className="mr-2 h-4 w-4" />}
            {copied ? t.copied : t.copy}
          </Button>
          <Button asChild variant="ghost" className="rounded-full">
            <a href={`${path}/opengraph-image`} download={`mindful-metrics-${test.slug}-${rounded}.png`}>
              <Download className="mr-2 h-4 w-4" />
              {t.image}
            </a>
          </Button>
        </div>
      )}

      {percentile !== null && <p className="text-[11px] text-muted-foreground">* {t.percentileNote}</p>}
    </div>
  );
}
