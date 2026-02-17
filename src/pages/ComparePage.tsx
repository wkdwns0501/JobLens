import { useMemo, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import type { JobReportResponse } from "../types/jobReport";
import { getHistory } from "../storage/historyStore";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

function toTime(createdAt: string): number {
  const t = new Date(createdAt).getTime();
  return Number.isFinite(t) ? t : NaN;
}

function sortNewestFirst(list: JobReportResponse[]) {
  return [...list].sort((a, b) => {
    const ta = toTime(a.createdAt);
    const tb = toTime(b.createdAt);
    if (!Number.isFinite(ta) || !Number.isFinite(tb)) {
      const ra = String(a.reportId);
      const rb = String(b.reportId);
      return rb.localeCompare(ra);
    }
    return tb - ta;
  });
}

function pickLabel(r: JobReportResponse) {
  const headline = (r.headline || "").trim();
  const short = headline.length > 60 ? `${headline.slice(0, 60)}...` : headline;
  return `${short} (${r.createdAt})`;
}

function norm(s: unknown) {
  return String(s ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function makeSet(arr: string[]) {
  return new Set(arr.map((x) => norm(x)));
}

function DiffChip({ different, children }: { different: boolean; children: ReactNode }) {
  if (!different) return <>{children}</>;
  return <span className="rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5">{children}</span>;
}

function Section({
  title,
  rightMeta,
  highlight,
  children,
}: {
  title: string;
  rightMeta?: ReactNode;
  highlight?: boolean;
  children: ReactNode;
}) {
  return (
    <Card className={highlight ? "border-amber-500/40 bg-amber-500/10 p-4" : "p-4"}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h4>
        {rightMeta ? <div className="text-xs text-slate-500 dark:text-slate-400">{rightMeta}</div> : null}
      </div>
      {children}
    </Card>
  );
}

export default function ComparePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const items = useMemo(() => sortNewestFirst(getHistory()), []);

  const leftId = searchParams.get("left") ?? "";
  const rightId = searchParams.get("right") ?? "";

  const left = useMemo(() => items.find((x) => String(x.reportId) === leftId), [items, leftId]);
  const right = useMemo(() => items.find((x) => String(x.reportId) === rightId), [items, rightId]);

  function updateParam(key: "left" | "right", value: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (!value) next.delete(key);
      else next.set(key, value);
      return next;
    });
  }

  function handleSwap() {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      const l = next.get("left") ?? "";
      const r = next.get("right") ?? "";
      if (r) next.set("left", r);
      else next.delete("left");
      if (l) next.set("right", l);
      else next.delete("right");
      return next;
    });
  }

  function openReport(report: JobReportResponse) {
    navigate("/report", { state: { report } });
  }

  const ready = Boolean(left && right);
  const hasHistory = items.length > 0;

  const leftSummarySet = useMemo(() => makeSet(left?.summaryBullets ?? []), [left?.summaryBullets]);
  const rightSummarySet = useMemo(() => makeSet(right?.summaryBullets ?? []), [right?.summaryBullets]);

  const leftMustSet = useMemo(() => makeSet(left?.skills?.must ?? []), [left?.skills?.must]);
  const rightMustSet = useMemo(() => makeSet(right?.skills?.must ?? []), [right?.skills?.must]);

  const leftPlusSet = useMemo(() => makeSet(left?.skills?.plus ?? []), [left?.skills?.plus]);
  const rightPlusSet = useMemo(() => makeSet(right?.skills?.plus ?? []), [right?.skills?.plus]);

  const leftEmphasisSet = useMemo(() => makeSet(left?.resumeStrategy?.emphasis ?? []), [left?.resumeStrategy?.emphasis]);
  const rightEmphasisSet = useMemo(() => makeSet(right?.resumeStrategy?.emphasis ?? []), [right?.resumeStrategy?.emphasis]);

  const leftOneLinersSet = useMemo(() => makeSet(left?.resumeStrategy?.oneLiners ?? []), [left?.resumeStrategy?.oneLiners]);
  const rightOneLinersSet = useMemo(() => makeSet(right?.resumeStrategy?.oneLiners ?? []), [right?.resumeStrategy?.oneLiners]);

  const leftIQSet = useMemo(
    () => makeSet((left?.interviewQuestions ?? []).map((x) => `${x.type}|${x.q}`)),
    [left?.interviewQuestions]
  );
  const rightIQSet = useMemo(
    () => makeSet((right?.interviewQuestions ?? []).map((x) => `${x.type}|${x.q}`)),
    [right?.interviewQuestions]
  );

  return (
    <div className="ux-fade-in space-y-8">
      <Card className="elevate-hover p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Compare Reports</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Analyze differences between two reports.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/history"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-surface-dark-hover"
            >
              History
            </Link>
            <Link
              to="/"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-surface-dark-hover"
            >
              Analyze
            </Link>
          </div>
        </div>
      </Card>

      <Card className="elevate-hover p-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Report A</div>
            <select
              value={leftId}
              onChange={(e) => updateParam("left", e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:border-border-dark dark:bg-background-dark dark:text-slate-100"
            >
              <option value="">Select a report</option>
              {items.map((r) => (
                <option key={r.reportId} value={String(r.reportId)}>
                  {pickLabel(r)}
                </option>
              ))}
            </select>
            {left ? (
              <div className="mt-2">
                <Badge tone="neutral">reportId: {left.reportId}</Badge>
              </div>
            ) : null}
          </div>

          <div className="flex justify-start lg:justify-center">
            <Button type="button" variant="secondary" onClick={handleSwap} disabled={!leftId && !rightId}>
              Swap
            </Button>
          </div>

          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Report B</div>
            <select
              value={rightId}
              onChange={(e) => updateParam("right", e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:border-border-dark dark:bg-background-dark dark:text-slate-100"
            >
              <option value="">Select a report</option>
              {items.map((r) => (
                <option key={r.reportId} value={String(r.reportId)}>
                  {pickLabel(r)}
                </option>
              ))}
            </select>
            {right ? (
              <div className="mt-2">
                <Badge tone="neutral">reportId: {right.reportId}</Badge>
              </div>
            ) : null}
          </div>
        </div>

        {!hasHistory ? (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-border-dark dark:bg-background-dark dark:text-slate-300">
            No history available. Run analyses first.
          </div>
        ) : hasHistory && !ready ? (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-border-dark dark:bg-background-dark dark:text-slate-300">
            Select both reports to view the comparison.
          </div>
        ) : null}
      </Card>

      {ready && left && right ? (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2 ux-stagger">
          <div className="space-y-4">
            <Card className="p-5 elevate-hover">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Report A</h3>
                <Button type="button" variant="secondary" onClick={() => openReport(left)}>
                  Open
                </Button>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{left.createdAt}</div>
              <div className="mt-2 text-base font-semibold text-slate-900 dark:text-white">{left.headline}</div>
            </Card>

            <Section
              title="Summary"
              highlight={
                leftSummarySet.size !== rightSummarySet.size ||
                [...leftSummarySet].some((x) => !rightSummarySet.has(x))
              }
            >
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {left.summaryBullets.map((b, i) => {
                  const different = !rightSummarySet.has(norm(b));
                  return (
                    <li key={i}>
                      <DiffChip different={different}>• {b}</DiffChip>
                    </li>
                  );
                })}
              </ul>
            </Section>

            <Section
              title="Skills"
              highlight={
                [...leftMustSet].some((x) => !rightMustSet.has(x)) ||
                [...rightMustSet].some((x) => !leftMustSet.has(x)) ||
                [...leftPlusSet].some((x) => !rightPlusSet.has(x)) ||
                [...rightPlusSet].some((x) => !leftPlusSet.has(x))
              }
            >
              <div className="space-y-3 text-sm">
                <div>
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Must</div>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-200">
                    {left.skills.must.map((s) => (
                      <li key={s}>
                        <DiffChip different={!rightMustSet.has(norm(s))}>• {s}</DiffChip>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Plus</div>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-200">
                    {left.skills.plus.map((s) => (
                      <li key={s}>
                        <DiffChip different={!rightPlusSet.has(norm(s))}>• {s}</DiffChip>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>

            <Section
              title="Resume Strategy"
              highlight={
                [...leftEmphasisSet].some((x) => !rightEmphasisSet.has(x)) ||
                [...rightEmphasisSet].some((x) => !leftEmphasisSet.has(x)) ||
                [...leftOneLinersSet].some((x) => !rightOneLinersSet.has(x)) ||
                [...rightOneLinersSet].some((x) => !leftOneLinersSet.has(x))
              }
            >
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {left.resumeStrategy.emphasis.map((e, i) => (
                  <div key={i}>
                    <DiffChip different={!rightEmphasisSet.has(norm(e))}>• {e}</DiffChip>
                  </div>
                ))}
                {left.resumeStrategy.oneLiners.map((o, i) => (
                  <div key={`o-${i}`}>
                    <DiffChip different={!rightOneLinersSet.has(norm(o))}>• {o}</DiffChip>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              title="Interview Questions"
              highlight={
                [...leftIQSet].some((x) => !rightIQSet.has(x)) ||
                [...rightIQSet].some((x) => !leftIQSet.has(x))
              }
            >
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {left.interviewQuestions.map((q, i) => {
                  const key = `${q.type}|${q.q}`;
                  return (
                    <li key={i}>
                      <DiffChip different={!rightIQSet.has(norm(key))}>
                        • [{q.type}] {q.q}
                      </DiffChip>
                    </li>
                  );
                })}
              </ul>
            </Section>
          </div>

          <div className="space-y-4">
            <Card className="p-5 elevate-hover">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Report B</h3>
                <Button type="button" variant="secondary" onClick={() => openReport(right)}>
                  Open
                </Button>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{right.createdAt}</div>
              <div className="mt-2 text-base font-semibold text-slate-900 dark:text-white">{right.headline}</div>
            </Card>

            <Section
              title="Summary"
              highlight={
                rightSummarySet.size !== leftSummarySet.size ||
                [...rightSummarySet].some((x) => !leftSummarySet.has(x))
              }
            >
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {right.summaryBullets.map((b, i) => {
                  const different = !leftSummarySet.has(norm(b));
                  return (
                    <li key={i}>
                      <DiffChip different={different}>• {b}</DiffChip>
                    </li>
                  );
                })}
              </ul>
            </Section>

            <Section
              title="Skills"
              highlight={
                [...rightMustSet].some((x) => !leftMustSet.has(x)) ||
                [...leftMustSet].some((x) => !rightMustSet.has(x)) ||
                [...rightPlusSet].some((x) => !leftPlusSet.has(x)) ||
                [...leftPlusSet].some((x) => !rightPlusSet.has(x))
              }
            >
              <div className="space-y-3 text-sm">
                <div>
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Must</div>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-200">
                    {right.skills.must.map((s) => (
                      <li key={s}>
                        <DiffChip different={!leftMustSet.has(norm(s))}>• {s}</DiffChip>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Plus</div>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-200">
                    {right.skills.plus.map((s) => (
                      <li key={s}>
                        <DiffChip different={!leftPlusSet.has(norm(s))}>• {s}</DiffChip>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>

            <Section
              title="Resume Strategy"
              highlight={
                [...rightEmphasisSet].some((x) => !leftEmphasisSet.has(x)) ||
                [...leftEmphasisSet].some((x) => !rightEmphasisSet.has(x)) ||
                [...rightOneLinersSet].some((x) => !leftOneLinersSet.has(x)) ||
                [...leftOneLinersSet].some((x) => !rightOneLinersSet.has(x))
              }
            >
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {right.resumeStrategy.emphasis.map((e, i) => (
                  <div key={i}>
                    <DiffChip different={!leftEmphasisSet.has(norm(e))}>• {e}</DiffChip>
                  </div>
                ))}
                {right.resumeStrategy.oneLiners.map((o, i) => (
                  <div key={`o-${i}`}>
                    <DiffChip different={!leftOneLinersSet.has(norm(o))}>• {o}</DiffChip>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              title="Interview Questions"
              highlight={
                [...rightIQSet].some((x) => !leftIQSet.has(x)) ||
                [...leftIQSet].some((x) => !rightIQSet.has(x))
              }
            >
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {right.interviewQuestions.map((q, i) => {
                  const key = `${q.type}|${q.q}`;
                  return (
                    <li key={i}>
                      <DiffChip different={!leftIQSet.has(norm(key))}>
                        • [{q.type}] {q.q}
                      </DiffChip>
                    </li>
                  );
                })}
              </ul>
            </Section>
          </div>
        </div>
      ) : null}
    </div>
  );
}
