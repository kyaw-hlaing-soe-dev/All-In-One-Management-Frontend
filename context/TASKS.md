# Fifteen-day delivery plan and acceptance gates
Target: controlled pilot, one experienced full-stack developer with reusable components or small team. Estimate not promise; preserve critical quality gates and delay pilot when unsafe. Prioritize P0; RBAC security gate despite source P1. Tasks implement vertical slices (schema + use case + API + UI + tests), not separate unfinished layers.

| Day | Task IDs and deliverable | Dependencies | Acceptance criteria |
|---|---|---|---|
| 1 | F01 pnpm/Vite/Nest skeleton, Docker PostgreSQL/Redis, strict TS, lint boundaries, CI; F02 architecture ADRs/contract stubs and baseline migrations | none | fresh checkout boots; CI lint/typecheck/build; health endpoint; decide D01 |
| 2 | A01 registration/login/logout/profile/session; A02 tenant onboarding and Free seed; recovery/invite token foundation | F01 | owner creates business atomically; secure session, CSRF, failed login rate limits; two tenants cannot read each other |
| 3 | A03 settings MMK/Yangon/en-my; R01 invite/list/assign/revoke fixed RBAC; S01 entitlement checks and plan configuration | A01/A02 | sidebar follows capabilities, backend denies staff actions; invite replay fails; last owner protected; product/employee limits configured |
| 4 | C01 product/categories/SKU/images/search/variants UI and API | A03/S01 | default + size/color variant; tenant uniqueness; archive; image upload; no cost leaks |
| 5 | I01 balances, adjust, ledger, thresholds, low stock; I02 real DB races | C01 | adjust audit, negative reject, ledger reconciliation, last-unit concurrent decrement test |
| 6 | O01 quote, pending orders, order item snapshots, delivery/pickup, discounts; O02 shared checkout/confirm and idempotency | I01 | correct totals; changed quote rejected; pending has no stock; confirm once; rollback verified |
| 7 | O03 transitions/cancel/history; P01 cash/COD/transfer evidence/verify/reject/refund; outbox | O02 | cancel restores once, independent status, screenshot pending, unauthorized verify fails, refund <= payment |
| 8 | POS01 responsive product search/cart/checkout/receipt/history | O02/P01 | real checkout via same Sales; cash change correct; repeat request returns same order |
| 9 | E01 expense categories/create/edit/void/filter; D01 dashboard summaries/charts/reports | O03/P01 | void excluded; cost snapshots; Yangon date tests; staff sees restricted projection |
| 10 | T01 bot connect/webhook/inbox/settings/en-my; T02 categories/search/photos/details/availability | C01/I01/S01 | validated secret, encrypted token, duplicate update handled, disabled bot denied |
| 11 | T03 cart/quantity/remove; T04 delivery info/phone/pickup/fee/summary/confirm | T02/O02 | cart scoped; price revalidation; same stock as POS; customer order appears in dashboard |
| 12 | T05 COD/KBZPay/WavePay evidence; T06 tracking/status/staff alerts and durable notification worker | T04/P01 | evidence restricted; order tracking own only; retries; outage does not roll back sale |
| 13 | S02 subscription requests/manual approval/expiry/downgrade; ADM01 admin login/business/user/plan/subscription screens | S01/P01 | separate admin realm; one approval; plan usage; old data preserved; audit logs |
| 14 | Q01 security/integration and localization; Q02 staging/migrations/backup restore; fix blockers | all | release suite green, no cross-tenant access, no double sale/refund; recovery tested |
| 15 | Q03 pilot rollout TLS/monitoring/config, smoke test, owner walkthrough, known issues | Q01/Q02 | acceptance signoff; no Sev-1/2 bugs; documented rollback and support |

## Source requirements traceability
Ranges reference every feature group in Pasted markdown.md v1.0 §4.
| Source IDs | Task(s) | Acceptance evidence |
|---|---|---|
| AUTH-01–04 | A01/A02 | signup, login/logout, edit user, business creation |
| AUTH-05–08 | A03 | settings, MMK/Yangon, language toggle |
| RBAC-01–07 | R01 | invite/list/roles, server tests/sidebar |
| SUB-01–04 | S01/S02 | plan catalog/current subscription |
| SUB-05–08 | S01/S02/ADM01 | manual approval, feature/counter limits |
| INV-01–09,14–15 | C01 | product CRUD/archive/categories/images/SKU/cost/price/search/variants |
| INV-10–13 | I01/I02 | balances/adjust/history/low stock |
| ORD-01–08,13–15 | O01/O02 | creation/list/detail/line items/customer/number/totals/discount/source/delivery |
| ORD-09–12 | O03/P01 | transitions/cancel/history/payment status |
| POS-01–15 | POS01/O02/P01 | cart/search/quantity/remove/totals/payment/checkout/deduct/receipt/history |
| EXP-01–11 | E01 | CRUD/void/categories/amount/date/method/description/filter/monthly summary |
| DASH-01–12 | D01 | all KPIs/charts/best sellers/low stock/recent/date filter/payment breakdown |
| BOT-01–08 | T01 | connection/webhook/tenant/welcome/info/enable/messages/language |
| BOT-09–16 | T02 | browse/search/details/images/MMK/live stock/out-of-stock |
| BOT-17–23 | T03/T04 | cart add/list/quantity/remove/validation/totals/discount policy |
| BOT-24–35 | T04 | identity/phone/address/township/pickup/fee/payment/summary/confirm/number/order/deduct |
| BOT-36–42 | T05/P01/T06 | COD, instructions, proof, manual verification and notification |
| BOT-43–49 | T06 | tracking and all relevant status/staff notifications |
| BOT-50–55 | T06/O03/P01 | dashboard filtering/source/management/status/customer details/new order alerts |
| ADM-01–07 | ADM01/S02 | admin login/business/users/subscriptions/activation/plans/verification |
| BR-01–10 | O02,P01,I02,T03,A03,R01,T06 | invariants in BUSINESS_RULES and release suite below |

