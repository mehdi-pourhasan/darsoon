# implement.md

Living implementation log for Darsikhoon. Agents must read this file first and update it after every skeleton, feature, infrastructure change, decision, or documentation change.

Full documentation map: [`docs/README.md`](docs/README.md).

## Product

Darsikhoon (درسخون) is an online private-tutoring marketplace. Structure, pages, roles, and business rules are rebuilt from a public tutoring-marketplace flow. Brand, copy, photos, bios, blog posts, and visual identity are original. Third-party assets are not copied.

Current public domains: `*.vercel.app`. Future custom domain and `admin.<domain>` come later.

Product specs:

- [`docs/product/overview.md`](docs/product/overview.md)
- [`docs/product/pages-and-routes.md`](docs/product/pages-and-routes.md)
- [`docs/product/roles.md`](docs/product/roles.md)
- [`docs/product/flows.md`](docs/product/flows.md)
- [`docs/product/business-rules.md`](docs/product/business-rules.md)
- [`docs/product/catalog-and-content.md`](docs/product/catalog-and-content.md)

## Locked decisions

| Topic | Decision |
| --- | --- |
| Phase 0 | Runnable skeleton only |
| Repo | Separate monorepo at `Desktop/darsoon`, not another local workspace |
| Frontend | Next.js 16.5.3, App Router, `src/`, TypeScript, Tailwind 4, `next-intl`, pnpm |
| Package manager | pnpm. The root workspace owns `pnpm-lock.yaml`. Per-app `package-lock.json` files are removed |
| Task runner | Nx for `web`, `admin`, `frontend-shared`, `ui`, and the .NET projects |
| Local Next host | Next apps stay on the host. Docker Compose runs Postgres, MailHog, and the API |
| Locale | Default `fa` unprefixed, English at `/en`, URLs stay English |
| Backend | .NET 10, layered API with production boundaries |
| Database | PostgreSQL |
| Auth path | BFF in Next, httpOnly cookies, browser talks only to Next |
| Skeleton auth | ASP.NET Identity email/password |
| Roles | `Payer`, `Tutor`, `Admin`. Admin app login requires `Admin` |
| Admin | Separate `apps/admin` with Refine headless + custom UI |
| User dashboards | Stay in `apps/web` |
| Static files | `public/` |
| User uploads | `IFileStorage`; Local volume first, cloud later without changing upload API |
| Skeleton email | MailHog |
| API production host | Docker now, production host later |
| Vercel | Two projects, Root Directory `apps/web` and `apps/admin` |
| Until public API | Vercel shows skeleton/empty states; full stack stays local Docker |
| Git | Skeleton on `main`; later features on branches |
| Blog | Infrastructure later, no imported third-party articles |
| Workshops | After skeleton, fake data |
| Seed | Fake data only |
| Payments | Out of current scope; later rial / PayPal / crypto |
| Yalda | Out of scope |
| Google login | Later |
| Docs | `implement.md` is the living status file; complete specs live in `docs/` |
| Skills | All vendored skills live under `.agents/skills/{next,vercel,dotnet}/` |
| Next architecture | New or changed Next features follow `nextjs-app-architecture` and `docs/architecture/frontend-rules.md` |
| Frontend principles | SOLID module boundaries, DRY shared code, and a single source of truth in the .NET API |
| Shared frontend package | Public helpers used by both Next apps live in `@darsikhoon/frontend-shared` |
| Shared UI package | Shared form and button wrappers live in `@darsikhoon/ui` |
| Phase 1 public signup | Public registration creates a `Payer` account. Tutor onboarding is a later phase |
| Unconfirmed account | Public pages and web login/register stay open. Protected account flows stay closed. Admin still requires `Admin` |
| Address entry | Cascading searchable country, province, and city, then free-text address. Location lists come from the API |
| Account fields | First name, last name, email, password, phone, birth date, address, how heard, optional referral, membership date |
| Learner fields | First name, last name, birth date, phone. No password. Interests wait for the Phase 2 catalog |
| Frontend validation | No frontend project validates user input. All validation lives in the .NET API |

Full grill record: [`docs/decisions/locked.md`](docs/decisions/locked.md).

## Domain terms

See [`GLOSSARY.md`](GLOSSARY.md).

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

## Architecture

Details: [`docs/architecture/overview.md`](docs/architecture/overview.md).

Frontend rules: [`docs/architecture/frontend-rules.md`](docs/architecture/frontend-rules.md).

Frontend:

- `apps/web` and `apps/admin` use Next.js App Router and `src/proxy.ts` for `next-intl`.
- Public helpers used by both Next apps live in `packages/frontend-shared` and are imported as `@darsikhoon/frontend-shared/...`. Shared form and button wrappers live in `packages/ui` and are imported as `@darsikhoon/ui/...`. App cookies, BFF forwarding, app-specific UI, messages, and Next route files stay in each app.
- New or changed Next features follow `.agents/skills/next/nextjs-app-architecture/SKILL.md`.
- Default locale `fa` with `localePrefix: as-needed`.
- BFF route handlers store the API Identity cookie in a Next httpOnly cookie and forward it to the API.
- Web cookie: `darsikhoon.session`. Admin cookie: `darsikhoon.admin.session`.
- API cookie: `darsikhoon.auth`, including chunks `darsikhoon.authC*`.
- Next stores the decoded Cookie header as base64url.

