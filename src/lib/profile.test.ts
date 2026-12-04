import { describe, expect, it } from "vitest";
import {
  MIN_TESTS_TO_SHARE,
  PROFILE_AXES,
  decodeProfile,
  encodeProfile,
  getBestScore,
  getGlobalScore,
  getPoints,
  getProfilePoints,
  type ProfilePoints,
} from "./profile";
import { TESTS, getGrade, getPercentile, getTest, parseScore } from "./tests";
import type { PerformanceHistory } from "@/types/history";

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

const reflexes = getTest("reflexes")!;
const typing = getTest("typing")!;

describe("test registry", () => {
  it("grades in the right direction", () => {
    expect(getGrade(reflexes, 170)).toBe("S");
    expect(getGrade(reflexes, 400)).toBe("D");
    expect(getGrade(typing, 110)).toBe("S");
    expect(getGrade(typing, 20)).toBe("D");
  });

  it("rejects implausible share scores", () => {
    expect(parseScore(reflexes, "212")).toBe(212);
    expect(parseScore(reflexes, "5")).toBeNull();
    expect(parseScore(reflexes, "abc")).toBeNull();
    expect(parseScore(reflexes, "-1")).toBeNull();
  });

  it("only estimates a percentile where a population model exists", () => {
    expect(getPercentile(reflexes, 280)).toBe(50);
    expect(getPercentile(reflexes, 200)).toBeGreaterThan(90);
    expect(getPercentile(getTest("aim-trainer")!, 500)).toBeNull();
  });
});

describe("points", () => {
  it("maps grade thresholds to fixed points", () => {
    expect(getPoints(reflexes, 180)).toBe(90);
    expect(getPoints(reflexes, 220)).toBe(75);
    expect(getPoints(reflexes, 330)).toBe(40);
    expect(getPoints(typing, 35)).toBe(40);
    expect(getPoints(typing, 100)).toBe(90);
  });

  it("stays within 0–100 and never rewards a worse score", () => {
    for (const test of TESTS) {
      let previous: number | null = null;
      for (let i = 0; i <= 50; i++) {
        const score = test.min + ((test.max - test.min) * i) / 50;
        const points = getPoints(test, score);
        expect(points).toBeGreaterThanOrEqual(0);
        expect(points).toBeLessThanOrEqual(100);
        if (previous !== null) {
          if (test.lowerIsBetter) expect(points).toBeLessThanOrEqual(previous);
          else expect(points).toBeGreaterThanOrEqual(previous);
        }
        previous = points;
      }
    }
  });
});

describe("profile", () => {
  it("uses the best plausible result of each test", () => {
    const history: PerformanceHistory = {
      ...emptyHistory,
      reflex: [
        { id: "a", time: 260, date: "" },
        { id: "b", time: 210, date: "" },
      ],
      aimTrainer: [
        // A run with no hit stores 0 ms per target: it must not count as a record.
        { id: "c", mode: "TIME_ATTACK", totalTime: 30000, averageTimePerTarget: 0, date: "" },
        { id: "d", mode: "TIME_ATTACK", totalTime: 30000, averageTimePerTarget: 600, date: "" },
      ],
      timePerception: [{ id: "e", time: 10, difference: -0.25, date: "" }],
    };
    expect(getBestScore("reflexes", history)).toBe(210);
    expect(getBestScore("aim-trainer", history)).toBe(600);
    expect(getBestScore("time-perception", history)).toBe(250);
    expect(getBestScore("typing", history)).toBeNull();

    const points = getProfilePoints(history);
    expect(points).toHaveLength(PROFILE_AXES.length);
    expect(points.filter((p) => p !== null)).toHaveLength(3);
  });

  it("averages played tests only", () => {
    expect(getGlobalScore([80, null, 60, null, null, null, null, null])).toBe(70);
    expect(getGlobalScore(PROFILE_AXES.map(() => null))).toBeNull();
  });

  it("round-trips through a share code", () => {
    const points: ProfilePoints = [90, 75, null, 0, 100, null, 42, 60];
    const code = encodeProfile(points);
    expect(code).toHaveLength(16);
    expect(decodeProfile(code)).toEqual(points);
  });

  it("rejects malformed or too sparse codes", () => {
    expect(decodeProfile("zz")).toBeNull();
    expect(decodeProfile("5a".repeat(7))).toBeNull();
    expect(decodeProfile("65".repeat(8))).toBeNull(); // 0x65 = 101 points
    const sparse = encodeProfile(PROFILE_AXES.map((_, i) => (i < MIN_TESTS_TO_SHARE - 1 ? 50 : null)));
    expect(decodeProfile(sparse)).toBeNull();
  });
});
