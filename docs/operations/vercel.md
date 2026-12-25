# Vercel

Two projects from the same GitHub repo `mehdi-pourhasan/darsoon`:

| Project | Root Directory | App |
| --- | --- | --- |
| web | `apps/web` | public site |
| admin | `apps/admin` | admin site |

## Status

GitHub and Vercel accounts are available. Importing the two projects is still a manual dashboard step after the skeleton push.

## Settings

- Framework: Next.js
- Production branch: `main`
- Preview: pull requests
- Do not set Root Directory to the repo root
- The official frontend lockfile is the root `pnpm-lock.yaml`
- Keep **Include source files outside of the Root Directory** enabled so Vercel can see the root workspace files

## Until a public API exists

Vercel can host the skeleton. Pages that need API data show empty or API-unavailable states. Full stack testing stays local.

## Later

- Custom domain for web
- `admin.<domain>` for admin
- `API_INTERNAL_URL` pointing at the production API
