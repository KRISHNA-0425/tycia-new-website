# TYCIA Careers & HR Portal Backend

Node.js + Express + Mongoose backend for the Careers page and HR Portal.

## Setup

```bash
cd backend
npm install
cp .env.example .env   # Already created for local dev
npm run seed           # Creates default HR admin: hr@tycia.org / TyciaHR@2026
npm run dev            # Starts server on http://localhost:5000
```

## API Endpoints

### Auth (HR Portal Login)
- `POST /api/auth/login` — `{ email, password }` -> `{ token, user }`
- `POST /api/auth/register` — `{ name, email, password, inviteCode }` -> `{ token, user }`
- `GET /api/auth/me` — Bearer token -> `{ user }`

### Public Careers Endpoints
- `GET /api/jobs/options` — Returns dropdown values:
  - `workModes`: `["Hybrid", "Remote", "In Office"]`
  - `employmentTypes`: `["Internship", "Part-time", "Full-time", "Contract", "Consultant"]`
- `GET /api/jobs` — Returns active, non-expired jobs. Query params: `workMode`, `employmentType`, `location`, `search`.
- `GET /api/jobs/:id` — Returns single active job (404 if archived/expired).

### HR Portal Endpoints (Require `Authorization: Bearer <token>`)
- `GET /api/jobs/hr/all` — All jobs (`?status=active|archived`, `workMode`, `employmentType`, `search`).
- `GET /api/jobs/hr/archived` — Only archived jobs (HR only).
- `GET /api/jobs/hr/:id` — Single job (active or archived).
- `POST /api/jobs` — Create job (`multipart/form-data` with `images` files or JSON with `imageUrls`).
  - Fields: `title`, `description` (rich-text HTML, sanitized server-side), `location`, `workMode`, `employmentType`, `googleFormUrl`, `durationDays` (or `expiresAt`), `images` / `imageUrls`.
- `PUT /api/jobs/:id` — Update job.
- `PATCH /api/jobs/:id/archive` — Archive job immediately.
- `PATCH /api/jobs/:id/restore` — Restore archived job to active (`{ durationDays }` or `{ expiresAt }`).
- `DELETE /api/jobs/:id` — Permanently delete job.
- `POST /api/uploads/images` — Upload up to 5 images (`images` field) for rich-text inline insertion or job cards.
