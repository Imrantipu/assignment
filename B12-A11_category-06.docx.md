# Public Infrastructure Issue Reporting System — Requirements

## Purpose
Deliver a polished, responsive web application where citizens report public infrastructure issues (streetlights, potholes, water leakage, garbage, footpaths, etc.) and government staff/admins manage, verify, and resolve them. The experience must feel production-ready, transparent, and efficient.

## Roles
- **Citizen**: report issues, track status, upvote, boost priority (paid), edit/delete own pending issues.
- **Staff**: manage assigned issues, update status with notes.
- **Admin**: review issues, assign staff, change status, close/reject, oversee users.
- **Premium Citizen**: same as citizen with priority support/visibility.

## Core Outcomes
- Centralized reporting with clear lifecycle: **Pending → In-Progress → Resolved → Closed**.
- Real-time transparency via timelines and status badges.
- Engagement via upvotes; urgency via paid boosting.
- Mobile/tablet/desktop responsiveness, including dashboards.
- Auth persistence across refresh for private routes.

## Functional Requirements
### Authentication & Sessions
- Login/signup/logout; store JWT in httpOnly cookie.
- `/auth/me` (or equivalent) to hydrate user on refresh; private routes stay logged in.
- Hide Firebase/Mongo/other secrets via environment variables.

### Home Page
- Navbar: logo/name; menu (Home, All Issues, two extra pages). When logged in, show profile picture; clicking opens dropdown (user name, Dashboard, Logout).
- Banner/slider with standout visual design.
- Latest Resolved Issues section: show at least 6 cards sorted by status, each linking to details.
- Features section, How-it-works section, two extra sections of your choice, footer.
- 404 page with CTA to return home.

### All Issues (/all-issues)
- Card view per issue: image, title, category, status badge, priority badge (High/Normal), location, upvote button/count, view details.
- Filtering: category, status, priority. Search bar.
- Sorting: boosted/high-priority issues stay above normal.

### Upvotes
- Logged-in users only; redirect unauthenticated to login.
- One upvote per user per issue; cannot upvote own issue.
- Upvote count visible on cards and details; update UI instantly after success.

### Issue Details (Private Route)
- Show full issue info with strong UI.
- Actions (respect permissions): Edit (owner, status=pending), Delete (owner), Boost (if not already boosted; 100tk payment flow).
- Boost: sets priority to high, adds timeline entry; boosted issues rank above normal.
- Show assigned staff info if present.

### Timeline / Tracking
- Read-only timeline on Issue Details; latest first; vertical/stepper UI; colored status badges.
- Each entry: status, message/note, updated by (Admin/Staff/Citizen), date/time.
- Create entries for: issue creation, staff assignment, status changes, boost payment, admin rejection, issue closure.

### Dashboards (Private, Responsive)
- Citizen: view own issues, create/edit pending, delete own.
- Staff: view assigned issues, update status with notes.
- Admin: assign staff, update status/close, view/manage users/issues.

### Extra Pages
- Provide two additional public pages (e.g., Pricing/Premium and About/Contact).

### Notifications
- Use sweet alert / toast (not browser alerts) for login, signup, and all CRUD actions.

### Data Fetching
- Use **TanStack Query** for all data fetching and mutations; use invalidation/optimistic updates where appropriate.

### Content
- No Lorem Ipsum. Use meaningful copy and labels.

## Non-Functional / Delivery
- Responsiveness across mobile, tablet, desktop; dashboard must also be responsive.
- Commit hygiene: at least **20 meaningful client commits** and **12 meaningful server commits**.
- README must include: website name, admin email/password, live site URL, and at least 10 feature bullets.
- Hide secrets with environment variables.
- Design: polished, modern, “impressive” (avoid default/unstyled UI).

## API Expectations (for guidance)
- Auth: signup, login, logout, me (session hydrate).
- Issues: list with filters/search/sort; create; read; update (owner, pending); delete (owner); assign (admin→staff); status update (admin/staff); boost (owner, payment step); latest resolved.
- Upvotes: create (logged-in, not owner, one per user).
- Timeline: read-only per issue; auto-create entries on key actions (see Timeline section).

## Data Model Hints
- User: id, role (citizen/admin/staff), name, email, password hash, photo, premium, timestamps.
- Issue: id, title, description, category, photos[], location (address/lat/lng), status, priority, createdBy, assignedTo, upvoteCount, timestamps.
- Upvote: id, issueId, userId, timestamps (unique user+issue).
- TimelineEntry: id, issueId, status, message, updatedBy (role/id), timestamps.
- PaymentLog (mock): id, issueId, userId, amount (100tk), status, providerRef, timestamps.

## Sorting / Priority Rules
- Boosted/high-priority issues must surface above normal issues in lists and latest sections.
- Status ordering for presentation: Pending → In-Progress → Resolved → Closed.

## Payment (Boost)
- Implement a payment action for boosting priority (100tk). If no real gateway, mock success and log it with a timeline entry; priority becomes high.

## QA Checklist (suggested)
- Auth persistence across refresh on private routes.
- Upvote rules enforced; instant UI count update.
- Edit/delete gated to owner; edit only when pending.
- Boost flow updates priority + timeline; boosted issues sort above normal.
- Filters/search on All Issues; latest resolved shows ≥6.
- Timeline shows latest first, read-only.
- Responsive checks on home, all-issues, details, dashboard.
