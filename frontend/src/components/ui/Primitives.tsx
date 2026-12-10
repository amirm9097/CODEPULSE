"use client";
import { AlertTriangle, Inbox } from "lucide-react";
import { ReactNode } from "react";
import { useUi } from "@/app/providers";

export function PageHead({
  eyebrow, title, subtitle, actions,
}: { eyebrow: string; title: string; subtitle: string; actions?: ReactNode }) {
  return (
    <div className="page-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
      </div>
      {actions && <div className="head-actions">{actions}</div>}
    </div>
  );
}

export function DemoBanner({ visible }: { visible: boolean }) {
  const { t } = useUi();
  if (!visible) return null;
  return (
    <div className="demo-banner" role="status">
      <AlertTriangle size={15} aria-hidden />
      <div><strong>{t("demoTitle")}:</strong> {t("demoBody")}</div>
    </div>
  );
}

export function MetricCard({
  label, value, foot, delta, icon, progress,
}: {
  label: string; value: string; foot: string; delta?: string;
  icon: ReactNode; progress?: number;
}) {
  const tone = delta?.startsWith("+") ? "up" : delta?.startsWith("-") ? "down" : "";
  return (
    <article className="card">
      <div className="flex items-center justify-between">
        <span className="metric-label">{label}</span>
        <span className="metric-icon">{icon}</span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-foot">
        <span className={`delta ${tone}`}>{delta ?? foot}</span>
        {delta && <span>{foot}</span>}
      </div>
      {typeof progress === "number" && (
        <div className="progress"><span style={{ width: `${progress}%` }} /></div>
      )}
    </article>
  );
}

export function CardHead({
  title, description, action,
}: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="card-head">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Loading({ rows = 4 }: { rows?: number }) {
  return (
    <div className="grid gap-3" aria-busy="true">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="skeleton" style={{ height: 52 }} />
      ))}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  const { t } = useUi();
  return (
    <div className="empty" role="alert">
      <div className="empty-icon"><AlertTriangle size={20} /></div>
      <h2>{t("errorTitle")}</h2>
      <p>{message}</p>
      <button type="button" className="secondary-btn" onClick={onRetry}>{t("retry")}</button>
    </div>
  );
}

export function EmptyState({
  title, body, action,
}: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="empty">
      <div className="empty-icon"><Inbox size={20} /></div>
      <h2>{title}</h2>
      <p>{body}</p>
      {action}
    </div>
  );
}

export function Resource<T>({
  state, children,
}: {
  state: { data: T | null; loading: boolean; error: string | null; reload: () => void };
  children: (data: T) => ReactNode;
}) {
  if (state.loading) return <Loading />;
  if (state.error) return <ErrorState message={state.error} onRetry={state.reload} />;
  if (!state.data) return null;
  return <>{children(state.data)}</>;
}
