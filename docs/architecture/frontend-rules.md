# Frontend development rules

These rules apply to every later change in `apps/web`, `apps/admin`, `packages/frontend-shared`, and `packages/ui`. Product docs, locked decisions, and this file win when a generic skill conflicts with Darsikhoon architecture.

## Required Next.js architecture

Every new or changed Next.js feature follows [`.agents/skills/next/nextjs-app-architecture/SKILL.md`](../../.agents/skills/next/nextjs-app-architecture/SKILL.md).

That skill is the required layout for App Router work:

- Pages and layouts compose. They do not fetch or hold domain logic.
- Pages stay synchronous. Resolve `params` and `searchParams` at the page boundary.
- Feature components own server reads and receive ids, slugs, parsed filters, or records.
- `'use client'` stays on interactive leaves.
- The page owns the Suspense boundary. The feature owns the skeleton in the same file.
- Feature folders live under `src/features/` because both Next apps use `src/`.
- Shared UI primitives live in `@darsikhoon/ui`. App-specific UI stays in that app's `src/components/` or feature folders. App-owned session, i18n request loading, and other non-domain helpers live in that app's `src/lib/` or `src/i18n/`. Generic helpers that both apps need live in `@darsikhoon/frontend-shared`.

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

## Shared frontend package

`packages/frontend-shared` is the workspace package `@darsikhoon/frontend-shared`. Both Next apps depend on it with `workspace:*`. Next compiles it through `transpilePackages`.

Put code in the package only when web and admin would otherwise keep the same public helper. Import a package module by its path, such as `@darsikhoon/frontend-shared/utils/parse-json-text`. Do not add a barrel `index.ts`.

The package owns:

- generic JSON helpers in `utils/`
- API HTTP helpers in `lib/http/`
- generic BFF response helpers in `lib/bff/`
- session encode/decode and API auth cookie capture in `lib/session/`
- API Result models, current-user models, and shared cookie option types in `models/`
- HTTP, API path, font, and shared route constants that both apps use
- `i18n/routing.ts` and `i18n/navigation.ts`
- `useAuthForm`
- the shared Next config object in `next-config.mjs`, imported as `@darsikhoon/frontend-shared/next-config`

The package does not own Next route files, messages, UI, app session cookies, app BFF forwarding, or app-only constants and models. `i18n/request.ts` stays in each app because it loads that app's `messages/${locale}.json`.

## Shared UI package

`packages/ui` is the workspace package `@darsikhoon/ui`. Both Next apps depend on it with `workspace:*`. Next compiles it through `transpilePackages`.

Put a shared wrapper in the package when a current screen needs that control. Import a package module by its path, such as `@darsikhoon/ui/button/button`. Do not add a barrel `index.ts`. App forms use those wrappers instead of raw HTML controls. App-specific chrome stays in the app. See [`ui.md`](ui.md).

Internal package imports stay relative. App code keeps `@/` for files that belong to that app.

Tool config for the whole workspace lives at the repo root, not in the package:

- `eslint.config.mjs` is the only ESLint config. ESLint finds it by walking up from each project. Do not add a config per app.
- `tsconfig.base.json` holds the shared compiler options. Each project extends it. `incremental` is `false`, so TypeScript writes no `*.tsbuildinfo` files. Keep it explicit, because Next adds `incremental: true` when the option is missing.
- `pnpm-workspace.yaml` holds the `catalog`. A dependency used by more than one project gets its version there, and each `package.json` says `catalog:`.

Vercel Root Directory stays `apps/web` and `apps/admin`. The shared package lives outside those directories, so Vercel must keep source files outside the Root Directory visible.

## Validation

- No frontend project validates user input. That includes `apps/web`, `apps/admin`, `packages/frontend-shared`, and `packages/ui`.
- Forms, browser helpers, and BFF routes forward the submitted payload to the .NET API without schema checks, length checks, or required-field checks.
- HTML attributes such as `required` and `minLength` are frontend validation and stay off forms.
- All validation lives in the API, through FluentValidation, Identity, and service rules.
- The frontend may map a known API JSON payload into a TypeScript type so the UI can render it. That mapping is not input validation.
- A frontend validation rule is allowed only after it is explained and approved.

## Types and models

