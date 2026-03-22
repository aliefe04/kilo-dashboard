"use client";

import { useEffect, useMemo, useState } from "react";

import { CompareDrawer } from "@/components/compare-drawer";
import { DashboardEmptyState } from "@/components/dashboard-empty-state";
import { FavoritesBar } from "@/components/favorites-bar";
import { ModelGrid } from "@/components/model-grid";
import { useModelPreferences } from "@/hooks/use-model-preferences";
import {
  applyModelFilters,
  DEFAULT_MODEL_FILTERS,
  getModelFilterOptions,
} from "@/lib/model-filters";
import type { ModelCardView } from "@/lib/model-view";

type DashboardControlsProps = Readonly<{
  models: ModelCardView[];
}>;

function ControlLabel({ children }: Readonly<{ children: string }>) {
  return <label className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-ink-muted">{children}</label>;
}

export function DashboardControls({ models }: DashboardControlsProps) {
  const {
    filters,
    setFilters,
    favorites,
    favoriteSet,
    toggleFavorite,
    compare,
    compareSet,
    toggleCompare,
    clearCompare,
    resetFilters,
    maxCompareModels,
  } = useModelPreferences();
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const filterOptions = useMemo(() => getModelFilterOptions(models), [models]);
  const filteredModels = useMemo(() => applyModelFilters(models, filters, favorites), [favorites, filters, models]);
  const favoriteModels = useMemo(
    () => favorites.map((favoriteId) => models.find((model) => model.id === favoriteId)).filter(Boolean) as ModelCardView[],
    [favorites, models],
  );
  const compareModels = useMemo(
    () => compare.map((compareId) => models.find((model) => model.id === compareId)).filter(Boolean) as ModelCardView[],
    [compare, models],
  );
  const hasFilterOverrides =
    filters.search !== DEFAULT_MODEL_FILTERS.search ||
    filters.tier !== DEFAULT_MODEL_FILTERS.tier ||
    filters.provider !== DEFAULT_MODEL_FILTERS.provider ||
    filters.modality !== DEFAULT_MODEL_FILTERS.modality ||
    filters.moderation !== DEFAULT_MODEL_FILTERS.moderation ||
    filters.sort !== DEFAULT_MODEL_FILTERS.sort;

  useEffect(() => {
    if (compare.length > 0) {
      setIsCompareOpen(true);
    }
  }, [compare.length]);

  return (
    <>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.75fr)]">
        <section className="rounded-[1.1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(11,15,24,0.92),rgba(11,16,25,0.78))] p-4 shadow-[var(--shadow-panel)] sm:p-5">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,0.85fr))]">
            <div className="space-y-2 md:col-span-2 xl:col-span-1">
              <ControlLabel>Search command surface</ControlLabel>
              <input
                type="search"
                value={filters.search}
                onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
                placeholder="Search model, provider, tokenizer, slug"
                className="min-h-12 w-full rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.05)] px-4 text-sm text-ink placeholder:text-ink-muted"
              />
            </div>

            <div className="space-y-2">
              <ControlLabel>Provider</ControlLabel>
              <select
                value={filters.provider}
                onChange={(event) => setFilters((current) => ({ ...current, provider: event.target.value }))}
                className="min-h-12 w-full rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.05)] px-4 text-sm text-ink"
              >
                <option value="all">All providers</option>
                {filterOptions.providers.map((provider) => (
                  <option key={provider} value={provider}>
                    {provider}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <ControlLabel>Modality</ControlLabel>
              <select
                value={filters.modality}
                onChange={(event) => setFilters((current) => ({ ...current, modality: event.target.value }))}
                className="min-h-12 w-full rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.05)] px-4 text-sm text-ink"
              >
                <option value="all">All modalities</option>
                {filterOptions.modalities.map((modality) => (
                  <option key={modality} value={modality}>
                    {modality}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <ControlLabel>Sort</ControlLabel>
              <select
                value={filters.sort}
                onChange={(event) =>
                  setFilters((current) => ({
                    ...current,
                    sort: event.target.value as typeof DEFAULT_MODEL_FILTERS.sort,
                  }))
                }
                className="min-h-12 w-full rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.05)] px-4 text-sm text-ink"
              >
                <option value="mission-control">Mission-control priority</option>
                <option value="context">Context window</option>
                <option value="output">Max output</option>
                <option value="newest">Newest release</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { value: "free-first", label: "Free first" },
              { value: "free-only", label: "Free only" },
              { value: "all", label: "All models" },
              { value: "favorites", label: "Favorites" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFilters((current) => ({ ...current, tier: option.value as typeof filters.tier }))}
                className={[
                  "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition duration-200",
                  filters.tier === option.value
                    ? "border-[rgba(255,214,102,0.28)] bg-[rgba(255,214,102,0.09)] text-brand"
                    : "border-white/10 bg-[rgba(255,255,255,0.04)] text-ink-muted hover:border-[rgba(92,190,255,0.24)] hover:text-ink",
                ].join(" ")}
              >
                {option.label}
              </button>
            ))}

            {[
              { value: "all", label: "All moderation" },
              { value: "moderated", label: "Moderated" },
              { value: "open", label: "Open listing" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setFilters((current) => ({ ...current, moderation: option.value as typeof current.moderation }))
                }
                className={[
                  "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition duration-200",
                  filters.moderation === option.value
                    ? "border-[rgba(92,190,255,0.28)] bg-[rgba(92,190,255,0.08)] text-accent"
                    : "border-white/10 bg-[rgba(255,255,255,0.04)] text-ink-muted hover:border-[rgba(92,190,255,0.24)] hover:text-ink",
                ].join(" ")}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>

        <aside className="rounded-[1.1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(11,16,25,0.88),rgba(8,12,19,0.78))] p-4 shadow-[var(--shadow-panel)] sm:p-5">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent">Queue telemetry</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
            <div className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-3">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-ink-muted">Visible now</p>
              <p className="mt-2 text-2xl font-display font-semibold text-ink">{filteredModels.length}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-3">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-ink-muted">Favorites saved</p>
              <p className="mt-2 text-2xl font-display font-semibold text-ink">{favoriteModels.length}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-3">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-ink-muted">Compare queue</p>
              <p className="mt-2 text-2xl font-display font-semibold text-ink">{compareModels.length}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-ink transition duration-200 hover:border-[rgba(255,214,102,0.24)]"
            >
              Reset filters
            </button>
            <button
              type="button"
              onClick={() => setIsCompareOpen((current) => !current)}
              className="inline-flex min-h-11 items-center rounded-full border border-[rgba(92,190,255,0.28)] bg-[rgba(92,190,255,0.08)] px-4 py-2 text-sm font-medium text-accent transition duration-200 hover:bg-[rgba(92,190,255,0.12)]"
            >
              {isCompareOpen ? "Hide compare" : "Show compare"}
            </button>
          </div>
        </aside>
      </div>

      <FavoritesBar
        models={favoriteModels}
        isFavoritesOnly={filters.tier === "favorites"}
        onToggleFavoritesOnly={() =>
          setFilters((current) => ({
            ...current,
            tier: current.tier === "favorites" ? "free-first" : "favorites",
          }))
        }
      />

      {filteredModels.length === 0 ? (
        <DashboardEmptyState
          eyebrow={filters.tier === "favorites" ? "Favorites lane" : "Filtered view"}
          title={
            filters.tier === "favorites"
              ? "No favorite models are queued yet"
              : "No models match the active command filter set"
          }
          description={
            filters.tier === "favorites"
              ? "Save favorites from the grid to keep a fast shortlist pinned for later compare passes."
              : hasFilterOverrides
                ? "Reset filters or broaden the search scope to reopen the live model grid."
                : "The current snapshot does not have visible models for this view yet."
          }
          action={
            hasFilterOverrides ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-11 items-center rounded-full border border-[rgba(255,214,102,0.28)] bg-[rgba(255,214,102,0.08)] px-4 py-2 text-sm font-medium text-brand transition duration-200 hover:bg-[rgba(255,214,102,0.12)]"
              >
                Reset filters
              </button>
            ) : null
          }
        />
      ) : (
        <ModelGrid
          models={filteredModels}
          favoriteIds={favoriteSet}
          compareIds={compareSet}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
          compareDisabled={compareModels.length >= maxCompareModels}
        />
      )}

      <CompareDrawer
        models={compareModels}
        isOpen={isCompareOpen}
        onToggleOpen={() => setIsCompareOpen((current) => !current)}
        onRemoveModel={toggleCompare}
        onClear={clearCompare}
        maxModels={maxCompareModels}
      />
    </>
  );
}
