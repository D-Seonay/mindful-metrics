import type { Locale } from "@/lib/i18n";
import { getTest, isBetter, type TestDefinition, type TestSlug } from "@/lib/tests";
import type { PerformanceHistory } from "@/types/history";

/**
 * Axis order of the cognitive profile. It is baked into shared profile links
 * (`/p/<code>`), so never reorder or remove entries: only append.
 */
export const PROFILE_AXES: TestSlug[] = [
  "reflexes",
  "typing",
  "aim-trainer",
  "color-memory",
  "time-perception",
  "peripheral-vision",
  "circle-memory",
  "color-vision",
];

export const AXIS_LABELS: Record<TestSlug, Record<Locale, string>> = {
  "reflexes": { en: "Reflexes", fr: "Réflexes" },
  "typing": { en: "Typing", fr: "Frappe" },
  "aim-trainer": { en: "Aim", fr: "Visée" },
  "color-memory": { en: "Memory", fr: "Mémoire" },
  "time-perception": { en: "Timing", fr: "Tempo" },
  "peripheral-vision": { en: "Periphery", fr: "Périphérie" },
  "circle-memory": { en: "Recall", fr: "Rappel" },
  "color-vision": { en: "Color", fr: "Couleurs" },
};

/** Number of tests to complete before the profile can be shared. */
export const MIN_TESTS_TO_SHARE = 5;

/** A played axis holds 0–100 points; null means the test has not been played. */
export type ProfilePoints = (number | null)[];

/**
 * Converts a raw test score to 0–100 points by interpolating between the grade
 * thresholds: C = 40, B = 60, A = 75, S = 90, and 100 a good margin past S.
 */
export function getPoints(test: TestDefinition, score: number): number {
  const [s, a, b, c] = test.thresholds;
  const anchors: [number, number][] = test.lowerIsBetter
    ? [[s * 0.7, 100], [s, 90], [a, 75], [b, 60], [c, 40], [c * 2.5, 0]]
    : [[0, 0], [c, 40], [b, 60], [a, 75], [s, 90], [Math.min(s * 1.4, test.max), 100]];

  if (score <= anchors[0][0]) return anchors[0][1];
  for (let i = 1; i < anchors.length; i++) {
    const [x0, y0] = anchors[i - 1];
    const [x1, y1] = anchors[i];
    if (score <= x1) return Math.round(y0 + ((score - x0) / (x1 - x0)) * (y1 - y0));
  }
  return anchors[anchors.length - 1][1];
}

/** The shareable score of every stored result of a test (same unit as `lib/tests`). */
function scoresOf(slug: TestSlug, history: PerformanceHistory): number[] {
  switch (slug) {
    case "reflexes": return (history.reflex ?? []).map((r) => r.time);
    case "typing": return (history.typing ?? []).map((r) => r.wpm);
    case "aim-trainer": return (history.aimTrainer ?? []).map((r) => r.averageTimePerTarget);
    case "color-memory": return (history.colorMemory ?? []).map((r) => r.score);
    case "time-perception": return (history.timePerception ?? []).map((r) => Math.abs(r.difference) * 1000);
    case "peripheral-vision": return (history.peripheralVision ?? []).map((r) => r.averageTime);
    case "circle-memory": return (history.circleMemory ?? []).map((r) => r.score);
    case "color-vision": return (history.colorSensitivity ?? []).map((r) => r.score);
  }
}

/** Personal best of a test, ignoring implausible entries (e.g. an aim run with no hit). */
export function getBestScore(slug: TestSlug, history: PerformanceHistory): number | null {
  const test = getTest(slug);
  if (!test) return null;
  let best: number | null = null;
  for (const score of scoresOf(slug, history)) {
    if (!Number.isFinite(score) || score < test.min || score > test.max) continue;
    if (best === null || isBetter(test, score, best)) best = score;
  }
  return best;
}

export function getProfilePoints(history: PerformanceHistory): ProfilePoints {
  return PROFILE_AXES.map((slug) => {
    const test = getTest(slug);
    const best = getBestScore(slug, history);
    return test && best !== null ? getPoints(test, best) : null;
  });
}

export function countPlayed(points: ProfilePoints): number {
  return points.filter((p) => p !== null).length;
}

/** Average of the played axes (0–100), or null when nothing has been played. */
export function getGlobalScore(points: ProfilePoints): number | null {
  const played = points.filter((p): p is number => p !== null);
  if (played.length === 0) return null;
  return Math.round(played.reduce((sum, p) => sum + p, 0) / played.length);
}

const UNPLAYED = "ff";

/** Two hex digits per axis, `ff` for an unplayed one. */
export function encodeProfile(points: ProfilePoints): string {
  return points
    .map((p) => (p === null ? UNPLAYED : Math.max(0, Math.min(100, Math.round(p))).toString(16).padStart(2, "0")))
    .join("");
}

/** Parses the code of a shared profile link; null when it is malformed. */
export function decodeProfile(code: string): ProfilePoints | null {
  if (!/^[0-9a-f]+$/.test(code) || code.length !== PROFILE_AXES.length * 2) return null;
  const points: ProfilePoints = [];
  for (let i = 0; i < code.length; i += 2) {
    const pair = code.slice(i, i + 2);
    if (pair === UNPLAYED) {
      points.push(null);
      continue;
    }
    const value = parseInt(pair, 16);
    if (value > 100) return null;
    points.push(value);
  }
  return countPlayed(points) >= MIN_TESTS_TO_SHARE ? points : null;
}

/** Vertices of the radar polygon, as "x,y x,y ..." in a `size` × `size` box. */
export function radarPolygon(points: ProfilePoints, size: number, radius: number): string {
  const center = size / 2;
  return points
    .map((p, i) => {
      const angle = (Math.PI * 2 * i) / points.length - Math.PI / 2;
      const r = (radius * (p ?? 0)) / 100;
      return `${(center + r * Math.cos(angle)).toFixed(1)},${(center + r * Math.sin(angle)).toFixed(1)}`;
    })
    .join(" ");
}

