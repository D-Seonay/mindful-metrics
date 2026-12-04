import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { PerformanceHistory, ReflexResult, TypingResult, TimePerceptionResult, AimTrainerResult, ColorSensitivityResult, PeripheralVisionResult, ColorMemoryResult, CircleMemoryResult } from "@/types/history";
import { Zap, Keyboard, Hourglass, MousePointerClick, Eye, Target, Brain, Circle } from "lucide-react";
import { StatsDetailDialog } from "./StatsDetailDialog";
import { ActivityHeatmap } from "./ActivityHeatmap";
import { useEffect, useState } from "react";
import { common, useLocale, useT } from "@/lib/i18n";
import { getTest, type TestSlug } from "@/lib/tests";

const translations = {
  en: {
    testsDone: (n: number) => `${n} ${n === 1 ? "test" : "tests"} completed`,
    historyTitle: (name: string) => `${name} history`,
    perTarget: (value: string) => `${value} ms/target`,
    levels: (n: number) => `${n} ${n === 1 ? "level" : "levels"}`,
    difficulty: "Difficulty",
    difficulties: { facile: "Easy", normal: "Normal", difficile: "Hard" },
    reflexDescription: "Your latest reaction times.",
    bestTime: "Best time",
    averageTime: "Average time",
    typingDescription: "Your typing results.",
    bestScore: "Best score",
    averageSpeed: "Average speed",
    averageAccuracy: "Average accuracy",
    speed: "Speed",
    timeDescription: "How well you estimate time.",
    bestDifference: "Smallest gap",
    averageDifference: "Average gap",
    target: "Target",
    difference: "Gap",
    aimDescription: "Your aim training sessions.",
    bestPerTarget: "Best (avg/target)",
    overallAverage: "Overall average",
    averagePerTarget: "Avg/target",
    totalTime: "Total time",
    colorSensitivityDescription: "How well you tell shades apart.",
    bestLevel: "Best level",
    averageLevel: "Average level",
    colorMemoryDescription: "How well you memorize sequences.",
    circleMemoryDescription: "Spatial and color memory.",
    averageScore: "Average score",
    peripheralDescription: "Your reaction times in peripheral vision.",
    bestAverage: "Best (avg)",
    average: "Average",
  },
  fr: {
    testsDone: (n: number) => `${n} ${n > 1 ? "tests effectués" : "test effectué"}`,
    historyTitle: (name: string) => `Historique : ${name}`,
    perTarget: (value: string) => `${value} ms/cible`,
    levels: (n: number) => `${n} ${n > 1 ? "niveaux" : "niveau"}`,
    difficulty: "Difficulté",
    difficulties: { facile: "Facile", normal: "Normal", difficile: "Difficile" },
    reflexDescription: "Vos derniers temps de réaction.",
    bestTime: "Meilleur temps",
    averageTime: "Temps moyen",
    typingDescription: "Vos performances de dactylographie.",
    bestScore: "Meilleur score",
    averageSpeed: "Vitesse moyenne",
    averageAccuracy: "Précision moyenne",
    speed: "Vitesse",
    timeDescription: "Votre capacité à estimer le temps.",
    bestDifference: "Plus petit écart",
    averageDifference: "Écart moyen",
    target: "Cible",
    difference: "Écart",
    aimDescription: "Vos sessions d'entraînement à la visée.",
    bestPerTarget: "Record (moy./cible)",
    overallAverage: "Moyenne globale",
    averagePerTarget: "Moy./cible",
    totalTime: "Temps total",
    colorSensitivityDescription: "Votre capacité à différencier les nuances.",
    bestLevel: "Meilleur niveau",
    averageLevel: "Niveau moyen",
    colorMemoryDescription: "Votre capacité à mémoriser des séquences.",
    circleMemoryDescription: "Mémorisation spatiale et chromatique.",
    averageScore: "Score moyen",
    peripheralDescription: "Vos temps de réaction en vision périphérique.",
    bestAverage: "Record (moy.)",
    average: "Moyenne",
  },
};

