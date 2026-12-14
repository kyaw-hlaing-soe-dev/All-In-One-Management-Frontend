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

## Phase 5 — Marketing Analyst demo, 14 December 2026

The existing Analyst destination loads `src/features/marketing-analyst` at `/app/demo/ai-marketing-analyst`. The light workspace keeps the sidebar and the existing demo guard. The form, sample report and five report sections use English and Myanmar resources. The overview prioritizes three actions and opens the supporting videos in a keyboard-accessible drawer. Statistics and explanations expand on demand.

Only explicit saves write to demo local storage, under a business-specific key. Saved references are independent snapshots and survive report deletion. Unsaved results are temporary. Metrics, creators, comments and advice are fictional examples for the chosen category. The objective changes their ordering. Owner links and notes stay outside the sample and are never fetched. No provider integration runs in the browser.

The sibling backend OpenAPI file still exposes only the starter root. When routes exist, use a validated AnalysisService adapter for POST /api/v1/marketing-analyst/research, GET research/{id}, GET reports and GET or DELETE reports/{id} under the same base. Confirm save, rename and bookmark operations before enabling live mode. Resolve business access on the server and supply authorized category and product defaults through the workspace. PlannerReport is the exported handoff type.

TypeScript, ESLint, 21 Vitest tests, production build and schema regeneration with a clean generated diff passed. Installed Google Chrome passed all six Playwright scenarios against localhost:5173 with isolated browser storage. Coverage included English desktop at 1280 and 1366 px, Myanmar at 375 and 820 px, mobile navigation, keyboard focus, filtering, report persistence and sample isolation. Direct visits to `?view=new` show a focused category picker. The temporary `?view=result` view resets on reload. Both languages passed category changes and fresh starts. The smoke test now checks the current stock demo heading. The existing main bundle warning remains. Live TikTok retrieval, real shop defaults, private workspace access and physical devices are unverified.

## Analyst usability and typography — 14 December 2026

The home screen opens sample clips without leaving the form. The new analysis form retains product text during category changes and reveals invalid optional links. The report shows one action and its evidence at a time. Select another title to change the advice and videos. Expand the product metadata for dates and limitations. Customer details remain available under Customers. The video drawer keeps its heading and close control visible while scrolling. Clearing filters preserves the chosen sort.

Roboto and Noto Sans Myanmar variable fonts ship with the app. Dashboard controls use the neutral theme. Chrome tested the landing, login, registration, missing page, dashboard and new analysis routes in English and Myanmar at 375 and 1280 px. Checks cover loaded fonts, chosen text weights, contrast on representative controls and viewport width. The Myanmar fashion example also passed switching between sizing, price and stock, inspecting the matching video and returning keyboard focus.

TypeScript, lint, formatting, 21 Vitest tests, 11 Playwright tests in installed Google Chrome and the production build passed. The main JavaScript chunk remains above the Vite warning threshold. Font installation reported the existing openapi-typescript peer range for TypeScript 5 with TypeScript 6 installed. Physical phone testing and live research remain outstanding.

## Marketing Planner local workflow — 14 December 2026

Connected the Planner dashboard to local mock plans scoped by business ID. Summary cards filter saved and draft plans or open the Content Calendar. The create form validates goal, mock product, platform and duration. Deterministic sample generation opens an editable review. Saving persists a draft without scheduling its content; schedule confirmation changes the plan and content statuses. The week and month calendar shows confirmed content and supports viewing, editing, rescheduling and marking posts as posted. English and Myanmar resources are registered. No backend or AI API is called.

The full Vitest suite (25 tests), lint, typecheck, formatting and production build passed. Build still reports the existing unresolved Fontsource path and main-bundle size warnings. Manual browser review at mobile and desktop sizes remains outstanding.

## Marketing Planner editing controls — 14 December 2026

Added confirmation before deleting a plan or clearing business-scoped demo data. Saved plans can remove individual content items. Regenerate Plan creates a different mock strategy and content; Regenerate Content keeps the strategy and replaces content. Both regeneration actions preserve the current content count, so removed items do not return. Persisted plan edits flow through to the calendar, which contains confirmed scheduled content only. Older localStorage plans default their generation counter to zero.

The focused Planner suite (8 tests), full Vitest suite (29 tests), lint, typecheck, formatting, production build and `git diff --check` passed. Build continues to report unresolved Fontsource asset paths and the existing large main bundle. Manual browser review remains outstanding.

## Marketing Planner content detail layout — 14 December 2026

Reworked generated content details into compact, responsive two-column sections with a single-column mobile layout. Post copy is readable by default; each post has its own Edit and Save controls for the idea, caption, tags, guidance and posting date/time. Mock posts now include localized reasons, creation steps, shot structures, practical tips and calls to action tailored to the post idea. Loading older localStorage plans fills missing guidance from their existing content idea while retaining IDs, statuses, captions and dates.

The focused Planner suite (10 tests), full Vitest suite (31 tests), lint, typecheck, formatting, production build and `git diff --check` passed. Build continues to report unresolved Fontsource asset paths and the large main bundle. Manual browser review remains outstanding.
