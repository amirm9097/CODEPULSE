"use client";
import { useCallback, useState } from "react";
import { Plus, Check, X, MoreHorizontal } from "lucide-react";
import { api, demoServices, isDemo } from "@/lib/api";
import { useApiResource } from "@/hooks/useApiResource";
import { useUi } from "@/app/providers";
import {
  CardHead, DemoBanner, EmptyState, PageHead, Resource,
} from "@/components/ui/Primitives";
import { percent } from "@/lib/format";
import type { Goal } from "@/lib/api/types";

const CATEGORIES = ["practice", "rating", "topic", "contests", "review"] as const;

export default function GoalsPage() {
  const { toast } = useUi();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("practice");
  const [target, setTarget] = useState(20);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const state = useApiResource(
    "goals:list",
    useCallback(() => api.goals.list(), []),
    useCallback(() => demoServices.goals.list(), []),
  );

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) { setError("Enter a goal title."); return; }
    if (target < 1) { setError("Target must be at least 1."); return; }
    setSaving(true);
    setError(null);
    try {
      if (!isDemo) {
        await api.goals.create({ title: title.trim(), category, target, current: 0 });
      }
      toast("Progress goal created.");
      setTitle("");
      setOpen(false);
      state.reload();
    } catch {
      setError("Could not save the goal. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const active = (list: Goal[]) => list.filter((goal) => !goal.completed);
  const completed = (list: Goal[]) => list.filter((goal) => goal.completed);

  return (
    <>
      <DemoBanner visible={state.demo} />
      <PageHead
        eyebrow="Intentional improvement"
        title="Progress Goals"
        subtitle="Turn long-term ambition into measurable weekly and monthly targets."
        actions={<button type="button" className="primary-btn" onClick={() => setOpen(true)}><Plus size={15} />Create goal</button>}
      />

      <Resource state={state}>
        {(list) =>
          list.length === 0 ? (
            <EmptyState
              title="No goals yet"
              body="Set one measurable target with a clear deadline. Progress shows the moment you track activity."
              action={<button type="button" className="primary-btn" onClick={() => setOpen(true)}><Plus size={15} />Create goal</button>}
            />
          ) : (
            <>
              <div className="grid three-col mb-4">
                {active(list).map((goal) => (
                  <article key={goal.id} className="card relative overflow-hidden">
                    <span className="absolute inset-y-0 start-0 w-[2px]" style={{ background: "var(--accent)" }} />
                    <div className="mb-[14px] flex items-center justify-between text-[11px]" style={{ color: "var(--text-2)" }}>
                      <span className="chip">{goal.category}</span>
                      <button type="button" className="card-action"
                              onClick={() => toast(`Goal actions for “${goal.title}”.`)} aria-label="Goal actions">
                        <MoreHorizontal size={15} />
                      </button>
                    </div>
                    <h3>{goal.title}</h3>
                    <div className="mt-[10px] flex items-baseline gap-1">
                      <strong className="text-[24px] tracking-[-.04em]">{goal.current}</strong>
                      <span style={{ color: "var(--text-3)" }}>/ {goal.target}</span>
                    </div>
                    <div className="progress"><span style={{ width: `${percent(goal.current, goal.target)}%` }} /></div>
                    <div className="mt-[10px] flex justify-between text-[10px]" style={{ color: "var(--text-3)" }}>
                      <span>{percent(goal.current, goal.target)}% complete</span>
                      <span>{goal.deadline ?? "No deadline"}</span>
                    </div>
                  </article>
                ))}
              </div>

              {completed(list).length > 0 && (
                <section className="card">
                  <CardHead title="Recently completed" description="Progress worth recognising" />
                  {completed(list).map((goal) => (
                    <div key={goal.id} className="insight">
                      <span className="insight-icon"><Check size={15} /></span>
                      <div><strong className="text-[12px]">{goal.title}</strong><p>Completed · {goal.category}</p></div>
                    </div>
                  ))}
                </section>
              )}
            </>
          )
        }
      </Resource>

      {open && (
        <>
          <div className="cp-dialog-backdrop" onClick={() => setOpen(false)} aria-hidden />
          <div className="cp-dialog">
            <form className="cp-dialog-card" role="dialog" aria-modal="true" aria-label="Create progress goal" onSubmit={submit}>
              <div className="mb-[18px] flex items-center justify-between">
                <div><h2>Create progress goal</h2><p className="subtitle">Choose one measurable result and a clear deadline.</p></div>
                <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button>
              </div>
              <div className="form-grid">
                <div className="form-group full">
                  <label htmlFor="goal-title">Goal title</label>
                  <input id="goal-title" className="field" value={title}
                         onChange={(e) => setTitle(e.target.value)} placeholder="Solve 20 dynamic programming problems" />
                </div>
                <div className="form-group">
                  <label htmlFor="goal-category">Category</label>
                  <select id="goal-category" className="field" value={category}
                          onChange={(e) => setCategory(e.target.value as typeof category)}>
                    {CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="goal-target">Target</label>
                  <input id="goal-target" className="field" type="number" min={1} value={target}
                         onChange={(e) => setTarget(Number(e.target.value))} />
                </div>
              </div>
              {error && <p className="field-error" role="alert">{error}</p>}
              <div className="mt-[18px] flex justify-end gap-[7px]">
                <button type="button" className="secondary-btn" onClick={() => setOpen(false)}>Cancel</button>
                <button type="submit" className="primary-btn" disabled={saving}>{saving ? "Saving…" : "Create goal"}</button>
              </div>
            </form>
          </div>
        </>
      )}
    </>
  );
}
