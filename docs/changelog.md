# Changelog

## 2027-01-02 — shared UI wrappers for current forms

- Added workspace package `@darsikhoon/ui` with HTML and Tailwind wrappers for the controls current screens already use: field, input, textarea, select, searchable select, file input, and primary or secondary button.
- Switched the current web and admin forms, locale switcher, and logout or delete buttons to those wrappers. App-specific chrome stays in each app.
- Updated workspace transpile, Tailwind source scanning, Nx, CI, Q47, and the new Q54 lock. Later screens can add more wrappers when they need them.

## 2027-01-02 — review fixes for Phase 1 frontend and API models

- Split combined C# records so each request, DTO, and HTTP contract lives in its own file.
- Removed frontend input validation from web, admin, and the shared package. Forms and BFF routes forward the submitted payload. The API remains the only validation owner.
- Grouped constants into one file per concern. Cleaned API request helpers, split user queries, and replaced the address controls with a searchable combobox.
- Locked the no-frontend-validation rule in `AGENTS.md`, `docs/architecture/frontend-rules.md`, and `docs/decisions/locked.md`.

## 2027-01-02 — DotRush loads the API solution

- Pointed workspace DotRush settings at `apps/api/Darsikhoon.slnx` so C# navigation works from the repo root.
- Documented the editor setting in `implement.md` and `docs/operations/local-development.md`.

## 2026-12-29 — Phase 1 auth and profile

- Implemented Phase 1 on `feature/auth-profile`: payer signup, email confirmation, password reset, change password, account profile, profile photo, learner CRUD, and API-owned location lists.
- Public registration now always creates a `Payer`. Unconfirmed users can use public pages and web login, and protected account flows stay closed until confirmation.
- Updated the current API, auth, data model, web routes, and Phase 1 docs for review. The feature branch is not merged to `main`.

## 2026-12-29 — align workspace docs and Phase 1 decisions

- Brought architecture, ADR 0003, Q45, Vercel notes, and local lint notes in line with the root ESLint config, TypeScript base, and Nx project `frontend-shared`.
- Recorded Phase 1 decisions: public signup creates a `Payer`, unconfirmed users keep public pages, and addresses use cascading location selects owned by the API.
- Locked account fields and learner fields. Subject interests wait until the Phase 2 catalog exists.


## 2026-12-28 — root workspace config and pnpm catalog

- Replaced the ESLint config files in web, admin, and `frontend-shared` with one root `eslint.config.mjs`.
- Moved the TypeScript base to root `tsconfig.base.json`. `frontend-shared` now extends it too.
- Set `incremental: false`, so TypeScript no longer writes `*.tsbuildinfo` files. The ignore rule stays as a safety net.
- Moved versions used by more than one project to the `catalog` in `pnpm-workspace.yaml`.
- In `frontend-shared`, made `next`, `next-intl`, and `react` peer dependencies and removed `react-dom`, `@types/react-dom`, `eslint`, and `eslint-config-next`.
- Apps import the Next config by package name. Removed the `tsconfig` path alias for the package, because `exports` already resolves it.
- Added the root config files to the Nx cache inputs for lint, typecheck, and build.
- Removed `to-nx-pnpm.md`, because the pnpm and Nx migration it planned is complete.

## 2026-12-26 — shared frontend package

- Added workspace package `@darsikhoon/frontend-shared` at `packages/frontend-shared`.
- Moved identical public helpers, models, constants, i18n routing/navigation, `useAuthForm`, login schema, Next config object, TypeScript base, and Next ESLint config into that package. Each app keeps a thin `next.config.ts` that loads the shared config and `next-intl`.
- Web and admin now import those modules from `@darsikhoon/frontend-shared/...`. App session cookies, BFF forwarding, UI, messages, `i18n/request.ts`, and Next route files stay in each app.
- Recorded the new share decision in `docs/decisions/locked.md` as Q47, in ADR 0004, and in `docs/architecture/frontend-rules.md`.
- CI lints and typechecks `frontend-shared`. Vercel Root Directory stays per app; files outside that directory must stay visible so the package is available.

## 2026-12-26 — constants folders, no optionals, utils

