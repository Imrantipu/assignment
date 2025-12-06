# API Contract (REST)
Base URL: `/api`

## Auth
- `POST /auth/signup` – body: { name, email, password, role?, photo?, premium? } → sets httpOnly cookie; returns user.
- `POST /auth/login` – body: { email, password } → sets cookie; returns user.
- `POST /auth/logout` – clears cookie.
- `GET /auth/me` – auth required; returns user.

## Users
- `GET /users/:id` – auth required; returns profile.
- `GET /users/staff` – admin only; list staff.

## Issues
- `GET /issues` – query: category?, status?, priority?, search?, createdBy?, assignedTo?, limit?, page?; returns issues sorted with priority high first.
- `GET /issues/latest/resolved` – returns ≥6 latest resolved (priority-aware).
- `GET /issues/:id` – auth required; returns issue details.
- `GET /issues/:id/timeline` – auth required; returns timeline (latest first).
- `POST /issues` – auth required; body: { title, description, category, priority?, location?, photos? } → create issue, add timeline entry.
- `PATCH /issues/:id` – auth required, owner + pending only; body: any editable fields → add timeline entry.
- `DELETE /issues/:id` – auth required, owner; deletes issue/upvotes/timeline.
- `POST /issues/:id/assign` – admin; body: { staffId } → set assignedTo; add timeline entry.
- `POST /issues/:id/status` – admin or assigned staff; body: { status, message } → update status; add timeline entry.
- `POST /issues/:id/boost` – owner; mock payment 100tk → set priority=high; add payment log + timeline entry.

## Upvotes
- `POST /issues/:id/upvote` – auth required; not owner; one per user; increments upvoteCount and returns new count.

## Error Shape
- `{ success: false, message: string }` with proper HTTP status (400/401/403/404/500).
