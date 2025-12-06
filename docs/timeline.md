# Project Timeline (Example Dates)

- **Start Date**: 2025-01-06 (Monday)

## Milestones
- **M0 – Setup & Alignment**: Jan 6–7
- **M1 – Core MVP Slices**: Jan 13 (end of Week 1)
- **M2 – Full Workflows & Polish**: Jan 20 (end of Week 2)
- **M3 – Hardening & Staging Sign-off**: Jan 22 (mid Week 3)
- **M4 – Production Release**: Jan 24 (end of Week 3)

## Owners (Example)
- **Squad A (Auth/UX)**: Lead Dev A, FE Dev A, Designer, QA A
- **Squad B (Issues Core)**: Lead Dev B, FE/BE Dev B, QA B
- **Squad C (Ops/Admin)**: Lead Dev C, FE/BE Dev C, QA C
- **Shared**: DevOps, PO, Scrum Master

## Phase Breakdown

### M0 (Jan 6–7)
- Confirm scope/AC/DoD and ceremonies.
- Lock design tokens/components/wireframes.
- CI setup (lint/build/test), envs, CORS/cookies, seed users.
- Align API contract/data model; size backlog.

### M1 (Week 1, target Jan 13)
- Squad A: Auth/session (signup/login/logout/me), PrivateRoute, navbar/profile dropdown, Home shell (hero, features, how-it-works, latest resolved stub), 404.
- Squad B: Report issue (create pending/normal + timeline), All Issues (filters/search, boosted-first sort), Issue Details read-only + timeline, Upvote rules (no self/duplicate; redirect unauth).
- QA: Smoke Sprint 1 slices; update automated tests; responsive check (home/list/details).
- Exit: CI green; AC met for M1 stories.

### M2 (Week 2, target Jan 20)
- Squad B: Boost flow (mock payment → high, reorder, timeline), Edit/Delete pending (owner), Citizen dashboard (My Issues/Create).
- Squad C: Admin assignment (staff list, timeline entry), Status updates (admin/assigned staff with note, timeline), Admin/Staff dashboards.
- Squad A: Pricing/About pages, premium cues; latest resolved live; responsiveness audit (nav/cards/dashboards).
- QA: Full testing-plan pass; expand server integration tests (boost/upvote/assign/status); add e2e smoke if feasible.
- Exit: Feature-complete per spec; docs/README updated (pending live URL).

### M3 (Week 3 mid, target Jan 22)
- Fix QA defects; stabilize.
- DevOps: Stage env with prod-like CORS/cookies; run release checklist.
- QA/Leads: Regression (testing plan + automated); validate seeded demo data.
- Exit: Stage sign-off.

### M4 (Week 3 end, target Jan 24)
- DevOps: Deploy prod; post-deploy smoke (auth persistence, CRUD, upvote, boost, assignment/status, timeline, responsive nav).
- Leads/PO: Update README with live URL/admin creds; confirm monitoring/logs; rollback ready.
- Retro/Close: Capture learnings, tech debt, next-iteration ideas (real payments, comments, analytics).
