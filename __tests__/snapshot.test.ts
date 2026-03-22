import { describe, it } from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("Kilo Snapshot", () => {
  it("snapshot file exists and is valid JSON", () => {
    const snapshotPath = resolve(process.cwd(), "data/kilo-models-snapshot.json");
    const content = readFileSync(snapshotPath, "utf8");
    const snapshot = JSON.parse(content);

    assert.ok(snapshot.hasOwnProperty("data"));
    assert.ok(snapshot.hasOwnProperty("meta"));
    assert.ok(Array.isArray(snapshot.data));
  });

  it("snapshot has required meta fields", () => {
    const snapshotPath = resolve(process.cwd(), "data/kilo-models-snapshot.json");
    const snapshot = JSON.parse(readFileSync(snapshotPath, "utf8"));

    assert.ok(snapshot.meta.hasOwnProperty("total"));
    assert.ok(snapshot.meta.hasOwnProperty("freeTotal"));
    assert.ok(snapshot.meta.hasOwnProperty("fetchedAt"));
    assert.ok(snapshot.meta.hasOwnProperty("source"));
    assert.strictEqual(snapshot.meta.source, "kilo");
  });

  it("snapshot models have required fields", () => {
    const snapshotPath = resolve(process.cwd(), "data/kilo-models-snapshot.json");
    const snapshot = JSON.parse(readFileSync(snapshotPath, "utf8"));

    assert.ok(snapshot.data.length > 0);

    const firstModel = snapshot.data[0];
    assert.ok(firstModel.hasOwnProperty("id"));
    assert.ok(firstModel.hasOwnProperty("name"));
    assert.ok(firstModel.hasOwnProperty("provider"));
    assert.ok(firstModel.hasOwnProperty("isFree"));
    assert.strictEqual(typeof firstModel.isFree, "boolean");
  });

  it("snapshot has at least one free model", () => {
    const snapshotPath = resolve(process.cwd(), "data/kilo-models-snapshot.json");
    const snapshot = JSON.parse(readFileSync(snapshotPath, "utf8"));

    const freeModels = snapshot.data.filter((model: { isFree: boolean }) => model.isFree);
    assert.ok(freeModels.length > 0);
  });

  it("snapshot meta counts match data", () => {
    const snapshotPath = resolve(process.cwd(), "data/kilo-models-snapshot.json");
    const snapshot = JSON.parse(readFileSync(snapshotPath, "utf8"));

    assert.strictEqual(snapshot.meta.total, snapshot.data.length);

    const actualFreeCount = snapshot.data.filter((model: { isFree: boolean }) => model.isFree).length;
    assert.strictEqual(snapshot.meta.freeTotal, actualFreeCount);
  });
});