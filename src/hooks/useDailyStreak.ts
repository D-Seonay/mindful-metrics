import { useCallback, useEffect, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { advanceStreak, currentStreak, dateKey, getDailyTest, getDayNumber, type DailyEntry, type StreakData } from '@/lib/daily';
import { getTest, isBetter, type TestSlug } from '@/lib/tests';

/** Number of finished tests per day (`yyyy-MM-dd`), shown in the activity heatmap. */
export type ActivityHistory = Record<string, number>;

type DailyResults = Record<string, DailyEntry>;

const NO_STREAK: StreakData = { count: 0, lastPlayedDate: null };
const NO_ACTIVITY: ActivityHistory = {};
const NO_RESULTS: DailyResults = {};
const DAILY_RESULTS_KEPT = 60;

/**
 * Daily challenge state. The streak counts consecutive days on which the test of the
 * day was completed; opening the app is not enough.
 */
export function useDailyStreak() {
  const [streakData] = useLocalStorage<StreakData>('daily-streak', NO_STREAK);
  const [history] = useLocalStorage<ActivityHistory>('activity-history', NO_ACTIVITY);
  const [results] = useLocalStorage<DailyResults>('daily-challenge', NO_RESULTS);
  // The date is only known on the client: null until mounted.
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    setToday(new Date());
  }, []);

  const todayResult = today ? results[dateKey(today)] ?? null : null;
  const dailySlug = today ? getDailyTest(today) : null;

  return {
    streak: today ? currentStreak(streakData, today) : 0,
    history,
    /** Day number and test of today's challenge; null before mount. */
    dayNumber: today ? getDayNumber(today) : null,
    dailySlug,
    /** Today's best result on the daily test, or null when it has not been played yet. */
    todayResult: todayResult && todayResult.slug === dailySlug ? todayResult : null,
  };
}

/**
 * Returns a function to call once per finished test. It feeds the activity heatmap and,
 * when the test is today's challenge, records the result and advances the streak.
 */
export function useRecordResult() {
  const [, setStreakData] = useLocalStorage<StreakData>('daily-streak', NO_STREAK);
  const [, setHistory] = useLocalStorage<ActivityHistory>('activity-history', NO_ACTIVITY);
  const [, setResults] = useLocalStorage<DailyResults>('daily-challenge', NO_RESULTS);

  return useCallback(
    (slug: TestSlug, score: number) => {
      const now = new Date();
      const key = dateKey(now);

      setHistory((prev) => ({ ...prev, [key]: (prev[key] || 0) + 1 }));

      const test = getTest(slug);
      if (!test || slug !== getDailyTest(now)) return;
      if (!Number.isFinite(score) || score < test.min || score > test.max) return;

      setResults((prev) => {
        const existing = prev[key];
        if (existing && existing.slug === slug && !isBetter(test, score, existing.score)) return prev;
        const kept = Object.keys(prev).sort().slice(-(DAILY_RESULTS_KEPT - 1)).filter((k) => k !== key);
        const next: DailyResults = {};
        for (const k of kept) next[k] = prev[k];
        next[key] = { slug, score };
        return next;
      });
      setStreakData((prev) => advanceStreak(prev, now));
    },
    [setHistory, setResults, setStreakData]
  );
}
