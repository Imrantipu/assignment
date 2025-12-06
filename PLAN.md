# Build Plan – Public Infrastructure Issue Reporting System

## Stack & Base Setup
- Frontend: Vite + React (JSX), React Router, TanStack Query, Tailwind + DaisyUI, SweetAlert2/React Hot Toast, Axios client (`withCredentials`), custom theme.
- Backend: Node + Express, MongoDB (Mongoose), JWT auth via httpOnly cookies, CORS with credentials, dotenv, validation (zod/joi), helmet/morgan, cookie-parser.

## Phase 1 – Scaffold
1) Backend skeleton: connect DB, env loader, Express app, middlewares, route mounts, error/not-found handlers, JWT auth middleware, role guard helper.  
2) Frontend skeleton: tailwind/daisyui config, `QueryProvider`, axios instance, router layouts (Main/Dashboard), core routes (Home, All Issues, Issue Details-private, Dashboard-private, Login, Signup, 404), shared Navbar/Footer/Spinner placeholders.

## Phase 2 – Backend Features
1) Auth routes: signup/login/logout/me; set access token in httpOnly cookie; password hash; `/auth/me` for persistence.  
2) Models: User (role citizen/admin/staff, premium flag), Issue (status pending→in-progress→resolved→closed, priority normal/high, photos[], location), Upvote (unique user+issue), TimelineEntry, PaymentLog (mock).  
3) Issue routes: create/read/update/delete (owner + pending for edit), filters/search (category/status/priority/text), boosted (priority=high) sorted first, latest resolved list.  
4) Staff/admin actions: assign staff, change status with message, close/reject.  
5) Upvote route: logged-in only, not owner, one per user; increments count and returns updated issue/upvoteCount.  
6) Boost route: owner-only; mock payment 100tk; sets priority high, records payment + timeline entry.  
7) Timeline route: read-only list (latest first); helper to append entries on create/assign/status/boost/reject/close.

## Phase 3 – Frontend Features
1) Auth pages: login/signup forms with toasts; persist session via `/auth/me`; PrivateRoute waits for auth.  
2) Home: hero/banner, latest resolved issues (≥6, status-sorted), features, how-it-works, two extra sections, footer.  
3) All Issues: cards (image, title, category, status badge, priority badge, location, upvote btn/count, view details); filters (category/status/priority), search; boosted/high issues pinned above normal; upvote rules enforced (redirect to login if unauth).  
4) Issue Details (private): full info, timeline vertical/stepper (latest first, colored status badges); staff info; actions—Edit (owner+pending), Delete (owner), Boost (if not high, runs payment mock), optimistic/refresh on success.  
5) Dashboard (private, role-aware): citizens (my issues, create/edit), staff (assigned issues, status updates), admin (assign staff, manage statuses/users); responsive layout.  
6) Extra pages: Pricing/Premium (priority support), About/Contact; 404 page with back-to-home.  
7) Notifications: sweet alert/toasts for auth and all CRUD; responsive UI across mobile/tablet/desktop.

## Phase 4 – Docs & Delivery
1) README: site name, admin email/password, live URL, ≥10 feature bullets, setup/run steps, env vars.  
2) Seed/support: optional seed for admin/staff/citizen and sample issues.  
3) Quick checks: lint/basic tests if available; manual verification of key flows (auth persistence, filters, upvote, boost, timeline).  
4) Commit cadence: ≥20 meaningful client commits, ≥12 server commits.
