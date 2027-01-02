# Environment

Do not commit real secrets. `.env` files are gitignored. `.env.example` is the template.

## Next apps

| Variable | Default | Used by |
| --- | --- | --- |
| `API_INTERNAL_URL` | `http://localhost:5001` | web and admin BFF |

`apps/web/.env.example` and `apps/admin/.env.example` document this. Running Next from the repo root with pnpm or Nx does not move those files.

## API

| Key | Local host | Docker API |
| --- | --- | --- |
| `ConnectionStrings__Default` | `Host=localhost;Port=5433;...` | `Host=postgres;Port=5432;...` |
| `FileStorage__Root` | `uploads` | `/data/uploads` |
| `Smtp__Host` | `localhost` | `mailhog` |
| `Smtp__Port` | `1025` | `1025` |
| `Seed__AdminEmail` | `admin@darsikhoon.local` | same |
| `Seed__AdminPassword` | `ChangeMe_Admin_123!` | same |
| `Web__PublicBaseUrl` | `http://localhost:3000` | same |

`appsettings.json` already contains the local host defaults. Confirmation and reset emails use `Web__PublicBaseUrl`.

## Vercel

Until a public API exists, Vercel builds do not need a live API. Data pages must keep empty or API-down states.

When a public API exists, set `API_INTERNAL_URL` on both Vercel projects to that host. Do not expose a browser-side API URL for auth cookies.
