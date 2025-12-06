# Seed Data

## Default Users (created by `npm run seed` in `server`)
- **Admin**: `admin@civicfix.com / Admin@123` — role: admin
- **Staff**: `staff@civicfix.com / Staff@123` — role: staff
- **Citizen**: `citizen@civicfix.com / Citizen@123` — role: citizen, premium: true

## Usage
- Run from `server` directory after configuring `.env`:
  ```bash
  npm run seed
  ```
- Seed script is idempotent for these emails (skips if already present).

## Optional Issue Seeds (suggested if needed)
- Add a helper script to insert sample issues covering categories: streetlight, pothole, water, garbage, footpath, other; include both normal/high priority and varied statuses (pending/in-progress/resolved/closed).
- When adding, create matching timeline entries to reflect status history for better demo/testing coverage.*** End Patch
