# Skills

Vendored skills support implementation. They are not product rules. Product and architecture docs win when they conflict with a generic skill.

Cursor discovers skill folders recursively under `.agents/skills/`. Category folders keep the tree grouped without leaving that discovery root.

## Layout

```text
.agents/skills/next/
.agents/skills/vercel/
.agents/skills/dotnet/
```

## Next.js (`.agents/skills/next/`)

- `next-dev-loop`
- `next-performance`
- `next-bundle-optimizer`
- `next-cache-components-adoption`
- `next-cache-components-optimizer`
- `next-partial-prefetching-adoption`
- `next-partial-prefetching-optimizer`
- `nextjs-app-architecture` — required for every new or changed Next.js feature

Source: [aurorascharff/nextjs-app-architecture-skill](https://github.com/aurorascharff/nextjs-app-architecture-skill), MIT, vendored at commit `e2b1bdd`. Project adaptations live in [`architecture/frontend-rules.md`](architecture/frontend-rules.md).

## Vercel (`.agents/skills/vercel/`)

- `deploy-to-vercel`
- `vercel-cli-with-tokens`
- `vercel-composition-patterns`
- `vercel-optimize`
- `vercel-react-best-practices`
- `vercel-react-view-transitions`
- `web-design-guidelines`
- `writing-guidelines`

Manifest: `skills-lock.json`

Some vendored Vercel skill files still mention the original install path `.agents/skills/<skill-name>`. In this repo the live path is `.agents/skills/vercel/<skill-name>/`.

## .NET (`.agents/skills/dotnet/`)

Relevant ASP.NET, EF, test, MSBuild, and upgrade skills are vendored. Blazor conversion, MAUI, and WinForms are excluded.

`mtp-hot-reload` has no `SKILL.md`; it points at `../dotnet-test-runner/SKILL.md`.

Open a skill body when the current task needs it. `nextjs-app-architecture` is required for Next.js feature work, not only for audits.
