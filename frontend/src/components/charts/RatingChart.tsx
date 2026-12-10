"use client";
import { useMemo, useState } from "react";
import { CardHead } from "@/components/ui/Primitives";
import { signed } from "@/lib/format";

const RANGES = ["7D", "30D", "90D", "6M", "1Y", "ALL"] as const;
type Range = (typeof RANGES)[number];
const SLICE: Record<Range, number> = { "7D": 3, "30D": 6, "90D": 12, "6M": 16, "1Y": 20, ALL: 24 };

export interface RatingPoint { label: string; rating: number; }

export default function RatingChart({ points }: { points: RatingPoint[] }) {
  const [range, setRange] = useState<Range>("90D");
  const visible = useMemo(() => points.slice(-SLICE[range]), [points, range]);

  const { path, area, dots, min, max } = useMemo(() => {
    if (visible.length < 2) return { path: "", area: "", dots: [], min: 0, max: 0 };
    const values = visible.map((p) => p.rating);
    const lo = Math.min(...values) - 40;
    const hi = Math.max(...values) + 40;
    const x = (i: number) => 35 + (i * 650) / (visible.length - 1);
    const y = (v: number) => 230 - ((v - lo) / (hi - lo)) * 195;
    const coords = visible.map((p, i) => `${x(i)},${y(p.rating)}`);
    return {
      path: coords.join(" "),
      area: `${coords.join(" ")} 685,230 35,230`,
      dots: visible.map((p, i) => ({ cx: x(i), cy: y(p.rating), point: p })),
      min: lo, max: hi,
    };
  }, [visible]);

  const current = visible.at(-1)?.rating ?? 0;
  const highest = visible.length ? Math.max(...visible.map((p) => p.rating)) : 0;
  const change = visible.length > 1 ? current - (visible[0]?.rating ?? 0) : 0;

  return (
    <section className="card">
      <CardHead
        title="Rating progression"
        description="Contest rating movement across linked profiles"
        action={
          <div className="flex flex-wrap gap-[5px]" role="group" aria-label="Time range">
            {RANGES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRange(item)}
                aria-pressed={range === item}
                className="min-w-[34px] rounded-md px-2 py-[5px] text-[10px]"
                style={{
                  color: range === item ? "var(--text)" : "var(--text-2)",
                  background: range === item ? "var(--accent-soft)" : "transparent",
                }}
              >
                {item}
              </button>
            ))}
          </div>
        }
      />
      <div className="mb-2 flex gap-[22px]">
        <span className="text-[10px]" style={{ color: "var(--text-3)" }}>
          Current <strong className="ms-1 text-[12px] tabular-nums" style={{ color: "var(--text)" }}>{current}</strong>
        </span>
        <span className="text-[10px]" style={{ color: "var(--text-3)" }}>
          Highest <strong className="ms-1 text-[12px] tabular-nums" style={{ color: "var(--text)" }}>{highest}</strong>
        </span>
        <span className="text-[10px]" style={{ color: "var(--text-3)" }}>
          Change <strong className={`ms-1 text-[12px] tabular-nums ${change >= 0 ? "positive" : "negative"}`}>{signed(change)}</strong>
        </span>
      </div>
      <div className="relative h-[225px] w-full sm:h-[270px]">
        {visible.length < 2 ? (
          <p className="subtitle">Not enough rated contests in this range to draw a trend.</p>
        ) : (
          <svg viewBox="0 0 720 250" preserveAspectRatio="none" role="img"
               aria-label={`Rating progression, current ${current}`} className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id="cpArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--accent)" stopOpacity=".26" />
                <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[35, 95, 155, 215].map((y) => (
              <line key={y} x1="35" x2="685" y1={y} y2={y} stroke="var(--border)" />
            ))}
            {[max, max - (max - min) / 3, min + (max - min) / 3, min].map((value, index) => (
              <text key={index} x="0" y={39 + index * 60} fill="var(--text-3)" fontSize="10">
                {Math.round(value)}
              </text>
            ))}
            <polygon points={area} fill="url(#cpArea)" />
            <polyline points={path} fill="none" stroke="var(--accent)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            {dots.map((dot, index) => (
              <circle key={index} cx={dot.cx} cy={dot.cy} r={index === dots.length - 1 ? 4 : 2.6}
                      fill="var(--surface)" stroke="var(--accent)" strokeWidth="2">
                <title>{`${dot.point.label}: ${dot.point.rating}`}</title>
              </circle>
            ))}
          </svg>
        )}
      </div>
    </section>
  );
}
