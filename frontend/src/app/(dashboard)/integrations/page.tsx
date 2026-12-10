"use client";
import { useCallback } from "react";
import { Check, Repeat2, User } from "lucide-react";
import { api, demoServices, isDemo } from "@/lib/api";
import { useApiResource } from "@/hooks/useApiResource";
import { useUi } from "@/app/providers";
import { CardHead, DemoBanner, PageHead, Resource } from "@/components/ui/Primitives";
import type { Integration } from "@/lib/api/types";

const CATALOG: Record<string, { label: string; blurb: string }> = {
  codeforces: { label: "Codeforces", blurb: "Connector for profile, rating, contest and submission data via the public API." },
  atcoder: { label: "AtCoder", blurb: "Import account history using permitted data sources or manual files." },
  codechef: { label: "CodeChef", blurb: "Import supported account exports or enter contest results manually." },
  leetcode: { label: "LeetCode", blurb: "Track selected solved problems through user-authorised imports." },
  quera: { label: "Quera", blurb: "Add Quera activity through manual CSV import and tracked links." },
};

export default function IntegrationsPage() {
  const { toast } = useUi();
  const state = useApiResource(
    "integrations:list",
    useCallback(() => api.integrations.list(), []),
    useCallback(() => demoServices.integrations.list(), []),
  );

  const sync = async (item: Integration) => {
    if (item.method !== "api") {
      toast(`${CATALOG[item.platform]?.label}: manual import only. No fake sync is shown.`);
      return;
    }
    try {
      if (!isDemo) await api.integrations.sync(item.id);
      toast(`${CATALOG[item.platform]?.label} synchronization started.`);
      state.reload();
    } catch (error) {
      toast(error instanceof Error ? error.message : "Sync failed.");
    }
  };

  return (
    <>
      <DemoBanner visible={state.demo} />
      <PageHead
        eyebrow="Data sources"
        title="Integrations"
        subtitle="Connect permitted sources or import your history. Unsupported APIs are never faked."
      />

      <Resource state={state}>
        {(items) => (
          <div className="grid three-col">
            {items.map((item) => {
              const meta = CATALOG[item.platform];
              return (
                <article key={item.id} className="card flex min-h-[200px] flex-col">
                  <div className="flex items-center gap-[11px]">
                    <span className="grid h-[37px] w-[37px] place-items-center rounded-[9px] border text-[11px] font-bold"
                          style={{ background: "var(--bg-2)", borderColor: "var(--border)" }}>
                      {meta?.label.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <h3>{meta?.label}</h3>
                      <span className={`status ${item.state}`}>{item.state}</span>
                    </div>
                  </div>
                  <p className="my-4 flex-1 text-[11px]" style={{ color: "var(--text-2)" }}>{meta?.blurb}</p>
                  {item.last_error && <p className="field-error">{item.last_error}</p>}
                  <div className="flex items-center justify-between border-t pt-3" style={{ borderColor: "var(--border)" }}>
                    <span className="chip">{item.method === "api" ? "API connector" : "Manual import"}</span>
                    <button type="button" className={item.method === "api" ? "primary-btn" : "secondary-btn"}
                            onClick={() => sync(item)}>
                      {item.method === "api" ? "Sync" : "Import"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Resource>

      <section className="card mt-4">
        <CardHead title="Synchronization principles" description="How CODEPULSE handles third-party data" />
        <div className="grid three-col">
          <div className="insight"><span className="insight-icon"><Check size={15} /></span>
            <div><strong className="text-[12px]">No fake connections</strong><p>A platform is shown connected only after verified authorization or import.</p></div></div>
          <div className="insight"><span className="insight-icon"><Repeat2 size={15} /></span>
            <div><strong className="text-[12px]">Visible sync state</strong><p>Every source exposes its last attempt, latest success and errors.</p></div></div>
          <div className="insight"><span className="insight-icon"><User size={15} /></span>
            <div><strong className="text-[12px]">User-controlled data</strong><p>Disconnecting stops future imports without silently deleting history.</p></div></div>
        </div>
      </section>
    </>
  );
}
