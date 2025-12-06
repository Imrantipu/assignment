# Step-by-Step Guide – Public Infrastructure Issue Reporting (B12-A11)

This guide follows the requirements in `B12-A11_category-06.docx.md`. Use it to build the project yourself.

## Phase 1 – Foundations
1) **Clone & structure**: Create `server` and `client` folders. Initialize npm in each.
2) **Envs**: Copy `.env.example` to `.env` in both `server` and `client`. Fill `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `VITE_API_URL`. Keep secrets out of repo.
3) **Install deps**:
   - Server: express, mongoose, dotenv, cors, helmet, morgan, cookie-parser, bcryptjs, jsonwebtoken, zod, express-rate-limit, pino/pino-http; dev: nodemon, vitest, supertest, mongodb-memory-server.
   - Client: React (Vite/JSX), react-router-dom, @tanstack/react-query, axios, tailwindcss, daisyui, sweetalert2 or react-hot-toast, @heroicons/react, clsx.
4) **Git/commits**: Plan for ≥20 meaningful client commits and ≥12 server commits. Use feature branches if possible.

## Phase 2 – Backend Build (Express/Mongo)
1) **Config**: `src/config/env.js` (load env), `src/config/db.js` (connect Mongo).
2) **Models**: User (role/premium), Issue (status, priority, photos, location, createdBy, assignedTo, upvoteCount), Upvote (unique issue+user), TimelineEntry, PaymentLog (mock).
3) **Middleware**: CORS (CLIENT_URL, credentials), helmet, rate limit, pino-http logging, cookie-parser, JSON limit 5mb, auth (JWT from httpOnly cookie), role guard, error handler, not-found.
4) **Validators**: zod for auth and issue payloads (create/update/status/assign).
5) **Controllers/Routes** (under `/api`):
   - Auth: signup/login/logout/me (set JWT cookie).
   - Issues: list (filters category/status/priority/search/createdBy/assignedTo; boosted/high first), latest resolved (≥6), get by id (auth), timeline (auth), create (owner + timeline), update (owner+pending + timeline), delete (owner; cleanup upvotes/timeline), assign staff (admin + timeline), status update (admin/assigned staff + timeline), boost (owner; mock payment 100tk → priority high + timeline), upvote (logged-in, not owner, one per user; increment count).
   - Users: get staff (admin), user profile (auth).
6) **Timeline**: add entries on create, assign, status change, boost, reject/close, edit.
7) **Tests (minimal)**: vitest + supertest with MongoMemoryServer for signup cookie, issue create, upvote rules (no self/duplicate).
8) **Seeds**: `npm run seed` for admin/staff/citizen; optional `seed:issues` with sample issues/timelines.

## Phase 3 – Frontend Build (Vite React JSX)
1) **Tailwind/DaisyUI**: configure custom theme; ensure responsive defaults.
2) **Core setup**: axios client (`withCredentials`), QueryProvider (React Query), Router (createBrowserRouter), layouts (Main, Dashboard), PrivateRoute that waits on `/auth/me`.
3) **Auth flow**: login/signup pages with toasts; `/auth/me` query hydrates user; navbar shows profile pic dropdown (name, Dashboard, Logout); private routes persist login.
4) **Pages**:
   - Home: hero/slider, latest resolved (≥6), features, how-it-works, two extra sections, premium CTA, footer.
   - All Issues: cards with image/title/category/status badge/priority badge/location/upvote+count/view details; filters (category/status/priority); search; boosted/high sorted above normal.
   - Issue Details (private): full info, timeline (latest-first, read-only, colored status badges), staff info; actions—Edit (owner+pending), Delete (owner), Boost (owner if not high; 100tk mock).
   - Dashboards: citizen (My Issues, Create/Edit pending, Delete), staff (Assigned, Status Updates), admin (Assign staff, Manage issues/status).
   - Extra pages: Pricing/Premium and About/Contact; 404 with back-to-home.
5) **Upvote UX**: unauth → redirect to login; block self-upvote; one per user; update UI instantly (optimistic or setQueryData).
6) **Boost UX**: button gated when not high; mock payment success → priority high; refetch/optimistic; show toast.
7) **Notifications**: use sweet alerts/toasts for auth and all CRUD actions (no browser alerts).
8) **Responsive**: test navbar collapse, card grids, dashboards on mobile/tablet/desktop.

## Phase 4 – QA & Compliance with Requirements
1) **Check against spec** (`B12-A11_category-06.docx.md`):
   - TanStack Query used for all data fetching.
   - No lorem ipsum.
   - Sweet alert/toast on login/signup/CRUD.
   - Private routes stay logged in after refresh.
   - Boosted issues stay above normal in lists.
   - Timeline present, read-only, latest-first, badges colored; entries on create/assign/status/boost/close/reject.
   - Upvote rules enforced (no self, one per user, unauth redirects).
   - Home sections (hero, latest resolved ≥6, features, how-it-works, extra 2, footer), 404 with CTA.
   - All Issues filters/search present.
   - Issue Details actions gated by owner/status.
   - Dashboards responsive and role-aware.
   - Premium citizens get priority support messaging.
2) **Manual test checklist**: auth persistence; issue CRUD; filters/search; upvote/boost rules; assignment/status updates; timeline entries; responsiveness; notifications; 404.
3) **Automated**: run `npm test` (server) after install; add client tests if desired.

## Phase 5 – Docs & Delivery
1) **README**: include site name, admin email/password, live URL, ≥10 feature bullets, setup/run steps, env notes, scripts.
2) **Update docs** if behavior changes: API, data model, workflow, release checklist.
3) **Commits**: ensure ≥20 meaningful client and ≥12 server commits; avoid giant commits.
4) **Deploy**: set envs for prod; run seeds; smoke test post-deploy (auth, CRUD, upvote, boost, assign/status, timeline, responsiveness, notifications).
