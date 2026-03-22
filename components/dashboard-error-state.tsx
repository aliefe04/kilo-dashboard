import type { ReactNode } from "react";

type DashboardErrorStateProps = Readonly<{
  message: string;
  action?: ReactNode;
}>;

export function DashboardErrorState({ message, action }: DashboardErrorStateProps) {
  return (
    <article className="rounded-[var(--radius-panel)] border border-[rgba(255,120,90,0.26)] bg-[linear-gradient(180deg,rgba(255,120,90,0.12),rgba(255,255,255,0.03))] p-5 shadow-[var(--shadow-panel)] sm:p-6">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-[rgba(255,170,144,0.92)]">Recovery state</p>
      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">Mission feed interrupted</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-muted sm:text-base">{message}</p>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-muted">
        The dashboard shell stays available so operators can see that the issue is upstream data availability rather than a broken page surface.
      </p>
      {action ? <div className="mt-5 flex flex-wrap gap-3">{action}</div> : null}
    </article>
  );
}
