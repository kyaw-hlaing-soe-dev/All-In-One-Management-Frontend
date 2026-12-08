# Code Standards

## Clean Code and Clean Architecture

- Give modules and functions one clear responsibility. Use names from the business domain, keep control flow easy to follow, and reuse existing logic when it represents the same rule.
- Keep order, stock, and payment rules in domain or application services. Keep HTTP handlers, database adapters, and Telegram clients at the system boundaries. Business rules should be testable without starting a server or connecting to external services.
- Validate input at the boundary and pass explicit data into the core. Add abstractions where they protect a boundary or simplify a real use case.

## Frontend

- Use strict TypeScript for workspace components and navigation. The landing page uses JavaScript/JSX. Use two-space indentation, single quotes, and omit statement semicolons in JavaScript and JSX.
- Use PascalCase for React components and their files, camelCase for functions and variables, and kebab-case for CSS classes.
- Keep global styles and shared CSS properties in `src/index.css`. Keep component styles with their component and follow the existing asset layout.
- Use the [UI context](ui-context.md) for tokens, typography, responsive layouts, and distinct order and payment indicators. Verify English and Myanmar Unicode copy at desktop and mobile widths.
- Use React Router for workspace routes and Lucide for navigation icons. The workspace uses shared CSS tokens. Tailwind CSS v4 is a future tooling decision.

## Backend

- Follow the sibling repository's strict TypeScript and NodeNext ESM setup, including its `.js` suffixes for relative imports in TypeScript. Use Prettier with single quotes and trailing commas where supported.
- Keep controllers focused on transport and delegate shared rules to services. Validate request and webhook input at the boundary. Derive business scope and permissions from verified identity or bot context.
- Enforce business isolation and role access on reads and writes. Keep stock changes and movement history consistent in the shared order flow. Keep auth secrets and bot tokens out of client bundles, logs, and version control.
- Add unit tests beside backend source as `*.spec.ts`. Put end-to-end tests in `test/` as `*.e2e-spec.ts`. Use Vitest and the existing Supertest setup for HTTP tests.

## Verification

| Area | Commands |
| --- | --- |
| Frontend | `npm run typecheck`, `npm run lint` and `npm run build`. Use `npm run dev` to verify changed UI flows in the browser. An automated frontend test runner is pending. |
| Backend | `npm run lint`, `npm run build`, `npm test`, and `npm run test:e2e` from the backend repository. The lint script runs type-aware Oxlint. |

When a unit introduces authorization or stock mutations, cover business isolation, denied roles, and duplicate or concurrent operations where applicable.

## Commit History

- Commit each small, verified unit as you finish it so multi-step work leaves a traceable series of commits. Keep each commit focused on one change and include any tests or context updates that belong to it.
- Use a short, lowercase, action-oriented subject that names the change, such as `validate stock at checkout`. Add a commit body when the reason, tradeoff, or requirement reference would help a reviewer follow the history.
