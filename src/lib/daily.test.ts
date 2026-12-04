import { describe, expect, it } from "vitest";
import { DAILY_ROTATION, advanceStreak, currentStreak, getDailyTest, getDayNumber } from "./daily";

const day = (d: number, hour = 12) => new Date(2026, 11, d, hour);

describe("daily challenge", () => {
  it("numbers days from the epoch", () => {
    expect(getDayNumber(day(1))).toBe(1);
    expect(getDayNumber(day(4, 23))).toBe(4);
  });

  it("gives the same test all day and rotates through the list", () => {
    expect(getDailyTest(day(1, 0))).toBe(getDailyTest(day(1, 23)));
    const week = DAILY_ROTATION.map((_, i) => getDailyTest(day(1 + i)));
    expect(week).toEqual(DAILY_ROTATION);
    expect(getDailyTest(day(1 + DAILY_ROTATION.length))).toBe(DAILY_ROTATION[0]);
  });

  it("still returns a test before the epoch", () => {
    expect(DAILY_ROTATION).toContain(getDailyTest(new Date(2026, 10, 20)));
  });

  it("keeps Peripheral Vision out of the rotation", () => {
    expect(DAILY_ROTATION).not.toContain("peripheral-vision");
  });
});

describe("streak", () => {
  it("starts at 1", () => {
    expect(advanceStreak({ count: 0, lastPlayedDate: null }, day(4)).count).toBe(1);
  });

  it("does not count the same day twice", () => {
    const first = advanceStreak({ count: 0, lastPlayedDate: null }, day(4, 9));
    expect(advanceStreak(first, day(4, 22))).toBe(first);
  });

  it("grows on consecutive days and restarts after a gap", () => {
    const first = advanceStreak({ count: 0, lastPlayedDate: null }, day(4));
    const second = advanceStreak(first, day(5));
    expect(second.count).toBe(2);
    expect(advanceStreak(second, day(8)).count).toBe(1);
  });

  it("is shown until a full day has been skipped", () => {
    const streak = { count: 3, lastPlayedDate: day(4).toISOString() };
    expect(currentStreak(streak, day(4))).toBe(3);
    expect(currentStreak(streak, day(5))).toBe(3);
    expect(currentStreak(streak, day(6))).toBe(0);
    expect(currentStreak({ count: 0, lastPlayedDate: null }, day(4))).toBe(0);
  });
});
