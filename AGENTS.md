# Darsikhoon agents

Read `implement.md` first. It is the living source of decisions, architecture, implemented work, and remaining phases.

Then read:

1. `GLOSSARY.md` for domain terms
2. `docs/README.md` for the full documentation map

This repository is a Next.js + .NET monorepo:

- `apps/web` public site and payer/tutor dashboards
- `apps/admin` separate admin app
- `apps/api` ASP.NET Core API

Skills:

- Next.js: `.agents/skills/next/`
- Vercel: `.agents/skills/vercel/`
- .NET: `.agents/skills/dotnet/`

Documentation rules:

- Product behavior lives in `docs/product/`
- Current and planned APIs live in `docs/api/`
- Remaining work lives in `docs/phases/`
- Local run, Docker, CI, and Vercel live in `docs/operations/`
- Chat history is not the source of truth

Update `implement.md` and `docs/changelog.md` after every skeleton, feature, infrastructure change, decision, or documentation change.
