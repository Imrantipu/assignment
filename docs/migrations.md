# Data Migration Strategy

## Current State
- Mongoose models (`User`, `Issue`, `Upvote`, `TimelineEntry`, `PaymentLog`) with indexes (text on Issue; unique on Upvote issue+user).
- Seeds: users (`npm run seed`) and sample issues/timelines (`npm run seed:issues`).

## Approach
- Prefer backwards-compatible changes; avoid destructive updates during sprints.
- For schema changes:
  - Additive first (new fields with defaults), then backfill if needed.
  - Guard code for missing fields.
  - Add indexes via migrations and monitor impact.
- Maintain a migration script folder if future changes require data transforms.

## Suggested Tooling
- Lightweight: custom node scripts under `scripts/` with idempotent guards.
- Heavier: use a migration library (e.g., migrate-mongo) if churn increases.

## Operational Notes
- Always backup or snapshot DB before destructive changes.
- Test migrations on staging with production-like data.
- Measure index creation time and impact; schedule off-peak if needed.
- Rollback plan for each migration (drop new fields/indexes or restore snapshot).
