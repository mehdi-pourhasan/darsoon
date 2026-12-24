# implement.md

Living implementation log for Darsikhoon. Agents must read this file first and update it after every skeleton, feature, infrastructure change, or decision.

## Product

Darsikhoon (درسخون) is an online private-tutoring marketplace. Structure, pages, roles, and business rules are rebuilt from the public Darsoon flow. Brand, copy, photos, bios, blog posts, and visual identity are original. Darsoon assets are not copied.

Current public domains: `*.vercel.app`. Future custom domain and `admin.<domain>` come later.

## Locked decisions

| Topic | Decision |
| --- | --- |
| Phase 0 | Runnable skeleton only |
| Repo | Separate monorepo at `Desktop/darsoon`, not Mohaymen WebUI |
| Frontend | Next.js 16.5.3, App Router, `src/`, TypeScript, Tailwind 4, `next-intl`, npm |
| Locale | Default `fa` unprefixed, English at `/en`, URLs stay English |
| Backend | .NET 10, Reactivities-inspired layering with stricter production boundaries |
| Database | PostgreSQL |
| Auth path | BFF in Next, httpOnly cookies, browser talks only to Next |
| Skeleton auth | ASP.NET Identity email/password |
| Roles | `Payer`, `Tutor`, `Admin`. Admin app login requires `Admin` |
| Admin | Separate `apps/admin` with Refine headless + custom UI |
| User dashboards | Stay in `apps/web` |
| Static files | `public/` |
| User uploads | `IFileStorage`; Local volume first, cloud later without changing upload API |
| Skeleton email | MailHog |
| API production host | Docker now, Azure later |
| Vercel | Two projects, Root Directory `apps/web` and `apps/admin` |
| Until public API | Vercel shows skeleton/empty states; full stack stays local Docker |
| Git | Skeleton on `main`; later features on branches |
| Blog | Infrastructure later, no Darsoon articles |
| Workshops | After skeleton, fake data |
| Seed | Fake data only |
| Payments | Out of current scope |
| Yalda | Out of scope |
| Google login | Later |

## Domain terms

See `GLOSSARY.md`.

## Repository layout

```text
darsoon/
  AGENTS.md
  implement.md
  GLOSSARY.md
  README.md
  docker-compose.yml
  .github/workflows/ci.yml
  apps/web
  apps/admin
  apps/api
  .agents/skills
  .cursor/skills
```

## Architecture

Frontend:

- `apps/web` and `apps/admin` use Next.js App Router and `src/proxy.ts` for `next-intl`.
- Default locale `fa` with `localePrefix: as-needed`.
- BFF route handlers store the API Identity cookie in a Next httpOnly cookie and forward it to the API.

Backend layers:

```text
Api            -> Application, Infrastructure
Application    -> Domain
Infrastructure -> Application, Persistence
Persistence    -> Domain
Domain         -> nothing
```

Skeleton API:

- `/health`
- register / login / logout / me
- roles
- Identity cookie `darsikhoon.auth`
- EF Core + PostgreSQL + migrations
- `IFileStorage` Local
- OpenAPI + Scalar in Development
- SMTP to MailHog

Contracts: DTOs not entities, FluentValidation, ProblemDetails, `DateTimeOffset`. MediatR is pinned to 12.5.0 (Apache-2.0). Later MediatR versions require a commercial/community license key.

## Phase 0 implemented

- Next.js web skeleton with home, tutors empty state, workshops empty state, login, register, account.
- Next.js admin skeleton with Admin-only login and Refine headless list shell.
- .NET API skeleton with Identity, roles, health, local file storage, MailHog-ready email.
- Docker Compose for Postgres, MailHog, and API.
- GitHub Actions for web, admin, API, and `docker compose config`.
- Local Postgres host port is `5433` because `5432` is already used on this machine. Docker networking still uses `postgres:5432`.
- BFF stores the API Identity cookie, including chunks, in a base64url httpOnly Next cookie and forwards the decoded Cookie header to the API.
- Account and admin dashboard pages set `instant = false` so cookie/API reads work with Cache Components.
- Vendored Next.js, Vercel, and relevant .NET skills. Blazor/MAUI/WinForms skills are excluded.
- `AGENTS.md`, `GLOSSARY.md`, README, env examples.

Local seed admin: `admin@darsikhoon.local` / `ChangeMe_Admin_123!`.

## Remaining phases

Each later item should land on a feature branch, then merge to `main`:

1. Full auth and profile
2. Catalog and tutor profile
3. Intro meeting and course
4. Payer and tutor dashboards
5. Admin operations
6. Blog and workshops
7. Cloud files, real email, custom domain, production API
8. Payments (rial / PayPal / crypto)

Later business rules: intro before purchase, max 3 intro requests, packages 1/5/12/20, group class, tutor session logging, tutor payout.

Future entities: User, Payer, Learner, Tutor, TutorProfile, Category, Topic, Course, IntroRequest, Package, Session, Workshop, Post, Review, TutorApplication, Inbox.

## Out of scope now

- Copying Darsoon assets
- Yalda
- Payments
- Azure
- Google login
- Custom domain

## Agent rules

- Read this file first.
- Keep original Darsikhoon content.
- Do not put user uploads in `public/`.
- Update this file after every change.
