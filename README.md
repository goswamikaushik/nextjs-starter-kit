# Next.js Boilerplate

A minimal Next.js 16 + React 19 starter boilerplate with App Router, Turbopack, Cache Components & Partial Prefetching enabled, React Compiler, TypeScript strict mode, Tailwind CSS v4, Zod environment validation, and a pre-configured ESLint/Prettier/Husky quality pipeline.

**Full documentation for developers and AI tools: [CLAUDE.md](CLAUDE.md)**

---

## Quick Start

```bash
pnpm install
```

Create a `.env` file at the project root (gitignored via `.env*`, or use the existing local `.env`):

```env
NEXT_PUBLIC_DOMAIN=http://localhost:3000
```

Then start the dev server:

```bash
pnpm dev    # http://localhost:3000
```

Node version specified in [.nvmrc](.nvmrc): `v24.15.0`.

---

## Tech Stack

| Layer           | Technology                                                       |
| --------------- | ---------------------------------------------------------------- |
| Framework       | Next.js 16.5.2 (App Router, Turbopack, Cache Components, PPR)    |
| UI Runtime      | React 19.3.1 + React Compiler (`babel-plugin-react-compiler`)    |
| Language        | TypeScript 5 (strict mode)                                       |
| Styling         | Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`)                    |
| UI Tooling      | shadcn/ui CLI configured (`components.json`, `radix-nova` style) |
| Env Validation  | Zod 4 (`^4.6.7`)                                                 |
| Package Manager | pnpm (`12.8.1`)                                                  |
| Code Quality    | ESLint 10 + Prettier 3.10.3 + Husky 9 + lint-staged 17           |

---

## Commands

| Command            | Purpose                                                       |
| ------------------ | ------------------------------------------------------------- |
| `pnpm dev`         | Start Next.js dev server                                      |
| `pnpm build`       | Production build (runs `lint` + `check-types` via `prebuild`) |
| `pnpm start`       | Start production server                                       |
| `pnpm lint`        | Run ESLint (`eslint-config-next`)                             |
| `pnpm prettier`    | Format all files with Prettier                                |
| `pnpm check-types` | TypeScript type-check (`tsc --noEmit`)                        |

Git hooks via Husky:

- `pre-commit`: runs `pnpm lint-staged` (`eslint --fix` + `prettier --write` on JS/TS, `prettier --write` on JSON/YAML/MD/HTML/CSS)
- `pre-push`: runs `pnpm build`

Adding shadcn/ui components (none installed yet; configured in [components.json](components.json)):

```bash
pnpm dlx shadcn@latest add <component>
```

---

## Key Conventions

- **Cache Components & Partial Prefetching are enabled** in [next.config.ts](next.config.ts) (`cacheComponents: true`, `partialPrefetching: true`) — export static `metadata` on pages/layouts rather than reading request headers dynamically
- **Tailwind CSS v4 uses `@tailwindcss/turbopack`** configured via `turbopack.rules` in [next.config.ts](next.config.ts) with theme tokens in [src/app/globals.css](src/app/globals.css) (no `postcss.config.mjs` or `tailwind.config.js`)
- **Centralize routes and metadata** — use `SITE_ROUTES` and `METADATA` from [src/constants/index.ts](src/constants/index.ts), which also drive `robots.ts` and `sitemap.ts`
- **No `useMemo`/`useCallback`/`React.memo`** — `reactCompiler: true` is enabled in [next.config.ts](next.config.ts)
- **Never access `process.env.*` directly in app code** — import validated values (`clientEnv`, `DOMAIN`) from [src/lib/env.ts](src/lib/env.ts)
- **Use `@/*` path aliases** (`./src/*` in [tsconfig.json](tsconfig.json)) instead of deep relative imports
- **Next.js 16 proxy convention** — if request middleware is added later, Next.js 16 uses `src/proxy.ts` rather than `middleware.ts`

See [CLAUDE.md](CLAUDE.md) for the full rule set and architecture notes.

---

## Project Structure

```text
public/
├── file.svg
├── globe.svg
├── next.svg
├── vercel.svg
└── window.svg

src/
├── app/
│   ├── favicon.ico
│   ├── globals.css         # Tailwind v4 import, @theme inline tokens, dark media query
│   ├── layout.tsx          # Root layout (Geist & Geist Mono fonts, root metadata)
│   ├── not-found.tsx       # Global 404 page
│   ├── page.tsx            # Root / starter page
│   ├── robots.ts           # /robots.txt (uses APP_ROUTES, AUTH_ROUTES, MARKETING_ROUTES)
│   └── sitemap.ts          # /sitemap.xml (uses MARKETING_ROUTES, AUTH_ROUTES)
├── constants/
│   ├── dashboard.ts        # tableMockData (68 sample rows for future dashboard use)
│   └── index.ts            # SITE_ROUTES, route groups, METADATA, SOCIAL_LINKS
└── lib/
    └── env.ts              # Zod env validation (clientEnv, DOMAIN)
```

See [CLAUDE.md](CLAUDE.md) for the file-by-file breakdown.

---

## Environment Variables

| Variable             | Required | Purpose                                    |
| -------------------- | -------- | ------------------------------------------ |
| `NEXT_PUBLIC_DOMAIN` | Yes      | Base URL for metadata, sitemap, robots.txt |

---

See [CLAUDE.md](CLAUDE.md) for architecture decisions, known gotchas, and AI agent guidelines.
