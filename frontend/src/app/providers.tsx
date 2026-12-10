"use client";
import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode,
} from "react";
import { AuthProvider } from "@/lib/auth/useAuth";
import { Locale, TranslationKey, dictionary, direction } from "@/lib/i18n";

type Theme = "dark" | "light";

interface UiContext {
  theme: Theme; toggleTheme: () => void;
  locale: Locale; setLocale: (l: Locale) => void;
  t: (key: TranslationKey) => string;
  toasts: { id: number; message: string }[];
  toast: (message: string) => void;
}

const Ctx = createContext<UiContext | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [locale, setLocaleState] = useState<Locale>("en");
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  useEffect(() => {
    const storedTheme = localStorage.getItem("cp-theme") as Theme | null;
    const storedLocale = localStorage.getItem("cp-locale") as Locale | null;
    if (storedTheme) setTheme(storedTheme);
    if (storedLocale) setLocaleState(storedLocale);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("cp-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = direction(locale);
    localStorage.setItem("cp-locale", locale);
  }, [locale]);

  const toast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 3600);
  }, []);

  const value = useMemo<UiContext>(() => ({
    theme,
    toggleTheme: () => setTheme((p) => (p === "dark" ? "light" : "dark")),
    locale,
    setLocale: setLocaleState,
    t: (key) => dictionary[locale][key] ?? dictionary.en[key],
    toasts,
    toast,
  }), [theme, locale, toasts, toast]);

  return (
    <Ctx.Provider value={value}>
      <AuthProvider>{children}</AuthProvider>
    </Ctx.Provider>
  );
}

export function useUi() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useUi must be used within Providers");
  return ctx;
}
