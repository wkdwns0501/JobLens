import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "chip";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium " +
    "transition-all duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 " +
    "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";

  const styles: Record<Variant, string> = {
    primary:
      "px-4 py-2 bg-primary-500 text-white shadow-subtle hover:bg-primary-600 hover:shadow-glow",
    secondary:
      "px-4 py-2 border border-[var(--border)] bg-[var(--surface)] text-slate-200 hover:border-slate-500 hover:text-white",
    chip:
      "px-3 py-1.5 border border-[var(--border)] bg-[var(--bg)] text-slate-200 hover:border-slate-500 hover:text-white",
  };

  return (
    <button className={[base, styles[variant], className].join(" ")} {...props} />
  );
}
