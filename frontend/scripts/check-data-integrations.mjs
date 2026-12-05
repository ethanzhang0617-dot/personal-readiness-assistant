import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { DATA_SOURCES, deduplicateImport, normalizeTrainingCandidate, normalizeWearableCandidate } from "../lib/data-integrations.ts";

let checks = 0;
function check(label, run) {
  run();
  checks += 1;
  console.log(`PASS | ${label}`);
}
const now = "2026-12-05T08:00:00Z";
const training = { externalId: "synthetic-1", occurredAt: "2026-12-04T18:00:00+08:00", exercises: [
  { name: "SYNTHETIC DATA squat", sets: 3, reps: 5, weight: 220, weightUnit: "lb" },
] };

check("all public external sources are coming soon", () => {
  assert.deepEqual(DATA_SOURCES.map((source) => source.id), ["xunji", "apple-health", "garmin"]);
  assert.ok(DATA_SOURCES.every((source) => source.status === "coming_soon"));
});
check("training candidate preserves provenance and optional missing effort", () => {
  const result = normalizeTrainingCandidate("xunji", training, now);
  assert.equal(result.source, "xunji");
  assert.equal(result.externalId, "synthetic-1");
  assert.equal(result.sessionRpe, null);
  assert.equal(result.exercises[0].rir, null);
  assert.equal(result.exercises[0].mappingStatus, "unmapped");
  assert.equal(result.exercises[0].weightKg, 220 * 0.45359237);
  assert.equal(result.decisionEligible, false);
});
check("training candidate rejects missing identity, date, exercise and invalid units", () => {
  assert.equal(normalizeTrainingCandidate("xunji", { ...training, externalId: undefined }, now), null);
  assert.equal(normalizeTrainingCandidate("xunji", { ...training, occurredAt: "invalid" }, now), null);
  assert.equal(normalizeTrainingCandidate("xunji", { ...training, exercises: undefined }, now), null);
  assert.equal(normalizeTrainingCandidate("xunji", { ...training, exercises: [{ name: "squat", weight: 50, weightUnit: "stone" }] }, now), null);
  assert.equal(normalizeTrainingCandidate("xunji", { ...training, exercises: [{ name: "squat", weight: "50", weightUnit: "kg" }] }, now), null);
  assert.equal(normalizeTrainingCandidate("apple-health", training, now), null);
  assert.equal(normalizeTrainingCandidate("xunji", { ...training, sessionRpe: 12 }, now), null);
});
check("same-source external IDs deduplicate without merging manual data", () => {
  const one = normalizeTrainingCandidate("xunji", training, now);
  const result = deduplicateImport([one, one], new Set());
  assert.equal(result.accepted.length, 1);
  assert.deepEqual(result.duplicates, ["xunji:synthetic-1"]);
  assert.equal(deduplicateImport([one], new Set(["xunji:synthetic-1"])).accepted.length, 0);
});
const wearable = { externalId: "synthetic-hrv", metric: "hrv_sdnn", value: 42, unit: "ms", measuredAt: now, device: "SYNTHETIC DATA watch" };
check("Apple Health SDNN is isolated from RMSSD readiness", () => {
  const result = normalizeWearableCandidate("apple-health", wearable, now);
  assert.equal(result.metric, "hrv_sdnn");
  assert.equal(result.compatibility, "incompatible");
  assert.equal(result.decisionEligible, false);
  assert.equal(result.device, "SYNTHETIC DATA watch");
});
check("even RMSSD requires review and unit mismatches fail", () => {
  const result = normalizeWearableCandidate("garmin", { ...wearable, metric: "hrv_rmssd" }, now);
  assert.equal(result.compatibility, "requires_review");
  assert.equal(result.decisionEligible, false);
  assert.equal(normalizeWearableCandidate("apple-health", { ...wearable, unit: "bpm" }, now), null);
  assert.equal(normalizeWearableCandidate("apple-health", { ...wearable, value: -1 }, now), null);
  assert.equal(normalizeWearableCandidate("apple-health", { ...wearable, externalId: "" }, now), null);
  assert.equal(normalizeWearableCandidate("xunji", wearable, now), null);
});
check("unopened UI contains no connection or success claim", () => {
  const page = readFileSync(new URL("../features/profile/data-connections-view.tsx", import.meta.url), "utf8");
  assert.match(page, /No external account is connected/);
  assert.match(page, /Coming soon/);
  assert.doesNotMatch(page, /Connected successfully|Sync complete|Import complete/);
});
console.log(`${checks} data-integration checks passed.`);
