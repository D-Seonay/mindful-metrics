import { useState, useCallback, useEffect } from 'react';

import { cn } from '@/lib/utils';
import { RotateCcw, Timer, Circle } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useSoundSystem } from '@/hooks/useSoundSystem';
import type { PerformanceHistory, TimePerceptionResult } from '@/types/history';
import { Button } from '@/components/ui/button';
import { ResultShare } from '@/components/ResultShare';
import { common, useT } from '@/lib/i18n';

const translations = {
  en: {
    target: "Target",
    bestGap: "Best gap",
    lastGap: "Last gap",
    captured: "Your time",
    difference: "Gap",
    rating: "Verdict",
    perfect: "Dead on",
    excellent: "Excellent",
    tooFast: "Too early",
    tooSlow: "Too late",
    stopAt: (s: number) => `Stop at exactly ${s} seconds`,
    stopNow: "Stop when you think it's time",
  },
  fr: {
    target: "Cible",
    bestGap: "Meilleur écart",
    lastGap: "Dernier écart",
    captured: "Votre temps",
    difference: "Écart",
    rating: "Verdict",
    perfect: "Pile dessus",
    excellent: "Excellent",
    tooFast: "Trop tôt",
    tooSlow: "Trop tard",
    stopAt: (s: number) => `Arrêtez à ${s} secondes pile`,
    stopNow: "Arrêtez quand vous pensez y être",
  },
};

type GameState = 'idle' | 'running' | 'result';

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

const targetOptions = [5, 10, 15, 30];

