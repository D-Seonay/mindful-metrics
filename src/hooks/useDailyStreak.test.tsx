import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDailyStreak, useRecordResult } from './useDailyStreak';
import { getDailyTest } from '@/lib/daily';
import type { TestSlug } from '@/lib/tests';

const useDaily = () => ({ state: useDailyStreak(), record: useRecordResult() });

function setDay(day: number) {
  vi.setSystemTime(new Date(2026, 11, day, 12));
}

describe('useDailyStreak', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers({ toFake: ['Date'] });
    setDay(1);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('does not start a streak just by opening the app', () => {
    const { result } = renderHook(useDaily);
    expect(result.current.state.streak).toBe(0);
    expect(result.current.state.todayResult).toBeNull();
    expect(result.current.state.dailySlug).toBe(getDailyTest(new Date()));
  });

  it('counts any finished test as activity but only the daily test for the streak', () => {
    const { result } = renderHook(useDaily);
    const daily = result.current.state.dailySlug as TestSlug;
    const other: TestSlug = daily === 'typing' ? 'reflexes' : 'typing';

    act(() => result.current.record(other, other === 'typing' ? 60 : 250));
    expect(result.current.state.streak).toBe(0);
    expect(result.current.state.history['2026-12-01']).toBe(1);

    act(() => result.current.record(daily, 250));
    expect(result.current.state.streak).toBe(1);
    expect(result.current.state.history['2026-12-01']).toBe(2);
    expect(result.current.state.todayResult).toEqual({ slug: daily, score: 250 });
  });

  it('keeps the best score of the day', () => {
    // Day 1 is the reaction time test, where lower is better.
    const { result } = renderHook(useDaily);
    act(() => result.current.record('reflexes', 250));
    act(() => result.current.record('reflexes', 300));
    expect(result.current.state.todayResult?.score).toBe(250);
    act(() => result.current.record('reflexes', 210));
    expect(result.current.state.todayResult?.score).toBe(210);
    expect(result.current.state.streak).toBe(1);
  });

  it('ignores implausible scores for the daily challenge', () => {
    const { result } = renderHook(useDaily);
    act(() => result.current.record('reflexes', 5));
    expect(result.current.state.todayResult).toBeNull();
    expect(result.current.state.streak).toBe(0);
  });

  it('grows over consecutive days and is lost after a skipped day', () => {
    const first = renderHook(useDaily);
    act(() => first.result.current.record(getDailyTest(new Date()), 250));
    first.unmount();

    setDay(2);
    const second = renderHook(useDaily);
    expect(second.result.current.state.streak).toBe(1);
    expect(second.result.current.state.todayResult).toBeNull();
    act(() => second.result.current.record(getDailyTest(new Date()), 60));
    expect(second.result.current.state.streak).toBe(2);
    second.unmount();

    setDay(4);
    const third = renderHook(useDaily);
    expect(third.result.current.state.streak).toBe(0);
  });

  it('keeps separate hook instances in sync', () => {
    const header = renderHook(() => useDailyStreak());
    const game = renderHook(() => useRecordResult());
    act(() => game.result.current('reflexes', 230));
    expect(header.result.current.streak).toBe(1);
    expect(header.result.current.todayResult?.score).toBe(230);
  });
});