## Release test matrix (must pass)
- [ ] SEC-01 A/B tenant isolation for lists, details, writes, FK injection, API cache, invoices/evidence, worker jobs, reports and bot callback.
- [ ] SEC-02 staff role denial and cost/profit redaction, revoked membership, last owner protection; CSRF, session expiry, admin realm, upload validation.
- [ ] TX-01 simultaneous POS and Telegram last-item checkout (real concurrent connections) exactly one completes.
- [ ] TX-02 loss of response then retry: identical order, one stock movement, same payment/outbox. Different body with same key 409.
- [ ] TX-03 inject exception after deduction/new order/insertion: all rolled back.
- [ ] TX-04 concurrent confirm/cancel and duplicate cancellation: legal state; restoration once.
- [ ] PAY-01 screenshot pending, reject/verify permission, partial payment, COD delivered-unpaid, capped refund, no stock effect.
- [ ] SUB-01 concurrent product/invite creation at quota, expiry downgrade, duplicate approval, no data deletion.
- [ ] BOT-01 repeated update, stale callback, wrong customer, disabled bot, price change; private evidence.
- [ ] BOT-02 external send fails, event persists/retries, worker restart recovers leased jobs.
- [ ] REPORT-01 sold then price/cost edit, cancelled order, void expense, refund, no duplicate joins, Yangon midnight; validate expected fixture totals.
- [ ] UX-01 end-to-end register > business > product > stock > POS > receipt; manual and Telegram orders visible together; en/my Unicode and mobile.
- [ ] OPS-01 fresh and upgrade migrations; staging health; encrypted backup restored; secrets excluded; logs redact PII; rollback rehearsal.

## Definition of done (each task)
Acceptance test green, scoped queries and composite FK checks, authorization, DTO validation, typed API client and loading/empty/error UI, unit and PostgreSQL integration tests as relevant, accessibility and translation keys, code review, migrations reversible operationally, documentation updated. No mock-only checkout claimed complete. No hardcoded credentials or commercial plan pricing.

## Frontend Foundation Setup Checklist

### Project Foundation
- [x] Initialize independent GitHub repository (`all-in-one-management-frontend`)
- [x] Initialize React 19 + strict TypeScript + Vite
- [x] Configure `pnpm` (`pnpm-lock.yaml`, `"packageManager": "pnpm@10.0.0"`)
- [x] Configure composite strict TypeScript (`tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`) and `@/*` aliases
- [x] Configure Tailwind CSS v4 and `shadcn/ui` primitives (`components.json`, `src/shared/components/ui/`)
- [x] Configure ESLint and Prettier (`.prettierrc`, `.prettierignore`)

### Architecture
- [x] Create feature-based folders (`src/app`, `src/features`, `src/shared`, `src/locales`, `src/styles`)
- [x] Configure router, providers, layouts, guards, and error boundaries
- [x] Configure ESLint module boundary enforcement (`eslint.config.js`)
- [x] Configure TanStack Query and Zustand (`ui.store.ts`, `query-client.ts`)
- [x] Configure environment variables (`.env.example`, `src/shared/config/env.ts`)
- [x] Configure OpenAPI type generation (`contracts/openapi.json` + `pnpm api:generate`)
- [x] Configure Myanmar (`my`) and English (`en`) locales (`react-i18next`)

### Quality & Infrastructure
- [x] Configure Vitest and React Testing Library (`vitest.config.ts`, `tests/setup.ts`)
- [x] Configure Playwright and MSW (`playwright.config.ts`, `tests/mocks/`, `tests/e2e/`)
- [x] Create `Dockerfile`, `docker/nginx.conf`, and `compose.yml`

### GitHub Workflow
- [ ] Protect `main` branch in GitHub repository settings
- [x] Configure PR/issue templates and `CODEOWNERS` (`.github/`)
- [x] Configure GitHub Actions CI (`.github/workflows/ci.yml`) and release workflow (`.github/workflows/release.yml`)
- [x] Document architecture, workflow, and guidelines in `AGENTS.md`, `README.md`, and `context/`

## Risk / contingency
15 days highly aggressive: front-load tenure/security and commerce; if late simplify dashboard visuals, barcode/receipt polish, message customization and admin screens rather than remove integrity or tenant controls. Telegram shopping + payment + status notification is P0, not optional. Baseline manual subscription in release; automation deferred. Any source feature deferred must be recorded with ID, owner approval, risk and next date; do not silently redefine done. Release only after Q01–03.
