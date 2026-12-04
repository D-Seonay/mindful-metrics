import { ImageResponse } from "next/og";
import { AXIS_LABELS, PROFILE_AXES, decodeProfile, getGlobalScore, radarPolygon } from "@/lib/profile";
import { SITE_HOST } from "@/lib/site";

export const alt = "Mindful Metrics brain score";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CHART = 440;
const RADIUS = 170;

export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const points = decodeProfile(code);
  const score = points ? getGlobalScore(points) : null;

  if (!points || score === null) {
    return new ImageResponse(
      (
        <div style={{ display: "flex", width: "100%", height: "100%", background: "#0f1b2d", color: "#f2efe6", fontSize: 72, fontWeight: 900, alignItems: "center", justifyContent: "center" }}>
          MINDFUL METRICS
        </div>
      ),
      { ...size },
    );
  }

  const center = CHART / 2;
  const rings = [25, 50, 75, 100].map((level) => radarPolygon(points.map(() => level), CHART, RADIUS));
  const spokes = rings[3].split(" ").map((vertex) => vertex.split(","));
  const best = PROFILE_AXES.map((slug, i) => ({ slug, value: points[i] }))
    .filter((axis): axis is { slug: (typeof PROFILE_AXES)[number]; value: number } => axis.value !== null)
    .sort((a, b) => b.value - a.value)[0];

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 64, background: "#0f1b2d", color: "#f2efe6" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", width: 28, height: 28, borderRadius: 14, background: "#ffd23f" }} />
          <div style={{ display: "flex", fontSize: 30, fontWeight: 800, letterSpacing: "-0.02em" }}>MINDFUL METRICS</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 28, color: "#9fb0c8", letterSpacing: "0.15em" }}>BRAIN SCORE</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <div style={{ display: "flex", fontSize: 210, fontWeight: 900, letterSpacing: "-0.05em", lineHeight: 1.05 }}>{score}</div>
              <div style={{ display: "flex", fontSize: 56, color: "#7f93b2" }}>/ 100</div>
            </div>
            {best ? (
              <div style={{ display: "flex", fontSize: 32, color: "#d8dde6" }}>{`Strongest: ${AXIS_LABELS[best.slug].en} (${best.value})`}</div>
            ) : null}
          </div>
          <svg width={CHART} height={CHART} viewBox={`0 0 ${CHART} ${CHART}`}>
            {rings.map((ring) => (
              <polygon key={ring} points={ring} fill="none" stroke="#2a3d5a" strokeWidth="2" />
            ))}
            {spokes.map(([x, y]) => (
              <line key={`${x}-${y}`} x1={center} y1={center} x2={x} y2={y} stroke="#2a3d5a" strokeWidth="2" />
            ))}
            <polygon points={radarPolygon(points, CHART, RADIUS)} fill="rgba(255,210,63,0.3)" stroke="#ffd23f" strokeWidth="5" strokeLinejoin="round" />
          </svg>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800, color: "#ffd23f" }}>{"What's yours?"}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#7f93b2" }}>{SITE_HOST}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
