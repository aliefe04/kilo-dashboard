import { ModelMetadataList } from "@/components/model-metadata-list";
import type { ModelCardView } from "@/lib/model-view";

type ModelTagProps = Readonly<{
  label: string;
  tone?: "brand" | "accent" | "muted";
}>;

type ModelCardProps = Readonly<{
  model: ModelCardView;
  priority?: "spotlight" | "standard";
  isFavorited?: boolean;
  isCompared?: boolean;
  onToggleFavorite?: (modelId: string) => void;
  onToggleCompare?: (modelId: string) => void;
  compareDisabled?: boolean;
}>;

const tagClassNames = {
  brand: "border-[rgba(255,214,102,0.28)] bg-[rgba(255,214,102,0.09)] text-brand",
  accent: "border-[rgba(92,190,255,0.28)] bg-[rgba(92,190,255,0.08)] text-accent",
  muted: "border-white/10 bg-[rgba(255,255,255,0.05)] text-ink-muted",
};

export function ModelTag({ label, tone = "muted" }: ModelTagProps) {
  return (
    <span
      className={`inline-flex min-h-9 items-center rounded-full border px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.22em] ${tagClassNames[tone]}`}
    >
      {label}
    </span>
  );
}

function MetricCell({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[rgba(0,0,0,0.18)] p-3">
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.26em] text-ink-muted">{label}</p>
      <p className="mt-2 text-sm font-medium text-ink">{value}</p>
    </div>
  );
}

function ActionButton({
  label,
  active = false,
  disabled = false,
  onClick,
}: Readonly<{
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}>) {
  return (
    <button
      type="button"
      disabled={disabled || !onClick}
      onClick={onClick}
      className={[
        "inline-flex min-h-10 items-center justify-center rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition duration-200",
        active
          ? "border-[rgba(255,214,102,0.3)] bg-[rgba(255,214,102,0.1)] text-brand"
          : "border-white/10 bg-[rgba(255,255,255,0.04)] text-ink-muted hover:border-[rgba(92,190,255,0.24)] hover:text-ink",
        disabled ? "cursor-not-allowed opacity-40 hover:border-white/10 hover:text-ink-muted" : "",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

export function ModelCard({
  model,
  priority = "standard",
  isFavorited = false,
  isCompared = false,
  onToggleFavorite,
  onToggleCompare,
  compareDisabled = false,
}: ModelCardProps) {
  const isSpotlight = priority === "spotlight";

  return (
    <article
      className={[
        "relative overflow-hidden rounded-[var(--radius-panel)] border p-5 shadow-[var(--shadow-panel)] sm:p-6",
        model.isFree
          ? "border-[rgba(255,214,102,0.22)] bg-[linear-gradient(180deg,rgba(255,214,102,0.08),rgba(255,255,255,0.03)_26%,rgba(255,255,255,0.02))]"
          : "border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))]",
        isSpotlight ? "lg:min-h-[44rem]" : "h-full",
      ].join(" ")}
    >
      {model.isFree ? (
        <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle_at_center,rgba(255,199,92,0.24),transparent_68%)] blur-2xl" />
      ) : null}

      <div className="relative flex h-full flex-col gap-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-accent">{model.provider}</p>
            <h3 className={`${isSpotlight ? "text-3xl sm:text-4xl" : "text-2xl"} font-display font-semibold tracking-tight text-ink`}>
              {model.name}
            </h3>
            <p className="text-sm leading-7 text-ink-muted">{model.description}</p>
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            <ModelTag label={model.isFree ? "free tier" : "paid tier"} tone={model.isFree ? "brand" : "muted"} />
            {model.family !== "Not specified" ? <ModelTag label={model.family} /> : null}
            {model.badges.map((badge) => (
              <ModelTag key={badge} label={badge} tone={badge === "Moderated" ? "accent" : "muted"} />
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCell label="Context" value={model.contextLength} />
          <MetricCell label="Max output" value={model.maxCompletionTokens} />
          <MetricCell label="Input" value={model.inputModalities} />
          <MetricCell label="Parameters" value={model.parameterCount} />
        </div>

        {onToggleFavorite || onToggleCompare ? (
          <section className="flex flex-wrap items-center justify-between gap-3 rounded-[1.1rem] border border-white/10 bg-[rgba(7,10,18,0.34)] p-4">
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent">Command actions</p>
              <p className="mt-2 text-sm leading-7 text-ink-muted">
                Persist favorites locally and queue up to four models in the compare drawer.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ActionButton
                label={isFavorited ? "Favorited" : "Favorite"}
                active={isFavorited}
                onClick={onToggleFavorite ? () => onToggleFavorite(model.id) : undefined}
              />
              <ActionButton
                label={isCompared ? "Queued" : "Compare"}
                active={isCompared}
                disabled={compareDisabled}
                onClick={onToggleCompare ? () => onToggleCompare(model.id) : undefined}
              />
            </div>
          </section>
        ) : null}

        <div className="grid gap-4 xl:grid-cols-2">
          {model.metadataSections.map((section) => (
            <section key={section.title} className="space-y-3 rounded-[1.1rem] border border-white/8 bg-[rgba(7,10,18,0.34)] p-4">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-display text-lg font-semibold tracking-tight text-ink">{section.title}</h4>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-ink-muted">
                  {section.items.length} fields
                </span>
              </div>
              <ModelMetadataList items={section.items} compact />
            </section>
          ))}
        </div>

        <section className="space-y-3 rounded-[1.1rem] border border-dashed border-[rgba(255,214,102,0.2)] bg-[rgba(255,214,102,0.06)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-brand">Pricing telemetry</p>
              <p className="mt-2 text-sm text-ink-muted">{model.pricingSummary}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {model.tokenizer !== "Not specified" ? <ModelTag label={model.tokenizer} /> : null}
              <ModelTag label={model.moderation} tone={model.moderation === "Moderated" ? "accent" : "muted"} />
            </div>
          </div>
          <ModelMetadataList items={model.pricingItems} compact />
        </section>
      </div>
    </article>
  );
}
