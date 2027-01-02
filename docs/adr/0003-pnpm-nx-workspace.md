# ADR 0003: pnpm workspace and Nx

## Status

Accepted

## Context

Phase 0 installed `apps/web` and `apps/admin` with separate npm lockfiles and ran each app with its own scripts. The API already lived in the same monorepo. Local work needed one frontend install, one task runner, and CI that matches that layout.

## Decision

Use a root pnpm workspace for `apps/web`, `apps/admin`, `packages/frontend-shared`, and `packages/ui`. Keep `apps/api` outside that workspace because it has no `package.json`. Use Nx `24.2.1` as the task runner for `web`, `admin`, `frontend-shared`, `ui`, and the .NET projects. Keep Next apps on the host. Keep Docker Compose for Postgres, MailHog, and the API. Keep Vercel Root Directory at `apps/web` and `apps/admin`. ADR 0004 records the shared frontend package. ADR 0005 records the shared UI package.

## Consequences

Install from the repo root with `pnpm install`. Start the Next apps with `pnpm nx dev web` and `pnpm nx dev admin`. Restore the API with `dotnet restore apps/api/Darsikhoon.slnx` before an Nx build or test. Format with `pnpm nx format:write` and check with `pnpm nx format:check --all`. Official lint is `pnpm nx lint web`, `pnpm nx lint admin`, `pnpm nx lint frontend-shared`, and `pnpm nx lint ui`. The only ESLint config is root `eslint.config.mjs`. The TypeScript base is root `tsconfig.base.json`. CI installs with `pnpm install --frozen-lockfile`, checks formatting, and runs Nx lint, build, and typecheck. Vercel import must keep files outside the Root Directory visible so the root lockfile is available.
