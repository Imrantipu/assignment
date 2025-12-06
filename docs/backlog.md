# Backlog & Acceptance Criteria

## Release 1 (MVP)
### Story: Auth & Session
- As a user, I can sign up/login/logout and stay logged in on refresh so I can access private routes.
- Acceptance: /auth/me returns user on refresh; private routes redirect when unauth; JWT stored in httpOnly cookie.

### Story: Report Issue (Citizen)
- As a citizen, I can submit an issue with title/description/category/photo/location.
- Acceptance: Validation enforced; issue created with status=pending, priority=normal; timeline entry “Issue reported by citizen”.

### Story: View All Issues
- As any user, I can browse all issues with filters (category/status/priority) and search.
- Acceptance: Filtering/search works together; boosted/high issues sort above normal; cards show status/priority/location/upvotes.

### Story: Issue Details (Private)
- As a logged-in user, I can view full details of an issue.
- Acceptance: Details page loads with timeline latest-first; status/priority badges present; assigned staff shown if present.

### Story: Upvote
- As a logged-in user, I can upvote others’ issues once.
- Acceptance: Unauth redirects to login; cannot upvote own issue; duplicate upvote blocked; count updates instantly and persists.

### Story: Boost Priority (Citizen)
- As an issue owner, I can pay 100tk to boost priority to high.
- Acceptance: Only if priority != high; mock payment succeeds; priority set to high; timeline entry added; boosted issues reorder above normal.

### Story: Edit/Delete Pending (Citizen)
- As an issue owner, I can edit or delete my pending issue.
- Acceptance: Edit only when status=pending; delete removes issue/upvotes/timeline; timeline entry added on edit.

### Story: Timeline Visibility
- As any logged-in user, I see a read-only timeline with status/message/actor/timestamp.
- Acceptance: Entries created on create/assign/status/boost; latest-first; badges colored by status.

### Story: Home Page
- As a visitor, I see hero, latest resolved (>=6), features, how-it-works, extra sections, footer.
- Acceptance: Latest resolved pulled from API; links to details; responsive layout.

### Story: Dashboards (Skeleton)
- As a logged-in user, I access a dashboard tailored to my role.
- Acceptance: Citizen: My Issues list + Create. Staff: Assigned list. Admin: Manage/assign issues. Responsive sidebar/layout.

### Story: Notifications
- As a user, I get toasts/sweet alerts for auth and CRUD actions.
- Acceptance: All mutations surface success/failure; no browser alerts.

## Release 2 (Polish/Completion)
### Story: Staff Assignment (Admin)
- As an admin, I can assign staff to issues.
- Acceptance: Staff list loads; assign sets assignedTo; timeline “Issue assigned to staff: Name”.

### Story: Status Updates (Admin/Staff)
- As admin or assigned staff, I can update status with a note.
- Acceptance: Status transitions enforced; timeline entry with provided message; UI reflects new status.

### Story: Premium Messaging
- As a premium citizen, I see priority cues; admins/staff can see premium flag.
- Acceptance: Premium badge on user; copy in Pricing/About; optional sort/assignment preference noted.

### Story: Extra Pages & 404
- As a visitor, I can view Pricing/Premium and About/Contact; wrong URLs show a friendly 404.
- Acceptance: Pages live and linked in navbar/footer; 404 has back-to-home.

### Story: Responsiveness Audit
- As a mobile/tablet/desktop user, the app is usable and clean.
- Acceptance: Navbar collapse; grids stack; dashboard usable on small screens.

### Story: README & Docs
- As a developer, I can set up and understand the project quickly.
- Acceptance: README updated with live URL, admin creds, feature bullets; env examples; docs current.

## Acceptance Criteria Notes
- No lorem ipsum anywhere.
- TanStack Query used for all data fetching/mutations.
- Sweet alerts/toasts for auth + CRUD.
- Private routes persist login on refresh.
- Boosted issues stay above normal in lists.
- Timeline is immutable/read-only.
- Commit counts: client >=20, server >=12 (meaningful).
