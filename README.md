# CivicFix – Public Infrastructure Issue Reporting System

CivicFix is a citizen issue reporting platform with role-based dashboards for admins and staff, upvoting, boost payments (mocked), and full issue timelines. Built with React (Vite) + Tailwind/DaisyUI on the frontend and Express + MongoDB + JWT auth on the backend.

## Quick Info
- Live URL: **replace-with-deployed-url**
- Admin login: **admin@civicfix.com / Admin@123** (created via seed script)
- Staff login: **staff@civicfix.com / Staff@123**
- Citizen login: **citizen@civicfix.com / Citizen@123**

## Features (10+)
- Citizen issue reporting with photos and location
- Issue lifecycle: Pending → In-Progress → Resolved → Closed
- Upvotes (one per user; no self-upvote) with instant UI update
- Boost priority (100tk mock payment) + timeline entry; boosted issues float above normal
- Read-only timeline on details page with status, message, actor, timestamp
- Staff assignment by admins; staff/admin status updates with notes
- Auth persistence via httpOnly JWT cookie; private routes stay logged in across refresh
- Responsive layouts for home, all-issues, and dashboard (mobile/tablet/desktop)
- Sweet alert/toast notifications for auth and CRUD actions
- Filtering/search on All Issues (category/status/priority/text) using TanStack Query
- Role-aware dashboard views for citizen (my issues/create), staff (assigned/status updates), admin (assign/manage)
- Premium citizen messaging and pricing page; About page + custom 404

## Stack
- Frontend: Vite + React (JSX), React Router, TanStack Query, Tailwind CSS + DaisyUI, React Hot Toast/SweetAlert2, Axios
- Backend: Node.js, Express, MongoDB (Mongoose), JWT (httpOnly cookie), Zod validation, Helmet/CORS/Morgan, Bcrypt

## Setup
1) Clone repo, then install deps:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
2) Configure env vars:
   - `server/.env` (see `server/.env.example`)
   - `client/.env` (see `client/.env.example`)
3) Seed default users (creates admin/staff/citizen above):
   ```bash
   cd server
   npm run seed
   ```
4) (Optional) Seed sample issues + timelines:
   ```bash
   cd server
   npm run seed:issues
   ```
5) Run backend:
   ```bash
   cd server
   npm run dev
   ```
6) Run frontend:
   ```bash
   cd client
   npm run dev
   ```

## API Notes
- Base URL: `http://localhost:5000/api`
- Auth: `POST /auth/signup`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`
- Issues: `GET /issues` (filters: category/status/priority/search/createdBy/assignedTo), `POST /issues`, `GET /issues/:id`, `PATCH /issues/:id` (owner+pending), `DELETE /issues/:id` (owner), `POST /issues/:id/assign` (admin), `POST /issues/:id/status` (admin/staff), `POST /issues/:id/boost`, `POST /issues/:id/upvote`, `GET /issues/:id/timeline`, `GET /issues/latest/resolved`

## Environment Variables
- **Server** (`server/.env`):
  - `PORT` (default 5000)
  - `MONGODB_URI`
  - `JWT_SECRET`
  - `CLIENT_URL` (e.g., http://localhost:5173)
  - `COOKIE_NAME` (default `token`)
- **Client** (`client/.env`):
  - `VITE_API_URL` (e.g., http://localhost:5000/api)

## Scripts
- Server: `npm run dev` (nodemon), `npm start`, `npm run seed`, `npm run seed:issues`, `npm test`
- Client: `npm run dev`, `npm run build`, `npm run preview`

## Notes
- Boost payment is mocked (auto-success, 100tk) and logged with a timeline entry.
- Upvotes, edits, deletes, boost, and status changes all use React Query mutations with UI refresh.
- All private routes require auth; `/issue/:id` is protected.
