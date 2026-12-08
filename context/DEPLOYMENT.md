# Deployment

## Docker Build & Nginx

The production image is built with a multi-stage `Dockerfile`:

1. **Builder (`node:22-alpine`)**: Enables Corepack, installs locked dependencies (`pnpm install --frozen-lockfile`), injects `VITE_API_BASE_URL` (default `/api/v1`), and builds static assets (`pnpm build`).
2. **Production (`nginx:alpine`)**: Serves `dist/` using `docker/nginx.conf` on port `80` with gzip compression, security headers, `/health` probe endpoint, immutable asset caching under `/assets/`, SPA fallback to `/index.html`, and `/api/` reverse proxying to `http://backend:3000`.

## Local Docker Compose

Ensure the shared external Docker network exists before starting:

```sh
docker network create business-network
pnpm docker:build
pnpm docker:up
```

## Release Pipeline

Tagging a tested commit on `main` with `v*` (e.g., `v0.1.0`) triggers `.github/workflows/release.yml` to build and push versioned images to GitHub Container Registry (`ghcr.io`). TLS termination in production is handled by an upstream reverse proxy.
