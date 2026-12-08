# Enforceable boundaries and contracts
Companion: ARCHITECTURE.md, BUSINESS_RULES.md, DATABASE_DESIGN.md, API_SPEC.md.

## Ownership and dependency matrix
| Module | Sole writer of | Public operations | Allowed domain dependencies |
|---|---|---|---|
| IAM | users, sessions, memberships, invitations | authenticate, resolveMembership, invite, changeRole, revoke | Subscription entitlement |
| Business | businesses, business_settings | create, update, getSettings, suspend | none |
| Subscription | plans, subscriptions, subscription_payment_requests | entitlements, assertLimit, submit, approve, reject | none |
| Catalog | categories, products, product_variants, product_images | listSellable, quoteVariants, create, archive | Subscription |
| Inventory | stock_balances, stock_movements | availability, initialize, adjust, deduct, restore | Catalog |
| Sales | orders, order_items, order_status_history, order_sequences | quote, createPending, confirm, checkout, transition, cancel, get | Catalog, Inventory, Payments, Business |
| Payments | payments, payment_evidence, refunds | record, attachEvidence, verify, reject, recordRefund, summarize | none; receives validated order facts from orchestrator |
| Expenses | expenses, expense_categories | create, edit, void, list, monthlySummary | none |
| Telegram | telegram_bots, telegram_customers, telegram_carts, telegram_cart_items, processed_updates | connect, disable, ingest, browse, cart, checkout, track | Catalog, Inventory, Sales, Business, Subscription |
| Reporting | derived views only | summary, timeSeries, bestSellers, lowStock, recent, collectionsByMethod | approved scoped read projections |
| Notifications | notification_logs | enqueue/dispatch, retry | delivery adapter; no business writes |
| Platform Admin | platform_admins, admin_audit_logs | listBusinesses/users, plan admin, approveSubscription, suspend | IAM, Business, Subscription |
| Infrastructure | outbox_events, idempotency_keys, audit_events | publish, claim, complete, record | none |

POS is an adapter (React feature and HTTP controller), not a data owner. Employee management is IAM. Onboarding, payment verification and subscription approval use application workflows that coordinate multiple modules; they are composition-root services, not circular dependencies. Reporting may query reviewed read-only SQL views that join tenant-owned data but must never mutate source tables. A foreign key is not permission to write another module's tables.

## Contract sketch (TypeScript)
```ts
type ID = string;
type Money = string; // canonical nonnegative integer MMK in JSON
type Actor = { kind:"MEMBER"; userId:ID; membershipId:ID }
 | { kind:"TELEGRAM"; botId:ID; customerId:ID }
 | { kind:"SYSTEM"; jobId:ID };
type TenantContext = Readonly<{ businessId:ID; actor:Actor; requestId:ID }>;
type Item = {variantId:ID; quantity:number};
type Command = { idempotencyKey:string };
type Tx = { readonly opaqueTransaction: unique symbol }; // internal adapter binds Prisma transaction
interface CatalogPort {
 quoteVariants(ctx:TenantContext, items:Item[], tx:Tx):Promise<QuotedItem[]>;
}
interface InventoryPort {
 deduct(ctx:TenantContext, orderId:ID, items:Item[], tx:Tx):Promise<void>;
 restore(ctx:TenantContext, orderId:ID, items:Item[], tx:Tx):Promise<void>;
 adjust(ctx:TenantContext, cmd:Adjustment, tx:Tx):Promise<void>;
}
interface PaymentsPort {
 record(ctx:TenantContext, order:OrderFacts, input:PaymentInput, tx:Tx):Promise<PaymentResult>;
 verify(ctx:TenantContext, order:OrderFacts, paymentId:ID, tx:Tx):Promise<PaymentResult>;
 summarize(ctx:TenantContext, order:OrderFacts, tx:Tx):Promise<PaymentSummary>;
}
interface SalesPort {
 quote(ctx:TenantContext, input:QuoteInput):Promise<Quote>;
 checkout(ctx:TenantContext, input:CheckoutInput & Command):Promise<OrderResult>;
 confirm(ctx:TenantContext, orderId:ID, cmd:Command):Promise<OrderResult>;
 cancel(ctx:TenantContext, orderId:ID, cmd:Command & {reason:string}):Promise<OrderResult>;
}
interface EntitlementsPort {
 assertFeature(ctx:TenantContext, feature:string, tx:Tx):Promise<void>;
 assertLimit(ctx:TenantContext, resource:"activeProducts"|"employees", tx:Tx):Promise<void>;
}
```
Illustrative signatures: DTO definitions in API_SPEC; compile actual opaque Tx type and structured return types during Day 1. Validate context at adapter and authorize operation at use case. Never accept actor/role/channel from untrusted body; channel derived from route. PlatformAdminContext separate, not a tenant bypass. No transaction/network handles in front-end DTOs. Public reads return copies/projections, not repository objects. Methods taking Tx must not open nested independent transactions. Payments order facts contain tenant, order ID, total, status; application coordinator obtains them under order lock; Payments validates tenant association and amount. Entitlement check and creation use same lock/transaction per business to prevent races.

