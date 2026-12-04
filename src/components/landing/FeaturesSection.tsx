"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useLocale, useT } from "@/lib/i18n";
import { getBestScore } from "@/lib/profile";
import { TEST_STYLE } from "@/lib/testStyle";
import { TESTS, getGrade } from "@/lib/tests";
import type { PerformanceHistory } from "@/types/history";

const translations = {
  en: {
    title: "The eight tests",
    subtitle: "Your best result on each one appears here once you have played it.",
    best: "Your best",
    notPlayed: "Not played yet",
  },
  fr: {
    title: "Les huit tests",
    subtitle: "Votre meilleur résultat à chacun s'affiche ici dès que vous y avez joué.",
    best: "Votre record",
    notPlayed: "Pas encore joué",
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

/** Results board: one row per test, with the visitor's personal best. */
export function FeaturesSection() {
  const t = useT(translations);
  const { locale } = useLocale();
  const [history] = useLocalStorage<PerformanceHistory>("performance-history", emptyHistory);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="container mx-auto max-w-6xl px-4 py-16">
      <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{t.title}</h2>
      <p className="mt-2 text-muted-foreground">{t.subtitle}</p>

      <ul className="mt-8 border-t border-border">
        {TESTS.map((test) => {
          const { color, icon: Icon } = TEST_STYLE[test.slug];
          const best = mounted ? getBestScore(test.slug, history) : null;
          return (
            <li key={test.slug} className="border-b border-border">
              <Link
                href={`/${test.slug}`}
                className="group grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 py-4 outline-none transition-colors hover:bg-card focus-visible:bg-card sm:grid-cols-[auto_minmax(0,2fr)_minmax(0,3fr)_auto] sm:px-3"
              >
                <span className="row-span-2 flex h-11 w-11 items-center justify-center rounded-xl sm:row-span-1" style={{ backgroundColor: `${color}26`, color }}>
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-display text-2xl font-extrabold leading-tight tracking-tight group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 sm:text-3xl">
                  {test.name[locale]}
                </span>
                <span className="col-start-2 text-sm text-muted-foreground sm:col-start-3">{test.description[locale]}</span>
                <span className="col-start-2 text-sm sm:col-start-4 sm:min-w-[9rem] sm:text-right">
                  {best !== null ? (
                    <>
                      <span className="text-muted-foreground">{t.best} </span>
                      <span className="font-semibold tabular-nums">{test.format(best)}</span>
                      <span className="ml-2 font-display text-lg font-extrabold" style={{ color }}>
                        {getGrade(test, best)}
                      </span>
                    </>
                  ) : (
                    <span className="text-muted-foreground">{t.notPlayed}</span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
