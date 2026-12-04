"use client";

import { useState, useEffect, useCallback, useRef } from 'react';

import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useSoundSystem } from '@/hooks/useSoundSystem';
import { cn } from '@/lib/utils';
import type { PerformanceHistory, PeripheralVisionResult } from '@/types/history';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ResultShare } from '@/components/ResultShare';
import { common, useT } from '@/lib/i18n';

const translations = {
  en: {
    title: "Peripheral Vision",
    subtitle: "React to edge targets while holding center",
    target: "Target",
    avgTime: "Avg time",
    averageReaction: "Average reaction",
    hoverToArm: "Hover center to arm",
    returnToCenter: "Return to center",
    holdToArm: "Press and hold the center",
    holdAgain: "Hold the center again",
  },
  fr: {
    title: "Vision périphérique",
    subtitle: "Réagissez aux cibles en bordure en restant au centre",
    target: "Cible",
    avgTime: "Temps moyen",
    averageReaction: "Réaction moyenne",
    hoverToArm: "Survolez le centre pour armer",
    returnToCenter: "Revenez au centre",
    holdToArm: "Maintenez le doigt sur le centre",
    holdAgain: "Maintenez de nouveau le centre",
  },
};

type GameState = 'idle' | 'arming' | 'ready' | 'target_active' | 'finished';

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

const TOTAL_TARGETS = 10;
const MIN_DELAY = 1000;
const MAX_DELAY = 3000;

interface TargetPosition {
  x: number;
  y: number;
}

