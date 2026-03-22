import type { KiloJsonValue, KiloModel, KiloModelsResponse } from "@/lib/model-types";

const PROVIDER_LIMIT = 5;

export type DashboardStatView = {
  label: string;
  value: string;
};

export type ProviderPulseView = {
  name: string;
  total: number;
  freeTotal: number;
};

export type InsightPanelMetricView = {
  label: string;
  value: string;
};

export type InsightPanelView = {
  id: string;
  eyebrow: string;
  value: string;
  title: string;
  description: string;
  metrics: InsightPanelMetricView[];
  tone: "brand" | "accent" | "neutral";
};

export type ModelMetadataItemView = {
  label: string;
  value: string;
  tone?: "brand" | "accent" | "muted";
};

export type ModelMetadataSectionView = {
  title: string;
  items: ModelMetadataItemView[];
};

export type ModelCardView = {
  id: string;
  name: string;
  provider: string;
  family: string;
  description: string;
  isFree: boolean;
  badges: string[];
  contextLength: string;
  contextLengthValue: number | null;
  maxCompletionTokens: string;
  maxCompletionTokensValue: number | null;
  inputModalities: string;
  outputModalities: string;
  supportedParameters: string;
  pricingSummary: string;
  canonicalSlug: string;
  huggingFaceId: string;
  tokenizer: string;
  instructType: string;
  moderation: string;
  createdAt: string;
  createdAtValue: number | null;
  parameterCount: string;
  metadataSections: ModelMetadataSectionView[];
  pricingItems: ModelMetadataItemView[];
};

export type DashboardPageView = {
  fetchedAtLabel: string;
  statusLabel: string;
  errorMessage: string | null;
  stats: DashboardStatView[];
  featuredModel: ModelCardView | null;
  spotlightModels: ModelCardView[];
  providerPulse: ProviderPulseView[];
  insightPanels: InsightPanelView[];
  models: ModelCardView[];
};

const formatCount = (value: number): string => {
  return new Intl.NumberFormat("en-US").format(value);
};

const formatCompactCount = (value: number | null): string => {
  if (value === null) {
    return "Unknown";
  }

  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: value >= 100_000 ? 0 : 1,
  }).format(value);
};

const formatTimestamp = (value: string | undefined): string => {
  if (!value) {
    return "Unavailable";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
};

const formatNumber = (value: number | null): string => {
  if (value === null) {
    return "Unknown";
  }

  return new Intl.NumberFormat("en-US").format(value);
};

const formatList = (values: string[]): string => {
  if (values.length === 0) {
    return "Not specified";
  }

  return values.join(" / ");
};

const formatPercent = (value: number, total: number): string => {
  if (total === 0) {
    return "0%";
  }

  return `${Math.round((value / total) * 100)}%`;
};

const formatText = (value: string | null | undefined): string => {
  if (!value) {
    return "Not specified";
  }

  return value;
};

const formatEpochTimestamp = (value: number | null): string => {
  if (value === null) {
    return "Not specified";
  }

  const milliseconds = value > 10_000_000_000 ? value : value * 1000;
  const date = new Date(milliseconds);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
};

const summarizeJsonValue = (value: KiloJsonValue | undefined, depth = 0): string => {
  if (value === undefined || value === null) {
    return "Not specified";
  }

  if (typeof value === "string") {
    return value || "Not specified";
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return "Not specified";
    }

    const entries = value.slice(0, 5).map((entry) => summarizeJsonValue(entry, depth + 1));
    const suffix = value.length > 5 ? ` +${value.length - 5} more` : "";
    return `${entries.join(", ")}${suffix}`;
  }

  const entries = Object.entries(value);
  if (entries.length === 0) {
    return "Not specified";
  }

  const summary = entries.slice(0, 5).map(([key, entryValue]) => {
    const nestedValue = depth > 0 ? JSON.stringify(entryValue) : summarizeJsonValue(entryValue, depth + 1);
    return `${key}: ${nestedValue}`;
  });

  const suffix = entries.length > 5 ? ` +${entries.length - 5} more` : "";
  return `${summary.join(" | ")}${suffix}`;
};

