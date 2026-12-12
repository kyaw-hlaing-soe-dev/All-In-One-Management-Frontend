# Frontend development

Use Node 22 and pnpm 10.0.0 to match CI and package.json. Run from the frontend root.

```sh
pnpm install --frozen-lockfile
cp -n .env.example .env.development
pnpm dev
```

Open http://localhost:5173 for the landing page and /app/demo/dashboard for the preview. Vite proxies /api to port 3000. The starter API cannot yet authenticate users. Use only public configuration in VITE variables.

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test:ci
pnpm api:generate
git diff --exit-code -- src/shared/api/generated/schema.ts
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

Use [GitHub Flow](GIT_WORKFLOW.md) with focused Conventional Commits, required checks and review. Follow the [test strategy](TESTING.md) and [contract process](API_INTEGRATION.md). Document actual verification and remaining risks in the [tracker](progress-tracker.md).
