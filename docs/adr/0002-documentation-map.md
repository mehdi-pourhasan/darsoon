# ADR 0002: Documentation map

## Status

Accepted

## Context

Phase 0 shipped a runnable skeleton, but the product model, remaining pages, business rules, and operational details lived mostly in chat. `implement.md` was the living log, yet it only listed high-level decisions.

## Decision

Keep `implement.md` as the agent entry and living status file. Put the complete product, architecture, API, phase, and operations record under `docs/`. Update both `implement.md` and `docs/changelog.md` after every change.

## Consequences

A later agent can reconstruct current code, locked decisions, and remaining work without the original conversation. Product docs describe Darsikhoon behavior. They do not copy third-party assets.
