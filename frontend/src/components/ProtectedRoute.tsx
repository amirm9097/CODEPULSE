"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../lib/auth/useAuth";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading, demo } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user && !demo) router.replace("/login");
  }, [loading, user, demo, router]);

  if (loading) return <div className="route-loading">Loading…</div>;
  if (!user && !demo) return null;
  return <>{children}</>;
}
