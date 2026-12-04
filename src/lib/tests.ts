import type { Locale } from "@/lib/i18n";
import type { PerformanceHistory } from "@/types/history";

export type TestSlug =
  | "reflexes"
  | "typing"
  | "time-perception"
  | "aim-trainer"
  | "color-vision"
  | "color-memory"
  | "circle-memory"
  | "peripheral-vision";

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface TestDefinition {
  slug: TestSlug;
  historyKey: keyof PerformanceHistory;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  /** What the shared number measures, e.g. "average reaction time". */
  metric: Record<Locale, string>;
  /** Whether a smaller score is the better one. */
  lowerIsBetter: boolean;
  /** Scores outside this range are rejected in share links. */
  min: number;
  max: number;
  /** Worst score that still earns S, A, B, C (in that order). Anything else is D. */
  thresholds: [number, number, number, number];
  format: (score: number) => string;
  /**
   * Rough population model (normal distribution) used for the "faster than ~X %" line.
   * These are estimates built from commonly cited averages, not measurements of our own
   * players. Tests without a credible public reference have no model and show no percentile.
   */
  population?: { mean: number; sd: number };
}

export const TESTS: TestDefinition[] = [
  {
    slug: "reflexes",
    historyKey: "reflex",
    name: { en: "Reaction Time", fr: "Réflexes" },
    description: {
      en: "Measure your raw reaction speed in milliseconds.",
      fr: "Mesurez votre vitesse de réaction brute en millisecondes.",
    },
    metric: { en: "average reaction time", fr: "temps de réaction moyen" },
    lowerIsBetter: true,
    min: 80,
    max: 2000,
    thresholds: [180, 220, 270, 330],
    format: (s) => `${Math.round(s)} ms`,
    population: { mean: 280, sd: 50 },
  },
  {
    slug: "typing",
    historyKey: "typing",
    name: { en: "Typing Speed", fr: "Vitesse de frappe" },
    description: {
      en: "Test your keyboard speed and accuracy (words per minute).",
      fr: "Testez votre rapidité et votre précision au clavier (mots par minute).",
    },
    metric: { en: "words per minute", fr: "mots par minute" },
    lowerIsBetter: false,
    min: 1,
    max: 300,
    thresholds: [100, 75, 55, 35],
    format: (s) => `${Math.round(s)} WPM`,
    population: { mean: 42, sd: 17 },
  },
  {
    slug: "aim-trainer",
    historyKey: "aimTrainer",
    name: { en: "Aim Trainer", fr: "Aim Trainer" },
    description: {
      en: "Improve your click speed and precision.",
      fr: "Améliorez votre précision et votre vitesse de clic.",
    },
    metric: { en: "average time per target", fr: "temps moyen par cible" },
    lowerIsBetter: true,
    min: 100,
    max: 5000,
    thresholds: [400, 550, 700, 900],
    format: (s) => `${Math.round(s)} ms`,
  },
  {
    slug: "color-memory",
    historyKey: "colorMemory",
    name: { en: "Color Memory", fr: "Mémoire des couleurs" },
    description: {
      en: "Memorize longer and longer color sequences.",
      fr: "Mémorisez des séquences de couleurs de plus en plus longues.",
    },
    metric: { en: "levels completed", fr: "niveaux réussis" },
    lowerIsBetter: false,
    min: 0,
    max: 200,
    thresholds: [15, 11, 8, 5],
    format: (s) => `${Math.round(s)}`,
  },
  {
    slug: "time-perception",
    historyKey: "timePerception",
    name: { en: "Time Perception", fr: "Perception du temps" },
    description: {
      en: "See how precisely you can estimate a time interval.",
      fr: "Évaluez votre capacité à estimer un intervalle de temps.",
    },
    metric: { en: "gap from the target", fr: "écart avec la cible" },
    lowerIsBetter: true,
    min: 0,
    max: 60000,
    thresholds: [100, 300, 700, 1500],
    format: (s) => `${(s / 1000).toFixed(3)} s`,
  },
  {
    slug: "peripheral-vision",
    historyKey: "peripheralVision",
    name: { en: "Peripheral Vision", fr: "Vision périphérique" },
    description: {
      en: "Train your field of view and spatial attention.",
      fr: "Entraînez votre champ de vision et votre attention spatiale.",
    },
    metric: { en: "average reaction time", fr: "temps de réaction moyen" },
    lowerIsBetter: true,
    min: 80,
    max: 5000,
    thresholds: [350, 450, 600, 800],
    format: (s) => `${Math.round(s)} ms`,
  },
  {
    slug: "circle-memory",
    historyKey: "circleMemory",
    name: { en: "Circle Memory", fr: "Circle Memory" },
    description: {
      en: "Recall a color and its position from memory.",
      fr: "Retrouvez de mémoire une couleur et sa position.",
    },
    metric: { en: "average match", fr: "correspondance moyenne" },
    lowerIsBetter: false,
    min: 0,
    max: 100,
    thresholds: [95, 85, 70, 50],
    format: (s) => `${Math.round(s)}%`,
  },
  {
    slug: "color-vision",
    historyKey: "colorSensitivity",
    name: { en: "Color Sensitivity", fr: "Sensibilité aux couleurs" },
    description: {
      en: "Tell apart the subtlest shades of color.",
      fr: "Distinguez les nuances de couleur les plus subtiles.",
    },
    metric: { en: "levels completed", fr: "niveaux réussis" },
    lowerIsBetter: false,
    min: 0,
    max: 500,
    thresholds: [30, 22, 15, 8],
    format: (s) => `${Math.round(s)}`,
  },
];

export function getTest(slug: string): TestDefinition | undefined {
  return TESTS.find((test) => test.slug === slug);
}

/** Parses the score segment of a share link; returns null when it is not a plausible score. */
export function parseScore(test: TestDefinition, raw: string | null | undefined): number | null {
  if (!raw || !/^\d{1,6}$/.test(raw)) return null;
  const score = Number(raw);
  if (score < test.min || score > test.max) return null;
  return score;
}

export function isBetter(test: TestDefinition, a: number, b: number): boolean {
  return test.lowerIsBetter ? a < b : a > b;
}

export function getGrade(test: TestDefinition, score: number): Grade {
  const grades: Grade[] = ["S", "A", "B", "C"];
  for (let i = 0; i < grades.length; i++) {
    const limit = test.thresholds[i];
    if (test.lowerIsBetter ? score <= limit : score >= limit) return grades[i];
  }
  return "D";
}

// Abramowitz & Stegun 7.1.26 approximation of the error function (max error ~1.5e-7).
function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const poly = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  return sign * (1 - poly * Math.exp(-ax * ax));
}

/**
 * Estimated share of people this score beats (1–99), or null when the test has no
 * population model. See `TestDefinition.population` for what the estimate is based on.
 */
export function getPercentile(test: TestDefinition, score: number): number | null {
  if (!test.population) return null;
  const { mean, sd } = test.population;
  const below = 0.5 * (1 + erf((score - mean) / (sd * Math.SQRT2)));
  const beaten = test.lowerIsBetter ? 1 - below : below;
  return Math.min(99, Math.max(1, Math.round(beaten * 100)));
}

export function sharePath(test: TestDefinition, score: number): string {
  return `/r/${test.slug}/${Math.round(score)}`;
}
