"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";
import { getGrade, getPercentile, getTest } from "@/lib/tests";
import { cn } from "@/lib/utils";

const translations = {
  en: {
    idle: "Press to start",
    arming: "Wait for the lights to go out",
    go: "Now!",
    jump: "Jump start. The lights were still on.",
    again: "Try again",
    full: "Run the full test",
    grade: (g: string) => `Grade ${g}`,
    percentile: (p: number) => `faster than about ${p}% of people (estimate)`,
    oneTry: "One try only. The full test averages five.",
    label: "Reaction test: press when the five lights go out",
  },
  fr: {
    idle: "Appuyez pour démarrer",
    arming: "Attendez l'extinction des feux",
    go: "Maintenant !",
    jump: "Faux départ. Les feux étaient encore allumés.",
    again: "Réessayer",
    full: "Faire le test complet",
    grade: (g: string) => `Note ${g}`,
    percentile: (p: number) => `plus rapide qu'environ ${p} % des gens (estimation)`,
    oneTry: "Un seul essai. Le test complet fait la moyenne de cinq.",
    label: "Test de réaction : appuyez quand les cinq feux s'éteignent",
  },
};

type Phase = "idle" | "arming" | "go" | "result" | "jump";

const LIGHTS = 5;
const LIGHT_INTERVAL = 550;

/**
 * Playable start-light gantry: five lights come on one by one, go out after a random
 * hold, and the visitor's reaction time is measured. One try, nothing is stored.
 */
export function StartLights() {
  const t = useT(translations);
  const [phase, setPhase] = useState<Phase>("idle");
  const [lit, setLit] = useState(0);
  const [time, setTime] = useState(0);
  const timers = useRef<number[]>([]);
  const goAt = useRef(0);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const arm = useCallback(() => {
    clearTimers();
    setLit(0);
    setPhase("arming");
    for (let i = 1; i <= LIGHTS; i++) {
      timers.current.push(window.setTimeout(() => setLit(i), i * LIGHT_INTERVAL));
    }
    const hold = 800 + Math.random() * 2200;
    timers.current.push(
      window.setTimeout(() => {
        setLit(0);
        setPhase("go");
        goAt.current = performance.now();
      }, LIGHTS * LIGHT_INTERVAL + hold),
    );
  }, [clearTimers]);

  const press = useCallback(() => {
    if (phase === "arming") {
      clearTimers();
      setLit(0);
      setPhase("jump");
    } else if (phase === "go") {
      setTime(Math.round(performance.now() - goAt.current));
      setPhase("result");
    } else {
      arm();
    }
  }, [phase, arm, clearTimers]);

  const reflexes = getTest("reflexes");
  const plausible = reflexes && time >= reflexes.min && time <= reflexes.max;
  const percentile = reflexes && plausible ? getPercentile(reflexes, time) : null;

  return (
    <div className="w-full">
      <button
        type="button"
        aria-label={t.label}
        onPointerDown={(e) => {
          e.preventDefault();
          press();
        }}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            press();
          }
        }}
        className={cn(
          "flex w-full touch-none select-none flex-col items-center justify-center gap-8 rounded-3xl border-2 px-6 py-10 outline-none transition-colors duration-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:py-14",
          phase === "go" ? "border-success bg-success/15" : "border-border bg-card",
        )}
      >
        <div className="flex gap-3 rounded-2xl bg-background/70 p-3 sm:gap-4 sm:p-4" aria-hidden>
          {Array.from({ length: LIGHTS }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-10 w-10 rounded-full border-2 sm:h-14 sm:w-14",
                i < lit ? "border-warning bg-warning shadow-[0_0_24px_hsl(var(--warning)/0.7)]" : "border-border bg-muted",
              )}
            />
          ))}
        </div>

        <div className="flex min-h-[7.5rem] flex-col items-center justify-center text-center" aria-live="polite">
          {phase === "result" ? (
            <>
              <div className="font-display text-7xl font-extrabold leading-none tabular-nums sm:text-8xl">
                {time} <span className="text-4xl sm:text-5xl">ms</span>
              </div>
              {reflexes && plausible && (
                <div className="mt-2 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{t.grade(getGrade(reflexes, time))}</span>
                  {percentile !== null && <>, {t.percentile(percentile)}</>}
                </div>
              )}
            </>
          ) : (
            <div
              className={cn(
                "font-display text-3xl font-extrabold leading-tight sm:text-4xl",
                phase === "go" && "text-success",
                phase === "jump" && "text-warning",
              )}
            >
              {phase === "idle" && t.idle}
              {phase === "arming" && t.arming}
              {phase === "go" && t.go}
              {phase === "jump" && t.jump}
            </div>
          )}
        </div>
      </button>

      <div className="mt-4 flex min-h-10 flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{t.oneTry}</p>
        {(phase === "result" || phase === "jump") && (
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-full" onClick={arm}>
              {t.again}
            </Button>
            <Button asChild className="rounded-full">
              <Link href="/reflexes">{t.full}</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
