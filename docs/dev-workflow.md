# Development Workflow

## Branching & Commits
- Use feature branches (e.g., `feature/auth`, `feature/issues-list`).
- Commit often with meaningful messages; targets: ≥20 client commits, ≥12 server commits.
- Avoid mixing unrelated changes in one commit.

## Code Style & Quality
- Tailwind/DaisyUI for UI; keep classNames concise and consistent with theme.
- React Query for all data fetching/mutations; prefer optimistic updates where safe.
- Keep secrets out of code; use env vars.
- Add brief comments only when logic is non-obvious.

## PR/Review Checklist
- Does it break auth persistence or private routes?
- Are owner/role permissions enforced server-side?
- Do upvotes/boost respect rules (no self/duplicate; high priority pinned)?
- Are timelines updated for create/assign/status/boost/delete where relevant?
- Are queries invalidated/updated in React Query after mutations?
- Is UI responsive (mobile/tablet/desktop) for the touched areas?
- Notifications: toast/sweet alerts for auth + CRUD.

## Local Dev Commands
- Server: `npm run dev` (port 5000), `npm run seed` for default users.
- Client: `npm run dev` (port 5173).
- Build: server `npm start`; client `npm run build`.

## Testing Expectations
- Add/maintain unit/integration tests where applicable (see testing-plan).
- Manual smoke on key flows before merge (see release checklist).

## Git Hygiene
- Never commit `.env` or secrets.
- Avoid reverting user changes outside your scope.
- Keep README/docs updated if behavior or setup changes.*** End Patch
