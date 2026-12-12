# Testing Strategy

## Stack

- **Unit & Component Tests**: Vitest + React Testing Library (`jsdom`)
- **API Mocking**: Mock Service Worker (MSW) in `tests/mocks/`
- **End-to-End Tests**: Playwright in `tests/e2e/`

## Commands

```sh
pnpm test           # Watch mode
pnpm test:ci        # Single run (CI)
pnpm test:coverage  # V8 coverage report
pnpm test:e2e       # Playwright E2E tests
```

## Conventions

- Co-locate unit/component tests inside feature modules (`src/features/<feature>/tests/*.test.tsx`) or alongside shared/app files (`src/shared/**/*.test.ts(x)`, `src/app/**/*.test.tsx`).
- Keep E2E scenarios in `tests/e2e/*.spec.ts`.
- Verify both English (`en`) and Myanmar (`my`) rendering, keyboard accessibility, and mobile/desktop layouts for UI components.
- Never claim tests pass without executing them after the final edit.

## Ordexa acceptance

The existing smoke test covers language selection and demo navigation. Add login, invalid forms, server errors, authorization, logout and cache isolation before opening private routes. Exercise product variants, empty inventory, order transitions, duplicate actions and stock conflicts. Test report provenance and seven-day plan generation with deterministic MSW responses. Verify loading, empty, failure and retry states. Test mobile drawer focus, keyboard use, both themes and both languages. Reserve a separate integration run for real API compatibility.
