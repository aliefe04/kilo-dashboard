import type { ModelCardView } from "@/lib/model-view";

type CompareDrawerProps = Readonly<{
  models: ModelCardView[];
  isOpen: boolean;
  onToggleOpen: () => void;
  onRemoveModel: (modelId: string) => void;
  onClear: () => void;
  maxModels: number;
}>;

function CompareMetric({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-3">
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-ink-muted">{label}</p>
      <p className="mt-2 text-sm leading-6 text-ink">{value}</p>
    </div>
  );
}

export function CompareDrawer({
  models,
  isOpen,
  onToggleOpen,
  onRemoveModel,
  onClear,
  maxModels,
}: CompareDrawerProps) {
  const selectionCount = models.length;

  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-30 flex justify-center px-3 pb-3 sm:px-4 sm:pb-4">
      <section
        className={[
          "pointer-events-auto w-full max-w-6xl overflow-hidden rounded-[1.4rem] border border-[rgba(92,190,255,0.2)] bg-[linear-gradient(180deg,rgba(10,14,22,0.96),rgba(6,10,18,0.94))] shadow-[0_28px_80px_rgba(4,10,24,0.5)] backdrop-blur-xl transition duration-300",
          isOpen ? "translate-y-0" : "translate-y-[calc(100%-4.75rem)]",
        ].join(" ")}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-accent">Compare drawer</p>
            <p className="mt-1 text-sm text-ink-muted">
              {selectionCount} of {maxModels} model{maxModels === 1 ? "" : "s"} staged for dashboard comparison.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onToggleOpen}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-[rgba(255,255,255,0.04)] px-4 py-2 text-sm font-medium text-ink transition duration-200 hover:border-[rgba(92,190,255,0.24)]"
            >
              {isOpen ? "Collapse compare" : "Open compare"}
            </button>
            <button
              type="button"
              onClick={onClear}
              disabled={selectionCount === 0}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-transparent px-4 py-2 text-sm font-medium text-ink-muted transition duration-200 hover:border-[rgba(255,214,102,0.24)] hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear queue
            </button>
          </div>
        </div>

        <div className="max-h-[70vh] overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
          {selectionCount === 0 ? (
            <div className="rounded-[1.1rem] border border-dashed border-white/10 bg-[rgba(255,255,255,0.03)] p-4 text-sm leading-7 text-ink-muted">
              Add models from the grid to build a live compare stack without leaving the mission-control surface.
            </div>
          ) : (
            <div className="grid gap-4 xl:grid-cols-4">
              {models.map((model) => (
                <article
                  key={model.id}
                  className="rounded-[1.15rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-accent">{model.provider}</p>
                      <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink">{model.name}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveModel(model.id)}
                      className="inline-flex min-h-9 items-center rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-ink-muted transition duration-200 hover:border-[rgba(255,214,102,0.24)] hover:text-ink"
                    >
                      Remove
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-ink-muted">{model.description}</p>

                  <div className="mt-4 grid gap-3">
                    <CompareMetric label="Tier" value={model.isFree ? "Free tier" : "Paid tier"} />
                    <CompareMetric label="Context" value={model.contextLength} />
                    <CompareMetric label="Max output" value={model.maxCompletionTokens} />
                    <CompareMetric label="Input modes" value={model.inputModalities} />
                    <CompareMetric label="Output modes" value={model.outputModalities} />
                    <CompareMetric label="Pricing" value={model.pricingSummary} />
                    <CompareMetric label="Parameters" value={model.supportedParameters} />
                    <CompareMetric label="Moderation" value={model.moderation} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
