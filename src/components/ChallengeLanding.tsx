"use client";

import Link from "next/link";
import { ArrowRight, Swords } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocale, useT } from "@/lib/i18n";
import { getGrade, getPercentile, getTest, type Grade, type TestSlug } from "@/lib/tests";

const translations = {
  en: {
    eyebrow: "You've been challenged",
    grade: "Grade",
    percentile: (p: number) => `Better than about ${p}% of people (estimate)`,
    cta: "Take the challenge",
    other: "See all tests",
    disclaimer: "Scores in challenge links are self-reported.",
  },
  fr: {
    eyebrow: "On vous lance un défi",
    grade: "Note",
    percentile: (p: number) => `Mieux qu'environ ${p} % des gens (estimation)`,
    cta: "Relever le défi",
    other: "Voir tous les tests",
    disclaimer: "Les scores des liens de défi sont déclaratifs.",
  },
};

const gradeColor: Record<Grade, string> = {
  S: "text-amber-400 border-amber-400/40",
  A: "text-emerald-400 border-emerald-400/40",
  B: "text-sky-400 border-sky-400/40",
  C: "text-violet-400 border-violet-400/40",
  D: "text-muted-foreground border-border",
};

export function ChallengeLanding({ slug, score }: { slug: TestSlug; score: number }) {
  const t = useT(translations);
  const { locale } = useLocale();
  const test = getTest(slug);
  if (!test) return null;

  const grade = getGrade(test, score);
  const percentile = getPercentile(test, score);

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
        <Swords className="h-4 w-4" />
        {t.eyebrow}
      </div>

      <h1 className="text-sm font-mono uppercase tracking-[0.3em] text-muted-foreground">{test.name[locale]}</h1>
      <p className="mt-1 text-xs font-mono uppercase tracking-widest text-muted-foreground/70">{test.metric[locale]}</p>

      <div className="mt-6 text-6xl font-black tabular-nums tracking-tight sm:text-8xl">{test.format(score)}</div>

      <div className="mt-8 flex items-center gap-4">
        <div className={cn("flex h-16 w-16 items-center justify-center rounded-2xl border-2 text-4xl font-black", gradeColor[grade])}>
          {grade}
        </div>
        <div className="text-left">
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{t.grade}</div>
          {percentile !== null && <div className="text-sm text-muted-foreground">{t.percentile(percentile)}</div>}
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row">
        <Button asChild size="lg" className="rounded-full px-8">
          <Link href={`/${test.slug}?challenge=${score}`}>
            {t.cta}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="ghost" className="rounded-full">
          <Link href="/">{t.other}</Link>
        </Button>
      </div>

      <p className="mt-10 text-xs text-muted-foreground/70">{t.disclaimer}</p>
    </div>
  );
}
