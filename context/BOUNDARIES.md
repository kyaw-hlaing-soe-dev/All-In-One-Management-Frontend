# Frontend dependency matrix

| Consumer | Allowed | Forbidden |
| --- | --- | --- |
| App shell | Public feature exports, shared components, locale initialization | Feature internals and business decisions |
| Landing and demo | Shared components and local demo state | Private APIs, real shop metrics and production mutations |
| Auth and business-profile | Their own APIs and shared | App imports and access decisions derived only from URLs |
| Products, inventory, customers, orders | Own feature API, hooks and shared types. Orders may consume public product and customer selectors | Private repositories, stock arithmetic and cross-feature deep imports |
| Dashboard | Analytics public views and shared | Recomputing sales from paginated orders |
| Sales Assistant | Own handover API and shared | Browser-held bot credentials |
| Marketing Analyst | Own research API and shared | Provider access from the browser |
| Marketing Planner | Own API, public Analyst report picker and shared | Publishing, spending or modifying evidence |
| Analytics and settings | Own APIs and shared | Writes to operational data from analytics |
| Shared | Shared only and third-party libraries | App, features, locale bundles and backend source |
| Locales | Resource files and i18next | App, features and shared |

Use app-level composition when two features would depend on each other. UI passes events into hooks. Only feature API files call the shared client. Feature contracts expose named exports through index.ts. Keep schema generation isolated from server code.

## Enforcement plan

Existing ESLint no-restricted-imports rules cover listed modules and common aliases. Discover actual feature directories, resolve relative and alias imports, and check cycles in CI. Add failing fixtures for a nested relative bypass, an unknown feature importing app, a component using the client, a private cross-feature import and a cycle. Positive fixtures cover shared primitives and public selectors. Run the same checks locally and in PRs.

Keep businessId in each private key, including analytics and AI results. Cancel old reads before clearing cached records on logout or switch. Exercise a delayed response in a two-business test. A demo URL must never select real data.