const getPricingSummary = (model: KiloModel): string => {
  if (model.pricing.isZeroCost || model.isFree) {
    return "Free to explore";
  }

  if (!model.pricing.hasUsagePricing) {
    return "Pricing not listed";
  }

  const prompt = model.pricing.prompt ? `$${model.pricing.prompt} prompt` : null;
  const completion = model.pricing.completion
    ? `$${model.pricing.completion} completion`
    : null;

  return [prompt, completion].filter(Boolean).join(" / ") || "Usage pricing listed";
};

const getPricingItems = (model: KiloModel): ModelMetadataItemView[] => {
  const items: ModelMetadataItemView[] = [
    { label: "Prompt", value: formatText(model.pricing.prompt), tone: model.isFree ? "brand" : "muted" },
    { label: "Completion", value: formatText(model.pricing.completion), tone: model.isFree ? "brand" : "muted" },
    { label: "Request", value: formatText(model.pricing.request) },
    { label: "Image", value: formatText(model.pricing.image) },
    { label: "Web search", value: formatText(model.pricing.webSearch) },
    { label: "Reasoning", value: formatText(model.pricing.internalReasoning) },
    { label: "Cache read", value: formatText(model.pricing.inputCacheRead) },
    { label: "Cache write", value: formatText(model.pricing.inputCacheWrite) },
  ];

  return items;
};

const getMetadataSections = (model: KiloModel): ModelMetadataSectionView[] => {
  const architecture = model.metadata.architecture;

  return [
    {
      title: "Identity",
      items: [
        { label: "Provider", value: model.provider, tone: "accent" },
        { label: "Family", value: formatText(model.family) },
        { label: "Canonical slug", value: formatText(model.canonicalSlug) },
        { label: "Model ID", value: model.id },
        { label: "Hugging Face", value: formatText(model.metadata.hugging_face_id) },
      ],
    },
    {
      title: "Runtime",
      items: [
        { label: "Context", value: formatNumber(model.contextLength), tone: model.isFree ? "brand" : "muted" },
        {
          label: "Max completion",
          value: formatNumber(model.maxCompletionTokens),
          tone: model.isFree ? "brand" : "muted",
        },
        { label: "Tokenizer", value: formatText(architecture?.tokenizer) },
        { label: "Instruct profile", value: formatText(architecture?.instruct_type) },
        {
          label: "Moderation",
          value: model.metadata.top_provider?.is_moderated ? "Moderated" : "Not listed",
        },
        { label: "Created", value: formatEpochTimestamp(model.created) },
      ],
    },
    {
      title: "Capabilities",
      items: [
        { label: "Input modes", value: formatList(model.inputModalities) },
        { label: "Output modes", value: formatList(model.outputModalities) },
        { label: "Parameters", value: formatList(model.supportedParameters) },
        { label: "Parameter count", value: String(model.supportedParameters.length) },
      ],
    },
    {
      title: "Controls",
      items: [
        { label: "Default params", value: summarizeJsonValue(model.metadata.default_parameters) },
        { label: "Settings", value: summarizeJsonValue(model.metadata.settings) },
        { label: "Request limits", value: summarizeJsonValue(model.metadata.per_request_limits) },
        { label: "OpenCode", value: summarizeJsonValue(model.metadata.opencode) },
      ],
    },
  ];
};

