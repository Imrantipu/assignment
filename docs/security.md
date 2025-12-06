# Security & Privacy Notes

## Auth & Sessions
- JWT in httpOnly cookie; sameSite=lax; secure in production; short-lived access tokens; `/auth/me` to hydrate on refresh.
- Enforce role/ownership on server: owner for edit/delete/boost; admin/staff for assign/status; block self-upvote/duplicates.

## Input & Data
- Validate payloads (zod) for auth/issue/status/assign.
- Limit JSON body size (5mb) and images to URLs unless adding upload flow.
- No secrets in repo; use env vars.
- Apply rate limiting (in app) to reduce abuse.

## Transport & CORS
- HTTPS in prod; CORS restricted to client origin with credentials; cookies httpOnly.

## Storage
- Passwords hashed (bcrypt).
- Consider data retention policies and PII minimization; back up DB; plan restores.

## Logging/Monitoring
- Centralize error handling; log auth errors cautiously (avoid secrets).
- Add error tracking/metrics in prod (see `observability.md`).

## Future Hardening
- Add rate limiting per-route tuning; add captcha/throttling on auth if abuse is observed.
- Add request IDs; structured logs; audit trails for admin actions if needed.
