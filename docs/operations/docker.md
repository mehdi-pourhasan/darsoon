# Docker

File: `docker-compose.yml`

## Services

### postgres

- Image: `postgres:16`
- Database/user/password: `darsikhoon`
- Host publish: `5433:5432`
- Volume: `postgres-data`
- Healthcheck: `pg_isready`

Host port is 5433 so this machine can keep another local Postgres on 5432.

### mailhog

- Image: `mailhog/mailhog:v1.0.1`
- SMTP 1025, UI 8025

### api

- Built from `apps/api/Dockerfile`
- Host publish: `5001:8080`
- Depends on healthy Postgres and started MailHog
- Upload volume: `uploads:/data/uploads`
- Connection string uses `Host=postgres;Port=5432`

## Volumes

- `postgres-data`
- `uploads`

## Commands

```bash
docker compose up --build
docker compose up
docker compose down
docker compose config
docker compose logs api
```

## Known container note

API logs may mention missing `libgssapi_krb5.so.2`. Npgsql still migrates and serves `/health`. See `docs/known-issues.md`.

Next apps are not Compose services. Start them on the host from the repo root with `pnpm nx dev web` and `pnpm nx dev admin`. `API_INTERNAL_URL` stays `http://localhost:5001`. If the API is run outside Docker with `dotnet run`, Compose Postgres must stay up.