const initialHistory: PerformanceHistory = {
  reflex: [],
  typing: [],
  timePerception: [],
  aimTrainer: [],
  colorSensitivity: [],
  colorMemory: [],
  circleMemory: [],
  peripheralVision: []
};

export function StatsOverview() {
  const [history] = useLocalStorage<PerformanceHistory>('performance-history', initialHistory);
  const [mounted, setMounted] = useState(false);
  const t = useT(translations);
  const c = useT(common);
  const { locale } = useLocale();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <ActivityHeatmap />
        {[...Array(7)].map((_, i) => (
          <Card key={i} className="animate-pulse bg-secondary/20 h-32" />
        ))}
      </div>
    );
  }

  const testName = (slug: TestSlug) => getTest(slug)?.name[locale] ?? slug;
  const formatDate = (date: string) => new Date(date).toLocaleDateString(locale);

  // --- Reflex Helpers ---
  const reflexStats = () => {
    if (!history.reflex?.length) return { best: "-", avg: "-" };
    const best = Math.min(...history.reflex.map(r => r.time));
    const avg = Math.round(history.reflex.reduce((a, b) => a + b.time, 0) / history.reflex.length);
    return { best: `${best} ms`, avg: `${avg} ms` };
  };

  // --- Typing Helpers ---
  const typingStats = () => {
    if (!history.typing?.length) return { best: "-", avgWpm: "-", avgAcc: "-" };
    const best = Math.max(...history.typing.map(r => r.wpm));
    const avgWpm = Math.round(history.typing.reduce((a, b) => a + b.wpm, 0) / history.typing.length);
    const avgAcc = Math.round(history.typing.reduce((a, b) => a + b.accuracy, 0) / history.typing.length);
    return { best: `${best} WPM`, avgWpm: `${avgWpm} WPM`, avgAcc: `${avgAcc}%` };
  };

  // --- Time Perception Helpers ---
  const timeStats = () => {
    if (!history.timePerception?.length) return { best: "-", avgDiff: "-" };
    const best = history.timePerception.reduce((prev, curr) =>
      Math.abs(curr.difference) < Math.abs(prev.difference) ? curr : prev
    );
    const avgDiff = history.timePerception.reduce((a, b) => a + b.difference, 0) / history.timePerception.length;
    return {
      best: `${Math.abs(best.difference).toFixed(3)}s`,
      avgDiff: `${avgDiff.toFixed(3)}s`
    };
  };

  // --- Aim Trainer Helpers ---
  const aimStats = () => {
    if (!history.aimTrainer?.length) return { best: "-", avg: "-" };
    const best = Math.min(...history.aimTrainer.map(r => r.averageTimePerTarget));
    const avg = history.aimTrainer.reduce((a, b) => a + b.averageTimePerTarget, 0) / history.aimTrainer.length;
    return {
      best: t.perTarget(best.toFixed(0)),
      avg: t.perTarget(avg.toFixed(0))
    };
  };

    // --- Color Sensitivity Helpers ---
    const colorSensitivityStats = () => {
      if (!history.colorSensitivity?.length) return { best: "-", avg: "-" };
      const best = Math.max(...history.colorSensitivity.map(r => r.score));
      const avg = Math.round(history.colorSensitivity.reduce((a, b) => a + b.score, 0) / history.colorSensitivity.length);
      return {
        best: t.levels(best),
        avg: t.levels(avg),
      };
    };

    // --- Color Memory Helpers ---
    const colorMemoryStats = () => {
      if (!history.colorMemory?.length) return { best: "-", avg: "-" };
      const best = Math.max(...history.colorMemory.map(r => r.score));
      const avg = Math.round(history.colorMemory.reduce((a, b) => a + b.score, 0) / history.colorMemory.length);
      return {
        best: t.levels(best),
        avg: t.levels(avg),
      };
    };

    // --- Circle Memory Helpers ---
    const circleMemoryStats = () => {
      if (!history.circleMemory?.length) return { best: "-", avg: "-" };
      const best = Math.max(...history.circleMemory.map(r => r.score));
      const avg = Math.round(history.circleMemory.reduce((a, b) => a + b.score, 0) / history.circleMemory.length);
      return {
        best: `${best}%`,
        avg: `${avg}%`,
      };
    };

    // --- Peripheral Vision Helpers ---
    const peripheralVisionStats = () => {
      if (!history.peripheralVision?.length) return { best: "-", avg: "-", acc: "-" };
      const best = Math.min(...history.peripheralVision.map(r => r.averageTime));
      const avg = Math.round(history.peripheralVision.reduce((a, b) => a + b.averageTime, 0) / history.peripheralVision.length);
      const acc = Math.round(history.peripheralVision.reduce((a, b) => a + b.accuracy, 0) / history.peripheralVision.length);
      return {
        best: `${best} ms`,
        avg: `${avg} ms`,
        acc: `${acc}%`
      };
    };

    const rStats = reflexStats();
    const tStats = typingStats();
    const tpStats = timeStats();
    const aStats = aimStats();
    const csStats = colorSensitivityStats();
    const cmStats = colorMemoryStats();
    const circleStats = circleMemoryStats();
    const pvStats = peripheralVisionStats();

    return (
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {/* Activity Heatmap */}
        <ActivityHeatmap />

        {/* Reflexes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{testName("reflexes")} ({c.best})</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{rStats.best}</div>
            <p className="text-xs text-muted-foreground mb-2 md:mb-4">
              {t.testsDone(history.reflex?.length || 0)}
            </p>
            <StatsDetailDialog<ReflexResult>
              title={t.historyTitle(testName("reflexes"))}
              description={t.reflexDescription}
              data={history.reflex || []}
              stats={[
                { label: t.bestTime, value: rStats.best },
                { label: t.averageTime, value: rStats.avg },
              ]}
              columns={[
                { header: c.time, accessor: (item) => <span className="font-mono">{item.time} ms</span> },
              ]}
            />
          </CardContent>
        </Card>

        {/* Typing */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{testName("typing")}</CardTitle>
            <Keyboard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{tStats.best}</div>
            <p className="text-xs text-muted-foreground mb-2 md:mb-4">
               {t.testsDone(history.typing?.length || 0)}
            </p>
            <StatsDetailDialog<TypingResult>
              title={t.historyTitle(testName("typing"))}
              description={t.typingDescription}
              data={history.typing || []}
              stats={[
                { label: t.bestScore, value: tStats.best },
                { label: t.averageSpeed, value: tStats.avgWpm },
                { label: t.averageAccuracy, value: tStats.avgAcc },
              ]}
              columns={[
                { header: t.speed, accessor: (item) => <span className="font-bold text-green-600">{item.wpm} WPM</span> },
                { header: c.accuracy, accessor: (item) => `${item.accuracy}%` },
              ]}
            />
          </CardContent>
        </Card>

        {/* Time Perception */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{testName("time-perception")}</CardTitle>
            <Hourglass className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{tpStats.best}</div>
            <p className="text-xs text-muted-foreground mb-2 md:mb-4">
               {t.testsDone(history.timePerception?.length || 0)}
            </p>
            <StatsDetailDialog<TimePerceptionResult>
               title={t.historyTitle(testName("time-perception"))}
               description={t.timeDescription}
               data={history.timePerception || []}
               stats={[
                 { label: t.bestDifference, value: tpStats.best },
                 { label: t.averageDifference, value: tpStats.avgDiff },
               ]}
               columns={[
                 { header: t.target, accessor: (item) => `${item.time}s` },
                 { header: t.difference, accessor: (item) => <span className={item.difference > 0 ? "text-red-500" : "text-blue-500"}>{item.difference > 0 ? "+" : ""}{item.difference.toFixed(3)}s</span> },
               ]}
            />
          </CardContent>
        </Card>

        {/* Aim Trainer */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{testName("aim-trainer")}</CardTitle>
            <MousePointerClick className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{aStats.best}</div>
            <p className="text-xs text-muted-foreground mb-2 md:mb-4">
               {t.testsDone(history.aimTrainer?.length || 0)}
            </p>
            <StatsDetailDialog<AimTrainerResult>
              title={t.historyTitle(testName("aim-trainer"))}
              description={t.aimDescription}
              data={history.aimTrainer || []}
              stats={[
                { label: t.bestPerTarget, value: aStats.best },
                { label: t.overallAverage, value: aStats.avg },
              ]}
              columns={[
                { header: t.averagePerTarget, accessor: (item) => `${item.averageTimePerTarget.toFixed(0)} ms` },
                { header: t.totalTime, accessor: (item) => `${(item.totalTime / 1000).toFixed(1)}s` },
              ]}
            />
          </CardContent>
        </Card>

        {/* Color Sensitivity */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{testName("color-vision")}</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{csStats.best}</div>
            <p className="text-xs text-muted-foreground mb-2 md:mb-4">
               {t.testsDone(history.colorSensitivity?.length || 0)}
            </p>
            <StatsDetailDialog<ColorSensitivityResult>
              title={t.historyTitle(testName("color-vision"))}
              description={t.colorSensitivityDescription}
              data={history.colorSensitivity || []}
              stats={[
                { label: t.bestLevel, value: csStats.best },
                { label: t.averageLevel, value: csStats.avg },
              ]}
              columns={[
                { header: c.level, accessor: (item) => <span className="font-bold">{item.score}</span> },
                { header: t.difficulty, accessor: (item) => t.difficulties[item.difficulty] ?? item.difficulty },
                { header: c.date, accessor: (item) => formatDate(item.date) },
              ]}
            />
          </CardContent>
        </Card>

        {/* Color Memory */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{testName("color-memory")}</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{cmStats.best}</div>
            <p className="text-xs text-muted-foreground mb-2 md:mb-4">
               {t.testsDone(history.colorMemory?.length || 0)}
            </p>
            <StatsDetailDialog<ColorMemoryResult>
              title={t.historyTitle(testName("color-memory"))}
              description={t.colorMemoryDescription}
              data={history.colorMemory || []}
              stats={[
                { label: t.bestLevel, value: cmStats.best },
                { label: t.averageLevel, value: cmStats.avg },
              ]}
              columns={[
                { header: c.level, accessor: (item) => <span className="font-bold">{item.score}</span> },
                { header: c.date, accessor: (item) => formatDate(item.date) },
              ]}
            />
          </CardContent>
        </Card>

        {/* Circle Memory */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{testName("circle-memory")}</CardTitle>
            <Circle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{circleStats.best}</div>
            <p className="text-xs text-muted-foreground mb-2 md:mb-4">
               {t.testsDone(history.circleMemory?.length || 0)}
            </p>
            <StatsDetailDialog<CircleMemoryResult>
              title={t.historyTitle(testName("circle-memory"))}
              description={t.circleMemoryDescription}
              data={history.circleMemory || []}
              stats={[
                { label: t.bestScore, value: circleStats.best },
                { label: t.averageScore, value: circleStats.avg },
              ]}
              columns={[
                { header: c.score, accessor: (item) => <span className="font-bold">{item.score}%</span> },
                { header: c.date, accessor: (item) => formatDate(item.date) },
              ]}
            />
          </CardContent>
        </Card>

        {/* Peripheral Vision */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{testName("peripheral-vision")}</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{pvStats.best}</div>
            <p className="text-xs text-muted-foreground mb-2 md:mb-4">
               {t.testsDone(history.peripheralVision?.length || 0)}
            </p>
            <StatsDetailDialog<PeripheralVisionResult>
              title={t.historyTitle(testName("peripheral-vision"))}
              description={t.peripheralDescription}
              data={history.peripheralVision || []}
              stats={[
                { label: t.bestAverage, value: pvStats.best },
                { label: t.overallAverage, value: pvStats.avg },
                { label: c.accuracy, value: pvStats.acc },
              ]}
              columns={[
                { header: t.average, accessor: (item) => `${item.averageTime} ms` },
                { header: c.accuracy, accessor: (item) => `${item.accuracy}%` },
                { header: c.date, accessor: (item) => formatDate(item.date) },
              ]}
            />
          </CardContent>
        </Card>
      </div>
    );
  }
