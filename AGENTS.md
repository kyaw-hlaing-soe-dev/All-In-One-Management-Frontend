# Ordexa frontend guidelines

Use context/ as the documentation root. Read the [audit](context/AUDIT.md), [development guide](context/DEVELOPMENT.md) and [current scope](context/project-overview.md) first. Preserve the demo and business isolation. Ship a tested vertical slice per branch, use focused Conventional Commits and record verification and outstanding issues. Obtain approval for destructive changes, major upgrades, resets or breaking contracts.

## Documentation Map

Read the relevant docs in `context/` before implementing a feature or changing architectural boundaries:

- [context/ARCHITECTURE.md](context/ARCHITECTURE.md) — Technology stack, directory layout, state ownership, and architectural decisions.
- [context/BOUNDARIES.md](context/BOUNDARIES.md) — Layer dependency rules, cross-feature import limits, and ESLint enforcement.
- [context/GIT_WORKFLOW.md](context/GIT_WORKFLOW.md) — GitHub Flow (`main`-only), branch naming, Conventional Commits, PR rules, and versioning.
- [context/code-standards.md](context/code-standards.md) — File naming, TypeScript strictness, formatting, and component conventions.
- [context/ui-context.md](context/ui-context.md) — Design tokens, Myanmar/English typography, responsive layout, and status badge rules.
- [context/API_INTEGRATION.md](context/API_INTEGRATION.md) — Separate-repository OpenAPI workflow, `apiClient`, error handling, and tenant query keys.
- [context/API_SPEC.md](context/API_SPEC.md) — REST API v1 contract, endpoints, permissions, and error protocol.
- [context/BUSINESS_RULES.md](context/BUSINESS_RULES.md) — Business invariants and acceptance criteria.
- [context/TESTING.md](context/TESTING.md) — Vitest + React Testing Library, MSW mocking, and Playwright E2E strategy.
- [context/DEPLOYMENT.md](context/DEPLOYMENT.md) — Multi-stage Docker build, Nginx proxy configuration, Docker Compose, and GHCR release workflow.
- [context/TASKS.md](context/TASKS.md) — Frontend foundation checklist and 20-day vertical delivery plan.
- [context/progress-tracker.md](context/progress-tracker.md) — Verified progress, current phase, and open decisions.

## Non-Negotiable Rules

1. **Feature-based modular architecture**: Keep code separated into `src/i18n/`, `src/app/`, `src/features/`, `src/shared/`, `src/locales/`, and `src/styles/`.
2. **Strict import boundaries**:
   - `src/shared/` must never import from `src/features/`, `src/app/`, `src/i18n/`, or `src/locales/`.
   - Features must not import private files from another feature; cross-feature imports go through the target feature's `index.ts` only.
   - Components and pages must never call the HTTP client (`@/shared/api/client`) directly—route server reads and mutations through feature `api/` and `hooks/`.
   - Never import backend source code into the frontend.
   - Never edit `src/shared/api/generated/schema.ts` manually; regenerate it from `contracts/openapi.json` via `pnpm api:generate`.
3. **Tenant isolation & state ownership**:
   - TanStack Query owns server state; every tenant-scoped query key must include `businessId`.
   - Clear cached tenant data and the POS shopping cart when switching businesses or logging out.
   - Zustand owns client UI preferences and the POS cart only. React Hook Form + Zod own form state. URL search params own search, filters, and pagination.
   - Authoritative totals, permissions, stock deductions, and order transitions belong to the backend API—never implement authoritative business logic in React.
4. **Myanmar localization & money**:
   - Support English (`en`) and Myanmar Unicode (`my`) across labels, forms, and feedback states.
   - Format money in whole MMK (`Intl.NumberFormat` / integer canonical strings from JSON)—never use floating-point arithmetic for currency.
5. **Security**:
   - Never commit `.env` files or place private keys, credentials, or bot tokens in `VITE_*` variables.

## Standard Commands

```sh
pnpm install
pnpm dev
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test:ci
pnpm api:generate
pnpm build
```
