import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeJob, getJobPresetById, getJobPresets } from "../api/joblensApi";
import type { JobPresetSummary } from "../api/joblensApi";
import { getHistory, saveToHistory } from "../storage/historyStore";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Code2, Brush, BarChart3, Megaphone, Sparkles, ClipboardPaste, Trash2 } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";
type ErrorType = "validation" | "request" | null;

function timeAgo(createdAt: string) {
  const t = new Date(createdAt).getTime();
  if (!Number.isFinite(t)) return createdAt;
  const diff = Date.now() - t;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function pseudoMatchScore(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return 55 + (h % 41);
}

function PresetIcon({ tag }: { tag: string }) {
  const t = tag.toLowerCase();
  if (t.includes("engineer") || t.includes("backend") || t.includes("software")) return <Code2 size={16} />;
  if (t.includes("designer") || t.includes("ux")) return <Brush size={16} />;
  if (t.includes("data") || t.includes("analyst")) return <BarChart3 size={16} />;
  if (t.includes("marketing") || t.includes("growth")) return <Megaphone size={16} />;
  return <Sparkles size={16} />;
}

export default function AnalyzePage() {
  const navigate = useNavigate();
  const MIN_LEN = 50;
  const MAX_LEN = 5000;

  const [jobText, setJobText] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<ErrorType>(null);

  const [presets, setPresets] = useState<JobPresetSummary[]>([]);
  const [presetLoading, setPresetLoading] = useState(false);
  const [presetError, setPresetError] = useState<string | null>(null);

  const textLen = useMemo(() => jobText.length, [jobText]);
  const recent = useMemo(() => {
    const list = getHistory();
    const sorted = [...list].sort((a, b) => {
      const ta = new Date(a.createdAt).getTime();
      const tb = new Date(b.createdAt).getTime();
      if (!Number.isFinite(ta) || !Number.isFinite(tb)) return String(b.reportId).localeCompare(String(a.reportId));
      return tb - ta;
    });
    return sorted.slice(0, 3);
  }, []);

  useEffect(() => {
    let alive = true;
    setPresetLoading(true);
    setPresetError(null);

    getJobPresets()
      .then((items) => {
        if (!alive) return;
        setPresets(items);
      })
      .catch((e: unknown) => {
        if (!alive) return;
        setPresetError(e instanceof Error ? e.message : "Failed to load presets.");
      })
      .finally(() => {
        if (!alive) return;
        setPresetLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  async function applyPreset(id: string) {
    try {
      setPresetError(null);
      setPresetLoading(true);
      const preset = await getJobPresetById(id);
      setJobText(preset.jobText);
      setStatus("idle");
      setErrorMsg(null);
      setErrorType(null);
    } catch (e: unknown) {
      setPresetError(e instanceof Error ? e.message : "Failed to apply preset.");
    } finally {
      setPresetLoading(false);
    }
  }

  function clearText() {
    setJobText("");
    setStatus("idle");
    setErrorMsg(null);
    setErrorType(null);
  }

  async function pasteFromClipboard() {
    try {
      const txt = await navigator.clipboard.readText();
      if (!txt) return;
      setJobText((prev) => {
        const next = prev ? `${prev}\n${txt}` : txt;
        return next.length > MAX_LEN ? next.slice(0, MAX_LEN) : next;
      });
    } catch {
      // Ignore clipboard permission failure.
    }
  }

  async function handleAnalyze() {
    if (isLoading) return;
    const text = jobText.trim();

    if (text.length < MIN_LEN) {
      setStatus("error");
      setErrorType("validation");
      setErrorMsg(`Please enter at least ${MIN_LEN} characters. (Current: ${text.length})`);
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setErrorType(null);
    setStatus("loading");

    try {
      const data = await analyzeJob({ jobText: text, role: "BACKEND", level: "junior" });
      saveToHistory(data);
      setStatus("success");
      navigate("/report", { state: { report: data } });
    } catch (e: unknown) {
      setErrorType("request");
      setErrorMsg(e instanceof Error ? e.message : "Unknown error occurred.");
      setStatus("error");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="ux-fade-in space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Analyze Job Posting</h1>
          <p className="mt-2 text-sm text-slate-400">Paste a job description below to generate AI insights.</p>
        </div>
        <Badge tone="success" className="w-fit">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          System Operational
        </Badge>
      </div>

      <Card className="elevate-hover p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Quick Presets</div>
          <Button type="button" variant="secondary" onClick={() => navigate("/history")} className="px-3 py-1.5 text-xs">
            View All Templates
          </Button>
        </div>

        {presetError ? (
          <div className="mt-4 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-400">
            {presetError}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-3">
          {presets.map((p) => (
            <Button
              key={p.id}
              type="button"
              variant="chip"
              onClick={() => applyPreset(p.id)}
              disabled={presetLoading}
              className="px-4 py-2"
              title={`${p.company} · ${p.seniority}`}
            >
              <PresetIcon tag={p.tag} />
              {p.tag} · {p.title}
            </Button>
          ))}

          {!presetLoading && presets.length === 0 ? <span className="text-sm text-slate-400">No presets available.</span> : null}
          {presetLoading ? <span className="text-sm text-slate-400">Loading presets...</span> : null}
        </div>
      </Card>

      <Card className="elevate-hover p-1 shadow-card">
        <div className="space-y-6 p-6 md:p-8">
          {status === "error" ? (
            <div className="rounded-[12px] border border-rose-500/20 bg-rose-500/10 p-4">
              <div className="text-sm font-bold text-rose-400">{errorType === "validation" ? "Validation error" : "Request failed"}</div>
              <div className="mt-1 text-sm text-rose-300">{errorMsg || "Please try again later."}</div>
            </div>
          ) : null}

          <div className="group relative">
            <div className="absolute -top-6 right-0 text-xs font-mono text-slate-500">
              {Math.min(textLen, MAX_LEN)}/{MAX_LEN} chars
            </div>

            <textarea
              value={jobText}
              onChange={(e) => setJobText(e.target.value.slice(0, MAX_LEN))}
              rows={12}
              placeholder="Paste the job description here... (Responsibilities, Qualifications, Benefits)"
              className="block w-full resize-none rounded-lg bg-[var(--bg)] px-5 py-4 text-sm leading-6 text-slate-100 ring-1 ring-inset ring-border-dark placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-primary-500"
            />

            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2 py-1 opacity-60 transition-opacity group-hover:opacity-100">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearText}
                  className="rounded p-1 text-slate-400 hover:bg-surface-dark-hover"
                  title="Clear"
                >
                  <Trash2 size={16} />
                </button>
                <button
                  type="button"
                  onClick={pasteFromClipboard}
                  className="rounded p-1 text-slate-400 hover:bg-surface-dark-hover"
                  title="Paste from clipboard"
                >
                  <ClipboardPaste size={16} />
                </button>
              </div>

              <div className="text-xs text-slate-500">Minimum {MIN_LEN} chars</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-border-dark pt-4">
            <span className="text-sm text-slate-400">Estimated time: ~10s</span>
            <Button onClick={handleAnalyze} disabled={isLoading} className="px-8 py-3 font-bold">
              <Sparkles size={18} />
              {isLoading ? "Analyzing..." : "Analyze Job"}
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 ux-stagger">
        <div className="md:col-span-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Recent Analyses</div>
        </div>

        {recent.length === 0 ? (
          <Card className="p-5 md:col-span-3">
            <div className="text-sm text-slate-400">No recent analyses yet.</div>
          </Card>
        ) : null}

        {recent.map((r) => {
          const score = pseudoMatchScore(String(r.reportId) + (r.headline ?? ""));
          const barWidth = Math.max(8, Math.min(100, score));
          const tone: "success" | "warning" | "primary" = score >= 85 ? "success" : score >= 70 ? "primary" : "warning";

          return (
            <Card
              key={String(r.reportId)}
              role="button"
              tabIndex={0}
              className="cursor-pointer p-5 elevate-hover hover:border-primary-500/50"
              onClick={() => navigate("/report", { state: { report: r } })}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") navigate("/report", { state: { report: r } });
              }}
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500/10 text-primary-400">
                  <Sparkles size={18} />
                </div>
                <span
                  className={[
                    "inline-flex items-center rounded px-2 py-1 text-xs font-bold",
                    tone === "success"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : tone === "warning"
                        ? "bg-amber-500/10 text-amber-400"
                        : "bg-primary-500/10 text-primary-300",
                  ].join(" ")}
                >
                  {score}% Match
                </span>
              </div>

              <div className="mb-1 line-clamp-1 text-base font-bold text-white">{r.headline || "Untitled Report"}</div>
              <div className="mb-4 text-xs text-slate-400">{timeAgo(r.createdAt)}</div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                <div
                  className={[
                    "h-1.5 rounded-full shadow-[0_0_0_1px_rgba(0,0,0,0.15)]",
                    tone === "success" ? "bg-emerald-500" : tone === "warning" ? "bg-amber-500" : "bg-primary-500",
                  ].join(" ")}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
