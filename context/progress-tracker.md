# Progress Tracker

## Current phase

The public landing page and demo dashboard shell are implemented. Business application development begins with the Day 1 foundation decisions.

## Completed

- Added the demo workspace with twelve bilingual module destinations, responsive navigation, and a shared language preference. Each destination has a heading and space for its future module.
- Verified production routes, browser history, unknown URLs, account navigation, drawer dismissal and focus, both languages, layout widths, and the landing demo in Chrome at 375, 768, and 1280 px. Type checking, lint, and production build passed.

- The public React landing page defaults to Myanmar and remembers the English or Myanmar preference. A replayable local demo illustrates POS checkout, a Telegram cart, and order confirmation against one stock count.
- Verified both languages, stock transitions, replay, saved language after reload, and horizontal overflow in Chrome at 375 px and 1280 px. Frontend lint and the production build passed.

- Frontend scaffold uses React, Vite, JavaScript/JSX, CSS, and ESLint. It provides development, build, lint, and preview scripts.
- Backend scaffold uses NestJS and strict TypeScript. It includes a root endpoint, a controller unit test, and an HTTP end-to-end test configured for Vitest.
- The [UI context](ui-context.md) defines the light bilingual operations dashboard, including design tokens, status indicators, and responsive layout patterns. The [contributor guide](AGENTS.md) links the six context files in reading order.
- The context set records MVP scope, system boundaries, code standards, and development workflow.
- The [code standards](code-standards.md) now cover clean code, clean architecture, and small, traceable commits.
- Verification for this documentation unit covers file presence, relative Markdown links, and comparison with the frontend and backend manifests and entry points.

## In progress

No application feature is in progress in the inspected scaffolds.

## Next up

- **Day 1, foundation:** Resolve the authentication and persistence choices for account and business management. Record the decisions in [architecture context](architecture-context.md) before implementing the affected units.
- **Days 1–2, authentication:** Implement and verify the first registration and sign-in flow once the identity boundary is defined. Track business setup and role handling as separate units.
- **Pending modules:** Authentication and business management, employee roles, subscriptions, inventory, orders, POS, expenses, dashboard, Telegram sales bot, and platform administration.

## Open questions

| Area | Decision needed |
| --- | --- |
| Authentication | Which identity provider or session model will handle registration and sign-in? How are frontend sessions validated by NestJS? |
| Data and uploads | Which database, migration tooling, and storage will hold business records, product images, and payment proof? Define authorization and retention for uploaded proof. |
| API contracts | Define the first feature's request and response shapes and errors before wiring the frontend to it. |
| Telegram | Does each business connect its own bot token, or does the MVP use a shared bot with a business-routing mechanism? Align onboarding, webhook routing, and cart ownership with the chosen model. |
| Stock and orders | What are the permitted transitions and exact deduction point for manual orders? When does a cancellation restore stock? Define SKU and order-number uniqueness scopes. |
| Roles | Which actions can Owners, Managers, and Staff perform? Who can verify customer payments and adjust stock? |
| Delivery and payments | How are delivery fees assigned, and which discount rules are available in Telegram? Define how partial payments and refunds are recorded. |
| Analytics | When do sales and expenses enter reports, and how are refunds and cost of goods sold recognized across the shared order channels? |
| Subscriptions and administration | What are Free and Pro plan limits, activation duration, and entitlement rules? Which scheduled units cover manual activation and platform administration? |

## Maintenance

Update this file after each meaningful implementation change. Record checks actually run and keep pending work visible until its acceptance criteria are met.
