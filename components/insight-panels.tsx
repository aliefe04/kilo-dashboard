import type { InsightPanelView } from "@/lib/model-view";

type InsightPanelsProps = Readonly<{
  panels: InsightPanelView[];
}>;

const panelToneClasses: Record<InsightPanelView["tone"], string> = {
  brand: "border-[rgba(255,214,102,0.18)] bg-[linear-gradient(180deg,rgba(255,214,102,0.08),rgba(255,255,255,0.03))]",
  accent: "border-[rgba(92,190,255,0.18)] bg-[linear-gradient(180deg,rgba(92,190,255,0.08),rgba(255,255,255,0.03))]",
  neutral: "border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))]",
};

export function InsightPanels({ panels }: InsightPanelsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
      {panels.map((panel) => (
        <article
          key={panel.id}
          className={`rounded-[var(--radius-panel)] border p-5 shadow-[var(--shadow-panel)] ${panelToneClasses[panel.tone]}`}
        >
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent">{panel.eyebrow}</p>
          <p className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">{panel.value}</p>
          <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">{panel.title}</h3>
          <p className="mt-3 text-sm leading-7 text-ink-muted">{panel.description}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3 md:grid-cols-1 xl:grid-cols-3 2xl:grid-cols-1">
            {panel.metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-white/10 bg-[rgba(0,0,0,0.14)] p-3">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-ink-muted">{metric.label}</p>
                <p className="mt-2 text-sm font-medium leading-6 text-ink">{metric.value}</p>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
