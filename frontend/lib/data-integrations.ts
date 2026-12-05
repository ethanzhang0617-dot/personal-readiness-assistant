/** Future provider boundary. Nothing in this module connects to a provider or writes athlete data. */
export type DataSourceId = "manual" | "xunji" | "apple-health" | "garmin";
export type ProviderKind = "training" | "wearable";
export type ConnectionStatus =
  | "coming_soon" | "not_connected" | "connecting" | "connected" | "syncing"
  | "sync_completed" | "partial_success" | "sync_failed" | "authorization_expired" | "unsupported_data";

export interface DataSource {
  id: DataSourceId;
  kind: ProviderKind;
  name: string;
  status: ConnectionStatus;
}

/** These are the only claims the current public UI may make about external sources. */
export const DATA_SOURCES: readonly DataSource[] = [
  { id: "xunji", kind: "training", name: "Xunji", status: "coming_soon" },
  { id: "apple-health", kind: "wearable", name: "Apple Health", status: "coming_soon" },
  { id: "garmin", kind: "wearable", name: "Garmin Connect", status: "coming_soon" },
];
export const MANUAL_SOURCE: DataSource = { id: "manual", kind: "training", name: "Manual input", status: "connected" };

export interface ImportResult<T> {
  accepted: T[];
  rejected: Array<{ recordId: string | null; reason: string }>;
  duplicates: string[];
}

/** Adapter implementations require a verified provider contract and explicit authorization. */
export interface ProviderAdapter<Raw, Normalized> {
  readonly source: DataSourceId;
  readonly kind: ProviderKind;
  normalize(raw: Raw, importedAt: string): Normalized | null;
}
export type TrainingDataAdapter<Raw> = ProviderAdapter<Raw, NormalizedTrainingSession>;
export type WearableDataAdapter<Raw> = ProviderAdapter<Raw, NormalizedWearableMeasurement>;

export interface TrainingImportCandidate {
  externalId?: unknown;
  occurredAt?: unknown;
  timezone?: unknown;
  durationMin?: unknown;
  sessionRpe?: unknown;
  completion?: unknown;
  exercises?: unknown;
}
export interface NormalizedExercise {
  sourceName: string;
  sourceExerciseId: string | null;
  mappingStatus: "unmapped" | "verified";
  sets: number | null;
  reps: number | null;
  weightKg: number | null;
  rir: number | null;
}
export interface NormalizedTrainingSession {
  source: DataSourceId;
  externalId: string;
  occurredAt: string;
  timezone: string | null;
  durationMin: number | null;
  sessionRpe: number | null;
  completion: "completed" | "partial" | "unknown";
  exercises: NormalizedExercise[];
  importedAt: string;
  /** Never silently convert an external record to SessionRow or overwrite a manual record. */
  decisionEligible: false;
}

export type WearableMetric = "resting_heart_rate" | "sleep_duration" | "hrv_sdnn" | "hrv_rmssd";
export interface WearableImportCandidate {
  externalId?: unknown;
  metric?: unknown;
  value?: unknown;
  unit?: unknown;
  measuredAt?: unknown;
  device?: unknown;
  timezone?: unknown;
  method?: unknown;
  conditions?: unknown;
}
export interface NormalizedWearableMeasurement {
  source: DataSourceId;
  externalId: string;
  metric: WearableMetric;
  value: number;
  unit: "ms" | "bpm" | "h";
  measuredAt: string;
  device: string | null;
  timezone: string | null;
  method: string | null;
  conditions: string | null;
  importedAt: string;
  compatibility: "requires_review" | "incompatible";
  /** No external measurement enters readiness until source, method and context are validated. */
  decisionEligible: false;
}

const text = (value: unknown): string | null => typeof value === "string" && value.trim() ? value.trim() : null;
const finite = (value: unknown): number | null => typeof value === "number" && Number.isFinite(value) ? value : null;
const date = (value: unknown): string | null => {
  const parsed = text(value);
  return parsed && Number.isFinite(Date.parse(parsed)) ? parsed : null;
};
const optionalNumber = (value: unknown, min: number, max: number): number | null => {
  const parsed = finite(value);
  return parsed !== null && parsed >= min && parsed <= max ? parsed : null;
};

