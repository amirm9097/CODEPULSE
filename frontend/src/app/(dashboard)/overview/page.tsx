"use client";
import { useCallback } from "react";
import Link from "next/link";
import { Check, BarChart3, Flame, Target, Trophy, Repeat2, Code2 } from "lucide-react";
import { api, demoServices } from "@/lib/api";
import { useApiResource } from "@/hooks/useApiResource";
import { useAuth } from "@/lib/auth/useAuth";
import { useUi } from "@/app/providers";
import { CardHead, DemoBanner, MetricCard, PageHead, Resource } from "@/components/ui/Primitives";
import RatingChart from "@/components/charts/RatingChart";
import ActivityHeatmap from "@/components/charts/ActivityHeatmap";
import { formatNumber, percent } from "@/lib/format";

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

export default function OverviewPage() {
  const { user } = useAuth();
  const { locale } = useUi();

  const metrics = useApiResource(
    "analytics:overview",
    useCallback(() => api.analytics.overview(), []),
    useCallback(() => demoServices.analytics.overview(), []),
  );
  const goals = useApiResource(
    "goals:list",
    useCallback(() => api.goals.list(), []),
    useCallback(() => demoServices.goals.list(), []),
  );
  const participations = useApiResource(
    "contests:participations",
    useCallback(() => api.contests.participations(), []),
    useCallback(() => demoServices.contests.participations(), []),
  );
  const records = useApiResource(
    "records:list",
    useCallback(() => api.records.list(), []),
    useCallback(() => demoServices.records.list(), []),
  );

  const isDemoData = metrics.demo || goals.demo || records.demo;
  const name = user?.display_name?.split(" ")[0] ?? user?.username ?? "there";

  const ratingPoints = (participations.data ?? []).map((item) => ({
    label: item.contest.name, rating: item.rating_after,
  })).reverse();

  const heatCounts = (records.data ?? []).reduce<Record<string, number>>((acc, record) => {
    if (record.date_solved) acc[record.date_solved] = (acc[record.date_solved] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <DemoBanner visible={isDemoData} />
      <PageHead
        eyebrow={new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US",
          { weekday: "long", day: "numeric", month: "long" }).format(new Date())}
        title={`${greeting()}, ${name}`}
        subtitle="Here’s your competitive programming journey at a glance."
        actions={
          <>
            <Link href="/problems" className="primary-btn"><Code2 size={15} />Quick practice</Link>
            <Link href="/analytics" className="secondary-btn">View analytics</Link>
          </>
        }
      />

      <Resource state={metrics}>
        {(data) => (
          <div className="grid metrics">
            <MetricCard label="Problems solved" value={formatNumber(data.problems_solved, locale)}
                        foot="of all tracked attempts" delta={`${data.success_rate}% success`}
                        icon={<Check size={15} />} />
            <MetricCard label="Current rating" value={formatNumber(data.current_rating, locale)}
                        foot="latest rated contest" icon={<BarChart3 size={15} />} />
            <MetricCard label="Tracked problems" value={formatNumber(data.total_tracked, locale)}
                        foot="across linked platforms" icon={<Flame size={15} />} />
            <MetricCard label="Contests entered" value={formatNumber(data.contests_entered, locale)}
                        foot="lifetime participations" icon={<Trophy size={15} />} />
          </div>
        )}
      </Resource>

      {records.data && <ActivityHeatmap counts={heatCounts} />}

      <div className="grid two-col mb-4">
        <RatingChart points={ratingPoints} />
        <section className="card">
          <CardHead title="Recent activity" description="Your latest tracked milestones"
                    action={<Link href="/problems" className="card-action">View all</Link>} />
          <div className="grid gap-3">
            {(records.data ?? []).slice(0, 5).map((record) => (
              <div key={record.id} className="insight">
                <span className="insight-icon">
                  {record.status === "solved" ? <Check size={15} /> : <Repeat2 size={15} />}
                </span>
                <div>
                  <strong className="text-[12px]">{record.problem.title}</strong>
                  <p>{record.status} · rated {record.problem.rating} · {record.date_added}</p>
                </div>
              </div>
            ))}
            {records.data?.length === 0 && (
              <p className="subtitle">No tracked activity yet. Add your first problem to begin.</p>
            )}
          </div>
        </section>
      </div>

      <section className="card">
        <CardHead title="Active goals" description="Progress toward your current targets"
                  action={<Link href="/goals" className="card-action">Manage</Link>} />
        <Resource state={goals}>
          {(list) => (
            <div className="grid three-col">
              {list.filter((goal) => !goal.completed).slice(0, 3).map((goal) => (
                <div key={goal.id}>
                  <div className="flex justify-between text-[11px]">
                    <strong>{goal.title}</strong>
                    <span style={{ color: "var(--text-2)" }}>{goal.current}/{goal.target}</span>
                  </div>
                  <div className="progress">
                    <span style={{ width: `${percent(goal.current, goal.target)}%` }} />
                  </div>
                </div>
              ))}
              {list.every((goal) => goal.completed) && (
                <p className="subtitle">Every goal is complete. Create a new one to keep momentum.</p>
              )}
            </div>
          )}
        </Resource>
      </section>
    </>
  );
}
