<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

---

# Next.js Boilerplate — Frontend

> Master knowledge base for all AI tools (Claude Code, Cursor, Copilot, Antigravity)
> and developers. Start here. Every other AI config file in this repo defers to this document.

---

## Product Context

A minimal Next.js 16.5.2 + React 19.3.1 starter boilerplate using the App Router, Turbopack, Cache Components & Partial Prefetching, React Compiler, TypeScript strict mode, Tailwind CSS v4, Zod environment validation, centralized route/metadata constants, and an ESLint/Prettier/Husky code-quality pipeline.

Currently, only the root `/` page ([src/app/page.tsx](src/app/page.tsx)) and global 404 ([src/app/not-found.tsx](src/app/not-found.tsx)) are implemented as pages. [src/constants/index.ts](src/constants/index.ts) pre-defines `SITE_ROUTES` and `METADATA` for planned marketing, auth, and app routes, and [src/constants/dashboard.ts](src/constants/dashboard.ts) provides sample `tableMockData` for future dashboard work.

---

## Tech Stack

| Layer           | Technology                                                                           |
| --------------- | ------------------------------------------------------------------------------------ |
| Framework       | Next.js 16.5.2 (App Router, Turbopack, Cache Components, PPR)                        |
| Language        | TypeScript 5 (strict mode)                                                           |
| UI Runtime      | React 19.3.1 + React Compiler (`babel-plugin-react-compiler`)                        |
| Styling         | Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`)                                        |
| UI Tooling      | shadcn/ui CLI configured (`components.json`, `radix-nova` style)                     |
| Env Validation  | Zod 4 (`^4.6.7`)                                                                     |
| Package Manager | pnpm (`12.8.1`), Node `v24.15.0` ([.nvmrc](.nvmrc))                                  |
| Code Quality    | ESLint 10 (`eslint-config-next` 16.5.2) + Prettier 3.10.3 + Husky 9 + lint-staged 17 |

---

## Quick Start

```bash
pnpm install
# .env already exists locally with dev defaults; create/update .env if missing
pnpm dev                    # http://localhost:3000
```

Required `.env`:

```env
NEXT_PUBLIC_DOMAIN=http://localhost:3000
```

---

## Commands Reference

| Command            | Purpose                                                             |
| ------------------ | ------------------------------------------------------------------- |
| `pnpm dev`         | Start dev server                                                    |
| `pnpm build`       | Production build (runs `lint` + `check-types` first via `prebuild`) |
| `pnpm start`       | Start production server                                             |
| `pnpm lint`        | Run ESLint                                                          |
| `pnpm prettier`    | Format all files with Prettier                                      |
| `pnpm check-types` | TypeScript type-check (no emit)                                     |

Git hooks in `.husky/`:

- [.husky/pre-commit](.husky/pre-commit): runs `pnpm lint-staged` ([.lintstagedrc.json](.lintstagedrc.json))
- [.husky/pre-push](.husky/pre-push): runs `pnpm build`

---

## Manual Command Rule

**NEVER run code generation, schema pulls, type generation, migrations, or any build step the developer should control. Stop and tell the user the exact command to run.**

Relevant commands for this project:

- Add a shadcn component: `pnpm dlx shadcn@latest add <component>`
- Type-check: `pnpm check-types`
- Full build (required before push, enforced by Husky pre-push): `pnpm build`

---

## Project Structure

### App Router — Entry Points

| File                                           | Purpose                                                                                   |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [src/app/layout.tsx](src/app/layout.tsx)       | Root layout: Geist & Geist Mono fonts, static root `METADATA[SITE_ROUTES.MARKETING.HOME]` |
| [src/app/page.tsx](src/app/page.tsx)           | Root `/` starter page (`Home`)                                                            |
| [src/app/not-found.tsx](src/app/not-found.tsx) | Global 404 page with link back to `/`                                                     |
| [src/app/robots.ts](src/app/robots.ts)         | `/robots.txt` — disallows `APP_ROUTES`, allows `AUTH_ROUTES` + `MARKETING_ROUTES`         |
| [src/app/sitemap.ts](src/app/sitemap.ts)       | `/sitemap.xml` — includes `MARKETING_ROUTES` + `AUTH_ROUTES`                              |
| [src/app/globals.css](src/app/globals.css)     | Tailwind CSS v4 import (`@import 'tailwindcss';`), `@theme inline`, dark mode CSS vars    |
| [src/app/favicon.ico](src/app/favicon.ico)     | Site favicon                                                                              |

### Constants & Utilities

| File                                                     | Purpose                                                                                         |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [src/constants/index.ts](src/constants/index.ts)         | `SITE_ROUTES`, `AUTH_ROUTES`, `APP_ROUTES`, `MARKETING_ROUTES`, `METADATA`, `SOCIAL_LINKS`      |
| [src/constants/dashboard.ts](src/constants/dashboard.ts) | `tableMockData` — 68 rows of sample mock data (currently unused)                                |
| [src/lib/env.ts](src/lib/env.ts)                         | Zod-validated env: parses `NEXT_PUBLIC_DOMAIN` with `z.url()`, exports `clientEnv` and `DOMAIN` |

### Root Configuration & Static Assets

| File                                       | Purpose                                                                                                                          |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| [next.config.ts](next.config.ts)           | `cacheComponents`, `partialPrefetching`, `reactCompiler`, `reactStrictMode`, AVIF/WebP images, `@tailwindcss/turbopack` CSS rule |
| [tsconfig.json](tsconfig.json)             | Strict TypeScript config with `@/*` -> `./src/*` path alias                                                                      |
| [components.json](components.json)         | shadcn/ui config (`radix-nova` style, RSC, TypeScript, Lucide icons, `@/components/ui`, `@/lib/utils`)                           |
| [eslint.config.mjs](eslint.config.mjs)     | ESLint flat config (`eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`)                                      |
| [.prettierrc](.prettierrc)                 | Prettier formatting rules + `prettier-plugin-tailwindcss`                                                                        |
| [.lintstagedrc.json](.lintstagedrc.json)   | Staged file lint/format rules                                                                                                    |
| [pnpm-workspace.yaml](pnpm-workspace.yaml) | pnpm build script allowlist (`sharp: false`, `unrs-resolver: false`)                                                             |
| `public/`                                  | Static SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`)                                                    |

---

## Architecture Decisions

- **Cache Components & Partial Prefetching enabled**: [next.config.ts](next.config.ts) sets `cacheComponents: true` and `partialPrefetching: true`. Export static `metadata = METADATA[SITE_ROUTES....]` from route files/layout rather than relying on dynamic request headers in metadata.
- **`SITE_ROUTES` and `METADATA` as single source of truth**: [src/constants/index.ts](src/constants/index.ts) defines `SITE_ROUTES`, derived route arrays (`AUTH_ROUTES`, `APP_ROUTES`, `MARKETING_ROUTES`), and per-route `METADATA` with canonical URLs. [src/app/robots.ts](src/app/robots.ts) and [src/app/sitemap.ts](src/app/sitemap.ts) consume these arrays directly.
- **Zod env validation at module load**: [src/lib/env.ts](src/lib/env.ts) validates `NEXT_PUBLIC_DOMAIN` with `z.url()` when imported, failing fast on misconfiguration instead of failing silently at runtime.
- **React Compiler enabled**: `reactCompiler: true` in [next.config.ts](next.config.ts) (`babel-plugin-react-compiler`) auto-optimizes renders. Avoid manual memoization (`useMemo`, `useCallback`, `React.memo`).
- **Tailwind CSS v4 with Turbopack**: Configured via `@tailwindcss/turbopack` in `turbopack.rules` inside [next.config.ts](next.config.ts) and CSS tokens in [src/app/globals.css](src/app/globals.css). No `tailwind.config.js` or `postcss.config.mjs`.
- **shadcn/ui ready (`radix-nova`)**: [components.json](components.json) is configured for `radix-nova` style and Lucide icons, though no `src/components/` files or `src/lib/utils.ts` exist yet. Adding components with `pnpm dlx shadcn@latest add <component>` will scaffold them at the configured aliases.

---

## Core Conventions

### Naming

- Page files: `page.tsx` (Next.js App Router convention)
- Barrel files: `index.ts` for re-exports and constants
- Hook files (when added): `use-{name}.ts`

### Imports

- Use `@/*` path aliases (`@/constants`, `@/lib/env`, etc.) configured in [tsconfig.json](tsconfig.json)
- Do not use deep relative `../../` imports
- Import route constants from `@/constants` (`SITE_ROUTES`), not hardcoded strings
- Import validated environment values from `@/lib/env`, not `process.env.*` directly

### Adding a New Page

1. Add or reuse the route key in `SITE_ROUTES` and `METADATA` in [src/constants/index.ts](src/constants/index.ts)
2. Create `src/app/<route>/page.tsx` (or within a route group) and export `export const metadata: Metadata = METADATA[SITE_ROUTES....];`
3. Verify [src/app/robots.ts](src/app/robots.ts) and [src/app/sitemap.ts](src/app/sitemap.ts) classify the route as intended

### Styling

- Define Tailwind v4 theme variables in [src/app/globals.css](src/app/globals.css) via `@theme inline` — do not create `tailwind.config.js`
- Prettier runs `prettier-plugin-tailwindcss` automatically on formatting

---

## Current Route & Feature Status

- **`/` ([src/app/page.tsx](src/app/page.tsx))**: Default Next.js starter landing page (`Home`).
- **`not-found` ([src/app/not-found.tsx](src/app/not-found.tsx))**: Basic 404 fallback linking back to `/`.
- **SEO routes**: [src/app/robots.ts](src/app/robots.ts) and [src/app/sitemap.ts](src/app/sitemap.ts) are live and driven by `APP_ROUTES`, `AUTH_ROUTES`, and `MARKETING_ROUTES`.
- **Planned routes in `SITE_ROUTES`**: `/about`, `/contact-us`, `/privacy-policy`, `/terms-of-service`, `/sign-in`, `/sign-up`, `/forgot-password`, `/dashboard`, `/profile`, `/charts` are declared in [src/constants/index.ts](src/constants/index.ts) but do not have `page.tsx` files yet.
- **Mock data**: `tableMockData` (68 entries) lives in [src/constants/dashboard.ts](src/constants/dashboard.ts) and is not currently imported anywhere.

---

## Environment Variables

| Variable             | Required | Default                 | Purpose                                                    |
| -------------------- | -------- | ----------------------- | ---------------------------------------------------------- |
| `NEXT_PUBLIC_DOMAIN` | Yes      | `http://localhost:3000` | Base URL for metadata canonical links, sitemap, robots.txt |

---

## Backend API Routes

This is currently a frontend-only project. No API routes exist (`src/app/api/` is not present) and no backend calls are made.

When adding API calls: use `DOMAIN` from `@/lib/env` where appropriate, and add any new client or server env vars to the Zod schema in [src/lib/env.ts](src/lib/env.ts).

---

## Access Control / Auth Flow

**Current state: No authentication or middleware is implemented.**

- No `src/proxy.ts` or `middleware.ts` exists
- Only `/` is implemented; planned `(app)` and `(auth)` routes in `SITE_ROUTES` do not exist yet
- Note for Next.js 16: if request interception/auth redirects are added later, Next.js 16 uses `src/proxy.ts` (not `middleware.ts`)

---

## Known Notes & Gotchas

1. **Routes in `SITE_ROUTES` without `page.tsx` files**: `SITE_ROUTES`, `METADATA`, `robots.ts`, and `sitemap.ts` reference `/about`, `/contact-us`, `/privacy-policy`, `/terms-of-service`, `/sign-in`, `/sign-up`, `/forgot-password`, `/dashboard`, `/profile`, and `/charts`, but only `/` currently exists. Visiting those URLs hits [src/app/not-found.tsx](src/app/not-found.tsx) until pages are implemented, and `/sitemap.xml` lists unimplemented `MARKETING_ROUTES` and `AUTH_ROUTES`.

2. **No `src/proxy.ts` yet (Next.js 16 middleware convention)**: Next.js 16 uses `src/proxy.ts`, not `middleware.ts`. Do not create `middleware.ts` if adding middleware later.

3. **`components.json` without `src/components/`**: shadcn/ui is configured in [components.json](components.json) (`radix-nova` style), but `src/components/` and `src/lib/utils.ts` do not exist until components are installed via `pnpm dlx shadcn@latest add <component>`.

4. **React Compiler + manual memoization**: `useMemo`, `useCallback`, and `React.memo` conflict with `reactCompiler: true` in [next.config.ts](next.config.ts). Do not use them.

5. **Unused constants and dependency**: `tableMockData` in [src/constants/dashboard.ts](src/constants/dashboard.ts), `SOCIAL_LINKS` in [src/constants/index.ts](src/constants/index.ts), and `"force": "^0.0.3"` in [package.json](package.json) are currently unused in `src/`.

6. **`globals.css` body font override**: [src/app/globals.css](src/app/globals.css) sets `font-family: Arial, Helvetica, sans-serif;` on `body`, while [src/app/layout.tsx](src/app/layout.tsx) provides `--font-geist-sans` and `--font-geist-mono` CSS variables mapped in `@theme inline`.

---

## NEVER-Do Rules

1. NEVER create `middleware.ts` — Next.js 16 uses `src/proxy.ts` for middleware.
2. NEVER hardcode route strings — use `SITE_ROUTES` from `@/constants`.
3. NEVER add `useMemo`, `useCallback`, or `React.memo` — React Compiler handles optimization.
4. NEVER create `tailwind.config.js` — Tailwind v4 config lives in CSS variables in [src/app/globals.css](src/app/globals.css).
5. NEVER use deep relative imports (`../../`) — use `@/*` path aliases.
6. NEVER add shadcn components by hand — run `pnpm dlx shadcn@latest add <component>`.
7. NEVER access `process.env.*` directly in components or pages — import from `@/lib/env`.
8. NEVER edit shadcn-generated files inside `src/components/ui/` once added — wrap them in `src/components/common/` instead.

---

## Actions Requiring Human Review Before Executing

- Creating or modifying `src/proxy.ts` (middleware) — affects every request
- Adding new env vars — requires updating [src/lib/env.ts](src/lib/env.ts) Zod schema AND deployment config
- Modifying `SITE_ROUTES` — cascades to metadata, `robots.ts`, and `sitemap.ts`
- Modifying [next.config.ts](next.config.ts) (`cacheComponents`, `partialPrefetching`, `reactCompiler`, Turbopack rules)

### Safe for autonomous execution

- Creating new pages using `SITE_ROUTES` and static `METADATA` exports
- Styling changes (Tailwind classes, CSS variables in [src/app/globals.css](src/app/globals.css))
- Bug fixes with narrow, clear scope
- Creating custom components in `src/components/common/` (once `src/components/` is introduced)
