# Ordexa frontend

React 19 and TypeScript web application for Myanmar online shops. The bilingual landing demo and responsive workspace shell run locally. Login and registration forms await the matching API. The [audit](context/AUDIT.md) distinguishes implemented flows from the [20-day plan](context/TASKS.md).

## Start locally

```sh
pnpm install --frozen-lockfile
cp -n .env.example .env.development
pnpm dev
```

Open http://localhost:5173 or /app/demo/dashboard. The demo uses illustrative data. Vite proxies /api to port 3000.

## Contributor references

- [Development and checks](context/DEVELOPMENT.md) and [progress](context/progress-tracker.md)
- [Product](context/project-overview.md), [architecture](context/ARCHITECTURE.md) and [boundaries](context/BOUNDARIES.md)
- [API compatibility](context/API_SPEC.md), [business rules](context/BUSINESS_RULES.md) and [deployment](context/DEPLOYMENT.md)
- [Repository instructions](AGENTS.md)
