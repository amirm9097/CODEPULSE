export type Locale = "en" | "fa";

export const dictionary = {
  en: {
    overview: "Overview", problems: "Problems", contests: "Contests",
    analytics: "Analytics", goals: "Progress Goals", review: "Review Queue",
    integrations: "Integrations", documentation: "Documentation",
    settings: "Settings", help: "Help & Support",
    product: "Product", workspace: "Workspace", personalWorkspace: "Personal workspace",
    search: "Search anything", quickAdd: "Quick add", viewAll: "View all",
    demoTitle: "Demo workspace",
    demoBody: "Metrics shown here are realistic sample data, not synchronized platform statistics.",
    loading: "Loading", retry: "Retry", errorTitle: "Something went wrong",
    signIn: "Sign in", signOut: "Sign out",
  },
  fa: {
    overview: "نمای کلی", problems: "مسائل", contests: "مسابقات",
    analytics: "تحلیل‌ها", goals: "اهداف پیشرفت", review: "صف مرور",
    integrations: "اتصال‌ها", documentation: "مستندات",
    settings: "تنظیمات", help: "راهنما و پشتیبانی",
    product: "محصول", workspace: "فضای کار", personalWorkspace: "فضای کار شخصی",
    search: "جست‌وجو", quickAdd: "افزودن سریع", viewAll: "مشاهده همه",
    demoTitle: "حالت نمایشی",
    demoBody: "آمار این محیط دادهٔ نمونه است و از پلتفرم‌ها همگام‌سازی نشده است.",
    loading: "در حال بارگذاری", retry: "تلاش دوباره", errorTitle: "خطایی رخ داد",
    signIn: "ورود", signOut: "خروج",
  },
} as const;

export type TranslationKey = keyof (typeof dictionary)["en"];
export const direction = (locale: Locale) => (locale === "fa" ? "rtl" : "ltr");
