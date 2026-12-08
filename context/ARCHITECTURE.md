# Architecture — All-in-One Business Management SaaS
Version 1.0 | 2026-12-08 | Implementation baseline (proposed except React TS)

## 1. Source and scope
Source: Pasted markdown.md, MVP specification v1.0, sections 4–9; React TypeScript choice and subsequent architecture discussion. Read this document with [BOUNDARIES](BOUNDARIES.md), [BUSINESS_RULES](BUSINESS_RULES.md), [DATABASE_DESIGN](DATABASE_DESIGN.md), [API_SPEC](API_SPEC.md), [TASKS](TASKS.md), and [AGENTS](AGENTS.md). Source requirements take precedence over proposals; resolve conflicts explicitly.
Target: Myanmar clothing, cosmetics, small retail and online sellers. One shared commerce engine for manual, POS and Telegram sales. Fifteen working days is a pilot target, not a production-readiness guarantee.

## 2. Decisions
| ID | Decision | Status and reason |
|---|---|---|
| ADR-01 | React + TypeScript SPA | Confirmed and implemented |
| ADR-02 | Vite, React Router, Tailwind CSS v4, shadcn/ui, Lucide React | Confirmed and implemented; authenticated dashboard without SSR |
| ADR-03 | TanStack Query/Table, Zustand, React Hook Form, Zod, react-i18next, Recharts, OpenAPI TypeScript | Confirmed and implemented; explicit state ownership |
| ADR-04 | NestJS + TypeScript, REST/OpenAPI, Prisma, PostgreSQL | Proposed; relational consistency and one transaction |
| ADR-05 | Separate repositories (`all-in-one-management-frontend` + `all-in-one-management-backend`), modular monolith backend, GitHub Flow | Confirmed for frontend; avoid distributed backend transactions |
| ADR-06 | Shared schema, scoped tenant rows and composite foreign keys | Proposed; mandatory logical isolation |
| ADR-07 | Variant-based stock, single location, deduct on confirmation | Proposed deduction policy implements BR-03 |
| ADR-08 | Independent payment/fulfillment state; manual verification | Required by source |
| ADR-09 | Transactional outbox, Redis/BullMQ worker, grammY | Proposed; notifications outside transaction |
| ADR-10 | Integer whole-MMK money, Asia/Yangon business dates, UTF-8 | Required localization; representation proposed |
| ADR-11 | Immutable price/cost snapshots, recognize completed sales | Proposed reporting policy |
| ADR-12 | Fixed roles, server-side entitlements | Required; exact role permissions proposed |
| ADR-13 | Private S3-compatible evidence storage, secure cookie sessions | Proposed |
| ADR-14 | Multi-stage Docker + Nginx, Docker Compose, GitHub Actions CI & GHCR release | Confirmed for frontend |

## 3. System topology
```mermaid
flowchart TD
  W[React Business and POS SPA] --> A[NestJS REST API]
  P[React Platform Admin] --> A
  T[Telegram] --> H[Webhook adapter]
  H --> A
  A --> M[Domain modules]
  M --> D[(PostgreSQL)]
  M --> S[Object storage]
  D --> O[Outbox dispatcher]
  O --> R[(Redis queue)]
  R --> N[Notification worker]
  N --> T
```
One API process and one optional worker from the same repository, one primary database. Redis is not a financial or stock source of truth. Serve SPA and /api under same origin; TLS terminates at proxy. Telegram webhook routes are separately authenticated. Admin has a distinct authentication realm and route prefix.

## 4. Repository layout
```text
all-in-one-management-frontend/
├── .github/workflows/{ci,release}.yml
├── context/          # Authoritative product, architecture, API, UI, workflow & testing docs
├── contracts/openapi.json
├── docker/nginx.conf
├── src/
│   ├── app/          # Providers, router, layouts, guards, error boundaries
│   ├── features/     # Feature modules (landing, auth, business, dashboard, products, ...)
│   ├── shared/       # API client, generated OpenAPI types, UI primitives, hooks, lib, stores, config
│   ├── locales/      # English (en) and Myanmar (my) translation resources + i18n setup
│   ├── assets/
│   ├── styles/       # globals.css (Tailwind v4 + design tokens) and print.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── tests/            # Vitest setup, MSW mocks, Playwright E2E tests
├── AGENTS.md
├── Dockerfile
└── compose.yml

all-in-one-management-backend/
└── src/{modules,common,infrastructure}/   # NestJS modular monolith (domain, application, infrastructure, presentation)
```
Frontend and backend live in independent repositories coordinated through `contracts/openapi.json` (see [API_INTEGRATION.md](API_INTEGRATION.md)). Documentation lives in `context/` with `AGENTS.md` at repository root. Backend module folders: domain, application, infrastructure, presentation, index.ts. Domain is framework-free; application orchestrates; repository implements application port; controllers translate validated DTOs. Simple CRUD can remain thin without redundant entities/interfaces.

