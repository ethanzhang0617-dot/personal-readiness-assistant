# V1.5.1 — Data Integration Foundation & Chinese Localization

## Scope

- Added **Data Connections** under Profile. Xunji, Apple Health (including the Apple Watch path) and Garmin Connect all show **Coming soon**. No authorization, sync, import history, credentials or last-sync timestamp is fabricated.
- Added **Import from Xunji** beside recent training sessions and **Sync Wearable Data** beside the check-in physiology inputs. Both open the Data Connections explanation; neither writes to existing records.
- Added `frontend/lib/data-integrations.ts`: source registry, future adapter contracts, normalized training and wearable candidates, validation, source-aware deduplication, result and status types. This is an isolated boundary; it is not wired into `SessionRow`, `DailyRow`, readiness or the API.
- Renamed visible navigation to **AI Coach / AI教练** and **Trends / 趋势** without changing routes. Reviewed Chinese labels, prompts, form text, states, data wording and new connection copy while preserving scientific uncertainty.

## Mapping and scientific boundary

Provider schemas and permissions have not been verified. The candidate fields in the TypeScript interfaces represent what this product might need, **not** what Xunji, Apple Health or Garmin promise to supply. Missing RPE/RIR stays `null`, weight units are checked before conversion, and unmapped exercises keep their source name. Duplicates use `source:externalId`; future conflicts with manual records require a user review before persistence.

Wearable measurements retain source, ID, device, method, conditions, time and unit. An `hrv_sdnn` sample is marked `incompatible`, while even an `hrv_rmssd` sample remains `requires_review`. Every normalized external item has `decisionEligible: false`. No external HRV reaches the current RMSSD/lnRMSSD readiness calculation. A future real connection needs an authorized provider contract, verified field semantics, quality checks, a consent and disconnect flow, and a reviewed save step.

## Localization guidance

Write Chinese product copy for the user action and context; avoid word-for-word English sentence structure. Keep scientific terms precise and uncertainty intact. Review zh-CN and en-US separately on phone and desktop, including navigation, inputs, states, chart labels, and overflow. The underlying English identifiers and training decision logic remain stable.

## Verification

Run `pnpm typecheck`, `pnpm lint`, `pnpm check:data`, `pnpm check:store`, `pnpm check:agent`, `pnpm build` from `frontend`, plus the applicable Python suite from the repository root. Browser QA and production status must be recorded from actual runs, not inferred from this note.

On 2026-12-05, the local run passed TypeScript, ESLint, a production build, 7/7 data checks, 17/17 store checks, 17/17 Agent visibility checks and 287/287 Python tests. Browser runs checked six pages in each of mobile/desktop × zh-CN/en-US, with no horizontal overflow or page errors. Separate interaction checks covered import/sync explanation links, language persistence after reload, a Chinese Coach answer, and synthetic Profile, check-in, training-log and Trends flows. Production verification is tracked separately after deployment.
