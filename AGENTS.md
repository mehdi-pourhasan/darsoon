# Darsikhoon agents

Read `implement.md` first. It is the living source of decisions, architecture, implemented work, and remaining phases.

Then read:

1. `GLOSSARY.md` for domain terms
2. `docs/README.md` for the full documentation map
3. `docs/architecture/frontend-rules.md` before any Next.js change

This repository is a Next.js + .NET monorepo:

- `apps/web` public site and payer/tutor dashboards
- `apps/admin` separate admin app
- `packages/frontend-shared` shared public frontend helpers
- `packages/ui` shared form and button wrappers
- `apps/api` ASP.NET Core API

Frontend install is a root pnpm workspace. Run `pnpm install` from the repo root. Do not install `apps/web` or `apps/admin` with npm. Nx runs the existing app scripts. Start local Next apps with `pnpm nx dev web` and `pnpm nx dev admin`. Official lint is `pnpm nx lint web`, `pnpm nx lint admin`, `pnpm nx lint frontend-shared`, and `pnpm nx lint ui`. Typecheck the packages with `pnpm nx typecheck frontend-shared` and `pnpm nx typecheck ui`. Format with `pnpm nx format:write` and check with `pnpm nx format:check --all`. Restore the API with `dotnet restore apps/api/Darsikhoon.slnx` before `pnpm nx build Darsikhoon.Api` or `pnpm nx test Darsikhoon.Api.Tests`.

## Required development rules

These rules apply to every later development stage.

- Follow `docs/architecture/frontend-rules.md`.
- Follow `.agents/skills/next/nextjs-app-architecture/SKILL.md` for every new or changed Next.js feature.
- Product docs, locked decisions, and Darsikhoon architecture win when a generic skill conflicts with the BFF, API, or business-rule boundary.
- Apply SOLID as module boundaries: pages compose, features own reads, API owns business rules, Next depends on API contracts.
- Keep one source of truth. Product data lives in PostgreSQL through the .NET API. Do not mirror it into a client store.
- Keep DRY. Public helpers used by both Next apps live in `@darsikhoon/frontend-shared`. Shared form and button wrappers live in `@darsikhoon/ui`. App-specific UI, messages, session cookies, and Next route files stay in that app. Price and tax math stay in .NET.
- Types live in `models/`, never inline in components, routes, or pages. Shared public models live in the frontend package. UI wrapper models live in `@darsikhoon/ui`. App-only models stay in that app's `src/models/`. See `docs/architecture/frontend-rules.md`.
- Frontend projects do not validate user input. Forms, BFF routes, and client helpers forward the submitted payload. All validation lives in the .NET API. A frontend validation rule is allowed only after it is explained and approved.
- Shared constants live in `constants/`, one file per concern such as `routes.ts` or `api.ts`. Constants used by both apps live in the frontend package. App-only constants stay in that app. TypeScript `as` assertions, including `as const`, are forbidden. Optional properties are forbidden; a value is present or `null`.
- Use `next/root-params` for the locale in `i18n/request.ts`. Do not call `setRequestLocale`, which is deprecated.

Skills:

- Next.js: `.agents/skills/next/`
- Next.js architecture, required for feature work: `.agents/skills/next/nextjs-app-architecture/`
- Vercel: `.agents/skills/vercel/`
- .NET: `.agents/skills/dotnet/`

Documentation rules:

- Product behavior lives in `docs/product/`
- Current and planned APIs live in `docs/api/`
- Remaining work lives in `docs/phases/`
- Local run, Docker, CI, and Vercel live in `docs/operations/`
- Chat history is not the source of truth

Update `implement.md` and `docs/changelog.md` after every skeleton, feature, infrastructure change, decision, or documentation change.