## Transaction contract
- Checkout/confirm: claim idempotency, lock order if existing, validate quote/current catalog, deduct stock sorted by variant ID, write order/item snapshots/history, record applicable payment, write outbox and audit, commit. For new order insert before movement referencing order. No external calls. Rollback everything on failure.
- Cancellation: lock order, validate status, restore only if previously deducted, preserve payment history, create history/outbox. Verified balances require explicit refund handling; do not pretend cancelled means refunded.
- Payment verification/refund: lock order then payment, check amount and state, update payment/refund + outbox/audit atomically. No stock change. Restrict verification to authenticated permission.
- Onboarding: create business, owner membership, Free subscription together. Plan approval: lock request/subscription; enforce one decision, extend/activate, audit.
- Telegram ingress: persist durable inbox row keyed bot/update; acknowledge after persistence; process with retries, checkout key derived from stable cart confirmation ID. Clear cart only after committed sale (same tx or idempotent recovery).
- Outbox: event ID, version, tenant ID, aggregate ID, timestamp, minimal payload. Claim with lease, enqueue stable job ID, mark dispatched after accepted. At-least-once; unique notification key event+destination+template. External Telegram send is not exactly-once; record uncertain delivery, avoid claiming guarantee.

## Frontend Layer Boundaries

1. **App layer (`src/app/`)**: Providers, router, layouts, route guards, error pages.
2. **Feature layer (`src/features/<feature>/`)**: Self-contained vertical modules (`landing`, `auth`, `business`, `dashboard`, `products`, `inventory`, `orders`, `pos`, `payments`, `expenses`, `reports`, `employees`, `subscriptions`, `telegram`, `settings`, `admin`).
3. **Shared layer (`src/shared/`)**: Generic UI primitives, API client, QueryClient config, reusable hooks, formatting/validation helpers, UI store, env/app config.
4. **Generated contracts (`src/shared/api/generated/schema.ts`)**: Independent TypeScript definitions generated from `contracts/openapi.json`.
5. **Locales (`src/locales/`)**: Translation JSON bundles and `i18next` setup.

| Layer | Allowed Imports |
| --- | --- |
| `app` | `features/*` (public `index.ts` only), `shared`, `locales` |
| `features/<x>` | Own files, `shared`, `locales`, approved public `features/<y>` `index.ts` |
| `shared` | `shared` files and external libraries only |
| `shared/api/generated` | Standalone generated types |
| `locales` | Translation JSON resources and `i18next` |

Mandatory frontend rules:
- No circular dependencies.
- `src/shared/**` must never import from `src/features/**`, `src/app/**`, or `src/locales/**`.
- Features must never import private internals of another feature (`@/features/<other>/*`); only public `index.ts` exports (`@/features/<other>`) are allowed.
- Components and pages (`**/components/**`, `**/pages/**`) must never import `@/shared/api/client` directly; route reads and mutations through feature `api/` modules and TanStack Query hooks.
- Backend source code must never be imported into the frontend.

## Enforcement
- ESLint `no-restricted-imports` in `eslint.config.js` enforces frontend layer boundaries (`app -> features (index.ts) -> shared`, `locales` isolation, no direct `apiClient` in `components`/`pages`, and no backend imports); run `pnpm lint` locally and in CI. Server cross-module imports use `index.ts` public APIs only. No cycles, no Prisma in controllers/domain, no raw cross-owner writes, no imports from api into web.
- Add architecture tests scanning import graph and repository ownership allowlist; code review SQL and composite FK; test every tenant endpoint with two businesses; test cross-tenant IDs on writes and rows in reporting/cache/worker.
- Public contract changes require corresponding tests, OpenAPI/DTO updates, migration compatibility and ADR update. Avoid generic repository spanning all domains.
- Failure types: VALIDATION_ERROR, NOT_FOUND, FORBIDDEN, CONFLICT, INSUFFICIENT_STOCK, PRICE_CHANGED, INVALID_TRANSITION, ENTITLEMENT_REQUIRED, LIMIT_REACHED, IDEMPOTENCY_CONFLICT. Map centrally to API status.
