# Observability Plan

## Logging
- Structured logs (JSON) recommended for production; include request id, user id (if available), route, status, duration.
- Keep morgan for access logs; add log level for errors/warnings.
- Centralize error handling (already in middleware) and ensure stack traces in dev, redacted in prod.

## Metrics (suggested)
- HTTP request rate, latency, error rate.
- Auth failures/success.
- Upvote/boost attempts and failures.
- DB latency/connection pool stats.

## Traces (optional)
- Trace request lifecycles for slow endpoints (issues list, boost, status updates).

## Alerts (suggested)
- Elevated 5xx rate.
- Auth failures spike.
- DB connection errors.

## Tools (pick per stack)
- Logging: Pino (added) or platform-provided.
- Error tracking: Sentry/Rollbar/etc. (hook into errorTracker middleware).
- Metrics: Prometheus/Grafana or platform metrics; add `/health` (present) and optional `/metrics`.

## Actions
- Add request id middleware if platform lacks it.
- Add error tracking client in errorHandler for prod.
- Configure monitoring on prod/stage endpoints; uptime checks on `/health`.
