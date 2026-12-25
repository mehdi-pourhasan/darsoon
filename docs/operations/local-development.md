# Local development

## Prerequisites

- Docker Desktop with Compose
- Node.js 22 and npm
- .NET 10 SDK if you run the API outside Docker

## Editor

`.vscode/settings.json` hides every `bin` and `obj` folder from the Cursor/VS Code file explorer, search, and file watcher. The folders still exist on disk after `dotnet build` or `dotnet test`. Reload the window if they stay visible.

## First-time setup

From the repo root:

```bash
docker compose up --build
```

In two other terminals:

```bash
cd apps/web && npm install && npm run dev
cd apps/admin && npm install && npm run dev
```

`npm install` is required the first time, and again after `package.json` or lockfile changes.

## Daily start

You do not need `--build` or `npm install` every day.

If Compose services are already running, leave them.

If they are stopped:

```bash
docker compose up
```

Then:

```bash
cd apps/web && npm run dev
cd apps/admin && npm run dev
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

## Stop

- Next apps: `Ctrl+C` in those terminals
- Compose: `docker compose down`
- Keep volumes unless you intend to wipe data: `docker compose down -v` deletes Postgres and uploads

## Checks

- http://localhost:5001/health should return healthy
- Web home should show درسخون
- Admin login should open the empty dashboard with the seed admin
- Register/login mail appears in MailHog

## Common mistakes

- Starting Compose while another process owns 5432 is fine: Darsikhoon publishes 5433
- Opening the site before the API is healthy makes account pages show the API-down message
- Running `npm install` on every start is unnecessary
