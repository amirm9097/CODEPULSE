import { API_URL } from "../config";
import { ApiError } from "./types";

const ACCESS = "cp_access";
const REFRESH = "cp_refresh";

export const tokenStore = {
  get access() { return typeof window !== "undefined" ? localStorage.getItem(ACCESS) : null; },
  get refresh() { return typeof window !== "undefined" ? localStorage.getItem(REFRESH) : null; },
  set(access: string, refresh?: string) {
    localStorage.setItem(ACCESS, access);
    if (refresh) localStorage.setItem(REFRESH, refresh);
  },
  clear() { localStorage.removeItem(ACCESS); localStorage.removeItem(REFRESH); },
};

let refreshing: Promise<string | null> | null = null;

async function refreshAccess(): Promise<string | null> {
  const refresh = tokenStore.refresh;
  if (!refresh) return null;
  if (!refreshing) {
    refreshing = fetch(`${API_URL}/auth/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.access) { tokenStore.set(d.access, d.refresh); return d.access; }
        tokenStore.clear();
        return null;
      })
      .finally(() => { refreshing = null; });
  }
  return refreshing;
}

export async function request<T>(
  path: string, options: RequestInit = {}, retry = true,
): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (tokenStore.access) headers.set("Authorization", `Bearer ${tokenStore.access}`);

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (res.status === 401 && retry && tokenStore.refresh) {
    const newAccess = await refreshAccess();
    if (newAccess) return request<T>(path, options, false);
  }
  if (!res.ok) {
    const detail = await res.json().catch(() => null);
    throw new ApiError(res.status, detail?.detail ?? `Request failed (${res.status})`, detail);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}

export const http = {
  get: <T>(p: string) => request<T>(p),
  post: <T>(p: string, body?: unknown) =>
    request<T>(p, { method: "POST", body: body ? JSON.stringify(body) : undefined }),
  patch: <T>(p: string, body: unknown) =>
    request<T>(p, { method: "PATCH", body: JSON.stringify(body) }),
  delete: (p: string) => request<void>(p, { method: "DELETE" }),
};
