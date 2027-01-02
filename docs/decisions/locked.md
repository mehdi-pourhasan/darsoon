# Locked decisions

These answers closed the planning grill. Later changes need an explicit new decision and an `implement.md` update.

| ID | Decision |
| --- | --- |
| Q1 | Product brand is Darsikhoon. Domain starts on Vercel, custom domain later. |
| Q2 | Phase 0 is a runnable skeleton. Marketplace features come after. |
| Q3 | One monorepo. Frontends on Vercel. API deployed separately. |
| Q4 | Next App Router, `src/`, TypeScript, Tailwind 4, `next-intl`, pnpm. Latest stable Next. .NET 10. Skills from day one. |
| Q5 | Docker for local and CI. Production API host later. |
| Q6 | PostgreSQL. |
| Q7 | Next BFF. Auth cookie stays httpOnly. |
| Q8 | Official Next skills, Vercel skills from the reference frontend, relevant .NET skills. No MAUI, WinForms, or Blazor. |
| Q9 | GitHub Actions for quality. Vercel Git integration for deploy. |
| Q10 | Payments ignored for now. Future rails: rial, PayPal, crypto. |
| Q11 | Rebuild structure, pages, flows, and product feel. Original Darsikhoon text and images. Layout may stay close to a familiar marketplace. |
| Q12 | Persian default, English URLs, `fa` unprefixed, English `/en`. |
| Q13 | Skeleton auth is Identity email/password. Google later. |
| Q14 | `fa` and `en` from day one. |
| Q15 | Roles `Payer`, `Tutor`, `Admin` from day one. Dashboards later. |
| Q16 | GitHub and Vercel accounts are available. |
| Q17 | Production API later. Skeleton must run with Docker Compose. |
| Q18 | Skeleton email uses MailHog. |
| Q19 | Same structure and behavior; original Darsikhoon assets. Blog infrastructure later, current third-party posts not imported. |
| Q20 | Skeleton first, then full product rebuild without copying third-party assets. |
| Q21 | Separate from any other local Angular/.NET workspace. |
| Q22 | First Vercel project root is `apps/web`. |
| Q23 | Fake seed data only. |
| Q24 | Until a public API exists, Vercel shows skeleton/empty states. Full stack stays local. |
| Q25 | Blog infrastructure later, no imported articles. |
| Q26 | Workshops stay, with fake data. Yalda is out. |
| Q27 | Admin exists as a large-app structure, later `admin.<domain>`, custom UI on a free dashboard base. |
| Q28/Q33 | Site assets in `public/`. User uploads on Docker volume first, cloud later. |
| Q29/Q34 | Skeleton on `main`. Later features on branches, then merge. |
| Q30 | Yalda removed. Workshops remain. |
| Q31 | Separate `apps/admin`, separate local port, separate Vercel project. |
| Q32 | Refine headless + custom UI, no Clerk. |
| Q35 | Payer and tutor dashboards stay in `apps/web`. |
| Q36 | Shared API Identity. Separate BFF per Next app. Admin login requires `Admin`. |
| Q37 | Two Vercel projects. |
| Q38 | Uploads only through `IFileStorage`. Local first, cloud later, same upload API. |
| Q39 | `implement.md` is the living agent log and is updated after every change. |
| Q40/Q41 | Plan accepted. Phase 0 skeleton built, committed, and pushed to `main`. |
| Q42 | All vendored skills live under `.agents/skills/`, grouped as `next`, `vercel`, and `dotnet`. Cursor discovers them there recursively. |
| Q43 | New or changed Next.js features follow vendored `nextjs-app-architecture`, adapted to the BFF and .NET API. SOLID, DRY, and single source of truth are required development rules. |
| Q44 | Frontend package manager is pnpm. The root workspace owns `pnpm-lock.yaml`. Per-app `package-lock.json` files are removed. |
| Q45 | Nx is the monorepo task runner for `web`, `admin`, `frontend-shared`, `ui`, and the .NET projects. |
| Q46 | Local Next apps stay on the host. Docker Compose runs Postgres, MailHog, and the API. |
| Q47 | Public frontend helpers used by both Next apps live in `@darsikhoon/frontend-shared`. Shared form and button wrappers live in `@darsikhoon/ui`. App cookies, BFF forwarding, app-specific UI, messages, and Next route files stay in each app. Vercel Root Directory stays per app. |
| Q48 | Phase 1 public registration creates a regular user account with role `Payer`. Tutor signup, documents, and identity review belong to a later tutor phase. |
| Q49 | Before email confirmation, a visitor can use public pages and the web login and register links. Protected account flows stay closed. `apps/admin` stays a separate app and still requires role `Admin`. |
| Q50 | An address uses cascading searchable country, province, and city selects, then a free-text address. The API owns the location lists. Next does not keep a second copy of that geography. |
| Q51 | The paying account owns first name, last name, email, password, phone, birth date, address, how they heard about Darsikhoon, optional referral, and membership date. Membership date is written by the system. |
| Q52 | A learner owns first name, last name, birth date, and phone. A learner has no password. Subject interests wait until the Phase 2 catalog exists. |
| Q53 | Frontend projects do not validate user input. All validation lives in the .NET API. A frontend validation rule needs an explanation and approval first. |
| Q54 | Shared UI wrappers live in `@darsikhoon/ui` and use HTML plus Tailwind. The first set covers only the controls current screens already use. Later screens add more wrappers when needed. |

## Content correction after Q1/Q11

An early request asked to keep third-party text and images unchanged. That copy was not placed in the repository. The locked product rule is original Darsikhoon content with rebuilt structure and behavior.
