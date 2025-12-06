# Scrum Plan – Team Breakdown & Schedule

## Teams & Roles
- **Squad A – Auth & Experience**: frontend+backend devs focused on auth/session, navbar, home/extra pages, responsive polish.
- **Squad B – Issues Core**: frontend+backend devs focused on reporting, listing, details, upvotes, boost, citizen dashboard.
- **Squad C – Ops & Admin**: frontend+backend devs focused on staff/admin workflows (assignments, status updates, admin dashboard).
- **Shared**: QA, Designer/UX, DevOps, PO, Scrum Master.

## Definition of Done (applies to all stories)
- Acceptance criteria met; role/permission enforced server-side.
- Responsive for mobile/tablet/desktop; toasts/alerts on CRUD/auth.
- Tests updated (unit/integration for server, integration/smoke for client as applicable); manual acceptance done.
- No lorem ipsum; env/config unaffected or updated; docs touched if behavior/setup changed.

## Ceremonies
- **Sprint Planning**: select vertical slices (FE+BE+QA) that fit capacity; clarify AC.
- **Daily Scrum**: blockers, dependencies (API contracts), handoffs.
- **Backlog Refinement**: tighten AC, size stories, identify test cases.
- **Review/Retro**: demo working increments; collect feedback; adjust process.

## Schedule (2 Sprints)
### Sprint 0 (Prep)
- Agree on design tokens, component patterns, a11y notes.
- Repo/CI setup (lint/build/test), envs, seed users, branch strategy, DoD confirmation.

### Sprint 1 (Core MVP)
- **Squad A**: Auth/session (signup/login/logout/me, PrivateRoute, navbar dropdown); Home shell (hero, latest resolved stub, features/how-it-works, footer, 404).
- **Squad B**: Report Issue (create pending/normal + timeline); All Issues with filters/search and boosted-first sort; Issue Details read-only + timeline; Upvote rules (no self/duplicate, redirect unauth).
- **Shared QA**: Run testing-plan subset for Sprint 1 slices; add/adjust automated tests; responsive spot-check on home/list/details.

### Sprint 2 (Ops, Boost, Polish)
- **Squad B**: Boost flow (mock payment → priority high, reorder, timeline); Edit/Delete pending (owner); citizen dashboard My Issues/Create.
- **Squad C**: Admin assignment (staff list, timeline entry); Status updates (admin/assigned staff with note, timeline); admin/staff dashboards.
- **Squad A**: Extra pages (Pricing/About), premium cues; responsiveness audit across nav/cards/dashboards; latest resolved live.
- **Shared QA**: Full testing-plan pass; add integration/server tests for boost/upvote/assign/status; e2e smoke if feasible.

## Story Ownership (by squad)
- **Squad A**: Auth & Session; Home; Navbar/Profile dropdown; Pricing/About; 404; responsiveness polish.
- **Squad B**: Report Issue; All Issues (filters/search/upvote/sort); Issue Details + timeline; Upvote; Boost; Edit/Delete pending; Citizen dashboard.
- **Squad C**: Staff Assignment (admin); Status Updates (admin/staff); Admin dashboard; Staff dashboard.
- **Shared**: QA (test plans, automation), DevOps (CI/CD, envs), UX (wireframes, tokens), PO (backlog/AC).

## Backlog Alignment
- See `docs/backlog.md` for stories/AC and `docs/iteration-plan.md` for stage goals; map Sprint 1 to MVP stories and Sprint 2 to polish/admin ops.
