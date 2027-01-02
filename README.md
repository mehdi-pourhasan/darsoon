# Darsikhoon

Darsikhoon tutoring marketplace. `main` holds the Phase 0 skeleton. Phase 1 auth and profile is on `feature/auth-profile`.

Read `implement.md` before changing architecture. The full written map is `docs/README.md`.

Local frontend work needs Node.js 22 and pnpm 12. Install from the repo root.

## Apps

- `apps/web` — public site on http://localhost:3000
- `apps/admin` — admin app on http://localhost:3001
- `packages/frontend-shared` — public helpers imported by both Next apps
- `packages/ui` — shared form and button wrappers imported by both Next apps
- `apps/api` — ASP.NET Core API on http://localhost:5001

## First start

From the repo root:

```bash
pnpm install
docker compose up --build
```

In separate terminals, still from the repo root:

```bash
pnpm nx dev web
pnpm nx dev admin
```

## Daily start

`pnpm install` is only needed after dependency changes. `--build` is only needed after API or Dockerfile changes.

```bash
docker compose up
pnpm nx dev web
pnpm nx dev admin
```

If the API runs outside Docker:

```bash
cd apps/api
dotnet run --project src/Darsikhoon.Api
```

To restore, build, or test the API through Nx, from the repo root:

```bash
dotnet restore apps/api/Darsikhoon.slnx
pnpm nx build Darsikhoon.Api
pnpm nx test Darsikhoon.Api.Tests
```

Postgres is published on `localhost:5433` so it does not collide with other local databases. Inside Docker the API still uses `postgres:5432`. MailHog UI is http://localhost:8025.

Seeded admin: `admin@darsikhoon.local` / `ChangeMe_Admin_123!`

More detail: `docs/operations/local-development.md`.

## Deploy later

Create two Vercel projects with Root Directory `apps/web` and `apps/admin`. Keep Framework Next.js, production branch `main`, and files outside the Root Directory visible so Vercel can use the root pnpm workspace, `packages/frontend-shared`, and `packages/ui`. Until a public API exists, those deployments show the skeleton and empty data states.

See `docs/operations/vercel.md`.
