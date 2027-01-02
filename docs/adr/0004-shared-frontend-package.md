# ADR 0004: Shared frontend package

## Status

Accepted

## Context

`apps/web` and `apps/admin` were kept as separate Next units. The admin skeleton was copied from web, so public helpers, models, constants, and configs were duplicated. The earlier frontend rule forbade sharing models and constants across apps, and DRY was read as once per app. Session cookies and admin role checks still need to stay separate.

## Decision

Add workspace package `@darsikhoon/frontend-shared` at `packages/frontend-shared`. Move identical public frontend code there. Keep Vercel Root Directory at `apps/web` and `apps/admin`. Keep separate BFF cookies, admin login gate, app-specific UI, messages, and Next route files in each app. Shared form and button wrappers later moved to `@darsikhoon/ui`; ADR 0005 records that package. Consume the package as TypeScript source through Next `transpilePackages`. Link it with `workspace:*`. Keep shared versions in the pnpm `catalog`, and keep the ESLint config and TypeScript base at the repo root.

Path aliases without a declared dependency were considered and rejected. That works when one app owns every dependency in one root `package.json`. Here two apps deploy separately and each declares its own dependencies.

## Consequences

Install from the repo root with `pnpm install`. Apps import shared modules from `@darsikhoon/frontend-shared/...` and keep `@/` for app-owned modules. Lint and typecheck the package with `pnpm nx lint frontend-shared` and `pnpm nx typecheck frontend-shared`. Vercel import must keep files outside the Root Directory visible so the package and the root lockfile are available. `docs/architecture/frontend-rules.md` records the new share boundary.
