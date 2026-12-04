import { differenceInCalendarDays, format, parseISO } from "date-fns";
import type { TestSlug } from "@/lib/tests";

/** Day #1 of the daily challenge (local time). */
const EPOCH = new Date(2026, 11, 1);

/**
 * Tests the daily challenge rotates through, in order. Everyone gets the same test on
 * the same calendar day. Peripheral Vision is left out for now: its touch controls
 * are new and have not been tried on real phones, and a broken daily test would cost
 * phone players their streak. Appending it later shifts the schedule from that day on.
 */
export const DAILY_ROTATION: TestSlug[] = [
  "reflexes",
  "typing",
  "color-memory",
  "aim-trainer",
  "time-perception",
  "circle-memory",
  "color-vision",
];

export interface DailyEntry {
  slug: TestSlug;
  /** Best score of the day, in the unit defined for the test in `lib/tests`. */
  score: number;
}

export interface StreakData {
  count: number;
  lastPlayedDate: string | null;
}

export function dateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function getDayNumber(date: Date): number {
  return differenceInCalendarDays(date, EPOCH) + 1;
}

export function getDailyTest(date: Date): TestSlug {
  const length = DAILY_ROTATION.length;
  const index = (((getDayNumber(date) - 1) % length) + length) % length;
  return DAILY_ROTATION[index];
}

/** Streak after completing the daily challenge on `date`. */
export function advanceStreak(streak: StreakData, date: Date): StreakData {
  const last = streak.lastPlayedDate ? parseISO(streak.lastPlayedDate) : null;
  const gap = last ? differenceInCalendarDays(date, last) : null;
  if (gap === 0) return streak;
  return { count: gap === 1 ? streak.count + 1 : 1, lastPlayedDate: date.toISOString() };
}

/** Streak to display on `date`: it is lost once a full day has been skipped. */
export function currentStreak(streak: StreakData, date: Date): number {
  if (!streak.lastPlayedDate) return 0;
  const gap = differenceInCalendarDays(date, parseISO(streak.lastPlayedDate));
  return gap === 0 || gap === 1 ? streak.count : 0;
}
