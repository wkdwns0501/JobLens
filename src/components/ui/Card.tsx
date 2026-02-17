import * as React from "react";

type Props = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className = "", ...props }: Props) {
  return (
    <div
      className={[
        "rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-sm",
        className,
      ].join(" ")}
      {...props}
    />
  );
}
