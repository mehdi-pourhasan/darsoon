# Darsikhoon documentation

This folder is the complete written source for product behavior, architecture, current implementation, remaining work, and operations.

Agents still start at [`../implement.md`](../implement.md). After that, use this index.

## Read order

1. [`../implement.md`](../implement.md) — living status, locked decisions, what is built
2. [`../GLOSSARY.md`](../GLOSSARY.md) — domain terms
3. Product docs — what Darsikhoon must become
4. Architecture and API docs — how the code is shaped, including [`architecture/frontend-rules.md`](architecture/frontend-rules.md)
5. Phase docs — what to build next
6. Operations docs — how to run, test, and deploy

## Product

| Doc | Purpose |
| --- | --- |
| [product/overview.md](product/overview.md) | Brand, audience, scope, content policy |
| [product/pages-and-routes.md](product/pages-and-routes.md) | Full IA and URL map for web and admin |
| [product/roles.md](product/roles.md) | Payer, Learner, Tutor, Admin permissions |
| [product/flows.md](product/flows.md) | Discovery, signup, intro, booking, dashboards |
| [product/business-rules.md](product/business-rules.md) | Pricing, intro, sessions, payouts, reviews |
| [product/catalog-and-content.md](product/catalog-and-content.md) | Categories, topics, SEO pages, blog, workshops |

## Architecture

| Doc | Purpose |
| --- | --- |
| [architecture/overview.md](architecture/overview.md) | Monorepo shape and runtime topology |
| [architecture/frontend-rules.md](architecture/frontend-rules.md) | Required Next.js architecture, SOLID, DRY, and source of truth |
| [architecture/frontend-shared.md](architecture/frontend-shared.md) | Shared public frontend package |
| [architecture/ui.md](architecture/ui.md) | Shared form and button wrappers |
| [architecture/web.md](architecture/web.md) | Public Next.js app |
| [architecture/admin.md](architecture/admin.md) | Separate admin Next.js app |
| [architecture/api.md](architecture/api.md) | .NET 10 layers, packages, conventions |
| [architecture/auth.md](architecture/auth.md) | Identity, BFF cookies, roles |
| [architecture/data-model.md](architecture/data-model.md) | Current schema and future entities |
| [architecture/files-and-email.md](architecture/files-and-email.md) | Uploads, `IFileStorage`, MailHog |

## API

| Doc | Purpose |
| --- | --- |
| [api/current.md](api/current.md) | Endpoints that exist now |
| [api/planned.md](api/planned.md) | Future contracts by module |

## Phases

| Doc | Purpose |
| --- | --- |
| [phases/README.md](phases/README.md) | Phase map and branch policy |
| [phases/00-skeleton.md](phases/00-skeleton.md) | What Phase 0 delivered |
| [phases/01-auth-profile.md](phases/01-auth-profile.md) | Full auth and profile |
| [phases/02-catalog-tutor-profile.md](phases/02-catalog-tutor-profile.md) | Catalog and tutor pages |
| [phases/03-intro-course.md](phases/03-intro-course.md) | Intro meeting and course match |
| [phases/04-dashboards.md](phases/04-dashboards.md) | Payer and tutor dashboards |
| [phases/05-admin.md](phases/05-admin.md) | Admin operations |
| [phases/06-blog-workshops.md](phases/06-blog-workshops.md) | Blog infrastructure and workshops |
| [phases/07-production.md](phases/07-production.md) | Cloud files, real email, domain, API host |
| [phases/08-payments.md](phases/08-payments.md) | Future payment rails |

## Operations

| Doc | Purpose |
| --- | --- |
| [operations/local-development.md](operations/local-development.md) | Daily start, stop, first-time setup |
| [operations/docker.md](operations/docker.md) | Compose services, ports, volumes |
| [operations/environment.md](operations/environment.md) | Env vars and local secrets policy |
| [operations/ci-cd.md](operations/ci-cd.md) | GitHub Actions quality gates |
| [operations/vercel.md](operations/vercel.md) | Two frontend projects |

## Reference

| Doc | Purpose |
| --- | --- |
| [decisions/locked.md](decisions/locked.md) | Grill answers Q1–Q54 |
| [changelog.md](changelog.md) | Written change log |
| [known-issues.md](known-issues.md) | Current limitations and false alarms |
| [skills.md](skills.md) | Vendored Next, Vercel, and .NET skills |
| [adr/0001-phase-0-skeleton.md](adr/0001-phase-0-skeleton.md) | Phase 0 ADR |
| [adr/0002-documentation-map.md](adr/0002-documentation-map.md) | Why this docs tree exists |
| [adr/0003-pnpm-nx-workspace.md](adr/0003-pnpm-nx-workspace.md) | Why the repo uses a pnpm workspace and Nx |
| [adr/0004-shared-frontend-package.md](adr/0004-shared-frontend-package.md) | Why public frontend helpers live in one workspace package |
| [adr/0005-shared-ui-package.md](adr/0005-shared-ui-package.md) | Why shared form and button wrappers live in one workspace package |

## Writing rules

- Keep brand, copy, photos, bios, blog posts, and visual identity original to Darsikhoon.
- Document structure, flows, and business rules. Do not paste third-party marketing text.
- Update `implement.md` and `docs/changelog.md` after every feature, infrastructure change, or decision.
- Prefer these files over chat history. Chat is not the source of truth.