- Split each constant into `src/constants/<concern>/` with one constant per file in both apps.
- Moved `parseJsonText` and `readRequestJson` to `src/utils/` because they are generic helpers used in more than one place.
- Replaced optional model fields with `Type | null`. Recorded the no-optional rule in `AGENTS.md` and `docs/architecture/frontend-rules.md`.
- Replaced current-user load string statuses with `CurrentUserLoadStatus`.
- Removed the empty `BffPostSuccess` and `BffPostFailure` files. `BffPostResult` now holds the union.
- Admin catch-all route exports each HTTP method and calls `proxyAdminRoute`. Logout route files stay because Next maps those URLs.

## 2026-12-26 — frontend structure: constants, no `as`, BFF helpers

- Added `src/constants/` in `apps/web` and `apps/admin` for cookies, API paths, HTTP status and error strings, fonts, routes, and roles. Recorded the rule in `AGENTS.md` and `docs/architecture/frontend-rules.md`.
- Forbade TypeScript `as` assertions and `as const` in app code. ESLint uses `@typescript-eslint/consistent-type-assertions` with `assertionStyle: "never"`. Import aliases such as `locale as rootLocale` stay allowed.
- Split `models/api.ts` into one concern per file. Auth form state, current-user load, and BFF post results live in their own model files. Unknown JSON is parsed with Zod, not type assertions.
- Replaced per-route `fetch` try/catch with `requestApi` and `requestApiJson`. Native `fetch` stays. Axios and ky were not added.
- Moved session helpers into `src/lib/session/`, BFF forwarding into `src/lib/bff/`, and replaced `post-json` with `postBffJson`. Replaced `useAuthAction` with `useAuthForm`.
- Layouts compose `LocaleDocument`. Account and admin dashboard pages stay synchronous and stream reads behind Suspense. Removed `instant = false`.
- Admin login, logout, and `/api/admin/[...path]` are thin routes. The catch-all proxy handles GET, POST, PUT, PATCH, and DELETE.
- The BFF cookie mechanism is unchanged, so `docs/decisions/locked.md` is unchanged.

## 2026-12-25 — locale from root params and auth refactor in both apps

- Replaced `setRequestLocale` with `next/root-params` in `apps/web/src/i18n/request.ts` and `apps/admin/src/i18n/request.ts`. Removed the calls from layouts and pages. The deprecated API no longer appears in the code.
- Moved every type and schema into `src/models/` in both apps: `auth.ts`, `user.ts`, `api.ts`. Inline types were removed from pages, routes, and `lib`. Rule recorded in `AGENTS.md` and `docs/architecture/frontend-rules.md`.
- Applied the web auth refactor to `apps/admin`: Zod login schema, `AdminLoginForm` on `useActionState`, `lib/session.ts` with `readAdminSession`, `setAdminSession`, and `clearAdminSession`, and the admin login route rewritten on the shared helpers. Added `invalidInput` to admin messages.
- Added `zod` to `apps/admin`. Added a `redirectTo` argument to `useAuthAction` in both apps.
- Verified with `format:check`, `lint` for both apps, `tsc`, and `next build` for both apps. Removed the regenerated `next-env.d.ts` and `tsconfig.tsbuildinfo`.
- `docs/decisions/locked.md` is unchanged because the BFF cookie mechanism is the same.

## 2026-12-25 — web auth refactor

- Removed generated `apps/web/tsconfig.tsbuildinfo` and `apps/web/next-env.d.ts`. Both are gitignored, and Next recreates them on `dev` or `build`.
- Added `zod` to `apps/web` and moved login and register rules into `src/models/auth.ts`. The forms and BFF route handlers validate with the same schemas.
- Replaced `components/auth-form.tsx` with `LoginForm` and `RegisterForm`. Each uses `useActionState` through `src/lib/use-auth-action.ts`, and `src/lib/post-json.ts` handles the POST.
- Split BFF session helpers in `src/lib/session.ts` (read, set, and clear the Next cookie) and moved the API forwarding into `src/lib/api.ts`. Login and register route handlers share the forwarder. The account, `me`, and logout handlers use the session helpers.
- Added the `invalidInput` message to `messages/fa.json` and `messages/en.json`.
- The BFF cookie mechanism is unchanged, so `docs/decisions/locked.md` is unchanged. `apps/admin` still uses its own auth form and session file and has not been refactored.

