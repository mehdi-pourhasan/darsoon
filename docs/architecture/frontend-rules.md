# Frontend development rules

These rules apply to every later change in `apps/web` and `apps/admin`. Product docs, locked decisions, and this file win when a generic skill conflicts with Darsikhoon architecture.

## Required Next.js architecture

Every new or changed Next.js feature follows [`.agents/skills/next/nextjs-app-architecture/SKILL.md`](../../.agents/skills/next/nextjs-app-architecture/SKILL.md).

That skill is the required layout for App Router work:

- Pages and layouts compose. They do not fetch or hold domain logic.
- Pages stay synchronous. Resolve `params` and `searchParams` at the page boundary.
- Feature components own server reads and receive ids, slugs, parsed filters, or records.
- `'use client'` stays on interactive leaves.
- The page owns the Suspense boundary. The feature owns the skeleton in the same file.
- Feature folders live under `src/features/` because both Next apps use `src/`.
- Shared UI primitives live in `src/components/`. Session, i18n, and other non-domain helpers live in `src/lib/` or `src/i18n/`.

Phase 0 skeleton pages may stay as shipped until that route is changed. The first later change to a route brings that route onto this architecture.

## Darsikhoon adaptations

The vendored skill examples sometimes read a local database or write through Server Actions. This repository keeps the locked BFF and API boundaries:

- Next never opens PostgreSQL and never imports Identity or EF types.
- Feature queries in `*-queries.ts` call the .NET API from the server, with the Next session cookie forwarded. They stay `server-only`.
- Browser writes go to Next BFF route handlers. The browser never calls `apps/api` directly.
- A Server Action may wrap a BFF-to-API write only when the auth cookie stays httpOnly and the API remains the mutation owner.
- Admin lists and CRUD continue to use Refine headless against the admin BFF.
- Price, tax, eligibility, and other business rules stay in .NET. Next may preview a quote. The API remains the source of truth.
- Map API DTOs at the query boundary. Components receive Darsikhoon view models, not API entity shapes.

## SOLID

Apply SOLID as module boundaries, not as a second domain layer inside Next.

- **SRP.** A page composes layout and Suspense. Data reads, forms, and business rules each have their own owner. Business rules live in the API.
- **OCP.** Add behavior by composing components. Follow [`vercel-composition-patterns`](../../.agents/skills/vercel/vercel-composition-patterns/SKILL.md). Avoid boolean prop modes.
- **LSP.** HTTP contracts stay substitutable. API responses use DTOs. Next view models stay compatible with those DTOs.
- **ISP.** Props and hooks stay narrow. Do not pass a wide user or tutor record into a client leaf that needs one or two fields.
- **DIP.** Next depends on the API contract, not on Identity, EF, or storage internals. `IFileStorage` is the backend example of the same rule.

## DRY

- Write shared session helpers, i18n setup, and UI primitives once per app.
- `apps/web/src/lib/session.ts` and `apps/admin/src/lib/session.ts` stay separate because the Next cookies are separate. That duplication is intentional.
- Do not copy price, tax, intro limits, or package rules into the frontend as a second implementation.
- Search the app for an existing helper, query, or component before adding another.
- Frontend install happens from the root pnpm workspace. Nx runs the existing app scripts. App architecture rules do not change.

## Single source of truth

| Data | Source of truth |
| --- | --- |
| Users, roles, catalog, courses, prices, tax | PostgreSQL through the .NET API |
| Sign-in session | API Identity cookie. The Next cookie only carries that session as httpOnly |
| Locale, shareable filters, paging | URL |
| Modal, tab, and draft UI | Local React state |
| Translations | `messages/fa.json` and `messages/en.json` |

Do not copy server records into a client store as a second source of truth. Zustand, Redux, or a similar store is allowed only for client UI state that cannot live in the URL or local component state.

## Data flow

```text
Browser
  -> Next page / BFF
       -> .NET API
            -> PostgreSQL
```

Default reads happen on the server. A client cache library is added only when a screen needs shared browser revalidation, polling, or optimistic updates. That choice is not locked yet.

## Related docs

- [`web.md`](web.md)
- [`admin.md`](admin.md)
- [`auth.md`](auth.md)
- [`../api/planned.md`](../api/planned.md)
- [`../decisions/locked.md`](../decisions/locked.md)