export default function TimePerceptionTest() {
  const [targetDuration, setTargetDuration] = useState(10);
  const [gameState, setGameState] = useState<GameState>('idle');
  const [startTime, setStartTime] = useState<number>(0);
  const [result, setResult] = useState<number>(0);
  const [history, setHistory] = useLocalStorage<PerformanceHistory>('performance-history', initialHistory);
  const { playSound } = useSoundSystem();
  const t = useT(translations);
  const c = useT(common);

  const resetGame = useCallback(() => {
    setGameState('idle');
    setResult(0);
    setStartTime(0);
  }, []);

  const handleClick = useCallback(() => {
    if (gameState === 'idle') {
      setStartTime(performance.now());
      setGameState('running');
      playSound('shoot');
    } else if (gameState === 'running') {
      const endTime = performance.now();
      const duration = (endTime - startTime) / 1000;
      setResult(duration);
      setGameState('result');
      playSound('hit');

      const newResult: TimePerceptionResult = {
        id: crypto.randomUUID(),
        time: targetDuration,
        difference: duration - targetDuration,
        date: new Date().toISOString(),
      };

      setHistory(prev => ({
        ...prev,
        timePerception: [newResult, ...(prev.timePerception || [])].slice(0, 100),
      }));
    } else {
      resetGame();
      playSound('shoot');
    }
  }, [gameState, startTime, targetDuration, setHistory, playSound, resetGame]);

  const difference = result - targetDuration;

  const getResultMessage = () => {
    const diff = Math.abs(difference);
    if (diff <= 0.1) return t.perfect;
    if (diff <= 0.5) return t.excellent;
    if (result < targetDuration) return t.tooFast;
    return t.tooSlow;
  };

  const bestDiff = history.timePerception?.length > 0 
    ? Math.min(...history.timePerception.map(r => Math.abs(r.difference)))
    : null;

  return (
    
      <div className="container max-w-5xl mx-auto px-4 py-12">
        {/* Compact Settings Bar */}
        <div className={cn(
          "flex flex-wrap items-center justify-center gap-4 mb-12 p-2 rounded-xl bg-secondary/20 border border-border/50 transition-opacity duration-300",
          gameState === 'running' ? "opacity-0 pointer-events-none" : "opacity-100"
        )}>
          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest px-2 border-r border-border/50">{t.target}</span>
          <div className="flex gap-1">
            {targetOptions.map(option => (
              <Button 
                key={option} 
                variant={targetDuration === option ? 'secondary' : 'ghost'} 
                size="sm"
                onClick={() => setTargetDuration(option)}
                className="h-8 px-3 text-xs font-mono"
              >
                {option}s
              </Button>
            ))}
          </div>
        </div>

        {/* HUD Stats */}
        <div className="flex flex-wrap sm:flex-nowrap justify-between sm:justify-start gap-4 sm:gap-12 mb-8 font-mono">
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">{t.target}</span>
            <span className="text-2xl font-bold tabular-nums">
              {targetDuration}s
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">{t.bestGap}</span>
            <span className="text-2xl font-bold tabular-nums text-primary">
              {bestDiff !== null ? `${bestDiff.toFixed(3)}s` : '--'}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">{t.lastGap}</span>
            <span className="text-2xl font-bold tabular-nums">
              {history.timePerception?.[0] ? `${Math.abs(history.timePerception[0].difference).toFixed(3)}s` : '--'}
            </span>
          </div>
          <div className="w-full sm:w-auto sm:ml-auto flex items-end justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={resetGame}
              className="h-8 px-3 text-xs font-mono text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3 mr-2" />
              {c.restart.toUpperCase()}
            </Button>
          </div>
        </div>

        <div className="relative">
          {gameState === 'result' ? (
            /* Results screen */
            <div className="p-12 rounded-2xl bg-secondary/10 border border-border/50 text-center animate-in fade-in zoom-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-3xl mx-auto">
                <div className="space-y-1">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">{t.captured}</div>
                  <div className="text-5xl sm:text-6xl font-bold text-primary font-mono tabular-nums">{result.toFixed(3)}s</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">{t.difference}</div>
                  <div className={cn(
                    "text-4xl font-bold font-mono tabular-nums",
                    Math.abs(difference) <= 0.2 ? "text-emerald-500" : "text-destructive"
                  )}>
                    {difference > 0 ? '+' : ''}{difference.toFixed(3)}s
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">{t.rating}</div>
                  <div className="text-2xl font-bold font-mono uppercase">{getResultMessage()}</div>
                </div>
              </div>
              <ResultShare slug="time-perception" score={Math.abs(difference) * 1000} className="mt-10" />
              <div className="mt-10 flex flex-col items-center gap-4">
                <Button onClick={resetGame} size="lg" variant="secondary" className="rounded-full px-8 font-mono uppercase tracking-widest">
                  {c.tryAgain}
                </Button>
              </div>
            </div>
          ) : (
            /* Game Area */
            <div
              className={cn(
                "relative h-[350px] sm:h-[400px] lg:h-[500px] rounded-2xl border border-border/50 transition-all duration-500 flex flex-col items-center justify-center overflow-hidden",
                gameState === 'idle' && "bg-secondary/10",
                gameState === 'running' && "bg-background border-primary/30 shadow-inner"
              )}
            >
              <button
                onClick={handleClick}
                className={cn(
                  "relative z-10 w-48 h-48 rounded-full transition-all duration-500 flex items-center justify-center group outline-none",
                  gameState === 'idle' ? "bg-secondary/50 hover:bg-secondary border border-border/50" : "bg-primary/10 border-2 border-primary animate-pulse"
                )}
              >
                {gameState === 'idle' ? (
                  <span className="text-sm font-mono tracking-[0.2em] uppercase font-bold">{c.start}</span>
                ) : (
                  <div className="w-4 h-4 bg-primary rounded-full group-active:scale-150 transition-transform" />
                )}
                
                {gameState === 'running' && (
                  <div className="absolute inset-[-8px] rounded-full border border-primary/20 animate-ping" />
                )}
              </button>

              <div className="mt-12 text-center pointer-events-none">
                <p className="text-xs font-mono text-muted-foreground tracking-[0.3em] uppercase">
                  {gameState === 'idle' ? t.stopAt(targetDuration) : t.stopNow}
                </p>
              </div>

              {/* Background HUD elements */}
              {gameState === 'running' && (
                <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                  <Timer className="w-64 h-64 text-primary animate-[spin_60s_linear_infinite]" />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    
  );
}
