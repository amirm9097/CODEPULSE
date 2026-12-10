"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid, Code2, Trophy, BarChart3, Target, Repeat2,
  Plug, BookOpen, Settings, LifeBuoy,
} from "lucide-react";
import { useUi } from "@/app/providers";
import { useAuth } from "@/lib/auth/useAuth";
import type { TranslationKey } from "@/lib/i18n";

const PRIMARY: [TranslationKey, string, typeof LayoutGrid][] = [
  ["overview", "/overview", LayoutGrid],
  ["problems", "/problems", Code2],
  ["contests", "/contests", Trophy],
  ["analytics", "/analytics", BarChart3],
  ["goals", "/goals", Target],
  ["review", "/review", Repeat2],
];
const SECONDARY: [TranslationKey, string, typeof LayoutGrid][] = [
  ["integrations", "/integrations", Plug],
  ["documentation", "/documentation", BookOpen],
  ["settings", "/settings", Settings],
  ["help", "/help", LifeBuoy],
];

export default function Sidebar({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const pathname = usePathname();
  const { t } = useUi();
  const { user } = useAuth();
  const rating = user?.profile?.current_rating ?? 0;

  const renderItem = ([key, href, Icon]: [TranslationKey, string, typeof LayoutGrid]) => {
    const active = pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className="nav-item"
        data-active={active}
      >
        <Icon size={18} aria-hidden />
        <span className="flex-1">{t(key)}</span>
      </Link>
    );
  };

  return (
    <aside className="cp-sidebar" data-open={open}>
      <Link href="/overview" className="flex h-[42px] items-center gap-[10px] px-[9px]" aria-label="CODEPULSE">
        <span className="brand-mark" aria-hidden />
        <span className="text-[15px] font-bold tracking-[.12em]">CODEPULSE</span>
      </Link>

      <button type="button" className="workspace">
        <span className="workspace-logo">
          {(user?.display_name || user?.username || "CP").slice(0, 2).toUpperCase()}
        </span>
        <span className="min-w-0 flex-1 text-start">
          <strong className="block truncate text-[12px]">{user?.display_name || user?.username}</strong>
          <span className="block truncate text-[10px]" style={{ color: "var(--text-2)" }}>
            {t("personalWorkspace")}
          </span>
        </span>
      </button>

      <nav className="flex-1 overflow-auto pt-[5px]">
        <div className="nav-label">{t("product")}</div>
        {PRIMARY.map(renderItem)}
        <div className="nav-label">{t("workspace")}</div>
        {SECONDARY.map(renderItem)}
      </nav>

      <div className="border-t px-2 pb-[5px] pt-[10px]" style={{ borderColor: "var(--border)" }}>
        <Link href="/settings" onClick={onNavigate} className="profile">
          <span className="avatar">
            {(user?.display_name || user?.username || "CP").slice(0, 2).toUpperCase()}
          </span>
          <span className="min-w-0 flex-1">
            <strong className="block truncate text-[12px]">{user?.display_name || user?.username}</strong>
            <span className="block text-[10px]" style={{ color: "var(--text-2)" }}>
              <span style={{ color: "var(--accent)" }}>●</span> Codeforces {rating || "—"}
            </span>
          </span>
        </Link>
      </div>
    </aside>
  );
}
