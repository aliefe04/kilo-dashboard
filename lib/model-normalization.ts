import type {
  KiloJsonObject,
  KiloJsonValue,
  KiloModel,
  KiloModelPricing,
  KiloPricing,
  KiloUpstreamModel,
  KiloUpstreamModelsEnvelope,
} from "@/lib/model-types";

const FREE_MODEL_PATTERN = /(^|[:\s-])free($|[:\s-])/i;

const isObject = (value: unknown): value is KiloJsonObject => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

const isStringArray = (value: unknown): value is string[] => {
  return Array.isArray(value) && value.every((entry) => typeof entry === "string");
};

const getString = (value: KiloJsonValue | undefined): string | null => {
  return typeof value === "string" && value.length > 0 ? value : null;
};

const getNumber = (value: KiloJsonValue | undefined): number | null => {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
};

const getStringArray = (value: KiloJsonValue | undefined): string[] => {
  return isStringArray(value) ? value : [];
};

const getPricingNumber = (value: string | null): number | null => {
  if (value === null) {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const hasZeroPricing = (pricing: KiloModelPricing): boolean => {
  const values = [
    pricing.prompt,
    pricing.completion,
    pricing.request,
    pricing.image,
    pricing.webSearch,
    pricing.internalReasoning,
    pricing.inputCacheRead,
    pricing.inputCacheWrite,
  ]
    .map(getPricingNumber)
    .filter((value): value is number => value !== null);

  return values.length > 0 && values.every((value) => value === 0);
};

const hasPaidPricing = (pricing: KiloModelPricing): boolean => {
  return [
    pricing.prompt,
    pricing.completion,
    pricing.request,
    pricing.image,
    pricing.webSearch,
    pricing.internalReasoning,
    pricing.inputCacheRead,
    pricing.inputCacheWrite,
  ]
    .map(getPricingNumber)
    .some((value) => value !== null && value > 0);
};

const normalizePricing = (pricing: KiloPricing | undefined): KiloModelPricing => {
  const summary = {
    prompt: getString(pricing?.prompt),
    completion: getString(pricing?.completion),
    request: getString(pricing?.request),
    image: getString(pricing?.image),
    webSearch: getString(pricing?.web_search),
    internalReasoning: getString(pricing?.internal_reasoning),
    inputCacheRead: getString(pricing?.input_cache_read),
    inputCacheWrite: getString(pricing?.input_cache_write),
    hasUsagePricing: false,
    isZeroCost: false,
  } satisfies KiloModelPricing;

  return {
    ...summary,
    hasUsagePricing: hasPaidPricing(summary),
    isZeroCost: hasZeroPricing(summary),
  };
};

const getProvider = (model: KiloUpstreamModel): string => {
  const providerFromName = model.name?.split(":")[0]?.trim();
  if (providerFromName) {
    return providerFromName;
  }

  const providerFromId = model.id.split("/")[0]?.trim();
  return providerFromId || "Unknown";
};

const getFamily = (model: KiloUpstreamModel): string | null => {
  const opencode = isObject(model.opencode) ? model.opencode : null;
  return getString(opencode?.family);
};

const getContextLength = (model: KiloUpstreamModel): number | null => {
  return getNumber(model.context_length) ?? getNumber(model.top_provider?.context_length);
};

const getMaxCompletionTokens = (model: KiloUpstreamModel): number | null => {
  return getNumber(model.top_provider?.max_completion_tokens);
};

const getBadges = (model: KiloUpstreamModel, isFree: boolean): string[] => {
  const badges = new Set<string>();

  if (isFree) {
    badges.add("Free");
  }

  if (model.top_provider?.is_moderated) {
    badges.add("Moderated");
  }

  if (getStringArray(model.architecture?.input_modalities).includes("image")) {
    badges.add("Vision");
  }

  return [...badges];
};

const detectFreeModel = (model: KiloUpstreamModel, pricing: KiloModelPricing): boolean => {
  if (model.isFree === true) {
    return true;
  }

  if (pricing.isZeroCost) {
    return true;
  }

  return FREE_MODEL_PATTERN.test(model.id) || FREE_MODEL_PATTERN.test(model.name ?? "");
};

export const isKiloUpstreamModelsEnvelope = (
  value: unknown,
): value is KiloUpstreamModelsEnvelope => {
  if (!isObject(value) || !Array.isArray(value.data)) {
    return false;
  }

  return value.data.every((model) => isObject(model) && typeof model.id === "string");
};

export const normalizeKiloModel = (model: KiloUpstreamModel): KiloModel => {
  const pricing = normalizePricing(model.pricing);
  const isFree = detectFreeModel(model, pricing);

  return {
    id: model.id,
    name: model.name?.trim() || model.id,
    canonicalSlug: model.canonical_slug?.trim() || null,
    description: model.description?.trim() || "No description provided.",
    created: getNumber(model.created),
    provider: getProvider(model),
    family: getFamily(model),
    contextLength: getContextLength(model),
    maxCompletionTokens: getMaxCompletionTokens(model),
    inputModalities: getStringArray(model.architecture?.input_modalities),
    outputModalities: getStringArray(model.architecture?.output_modalities),
    supportedParameters: getStringArray(model.supported_parameters),
    isFree,
    pricing,
    badges: getBadges(model, isFree),
    metadata: model,
  };
};

export const normalizeKiloModels = (models: KiloUpstreamModel[]): KiloModel[] => {
  return models.map(normalizeKiloModel);
};
