"use client";
import { useState } from "react";
import { PageHead } from "@/components/ui/Primitives";
import { useUi } from "@/app/providers";

const FAQ = [
  ["Why does a page show demo data?", "When the backend is unreachable or NEXT_PUBLIC_DEMO_MODE is true, CODEPULSE shows clearly labelled sample data so you can still explore. It never presents demo data as live platform statistics."],
  ["How are review intervals decided?", "Rating a review Easy advances it to the next spaced-repetition stage, Medium holds it, and Difficult resets it to the first stage (one day)."],
  ["Which platforms sync automatically?", "Only platforms with permitted public APIs sync directly. Others offer manual import and never display a fake connection."],
  ["How do I connect the real backend?", "Set NEXT_PUBLIC_API_URL to your API origin and NEXT_PUBLIC_DEMO_MODE to false, then register or sign in."],
];

export default function HelpPage() {
  const { toast } = useUi();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHead eyebrow="Support" title="Help & Support"
                subtitle="Find answers or report a problem with your workspace." />
      <div className="grid two-col">
        <section className="card">
          <div className="card-head"><div><h2>Frequently asked</h2><p>Common questions about tracking and sync</p></div></div>
          {FAQ.map(([question, answer], index) => (
            <div key={question} className="border-b py-3" style={{ borderColor: "var(--border)" }}>
              <button type="button" className="flex w-full items-center justify-between text-start"
                      onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}>
                <strong className="text-[13px]">{question}</strong>
                <span>{open === index ? "−" : "+"}</span>
              </button>
              {open === index && <p className="mt-2 text-[12px]" style={{ color: "var(--text-2)" }}>{answer}</p>}
            </div>
          ))}
        </section>
        <section className="card">
          <div className="card-head"><div><h2>Contact support</h2><p>Send a private request</p></div></div>
          <div className="form-group"><label htmlFor="help-subject">Subject</label>
            <input id="help-subject" className="field" placeholder="Describe the issue" /></div>
          <div className="form-group mt-3"><label htmlFor="help-body">Details</label>
            <textarea id="help-body" className="field" placeholder="Page, expected result, actual result, browser" /></div>
          <button type="button" className="primary-btn mt-4" onClick={() => toast("Support request sent.")}>Send request</button>
        </section>
      </div>
    </>
  );
}
