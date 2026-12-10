"use client";
import { useState } from "react";
import { X } from "lucide-react";
import { useUi } from "@/app/providers";
import { api, isDemo } from "@/lib/api";

const PLATFORMS = ["codeforces", "atcoder", "leetcode", "codechef", "quera"] as const;

export default function QuickAddDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { toast } = useUi();
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(1500);
  const [platform, setPlatform] = useState<(typeof PLATFORMS)[number]>("codeforces");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) { setError("Enter a problem title."); return; }
    if (rating < 0) { setError("Rating cannot be negative."); return; }
    setSaving(true);
    setError(null);
    try {
      if (isDemo) {
        toast(`“${title.trim()}” added to the demo library.`);
      } else {
        await api.records.create({ problem_id: 0, notes: `${platform} · ${title.trim()}` });
        toast(`“${title.trim()}” tracked.`);
      }
      setTitle("");
      onClose();
    } catch {
      setError("Could not save. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="cp-dialog-backdrop" onClick={onClose} aria-hidden />
      <div className="cp-dialog">
        <form className="cp-dialog-card" role="dialog" aria-modal="true"
              aria-label="Add tracked problem" onSubmit={submit}>
          <div className="mb-[18px] flex items-center justify-between">
            <div>
              <h2>Add tracked problem</h2>
              <p className="subtitle">Save a link and your own learning metadata.</p>
            </div>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <div className="form-grid">
            <div className="form-group full">
              <label htmlFor="qa-title">Problem title</label>
              <input id="qa-title" className="field" value={title}
                     onChange={(e) => setTitle(e.target.value)} placeholder="A Growing Tree" />
            </div>
            <div className="form-group">
              <label htmlFor="qa-platform">Platform</label>
              <select id="qa-platform" className="field" value={platform}
                      onChange={(e) => setPlatform(e.target.value as typeof platform)}>
                {PLATFORMS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="qa-rating">Rating</label>
              <input id="qa-rating" className="field" type="number" value={rating}
                     onChange={(e) => setRating(Number(e.target.value))} />
            </div>
          </div>
          {error && <p className="field-error" role="alert">{error}</p>}
          <div className="mt-[18px] flex justify-end gap-[7px]">
            <button type="button" className="secondary-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary-btn" disabled={saving}>
              {saving ? "Saving…" : "Add problem"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
