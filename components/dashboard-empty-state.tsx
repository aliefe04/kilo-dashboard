import type { ReactNode } from "react";

type DashboardEmptyStateProps = Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}>;

export function DashboardEmptyState({ eyebrow, title, description, action }: DashboardEmptyStateProps) {
  return (
    <article className="rounded-[var(--radius-panel)] border border-dashed border-[rgba(255,214,102,0.22)] bg-[linear-gradient(180deg,rgba(255,214,102,0.08),rgba(255,255,255,0.025))] p-5 shadow-[var(--shadow-panel)] sm:p-6">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-brand">{eyebrow}</p>
      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-muted sm:text-base">{description}</p>
      {action ? <div className="mt-5 flex flex-wrap gap-3">{action}</div> : null}
    </article>
  );
}
