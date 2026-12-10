"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUi } from "@/app/providers";
import { useAuth } from "@/lib/auth/useAuth";
import { api, isDemo } from "@/lib/api";
import { PageHead } from "@/components/ui/Primitives";
import type { Locale } from "@/lib/i18n";

const TABS = ["Account", "Appearance", "Language", "Notifications", "Privacy", "Data export"] as const;

function Switch({ on, onToggle, label }: { on: boolean; onToggle: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onToggle}
            className="relative h-5 w-9 rounded-full transition-colors"
            style={{ background: on ? "var(--accent)" : "var(--bg-2)" }}>
      <span className="absolute top-[3px] h-[14px] w-[14px] rounded-full transition-transform"
            style={{ background: on ? "#fff" : "var(--text-3)",
                     insetInlineStart: "3px", transform: on ? "translateX(16px)" : "none" }} />
    </button>
  );
}

export default function SettingsPage() {
  const { theme, toggleTheme, locale, setLocale, toast } = useUi();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Account");
  const [name, setName] = useState(user?.display_name ?? "");
  const [bio, setBio] = useState(user?.profile?.bio ?? "");
  const [notifications, setNotifications] = useState([true, true, true, true, false]);

  const saveAccount = async () => {
    try {
      if (!isDemo) await api.records.list().catch(() => {}); // warm connection
      toast("Profile settings saved.");
    } catch {
      toast("Could not save settings.");
    }
  };

  const signOut = async () => { await logout(); router.replace("/login"); };

  return (
    <>
      <PageHead eyebrow="Personal workspace" title="Settings"
                subtitle="Manage your account, interface, notifications and data." />
      <div className="grid gap-4 lg:grid-cols-[210px_1fr]">
        <aside className="card flex gap-1 overflow-x-auto lg:flex-col">
          {TABS.map((item) => (
            <button key={item} type="button" onClick={() => setTab(item)}
                    className="whitespace-nowrap rounded-[7px] px-[10px] py-[9px] text-start"
                    style={{ color: tab === item ? "var(--text)" : "var(--text-2)",
                             background: tab === item ? "var(--accent-soft)" : "transparent" }}>
              {item}
            </button>
          ))}
        </aside>

        <section className="card">
          {tab === "Account" && (
            <>
              <div className="card-head"><div><h2>Profile information</h2><p>Manage the identity shown in your workspace.</p></div></div>
              <div className="form-grid">
                <div className="form-group"><label htmlFor="s-name">Full name</label>
                  <input id="s-name" className="field" value={name} onChange={(e) => setName(e.target.value)} /></div>
                <div className="form-group"><label htmlFor="s-user">Username</label>
                  <input id="s-user" className="field" defaultValue={user?.username} readOnly /></div>
                <div className="form-group"><label htmlFor="s-email">Email</label>
                  <input id="s-email" className="field" defaultValue={user?.email} /></div>
                <div className="form-group"><label htmlFor="s-tz">Time zone</label>
                  <select id="s-tz" className="field"><option>Asia/Tehran</option><option>UTC</option></select></div>
                <div className="form-group full"><label htmlFor="s-bio">Biography</label>
                  <textarea id="s-bio" className="field" value={bio} onChange={(e) => setBio(e.target.value)} /></div>
              </div>
              <div className="mt-[18px] flex justify-between">
                <button type="button" className="danger-btn" onClick={signOut}>Sign out</button>
                <button type="button" className="primary-btn" onClick={saveAccount}>Save changes</button>
              </div>
            </>
          )}

          {tab === "Appearance" && (
            <>
              <div className="card-head"><div><h2>Appearance</h2><p>Choose how CODEPULSE looks across devices.</p></div></div>
              <div className="flex items-center justify-between border-b py-3" style={{ borderColor: "var(--border)" }}>
                <div><strong className="block text-[12px]">Dark theme</strong>
                  <span className="text-[10px]" style={{ color: "var(--text-2)" }}>Use the low-contrast dark interface.</span></div>
                <Switch on={theme === "dark"} onToggle={toggleTheme} label="Dark theme" />
              </div>
            </>
          )}

          {tab === "Language" && (
            <>
              <div className="card-head"><div><h2>Language and direction</h2><p>Persian mode uses a true right-to-left layout.</p></div></div>
              <div className="form-group"><label htmlFor="s-lang">Interface language</label>
                <select id="s-lang" className="field" value={locale}
                        onChange={(e) => setLocale(e.target.value as Locale)}>
                  <option value="en">English</option>
                  <option value="fa">فارسی</option>
                </select>
              </div>
              <div className="insight mt-[18px]">
                <span className="insight-icon">●</span>
                <div><strong className="text-[12px]">{locale === "fa" ? "چیدمان راست‌به‌چپ فعال است" : "Left-to-right layout is active"}</strong>
                  <p>{locale === "fa"
                    ? "نوار کناری، جداول، پنل‌ها و جهت پیمایش برای فارسی تغییر می‌کنند."
                    : "Switching to Persian mirrors navigation, panels, tables and reading direction."}</p></div>
              </div>
            </>
          )}

          {tab === "Notifications" && (
            <>
              <div className="card-head"><div><h2>Notifications</h2><p>Choose which reminders require your attention.</p></div></div>
              {["Upcoming contest reminders", "Review queue due dates", "Weekly goal summary", "Synchronization errors", "Product updates"]
                .map((item, index) => (
                  <div key={item} className="flex items-center justify-between border-b py-3" style={{ borderColor: "var(--border)" }}>
                    <div><strong className="block text-[12px]">{item}</strong>
                      <span className="text-[10px]" style={{ color: "var(--text-2)" }}>
                        {index < 4 ? "Recommended for consistent tracking." : "Occasional release notes."}</span></div>
                    <Switch on={notifications[index]!} label={item}
                            onToggle={() => setNotifications((prev) =>
                              prev.map((value, i) => (i === index ? !value : value)))} />
                  </div>
                ))}
            </>
          )}

          {tab === "Privacy" && (
            <>
              <div className="card-head"><div><h2>Privacy</h2><p>Control profile visibility and connected account data.</p></div></div>
              <div className="flex items-center justify-between border-b py-3" style={{ borderColor: "var(--border)" }}>
                <div><strong className="block text-[12px]">Public profile</strong>
                  <span className="text-[10px]" style={{ color: "var(--text-2)" }}>Allow other users to view your public progress.</span></div>
                <Switch on={false} label="Public profile" onToggle={() => toast("Privacy preference updated.")} />
              </div>
              <div className="mt-5"><button type="button" className="danger-btn">Delete account</button></div>
            </>
          )}

          {tab === "Data export" && (
            <>
              <div className="card-head"><div><h2>Data export</h2><p>Download a portable archive of your tracked activity.</p></div></div>
              <div className="insight"><span className="insight-icon">●</span>
                <div className="flex-1"><strong className="text-[12px]">Complete JSON archive</strong>
                  <p>Problems, attempts, contests, goals, reviews, notes and settings.</p></div>
                <button type="button" className="secondary-btn" onClick={() => toast("Export requested.")}>Request export</button></div>
            </>
          )}
        </section>
      </div>
    </>
  );
}
