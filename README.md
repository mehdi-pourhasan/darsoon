# Darsikhoon

Runnable Phase 0 skeleton for the Darsikhoon tutoring marketplace.

Read `implement.md` before changing architecture. The full written map is `docs/README.md`.

## Apps

- `apps/web` — public site on http://localhost:3000
- `apps/admin` — admin app on http://localhost:3001
- `apps/api` — ASP.NET Core API on http://localhost:5001

## First start

```bash
docker compose up --build
```

In separate terminals:

```bash
cd apps/web && npm install && npm run dev
cd apps/admin && npm install && npm run dev
```

## Daily start

`npm install` is only needed after dependency changes. `--build` is only needed after API or Dockerfile changes.

```bash
docker compose up
cd apps/web && npm run dev
cd apps/admin && npm run dev
```

If the API runs outside Docker:

```bash
cd apps/api
dotnet run --project src/Darsikhoon.Api
```

Postgres is published on `localhost:5433` so it does not collide with other local databases. Inside Docker the API still uses `postgres:5432`. MailHog UI is http://localhost:8025.

Seeded admin: `admin@darsikhoon.local` / `ChangeMe_Admin_123!`

More detail: `docs/operations/local-development.md`.

## Deploy later

Create two Vercel projects with Root Directory `apps/web` and `apps/admin`. Until a public API exists, those deployments show the skeleton and empty data states.

See `docs/operations/vercel.md`.
