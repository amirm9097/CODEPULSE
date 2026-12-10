"use client";
import { BookOpen, Code2, BarChart3, Repeat2, Plug, User } from "lucide-react";
import { PageHead } from "@/components/ui/Primitives";

const SECTIONS = [
  [BookOpen, "Getting started", "Connect a supported profile, import history, and understand demo mode."],
  [Code2, "Problem tracking", "Statuses, attempts, notes, bookmarks and review workflows."],
  [BarChart3, "Analytics definitions", "How success rates, solve time, topic mastery and trends are calculated."],
  [Repeat2, "Spaced repetition", "How Easy, Medium and Difficult feedback changes review intervals."],
  [Plug, "Integrations", "Supported connectors, manual imports, sync states and error handling."],
  [User, "Privacy and exports", "Profile visibility, retention, disconnecting sources and exports."],
] as const;

export default function DocumentationPage() {
  return (
    <>
      <PageHead eyebrow="Product guide" title="Documentation"
                subtitle="Learn how CODEPULSE calculates and presents your progress." />
      <div className="grid three-col">
        {SECTIONS.map(([Icon, title, body]) => (
          <article key={title} className="card">
            <span className="metric-icon"><Icon size={18} /></span>
            <h2 className="mt-4">{title}</h2>
            <p className="subtitle">{body}</p>
            <button type="button" className="card-action mt-[18px]">Read more →</button>
          </article>
        ))}
      </div>
    </>
  );
}