const toModelCardView = (model: KiloModel): ModelCardView => {
  return {
    id: model.id,
    name: model.name,
    provider: model.provider,
    family: formatText(model.family),
    description: model.description,
    isFree: model.isFree,
    badges: model.badges,
    contextLength: formatNumber(model.contextLength),
    contextLengthValue: model.contextLength,
    maxCompletionTokens: formatNumber(model.maxCompletionTokens),
    maxCompletionTokensValue: model.maxCompletionTokens,
    inputModalities: formatList(model.inputModalities),
    outputModalities: formatList(model.outputModalities),
    supportedParameters: formatList(model.supportedParameters),
    pricingSummary: getPricingSummary(model),
    canonicalSlug: formatText(model.canonicalSlug),
    huggingFaceId: formatText(model.metadata.hugging_face_id),
    tokenizer: formatText(model.metadata.architecture?.tokenizer),
    instructType: formatText(model.metadata.architecture?.instruct_type),
    moderation: model.metadata.top_provider?.is_moderated ? "Moderated" : "Not listed",
    createdAt: formatEpochTimestamp(model.created),
    createdAtValue: model.created,
    parameterCount: String(model.supportedParameters.length),
    metadataSections: getMetadataSections(model),
    pricingItems: getPricingItems(model),
  };
};

const sortModelsForDashboard = (models: KiloModel[]): KiloModel[] => {
  return [...models].sort((left, right) => {
    if (left.isFree !== right.isFree) {
      return Number(right.isFree) - Number(left.isFree);
    }

    if ((right.contextLength ?? 0) !== (left.contextLength ?? 0)) {
      return (right.contextLength ?? 0) - (left.contextLength ?? 0);
    }

    return left.name.localeCompare(right.name);
  });
};

const getProviderPulse = (models: KiloModel[]): ProviderPulseView[] => {
  const providerMap = new Map<string, ProviderPulseView>();

  for (const model of models) {
    const current = providerMap.get(model.provider) ?? {
      name: model.provider,
      total: 0,
      freeTotal: 0,
    };

    providerMap.set(model.provider, {
      name: current.name,
      total: current.total + 1,
      freeTotal: current.freeTotal + (model.isFree ? 1 : 0),
    });
  }

  return [...providerMap.values()]
    .sort((left, right) => {
      if (right.freeTotal !== left.freeTotal) {
        return right.freeTotal - left.freeTotal;
      }

      if (right.total !== left.total) {
        return right.total - left.total;
      }

      return left.name.localeCompare(right.name);
    })
    .slice(0, PROVIDER_LIMIT);
};

const getFeaturedModel = (models: KiloModel[]): KiloModel | null => {
  return sortModelsForDashboard(models)[0] ?? null;
};

const getSpotlightModels = (models: KiloModel[]): KiloModel[] => {
  return sortModelsForDashboard(models)
    .filter((model) => model.isFree)
    .slice(0, 3);
};

