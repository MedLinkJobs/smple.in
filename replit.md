# FastBilling

The public marketing website for FastBilling, a fast invoicing/billing product for small businesses and freelancers — home, features, pricing, about, contact, book-a-demo, download, FAQ, privacy, and terms pages, with working contact/demo-request forms backed by the database.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/fastbilling` — the marketing site (React + Vite), served at `/`
- `lib/api-spec/openapi.yaml` — API contract (contact/demo-request endpoints)
- `lib/db/src/schema/contactMessages.ts`, `lib/db/src/schema/demoRequests.ts` — lead capture tables
- `artifacts/api-server/src/routes/leads.ts` — contact/demo-request route handlers

## Architecture decisions

- The request specified Next.js, but this workspace's supported artifact types are React + Vite (no Next.js scaffold available), so the site was built with React + Vite + Tailwind + shadcn/ui + Framer Motion instead — same visual/feature outcome, different framework.
- Contact and Book a Demo forms submit real data to the database via `/api/contact-messages` and `/api/demo-requests` rather than being non-functional placeholders.

## Product

A marketing/brand website for FastBilling with pages: Home, Features, Pricing, About, Contact, Book a Demo, Download, FAQ, Privacy Policy, and Terms. Contact and demo-request forms persist submissions to the database.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