## 2026-12-25 — CI Actions on Node 24

- Bumped GitHub Actions in `.github/workflows/ci.yml` to Node 24 runtimes: `actions/checkout@v7`, `pnpm/action-setup@v6`, `actions/setup-node@v7`, and `actions/setup-dotnet@v6`.
- Left the project Node version at `22` and pnpm at `12.15.0`. The Node 20 deprecation applied to the GitHub Action runtime.

## 2026-12-25 — CI on every branch and pull request

- Made CI run on every branch push, not only `main`.
- Listed pull request triggers explicitly: `opened`, `synchronize`, `reopened`, and `ready_for_review`.
- Kept `workflow_dispatch` and left path filters off so a later pull request cannot skip CI by changing only ignored files.

## 2026-12-25 — manual CI run

- Added `workflow_dispatch` to `.github/workflows/ci.yml` so the CI workflow can be started from **Run workflow**.
- Documented the manual trigger in `docs/operations/ci-cd.md`.

## 2026-12-25 — drop editor formatter IDs from workspace settings

- Removed `editor.formatOnSave` and `editor.defaultFormatter` from `.vscode/settings.json`. Those formatter extension IDs are not installed in this Cursor environment, so the settings schema rejected them.
- Kept the `bin`/`obj` explorer hides. Official formatting remains `pnpm nx format:write` and `pnpm nx format:check --all`.

## 2026-12-25 — Prettier and official Nx lint

- Installed Prettier at the workspace root and added `.prettierrc` and `.prettierignore`.
- Formatted TypeScript, TSX, and `nx.json` with the current double-quote and semicolon style.
- Kept Markdown, vendored skills, C#, lockfiles, and generated Next files out of Prettier through `.prettierignore`.
- Made `pnpm nx lint web` and `pnpm nx lint admin` the official lint path. `eslint:lint` remains a plugin target scoped to the two Next apps.
- Added a CI format job that runs `pnpm nx format:check --all`.
- Documented format and lint commands in local development and CI docs.

## 2026-12-25 — CI, Vercel notes, and pnpm/Nx docs

- Moved GitHub Actions frontend jobs to root `pnpm install --frozen-lockfile` and Nx lint, build, then typecheck.
- Kept the API CI job on `dotnet restore/build/test` and kept `docker compose config`.
- Recorded Vercel import settings: Root Directory `apps/web` and `apps/admin`, pnpm, and files outside the Root Directory visible. The projects are still imported by hand.
- Added ADR 0003 for the pnpm workspace and Nx decision.
- Updated living docs so CI and Vercel no longer describe per-app npm installs.

## 2026-12-25 — local Compose and Nx verification

- Kept `docker-compose.yml` without web or admin services. Next apps still run on the host.
- Left `API_INTERNAL_URL` at `http://localhost:5001`.
- Verified the daily stack: `docker compose up --build`, `/health`, `pnpm nx dev web` on 3000, and `pnpm nx dev admin` on 3001.
- Verified admin login, web registration mail in MailHog, and the web account page against the running API.
- Re-ran Nx lint, build, and typecheck for web and admin, and confirmed second-run cache hits for web, admin, and `Darsikhoon.Api`.

## 2026-12-25 — .NET projects on Nx

- Restored `apps/api/Darsikhoon.slnx` and connected the six API projects to Nx through `@nx/dotnet`.
- Verified `pnpm nx build Darsikhoon.Api` and `pnpm nx test Darsikhoon.Api.Tests`. Plugin builds still need a prior `dotnet restore` because they run with `--no-restore`.
- Scoped Nx `build` cache output `{projectRoot}/.next` to `web` and `admin` so .NET `build` caches `bin` and `obj`.
- Left `apps/api/global.json` and `apps/api/Directory.Build.props` in `apps/api`. Daily Compose start is still the next migration phase.

## 2026-12-25 — pin Nx Next plugin ports