const getInsightPanels = (models: KiloModel[]): InsightPanelView[] => {
  const total = models.length;

  if (total === 0) {
    return [
      {
        id: "pricing",
        eyebrow: "Pricing lanes",
        value: "No snapshot",
        title: "Pricing mix populates when the normalized model feed is available.",
        description: "Free-ready, usage-priced, and unlisted pricing states appear here once the dashboard has live data.",
        metrics: [
          { label: "Free-ready", value: "0" },
          { label: "Usage priced", value: "0" },
          { label: "Price unlisted", value: "0" },
        ],
        tone: "brand",
      },
      {
        id: "providers",
        eyebrow: "Provider fleet",
        value: "Awaiting signal",
        title: "Provider density and free-model coverage arrive with the next successful fetch.",
        description: "The dashboard keeps this lane reserved for provider leaders and free-tier depth.",
        metrics: [
          { label: "Providers", value: "0" },
          { label: "Largest lane", value: "Pending" },
          { label: "Free leader", value: "Pending" },
        ],
        tone: "accent",
      },
      {
        id: "modalities",
        eyebrow: "I/O modalities",
        value: "Awaiting signal",
        title: "Input and output modality mix appears after the model registry normalizes.",
        description: "Use this lane to spot text-first, image, audio, and multimodal coverage at a glance.",
        metrics: [
          { label: "Unique modes", value: "0" },
          { label: "Primary mode", value: "Pending" },
          { label: "Coverage", value: "0 models" },
        ],
        tone: "neutral",
      },
      {
        id: "context",
        eyebrow: "Context windows",
        value: "Unknown",
        title: "Window depth and long-context availability appear as soon as models are listed.",
        description: "This lane tracks the widest window, the middle of the pack, and how much of the grid exposes usable context values.",
        metrics: [
          { label: "Longest", value: "Unknown" },
          { label: "Median", value: "Unknown" },
          { label: "Coverage", value: "0 models" },
        ],
        tone: "accent",
      },
    ];
  }

  const freeTotal = models.filter((model) => model.isFree || model.pricing.isZeroCost).length;
  const usagePricedTotal = models.filter(
    (model) => !model.isFree && !model.pricing.isZeroCost && model.pricing.hasUsagePricing,
  ).length;
  const unlistedPricingTotal = total - freeTotal - usagePricedTotal;

  const providerMap = new Map<string, { total: number; freeTotal: number }>();
  const modalityMap = new Map<string, number>();
  const contextValues = models
    .map((model) => model.contextLength)
    .filter((value): value is number => typeof value === "number" && Number.isFinite(value))
    .sort((left, right) => left - right);

  for (const model of models) {
    const providerEntry = providerMap.get(model.provider) ?? { total: 0, freeTotal: 0 };
    providerMap.set(model.provider, {
      total: providerEntry.total + 1,
      freeTotal: providerEntry.freeTotal + (model.isFree ? 1 : 0),
    });

    const uniqueModalities = new Set([...model.inputModalities, ...model.outputModalities].filter(Boolean));
    for (const modality of uniqueModalities) {
      modalityMap.set(modality, (modalityMap.get(modality) ?? 0) + 1);
    }
  }

  const providerEntries = [...providerMap.entries()].sort((left, right) => {
    if (right[1].total !== left[1].total) {
      return right[1].total - left[1].total;
    }

    return left[0].localeCompare(right[0]);
  });
  const freeProviderEntries = [...providerMap.entries()].sort((left, right) => {
    if (right[1].freeTotal !== left[1].freeTotal) {
      return right[1].freeTotal - left[1].freeTotal;
    }

    if (right[1].total !== left[1].total) {
      return right[1].total - left[1].total;
    }

    return left[0].localeCompare(right[0]);
  });
  const modalityEntries = [...modalityMap.entries()].sort((left, right) => {
    if (right[1] !== left[1]) {
      return right[1] - left[1];
    }

    return left[0].localeCompare(right[0]);
  });

  const providerLeader = providerEntries[0];
  const freeProviderLeader = freeProviderEntries[0];
  const modalityLeader = modalityEntries[0];
  const strongestContext = contextValues.at(-1) ?? null;
  const medianContext =
    contextValues.length > 0 ? contextValues[Math.floor((contextValues.length - 1) / 2)] : null;
  const longContextTotal = contextValues.filter((value) => value >= 100_000).length;

  return [
    {
      id: "pricing",
      eyebrow: "Pricing lanes",
      value: `${formatCount(freeTotal)} free-ready`,
      title:
        freeTotal > 0
          ? "Zero-cost models stay visible first so the dashboard remains useful for quick evaluation passes."
          : "This snapshot is fully usage-priced, so pricing becomes the main gating signal.",
      description: `${formatCount(usagePricedTotal)} models show usage pricing and ${formatCount(unlistedPricingTotal)} keep pricing unspecified in the normalized feed.`,
      metrics: [
        { label: "Free share", value: formatPercent(freeTotal, total) },
        { label: "Usage priced", value: formatCount(usagePricedTotal) },
        { label: "Price unlisted", value: formatCount(unlistedPricingTotal) },
      ],
      tone: "brand",
    },
    {
      id: "providers",
      eyebrow: "Provider fleet",
      value: `${formatCount(providerMap.size)} providers`,
      title: providerLeader
        ? `${providerLeader[0]} carries the densest provider lane in the current mission snapshot.`
        : "Provider density appears once the model snapshot arrives.",
      description: providerLeader
        ? `${formatCount(providerLeader[1].total)} models are listed for ${providerLeader[0]}, with ${formatCount(providerLeader[1].freeTotal)} available on the free tier.`
        : "Awaiting provider distribution from the normalized dataset.",
      metrics: [
        { label: "Largest lane", value: providerLeader ? providerLeader[0] : "Pending" },
        { label: "Lane depth", value: providerLeader ? formatCount(providerLeader[1].total) : "0" },
        { label: "Free leader", value: freeProviderLeader ? freeProviderLeader[0] : "Pending" },
      ],
      tone: "accent",
    },
    {
      id: "modalities",
      eyebrow: "I/O modalities",
      value: `${formatCount(modalityMap.size)} modes`,
      title: modalityLeader
        ? `${modalityLeader[0]} is the dominant interaction mode across the current grid.`
        : "Modality coverage is waiting on a populated model list.",
      description: modalityLeader
        ? `${formatCount(modalityLeader[1])} models expose ${modalityLeader[0]} capabilities across their input or output surfaces.`
        : "The dashboard highlights normalized input and output modes once models are available.",
      metrics: [
        { label: "Primary mode", value: modalityLeader ? modalityLeader[0] : "Pending" },
        { label: "Top coverage", value: modalityLeader ? formatCount(modalityLeader[1]) : "0" },
        { label: "Multi-mode set", value: formatCount(models.filter((model) => new Set([...model.inputModalities, ...model.outputModalities]).size > 1).length) },
      ],
      tone: "neutral",
    },
    {
      id: "context",
      eyebrow: "Context windows",
      value: strongestContext ? `${formatCompactCount(strongestContext)} max` : "Unknown",
      title: medianContext
        ? `The median listed context window holds at ${formatCompactCount(medianContext)} tokens across the current registry.`
        : "Context-window depth appears once providers expose usable token limits.",
      description:
        contextValues.length > 0
          ? `${formatCount(longContextTotal)} models cross the 100K-token line, and ${formatCount(contextValues.length)} models list a context window in normalized metadata.`
          : "No context-window values are currently available in the normalized snapshot.",
      metrics: [
        { label: "Longest", value: strongestContext ? formatCount(strongestContext) : "Unknown" },
        { label: "Median", value: medianContext ? formatCount(medianContext) : "Unknown" },
        { label: "Coverage", value: `${formatCount(contextValues.length)} models` },
      ],
      tone: "accent",
    },
  ];
};

const getStatusLabel = (errorMessage: string | null): string => {
  return errorMessage ? "Degraded but available" : "Generated snapshot";
};

export const createDashboardPageView = (
  response: KiloModelsResponse | null,
  errorMessage: string | null = null,
): DashboardPageView => {
  const models = response?.data ?? [];
  const sortedModels = sortModelsForDashboard(models);
  const featuredModel = getFeaturedModel(models);

  return {
    fetchedAtLabel: formatTimestamp(response?.meta.fetchedAt),
    statusLabel: getStatusLabel(errorMessage),
    errorMessage,
    stats: [
      { label: "Models tracked", value: formatCount(response?.meta.total ?? 0) },
      { label: "Free tier", value: formatCount(response?.meta.freeTotal ?? 0) },
      { label: "Providers", value: formatCount(new Set(models.map((model) => model.provider)).size) },
    ],
    featuredModel: featuredModel ? toModelCardView(featuredModel) : null,
    spotlightModels: getSpotlightModels(sortedModels).map(toModelCardView),
    providerPulse: getProviderPulse(sortedModels),
    insightPanels: getInsightPanels(sortedModels),
    models: sortedModels.map(toModelCardView),
  };
};
