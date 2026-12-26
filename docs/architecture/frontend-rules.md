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
- Shared UI primitives live in `src/components/`. Session, i18n, and other non-domain helpers live in `src/lib/` or `src/i18n/`. Generic helpers live in `src/utils/`.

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

## Types and models

- Every TypeScript `type` or `interface` that describes data, a request or response body, form state, or a view model lives in `src/models/` of its app. Put one concern per file, such as `models/auth.ts` or `models/user.ts`.
- Import types from `@/models/...`. Do not declare them inline in components, routes, pages, or `lib/` files.
- Zod schemas live in `src/models/` too. Derive types with `z.infer` next to the schema.
- Keep the local type only when it is a private helper that never leaves its file. Move it to `models/` as soon as a second file needs it.
- `apps/web` and `apps/admin` each keep their own `models/`. Do not share them across apps without a new decision.
- Parse unknown JSON with the Zod schema at the boundary. Do not trust `response.json()` with a type assertion.

## Constants

- Every shared constant lives in `src/constants/` of its app.
- Group constants by concern in a subdirectory, such as `constants/api/`, `constants/http/`, `constants/routes/`, `constants/cookies/`, `constants/roles/`, and `constants/fonts/`.
- Put one constant in each file, such as `constants/http/json-content-type.ts` or `constants/routes/login-path.ts`.
- Import constants from the file that owns them. Do not use barrel `index.ts` files.
- Do not declare cookie names, route paths, font loaders, HTTP status codes, or role names inline in components, routes, pages, or `lib/` files.
- Keep a local constant only when it never leaves its file. Move it to `constants/` as soon as a second file needs it.
- `apps/web` and `apps/admin` each keep their own `constants/`. Do not share them across apps without a new decision.

## Optional values

- Optional properties and optional parameters are forbidden. Do not write `field?: Type` or `param?: Type`.
- A value is either present or `null`. Use `Type | null`.
- Zod fields use `.nullable()` when the payload may send `null`. Do not use `.optional()`.
- Optional chaining (`?.`) is allowed only when a platform API returns `undefined`, and the result must be normalized to `null` or a concrete value before it leaves that function.

## Utils

- Generic helpers that are not domain logic live in `src/utils/` of each app, such as `utils/parse-json-text.ts` and `utils/read-request-json.ts`.
- Keep a helper in `utils/` only when more than one place needs it.

## Type assertions

- TypeScript `as` assertions and angle-bracket assertions are forbidden in app code.
- `as const` is also forbidden. Type the value with an explicit annotation or `satisfies`.
- Import aliases such as `import { locale as rootLocale }` are module renames, not type assertions, and stay allowed.
- ESLint enforces this with `@typescript-eslint/consistent-type-assertions` set to `never`.

## SOLID

Apply SOLID as module boundaries, not as a second domain layer inside Next.

- **SRP.** A page composes layout and Suspense. Data reads, forms, and business rules each have their own owner. Business rules live in the API.
- **OCP.** Add behavior by composing components. Follow [`vercel-composition-patterns`](../../.agents/skills/vercel/vercel-composition-patterns/SKILL.md). Avoid boolean prop modes.
- **LSP.** HTTP contracts stay substitutable. API responses use DTOs. Next view models stay compatible with those DTOs.
- **ISP.** Props and hooks stay narrow. Do not pass a wide user or tutor record into a client leaf that needs one or two fields.
- **DIP.** Next depends on the API contract, not on Identity, EF, or storage internals. `IFileStorage` is the backend example of the same rule.

## DRY

- Write shared session helpers, i18n setup, and UI primitives once per app.
- `apps/web/src/lib/session/web-session.ts` and `apps/admin/src/lib/session/admin-session.ts` stay separate because the Next cookies are separate. That duplication is intentional.
- HTTP to the API goes through each app's `src/lib/http/request-api.ts`. Route handlers do not wrap `fetch` in their own try/catch.
- JSON is parsed with Zod at the boundary. Native `fetch` stays in place. Axios and ky are not used.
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
