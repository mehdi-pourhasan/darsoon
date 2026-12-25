# Admin app architecture

Path: `apps/admin`

## Stack

Same Next.js family as web, plus:

- `@refinedev/core`
- `@refinedev/nextjs-router`
- `@refinedev/simple-rest`

No Clerk. Refine is headless. UI is custom.

## Current behavior

- Port 3001
- `/login` posts to admin BFF
- BFF logs in against the shared API, then calls `/api/auth/me`
- If the user lacks `Admin`, BFF logs out and returns 403
- Dashboard requires `Admin` and sets `export const instant = false`
- Refine `useList` reads resource `tutors` from `/api/admin`
- API currently returns an empty tutor array

## Cookies

- API cookie: `darsikhoon.auth` (+ chunks)
- Admin Next cookie: `darsikhoon.admin.session`
- Same base64url encoding as web

## Later host

Local separate port now. Separate Vercel project. Later `admin.<domain>`.

## Later operations

Tutor applications, users, courses, packages, payouts, content, workshops. See `docs/phases/05-admin.md`.

New or changed admin features follow [`frontend-rules.md`](frontend-rules.md) and `nextjs-app-architecture`. Refine remains the admin data layer against the admin BFF.

## Scripts

App scripts stay in `apps/admin/package.json`:

- `dev` — `next dev --port 3001`
- `build` — `next build`
- `start` — `next start --port 3001`
- `lint` — `eslint`
- `typecheck` — `tsc --noEmit`

Official local commands run from the repo root:

- `pnpm --filter admin run dev`
- `pnpm --filter admin run build`
- `pnpm --filter admin run lint`
- `pnpm --filter admin run typecheck`
