"use client";
import { useCallback } from "react";
import { Check, Clock, BarChart3, Code2, Lightbulb } from "lucide-react";
import { api, demoServices } from "@/lib/api";
import { useApiResource } from "@/hooks/useApiResource";
import {
  CardHead, DemoBanner, MetricCard, PageHead, Resource,
} from "@/components/ui/Primitives";

interface Band { band: string; solved: number; attempted: number; success_rate: number; }
interface Topic { topic: string; solved: number; attempted: number; success_rate: number; avg_time: number; }

export default function AnalyticsPage() {
  const overview = useApiResource(
    "analytics:overview",
    useCallback(() => api.analytics.overview(), []),
    useCallback(() => demoServices.analytics.overview(), []),
  );
  const difficulty = useApiResource(
    "analytics:difficulty",
    useCallback(() => api.analytics.difficulty() as Promise<Band[]>, []),
    useCallback(() => demoServices.analytics.difficulty() as Promise<Band[]>, []),
  );
  const topics = useApiResource(
    "analytics:topics",
    useCallback(() => api.analytics.topics() as Promise<Topic[]>, []),
    useCallback(() => demoServices.analytics.topics() as Promise<Topic[]>, []),
  );
  const insights = useApiResource(
    "analytics:insights",
    useCallback(() => api.analytics.insights(), []),
    useCallback(() => demoServices.analytics.insights(), []),
  );

  const isDemoData = overview.demo || difficulty.demo || topics.demo;

  return (
    <>
      <DemoBanner visible={isDemoData} />
      <PageHead
        eyebrow="Performance intelligence"
        title="Analytics"
        subtitle="Find the patterns behind your results and decide what to practise next."
      />

      <Resource state={overview}>
        {(data) => (
          <div className="grid metrics">
            <MetricCard label="Total attempts" value={String(data.total_tracked)}
                        foot="tracked records" icon={<Code2 size={15} />} />
            <MetricCard label="Accepted" value={String(data.problems_solved)}
                        foot={`${data.success_rate}% success rate`}
                        delta={`${data.success_rate}%`} icon={<Check size={15} />} />
            <MetricCard label="Current rating" value={String(data.current_rating)}
                        foot="latest contest" icon={<BarChart3 size={15} />} />
            <MetricCard label="Contests entered" value={String(data.contests_entered)}
                        foot="lifetime" icon={<Clock size={15} />} />
          </div>
        )}
      </Resource>

      <div className="grid equal-col mb-4">
        <section className="card">
          <CardHead title="Performance by difficulty" description="Solved versus total tracked attempts" />
          <Resource state={difficulty}>
            {(bands) =>
              bands.length === 0 ? (
                <p className="subtitle">No rated attempts tracked yet.</p>
              ) : (
                <div className="bars">
                  {bands.map((band) => (
                    <div key={band.band} className="bar-row">
                      <span>{band.band}</span>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${band.success_rate}%` }} />
                      </div>
                      <strong>{band.success_rate}%</strong>
                    </div>
                  ))}
                </div>
              )
            }
          </Resource>
        </section>

        <section className="card">
          <CardHead title="Solving time by topic" description="Median time for accepted solutions" />
          <Resource state={topics}>
            {(list) => {
              const withTime = list.filter((topic) => topic.avg_time > 0);
              const max = Math.max(1, ...withTime.map((topic) => topic.avg_time));
              return withTime.length === 0 ? (
                <p className="subtitle">Record solve times to see this breakdown.</p>
              ) : (
                <div className="bars">
                  {withTime.slice(0, 6).map((topic) => (
                    <div key={topic.topic} className="bar-row">
                      <span>{topic.topic.slice(0, 10)}</span>
                      <div className="bar-track">
                        <div className="bar-fill alt" style={{ width: `${(topic.avg_time / max) * 100}%` }} />
                      </div>
                      <strong>{topic.avg_time}m</strong>
                    </div>
                  ))}
                </div>
              );
            }}
          </Resource>
        </section>
      </div>

      <div className="grid two-col">
        <section className="card">
          <CardHead title="Topic comparison" description="Success rate from tracked attempts" />
          <Resource state={topics}>
            {(list) =>
              list.length === 0 ? (
                <p className="subtitle">No topic data yet.</p>
              ) : (
                <div className="grid gap-[14px]">
                  {list.map((topic) => (
                    <div key={topic.topic} className="grid items-center gap-3"
                         style={{ gridTemplateColumns: "minmax(120px,1.25fr) 2fr 55px" }}>
                      <div>
                        <strong className="block text-[12px]">{topic.topic}</strong>
                        <span className="block text-[10px]" style={{ color: "var(--text-3)" }}>
                          {topic.solved}/{topic.attempted} solved
                        </span>
                      </div>
                      <div className="h-[6px] overflow-hidden rounded-[5px]" style={{ background: "var(--bg-2)" }}>
                        <span className="block h-full rounded-[5px]"
                              style={{ width: `${topic.success_rate}%`,
                                       background: "linear-gradient(90deg,var(--accent),var(--accent-2))" }} />
                      </div>
                      <div className="text-end text-[11px] tabular-nums" style={{ color: "var(--text-2)" }}>
                        {topic.success_rate}%
                      </div>
                    </div>
                  ))}
                </div>
              )
            }
          </Resource>
        </section>

        <section className="card">
          <CardHead title="Evidence-based insights" description="Generated only from currently tracked data" />
          <Resource state={insights}>
            {(list) =>
              list.length === 0 ? (
                <p className="subtitle">
                  Track at least a few problems per topic to unlock insights. Nothing is inferred without data.
                </p>
              ) : (
                <>
                  {list.map((item, index) => (
                    <div key={index} className="insight">
                      <span className="insight-icon"><Lightbulb size={15} /></span>
                      <div><p style={{ color: "var(--text)", margin: 0 }}>{item.text}</p></div>
                    </div>
                  ))}
                </>
              )
            }
          </Resource>
        </section>
      </div>
    </>
  );
}
