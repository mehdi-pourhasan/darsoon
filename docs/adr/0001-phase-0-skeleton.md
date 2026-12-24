# ADR 0001: Phase 0 skeleton

## Status

Accepted

## Context

Darsikhoon needs a runnable monorepo before marketplace features.

## Decision

Ship a Next.js web app, a separate Next.js admin app, and a .NET 10 API with Identity, PostgreSQL, local file storage, and MailHog. Keep the skeleton on `main`.

## Consequences

Later product work happens on feature branches. Vercel can host the two frontends before a public API exists.
