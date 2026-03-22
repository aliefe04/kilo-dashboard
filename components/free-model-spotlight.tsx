import { ModelTag } from "@/components/model-card";
import type { DashboardStatView, ModelCardView } from "@/lib/model-view";

type FreeModelSpotlightProps = Readonly<{
  featuredModel: ModelCardView | null;
  spotlightModels: ModelCardView[];
  stats: DashboardStatView[];
}>;

function SignalCard({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <article className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.16)] p-4">
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-ink-muted">{label}</p>
      <p className="mt-3 text-sm font-medium leading-6 text-ink sm:text-base">{value}</p>
    </article>
  );
}

function QueueCard({ model, index }: Readonly<{ model: ModelCardView; index: number }>) {
  return (
    <article className="rounded-[1.15rem] border border-white/10 bg-[linear-gradient(180deg,rgba(12,16,25,0.9),rgba(9,12,20,0.82))] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-brand">Queue 0{index + 1}</p>
          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink">{model.name}</h3>
        </div>
        <ModelTag label={model.provider} tone="accent" />
      </div>
      <p className="mt-3 text-sm leading-7 text-ink-muted">{model.pricingSummary}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <SignalCard label="Context" value={model.contextLength} />
        <SignalCard label="Output" value={model.maxCompletionTokens} />
        <SignalCard label="Tokenizer" value={model.tokenizer} />
      </div>
    </article>
  );
}

export function FreeModelSpotlight({ featuredModel, spotlightModels, stats }: FreeModelSpotlightProps) {
  if (!featuredModel) {
    return (
      <article className="rounded-[var(--radius-panel)] border border-dashed border-[rgba(255,214,102,0.24)] bg-[rgba(255,214,102,0.06)] p-5 sm:p-6">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-brand">Free-model watchtower</p>
        <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">No live models yet</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-muted sm:text-base">
          The dashboard shell stays online even when the upstream snapshot is unavailable.
        </p>
      </article>
    );
  }

  const queueModels = spotlightModels.filter((model) => model.id !== featuredModel.id).slice(0, 2);

  return (
    <section className="relative overflow-hidden rounded-[var(--radius-panel)] border border-[rgba(255,214,102,0.22)] bg-[linear-gradient(160deg,rgba(255,214,102,0.08),rgba(255,255,255,0.035)_28%,rgba(255,255,255,0.02))] p-5 shadow-[var(--shadow-panel)] sm:p-7">
      <div className="absolute left-[-5rem] top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(104,255,218,0.2),transparent_65%)] blur-3xl" />
      <div className="absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle_at_center,rgba(255,199,92,0.24),transparent_68%)] blur-2xl" />

      <div className="relative space-y-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.36em] text-brand">Free-model watchtower</p>
            <ModelTag label="mission-control priority" tone="brand" />
          </div>

          <div className="space-y-4">
            <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tightest text-ink sm:text-5xl lg:text-6xl">
              {featuredModel.name}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-ink-muted sm:text-lg">{featuredModel.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <ModelTag label="free tier" tone="brand" />
          <ModelTag label={featuredModel.provider} tone="accent" />
          {featuredModel.family !== "Not specified" ? <ModelTag label={featuredModel.family} /> : null}
          <ModelTag label={featuredModel.contextLength} />
          {featuredModel.tokenizer !== "Not specified" ? <ModelTag label={featuredModel.tokenizer} /> : null}
          {featuredModel.badges.map((badge) => (
            <ModelTag key={badge} label={badge} />
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <SignalCard label="Context length" value={featuredModel.contextLength} />
          <SignalCard label="Max output" value={featuredModel.maxCompletionTokens} />
          <SignalCard label="Input modes" value={featuredModel.inputModalities} />
          <SignalCard label="Output modes" value={featuredModel.outputModalities} />
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
          <article className="rounded-[1.2rem] border border-dashed border-[rgba(255,214,102,0.24)] bg-[rgba(255,214,102,0.06)] p-4">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.28em] text-brand">Command notes</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <SignalCard label="Pricing" value={featuredModel.pricingSummary} />
              <SignalCard label="Moderation" value={featuredModel.moderation} />
              <SignalCard label="Canonical slug" value={featuredModel.canonicalSlug} />
              <SignalCard label="Model ID" value={featuredModel.id} />
            </div>
          </article>

          <article className="rounded-[1.2rem] border border-white/10 bg-[rgba(9,13,20,0.72)] p-4">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.28em] text-accent">Watchtower signals</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
              {stats.map((item) => (
                <SignalCard key={item.label} label={item.label} value={item.value} />
              ))}
            </div>
          </article>
        </div>

        {queueModels.length > 0 ? (
          <div className="grid gap-4 2xl:grid-cols-2">
            {queueModels.map((model, index) => (
              <QueueCard key={model.id} model={model} index={index} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
