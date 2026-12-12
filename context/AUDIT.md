# Ordexa frontend audit

Reviewed on 12 December 2026 at `06cd157` against backend `73de775`. Both repositories started clean on main. This report describes those revisions. [Tasks](TASKS.md) tracks implementation.

## What a user can do

`main.tsx` mounts BrowserRouter and the app providers. The router serves the bilingual landing page, login, registration, a workspace path and a fallback. The landing stock example uses local state. The dashboard layout accepts only the demo business and a recognized module. Every module renders the same title and empty panel. A URL constant for onboarding does not create a route.

The auth forms validate input and call session hooks. Successful mutations populate Query cache. The sibling API serves a greeting, so login, registration and session recovery cannot work end to end. Product form, variant editor and product API files are empty. Across tracked TS/TSX files, 41 under src and nine under tests have zero bytes. Navigation labels are a poor measure of feature coverage.

## Disposition

| Decision | Evidence and next action |
| --- | --- |
| KEEP | React 19, strict TypeScript, Vite, Router, Tailwind tokens, Lucide, working Radix primitives, bilingual landing, stock example, desktop sidebar, mobile dialog, error boundary, Query setup, MMK and Yangon helpers. Preserve demo tests. |
| REFACTOR | Reuse form schemas, session hooks and business keys after contract alignment. Split demo and authenticated routing. Localize raw failure text. ThemeProvider currently manages language. Add real theme state and dark tokens separately. |
| MOVE | As each feature comes online, move business settings into business-profile and actual Telegram controls into sales-assistant. Keep compatibility exports for callers. Retain src/locales as the existing translation root. |
| REPLACE | Replace the empty workspace body one route at a time with API-backed screens. Replace legacy All in One copy in titles, navigation and public assets with Ordexa during UI migration. |
| REMOVE | Retire stale 15-day SaaS instructions. Review empty legacy files and .gitkeep entries only after checking references and obtaining removal approval. |
| CREATE | Protected routing, profile, product/category/variant forms, inventory, customers, orders, sales analytics, handover, evidence reports and seven-day plan review. Add real loading, empty, error and retry paths. |

No Strivo source, executive metrics, conversational onboarding, intelligence signals or scenario implementation was identified in either repository. Request a source location before estimating reuse. Application source already uses TS/TSX. Recharts and TanStack Table have manifest entries but no source imports. Retain them for the first real chart and list. Framer Motion is absent. Add it with a justified interaction and reduced-motion support.

## Risks in priority order

1. The two OpenAPI snapshots disagree. Regenerating the frontend from the current backend would remove schema names used by auth and ApiError. Follow the [compatibility sequence](API_SPEC.md).
2. SessionProvider skips session fetching by prefix, so a name beginning with demo can match. The demo-only layout currently rejects other IDs. Require exact demo segments and separate protected routes before enabling private reads. Bind the business to verified membership on the server. Test cache eviction on logout and switch.
3. The HTTP client supports cookies, optional CSRF and idempotency headers. Auth lacks a complete token bootstrap. Validate public configuration and restrict the API origin. Exclude secrets from client variables, logs, analytics and error messages.
4. ESLint lists feature names manually and matches selected relative paths. New modules and deep relative imports can escape coverage. A static scan of 125 source TS/TSX files found zero cycles across 138 resolved local edges. Dynamic imports and runtime dependency injection need separate checks.
5. Nginx targets backend:3000 on business-network. Backend Compose defines api on another network. The tag workflow publishes an image only. See [deployment](DEPLOYMENT.md).

## Verification

Using installed dependencies and Node 26.13.0, lint, format check, TypeScript, eight Vitest tests, schema regeneration with a clean diff and Vite build passed. The 596.80 kB minified JS chunk triggered a size warning. Measure lazy route splits as real pages arrive. CI uses Node 22. The default Playwright launch lacked pnpm on PATH. The single smoke scenario passed using installed Chrome and a temporary Vite configuration. It covered language and demo navigation. Private flows have no browser coverage.

Pinned pnpm 10 audit reported zero known advisories for both full and production dependency sets. Docker daemon was unavailable. Image builds, live API compatibility, remote protections and production behavior remain unverified.
