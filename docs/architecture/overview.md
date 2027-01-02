# Architecture overview

Darsikhoon is a monorepo at `C:\Users\m.pourhasan\Desktop\darsoon`. It is separate from any other local workspace.

## Apps

| App | Path | Local URL | Host later |
| --- | --- | --- | --- |
| Public site + payer/tutor dashboards | `apps/web` | http://localhost:3000 | Vercel, later custom domain |
| Admin | `apps/admin` | http://localhost:3001 | Vercel, later `admin.<domain>` |
| Shared frontend package | `packages/frontend-shared` | imported by both Next apps | not deployed alone |
| Shared UI package | `packages/ui` | imported by both Next apps | not deployed alone |
| API | `apps/api` | http://localhost:5001 | Docker now; production host later |

## Runtime topology

```text
Browser
  -> apps/web :3000   or   apps/admin :3001
       -> Next BFF route handlers
            -> apps/api :5001
                 -> PostgreSQL (host 5433 / container 5432)
                 -> MailHog SMTP 1025
                 -> local upload volume
```

The browser talks only to Next. Next stores the API Identity cookie in an httpOnly Next cookie and forwards it to the API.

## Local processes

Full local development uses three processes:

1. `docker compose up` — Postgres, MailHog, API
2. `pnpm nx dev web` — public site on port 3000
3. `pnpm nx dev admin` — admin app on port 3001

Install frontend dependencies once from the repo root with `pnpm install`. Nx runs the existing app scripts. Next apps stay outside Docker.

Nx projects are `web`, `admin`, `frontend-shared`, `ui`, and the six API projects. Restore with `dotnet restore apps/api/Darsikhoon.slnx`, then build or test with `pnpm nx build Darsikhoon.Api` or `pnpm nx test Darsikhoon.Api.Tests`. Daily runtime still uses Compose for the API. Lint uses the root `eslint.config.mjs`. TypeScript uses the root `tsconfig.base.json`.

## Repository layout

```text
darsoon/
  AGENTS.md
  implement.md
  GLOSSARY.md
  README.md
  package.json
  pnpm-workspace.yaml
  pnpm-lock.yaml
  nx.json
  eslint.config.mjs
  tsconfig.base.json
  .prettierrc
  .prettierignore
  docker-compose.yml
  .env.example
  docs/
  .github/workflows/ci.yml
  .vscode/settings.json
  apps/web
  apps/admin
  apps/api
  packages/frontend-shared
  packages/ui
  .agents/skills/next
  .agents/skills/vercel
  .agents/skills/dotnet
```

## Principles

- DTOs, not entities, on the API boundary
- FluentValidation and ProblemDetails
- All input validation lives in the .NET API. Frontend projects forward payloads and display API errors.
- `DateTimeOffset` for timestamps
- Price and tax math only in .NET
- User uploads never go in `public/` or git
- Fake seed data only
- Later features land on branches, then merge to `main`
- Next.js feature work follows [`frontend-rules.md`](frontend-rules.md) and `nextjs-app-architecture`
- SOLID, DRY, and a single source of truth in the API
