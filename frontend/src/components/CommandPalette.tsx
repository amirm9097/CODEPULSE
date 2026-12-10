"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Code2, LayoutGrid } from "lucide-react";
import { useUi } from "@/app/providers";

const PAGES = [
  ["Overview", "/overview"], ["Problems", "/problems"], ["Contests", "/contests"],
  ["Analytics", "/analytics"], ["Progress Goals", "/goals"], ["Review Queue", "/review"],
  ["Integrations", "/integrations"], ["Documentation", "/documentation"],
  ["Settings", "/settings"], ["Help & Support", "/help"],
] as const;

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const { t } = useUi();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => PAGES.filter(([label]) => label.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  if (!open) return null;

  const go = (href: string) => { onClose(); router.push(href); };

  return (
    <>
      <div className="cp-dialog-backdrop" onClick={onClose} aria-hidden />
      <div className="cp-dialog items-start pt-[12vh]">
        <div role="dialog" aria-modal="true" aria-label={t("search")}
             className="cp-dialog-card p-2" onClick={(e) => e.stopPropagation()}>
          <input
            ref={inputRef}
            className="h-12 w-full border-0 border-b bg-transparent px-[13px] outline-none"
            style={{ borderColor: "var(--border)", color: "var(--text)" }}
            placeholder={`${t("search")}…`}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setCursor(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, results.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
              if (e.key === "Enter" && results[cursor]) go(results[cursor][1]);
            }}
          />
          <div className="py-[7px]">
            {results.length === 0 && (
              <p className="px-3 py-4 text-[12px]" style={{ color: "var(--text-2)" }}>
                No matches. Try a page, problem or topic name.
              </p>
            )}
            {results.map(([label, href], index) => (
              <button
                key={href}
                type="button"
                onMouseEnter={() => setCursor(index)}
                onClick={() => go(href)}
                className="flex w-full items-center gap-[10px] rounded-[7px] p-[10px] text-start"
                style={{
                  color: index === cursor ? "var(--text)" : "var(--text-2)",
                  background: index === cursor ? "var(--accent-soft)" : "transparent",
                }}
              >
                {href === "/problems" ? <Code2 size={18} /> : <LayoutGrid size={18} />}
                <span className="flex-1">{label}</span>
                <small style={{ color: "var(--text-3)" }}>Page</small>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
