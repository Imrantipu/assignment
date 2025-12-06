# Data Model

## User
- `name: String!`
- `email: String!` unique, lowercase
- `password: String!` (hashed)
- `role: Enum(citizen, staff, admin)` default citizen
- `premium: Boolean` default false
- `photo: String` (URL)
- `timestamps`

## Issue
- `title: String!`
- `description: String!`
- `category: String!`
- `status: Enum(pending, in-progress, resolved, closed)` default pending
- `priority: Enum(normal, high)` default normal
- `location: { address?: String, lat?: Number, lng?: Number }`
- `photos: [String]`
- `createdBy: UserRef!`
- `assignedTo: UserRef?` (staff)
- `upvoteCount: Number` default 0
- `timestamps`
- Index: text index on title/description/category

## Upvote
- `issue: IssueRef!`
- `user: UserRef!`
- `timestamps`
- Unique compound index: issue + user

## TimelineEntry
- `issue: IssueRef!`
- `status: Enum(pending, in-progress, resolved, closed)!`
- `message: String!`
- `updatedBy: { user: UserRef!, role: Enum(citizen, staff, admin)! }`
- `timestamps`

## PaymentLog (boost)
- `issue: IssueRef!`
- `user: UserRef!`
- `amount: Number!` (100)
- `status: Enum(success, failed)` default success
- `providerRef: String?`
- `timestamps`

## Rules & Lifecycle
- Issue status flow: pending → in-progress → resolved → closed.
- Edit allowed only by owner when pending.
- Delete allowed only by owner.
- Upvote: logged-in, not owner, one per user; increments upvoteCount.
- Boost: owner only, when priority ≠ high; sets priority=high, logs payment, timeline entry; boosted issues sort above normal.
- Timeline: created on issue creation, staff assignment, status changes, boost payments, admin rejection/closure.