## 5. React boundaries & state management
Feature folders: landing, auth, business, employees, products, inventory, orders, pos, payments, expenses, dashboard, reports, subscriptions, telegram, settings, admin (created incrementally as implemented). Each contains api, hooks, components, pages, schemas, types, tests, and index.ts as needed. App owns router/providers/layouts/guards; shared owns generic UI/API client/utilities and never imports features. Feature cross-imports allowed only through public `index.ts` and acyclic approved dependency; prefer composing at route/app level. Contracts (`src/shared/api/generated/schema.ts`) are generated OpenAPI DTOs, not ORM models or server entities.

| State | Owner |
| --- | --- |
| Products, orders, inventory, payments, expenses, reports | TanStack Query |
| Authentication session | Session provider + TanStack Query |
| POS shopping cart | Zustand |
| Sidebar and UI preferences | Zustand |
| Form inputs | React Hook Form + Zod |
| Search, filters, pagination | URL search parameters |
| Local component UI state | React hooks |
| Active language | react-i18next |

TanStack Query owns server data (keys include `businessId`); cancel in-flight requests and clear old tenant cache/cart upon change/logout. Zustand holds POS cart and UI preferences only. Forms own inputs; URL owns filters, search and pagination. Server calculates totals, permissions, stock, payment status and reports; client previews are not authoritative.
Routes: /login, /register, /onboarding; /app/:businessId/{dashboard,pos,products,inventory,orders,payments,expenses,reports,employees,telegram,subscription,settings}; /admin/{businesses,users,subscriptions,plans}. Resource detail/edit routes nested. All screens include loading, empty, error and permission-denied states. Responsive desktop/tablet/mobile, keyboard-accessible POS, printable receipt (`src/styles/print.css`), Myanmar Unicode font and en/my translation keys. Hide cost/profit controls for unauthorized users; API also redacts those fields.

## 6. Security, operations and reliability
- Tenant context from authenticated membership, never raw client ID. Telegram resolves tenant from validated bot. Each object lookup uses tenant; platform admin operations explicit and audited.
- Secure HttpOnly SameSite cookies, HTTPS, CSRF protection for unsafe methods, session rotation/revocation, strong password hashing and rate limits. No long-lived tokens in local storage. Protect login, invitations, uploads and webhooks against abuse.
- Bot tokens encrypted at rest with key outside DB; never return/log token. Private evidence with short-lived authorized URLs, size/type checks, image decoding and tenant keys. Restrict product image access as configured; no public evidence.
- Structured logs with request ID, tenant ID, safe actor and error code; exclude secrets, screenshots and full customer contacts. Audit financial/role/stock/admin changes. Metrics: checkout conflicts, failed jobs, webhook lag, error rate.
- Separate environment secrets and DB credentials, migration job before rollout, daily encrypted backups with tested restoration, health/readiness checks, worker retry/dead-letter and monitoring. Do not expose DB/Redis ports publicly.
- CI gates: lint, strict typecheck, unit/integration tests using real PostgreSQL, build, browser smoke tests, migration checks. Deploy staging first; rollback app against backward-compatible migration; never blindly revert destructive schema.

## 7. Scope boundaries
In: all source P0 and baseline P1, manual Free/Pro activation/limits/admin, basic reports, Myanmar/English, one stock location. Out: automated gateways/recurring billing, Facebook bot, multi-warehouse, suppliers/purchase orders, full accounting/tax, offline POS, native mobile, complex promotion engine, general returns workflow, custom roles. Basic cancellation/refund recording remains essential. Source labels advanced subscriptions P2 but lists manual activation as functionality; baseline is included, automation deferred.

## 8. Unresolved decisions (record approval before relevant work)
| ID | Question | Recommended default | Decide by |
|---|---|---|---|
| D01 | Backend/infra stack | ADR-02–05 and 09–14 | Day 1 |
| D02 | Plan limits/prices/durations, bot entitlement | Configurable seed; do not invent commercial prices | Day 3 |
| D03 | Role matrix and staff transfer verification | Owner/manager verify; cashier cash only | Day 3 |
| D04 | Cost method and recognition | Current cost at confirmation; fulfilled sales, collections separate; estimate not accounting ledger | Day 5 |
| D05 | Deduction, stale quote, unpaid order timeout | Confirm atomically; reconfirm changed quote; no automatic expiry until policy approved | Day 6 |
| D06 | Delivery fee, discounts | Explicit owner-configured flat fee/pickup zero; authorized fixed MMK discount; no invented promotions | Day 6 |
| D07 | Refunds/returns | Recorded refund, no automatic restock; no post-shipment return workflow in pilot | Day 7 |
| D08 | Phone, township/city, notification destination | Normalize +95/09, tolerant validated local format; configurable text; approved private chat | Day 10 |
| D09 | Expired subscription behavior | Fall back to Free, retain read/export/fulfillment, block only new restricted actions | Day 3 |
| D10 | Retention, hosting, RPO/RTO, privacy | Set retention/restore objectives before real data | Day 14 |
| D11 | Exact definition of product limit | Count active products, not variants | Day 3 |
| D12 | Invitation/recovery delivery | Expiring one-time tokens; choose secure transport | Day 2 |
Decisions are not approved merely because documented. Baseline assumptions may be implemented behind configuration; don't fabricate pricing, credentials or customer information.
