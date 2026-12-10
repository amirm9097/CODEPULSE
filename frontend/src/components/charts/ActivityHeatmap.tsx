"use client";
import { useMemo } from "react";
import { CardHead } from "@/components/ui/Primitives";

const WEEKS = 53;

export default function ActivityHeatmap({ counts }: { counts: Record<string, number> }) {
  const { cells, activeDays, total } = useMemo(() => {
    const result: { date: string; count: number; level: number }[] = [];
    const end = new Date();
    let active = 0;
    let sum = 0;
    for (let i = WEEKS * 7 - 1; i >= 0; i -= 1) {
      const day = new Date(end);
      day.setDate(end.getDate() - i);
      const key = day.toISOString().slice(0, 10);
      const count = counts[key] ?? 0;
      if (count > 0) { active += 1; sum += count; }
      const level = count === 0 ? 0 : count < 2 ? 1 : count < 4 ? 2 : count < 6 ? 3 : 4;
      result.push({ date: key, count, level });
    }
    return { cells: result, activeDays: active, total: sum };
  }, [counts]);

  const shade = (level: number) =>
    level === 0
      ? "var(--bg-2)"
      : `color-mix(in srgb, var(--accent) ${level * 24}%, var(--bg-2))`;

  return (
    <section className="card mb-4">
      <CardHead
        title="Practice activity"
        description="Daily problem-solving activity over the last 12 months"
        action={<span className="card-action">{activeDays} active days</span>}
      />
      <div className="overflow-x-auto pb-1">
        <div className="grid min-w-[630px] grid-flow-col grid-rows-7 gap-[3px]">
          {cells.map((cell) => (
            <span
              key={cell.date}
              title={`${cell.date}: ${cell.count} solved`}
              className="aspect-square min-w-[8px] rounded-[2px]"
              style={{ background: shade(cell.level) }}
            />
          ))}
        </div>
      </div>
      <div className="mt-[10px] flex items-center justify-between text-[10px]" style={{ color: "var(--text-3)" }}>
        <span>{total} problems solved</span>
        <span className="flex items-center gap-1">
          Less
          {[0, 1, 2, 3, 4].map((level) => (
            <i key={level} className="h-[10px] w-[10px] rounded-[2px]" style={{ background: shade(level) }} />
          ))}
          More
        </span>
      </div>
    </section>
  );
}
