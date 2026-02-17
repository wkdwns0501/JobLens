export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-50 dark:border-border-dark dark:bg-[var(--surface2)]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <h3 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">JobLens</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              AI-powered job posting analysis tool designed to help you extract insights, compare roles, and optimize your career strategy.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Product</h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="cursor-pointer transition-colors hover:text-slate-900 dark:hover:text-white">Analyze</li>
                <li className="cursor-pointer transition-colors hover:text-slate-900 dark:hover:text-white">History</li>
                <li className="cursor-pointer transition-colors hover:text-slate-900 dark:hover:text-white">Compare</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Resources</h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="cursor-pointer transition-colors hover:text-slate-900 dark:hover:text-white">GitHub</li>
                <li className="cursor-pointer transition-colors hover:text-slate-900 dark:hover:text-white">Documentation</li>
                <li className="cursor-pointer transition-colors hover:text-slate-900 dark:hover:text-white">Support</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-border-dark">
          {new Date().getFullYear()} JobLens. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
