# Ordexa progress

## Phase 1 — 12 December 2026

Reviewed frontend 06cd157 and backend 73de775. Updated the audit, architecture, scope, API compatibility, development, release and task guidance in context. The [audit](AUDIT.md) records commands, counts, dependency findings and limits. [Tasks](TASKS.md) identifies implementation gates.

The public bilingual preview and shell are reusable. The backend serves a greeting. Production login, shop operations, marketing and Telegram journeys remain pending. The earlier 15-day SaaS roadmap is superseded.

## Decisions

- Confirm the plan before phase 2. Assume one shop, preserved business scope, same-origin cookie JWT and CSRF protection. Resolve self-registration versus owner onboarding and staff permissions.
- Locate Strivo source if available. Confirm the desired dashboard metrics and sales recognition date before chart work.
- Coordinate backend database inventory, provider selection, Monid coverage, data retention, usage limits and staging access. No credentials belong in this repository.
- Confirm remote rename timing, branch protection and release ownership. The proposed production Compose owner is the backend.

## Structure update

Moved application configuration into src/app/config, renamed the entry component to App.tsx and moved i18next setup to src/i18n/index.ts. Translation resources stay in src/locales. The business-profile and sales-assistant directories replace the business and telegram paths. ESLint discovers feature folders. Nginx now uses nginx/default.conf.

Lint, formatting, TypeScript production build, eight Vitest tests, the Chrome smoke test and Compose configuration validation passed. The large-bundle warning persists. Production Docker execution remains unverified.

## Boundary checks and preorder scope

The architecture test now runs with the frontend suite. Nine tests, typecheck, lint and formatting passed. The [preorder process](BUSINESS_RULES.md#customer-preorders) assumes out-of-stock requests with manual owner conversion. Live submission requires verified identity, server persistence and the Orders contract. Future-dated in-stock requests remain a product decision.

## Dashboard navigation

Moved workspace controls into the sidebar and mobile drawer. All 10 tests, TypeScript and layout lint passed. Chrome verified hover expansion without content movement and mobile language switching. Touch-only tablet behavior remains unverified.

Removed the sidebar logo, shop and currency row, and desktop toggle. All 10 tests, TypeScript and layout lint passed. Chrome verified desktop hover, a mobile drawer language change and an expanded sidebar with tablet touch emulation. Physical tablet testing remains open.

Restored the Ordexa sidebar logo while keeping the shop row and desktop toggle hidden. All 10 tests passed, including the updated logo assertion.
