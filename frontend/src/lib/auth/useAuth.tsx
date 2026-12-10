"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { authApi } from "../api/auth";
import { User } from "../api/types";
import { isDemo } from "../api";

interface AuthState {
  user: User | null; loading: boolean; demo: boolean;
  login: (u: string, p: string) => Promise<void>;
  logout: () => Promise<void>;
}
const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isDemo) {
      setUser({ id: 0, username: "demo", email: "demo@codepulse.dev", display_name: "Arman Kian" });
      setLoading(false); return;
    }
    if (authApi.isAuthenticated()) {
      authApi.me().then(setUser).catch(() => setUser(null)).finally(() => setLoading(false));
    } else setLoading(false);
  }, []);

  const login = async (u: string, p: string) => setUser(await authApi.login(u, p));
  const logout = async () => { await authApi.logout(); setUser(null); };

  return <Ctx.Provider value={{ user, loading, demo: isDemo, login, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
