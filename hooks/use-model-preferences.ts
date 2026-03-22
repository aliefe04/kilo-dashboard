"use client";

import { useEffect, useMemo, useState } from "react";

import { DEFAULT_MODEL_FILTERS, type ModelFiltersState } from "@/lib/model-filters";

const STORAGE_KEY = "kilo-dashboard:model-preferences";
const STORAGE_VERSION = 1;
const MAX_COMPARE_MODELS = 4;

type StoredModelPreferences = {
  version: number;
  favorites: string[];
  compare: string[];
  filters: ModelFiltersState;
};

const DEFAULT_PREFERENCES: StoredModelPreferences = {
  version: STORAGE_VERSION,
  favorites: [],
  compare: [],
  filters: DEFAULT_MODEL_FILTERS,
};

const isObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const sanitizeStringArray = (value: unknown): string[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((entry): entry is string => typeof entry === "string");
};

const sanitizeFilters = (value: unknown): ModelFiltersState => {
  if (!isObject(value)) {
    return DEFAULT_MODEL_FILTERS;
  }

  return {
    search: typeof value.search === "string" ? value.search : DEFAULT_MODEL_FILTERS.search,
    tier:
      value.tier === "free-first" || value.tier === "free-only" || value.tier === "all" || value.tier === "favorites"
        ? value.tier
        : DEFAULT_MODEL_FILTERS.tier,
    provider: typeof value.provider === "string" ? value.provider : DEFAULT_MODEL_FILTERS.provider,
    modality: typeof value.modality === "string" ? value.modality : DEFAULT_MODEL_FILTERS.modality,
    moderation:
      value.moderation === "all" || value.moderation === "moderated" || value.moderation === "open"
        ? value.moderation
        : DEFAULT_MODEL_FILTERS.moderation,
    sort:
      value.sort === "mission-control" ||
      value.sort === "context" ||
      value.sort === "output" ||
      value.sort === "newest" ||
      value.sort === "name"
        ? value.sort
        : DEFAULT_MODEL_FILTERS.sort,
  };
};

const readStoredPreferences = (): StoredModelPreferences => {
  if (typeof window === "undefined") {
    return DEFAULT_PREFERENCES;
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    if (!rawValue) {
      return DEFAULT_PREFERENCES;
    }

    const parsedValue: unknown = JSON.parse(rawValue);
    if (!isObject(parsedValue) || parsedValue.version !== STORAGE_VERSION) {
      return DEFAULT_PREFERENCES;
    }

    return {
      version: STORAGE_VERSION,
      favorites: sanitizeStringArray(parsedValue.favorites),
      compare: sanitizeStringArray(parsedValue.compare).slice(0, MAX_COMPARE_MODELS),
      filters: sanitizeFilters(parsedValue.filters),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
};

export function useModelPreferences() {
  const [favorites, setFavorites] = useState<string[]>(DEFAULT_PREFERENCES.favorites);
  const [compare, setCompare] = useState<string[]>(DEFAULT_PREFERENCES.compare);
  const [filters, setFilters] = useState<ModelFiltersState>(DEFAULT_PREFERENCES.filters);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const storedPreferences = readStoredPreferences();
    setFavorites(storedPreferences.favorites);
    setCompare(storedPreferences.compare);
    setFilters(storedPreferences.filters);
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (!hasLoaded || typeof window === "undefined") {
      return;
    }

    const valueToStore: StoredModelPreferences = {
      version: STORAGE_VERSION,
      favorites,
      compare,
      filters,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(valueToStore));
  }, [compare, favorites, filters, hasLoaded]);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);
  const compareSet = useMemo(() => new Set(compare), [compare]);

  const toggleFavorite = (modelId: string) => {
    setFavorites((current) =>
      current.includes(modelId) ? current.filter((entry) => entry !== modelId) : [modelId, ...current],
    );
  };

  const toggleCompare = (modelId: string) => {
    setCompare((current) => {
      if (current.includes(modelId)) {
        return current.filter((entry) => entry !== modelId);
      }

      if (current.length >= MAX_COMPARE_MODELS) {
        return current;
      }

      return [...current, modelId];
    });
  };

  return {
    filters,
    setFilters,
    favorites,
    favoriteSet,
    toggleFavorite,
    compare,
    compareSet,
    toggleCompare,
    clearCompare: () => setCompare([]),
    resetFilters: () => setFilters(DEFAULT_MODEL_FILTERS),
    maxCompareModels: MAX_COMPARE_MODELS,
    hasLoaded,
  };
}