export default function PeripheralVision() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [currentTarget, setCurrentTarget] = useState(0);
  const [targetPosition, setTargetPosition] = useState<TargetPosition | null>(null);
  
  // Stats
  const [reactionTimes, setReactionTimes] = useState<number[]>([]);
  const [falseStarts, setFalseStarts] = useState(0);
  
  const [history, setHistory] = useLocalStorage<PerformanceHistory>('performance-history', initialHistory);
  const { playSound } = useSoundSystem();
  const t = useT(translations);
  const c = useT(common);
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  // On a touchscreen there is no hover: the centre is armed by pressing and holding it.
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const calculateStats = useCallback(() => {
    const avgTime = reactionTimes.length > 0 
      ? reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length 
      : 0;
    
    // Hits against false starts so far (a finished run always has TOTAL_TARGETS hits).
    const totalAttempts = reactionTimes.length + falseStarts;
    const accuracy = totalAttempts > 0 ? (reactionTimes.length / totalAttempts) * 100 : 0;
    
    return {
      averageTime: Math.round(avgTime),
      accuracy: Math.round(accuracy)
    };
  }, [reactionTimes, falseStarts]);

  const stats = calculateStats();

  const cleanup = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const resetGame = useCallback(() => {
    cleanup();
    setGameState('idle');
    setCurrentTarget(0);
    setTargetPosition(null);
    setReactionTimes([]);
    setFalseStarts(0);
  }, [cleanup]);

  const finishGame = useCallback(() => {
    cleanup();
    setGameState('finished');
    playSound('hit'); // Optional: replace with a specific 'level complete' sound
  }, [cleanup, playSound]);

  useEffect(() => {
    if (gameState === 'finished') {
      const { averageTime, accuracy } = calculateStats();
      
      const newResult: PeripheralVisionResult = {
        id: crypto.randomUUID(),
        averageTime,
        accuracy,
        targetsHit: TOTAL_TARGETS,
        date: new Date().toISOString()
      };

      setHistory(prev => ({
        ...prev,
        peripheralVision: [newResult, ...(prev.peripheralVision || [])].slice(0, 100)
      }));
    }
  }, [gameState, calculateStats, setHistory]);

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  // Game Logic
  const handleCenterEnter = () => {
    if (gameState === 'idle' || gameState === 'ready') {
      setGameState('arming');
      playSound('type'); // subtle click sound
      
      const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY);
      timeoutRef.current = setTimeout(() => {
        spawnTarget();
      }, delay);
    }
  };

  const handleCenterLeave = () => {
    if (gameState === 'arming') {
      // User left center too early!
      cleanup();
      setGameState('ready'); // Go back to ready state, wait for them to re-enter
      setFalseStarts(prev => prev + 1);
      playSound('error');
    }
  };

  const spawnTarget = () => {
    if (!containerRef.current) return;
    
    const { clientWidth, clientHeight } = containerRef.current;
    
    // We want targets to spawn near the edges, avoiding the center.
    // Let's divide the screen into 4 edge zones and pick one randomly.
    const margin = 50; // pixels from edge
    const centerRadius = 150; // avoid spawning within this radius from center
    
    let x = 0;
    let y = 0;
    let validPosition = false;

    while (!validPosition) {
      x = margin + Math.random() * (clientWidth - 2 * margin);
      y = margin + Math.random() * (clientHeight - 2 * margin);
      
      const dx = x - clientWidth / 2;
      const dy = y - clientHeight / 2;
      const distanceToCenter = Math.sqrt(dx * dx + dy * dy);
      
      if (distanceToCenter > centerRadius) {
        validPosition = true;
      }
    }

    setTargetPosition({ x, y });
    setGameState('target_active');
    startTimeRef.current = performance.now();
    playSound('shoot'); // subtle pop
  };

  const handleTargetClick = (e: React.PointerEvent) => {
    e.stopPropagation(); // prevent triggering other clicks
    if (gameState === 'target_active') {
      const endTime = performance.now();
      const reactionTime = endTime - startTimeRef.current;
      
      setReactionTimes(prev => [...prev, reactionTime]);
      setTargetPosition(null);
      playSound('hit');
      
      const nextTarget = currentTarget + 1;
      setCurrentTarget(nextTarget);
      
      if (nextTarget >= TOTAL_TARGETS) {
        finishGame();
      } else {
        setGameState('ready'); // Waiting for user to return to center
      }
    }
  };

  // Prevent selecting text or dragging
  const handlePreventDefault = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  return (
    
      <div className="container max-w-5xl mx-auto px-4 py-8 flex flex-col min-h-[calc(100vh-8rem)]">
        
        {/* Header & HUD */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <p className="text-sm text-muted-foreground">{t.subtitle}</p>

          <div className="flex justify-between sm:justify-start items-center gap-4 sm:gap-12 w-full sm:w-auto">
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground mb-1">{t.target}</span>
              <span className="text-2xl font-bold tabular-nums">
                {currentTarget}/{TOTAL_TARGETS}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground mb-1">{t.avgTime}</span>
              <span className="text-2xl font-bold tabular-nums text-primary">
                {stats.averageTime}ms
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground mb-1">{c.accuracy}</span>
              <span className="text-2xl font-bold tabular-nums">
                {reactionTimes.length + falseStarts > 0 ? `${stats.accuracy}%` : '--'}
              </span>
            </div>
            <div className="ml-auto flex items-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={resetGame}
                className="h-8 px-3 text-xs text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="h-3 w-3 mr-2" />
                {c.restart}
              </Button>
            </div>
          </div>
        </div>

        {/* Game Area */}
        <div 
          ref={containerRef}
          className={cn(
            "flex-1 relative rounded-2xl bg-background border border-border/50 overflow-hidden cursor-crosshair transition-colors duration-500 max-w-md mx-auto aspect-square w-full",
            gameState === 'finished' && "bg-secondary/10 border-border/50"
          )}
          onContextMenu={handlePreventDefault}
          onDragStart={handlePreventDefault}
        >
          {gameState === 'finished' ? (
            /* Results Screen */
            <div className="absolute inset-0 flex overflow-y-auto animate-in fade-in zoom-in duration-500">
              <div className="m-auto text-center p-6 sm:p-12">
                <div className="grid grid-cols-2 gap-8 sm:gap-12 mb-12">
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground ">{t.averageReaction}</div>
                    <div className="text-4xl sm:text-6xl font-bold text-primary tabular-nums font-display">{stats.averageTime}ms</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground ">{c.accuracy}</div>
                    <div className="text-4xl sm:text-6xl font-bold tabular-nums font-display">{stats.accuracy}%</div>
                  </div>
                </div>
                <ResultShare slug="peripheral-vision" score={stats.averageTime} className="mt-10" />
                <Button onClick={resetGame} size="lg" variant="secondary" className="mt-10 rounded-full px-8 ">
                  {c.tryAgain}
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Instructions Overlay (only when idle) */}
              {gameState === 'idle' && (
                <div className="absolute inset-x-0 top-1/4 flex justify-center pointer-events-none">
                  <p className="text-muted-foreground text-sm animate-pulse">
                    {isTouch ? t.holdToArm : t.hoverToArm}
                  </p>
                </div>
              )}
              {gameState === 'ready' && (
                <div className="absolute inset-x-0 top-1/4 flex justify-center pointer-events-none">
                  <p className="text-muted-foreground text-sm ">
                    {isTouch ? t.holdAgain : t.returnToCenter}
                  </p>
                </div>
              )}

              {/* Central Arming Zone */}
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 flex items-center justify-center z-10 touch-none select-none"
                onPointerEnter={(e) => { if (e.pointerType !== 'touch') handleCenterEnter(); }}
                onPointerDown={(e) => { if (e.pointerType === 'touch') handleCenterEnter(); }}
                // A lifted finger leaves the zone too, so this covers mouse and touch.
                onPointerLeave={handleCenterLeave}
                onPointerCancel={handleCenterLeave}
              >
                {/* Visual indicator of the center */}
                <div className={cn(
                  "w-4 h-4 rounded-full transition-all duration-300",
                  (gameState === 'idle' || gameState === 'ready') ? "bg-muted-foreground/60 scale-100 animate-pulse" : 
                  gameState === 'arming' ? "bg-foreground scale-50 shadow-[0_0_15px_rgba(255,255,255,0.5)]" : 
                  "bg-muted scale-50 opacity-20"
                )} />
                
                {/* Arming progress ring (visual fluff) */}
                {gameState === 'arming' && (
                  <div className="absolute inset-0 rounded-full border border-border animate-[spin_3s_linear_infinite]" />
                )}
              </div>

              {/* Peripheral Target */}
              {gameState === 'target_active' && targetPosition && (
                <button
                  className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center group animate-in zoom-in-50 duration-150"
                  style={{ left: targetPosition.x, top: targetPosition.y }}
                  onPointerDown={handleTargetClick}
                >
                  <div className="w-2 h-2 rounded-full bg-primary group-active:scale-150 transition-transform" />
                  <div className="absolute inset-0 rounded-full border border-primary animate-ping opacity-50" />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    
  );
}