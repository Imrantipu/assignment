# Environment Configuration

## Server (`server/.env`)
- `PORT` – default 5000.
- `MONGODB_URI` – Mongo connection string.
- `JWT_SECRET` – secret for signing JWTs.
- `CLIENT_URL` – frontend origin (e.g., http://localhost:5173).
- `COOKIE_NAME` – auth cookie name (default `token`).

Example: see `server/.env.example`.

## Client (`client/.env`)
- `VITE_API_URL` – API base URL (e.g., http://localhost:5000/api).

Example: see `client/.env.example`.

## Secrets Handling
- Do not commit `.env` files.
- Use environment-specific values for dev/stage/prod.
- If adding a real payment gateway, include keys here and keep them out of client bundle.
