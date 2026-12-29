# Known issues

## Hydration overlay with `data-cursor-ref`

A Next.js hydration warning can appear in the Cursor browser inspector. The diff shows `data-cursor-ref` on links. That attribute is injected by the inspector before React hydrates. Raw HTML from `http://localhost:3000` does not include it. Check the page in a normal browser before changing `SiteHeader`.

## Postgres host port 5433

This machine already uses 5432. Darsikhoon publishes Postgres on 5433. Inside Docker the API still uses `postgres:5432`.

## API container `libgssapi_krb5.so.2`

Npgsql may log that `libgssapi_krb5.so.2` is missing. Migrations and `/health` still succeed. A later Dockerfile can install the library if GSS auth is needed.

## First pull request had no GitHub Actions runs

Pull request #1 and the merge to `main` created no workflow runs. Pull request #2 did start CI, and that run succeeded. CI now also runs on every branch push, so a later pull request still gets a run if GitHub misses the pull request event.

## Vercel projects not imported yet

The two Vercel projects still need a dashboard import with Root Directory `apps/web` and `apps/admin`. Import must keep Framework Next.js, production branch `main`, pnpm, and files outside the Root Directory visible so the root `pnpm-lock.yaml`, `eslint.config.mjs`, `tsconfig.base.json`, and `packages/frontend-shared` are available. This machine has no Vercel CLI link.

## pnpm peer warnings for ESLint 10

`pnpm peers check` reports that some ESLint plugins pulled by `eslint-config-next` still declare support through ESLint 9, while the repo root installs ESLint 10. Lint currently succeeds. Do not add `shamefully-hoist` to silence this.

## Skeleton auth shortcuts

- Email is marked confirmed at register.
- Welcome email failure does not block signup.
- Register-as-tutor creates a role only. It does not create a public tutor profile.

## Tests

API tests currently cover `/health` only.

## Default Next metadata leftovers

Phase 0 replaced the app UI. App READMEs now describe Darsikhoon instead of the create-next-app starter text.
