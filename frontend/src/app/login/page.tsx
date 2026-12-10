"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/useAuth";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!username.trim() || !password) { setError("Enter your username and password."); return; }
    setBusy(true);
    setError(null);
    try {
      await login(username.trim(), password);
      router.replace("/overview");
    } catch {
      setError("Invalid credentials. Check your username and password.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center p-5">
      <form onSubmit={submit} className="cp-dialog-card w-[min(400px,100%)]" aria-label="Sign in">
        <div className="mb-5 flex items-center gap-[10px]">
          <span className="brand-mark" aria-hidden />
          <span className="text-[15px] font-bold tracking-[.12em]">CODEPULSE</span>
        </div>
        <h1 className="text-[22px]">Sign in</h1>
        <p className="subtitle mb-5">Welcome back. Track your progress and master every problem.</p>
        <div className="form-group"><label htmlFor="login-user">Username</label>
          <input id="login-user" className="field" value={username}
                 onChange={(e) => setUsername(e.target.value)} autoComplete="username" /></div>
        <div className="form-group mt-3"><label htmlFor="login-pass">Password</label>
          <input id="login-pass" className="field" type="password" value={password}
                 onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></div>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="primary-btn mt-4 w-full" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
        <p className="subtitle mt-4 text-center text-[12px]">
          New to CODEPULSE? <Link href="/register" style={{ color: "var(--accent)" }}>Create an account</Link>
        </p>
      </form>
    </div>
  );
}
