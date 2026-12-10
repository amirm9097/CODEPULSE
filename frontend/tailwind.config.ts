import type { Config } from "tailwindcss";

// Tailwind is used for layout utilities only. All colour, radius and
// typography values come from the CSS custom properties in globals.css so the
// prototype design system stays the single source of truth.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        line: "var(--border)",
        text: "var(--text)",
        muted: "var(--text-2)",
        accent: "var(--accent)",
        accent2: "var(--accent-2)",
      },
      fontFamily: {
        sans: ["var(--font-latin)", "sans-serif"],
        fa: ["var(--font-fa)", "sans-serif"],
      },
      borderRadius: { card: "12px" },
    },
  },
  plugins: [],
};
export default config;
