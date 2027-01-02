# ADR 0005: Shared UI package

## Status

Accepted

## Context

Web and admin forms used raw HTML controls and repeated Tailwind classes. A design-system package can own labels, controls, and shared button variants, while each app keeps page chrome and messages. The earlier Q47 wording kept all UI in each app, which blocked a shared primitive layer.

## Decision

Add workspace package `@darsikhoon/ui` at `packages/ui`. Put shared wrappers there. Keep app-specific UI in each app. Start with the controls current screens already use. Add more wrappers when later screens need them. Keep HTML and Tailwind. Do not add ng-zorro or another component library.

## Consequences

Apps import wrappers from `@darsikhoon/ui/...`. App forms stop using raw `input`, `select`, `textarea`, and `button`. `docs/architecture/frontend-rules.md` and Q47 record the new share boundary. Lint and typecheck the package with `pnpm nx lint ui` and `pnpm nx typecheck ui`. Tailwind in each app scans `packages/ui/src`. Vercel import must keep files outside the Root Directory visible so the package and the root lockfile are available.
