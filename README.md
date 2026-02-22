# Phase 11 Test App

Minimal Node app used for **RunGuard Phase 11 — Local System Validation**. It provides a test repository with five distinct error sites so the full pipeline (ingest → grouping → repro → PR) can be validated locally.

## Layout

| File | Error | Purpose |
|------|--------|--------|
| `src/server.js` | ReferenceError | Entry / server |
| `src/api/orders.js` | TypeError | API layer |
| `src/lib/db.js` | ConnectionError | DB layer |
| `src/utils/parse.js` | SyntaxError (JSON.parse) | Utils |
| `src/worker/job.js` | TimeoutError | Worker |

## Usage

- **Local validation**: Use the ingest payloads in `scripts/phase11-top5-errors.js` (stacks reference these paths). Connect a repo with the same structure or use `org/repo` that resolves in your environment; with `DRY_RUN_GITHUB=true` no real GitHub access is needed.
- **Run the app** (optional): `npm start` — will throw immediately from `server.js`.

## runguard.yml

Included so that onboarding and pipeline validation can test config parsing and PR behavior (labels, draft_by_default, notifications).
