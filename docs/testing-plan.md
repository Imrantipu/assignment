# Testing Plan

## Manual Acceptance (core flows)
- Auth: signup/login/logout; refresh preserves session; unauthorized routes redirect.
- Issue CRUD: create issue (with photo/location); edit pending issue (owner); delete issue (owner).
- Filters/search: All Issues filters (category/status/priority) and search combine correctly; boosted issues surface above normal.
- Upvote: unauthenticated redirects to login; cannot upvote own issue; one upvote per user; count updates instantly.
- Boost: boost pending/normal issue sets priority=high; timeline entry created; boosted issues reorder above normal.
- Status flow: admin/staff can set pending → in-progress → resolved → closed; timeline entries created.
- Assignment: admin assigns staff; staff sees assigned list; updates status with notes.
- Timeline: shows entries latest-first; read-only; badges match statuses.
- Dashboard: citizen (my issues/create/edit pending/delete), staff (assigned/status updates), admin (assign/manage).
- Responsiveness: navbar, cards, dashboard layouts on mobile/tablet/desktop.
- Notifications: toasts/alerts fire on auth and CRUD actions.
- 404: renders with back-to-home CTA.

## Automated Suggestions
- Unit: helpers (timeline creation), validators (auth/issue), role guards.
- Integration (server): auth endpoints (signup/login/me), issue CRUD permissions, upvote rules, boost flow status/priority updates.
- Integration (client): hooks (useAuth fetch/me), critical pages rendering with mocked API, mutations updating React Query cache (upvote/boost).
- e2e (optional): Cypress/Playwright for happy-path flows (auth, create issue, upvote, boost, status change).

## Data/Fixtures
- Seed users: admin@civicfix.com/Admin@123, staff@civicfix.com/Staff@123, citizen@civicfix.com/Citizen@123.
- Seed issues: add a few sample issues covering each category/status if writing integration/e2e tests.

## Regression Watchlist
- Auth persistence breakage on refresh.
- Upvote duplication or self-upvote allowed.
- Edit allowed when status ≠ pending.
- Boost not updating priority/timeline or sort order.
- Missing timeline entries on assignment/status/boost.
- Filters/search not reflecting query changes in UI.
