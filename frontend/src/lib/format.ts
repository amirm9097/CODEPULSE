import type { Locale } from "./i18n";

const numberLocale = (locale: Locale) => (locale === "fa" ? "fa-IR" : "en-US");

export const formatNumber = (value: number, locale: Locale = "en") =>
  new Intl.NumberFormat(numberLocale(locale)).format(value);

export const formatDate = (iso: string | null, locale: Locale = "en") =>
  iso
    ? new Intl.DateTimeFormat(numberLocale(locale), {
        day: "numeric", month: "short", year: "numeric",
      }).format(new Date(iso))
    : "—";

export const percent = (current: number, target: number) =>
  target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;

export const signed = (value: number) => (value > 0 ? `+${value}` : `${value}`);
