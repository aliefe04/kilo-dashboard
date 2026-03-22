import { ModelCard } from "@/components/model-card";
import type { ModelCardView } from "@/lib/model-view";

type ModelGridProps = Readonly<{
  models: ModelCardView[];
  favoriteIds?: Set<string>;
  compareIds?: Set<string>;
  onToggleFavorite?: (modelId: string) => void;
  onToggleCompare?: (modelId: string) => void;
  compareDisabled?: boolean;
  emptyMessage?: string;
}>;

export function ModelGrid({
  models,
  favoriteIds,
  compareIds,
  onToggleFavorite,
  onToggleCompare,
  compareDisabled = false,
  emptyMessage,
}: ModelGridProps) {
  if (models.length === 0) {
    return (
      <article className="rounded-[var(--radius-panel)] border border-dashed border-white/10 bg-[rgba(255,255,255,0.03)] p-5 text-sm leading-7 text-ink-muted">
        {emptyMessage ?? "No models are available in this snapshot yet."}
      </article>
    );
  }

  return (
    <div className="grid gap-4 2xl:grid-cols-2">
      {models.map((model, index) => (
        <div
          key={model.id}
          className={model.isFree && index === 0 ? "2xl:col-span-2" : undefined}
        >
          <ModelCard
            model={model}
            priority={model.isFree && index === 0 ? "spotlight" : "standard"}
            isFavorited={favoriteIds?.has(model.id)}
            isCompared={compareIds?.has(model.id)}
            onToggleFavorite={onToggleFavorite}
            onToggleCompare={onToggleCompare}
            compareDisabled={compareDisabled && !compareIds?.has(model.id)}
          />
        </div>
      ))}
    </div>
  );
}
