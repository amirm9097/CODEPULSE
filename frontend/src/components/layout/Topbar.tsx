"use client";
import { usePathname } from "next/navigation";
import { Menu, Search, Plus, Bell, Sun, Moon } from "lucide-react";
import { useUi } from "@/app/providers";
import type { TranslationKey } from "@/lib/i18n";

const TITLES: Record<string, TranslationKey> = {
  overview: "overview", problems: "problems", contests: "contests",
  analytics: "analytics", goals: "goals", review: "review",
  integrations: "integrations", documentation: "documentation",
  settings: "settings", help: "help",
};

export default function Topbar({
  onMenu, onSearch, onQuickAdd,
}: { onMenu: () => void; onSearch: () => void; onQuickAdd: () => void }) {
  const pathname = usePathname();
  const { t, theme, toggleTheme, toast } = useUi();
  const segment = pathname.split("/")[1] ?? "overview";
  const titleKey = TITLES[segment] ?? "overview";

  return (
    <header className="cp-topbar">
      <button type="button" className="icon-btn cp-menu-btn" onClick={onMenu} aria-label="Open navigation">
        <Menu size={18} />
      </button>

      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className="hidden sm:inline" style={{ color: "var(--text-3)" }}>CODEPULSE /</span>
        <strong className="truncate font-medium">{t(titleKey)}</strong>
      </div>

      <div className="flex items-center gap-[7px]">
        <button type="button" className="cp-search-btn" onClick={onSearch} aria-label={t("search")}>
          <Search size={18} />
          <span className="flex-1 text-start">{t("search")}</span>
          <kbd>Ctrl K</kbd>
        </button>
        <button type="button" className="primary-btn" onClick={onQuickAdd}>
          <Plus size={15} />
          <span className="hidden sm:inline">{t("quickAdd")}</span>
        </button>
        <button
          type="button"
          className="icon-btn hidden md:inline-grid"
          aria-label="Notifications"
          onClick={() => toast("You have reviews due today.")}
        >
          <Bell size={18} />
        </button>
        <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
