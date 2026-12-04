import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/site";
import { getGrade, getPercentile, getTest, parseScore, type Grade } from "@/lib/tests";

export const alt = "Mindful Metrics challenge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const gradeColor: Record<Grade, string> = {
  S: "#fbbf24",
  A: "#34d399",
  B: "#38bdf8",
  C: "#a78bfa",
  D: "#9fb0c8",
};

export default async function Image({ params }: { params: Promise<{ test: string; score: string }> }) {
  const { test: slug, score: raw } = await params;
  const test = getTest(slug);
  const score = test ? parseScore(test, raw) : null;

  if (!test || score === null) {
    return new ImageResponse(
      (
        <div style={{ display: "flex", width: "100%", height: "100%", background: "#0f1b2d", color: "#f2efe6", fontSize: 72, fontWeight: 900, alignItems: "center", justifyContent: "center" }}>
          MINDFUL METRICS
        </div>
      ),
      { ...size },
    );
  }

  const grade = getGrade(test, score);
  const percentile = getPercentile(test, score);
  const color = gradeColor[grade];

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 64,
          background: "#0f1b2d",
          color: "#f2efe6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#ffd23f" }} />
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.02em" }}>MINDFUL METRICS</div>
          </div>
          <div style={{ fontSize: 26, color: "#9fb0c8", letterSpacing: "0.2em" }}>
            {test.name.en.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, color: "#9fb0c8", letterSpacing: "0.15em" }}>
              {test.metric.en.toUpperCase()}
            </div>
            <div style={{ fontSize: 170, fontWeight: 900, letterSpacing: "-0.05em", lineHeight: 1.05 }}>
              {test.format(score)}
            </div>
            {percentile !== null ? (
              <div style={{ fontSize: 32, color: "#d8dde6" }}>
                {`Better than ~${percentile}% of people (estimate)`}
              </div>
            ) : null}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 220,
              height: 220,
              borderRadius: 48,
              border: `6px solid ${color}`,
              color,
              fontSize: 150,
              fontWeight: 900,
            }}
          >
            {grade}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 44, fontWeight: 800, color }}>Can you beat it?</div>
          <div style={{ fontSize: 26, color: "#7f93b2" }}>{SITE_HOST}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
