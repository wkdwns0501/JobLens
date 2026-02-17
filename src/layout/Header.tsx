import { NavLink } from "react-router-dom";
import { useEffect } from "react";

export default function Header() {
  useEffect(() => {
    const root = document.documentElement;
    // Force dark mode only. Light/dark toggle is intentionally disabled.
    root.dataset.theme = "dark";
    root.classList.add("dark");
  }, []);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    [
      "inline-flex items-center px-3 py-2 text-sm font-semibold transition-colors",
      isActive
        ? "border-b-2 border-primary-500 text-white"
        : "text-slate-400 hover:text-white",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 border-b border-border-dark bg-[var(--surface2)]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <NavLink to="/" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 text-base font-black text-white shadow-md shadow-primary-900/40">
            J
          </span>
          <span className="text-2xl font-black tracking-tight text-white transition-colors group-hover:text-primary-300">
            JobLens
          </span>
        </NavLink>

        <nav className="flex items-center gap-6">
          <NavLink to="/" end className={navClass}>
            Analyze
          </NavLink>
          <NavLink to="/history" className={navClass}>
            History
          </NavLink>
          <NavLink to="/compare" className={navClass}>
            Compare
          </NavLink>
        </nav>

        <div className="h-9 w-9" />
      </div>
    </header>
  );
}
