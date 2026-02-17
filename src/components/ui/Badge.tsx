import type { ReactNode } from "react";

type Tone = "primary" | "success" | "warning" | "error" | "neutral";

export function Badge({ tone = "neutral", className = "", children }: { tone?: Tone; className?: string; children: ReactNode }) {
  const styles: Record<Tone, string> = {
    primary: "bg-primary-500/10 text-primary-400 border-primary-500/20",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    error: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    neutral: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[tone]} ${className}`}>
      {children}
    </span>
  );
}
