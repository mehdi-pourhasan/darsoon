# Changelog

## 2026-12-25 — unified agent skills

- Moved all vendored skills into `.agents/skills/next/`, `.agents/skills/vercel/`, and `.agents/skills/dotnet/`.
- Removed the separate `.cursor/skills` tree.
- Updated `AGENTS.md`, `implement.md`, `docs/skills.md`, `docs/architecture/overview.md`, `docs/decisions/locked.md`, and `docs/README.md` to the new paths.

## 2026-12-24 — documentation set

- Added `docs/` as the complete product, architecture, API, phase, and operations record.
- Documented current Phase 0 behavior, including BFF cookie names, file upload, admin empty tutor list, and local start workflow.
- Recorded remaining pages, business rules, future entities, and planned APIs.
- Updated `implement.md`, `README.md`, `AGENTS.md`, `GLOSSARY.md`, and app READMEs to point at this map.
- Added ADR 0002 for the documentation map.

## 2026-12-24 — Phase 0 skeleton

Commit: `b285acd` — Add the Phase 0 Darsikhoon monorepo skeleton.

- Created `apps/web`, `apps/admin`, and `apps/api`.
- Added Docker Compose, GitHub Actions, skills, Identity, BFF cookies, MailHog, and local file storage.
- Published host Postgres on `5433`.
- Stored chunked API auth cookies in Next httpOnly cookies.
