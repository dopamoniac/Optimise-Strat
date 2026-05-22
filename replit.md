# OPTIMISE Strategy

A luxury French business consulting website for OPTIMISE Strategy — a firm specializing in legal, tax, and strategic architectures for entrepreneurs.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite (artifacts/optimise-strategy), hash-based SPA routing
- API: Express 5 (artifacts/api-server), served at `/api`
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod, `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Styling: Tailwind v4, custom gold luxury theme

## Where things live

- `artifacts/optimise-strategy/src/` — frontend source
  - `src/App.tsx` — main app with hash-based router
  - `src/index.css` — full luxury theme (gold, ivory, dark mode)
  - `src/components/home/` — homepage sections
  - `src/components/pages/` — all page components
  - `src/components/layout/` — Navigation, Footer, etc.
  - `src/components/luxury/` — premium UI primitives
  - `src/lib/router.tsx` — custom hash-based router context
- `artifacts/api-server/src/routes/` — Express route handlers
  - `leads.ts` — lead form submission + admin lead management
  - `newsletter.ts` — newsletter subscriptions
  - `admin.ts` — dashboard stats, blog posts, case studies
- `lib/db/src/schema/optimise.ts` — DB schema (Drizzle)
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth)
- `public/` — images, videos, favicon

## Architecture decisions

- Hash-based routing (`window.location.hash`) — the original app used this pattern; kept as-is for full parity
- All API calls from frontend go to `/api/...` (no proxy config needed — Replit shared proxy routes `/api` to the api-server)
- Prisma replaced with Drizzle ORM + PostgreSQL (originally SQLite via Prisma)
- `next-themes` kept (works fine without Next.js)
- `'use client'` directives in components are harmless no-ops in Vite

## Product

- Multi-page French luxury consulting site with full navigation
- Lead capture form (contact page) → stored in DB
- Newsletter signup → stored in DB
- Admin dashboard (hash: `#admin`) with login, lead management, blog/case study CMS
- Blog, case studies, services, methodology, international, offers pages

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Use `zod` (not `zod/v4`) in api-server — esbuild can't resolve the subpath export
- DB schema uses PostgreSQL (not SQLite like the original Prisma setup)
- Always run `pnpm --filter @workspace/db run push` after schema changes
- Admin login: email `admin@optimise.com`, password `optimise2024` (hardcoded in AdminLoginPage)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
