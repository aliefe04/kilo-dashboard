import type { ModelCardView } from "@/lib/model-view";

type FavoritesBarProps = Readonly<{
  models: ModelCardView[];
  isFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
}>;

export function FavoritesBar({ models, isFavoritesOnly, onToggleFavoritesOnly }: FavoritesBarProps) {
  if (models.length === 0) {
    return (
      <section className="rounded-[1.1rem] border border-dashed border-white/10 bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-ink-muted">
        Favorite models to pin them here across reloads.
      </section>
    );
  }

  return (
    <section className="rounded-[1.1rem] border border-[rgba(92,190,255,0.18)] bg-[linear-gradient(180deg,rgba(11,16,24,0.9),rgba(10,14,22,0.78))] p-4 shadow-[var(--shadow-panel)]">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent">Favorites memory</p>
          <p className="mt-2 text-sm leading-7 text-ink-muted">
            {models.length} persisted model{models.length === 1 ? "" : "s"} ready for quick recall.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleFavoritesOnly}
          className={[
            "inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-2 text-sm font-medium transition duration-200",
            isFavoritesOnly
              ? "border-[rgba(255,214,102,0.28)] bg-[rgba(255,214,102,0.09)] text-brand"
              : "border-white/10 bg-[rgba(255,255,255,0.04)] text-ink-muted hover:border-[rgba(92,190,255,0.24)] hover:text-ink",
          ].join(" ")}
        >
          {isFavoritesOnly ? "Show full queue" : "Focus favorites"}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {models.map((model) => (
          <span
            key={model.id}
            className="inline-flex min-h-9 items-center rounded-full border border-white/10 bg-[rgba(255,255,255,0.05)] px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-ink"
          >
            {model.name} / {model.provider}
          </span>
        ))}
      </div>
    </section>
  );
}
