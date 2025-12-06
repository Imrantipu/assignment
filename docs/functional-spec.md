# Functional Specification

## Authentication & Sessions
- JWT stored in httpOnly cookie; `/auth/me` to hydrate user on refresh.
- Private routes gated; auth persistence across refresh.
- Roles: `citizen`, `premium` (flag), `staff`, `admin`.

## Pages & Flows
- **Home**: navbar with profile dropdown; hero; latest resolved (≥6); features; how-it-works; two extra sections; footer.
- **All Issues**: list cards with image/title/category/status badge/priority badge/location/upvote + count/view details. Filters: category/status/priority. Search bar. Boosted/high issues stay above normal.
- **Issue Details (private)**: full info; timeline (read-only, latest first); staff info; actions—Edit (owner + pending), Delete (owner), Boost (owner if not high; 100tk mock payment).
- **Dashboards (private)**:
  - Citizen: My Issues, Create/Edit pending, Delete own.
  - Staff: Assigned issues, status updates with notes.
  - Admin: Assign staff, update status/close, view/manage issues/users.
- **Extras**: Pricing/Premium page; About/Contact page; 404 page with back-to-home.

## Issues & Status
- Lifecycle: `pending → in-progress → resolved → closed`.
- Priority: `normal`, `high` (boost sets to high).
- Sorting: boosted/high first, then recency.

## Upvotes
- Logged-in only; redirect unauthenticated to login.
- One per user per issue; cannot upvote own issue.
- Counts shown on cards and details; instant UI update on success.

## Boost (Payment)
- Triggered by owner if priority ≠ high.
- Amount: 100tk. Mock payment success (unless real gateway added).
- On success: set priority=high; add timeline entry; boosted issues surface above normal.

## Timeline
- Read-only; latest first; vertical/stepper UI with colored status badges.
- Fields: status, message/note, updatedBy (role/id/name), date/time.
- Created on: issue creation, staff assignment, status change, boost payment, admin rejection, issue closure.

## Data Fetching & Notifications
- All fetch/mutations via TanStack Query; use invalidation/optimistic updates as needed.
- Notifications via sweet alert/toast for auth and CRUD; no browser alerts.

## Content & UX
- No lorem ipsum. Use meaningful copy.
- Responsive for mobile/tablet/desktop (including dashboard).
