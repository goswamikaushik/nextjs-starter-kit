# Next.js Boilerplate

A production-ready Next.js 16 + React 19 boilerplate with feature-based architecture, Cache Components & Partial Prefetching enabled, a complete chart showcase, auth page scaffolding, and a strict code-quality pipeline.

**Full documentation for developers and AI tools: [CLAUDE.md](CLAUDE.md)**

---

## Quick Start

```bash
pnpm install
```

Create a `.env` file at the project root (gitignored via `.env*`):

```env
NEXT_PUBLIC_DOMAIN=http://localhost:3000
```

Then start the dev server:

```bash
pnpm dev    # http://localhost:3000 → redirects to /dashboard
```

---

## Tech Stack

| Layer           | Technology                                                     |
| --------------- | -------------------------------------------------------------- |
| Framework       | Next.js 16.5.1 (App Router, Turbopack, Cache Components, PPR)  |
| UI Runtime      | React 19.3.1 + React Compiler                                  |
| Language        | TypeScript 5 (strict)                                          |
| Styling         | Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`)                  |
| Components      | shadcn/ui (radix-nova) + Base UI (`@base-ui/react`) + radix-ui |
| Charts          | Recharts 3.8.0                                                 |
| Tables          | TanStack Table 8                                               |
| State           | Redux Toolkit 2 + redux-persist                                |
| Env             | Zod 4 validation                                               |
| Package Manager | pnpm (`12.8.1`)                                                |
| Code Quality    | ESLint 10 + Prettier 3 + Husky 9 + lint-staged 16              |

---

## Commands

| Command            | Purpose                                         |
| ------------------ | ----------------------------------------------- |
| `pnpm dev`         | Dev server                                      |
| `pnpm build`       | Production build (runs lint + type-check first) |
| `pnpm start`       | Production server                               |
| `pnpm lint`        | ESLint                                          |
| `pnpm prettier`    | Format all files                                |
| `pnpm check-types` | TypeScript check (no emit)                      |

Add shadcn components: `pnpm dlx shadcn@latest add <component>`
Update / overwrite all shadcn components: `pnpm dlx shadcn@latest add --all --overwrite --yes`

---

## Key Conventions

- **Middleware is `src/proxy.ts`**, not `middleware.ts` — Next.js 16 convention
- **Cache Components & Partial Prefetching are enabled** in `next.config.ts` (`cacheComponents: true`, `partialPrefetching: true`) — export static `metadata = METADATA[SITE_ROUTES....]` on each `page.tsx` (and root fallback in `src/app/layout.tsx`) rather than calling `headers()` in root `generateMetadata()`
- **Tailwind CSS v4 uses `@tailwindcss/turbopack`** configured via `turbopack.rules` in `next.config.ts` (no `postcss.config.mjs` or `tailwind.config.js`)
- **Never hardcode routes** — use `SITE_ROUTES` from `@/constants`
- **Page files are thin shells** — export static `metadata` and render the feature component from `src/features/{group}/{feature}/`
- **Never use `useSelector`/`useDispatch`** — use `useAppSelector`/`useAppDispatch` from `@/redux/hook`
- **No `useMemo`/`useCallback`/`React.memo`** — React Compiler is enabled and handles this
- **Never access `process.env.*` directly** — import from `@/lib/env`

See [CLAUDE.md](CLAUDE.md) for the full rule set.

---

## Project Structure

```
src/
├── app/                    # Next.js App Router (thin page shells + static metadata)
│   ├── (app)/              # App routes: /dashboard, /profile, /charts
│   ├── (auth)/             # Auth routes: /sign-in, /sign-up, /forgot-password
│   ├── (marketing)/        # Public routes: /about, /contact-us, /privacy-policy, /terms-of-service
│   ├── layout.tsx          # Root layout (Geist font, theme provider, fallback metadata)
│   ├── not-found.tsx       # Global 404 page
│   ├── page.tsx            # Root / (redirects to /dashboard)
│   ├── robots.ts           # /robots.txt
│   └── sitemap.ts          # /sitemap.xml
├── features/               # All actual page logic, co-located by feature
│   ├── app/                # Dashboard, Profile, Charts components
│   ├── auth/               # Sign-in, Sign-up, Forgot-password components
│   └── marketing/          # About, Contact, Privacy, Terms components
├── components/
│   ├── ui/                 # shadcn/ui primitives (read-only)
│   ├── area-charts/        # Recharts area chart variants
│   ├── bar-charts/         # Recharts bar chart variants
│   ├── line-charts/        # Recharts line chart variants
│   ├── pie-charts/         # Recharts pie/donut chart variants
│   ├── radar-charts/       # Recharts radar chart variants
│   ├── radial-charts/      # Recharts radial bar chart variants
│   └── common/             # Shared reusable components (e.g. ThemeProvider)
├── constants/              # SITE_ROUTES, METADATA, mock data
├── lib/                    # env.ts (Zod), utils.ts (cn)
├── hooks/                  # use-mobile.ts
├── redux/                  # store.ts, hook.ts
└── proxy.ts                # Next.js 16 middleware
```

See [CLAUDE.md](CLAUDE.md) for the file-by-file breakdown.

---

## Environment Variables

| Variable             | Required | Purpose                                    |
| -------------------- | -------- | ------------------------------------------ |
| `NEXT_PUBLIC_DOMAIN` | Yes      | Base URL for metadata, sitemap, robots.txt |

---

See [CLAUDE.md](CLAUDE.md) for architecture decisions, known gotchas, NEVER-do rules, and the full feature reference.
