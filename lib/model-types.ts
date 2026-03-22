export type KiloJsonValue =
  | string
  | number
  | boolean
  | null
  | KiloJsonObject
  | KiloJsonValue[];

export type KiloJsonObject = {
  [key: string]: KiloJsonValue;
};

export type KiloPricing = Partial<{
  prompt: string;
  completion: string;
  request: string;
  image: string;
  web_search: string;
  internal_reasoning: string;
  input_cache_read: string;
  input_cache_write: string;
}> &
  KiloJsonObject;

export type KiloArchitecture = {
  modality?: string;
  input_modalities?: string[];
  output_modalities?: string[];
  tokenizer?: string;
  instruct_type?: string | null;
} & KiloJsonObject;

export type KiloTopProvider = {
  context_length?: number;
  max_completion_tokens?: number | null;
  is_moderated?: boolean;
} & KiloJsonObject;

export type KiloUpstreamModel = {
  id: string;
  canonical_slug?: string;
  hugging_face_id?: string;
  name?: string;
  created?: number;
  description?: string;
  architecture?: KiloArchitecture;
  top_provider?: KiloTopProvider;
  pricing?: KiloPricing;
  context_length?: number;
  per_request_limits?: KiloJsonValue;
  supported_parameters?: string[];
  default_parameters?: KiloJsonObject;
  preferredIndex?: number;
  isFree?: boolean;
  opencode?: KiloJsonObject;
  settings?: KiloJsonObject;
} & KiloJsonObject;

export type KiloUpstreamModelsEnvelope = {
  data: KiloUpstreamModel[];
} & KiloJsonObject;

export type KiloModelPricing = {
  prompt: string | null;
  completion: string | null;
  request: string | null;
  image: string | null;
  webSearch: string | null;
  internalReasoning: string | null;
  inputCacheRead: string | null;
  inputCacheWrite: string | null;
  hasUsagePricing: boolean;
  isZeroCost: boolean;
};

export type KiloModel = {
  id: string;
  name: string;
  canonicalSlug: string | null;
  description: string;
  created: number | null;
  provider: string;
  family: string | null;
  contextLength: number | null;
  maxCompletionTokens: number | null;
  inputModalities: string[];
  outputModalities: string[];
  supportedParameters: string[];
  isFree: boolean;
  pricing: KiloModelPricing;
  badges: string[];
  metadata: KiloUpstreamModel;
};

export type KiloModelsResponse = {
  data: KiloModel[];
  meta: {
    total: number;
    freeTotal: number;
    fetchedAt: string;
    source: "kilo";
  };
};

export type KiloErrorResponse = {
  error: {
    code: string;
    message: string;
  };
  meta: {
    requestId: string;
    timestamp: string;
  };
};
