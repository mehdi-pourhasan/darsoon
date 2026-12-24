# Known issues

## Hydration overlay with `data-cursor-ref`

A Next.js hydration warning can appear in the Cursor browser inspector. The diff shows `data-cursor-ref` on links. That attribute is injected by the inspector before React hydrates. Raw HTML from `http://localhost:3000` does not include it. Check the page in a normal browser before changing `SiteHeader`.

## Postgres host port 5433

This machine already uses 5432. Darsikhoon publishes Postgres on 5433. Inside Docker the API still uses `postgres:5432`.

## API container `libgssapi_krb5.so.2`

Npgsql may log that `libgssapi_krb5.so.2` is missing. Migrations and `/health` still succeed. A later Dockerfile can install the library if GSS auth is needed.

## Vercel projects not imported yet

The two Vercel projects still need a dashboard import with Root Directory `apps/web` and `apps/admin`.

## Skeleton auth shortcuts

- Email is marked confirmed at register.
- Welcome email failure does not block signup.
- Register-as-tutor creates a role only. It does not create a public tutor profile.

## Tests

API tests currently cover `/health` only.

## Default Next metadata leftovers

Phase 0 replaced the app UI. App READMEs now describe Darsikhoon instead of the create-next-app starter text.
