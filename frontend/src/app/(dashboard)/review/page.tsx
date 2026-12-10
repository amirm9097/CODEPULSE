"use client";
import { useCallback } from "react";
import { Repeat2, Clock, Flame, BarChart3 } from "lucide-react";
import { api, demoServices, isDemo } from "@/lib/api";
import { useApiResource } from "@/hooks/useApiResource";
import { useUi } from "@/app/providers";
import {
  DemoBanner, EmptyState, MetricCard, PageHead, Resource,
} from "@/components/ui/Primitives";

const INTERVAL_LABEL: Record<string, string> = {
  easy: "one month", medium: "one week", difficult: "tomorrow",
};

export default function ReviewPage() {
  const { toast } = useUi();
  const state = useApiResource(
    "reviews:list",
    useCallback(() => api.reviews.list(), []),
    useCallback(() => demoServices.reviews.list(), []),
  );

  const rate = async (id: number, rating: "easy" | "medium" | "difficult") => {
    try {
      if (!isDemo) await api.reviews.rate(id, rating);
      toast(`Rated ${rating}. Next review: ${INTERVAL_LABEL[rating]}.`);
      state.reload();
    } catch {
      toast("Could not record the rating. Try again.");
    }
  };

  const list = state.data ?? [];
  const dueToday = list.filter((item) =>
    new Date(item.next_review) <= new Date()).length;

  return (
    <>
      <DemoBanner visible={state.demo} />
      <PageHead
        eyebrow="Spaced repetition"
        title="Review Queue"
        subtitle="Revisit important problems before their techniques fade."
        actions={
          <button type="button" className="primary-btn"
                  onClick={() => toast("Focused review started.")}>
            <Repeat2 size={15} />Start focused review
          </button>
        }
      />

      <div className="grid metrics">
        <MetricCard label="Due today" value={String(dueToday)} foot="highest priority first" icon={<Repeat2 size={15} />} />
        <MetricCard label="Scheduled" value={String(list.length)} foot="in the queue" icon={<Clock size={15} />} />
        <MetricCard label="Review streak" value="9 days" foot="record: 24 days" icon={<Flame size={15} />} />
        <MetricCard label="Retention estimate" value="81%" foot="from review outcomes" delta="+6%" icon={<BarChart3 size={15} />} />
      </div>

      <h2 className="mt-6 mb-3">Due and upcoming</h2>
      <Resource state={state}>
        {(items) =>
          items.length === 0 ? (
            <EmptyState
              title="Nothing to review"
              body="Mark a solved problem for revision, or add problems you want to revisit. They appear here on schedule."
            />
          ) : (
            <div className="grid gap-4">
              {items.map((item) => (
                <article key={item.id} className="card grid items-center gap-[15px]"
                         style={{ gridTemplateColumns: "1.5fr .7fr .7fr auto auto" }}>
                  <div className="problem-cell">
                    <strong>{item.problem.title}</strong>
                    <span>{item.problem.tags[0] ?? "General"} · rated {item.problem.rating}</span>
                  </div>
                  <div>
                    <span className="metric-label">Last reviewed</span>
                    <br /><strong>{item.last_reviewed ?? "—"}</strong>
                  </div>
                  <div>
                    <span className="metric-label">Next review</span>
                    <br /><strong>{item.next_review}</strong>
                  </div>
                  <span className="chip">{item.priority} priority</span>
                  <div className="flex gap-[5px]">
                    {(["easy", "medium", "difficult"] as const).map((rating) => (
                      <button key={rating} type="button"
                              className="rounded-md border px-2 py-[5px] text-[10px]"
                              style={{ color: "var(--text-2)", background: "var(--bg-2)", borderColor: "var(--border)" }}
                              onClick={() => rate(item.id, rating)}>
                        {rating[0]!.toUpperCase() + rating.slice(1)}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )
        }
      </Resource>
    </>
  );
}
