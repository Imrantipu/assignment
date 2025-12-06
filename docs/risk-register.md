# Risk Register (Initial)

| Risk | Impact | Likelihood | Mitigation |
| --- | --- | --- | --- |
| Auth persistence breaks on refresh | High | Medium | `/auth/me` coverage; integration tests; release smoke. |
| Upvote rules violated (self/duplicate) | Medium | Medium | Server checks; tests; UI guards. |
| Boost not updating priority/timeline/sort | Medium | Medium | Tests; manual check; reorder logic. |
| Timeline missing entries on key actions | Medium | Medium | Audit timeline creation; tests for create/assign/status/boost. |
| CORS/cookie misconfig in prod | High | Medium | Release checklist; stage validation; env review. |
| Responsive/dashboard UX issues on mobile | Medium | Medium | Responsiveness audit; acceptance criteria; UI QA. |
| Secrets exposure via repo/config | High | Low | Env vars only; reviews; repo scan if available. |
| DB/index performance issues at scale | Medium | Low | Index review; monitor; load test if growth. |
| Payment flow expectations (mock vs real) | Medium | Medium | Clearly document mock; plan gateway integration if required. |
| Insufficient monitoring/alerts | High | Medium | Implement observability plan; uptime checks; error tracking. |
