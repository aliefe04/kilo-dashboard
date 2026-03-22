import "server-only";

import {
  isKiloUpstreamModelsEnvelope,
  normalizeKiloModels,
} from "@/lib/model-normalization";
import type {
  KiloModelsResponse,
  KiloUpstreamModelsEnvelope,
} from "@/lib/model-types";

const DEFAULT_KILO_API_BASE_URL = "https://api.kilo.ai/api/gateway";

type KiloApiConfig = {
  apiKey: string | null;
  baseUrl: string;
};

export class KiloApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "KiloApiError";
    this.status = status;
    this.code = code;
  }
}

const trimTrailingSlash = (value: string): string => {
  return value.replace(/\/+$/, "");
};

const getKiloApiConfig = (): KiloApiConfig => {
  const apiKey = process.env.KILO_API_KEY?.trim() || null;
  const baseUrl = trimTrailingSlash(
    process.env.KILO_API_BASE_URL?.trim() || DEFAULT_KILO_API_BASE_URL,
  );

  return { apiKey, baseUrl };
};

const buildModelsUrl = (baseUrl: string): string => {
  return `${baseUrl}/models`;
};

const buildHeaders = (apiKey: string | null): HeadersInit => {
  return apiKey
    ? {
        Accept: "application/json",
        Authorization: `Bearer ${apiKey}`,
      }
    : {
    Accept: "application/json",
      };
};

const createUpstreamError = (status: number): KiloApiError => {
  if (status === 401 || status === 403) {
    return new KiloApiError(502, "KILO_UPSTREAM_AUTH_ERROR", "Kilo models are temporarily unavailable.");
  }

  if (status >= 500) {
    return new KiloApiError(502, "KILO_UPSTREAM_ERROR", "Kilo models are temporarily unavailable.");
  }

  return new KiloApiError(502, "KILO_UPSTREAM_RESPONSE_ERROR", "Unable to load Kilo models right now.");
};

const parseModelsEnvelope = (value: unknown): KiloUpstreamModelsEnvelope => {
  if (!isKiloUpstreamModelsEnvelope(value)) {
    throw new KiloApiError(502, "KILO_INVALID_RESPONSE", "Kilo returned an invalid models payload.");
  }

  return value;
};

const fetchModelsEnvelope = async (): Promise<KiloUpstreamModelsEnvelope> => {
  const config = getKiloApiConfig();
  const url = buildModelsUrl(config.baseUrl);

  let response: Response;
  try {
    response = await fetch(url, {
      headers: buildHeaders(config.apiKey),
      cache: "no-store",
    });
  } catch {
    throw new KiloApiError(502, "KILO_NETWORK_ERROR", "Unable to reach Kilo models right now.");
  }

  if (!response.ok) {
    throw createUpstreamError(response.status);
  }

  try {
    return parseModelsEnvelope(await response.json());
  } catch (error) {
    if (error instanceof KiloApiError) {
      throw error;
    }

    throw new KiloApiError(502, "KILO_INVALID_JSON", "Kilo returned an unreadable models payload.");
  }
};

export const getKiloModels = async (): Promise<KiloModelsResponse> => {
  const envelope = await fetchModelsEnvelope();
  const models = normalizeKiloModels(envelope.data);

  return {
    data: models,
    meta: {
      total: models.length,
      freeTotal: models.filter((model) => model.isFree).length,
      fetchedAt: new Date().toISOString(),
      source: "kilo",
    },
  };
};