Backend layers as shipped:

```text
Api            -> Application, Infrastructure
Application    -> Domain
Infrastructure -> Application, Persistence
Persistence    -> Domain
Domain         -> nothing
```

Current API:

- `/health`
- register / login / logout / me
- email confirmation, resend, password reset, change password
- account profile and photo
- learner CRUD
- location lists
- roles
- Identity cookie `darsikhoon.auth`
- EF Core + PostgreSQL + migrations
- `IFileStorage` Local
- `POST /api/files` after confirmed email
- `GET /api/admin/tutors` empty list
- OpenAPI + Scalar in Development
- SMTP to MailHog through `System.Net.Mail.SmtpClient`

Contracts: DTOs not entities, FluentValidation, ProblemDetails, `DateTimeOffset`. MediatR is pinned to 12.5.0 (Apache-2.0). Later MediatR versions require a commercial/community license key.

Current API: [`docs/api/current.md`](docs/api/current.md).  
Planned API: [`docs/api/planned.md`](docs/api/planned.md).

## Phase 0 implemented

- Next.js web skeleton with home, tutors empty state, workshops empty state, login, register, account.
- Next.js admin skeleton with Admin-only login and Refine headless list shell.
- .NET API skeleton with Identity, roles, health, local file storage, MailHog-ready email.
- Docker Compose for Postgres, MailHog, and API.
- GitHub Actions for web, admin, API, and `docker compose config`.
- Local Postgres host port is `5433` because `5432` is already used on this machine. Docker networking still uses `postgres:5432`.
- BFF stores the API Identity cookie, including chunks, in a base64url httpOnly Next cookie and forwards the decoded Cookie header to the API.
- Account and admin dashboard pages stream cookie/API reads behind Suspense. `instant = false` is not used.
- Vendored Next.js, Vercel, and relevant .NET skills under `.agents/skills/`. Blazor/MAUI/WinForms skills are excluded.
- Vendored `nextjs-app-architecture` and locked SOLID, DRY, and single-source-of-truth rules for later Next work.
- `AGENTS.md`, `GLOSSARY.md`, README, env examples.
- Complete documentation set under `docs/`.
- Locale comes from `next/root-params` in both apps. `setRequestLocale` is gone. Shared types and constants live in `@darsikhoon/frontend-shared`. App-only types and constants stay in that app. TypeScript `as` assertions, including `as const`, are forbidden. Optional properties are forbidden; a value is present or `null`.
- Both apps keep the same frontend shape for app-owned code: `constants/`, `models/`, `lib/session/`, `lib/bff/`, and `features/`. Pages compose and stay synchronous. Feature queries read the API on the server. Public HTTP, JSON, i18n routing, and login helpers come from the shared package.
- Web and admin auth use `useAuthForm` on `useActionState` and `postBffJson`. API calls go through `requestApi`, which returns a Result and keeps try/catch in one place. JSON success payloads are mapped into TypeScript models. Forms and BFF routes do not validate input. The BFF cookie mechanism is unchanged.
- Workspace `.vscode/settings.json` hides .NET `bin` and `obj` folders in the file explorer and search. It also points DotRush at `apps/api/Darsikhoon.slnx`. Official formatting stays on `pnpm nx format:write` and `pnpm nx format:check --all`.

The root pnpm workspace and Nx `24.2.1` are in place. The workspace includes `apps/web`, `apps/admin`, `packages/frontend-shared`, and `packages/ui`. Versions used by more than one project live in the `catalog` in `pnpm-workspace.yaml`. The only ESLint config is root `eslint.config.mjs`, and the TypeScript base is root `tsconfig.base.json` with `incremental: false`. Install from the repo root with `pnpm install`. Start the Next apps with `pnpm nx dev web` and `pnpm nx dev admin`. Those targets run the existing app scripts, so web stays on port 3000 and admin stays on port 3001. The inferred plugin targets `next:dev`, `next:start`, and `serve-static` are overridden in each app `package.json` so they keep the same ports. `@nx/dotnet` lists the six API projects. Restore with `dotnet restore apps/api/Darsikhoon.slnx` before `pnpm nx build Darsikhoon.Api` or `pnpm nx test Darsikhoon.Api.Tests`, because plugin builds use `--no-restore`. `apps/api/global.json` and `apps/api/Directory.Build.props` stay in `apps/api`. Nx Cloud is not connected. Prettier is installed at the root. Format with `pnpm nx format:write` and check with `pnpm nx format:check --all`. Official lint is `pnpm nx lint web`, `pnpm nx lint admin`, `pnpm nx lint frontend-shared`, and `pnpm nx lint ui`. Typecheck the packages with `pnpm nx typecheck frontend-shared` and `pnpm nx typecheck ui`. The `@nx/eslint` plugin includes `apps/web`, `apps/admin`, `packages/frontend-shared`, and `packages/ui` and infers `eslint:lint` as a plugin target only. GitHub Actions install from the repo root with `pnpm install --frozen-lockfile`, run `pnpm nx format:check --all`, lint and typecheck `frontend-shared` and `ui`, then `pnpm nx lint`, `pnpm nx build`, and `pnpm nx typecheck` for `web` and `admin`. The API job stays on `dotnet restore/build/test`. CI runs on every branch push, on pull request open/update/reopen/ready-for-review, and on `workflow_dispatch`, so the Actions page can start the same workflow with **Run workflow**. GitHub Actions use Node 24 runtimes: `actions/checkout@v7`, `pnpm/action-setup@v6`, `actions/setup-node@v7`, and `actions/setup-dotnet@v6`. Daily local start is Compose plus `pnpm nx dev web` and `pnpm nx dev admin`. Local quality, cache, health, admin login, register mail, and the account page were verified on that stack. Vercel projects are still imported by hand with Root Directory `apps/web` and `apps/admin`, pnpm, and files outside the Root Directory visible. The pnpm and Nx migration is complete, and its plan file was removed. ADR 0003 holds the decision.

