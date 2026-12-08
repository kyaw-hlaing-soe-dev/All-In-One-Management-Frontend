# Repository Guidelines

## Application Building Context

Read these files in order before implementing a feature or making an architectural decision. Paths are relative to the repository root.

1. [`context/project-overview.md`](project-overview.md) defines the product, MVP scope, and release criteria.
2. [`context/architecture-context.md`](architecture-context.md) describes system boundaries, data ownership, and business invariants.
3. [`context/ui-context.md`](ui-context.md) defines the dashboard theme, typography, layout, and component conventions.
4. [`context/code-standards.md`](code-standards.md) covers implementation conventions and verification.
5. [`context/ai-workflow-rules.md`](ai-workflow-rules.md) explains how to scope, verify, and deliver work.
6. [`context/progress-tracker.md`](progress-tracker.md) records the current phase, completed work, open decisions, and next steps.

Update the progress tracker after each meaningful implementation change. If a change affects the documented architecture, scope, storage model, or standards, update the relevant context file before continuing.

## Frontend Setup

The frontend uses React, Vite, JavaScript/JSX, and CSS. Check `package.json`, `vite.config.js`, and `eslint.config.js` before changing tooling. `index.html` loads `src/main.jsx`, which mounts `src/App.jsx`. Shared styles live in `src/index.css`. Put imported assets in `src/assets/` and files served by their original names in `public/`.

Run `npm ci` to install locked dependencies, `npm run dev` for local development, `npm run lint` and `npm run build` for checks, and `npm run preview` to serve the built bundle. Verify changed UI flows at mobile and desktop widths, including English and Myanmar Unicode where relevant.

## Commits and Pull Requests

Use short, lowercase commit subjects such as `add design system`. Summarize the change and checks in the pull request, link the relevant issue when available, and include screenshots for visible UI changes.

# Repository instructions for coding agents
Scope: entire All-in-One Business Management SaaS repo. React TypeScript frontend is confirmed. Proposed stack and unresolved decisions documented in ARCHITECTURE.md. When installed at repo root, companion docs live in docs/ (or co-located in this delivery). Read them before coding. Do not implement all modules at once; follow TASKS.md and complete one vertical slice.

## Authoritative documents
- ARCHITECTURE.md: stack, scope, ADRs and unresolved decisions.
- BOUNDARIES.md: module ownership, public contracts, transactions and dependencies.
- BUSINESS_RULES.md: invariant and acceptance policy.
- DATABASE_DESIGN.md: tables, integrity, indexes and migrations.
- API_SPEC.md: paths, DTO/error contract and access rules.
- TASKS.md: sequence, traceability and acceptance gates.
Original MVP source requirements override speculative enhancements. If conflicting rules change financial/security behavior, stop that slice and document the decision; continue unrelated work. Never invent pricing/limits or credentials.

## Non-negotiable rules
1. React TS + Vite, no Next.js migration. Keep strict TypeScript, feature architecture and tenant-scoped query keys. Shared never imports feature. Do not move backend business rules into React.
2. Modular monolith. Domain modules access other modules only through documented public API; no circular dependencies or direct cross-owner writes. No framework in business domain. POS/Telegram/manual share Sales use cases.
3. Tenant context from verified actor and membership/bot; tenant-scoped queries every time. No global find-by-id for tenant rows. Composite tenant FKs. Separate platform admin realm, explicit audited actions. Do not rely on frontend role controls.
4. Inventory sole stock writer, nonnegative quantity, append-only movement. Confirmation and POS stock changes atomic with order/payment/outbox. No network calls in transaction. Idempotency plus database uniqueness. Never implement check-then-unconditional-write.
5. Order lifecycle explicit and payment status independent; manual verification required. No arbitrary status mutation, erasing history, or automatic screenshot approval. Refund is separate recorded operation.
6. Integer whole-MMK amount in DB BIGINT, decimal strings over JSON, no floating point money. UTC storage, Yangon report date window, Myanmar Unicode. Snapshot prices/costs.
7. Never emit secrets, private evidence, user PII in logs. Encrypt bot tokens, rate-limit webhook/login/upload; tenant-private files; secure sessions and CSRF.
8. Do not add unrelated scope, microservices, complex event sourcing, online payment automation or offline POS. Do not apply destructive migrations/reset to non-dev DB.

## Workflow for each task
- Read relevant docs and existing implementation; select task ID; state assumptions and acceptance tests.
- Add/update public contract and schema/migration first where needed; implement owner module and orchestration; write tests; expose API; implement React UI using generated types.
- Add explicit permissions, tenant scoping, idempotency, audit and error handling. Verify both success and failure. Update docs for approved deviations.
- Run local checks, inspect diff, remove unused code and temporary files. Report actual commands/results, test failures and remaining work. Never claim a test passed without running it.

## Proposed commands (create scripts in F01; verify actual package scripts before using)
```sh
pnpm install
docker compose up -d postgres redis
pnpm db:migrate
pnpm db:seed
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm test:integration
pnpm test:e2e
pnpm build
```
Use pnpm lockfile; pin supported dependency versions at setup. .env.example contains placeholders only. CI runs lint, boundary checks, typecheck, unit, real PostgreSQL integration and build; Playwright smoke tests staging/local. Use isolated test DB, never production. For external integrations use adapter fakes plus controlled test bot validation. Test concurrent DB requests on separate connections.

## Review checklist
- [ ] Is ownership correct and dependency allowed?
- [ ] Can a different tenant or unauthorized role access data?
- [ ] Are all concurrent writes guarded with constraints and shared transaction?
- [ ] Does retry produce duplicate business effects?
- [ ] Does stale price or payment evidence alter data improperly?
- [ ] Is user-visible error actionable and safe?
- [ ] Are sensitive response fields redacted?
- [ ] Are documentation and source ID traceability current?
- [ ] Do acceptance tests actually pass?

