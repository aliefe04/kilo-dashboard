import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import { loadEnvConfig } from "@next/env";

import {
  isKiloUpstreamModelsEnvelope,
  normalizeKiloModels,
} from "@/lib/model-normalization";
import type {
  KiloModelsResponse,
  KiloUpstreamModelsEnvelope,
} from "@/lib/model-types";

const DEFAULT_KILO_API_BASE_URL = "https://api.kilo.ai/api/gateway";

const SNAPSHOT_FILE_PATH = resolve(process.cwd(), "data/kilo-models-snapshot.json");

class SnapshotGenerationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SnapshotGenerationError";
  }
}

const trimTrailingSlash = (value: string): string => {
  return value.replace(/\/+$/, "");
};

const getModelsUrl = (): string => {
  const baseUrl = trimTrailingSlash(
    process.env.KILO_API_BASE_URL?.trim() || DEFAULT_KILO_API_BASE_URL,
  );

  return `${baseUrl}/models`;
};

const getHeaders = (): HeadersInit => {
  const apiKey = process.env.KILO_API_KEY?.trim();

  return apiKey
    ? {
        Accept: "application/json",
        Authorization: `Bearer ${apiKey}`,
      }
    : {
        Accept: "application/json",
      };
};

const parseModelsEnvelope = (value: unknown): KiloUpstreamModelsEnvelope => {
  if (!isKiloUpstreamModelsEnvelope(value)) {
    throw new SnapshotGenerationError("Kilo returned an invalid models payload.");
  }

  return value;
};

const fetchSnapshot = async (): Promise<KiloModelsResponse> => {
  let response: Response;

  try {
    response = await fetch(getModelsUrl(), {
      headers: getHeaders(),
      cache: "no-store",
    });
  } catch {
    throw new SnapshotGenerationError("Unable to reach Kilo models right now.");
  }

  if (!response.ok) {
    throw new SnapshotGenerationError("Unable to refresh the Kilo models snapshot.");
  }

  const envelope = parseModelsEnvelope(await response.json());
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

const formatSnapshot = async (): Promise<string> => {
  const snapshot = await fetchSnapshot();
  return `${JSON.stringify(snapshot, null, 2)}\n`;
};

const writeSnapshotFile = async (contents: string): Promise<void> => {
  await mkdir(dirname(SNAPSHOT_FILE_PATH), { recursive: true });
  await writeFile(SNAPSHOT_FILE_PATH, contents, "utf8");
};

const getErrorMessage = (error: unknown): string => {
  if (error instanceof SnapshotGenerationError) {
    return error.message;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Unable to refresh the Kilo models snapshot.";
};

const main = async (): Promise<void> => {
  loadEnvConfig(process.cwd());

  const snapshot = await formatSnapshot();
  await writeSnapshotFile(snapshot);

  process.stdout.write(`Saved Kilo snapshot to ${SNAPSHOT_FILE_PATH}\n`);
};

main().catch((error) => {
  process.stderr.write(`${getErrorMessage(error)}\n`);
  process.exitCode = 1;
});