/** Candidate fields are deliberately narrower than a claimed Xunji API schema. */
export function normalizeTrainingCandidate(source: DataSourceId, raw: TrainingImportCandidate, importedAt: string): NormalizedTrainingSession | null {
  if (!DATA_SOURCES.some((item) => item.id === source && item.kind === "training")) return null;
  const externalId = text(raw.externalId);
  const occurredAt = date(raw.occurredAt);
  if (!externalId || !occurredAt || !date(importedAt) || !Array.isArray(raw.exercises)) return null;
  const exercises: NormalizedExercise[] = [];
  for (const item of raw.exercises) {
    if (!item || typeof item !== "object") return null;
    const exercise = item as Record<string, unknown>;
    const sourceName = text(exercise.name);
    if (!sourceName) return null;
    const weight = finite(exercise.weight);
    const unit = text(exercise.weightUnit);
    if (exercise.weight != null && weight === null) return null;
    if (weight !== null && (weight < 0 || !unit || !["kg", "lb"].includes(unit))) return null;
    if (weight === null && unit) return null;
    const sets = exercise.sets == null ? null : optionalNumber(exercise.sets, 0, 100);
    const reps = exercise.reps == null ? null : optionalNumber(exercise.reps, 0, 1000);
    const rir = exercise.rir == null ? null : optionalNumber(exercise.rir, 0, 10);
    if ((exercise.sets != null && (sets === null || !Number.isInteger(sets))) ||
      (exercise.reps != null && (reps === null || !Number.isInteger(reps))) ||
      (exercise.rir != null && rir === null)) return null;
    exercises.push({ sourceName, sourceExerciseId: text(exercise.id), mappingStatus: "unmapped", sets, reps,
      weightKg: weight === null ? null : unit === "lb" ? weight * 0.45359237 : weight, rir });
  }
  const durationMin = raw.durationMin == null ? null : optionalNumber(raw.durationMin, 0, 1440);
  const sessionRpe = raw.sessionRpe == null ? null : optionalNumber(raw.sessionRpe, 1, 10);
  if ((raw.durationMin != null && durationMin === null) || (raw.sessionRpe != null && sessionRpe === null)) return null;
  const completion = raw.completion === "completed" || raw.completion === "partial" ? raw.completion : "unknown";
  return { source, externalId, occurredAt, timezone: text(raw.timezone), durationMin, sessionRpe,
    completion, exercises, importedAt, decisionEligible: false };
}

export function normalizeWearableCandidate(source: DataSourceId, raw: WearableImportCandidate, importedAt: string): NormalizedWearableMeasurement | null {
  if (!DATA_SOURCES.some((item) => item.id === source && item.kind === "wearable")) return null;
  const externalId = text(raw.externalId);
  const measuredAt = date(raw.measuredAt);
  const value = finite(raw.value);
  const metric = text(raw.metric);
  const unit = text(raw.unit);
  const expected: Record<WearableMetric, "ms" | "bpm" | "h"> = {
    resting_heart_rate: "bpm", sleep_duration: "h", hrv_sdnn: "ms", hrv_rmssd: "ms",
  };
  if (!externalId || !measuredAt || !date(importedAt) || value === null || !metric || !(metric in expected)) return null;
  const typedMetric = metric as WearableMetric;
  if (unit !== expected[typedMetric] || value <= 0) return null;
  return { source, externalId, metric: typedMetric, value, unit: expected[typedMetric], measuredAt,
    device: text(raw.device), timezone: text(raw.timezone), method: text(raw.method),
    conditions: text(raw.conditions), importedAt,
    compatibility: typedMetric === "hrv_sdnn" ? "incompatible" : "requires_review", decisionEligible: false };
}

export function deduplicateImport<T extends { source: DataSourceId; externalId: string }>(records: T[], existingKeys: ReadonlySet<string>): ImportResult<T> {
  const seen = new Set(existingKeys);
  const result: ImportResult<T> = { accepted: [], rejected: [], duplicates: [] };
  for (const record of records) {
    if (!record.externalId) { result.rejected.push({ recordId: null, reason: "missing_external_id" }); continue; }
    const key = `${record.source}:${record.externalId}`;
    if (seen.has(key)) result.duplicates.push(key);
    else { seen.add(key); result.accepted.push(record); }
  }
  return result;
}
