# Git Workflow (GitHub Flow)

This repository uses **GitHub Flow** with a single permanent branch: `main`.

## Branch Naming

| Prefix | Purpose | Example |
| --- | --- | --- |
| `feat/*` | New features | `feat/product-management` |
| `fix/*` | Bug fixes | `fix/tenant-cache` |
| `refactor/*` | Code improvements | `refactor/api-client` |
| `chore/*` | Maintenance & tooling | `chore/docker-setup` |
| `docs/*` | Documentation updates | `docs/api-integration` |
| `test/*` | Test improvements | `test/pos-checkout` |
| `ci/*` | CI/CD improvements | `ci/frontend-pipeline` |

## Development Flow

```sh
git switch main
git pull --ff-only origin main
git switch -c feat/my-feature
# implement, pnpm lint, pnpm format:check, pnpm typecheck, pnpm test:ci, pnpm build
git add .
git commit -m "feat(scope): short imperative summary"
git push -u origin feat/my-feature
```

Open a PR targeting `main`, wait for CI checks and review, squash and merge, and delete the branch.

## Conventional Commits

- `feat(auth): implement login`
- `feat(products): add variant editor`
- `fix(inventory): correct stock filter`
- `refactor(shared): improve API client`
- `test(pos): add checkout tests`
- `docs(architecture): define module boundaries`
- `chore(docker): configure nginx`
- `ci(github): configure build pipeline`

## Versioning

Tag releases only from tested commits on `main`: `v0.1.0` (MVP), `v0.1.1` (patch), `v0.2.0` (minor), `v1.0.0` (major).
