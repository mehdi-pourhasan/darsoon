# Local development

## Prerequisites

- Docker Desktop with Compose
- Node.js 22 and pnpm 12
- Nx is installed by `pnpm install`. A global Nx install is not required
- .NET 10 SDK if you run the API outside Docker, or if you restore, build, or test the API through Nx

## Editor

`.vscode/settings.json` hides every `bin` and `obj` folder from the Cursor/VS Code file explorer, search, and file watcher. The folders still exist on disk after `dotnet build` or `dotnet test`. Reload the window if they stay visible.

The same file points DotRush at `apps/api/Darsikhoon.slnx`, so C# go-to-definition and find-references load the API solution from the repo root. Install the DotRush extension. If the .NET 10 SDK is not in the default Program Files location, set the user setting `dotrush.roslyn.dotnetSdkDirectory` to that SDK folder. Reload the window after installing DotRush or changing those settings.

Official formatting stays on the CLI: `pnpm nx format:write` and `pnpm nx format:check --all`. Workspace settings do not pin an editor formatter extension.

## First-time setup

From the repo root:

```bash
pnpm install
docker compose up --build
```

In two other terminals, still from the repo root:

```bash
pnpm nx dev web
pnpm nx dev admin
```

`pnpm install` is required the first time, and again after `package.json` or `pnpm-lock.yaml` changes. Do not install `apps/web` or `apps/admin` with npm. `pnpm nx dev web` runs the existing `dev` script, so the site stays on port 3000. `pnpm nx dev admin` stays on port 3001. The plugin targets `next:dev` and `next:start` use the same ports.

## Daily start

You do not need `--build` or `pnpm install` every day.

If Compose services are already running, leave them.

If they are stopped:

```bash
docker compose up
```

Then:

```bash
pnpm nx dev web
pnpm nx dev admin
```

Use `docker compose up --build` only after API or Dockerfile changes.

## URLs

| Service | URL |
| --- | --- |
| Web | http://localhost:3000 |
| Admin | http://localhost:3001 |
| API | http://localhost:5001 |
| Health | http://localhost:5001/health |
| MailHog | http://localhost:8025 |
| Postgres on host | localhost:5433 |

## Seed admin

- Email: `admin@darsikhoon.local`
- Password: `ChangeMe_Admin_123!`

## API outside Docker

Compose Postgres must still be up.

```bash
cd apps/api
dotnet run --project src/Darsikhoon.Api
```

Local API connection uses host port `5433`.

## API restore, build, and test through Nx

From the repo root, restore the solution first:

```bash
dotnet restore apps/api/Darsikhoon.slnx
```

Then:

```bash
pnpm nx build Darsikhoon.Api
pnpm nx test Darsikhoon.Api.Tests
```

Nx `build` runs `dotnet build --no-restore --no-dependencies`, so restore stays a separate step. Nx builds the dependent projects first from the project graph. Daily app start is still Compose plus `pnpm nx dev web` and `pnpm nx dev admin`.

## Stop

- Next apps: `Ctrl+C` in those terminals
- Compose: `docker compose down`
- Keep volumes unless you intend to wipe data: `docker compose down -v` deletes Postgres and uploads

## Format and lint

From the repo root:

```bash
pnpm nx format:write
pnpm nx format:check --all
pnpm nx lint web
pnpm nx lint admin
pnpm nx lint frontend-shared
pnpm nx typecheck frontend-shared
pnpm nx lint ui
pnpm nx typecheck ui
pnpm lint
```

`pnpm nx format:write` formats files changed since the last commit. `pnpm nx format:check --all` checks the whole repo. Official lint is `pnpm nx lint web`, `pnpm nx lint admin`, `pnpm nx lint frontend-shared`, and `pnpm nx lint ui`. Those targets run the existing `eslint` scripts. `pnpm lint` runs every lint target. The plugin target `eslint:lint` is inferred by `@nx/eslint` for `web`, `admin`, `frontend-shared`, and `ui`. It is not the official lint command.

C# is not formatted with Prettier. Use `dotnet format apps/api/Darsikhoon.slnx` only when a C# change needs formatting.

Automatic ESLint fixes are opt-in:

```bash
pnpm --filter web exec eslint --fix
pnpm --filter admin exec eslint --fix
```

## Checks

- http://localhost:5001/health should return healthy
- Web home should show درسخون
- Admin login should open the empty dashboard with the seed admin
- Register confirmation mail and password-reset mail appear in MailHog
- An unconfirmed user can open public pages and `/account`, and cannot open learner or profile-edit flows
- After confirmation, the web account page should show the signed-in user while the API is up

These checks were last run on the pnpm/Nx daily stack: Compose plus `pnpm nx dev web` and `pnpm nx dev admin`. Format and official lint were also rechecked with `pnpm nx format:check --all`, `pnpm nx lint web`, `pnpm nx lint admin`, `pnpm nx lint frontend-shared`, and `pnpm nx lint ui`.

## Common mistakes

- Starting Compose while another process owns 5432 is fine: Darsikhoon publishes 5433
- Opening the site before the API is healthy makes account pages show the API-down message
- Running `pnpm install` on every start is unnecessary
- Installing with npm inside an app recreates a second lockfile and is not the workspace path
