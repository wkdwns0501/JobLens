import type { JobReportResponse } from "../types/jobReport";

const KEY_LAST = "joblens:lastReport";
const KEY_HISTORY = "joblens:history";
const MAX_HISTORY = 100;

function safeParseArray(raw: string | null): JobReportResponse[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as JobReportResponse[]) : [];
  } catch {
    return [];
  }
}

export function getLastReport(): JobReportResponse | null {
  const raw = localStorage.getItem(KEY_LAST);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as JobReportResponse;
  } catch {
    return null;
  }
}

export function setLastReport(report: JobReportResponse): void {
  localStorage.setItem(KEY_LAST, JSON.stringify(report));
}

export function getHistory(): JobReportResponse[] {
  return safeParseArray(localStorage.getItem(KEY_HISTORY));
}

export function saveToHistory(report: JobReportResponse): void {
  setLastReport(report);

  const list = getHistory();
  const next = [report, ...list.filter((r) => r.reportId !== report.reportId)]
    .slice(0, MAX_HISTORY);

  localStorage.setItem(KEY_HISTORY, JSON.stringify(next));
}

export function removeFromHistory(reportId: string): void {
  const list = getHistory();
  const next = list.filter((r) => r.reportId !== reportId);
  localStorage.setItem(KEY_HISTORY, JSON.stringify(next));
}

export function clearHistory(): void {
  localStorage.removeItem(KEY_HISTORY);
}
