# Shared frontend package

Path: `packages/frontend-shared`  
Package name: `@darsikhoon/frontend-shared`  
Nx project: `frontend-shared`

Both Next apps import TypeScript source from this package. Next compiles it with `transpilePackages`. The package is not a Next app and has no pages.

## Why it exists

Web and admin used to keep byte-identical copies of public helpers. The current decision moves that public code into one workspace package. App cookies, BFF forwarding, app-specific UI, and Next route files stay in each app. Shared form and button wrappers live in `@darsikhoon/ui`.

## Boundary

Shared:

- `src/utils/` JSON helpers
- `src/lib/http/` API and BFF JSON helpers, including `requestApiBytes` and `sendBffJson`
- `src/lib/bff/json-error.ts` and `text-response.ts`
- `src/lib/session/encode-session.ts` and `api-auth-cookie.ts`
- shared models, including `models/user.ts` and `models/location.ts`
- constants that both apps use: API auth paths, default API URL, API auth cookie name, session cookie options, Vazirmatn, HTTP status and error strings including 204, JSON content type, BFF login/logout paths, login page path
- `src/i18n/routing.ts` and `src/i18n/navigation.ts`
- `src/features/user/hooks/use-auth-form.ts`
- `next-config.mjs`, imported as `@darsikhoon/frontend-shared/next-config`

Stays in each app:

- Next files: `page.tsx`, `layout.tsx`, `route.ts`, `proxy.ts`, `not-found.tsx`, `next.config.ts` wrapper, `src/i18n/request.ts`
- session cookie names and session modules
- app BFF forwarding, admin role gate, admin proxy
- app-specific UI, messages, and app-only constants and models

## Imports

Apps import package modules by path:

```ts
import { parseJsonText } from "@darsikhoon/frontend-shared/utils/parse-json-text";
```

Package `exports` map each subpath to the TypeScript source file. That map is the only resolution rule, so the apps have no `tsconfig` path alias for the package. Package files import each other with relative paths. There is no barrel `index.ts`.

## Dependencies

- Each app declares `"@darsikhoon/frontend-shared": "workspace:*"`. pnpm links the local folder and never looks for the package in a registry.
- `next`, `next-intl`, and `react` are peer dependencies, because the app that uses the package owns them.
- `server-only` is a normal dependency. Frontend packages do not depend on a validation library.
- Every version comes from the `catalog` in `pnpm-workspace.yaml`. The package and both apps must resolve to the same copy of `react` and `next`, and one version source keeps that true.

## Workspace config

ESLint and TypeScript base config live at the repo root in `eslint.config.mjs` and `tsconfig.base.json`. They apply to the apps and the package, so they do not belong to the package.

## Scripts

- `pnpm nx lint frontend-shared`
- `pnpm nx typecheck frontend-shared`

CI runs those two commands in the `frontend-shared` job. Web and admin jobs still lint, build, and typecheck each app.

## Vercel

Root Directory stays `apps/web` or `apps/admin`. Enable **Include source files outside of the Root Directory** so the install can see this package and the root lockfile. The shared Next config sets `outputFileTracingRoot` to the repo root so a production build can trace package files.
