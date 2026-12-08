# Code Standards

## Clean Code and Clean Architecture

- Give modules and functions one clear responsibility. Use names from the business domain, keep control flow easy to follow, and reuse existing logic when it represents the same rule.
- Keep order, stock, and payment rules in domain or application services. Keep HTTP handlers, database adapters, and Telegram clients at the system boundaries. Business rules should be testable without starting a server or connecting to external services.
- Validate input at the boundary and pass explicit data into the core. Add abstractions where they protect a boundary or simplify a real use case.

## Frontend

- Use strict TypeScript (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) across all files under `src/` and `tests/`, with `@/*` path aliases pointing to `src/*`.
- Follow the frontend naming conventions:

| Item | Convention | Example |
| --- | --- | --- |
| Component files | `kebab-case` | `product-table.tsx` |
| React components | `PascalCase` | `ProductTable` |
| Hook files | `kebab-case` | `use-products.ts` |
| Hook functions | `camelCase` | `useProducts` |
| Store files | `*.store.ts` | `pos-cart.store.ts` |
| API files | `*.api.ts` | `products.api.ts` |
| Query keys | `*.keys.ts` | `products.keys.ts` |
| Types | `*.types.ts` | `product.types.ts` |
| Schemas | `*.schema.ts` | `product.schema.ts` |
| Constants | `UPPER_SNAKE_CASE` | `DEFAULT_PAGE_SIZE` |
| Test files | `*.test.ts(x)` | `product-form.test.tsx` |

- Format with Prettier (`.prettierrc`: two-space indentation, single quotes, no semicolons, trailing commas) and verify with `pnpm format:check`.
- Keep Tailwind CSS v4 `@theme` design tokens and base resets in `src/styles/globals.css`, print receipt styles in `src/styles/print.css`, and shadcn/ui primitives in `src/shared/components/ui/`.
- Import cross-feature modules only through their public `index.ts` (`@/features/<feature>`). Never call `apiClient` directly from components or pages, and never place private credentials in `VITE_*` variables.
- Use the [UI context](ui-context.md) for tokens, typography, responsive layouts, and distinct order and payment indicators. Verify English (`en`) and Myanmar (`my`) Unicode copy at desktop and mobile widths.
- Use React Router for routes, `react-i18next` for translations, TanStack Query for server state (tenant keys include `businessId`), Zustand for UI preferences and POS cart, and React Hook Form + Zod for forms.

## Backend

- Follow the sibling repository's strict TypeScript and NodeNext ESM setup, including its `.js` suffixes for relative imports in TypeScript. Use Prettier with single quotes and trailing commas where supported.
- Keep controllers focused on transport and delegate shared rules to services. Validate request and webhook input at the boundary. Derive business scope and permissions from verified identity or bot context.
- Enforce business isolation and role access on reads and writes. Keep stock changes and movement history consistent in the shared order flow. Keep auth secrets and bot tokens out of client bundles, logs, and version control.
- Add unit tests beside backend source as `*.spec.ts`. Put end-to-end tests in `test/` as `*.e2e-spec.ts`. Use Vitest and the existing Supertest setup for HTTP tests.

## Verification

| Area | Commands |
| --- | --- |
| Frontend | `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test:ci`, `pnpm api:generate`, and `pnpm build`. Use `pnpm dev` for local UI testing and `pnpm test:e2e` for Playwright smoke tests. See [TESTING.md](TESTING.md). |
| Backend | `npm run lint`, `npm run build`, `npm test`, and `npm run test:e2e` from the backend repository. The lint script runs type-aware Oxlint. |

When a unit introduces authorization or stock mutations, cover business isolation, denied roles, and duplicate or concurrent operations where applicable.

## Commit History

- Commit each small, verified unit as you finish it so multi-step work leaves a traceable series of commits. Keep each commit focused on one change and include any tests or context updates that belong to it.
- Use Conventional Commits (`feat(scope): ...`, `fix(scope): ...`, `refactor(scope): ...`, `test(scope): ...`, `docs(scope): ...`, `chore(scope): ...`, `ci(scope): ...`) per [GIT_WORKFLOW.md](GIT_WORKFLOW.md). Add a commit body when the reason, tradeoff, or requirement reference would help a reviewer follow the history.
