# Deploy & Rollback Runbook

## Pre-Deploy Checklist
- CI green (lint/build/test client + server).
- Env vars set for target (PORT, MONGODB_URI, JWT_SECRET, CLIENT_URL, COOKIE_NAME, VITE_API_URL).
- CORS/cookie settings match prod domain/HTTPS; NODE_ENV=production on server.
- Seed admin/staff/citizen accounts present (run `npm run seed` if missing); optional `npm run seed:issues`.
- Release checklist reviewed; staging smoke tests passed.

## Deploy Steps (example)
1) Build client: `npm run build` in `/client`; upload artifacts to host (e.g., Netlify/Vercel or static bucket).
2) Deploy server: `npm start` or platform deploy with env vars set; ensure Mongo reachable.
3) Verify `/health` returns OK; check logs for errors.
4) Point frontend to server API (`VITE_API_URL`) and ensure CORS/cookies working.

## Post-Deploy Smoke
- Auth: login/signup/logout; refresh preserves session.
- Issue CRUD: create/edit pending/delete; timeline updates.
- Upvote: unauth redirect; no self/duplicate; count updates.
- Boost: sets priority high; timeline entry; boosted items float to top.
- Assignment/status (admin/staff): assign staff; update status with note; timeline updates.
- Responsive sanity: navbar/list/details/dashboard.
- Notifications fire for auth/CRUD; 404 works.

## Rollback
- If deploy fails or smoke fails:
  - Revert to previous server build/version.
  - Restore previous client build.
  - If migrations ran, restore DB from snapshot/backup.
  - Validate `/health` and rerun smoke.

## Monitoring
- Watch logs for 5xx/auth errors (Pino).
- Uptime checks on `/health`.
- Plan to integrate error tracking/metrics (see `observability.md`).
