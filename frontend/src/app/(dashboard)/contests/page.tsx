"use client";
import { useCallback } from "react";
import { Trophy, BarChart3, Target, Clock } from "lucide-react";
import { api, demoServices } from "@/lib/api";
import { useApiResource } from "@/hooks/useApiResource";
import { useUi } from "@/app/providers";
import {
  CardHead, DemoBanner, EmptyState, MetricCard, PageHead, Resource,
} from "@/components/ui/Primitives";
import { signed } from "@/lib/format";

export default function ContestsPage() {
  const { toast } = useUi();
  const state = useApiResource(
    "contests:participations",
    useCallback(() => api.contests.participations(), []),
    useCallback(() => demoServices.contests.participations(), []),
  );

  const list = state.data ?? [];
  const avgRank = list.length
    ? Math.round(list.reduce((sum, item) => sum + item.rank, 0) / list.length) : 0;
  const bestRank = list.length ? Math.min(...list.map((item) => item.rank)) : 0;
  const net = list.reduce((sum, item) => sum + item.rating_change, 0);

  return (
    <>
      <DemoBanner visible={state.demo} />
      <PageHead
        eyebrow="Competition history"
        title="Contests"
        subtitle="Review placements, rating movement, and lessons from every contest."
      />

      <div className="grid metrics">
        <MetricCard label="Contests entered" value={String(list.length)}
                    foot="tracked participations" icon={<Trophy size={15} />} />
        <MetricCard label="Average placement" value={avgRank ? String(avgRank) : "—"}
                    foot="across all contests" icon={<BarChart3 size={15} />} />
        <MetricCard label="Best placement" value={bestRank ? String(bestRank) : "—"}
                    foot="personal record" icon={<Target size={15} />} />
        <MetricCard label="Net rating change" value={signed(net)}
                    foot="sum of tracked contests" delta={signed(net)} icon={<Clock size={15} />} />
      </div>

      <section className="card">
        <CardHead title="Contest history" description="Rating movement for every tracked contest" />
        <Resource state={state}>
          {(items) =>
            items.length === 0 ? (
              <EmptyState
                title="No contests tracked yet"
                body="Connect a platform or add a contest result manually to see placement and rating history."
              />
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Contest</th><th>Platform</th><th>Rank</th>
                      <th>Before</th><th>After</th><th>Change</th><th>Solved</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id} onClick={() => toast(`Opened ${item.contest.name}.`)}>
                        <td><strong>{item.contest.name}</strong></td>
                        <td>{item.contest.platform}</td>
                        <td className="tabular-nums">{item.rank}</td>
                        <td className="tabular-nums">{item.rating_before}</td>
                        <td className="tabular-nums">{item.rating_after}</td>
                        <td className={item.rating_change >= 0 ? "positive" : "negative"}>
                          {signed(item.rating_change)}
                        </td>
                        <td>{item.problems_solved} / {item.problems_total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }
        </Resource>
      </section>
    </>
  );
}
