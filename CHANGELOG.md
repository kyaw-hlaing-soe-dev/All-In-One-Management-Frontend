# Changelog

All notable changes to `all-in-one-management-frontend` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Frontend foundation architecture with `pnpm`, strict TypeScript project references, `@/*` path aliases, Tailwind CSS v4, and shadcn/ui component primitives.
- Feature-based modular directory structure (`src/app`, `src/features`, `src/shared`, `src/locales`, `src/styles`) with ESLint module boundary enforcement.
- TanStack Query, Zustand UI store, `react-i18next` (`en` and `my` locales), OpenAPI TypeScript codegen (`contracts/openapi.json`), and shared API client.
- Vitest + React Testing Library + MSW setup and Playwright E2E configuration.
- Multi-stage `Dockerfile`, `docker/nginx.conf`, `compose.yml`, and GitHub Actions CI/Release workflows.
- Migrated bilingual landing page (`StockDemo`) and responsive `/app/demo/:module` workspace shell into strict TypeScript components.
