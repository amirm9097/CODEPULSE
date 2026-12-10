"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/useAuth";
import { authApi } from "@/lib/api/auth";

export default function RegisterPage() {
  const router = useRouter();
  const { } = useAuth();
  const [form, setForm] = useState({ username: "", email: "", password: "", display_name: "" });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.username.trim() || !form.email.trim() || !form.password) {
      setError("Fill in username, email and password."); return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) { setError("Enter a valid email address."); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setBusy(true);
    setError(null);
    try {
      await authApi.register(form);
      router.replace("/overview");
    } catch {
      setError("Could not create the account. The username or email may already be in use.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center p-5">
      <form onSubmit={submit} className="cp-dialog-card w-[min(420px,100%)]" aria-label="Create account">
        <div className="mb-5 flex items-center gap-[10px]">
          <span className="brand-mark" aria-hidden />
          <span className="text-[15px] font-bold tracking-[.12em]">CODEPULSE</span>
        </div>
        <h1 className="text-[22px]">Create your account</h1>
        <p className="subtitle mb-5">Start tracking problems, contests, goals and reviews.</p>
        <div className="form-grid">
          <div className="form-group full"><label htmlFor="reg-name">Full name</label>
            <input id="reg-name" className="field" value={form.display_name} onChange={update("display_name")} /></div>
          <div className="form-group"><label htmlFor="reg-user">Username</label>
            <input id="reg-user" className="field" value={form.username} onChange={update("username")} autoComplete="username" /></div>
          <div className="form-group"><label htmlFor="reg-email">Email</label>
            <input id="reg-email" className="field" type="email" value={form.email} onChange={update("email")} autoComplete="email" /></div>
          <div className="form-group full"><label htmlFor="reg-pass">Password</label>
            <input id="reg-pass" className="field" type="password" value={form.password} onChange={update("password")} autoComplete="new-password" /></div>
        </div>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="primary-btn mt-4 w-full" disabled={busy}>
          {busy ? "Creating…" : "Create account"}
        </button>
        <p className="subtitle mt-4 text-center text-[12px]">
          Already have an account? <Link href="/login" style={{ color: "var(--accent)" }}>Sign in</Link>
        </p>
      </form>
    </div>
  );
}
