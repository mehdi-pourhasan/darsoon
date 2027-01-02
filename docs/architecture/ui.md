# Shared UI package

Path: `packages/ui`  
Package name: `@darsikhoon/ui`  
Nx project: `ui`

Both Next apps import shared form and button wrappers from this package. Next compiles it with `transpilePackages`. The package is not a Next app and has no pages.

## Why it exists

Web and admin used raw HTML controls with copied Tailwind classes. Shared wrappers now own that markup and styling, the same way a design-system library sits between the apps and native controls. App-specific layout, messages, and page chrome stay in each app.

The package uses HTML and Tailwind. It does not wrap ng-zorro or another component library.

## Current wrappers

Add a wrapper only when a current screen needs it. Later development can add more wrappers.

- `Field` — labeled field stack
- `Input` — text, email, password, and date
- `Textarea`
- `Select`
- `SearchableSelect` — combobox for searchable option lists
- `FileInput`
- `Button` with explicit variants `primary` and `secondary`

Progress bars and other unused controls are not in the package yet.

## Boundary

Shared wrappers live in `packages/ui`. Apps import a wrapper by path, such as `@darsikhoon/ui/button/button`. Do not add a barrel `index.ts`.

App-specific UI stays in that app's `src/components/` or feature folders. `LocaleSwitcher`, `SiteHeader`, and account panels stay in the app.

Internal option buttons inside `SearchableSelect` stay in the wrapper. App forms, pages, and feature components use the shared wrappers instead of raw `input`, `select`, `textarea`, or `button`.

The package does not own Next route files, messages, session cookies, or BFF forwarding. It does not validate user input.

## Models and constants

Wrapper props live in `packages/ui/src/models/`. Shared class strings live in `packages/ui/src/constants/classes.ts`. Optional properties stay forbidden. A missing click handler is `null`.

`SearchableSelect` receives generic `{ value, label }` options. `AddressFields` maps location codes and names into those options.

## Tailwind

Each app `globals.css` imports Tailwind and scans the package:

```css
@import "tailwindcss";
@source "../../../../packages/ui/src";
```

## Dependencies

- Each app declares `"@darsikhoon/ui": "workspace:*"`.
- `react` is a peer dependency.
- Versions come from the `catalog` in `pnpm-workspace.yaml`.

## Scripts

- `pnpm nx lint ui`
- `pnpm nx typecheck ui`

CI runs those two commands in the `ui` job.

## Vercel

Root Directory stays `apps/web` or `apps/admin`. Enable **Include source files outside of the Root Directory** so the install can see this package and the root lockfile.