Local seed admin: `admin@darsikhoon.local` / `ChangeMe_Admin_123!`.

Local URLs: web `3000`, admin `3001`, API `5001`, MailHog `8025`, Postgres host `5433`.

Daily start: [`docs/operations/local-development.md`](docs/operations/local-development.md).  
Known issues: [`docs/known-issues.md`](docs/known-issues.md).  
Change log: [`docs/changelog.md`](docs/changelog.md).

## Phase 1 implemented on `feature/auth-profile`

Waiting for review. Not merged to `main`. Review fixes on this branch: one C# type per file, no frontend validation, grouped constants, split user queries, and a searchable combobox for address lists. Shared form and button wrappers now live in `@darsikhoon/ui` and the current web and admin forms use them.

- Public register creates a `Payer` with first name, last name, email, password, phone, birth date, cascading address, how heard, and optional referral.
- Register signs the user in, leaves email unconfirmed, and sends a MailHog confirmation link built from `Web:PublicBaseUrl`.
- Unconfirmed users keep public pages and web login/register. Protected account, learner, photo, password-change, and file routes stay closed. Admin still requires `Admin`.
- Confirmed payers can edit the profile, upload a JPEG/PNG/WebP photo up to 2 MB, change the password, and add, edit, or delete learners.
- Learners store first name, last name, birth date, and phone. They have no password.
- The API owns country, province, and city lists. Iran has the 31 provinces. Other seeded countries currently have one province and one city.
- Web pages: `/confirm-email`, `/request-reset-password`, `/set-new-password`, `/account/edit-profile`, `/account/change-password`, `/account/change-profile-picture`, `/account/students`, `/account/students/add`, `/account/students/[userId]`.
- Migration `20261229122129_AccountProfileAndLearners`.
- Local verification covered register, confirmation, unconfirmed gate, profile edit, photo, learner add/edit/delete, change password, reset, and admin login.

## Remaining phases

Each later item should land on a feature branch, then merge to `main`. Specs: [`docs/phases/README.md`](docs/phases/README.md).

1. Full auth and profile. Implemented on `feature/auth-profile`. Remaining from this slice: merge after review. Google login stays later.
2. Catalog and tutor profile
3. Intro meeting and course
4. Payer and tutor dashboards
5. Admin operations
6. Blog and workshops
7. Cloud files, real email, custom domain, production API
8. Payments (rial / PayPal / crypto)

Later business rules: intro before purchase, max 3 intro requests, packages 1/5/12/20, group class, tutor session logging, tutor payout. Full rules: [`docs/product/business-rules.md`](docs/product/business-rules.md).

Future entities: User, Payer, Learner, Tutor, TutorProfile, Category, Topic, Course, CourseStudent, IntroRequest, Package, Session, Payment, TutorPayout, Gift, Coupon, ClubLedger, Reward, Redemption, Review, ProgressReport, Workshop, WorkshopRegistration, TutorApplication, Post, InboxMessage, AppConfig.

## Out of scope now

- Copying third-party assets
- Yalda
- Payments
- Production API host / Azure
- Google login
- Custom domain

## Manual follow-up

- Import two Vercel projects with Root Directory `apps/web` and `apps/admin`. Keep Framework Next.js, production branch `main`, pnpm from the root `packageManager` field, and files outside the Root Directory visible so the root `pnpm-lock.yaml`, `eslint.config.mjs`, `tsconfig.base.json`, `packages/frontend-shared`, and `packages/ui` are available. Keep the Vercel build as the app `next build` for now.

## Agent rules

- Read this file first, then `docs/README.md`.
- Follow `docs/architecture/frontend-rules.md` and `.agents/skills/next/nextjs-app-architecture/SKILL.md` for Next.js work.
- Install frontend packages from the repo root with `pnpm install`.
- Keep original Darsikhoon content.
- Do not put user uploads in `public/`.
- Update this file and `docs/changelog.md` after every change.
- Do not treat chat history as the source of truth.