- Every TypeScript `type` or `interface` that describes data, a request or response body, form state, or a view model lives in `models/`. Put one concern per file, such as `models/profile.ts` or `models/user.ts`.
- Shared public models live in `packages/frontend-shared/src/models/`. Import them from `@darsikhoon/frontend-shared/models/...`.
- UI wrapper models live in `packages/ui/src/models/`. Import them from `@darsikhoon/ui/models/...`.
- App-only models stay in that app's `src/models/`. Import them from `@/models/...`.
- Do not declare types inline in components, routes, pages, or `lib/` files.
- Models are TypeScript types. They do not contain validation schemas.
- Keep the local type only when it is a private helper that never leaves its file. Move it to `models/` as soon as a second file needs it.
- Map unknown JSON into those types at the boundary. Do not trust `response.json()` with a type assertion.

## Constants

- Shared constants live in `constants/`, one file per concern.
- Constants used by both apps live in `packages/frontend-shared/src/constants/`. Import them from `@darsikhoon/frontend-shared/constants/api`, `@darsikhoon/frontend-shared/constants/http`, `@darsikhoon/frontend-shared/constants/routes`, or `@darsikhoon/frontend-shared/constants/cookies`.
- Shared UI class strings live in `packages/ui/src/constants/classes.ts`.
- App-only constants stay in that app's `src/constants/`. Import them from `@/constants/api`, `@/constants/routes`, and the other concern files.
- Put related constants in the same concern file, such as `constants/routes.ts` or `constants/api.ts`.
- A font loader such as Vazirmatn may stay in `constants/fonts/` because it is a Next font setup, not a string constant.
- Import constants from the concern file that owns them. Do not use barrel `index.ts` files.
- Do not declare cookie names, route paths, font loaders, HTTP status codes, or role names inline in components, routes, pages, or `lib/` files.
- Keep a local constant only when it never leaves its file. Move it to `constants/` as soon as a second file needs it.

## Optional values

- Optional properties and optional parameters are forbidden. Do not write `field?: Type` or `param?: Type`.
- A value is either present or `null`. Use `Type | null`.
- When a payload field may be `null`, type it as `Type | null`.
- Optional chaining (`?.`) is allowed only when a platform API returns `undefined`, and the result must be normalized to `null` or a concrete value before it leaves that function.

## Utils

- Generic helpers that are not domain logic live in `packages/frontend-shared/src/utils/` when both apps need them, such as `utils/parse-json-text.ts` and `utils/read-form-body.ts`.
- An app-only generic helper may live in that app's `src/utils/`.
- Keep a helper in `utils/` only when more than one place needs it.

## Type assertions

- TypeScript `as` assertions and angle-bracket assertions are forbidden in app and package code.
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

- Write generic HTTP, JSON, BFF response, i18n routing, and auth-form code once in `@darsikhoon/frontend-shared`.
- Write shared form and button wrappers once in `@darsikhoon/ui`.
- Write app-specific UI, messages, Next route files, and app session cookies once in that app.
- `apps/web/src/lib/session/web-session.ts` and `apps/admin/src/lib/session/admin-session.ts` stay separate because the Next cookies are separate. Both call the shared encode/decode helpers.
- HTTP to the API goes through `@darsikhoon/frontend-shared/lib/http/request-api`. Route handlers do not wrap `fetch` in their own try/catch.
- JSON is mapped into TypeScript models at the boundary. Native `fetch` stays in place. Axios and ky are not used. Frontend input validation is not used.
- Do not copy price, tax, intro limits, or package rules into the frontend as a second implementation.
- Search the shared package and the app for an existing helper, query, or component before adding another.
- Frontend install happens from the root pnpm workspace. Nx runs the existing app and package scripts. App architecture rules do not change.

## Single source of truth

| Data | Source of truth |
| --- | --- |
| Users, roles, catalog, courses, prices, tax | PostgreSQL through the .NET API |
| Sign-in session | API Identity cookie. The Next cookie only carries that session as httpOnly |
| Locale, shareable filters, paging | URL |
| Modal, tab, and draft UI | Local React state |
| Translations | each app's `messages/fa.json` and `messages/en.json` |
| Shared frontend helpers | `@darsikhoon/frontend-shared` |
| Shared UI wrappers | `@darsikhoon/ui` |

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

- [`frontend-shared.md`](frontend-shared.md)
- [`ui.md`](ui.md)
- [`web.md`](web.md)
- [`admin.md`](admin.md)
- [`auth.md`](auth.md)
- [`../api/planned.md`](../api/planned.md)
- [`../decisions/locked.md`](../decisions/locked.md)
