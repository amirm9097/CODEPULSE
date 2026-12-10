"use client";
import { useCallback, useMemo, useState } from "react";
import { Filter, Upload, ExternalLink, X } from "lucide-react";
import { api, demoServices } from "@/lib/api";
import { useApiResource } from "@/hooks/useApiResource";
import { useUi } from "@/app/providers";
import {
  DemoBanner, EmptyState, ErrorState, Loading, PageHead,
} from "@/components/ui/Primitives";
import type { SolveRecord, SolveStatus } from "@/lib/api/types";

const STATUSES: (SolveStatus | "all" | "bookmarked")[] =
  ["all", "solved", "attempted", "unsolved", "revising", "bookmarked"];
const SORTS = ["Newest", "Oldest", "Highest rating", "Lowest rating", "Most attempted"] as const;

export default function ProblemsPage() {
  const { toast } = useUi();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("all");
  const [platform, setPlatform] = useState("all");
  const [sort, setSort] = useState<(typeof SORTS)[number]>("Newest");
  const [selected, setSelected] = useState<SolveRecord | null>(null);

  const state = useApiResource(
    "records:list",
    useCallback(() => api.records.list(), []),
    useCallback(() => demoServices.records.list(), []),
  );

  const rows = useMemo(() => {
    let list = [...(state.data ?? [])];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((record) =>
        `${record.problem.title} ${record.problem.external_id} ${record.problem.tags.join(" ")}`
          .toLowerCase().includes(q));
    }
    if (status === "bookmarked") list = list.filter((record) => record.bookmarked);
    else if (status !== "all") list = list.filter((record) => record.status === status);
    if (platform !== "all") list = list.filter((record) => record.problem.platform === platform);

    const sorters: Record<string, (a: SolveRecord, b: SolveRecord) => number> = {
      Newest: (a, b) => b.date_added.localeCompare(a.date_added),
      Oldest: (a, b) => a.date_added.localeCompare(b.date_added),
      "Highest rating": (a, b) => b.problem.rating - a.problem.rating,
      "Lowest rating": (a, b) => a.problem.rating - b.problem.rating,
      "Most attempted": (a, b) => b.attempts - a.attempts,
    };
    return list.sort(sorters[sort]!);
  }, [state.data, query, status, platform, sort]);

  const clearFilters = () => { setQuery(""); setStatus("all"); setPlatform("all"); setSort("Newest"); };

  return (
    <>
      <DemoBanner visible={state.demo} />
      <PageHead
        eyebrow="Problem explorer"
        title="Problem Library"
        subtitle="Explore, organise, and master your problem-solving journey."
        actions={
          <>
            <button type="button" className="secondary-btn" onClick={() => toast("Manual import opened.")}>
              <Upload size={15} />Import
            </button>
          </>
        }
      />

      <div className="mb-[14px] flex flex-wrap items-center gap-2">
        <input className="field min-w-[250px] flex-1" value={query} aria-label="Search problems"
               placeholder="Search by problem, ID, or topic" onChange={(e) => setQuery(e.target.value)} />
        <select className="field" aria-label="Status" value={status}
                onChange={(e) => setStatus(e.target.value as typeof status)}>
          {STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select className="field" aria-label="Platform" value={platform}
                onChange={(e) => setPlatform(e.target.value)}>
          {["all", "codeforces", "atcoder", "leetcode", "codechef", "quera"].map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
        <select className="field" aria-label="Sort" value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}>
          {SORTS.map((item) => <option key={item}>{item}</option>)}
        </select>
        <button type="button" className="secondary-btn" onClick={clearFilters}>
          <Filter size={15} />Clear
        </button>
      </div>

      {state.loading && <Loading rows={6} />}
      {state.error && <ErrorState message={state.error} onRetry={state.reload} />}

      {!state.loading && !state.error && (
        <div className="table-wrap">
          {rows.length === 0 ? (
            <EmptyState
              title="No problems found"
              body="Try removing a filter or searching for a different problem name, ID or topic."
              action={<button type="button" className="secondary-btn" onClick={clearFilters}>Clear filters</button>}
            />
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Problem</th><th>Platform</th><th>Rating</th><th>Topics</th>
                  <th>Status</th><th>Attempts</th><th>Date added</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((record) => (
                  <tr key={record.id} onClick={() => setSelected(record)} tabIndex={0}
                      onKeyDown={(e) => e.key === "Enter" && setSelected(record)}>
                    <td className="problem-cell">
                      <strong>{record.problem.title}</strong>
                      <span>{record.problem.external_id}</span>
                    </td>
                    <td>{record.problem.platform}</td>
                    <td className="tabular-nums">{record.problem.rating}</td>
                    <td>{record.problem.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</td>
                    <td><span className={`status ${record.status}`}>{record.status}</span></td>
                    <td className="tabular-nums">{record.attempts}</td>
                    <td>{record.date_added}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <div className="mt-[13px] flex items-center justify-between text-[11px]" style={{ color: "var(--text-2)" }}>
        <span>Showing {rows.length} of {state.data?.length ?? 0} tracked problems</span>
      </div>

      {selected && (
        <>
          <div className="cp-dialog-backdrop" onClick={() => setSelected(null)} aria-hidden />
          <aside className="cp-drawer" role="dialog" aria-modal="true" aria-label={selected.problem.title}>
            <div className="mb-[22px] flex items-start justify-between gap-4">
              <div>
                <div className="eyebrow">{selected.problem.platform} · {selected.problem.external_id}</div>
                <h1 className="text-[24px]">{selected.problem.title}</h1>
                <div>{selected.problem.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSelected(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Rating", String(selected.problem.rating)],
                ["Status", selected.status],
                ["Attempts", String(selected.attempts)],
                ["Time spent", `${selected.time_spent_minutes} min`],
                ["Date added", selected.date_added],
                ["Date solved", selected.date_solved ?? "—"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border p-[11px]"
                     style={{ background: "var(--bg-2)", borderColor: "var(--border)" }}>
                  <span className="block text-[10px]" style={{ color: "var(--text-3)" }}>{label}</span>
                  <strong className="mt-1 block text-[12px]">{value}</strong>
                </div>
              ))}
            </div>
            <h3 className="mt-5">Personal notes</h3>
            <div className="rounded-lg border p-[13px] text-[12px]"
                 style={{ background: "var(--bg-2)", borderColor: "var(--border)", color: "var(--text-2)" }}>
              {selected.notes || "No notes yet."}
            </div>
            <div className="mt-[18px] flex flex-wrap gap-[7px]">
              <button type="button" className="primary-btn"
                      onClick={async () => {
                        await api.records.update(selected.id, { status: "solved" }).catch(() => {});
                        toast("Marked as solved."); setSelected(null); state.reload();
                      }}>
                Mark solved
              </button>
              {selected.problem.url && (
                <a className="secondary-btn" href={selected.problem.url} target="_blank" rel="noreferrer">
                  <ExternalLink size={15} />Open source
                </a>
              )}
            </div>
          </aside>
        </>
      )}
    </>
  );
}
