# All-In-One Management Frontend

Independent React + TypeScript + Vite web application for the All-in-One Business Management platform (storefront demo, POS, inventory, orders, Telegram commerce operations, expenses, analytics, and platform admin).

## Technology Stack

- **Core**: React 19, TypeScript (strict), Vite, React Router
- **Styling & UI**: Tailwind CSS v4, shadcn/ui primitives, Lucide React icons
- **State & Data**: TanStack Query, Zustand, React Hook Form, Zod, TanStack Table, Recharts
- **Localization**: `react-i18next` (`my` & `en`)
- **API Contracts**: OpenAPI snapshot (`contracts/openapi.json`) + `openapi-typescript`
- **Testing & Quality**: Vitest, React Testing Library, MSW, Playwright, ESLint, Prettier
- **Package Manager & Infra**: `pnpm`, GitHub Actions, Docker (multi-stage), Nginx

## Quick Start

```sh
pnpm install
cp .env.example .env.development
pnpm dev
```

The Vite dev server runs at `http://localhost:5173` and proxies `/api` requests to `http://localhost:3000`.

## Scripts

| Script               | Description                                                                   |
| -------------------- | ----------------------------------------------------------------------------- |
| `pnpm dev`           | Start Vite development server                                                 |
| `pnpm build`         | Type-check (`tsc -b`) and build production bundle                             |
| `pnpm preview`       | Preview production bundle locally                                             |
| `pnpm lint`          | Run ESLint and module boundary checks                                         |
| `pnpm lint:fix`      | Auto-fix lint issues                                                          |
| `pnpm format`        | Format codebase with Prettier                                                 |
| `pnpm format:check`  | Verify formatting with Prettier                                               |
| `pnpm typecheck`     | Run strict TypeScript check across app and config projects                    |
| `pnpm test`          | Run Vitest in watch mode                                                      |
| `pnpm test:ci`       | Run Vitest suite once                                                         |
| `pnpm test:coverage` | Run Vitest with V8 coverage report                                            |
| `pnpm test:e2e`      | Run Playwright E2E suite                                                      |
| `pnpm api:generate`  | Regenerate `src/shared/api/generated/schema.ts` from `contracts/openapi.json` |
| `pnpm docker:build`  | Build Docker Compose image                                                    |
| `pnpm docker:up`     | Start containerized frontend service                                          |
| `pnpm docker:down`   | Stop containerized frontend service                                           |

## Architecture & Context

See [context/ARCHITECTURE.md](context/ARCHITECTURE.md), [context/BOUNDARIES.md](context/BOUNDARIES.md), [context/AGENTS.md](context/AGENTS.md), and [AGENTS.md](AGENTS.md).
