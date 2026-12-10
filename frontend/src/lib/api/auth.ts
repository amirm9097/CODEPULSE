import { http, tokenStore } from "./http";
import { AuthTokens, User } from "./types";
import { API_URL } from "../config";

export const authApi = {
  async login(username: string, password: string): Promise<User> {
    const res = await fetch(`${API_URL}/auth/login/`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error("Invalid credentials.");
    const tokens: AuthTokens = await res.json();
    tokenStore.set(tokens.access, tokens.refresh);
    return http.get<User>("/auth/me/");
  },
  async register(data: { username: string; email: string; password: string; display_name?: string }) {
    const res = await fetch(`${API_URL}/auth/register/`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(JSON.stringify(body));
    tokenStore.set(body.access, body.refresh);
    return body.user as User;
  },
  async logout() {
    if (tokenStore.refresh) {
      await http.post("/auth/logout/", { refresh: tokenStore.refresh }).catch(() => {});
    }
    tokenStore.clear();
  },
  me: () => http.get<User>("/auth/me/"),
  isAuthenticated: () => Boolean(tokenStore.access),
};
