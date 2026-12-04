"use client";

import { useLocale } from "@/lib/i18n";
import { AXIS_LABELS, PROFILE_AXES, radarPolygon, type ProfilePoints } from "@/lib/profile";
import { cn } from "@/lib/utils";

const SIZE = 320;
const RADIUS = 104;
const CENTER = SIZE / 2;

/** Radar chart of the cognitive profile: one axis per test, 0–100 points each. */
export function ProfileRadar({ points, className }: { points: ProfilePoints; className?: string }) {
  const { locale } = useLocale();
  const full: ProfilePoints = points.map(() => 100);

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={cn("w-full max-w-[340px]", className)}
      role="img"
      aria-label={PROFILE_AXES.map((slug, i) => `${AXIS_LABELS[slug][locale]}: ${points[i] ?? "–"}`).join(", ")}
    >
      {[25, 50, 75, 100].map((level) => (
        <polygon
          key={level}
          points={radarPolygon(points.map(() => level), SIZE, RADIUS)}
          className="fill-none stroke-border"
          strokeWidth={1}
        />
      ))}
      {radarPolygon(full, SIZE, RADIUS).split(" ").map((vertex, i) => {
        const [x, y] = vertex.split(",");
        return <line key={i} x1={CENTER} y1={CENTER} x2={x} y2={y} className="stroke-border" strokeWidth={1} />;
      })}
      <polygon
        points={radarPolygon(points, SIZE, RADIUS)}
        className="fill-primary/25 stroke-primary"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {PROFILE_AXES.map((slug, i) => {
        const angle = (Math.PI * 2 * i) / PROFILE_AXES.length - Math.PI / 2;
        const x = CENTER + (RADIUS + 16) * Math.cos(angle);
        const y = CENTER + (RADIUS + 16) * Math.sin(angle);
        const cos = Math.cos(angle);
        const anchor = Math.abs(cos) < 0.3 ? "middle" : cos > 0 ? "start" : "end";
        const played = points[i] !== null;
        return (
          <text
            key={slug}
            x={x}
            y={y}
            textAnchor={anchor}
            dominantBaseline="middle"
            className={cn("text-[11px] font-medium", played ? "fill-foreground" : "fill-muted-foreground/60")}
          >
            {AXIS_LABELS[slug][locale]}
          </text>
        );
      })}
    </svg>
  );
}