- Overrode inferred `@nx/next` targets `next:dev`, `next:start`, and `serve-static` in `apps/web/package.json` and `apps/admin/package.json`.
- Those plugin commands now keep web on port 3000 and admin on port 3001, matching the existing app scripts.

## 2026-12-25 — require Prettier and Nx lint in the migration plan

- Updated `to-nx-pnpm.md` so closeout now depends on two required phases: root Prettier with `pnpm nx format:check --all`, and working `pnpm nx lint web` / `pnpm nx lint admin`.
- Prettier is still not installed. ESLint already exists in both Next apps; the new phase makes the official Nx lint path mandatory.

## 2026-12-25 — Nx task runner

- Added Nx `24.2.1` with `@nx/next`, `@nx/dotnet`, and `@nx/eslint`, all on the same version.
- Declined Nx Cloud. App `package.json` scripts were not rewritten to `nx ...`.
- Nx project names are `web` and `admin`. `@nx/dotnet` already lists the six API projects; restore, build, and test through Nx stay in the next phase.
- Local start docs now use `pnpm nx dev web` and `pnpm nx dev admin`. CI still uses the previous npm jobs.

## 2026-12-25 — root pnpm workspace

- Added root `package.json`, `pnpm-workspace.yaml`, and `pnpm-lock.yaml`.
- Removed per-app `package-lock.json` files and replaced the separate npm installs.
- Allowed native builds for `@parcel/watcher` and `@swc/core` in `allowBuilds`.
- Updated local install and start docs to the root pnpm workspace. Nx and CI migration are still later phases.

## 2026-12-25 — lock pnpm and Nx decisions

- Updated locked decision `Q4` from npm to pnpm.
- Added `Q44` for the root pnpm workspace and `pnpm-lock.yaml`.
- Added `Q45` for Nx as the monorepo task runner.
- Added `Q46` to keep Next apps on the host while Compose runs Postgres, MailHog, and the API.
- Aligned `implement.md` with those decisions. Workspace files are not created until the next implementation phase.

## 2026-12-25 — hide .NET bin and obj in the workspace

- Added `.vscode/settings.json` with `files.exclude`, `search.exclude`, and `files.watcherExclude` for `**/bin` and `**/obj`.
- Documented the setting in `implement.md` and `docs/operations/local-development.md`.

## 2026-12-25 — Next architecture and frontend rules

- Vendored `nextjs-app-architecture` under `.agents/skills/next/`.
- Added `docs/architecture/frontend-rules.md` as the required Next.js development rules.
- Locked SOLID, DRY, and single-source-of-truth rules in `AGENTS.md`, `implement.md`, and `docs/decisions/locked.md`.
- Recorded Darsikhoon adaptations: BFF writes, API reads, and business rules stay outside the Next skill examples that assume a local database.

## 2026-12-25 — unified agent skills

- Moved all vendored skills into `.agents/skills/next/`, `.agents/skills/vercel/`, and `.agents/skills/dotnet/`.
- Removed the separate `.cursor/skills` tree.
- Updated `AGENTS.md`, `implement.md`, `docs/skills.md`, `docs/architecture/overview.md`, `docs/decisions/locked.md`, and `docs/README.md` to the new paths.

## 2026-12-24 — documentation set

- Added `docs/` as the complete product, architecture, API, phase, and operations record.
- Documented current Phase 0 behavior, including BFF cookie names, file upload, admin empty tutor list, and local start workflow.
- Recorded remaining pages, business rules, future entities, and planned APIs.
- Updated `implement.md`, `README.md`, `AGENTS.md`, `GLOSSARY.md`, and app READMEs to point at this map.
- Added ADR 0002 for the documentation map.

## 2026-12-24 — Phase 0 skeleton

Commit: `b285acd` — Add the Phase 0 Darsikhoon monorepo skeleton.

- Created `apps/web`, `apps/admin`, and `apps/api`.
- Added Docker Compose, GitHub Actions, skills, Identity, BFF cookies, MailHog, and local file storage.
- Published host Postgres on `5433`.
- Stored chunked API auth cookies in Next httpOnly cookies.
