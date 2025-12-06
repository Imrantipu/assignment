# Architecture & Tech Decisions

## Frontend
- Vite + React (JSX), React Router, TanStack Query for data fetching/mutations, Axios (`withCredentials`), Tailwind CSS + DaisyUI custom theme, React Hot Toast/SweetAlert2 for notifications.
- Auth persistence via `/auth/me`; JWT cookie handled by axios with credentials.
- PrivateRoute waits for auth query; role-aware dashboard links.
- State: keep server state in React Query; minimal local component state for forms/filters.
- Responsiveness: Tailwind breakpoints; flex/grid layouts for cards/dashboards.

## Backend
- Node + Express; MongoDB (Mongoose).
- JWT auth; tokens set as httpOnly cookie (`COOKIE_NAME`); sameSite=lax; secure in prod.
- Middlewares: cors (credentials, CLIENT_URL), helmet, morgan, cookie-parser, JSON body limit 5mb.
- Validation: zod schemas for auth/issue payloads.
- Controllers organized by domain; async handler for errors; centralized error/not-found middleware.
- Timeline helper to append immutable entries on key actions.

## Sorting & Priority
- Issue lists sorted with priority=high first, then recency (createdAt/updatedAt).
- Status ordering for display: pending → in-progress → resolved → closed.

## Payments (Boost)
- Mocked payment (100tk) sets priority=high, writes PaymentLog, adds timeline entry. Swap with real gateway if needed behind same endpoint.

## Security
- No secrets in repo; use env files.
- Passwords hashed (bcrypt).
- Access control checks: owner for edit/delete/boost; admin/staff for assignment/status changes; upvote guard against self/duplicate.
- CORS restricted to client origin; cookies httpOnly.

## Folder Structure (current)
- **server**: `src/config`, `models`, `controllers`, `routes`, `middleware`, `validators`, `utils`, `seed.js`.
- **client**: `src/api`, `providers`, `hooks`, `components`, `layouts`, `routes`, `pages` (Home, AllIssues, IssueDetails, Auth, Dashboard by role, Pricing, About, NotFound), `index.css`.

## Extensibility Notes
- Replace mock payment in `POST /issues/:id/boost` with gateway integration (keep timeline creation).
- Add comments/attachments to issues via new model + endpoint; reuse timeline display patterns.
- Add rate limiting/throttling middleware if needed for production.
