<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# Next.js Boilerplate — Frontend

> **Read [CLAUDE.md](CLAUDE.md) first.** It is the single source of truth —
> product context, full project structure, all conventions, known gotchas, NEVER-do rules.

---

## Summary for AI agents

Next.js 16.5.2 + React 19.3.1 starter boilerplate (App Router, Turbopack, Cache Components, Partial Prefetching, TypeScript strict, Tailwind CSS v4 with `@tailwindcss/turbopack`, Zod env validation). Dev server: `pnpm dev` at `http://localhost:3000`. This version has breaking changes from Next.js ≤15 — if middleware is added, Next.js 16 uses `src/proxy.ts`, not `middleware.ts`.

Full context in [CLAUDE.md](CLAUDE.md) including:

- **Minimal starter state** — only `/` ([src/app/page.tsx](src/app/page.tsx)), `not-found.tsx`, `robots.ts`, and `sitemap.ts` exist; `SITE_ROUTES` and `METADATA` in [src/constants/index.ts](src/constants/index.ts) define planned routes
- **Middleware convention** — no `src/proxy.ts` exists yet; if adding middleware, create `src/proxy.ts`, never `middleware.ts`
- **Cache Components & Partial Prefetching enabled** — export static `metadata` from `METADATA[SITE_ROUTES....]` rather than reading request headers dynamically
- **React Compiler is enabled** — never add `useMemo`, `useCallback`, or `React.memo`
- **All routes & env vars are centralized** — use `SITE_ROUTES` from [src/constants/index.ts](src/constants/index.ts) and `clientEnv` / `DOMAIN` from [src/lib/env.ts](src/lib/env.ts)

---

## Autonomy guidance

### Requires human review BEFORE executing

- Creating or changing `src/proxy.ts` (middleware) — affects every request
- Adding env vars — requires Zod schema update in `src/lib/env.ts` and deployment config
- Modifying `SITE_ROUTES` — cascades to metadata, `robots.ts`, `sitemap.ts`
- Changing [next.config.ts](next.config.ts) compiler/caching/Turbopack settings

### Safe for autonomous execution

- New pages following the `SITE_ROUTES` + static `METADATA` pattern
- Styling changes (Tailwind classes, CSS variables in `src/app/globals.css`)
- Bug fixes with narrow, clear scope

---

## Workflow

```bash
pnpm check-types   # TypeScript type check
pnpm lint          # ESLint
pnpm build         # Full production build (also runs lint + type-check)
```

---

## Manual command rule

**NEVER run code generation, schema pulls, type generation, migrations, or any build step the developer should control. Stop and tell the user the exact command to run.**

- Add shadcn component: `pnpm dlx shadcn@latest add <component>`
- Update / reinstall all shadcn components: `pnpm dlx shadcn@latest add --all --overwrite --yes`
- Type-check: `pnpm check-types`
- Full build: `pnpm build`
