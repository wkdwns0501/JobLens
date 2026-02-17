import { useMemo, useState, type ReactNode } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import type { JobReportResponse } from "../types/jobReport";
import { getLastReport } from "../storage/historyStore";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

type LocationState = { report?: JobReportResponse };

function buildReportMarkdown(report: JobReportResponse): string {
  const lines: string[] = [];

  lines.push("# JobLens Report");
  lines.push("");
  lines.push(`- reportId: ${report.reportId}`);
  lines.push(`- createdAt: ${report.createdAt}`);
  lines.push("");

  lines.push("## Executive Headline");
  lines.push(report.headline);
  lines.push("");

  lines.push("## Summary");
  for (const b of report.summaryBullets) lines.push(`- ${b}`);
  lines.push("");

  lines.push("## Skills");
  lines.push("### Must");
  for (const s of report.skills.must) lines.push(`- ${s}`);
  lines.push("");
  lines.push("### Plus");
  for (const s of report.skills.plus) lines.push(`- ${s}`);
  lines.push("");

  lines.push("## Resume Strategy");
  lines.push("### Emphasis");
  for (const e of report.resumeStrategy.emphasis) lines.push(`- ${e}`);
  lines.push("");
  lines.push("### One-liners");
  for (const o of report.resumeStrategy.oneLiners) lines.push(`- ${o}`);
  lines.push("");

  lines.push("## Interview Questions");
  for (const q of report.interviewQuestions) lines.push(`- **[${q.type}]** ${q.q}`);
  lines.push("");

  if (report.confidenceNote) {
    lines.push("---");
    lines.push(report.confidenceNote);
    lines.push("");
  }

  return lines.join("\n");
}

function Section({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <Card className="overflow-hidden">
      <div className="border-b border-border-dark p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          {right ? <div className="text-xs text-slate-400">{right}</div> : null}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </Card>
  );
}

export default function ReportPage() {
  const location = useLocation();
  const reportFromState = (location.state as LocationState | null)?.report;
  const report = reportFromState ?? getLastReport();

  const markdown = useMemo(() => (report ? buildReportMarkdown(report) : ""), [report]);
  const [copyState, setCopyState] = useState<"idle" | "success" | "fail">("idle");

  if (!report) return <Navigate to="/" replace />;

  async function handleCopyMarkdown() {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopyState("success");
      window.setTimeout(() => setCopyState("idle"), 1500);
    } catch {
      setCopyState("fail");
      window.setTimeout(() => setCopyState("idle"), 1500);
    }
  }

  return (
    <div className="ux-fade-in space-y-8">
      <Card className="elevate-hover p-6 md:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto] lg:items-start">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge tone="success">Completed</Badge>
              <Badge tone="neutral">{report.createdAt}</Badge>
            </div>

            <h1 className="text-3xl font-black leading-tight tracking-tight text-white md:text-5xl">
              {report.headline || "Untitled Report"}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge tone="neutral">reportId: {report.reportId}</Badge>
              {reportFromState ? <Badge tone="primary">From state</Badge> : <Badge tone="neutral">From history</Badge>}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-2 lg:justify-end">
            <Button type="button" variant="secondary" onClick={() => window.print()}>
              Print
            </Button>
            <Button type="button" onClick={handleCopyMarkdown}>
              Copy Markdown
            </Button>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-slate-200 transition-all duration-150 hover:-translate-y-px hover:border-slate-500 hover:text-white active:translate-y-0 active:scale-[0.98]"
            >
              New Analysis
            </Link>
          </div>
        </div>

        {copyState !== "idle" ? (
          <div
            className={[
              "mt-4 rounded-lg border px-3 py-2 text-sm",
              copyState === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                : "border-rose-500/30 bg-rose-500/10 text-rose-400",
            ].join(" ")}
          >
            {copyState === "success" ? "Markdown copied to clipboard." : "Copy failed. Check clipboard permissions."}
          </div>
        ) : null}
      </Card>

      <Section title="Executive Headline">
        <p className="text-base leading-relaxed text-slate-200">{report.headline}</p>
      </Section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 ux-stagger">
        <Section title="Role Summary" right={`${report.summaryBullets.length} items`}>
          <ul className="space-y-2 text-sm text-slate-200">
            {report.summaryBullets.map((b, i) => (
              <li key={i} className="flex gap-2">
                <span>•</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Resume Strategy" right={`${report.resumeStrategy.emphasis.length + report.resumeStrategy.oneLiners.length} tips`}>
          <div className="space-y-4 text-sm text-slate-200">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Emphasis</div>
              <ul className="space-y-2">
                {report.resumeStrategy.emphasis.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">One-liners</div>
              <ul className="space-y-2">
                {report.resumeStrategy.oneLiners.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </div>

      <Section title="Skills Analysis" right={`${report.skills.must.length + report.skills.plus.length} keywords`}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Must Have</div>
            <div className="flex flex-wrap gap-2">
              {report.skills.must.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center rounded-full border border-primary-400/40 bg-primary-500/15 px-3 py-1 text-xs font-semibold text-white"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Nice to Have</div>
            <div className="flex flex-wrap gap-2">
              {report.skills.plus.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center rounded-full border border-border-dark bg-surface-dark-hover px-3 py-1 text-xs font-semibold text-slate-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Generated Interview Questions" right={`${report.interviewQuestions.length} questions`}>
        <div className="space-y-3">
          {report.interviewQuestions.map((q, i) => (
            <div key={i} className="rounded-lg border border-border-dark bg-[var(--bg)] p-3">
              <div className="text-sm font-semibold text-slate-200">
                [{q.type}] {q.q}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {report.confidenceNote ? (
        <Card className="border-amber-500/40 bg-amber-500/10 p-5">
          <div className="text-sm font-semibold text-white">Confidence Note</div>
          <p className="mt-1 text-sm text-slate-200">{report.confidenceNote}</p>
        </Card>
      ) : null}

      <Card className="p-5">
        <details>
          <summary className="cursor-pointer text-sm font-semibold text-slate-300">Markdown Preview</summary>
          <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-border-dark bg-[var(--bg)] p-4 text-xs text-slate-200">
            {markdown}
          </pre>
        </details>
      </Card>
    </div>
  );
}
