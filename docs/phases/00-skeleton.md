# Phase 0 — skeleton

Status: done on `main` in commit `b285acd`.

## Delivered

- Next.js web skeleton: home, tutors empty, workshops empty, login, register, account
- Next.js admin skeleton: Admin-only login, empty tutor review list
- .NET 10 API: health, Identity, roles, local files, MailHog email
- Docker Compose: Postgres, MailHog, API
- GitHub Actions quality jobs
- Vendored Next, Vercel, and relevant .NET skills
- `AGENTS.md`, `implement.md`, `GLOSSARY.md`, README, ADR 0001

## Verified during implementation

- Web and admin production builds
- API health test
- Compose `/health` 200
- Web login and account
- Admin login and dashboard

## Not in Phase 0

Marketplace catalog, intro, dashboards, blog, workshops data, payments, Vercel import, public API host.

## Follow-up docs

This documentation set was added after Phase 0 so later agents have the full product and operations record.

After Phase 0, the repo moved from per-app npm installs to a root pnpm workspace and Nx. The six API projects are also Nx projects. Daily local start is Compose plus `pnpm nx dev web` and `pnpm nx dev admin`. CI installs with pnpm, checks Prettier, and runs Nx lint, build, and typecheck. Current run instructions live in `docs/operations/local-development.md`. The workspace decision is [`docs/adr/0003-pnpm-nx-workspace.md`](../adr/0003-pnpm-nx-workspace.md).
