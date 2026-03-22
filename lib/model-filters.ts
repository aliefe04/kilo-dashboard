import type { ModelCardView } from "@/lib/model-view";

export type ModelTierFilter = "free-first" | "free-only" | "all" | "favorites";
export type ModelSortOption = "mission-control" | "context" | "output" | "newest" | "name";
export type ModelModerationFilter = "all" | "moderated" | "open";

export type ModelFiltersState = {
  search: string;
  tier: ModelTierFilter;
  provider: string;
  modality: string;
  moderation: ModelModerationFilter;
  sort: ModelSortOption;
};

export type ModelFilterOptions = {
  providers: string[];
  modalities: string[];
};

export const DEFAULT_MODEL_FILTERS: ModelFiltersState = {
  search: "",
  tier: "free-first",
  provider: "all",
  modality: "all",
  moderation: "all",
  sort: "mission-control",
};

const normalizeText = (value: string): string => value.trim().toLowerCase();

const parseModalities = (value: string): string[] => {
  if (!value || value === "Not specified") {
    return [];
  }

  return value
    .split("/")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
};

const getSearchIndex = (model: ModelCardView): string => {
  return normalizeText(
    [
      model.name,
      model.provider,
      model.family,
      model.description,
      model.canonicalSlug,
      model.huggingFaceId,
      model.tokenizer,
      model.instructType,
      model.inputModalities,
      model.outputModalities,
      model.supportedParameters,
      model.badges.join(" "),
    ].join(" "),
  );
};

const compareNumbers = (left: number | null, right: number | null): number => {
  return (right ?? -1) - (left ?? -1);
};

const compareStrings = (left: string, right: string): number => left.localeCompare(right);

const compareFreePriority = (left: ModelCardView, right: ModelCardView): number => {
  return Number(right.isFree) - Number(left.isFree);
};

const matchesTier = (model: ModelCardView, tier: ModelTierFilter, favoriteIds: Set<string>): boolean => {
  if (tier === "free-only") {
    return model.isFree;
  }

  if (tier === "favorites") {
    return favoriteIds.has(model.id);
  }

  return true;
};

const matchesProvider = (model: ModelCardView, provider: string): boolean => {
  return provider === "all" || model.provider === provider;
};

const matchesModality = (model: ModelCardView, modality: string): boolean => {
  if (modality === "all") {
    return true;
  }

  const modalities = new Set([...parseModalities(model.inputModalities), ...parseModalities(model.outputModalities)]);
  return modalities.has(modality);
};

const matchesModeration = (model: ModelCardView, moderation: ModelModerationFilter): boolean => {
  if (moderation === "all") {
    return true;
  }

  const isModerated = model.moderation === "Moderated";
  return moderation === "moderated" ? isModerated : !isModerated;
};

const matchesSearch = (model: ModelCardView, search: string): boolean => {
  if (!search) {
    return true;
  }

  return getSearchIndex(model).includes(search);
};

const compareBySort = (left: ModelCardView, right: ModelCardView, sort: ModelSortOption): number => {
  switch (sort) {
    case "context": {
      return compareNumbers(left.contextLengthValue, right.contextLengthValue);
    }
    case "output": {
      return compareNumbers(left.maxCompletionTokensValue, right.maxCompletionTokensValue);
    }
    case "newest": {
      return compareNumbers(left.createdAtValue, right.createdAtValue);
    }
    case "name": {
      return compareStrings(left.name, right.name);
    }
    case "mission-control":
    default: {
      const contextComparison = compareNumbers(left.contextLengthValue, right.contextLengthValue);
      if (contextComparison !== 0) {
        return contextComparison;
      }

      const outputComparison = compareNumbers(left.maxCompletionTokensValue, right.maxCompletionTokensValue);
      if (outputComparison !== 0) {
        return outputComparison;
      }

      return compareStrings(left.name, right.name);
    }
  }
};

export const getModelFilterOptions = (models: ModelCardView[]): ModelFilterOptions => {
  const providers = new Set<string>();
  const modalities = new Set<string>();

  for (const model of models) {
    providers.add(model.provider);

    for (const modality of [...parseModalities(model.inputModalities), ...parseModalities(model.outputModalities)]) {
      modalities.add(modality);
    }
  }

  return {
    providers: [...providers].sort(compareStrings),
    modalities: [...modalities].sort(compareStrings),
  };
};

export const applyModelFilters = (
  models: ModelCardView[],
  filters: ModelFiltersState,
  favoriteIds: readonly string[],
): ModelCardView[] => {
  const normalizedSearch = normalizeText(filters.search);
  const favoriteSet = new Set(favoriteIds);

  return models
    .filter((model) => matchesTier(model, filters.tier, favoriteSet))
    .filter((model) => matchesProvider(model, filters.provider))
    .filter((model) => matchesModality(model, filters.modality))
    .filter((model) => matchesModeration(model, filters.moderation))
    .filter((model) => matchesSearch(model, normalizedSearch))
    .sort((left, right) => {
      if (filters.tier === "free-first" || filters.sort === "mission-control") {
        const freePriority = compareFreePriority(left, right);
        if (freePriority !== 0) {
          return freePriority;
        }
      }

      const sortComparison = compareBySort(left, right, filters.sort);
      if (sortComparison !== 0) {
        return sortComparison;
      }

      const freePriority = compareFreePriority(left, right);
      if (freePriority !== 0) {
        return freePriority;
      }

      return compareStrings(left.name, right.name);
    });
};
