# Iteration Plan (Two-Stage)

## Stage 1 – Foundations & Core Flows (MVP)
**Objectives**: Auth persistence, issue lifecycle basics, upvote/boost, core pages responsive.
1) Env/setup: configure .env, install deps, ensure DB connection, CORS/cookies set.
2) Auth: signup/login/logout/me; PrivateRoute guard; navbar dropdown wired.
3) Issue CRUD: create/read/update/delete (owner+pending); validation; timelines on create/edit.
4) Listing/Search/Filters: All Issues page with category/status/priority/search; boosted/high sorted first.
5) Issue Details: private page with timeline display, status/priority badges, assigned staff info.
6) Upvote: enforce rules; optimistic UI update.
7) Boost: mock payment; set priority high; timeline entry; reorder list.
8) Home: hero, latest resolved (>=6), features, how-it-works, extra sections; footer; 404 page.
9) Dashboard skeleton: role-aware links; citizen My Issues/Create; staff Assigned; admin Manage list.
10) Notifications: toast/sweet alert for auth/CRUD; responsiveness check on key pages.

## Stage 2 – Admin/Staff Ops, Polish & Docs
**Objectives**: Full role workflows, QA, docs, readiness for deploy.
1) Staff assignment (admin): staff list + assign endpoint; timeline entry.
2) Status updates (admin/staff): form + transitions + timeline logging.
3) Premium cues: badges/copy on Pricing/About; optional sort hints for premium users.
4) Responsiveness audit: navbar/dashboards/cards on mobile/tablet/desktop; fix layout issues.
5) Testing pass: manual acceptance (see testing-plan); add/adjust automated tests if applicable.
6) README/docs: live URL, admin creds, feature bullets, env notes; ensure docs align with final behavior.
7) Release prep: build client, start server in prod mode, smoke tests, deploy/rollback plan, seed prod accounts.
