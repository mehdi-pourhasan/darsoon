# Vercel

Two projects from the same GitHub repo `mehdi-pourhasan/darsoon`:

| Project | Root Directory | App |
| --- | --- | --- |
| web | `apps/web` | public site |
| admin | `apps/admin` | admin site |

## Status

GitHub and Vercel accounts are available. Importing the two projects is still a manual dashboard step. This machine has no Vercel CLI and no `.vercel` link. Apply the settings below during that import.

## Settings

- Framework: Next.js
- Production branch: `main`
- Preview: pull requests
- Root Directory stays `apps/web` or `apps/admin`. Do not set Root Directory to the repo root
- Enable **Include source files outside of the Root Directory** so Vercel can see the root `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `eslint.config.mjs`, `tsconfig.base.json`, `packages/frontend-shared`, and `packages/ui`
- The official frontend lockfile is the root `pnpm-lock.yaml`
- The root `package.json` declares `"packageManager": "pnpm@12.15.0"`. Vercel should detect pnpm from that field or from the lockfile
- If the default install does not use the workspace, set Install Command to a root pnpm install, for example `cd ../.. && pnpm install`
- Keep the Build Command as the app build. Vercel runs it from the Root Directory, so the current app script `next build` is enough
- Output stays the app `.next` directory
- Do not switch the Vercel build to `nx build web` or `nx build admin` from the repo root yet. That change would also require moving the locked Root Directory

## Until a public API exists

Vercel can host the skeleton. Pages that need API data show empty or API-unavailable states. Full stack testing stays local.

## Later

- Custom domain for web
- `admin.<domain>` for admin
- `API_INTERNAL_URL` pointing at the production API
- Optional later move of the Vercel build to Nx from the repo root
