import { DashboardBackground } from "@/components/dashboard-background";
import { DashboardControls } from "@/components/dashboard-controls";
import { DashboardEmptyState } from "@/components/dashboard-empty-state";
import { DashboardErrorState } from "@/components/dashboard-error-state";
import { FreeModelSpotlight } from "@/components/free-model-spotlight";
import { InsightPanels } from "@/components/insight-panels";
import { SectionHeading } from "@/components/section-heading";
import type { DashboardPageView } from "@/lib/model-view";

type DashboardPageProps = Readonly<{
  view: DashboardPageView;
}>;

function ShellBadge({ label }: Readonly<{ label: string }>) {
  return (
    <span className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-[rgba(255,255,255,0.06)] px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.26em] text-ink-muted backdrop-blur-sm">
      {label}
    </span>
  );
}

function StatCard({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <article className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.16)] p-4">
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-ink-muted">{label}</p>
      <p className="mt-3 text-sm font-medium leading-6 text-ink sm:text-base">{value}</p>
    </article>
  );
}

function ProviderPulseCard({ name, total, freeTotal }: DashboardPageView["providerPulse"][number]) {
  return (
    <article className="rounded-[var(--radius-panel)] border border-white/10 bg-[linear-gradient(180deg,rgba(17,22,33,0.92),rgba(12,16,25,0.82))] p-5 shadow-[var(--shadow-panel)]">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-accent">Provider pulse</p>
      <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">{name}</h2>
      <p className="mt-3 text-sm leading-7 text-ink-muted">
        {freeTotal} free-ready / {total} total models available in this snapshot.
      </p>
    </article>
  );
}

export function DashboardPage({ view }: DashboardPageProps) {
  const hasModels = view.models.length > 0;

  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <DashboardBackground />

      <div className="relative mx-auto flex w-full max-w-[var(--content-width)] flex-col gap-4 rounded-[var(--radius-shell)] border border-white/10 bg-[linear-gradient(180deg,rgba(19,24,37,0.92),rgba(12,16,26,0.96))] p-4 shadow-[var(--shadow-shell)] backdrop-blur-xl sm:gap-6 sm:p-6 lg:p-8">
        <header className="flex flex-col gap-4 rounded-[calc(var(--radius-shell)-0.5rem)] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl border border-[rgba(255,214,102,0.28)] bg-[rgba(255,214,102,0.1)] shadow-[var(--shadow-glow)]">
                <div className="size-5 rounded-md border border-brand/70 bg-[linear-gradient(135deg,rgba(255,214,102,0.92),rgba(92,190,255,0.4))]" />
              </div>
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.34em] text-accent">Kilo dashboard</p>
                <p className="text-sm text-ink-muted">Snapshot-backed model command surface</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <ShellBadge label={view.statusLabel} />
            <ShellBadge label={`fetched ${view.fetchedAtLabel}`} />
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.9fr)]">
          <div className="space-y-4">
            <FreeModelSpotlight
              featuredModel={view.featuredModel}
              spotlightModels={view.spotlightModels}
              stats={view.stats}
            />
            <div className="grid gap-3 sm:grid-cols-3">
              {view.stats.map((item) => (
                <StatCard key={item.label} label={item.label} value={item.value} />
              ))}
            </div>
          </div>

          <aside className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {view.providerPulse.length > 0 ? (
              view.providerPulse.map((provider) => (
                <ProviderPulseCard key={provider.name} {...provider} />
              ))
            ) : (
              <article className="rounded-[var(--radius-panel)] border border-dashed border-white/10 bg-[rgba(255,255,255,0.03)] p-5 shadow-[var(--shadow-panel)]">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-accent">Provider pulse</p>
                <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">Awaiting provider snapshot</h2>
                <p className="mt-3 text-sm leading-7 text-ink-muted">
                  Provider-level rollups will populate automatically once the server can fetch a fresh models response.
                </p>
              </article>
            )}
          </aside>
        </section>

        <section className="space-y-5 rounded-[var(--radius-panel)] border border-white/10 bg-[rgba(255,255,255,0.04)] p-5 sm:p-6">
          <SectionHeading
            eyebrow="Signal matrix"
            title="Normalized snapshot data rolls into fast-read panels for pricing, provider density, modality mix, and context depth"
            description="These panels stay derived from the same normalized dataset that powers the cards, so the top-line readout stays consistent with the command deck below."
            action={<ShellBadge label="insight rollups" />}
          />

          <InsightPanels panels={view.insightPanels} />
        </section>

        <section className="space-y-5 rounded-[var(--radius-panel)] border border-white/10 bg-[rgba(255,255,255,0.04)] p-5 sm:p-6">
          <SectionHeading
            eyebrow="Live snapshot"
            title="Mission-control cards expose dense metadata with search, persistence, and live compare workflows"
            description="Free models stay front-loaded while search, filters, favorites, and the compare drawer keep the grid operating like a real dashboard tool instead of a static catalog."
            action={<ShellBadge label="interactive command deck" />}
          />

          {hasModels ? (
            <DashboardControls models={view.models} />
          ) : view.errorMessage ? (
            <DashboardErrorState message={view.errorMessage} />
          ) : (
            <DashboardEmptyState
              eyebrow="Snapshot standby"
              title="No models are available in the current dashboard snapshot"
              description="The page shell, spotlight, and insight lanes stay online, but the command deck is waiting for upstream model data before it can expose filters and compare actions."
            />
          )}
        </section>
      </div>
    </main>
  );
}
