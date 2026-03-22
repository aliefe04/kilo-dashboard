import type { ModelMetadataItemView } from "@/lib/model-view";

type ModelMetadataListProps = Readonly<{
  items: ModelMetadataItemView[];
  compact?: boolean;
}>;

const toneClassNames: Record<NonNullable<ModelMetadataItemView["tone"]>, string> = {
  brand: "border-[rgba(255,214,102,0.14)] bg-[rgba(255,214,102,0.08)]",
  accent: "border-[rgba(92,190,255,0.14)] bg-[rgba(92,190,255,0.07)]",
  muted: "border-white/8 bg-[rgba(255,255,255,0.04)]",
};

export function ModelMetadataList({ items, compact = false }: ModelMetadataListProps) {
  return (
    <dl className={`grid gap-3 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2"}`}>
      {items.map((item) => (
        <div
          key={`${item.label}-${item.value}`}
          className={`rounded-2xl border p-3 ${toneClassNames[item.tone ?? "muted"]}`}
        >
          <dt className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-ink-muted">{item.label}</dt>
          <dd className="mt-2 break-words text-sm leading-6 text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
