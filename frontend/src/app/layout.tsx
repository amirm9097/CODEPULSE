import type { Metadata } from "next";
import { Inter, Vazirmatn } from "next/font/google";
import { Providers } from "./providers";
import ToastHost from "@/components/ui/ToastHost";
import "./globals.css";

const latin = Inter({ subsets: ["latin"], variable: "--font-latin", display: "swap" });
const persian = Vazirmatn({ subsets: ["arabic"], variable: "--font-fa", display: "swap" });

export const metadata: Metadata = {
  title: "CODEPULSE — Understand Your Progress. Master Every Problem.",
  description:
    "Track problems, contests, goals and reviews. Analyse your competitive programming performance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="dark" suppressHydrationWarning>
      <body className={`${latin.variable} ${persian.variable}`}>
        <Providers>
          {children}
          <ToastHost />
        </Providers>
      </body>
    </html>
  );
}
