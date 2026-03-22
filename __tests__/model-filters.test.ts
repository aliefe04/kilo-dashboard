import { describe, it } from "node:test";
import assert from "node:assert";
import {
  applyModelFilters,
  getModelFilterOptions,
  DEFAULT_MODEL_FILTERS,
} from "../lib/model-filters.js";
import type { ModelCardView } from "../lib/model-view.js";

const createMockModel = (overrides: Partial<ModelCardView> = {}): ModelCardView => ({
  id: "test/model",
  name: "Test Model",
  provider: "TestProvider",
  family: "TestFamily",
  description: "A test model",
  isFree: false,
  badges: [],
  contextLength: "100000",
  contextLengthValue: 100000,
  maxCompletionTokens: "4000",
  maxCompletionTokensValue: 4000,
  inputModalities: "text",
  outputModalities: "text",
  supportedParameters: "max_tokens, temperature",
  pricingSummary: "Usage priced",
  canonicalSlug: "test/model",
  huggingFaceId: "",
  tokenizer: "Other",
  instructType: "",
  moderation: "Not listed",
  createdAt: "Jan 1, 2024",
  createdAtValue: 1704067200,
  parameterCount: "2",
  metadataSections: [],
  pricingItems: [],
  ...overrides,
});

describe("getModelFilterOptions", () => {
  it("extracts unique providers and modalities", () => {
    const models = [
      createMockModel({ provider: "OpenAI", inputModalities: "text / image" }),
      createMockModel({ provider: "Anthropic", inputModalities: "text" }),
      createMockModel({ provider: "OpenAI", inputModalities: "text / audio" }),
    ];

    const options = getModelFilterOptions(models);

    assert.deepStrictEqual(options.providers, ["Anthropic", "OpenAI"]);
    assert.deepStrictEqual(options.modalities.sort(), ["audio", "image", "text"]);
  });

  it("returns empty arrays for empty input", () => {
    const options = getModelFilterOptions([]);
    assert.deepStrictEqual(options.providers, []);
    assert.deepStrictEqual(options.modalities, []);
  });
});

describe("applyModelFilters", () => {
  it("filters by free-only tier", () => {
    const models = [
      createMockModel({ id: "free", isFree: true }),
      createMockModel({ id: "paid", isFree: false }),
    ];

    const result = applyModelFilters(models, { ...DEFAULT_MODEL_FILTERS, tier: "free-only" }, []);

    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].id, "free");
  });

  it("filters by provider", () => {
    const models = [
      createMockModel({ id: "openai", provider: "OpenAI" }),
      createMockModel({ id: "anthropic", provider: "Anthropic" }),
    ];

    const result = applyModelFilters(models, { ...DEFAULT_MODEL_FILTERS, provider: "OpenAI" }, []);

    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].id, "openai");
  });

  it("filters by search query", () => {
    const models = [
      createMockModel({ id: "gpt4", name: "GPT-4" }),
      createMockModel({ id: "claude", name: "Claude 3" }),
    ];

    const result = applyModelFilters(models, { ...DEFAULT_MODEL_FILTERS, search: "gpt" }, []);

    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].id, "gpt4");
  });

  it("filters by favorites", () => {
    const models = [
      createMockModel({ id: "favorite" }),
      createMockModel({ id: "not-favorite" }),
    ];

    const result = applyModelFilters(models, { ...DEFAULT_MODEL_FILTERS, tier: "favorites" }, ["favorite"]);

    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].id, "favorite");
  });

  it("sorts by context window", () => {
    const models = [
      createMockModel({ id: "small", contextLengthValue: 100000 }),
      createMockModel({ id: "large", contextLengthValue: 200000 }),
    ];

    const result = applyModelFilters(models, { ...DEFAULT_MODEL_FILTERS, sort: "context" }, []);

    assert.strictEqual(result[0].id, "large");
    assert.strictEqual(result[1].id, "small");
  });

  it("prioritizes free models with free-first tier", () => {
    const models = [
      createMockModel({ id: "paid", isFree: false, name: "A Paid Model" }),
      createMockModel({ id: "free", isFree: true, name: "Z Free Model" }),
    ];

    const result = applyModelFilters(models, { ...DEFAULT_MODEL_FILTERS, tier: "free-first" }, []);

    assert.strictEqual(result[0].id, "free");
    assert.strictEqual(result[1].id, "paid");
  });

  it("filters by modality", () => {
    const models = [
      createMockModel({ id: "text-only", inputModalities: "text" }),
      createMockModel({ id: "multimodal", inputModalities: "text / image" }),
    ];

    const result = applyModelFilters(models, { ...DEFAULT_MODEL_FILTERS, modality: "image" }, []);

    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].id, "multimodal");
  });

  it("filters by moderation status", () => {
    const models = [
      createMockModel({ id: "moderated", moderation: "Moderated" }),
      createMockModel({ id: "open", moderation: "Not listed" }),
    ];

    const moderatedResult = applyModelFilters(models, { ...DEFAULT_MODEL_FILTERS, moderation: "moderated" }, []);
    assert.strictEqual(moderatedResult.length, 1);
    assert.strictEqual(moderatedResult[0].id, "moderated");

    const openResult = applyModelFilters(models, { ...DEFAULT_MODEL_FILTERS, moderation: "open" }, []);
    assert.strictEqual(openResult.length, 1);
    assert.strictEqual(openResult[0].id, "open");
  });
});