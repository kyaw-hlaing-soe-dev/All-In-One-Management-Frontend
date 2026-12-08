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
