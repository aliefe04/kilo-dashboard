import snapshotData from "@/data/kilo-models-snapshot.json";

import type { KiloModel, KiloModelsResponse } from "@/lib/model-types";

type KiloSnapshotMeta = KiloModelsResponse["meta"];

const isObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

const isString = (value: unknown): value is string => {
  return typeof value === "string";
};

const isNumber = (value: unknown): value is number => {
  return typeof value === "number" && Number.isFinite(value);
};

const isStringArray = (value: unknown): value is string[] => {
  return Array.isArray(value) && value.every(isString);
};

const isModelRecord = (value: unknown): value is KiloModel => {
  if (!isObject(value)) {
    return false;
  }

  return (
    isString(value.id) &&
    isString(value.name) &&
    isString(value.description) &&
    isString(value.provider) &&
    isStringArray(value.inputModalities) &&
    isStringArray(value.outputModalities) &&
    isStringArray(value.supportedParameters) &&
    isStringArray(value.badges) &&
    isObject(value.pricing) &&
    isObject(value.metadata) &&
    typeof value.isFree === "boolean"
  );
};

const isSnapshotMeta = (value: unknown): value is KiloSnapshotMeta => {
  if (!isObject(value)) {
    return false;
  }

  return (
    isNumber(value.total) &&
    isNumber(value.freeTotal) &&
    isString(value.fetchedAt) &&
    value.source === "kilo"
  );
};

const parseSnapshotResponse = (value: unknown): KiloModelsResponse | null => {
  if (!isObject(value) || !Array.isArray(value.data) || !isSnapshotMeta(value.meta)) {
    return null;
  }

  if (!value.data.every(isModelRecord)) {
    return null;
  }

  return value as KiloModelsResponse;
};

export const getKiloSnapshot = (): KiloModelsResponse | null => {
  return parseSnapshotResponse(snapshotData);
};
