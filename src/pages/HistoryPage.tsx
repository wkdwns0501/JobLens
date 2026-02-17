import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { JobReportResponse } from "../types/jobReport";
import { clearHistory, getHistory, removeFromHistory } from "../storage/historyStore";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

type SortKey = "newest" | "oldest";
const PAGE_SIZE = 10;

function toTime(createdAt: string): number {
  const t = new Date(createdAt).getTime();
  return Number.isFinite(t) ? t : NaN;
}

function fmtDate(createdAt: string) {
  const d = new Date(createdAt);
  if (!Number.isFinite(d.getTime())) return createdAt;
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}

export default function HistoryPage() {
  const navigate = useNavigate();

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [items, setItems] = useState<JobReportResponse[]>(() => getHistory());
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");
  const [page, setPage] = useState(1);

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  }

  const filtered = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    let list = items;

    if (keyword) {
      list = list.filter((r) => {
        const hay1 = (r.headline || "").toLowerCase();
        const hay2 = (r.summaryBullets || []).join(" ").toLowerCase();
        return hay1.includes(keyword) || hay2.includes(keyword);
      });
    }

    return [...list].sort((a, b) => {
      const ta = toTime(a.createdAt);
      const tb = toTime(b.createdAt);
      if (!Number.isFinite(ta) || !Number.isFinite(tb)) {
        const ra = String(a.reportId);
        const rb = String(b.reportId);
        return sort === "newest" ? rb.localeCompare(ra) : ra.localeCompare(rb);
      }
      return sort === "newest" ? tb - ta : ta - tb;
    });
  }, [items, q, sort]);

  const total = filtered.length;
  const totalPages = total === 0 ? 0 : Math.ceil(total / PAGE_SIZE);
  const safePage = totalPages === 0 ? 0 : Math.min(Math.max(page, 1), totalPages);

  const paged = useMemo(() => {
    if (totalPages === 0) return [];
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage, totalPages]);

  function openReport(report: JobReportResponse) {
    navigate("/report", { state: { report } });
  }

  function removeOne(reportId: string) {
    removeFromHistory(reportId);
    const next = getHistory();
    const nextTotal = next.length;
    const nextTotalPages = nextTotal === 0 ? 0 : Math.ceil(nextTotal / PAGE_SIZE);

    if (nextTotalPages > 0 && page > nextTotalPages) setPage(nextTotalPages);
    if (nextTotalPages === 0) setPage(1);

    setItems(next);
    setSelectedIds((prev) => prev.filter((x) => x !== String(reportId)));
  }

  function clearAll() {
    clearHistory();
    setItems([]);
    setPage(1);
    setSelectedIds([]);
  }

  function prevPage() {
    if (safePage <= 1) return;
    setPage((p) => Math.max(1, p - 1));
  }

  function nextPage() {
    if (totalPages === 0) return;
    setPage((p) => Math.min(totalPages, p + 1));
  }

  const compareDisabled = selectedIds.length !== 2;

  return (
    <div className="ux-fade-in space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-white">Report History</h1>
        <p className="mt-2 text-sm text-slate-400">View, manage, and compare your generated analysis reports.</p>
      </header>

      <Card className="elevate-hover p-4 md:p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex w-full flex-col gap-3 md:flex-row xl:w-auto">
            <div className="w-full md:w-72">
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                placeholder="Search reports..."
                className="w-full rounded-lg border border-border-dark bg-[var(--bg)] px-4 py-2.5 text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30"
              />
            </div>

            <div>
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  setPage(1);
                }}
                className="w-full appearance-none rounded-lg border border-border-dark bg-[var(--bg)] px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 md:w-auto"
              >
                <option value="newest">Sort: Newest</option>
                <option value="oldest">Sort: Oldest</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="secondary" onClick={clearAll} disabled={items.length === 0}>
              Clear All
            </Button>

            <Button
              type="button"
              onClick={() => navigate(`/compare?left=${selectedIds[0]}&right=${selectedIds[1]}`)}
              disabled={compareDisabled}
            >
              Compare ({selectedIds.length})
            </Button>

            <div className="ml-0 flex items-center gap-1 rounded-lg border border-border-dark bg-[var(--bg)] p-1 md:ml-2">
              <Button type="button" variant="chip" onClick={prevPage} disabled={totalPages === 0 || safePage <= 1}>
                Prev
              </Button>
              <span className="px-2 text-xs font-semibold text-slate-300">
                {totalPages === 0 ? "0 / 0" : `${safePage} / ${totalPages}`}
              </span>
              <Button type="button" variant="chip" onClick={nextPage} disabled={totalPages === 0 || safePage >= totalPages}>
                Next
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {items.length === 0 ? (
        <Card className="p-6 text-sm text-slate-400">No reports yet. Run an analysis first.</Card>
      ) : filtered.length === 0 ? (
        <Card className="p-6 text-sm text-slate-400">No reports match your search.</Card>
      ) : (
        <div className="space-y-4 ux-stagger">
          {paged.map((r) => {
            const idStr = String(r.reportId);
            const checked = selectedIds.includes(idStr);
            const selectedStyle = checked ? "border-primary-500/40 bg-primary-500/5" : "border-border-dark bg-[var(--surface)]";

            return (
              <Card key={idStr} className={["p-5 transition-all elevate-hover hover:border-primary-500/40", selectedStyle].join(" ")}>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSelect(idStr)}
                        className="mt-1 h-4 w-4 cursor-pointer rounded border-slate-600 bg-[var(--bg)] text-primary-500 focus:ring-primary-500"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-lg font-semibold text-white">{r.headline || "Untitled Report"}</h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                          <span>{fmtDate(r.createdAt)}</span>
                          <span>•</span>
                          <span>ID: {idStr}</span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg border border-border-dark bg-[var(--bg)] p-3 text-sm text-slate-300">
                      {(r.summaryBullets || []).length > 0 ? (
                        <ul className="space-y-1">
                          {r.summaryBullets.slice(0, 2).map((b, i) => (
                            <li key={i} className="truncate">
                              • {b}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span>No summary available.</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button type="button" variant="secondary" onClick={() => openReport(r)}>
                      Open Report
                    </Button>
                    <Button type="button" variant="chip" onClick={() => removeOne(r.reportId)}>
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
