# Frontend delivery

The multi-stage Dockerfile installs the pnpm lock on Node 22 and serves the Vite build from Nginx. nginx/default.conf provides SPA fallback, /health, asset caching and /api/ forwarding. Only public configuration belongs in VITE variables. The current tag workflow publishes GHCR images. CI runs build and schema drift checks.

## Integration gap

Local compose.yml exposes port 8080 on an external business-network. Nginx expects backend:3000. The backend's api service uses its own default network. An external network alone cannot resolve that mismatch. Align service DNS and network membership before container smoke tests. Verify direct SPA navigation, upstream availability, forwarded scheme, security headers on index.html, cache behavior and API failures.

## Proposed production release

The backend repository owns production Compose, migrations and the release procedure. Frontend main merges should publish a SHA-tagged image after protected CI. Pass its digest to a restricted SSH release command using a pinned host identity. Serialize both repositories on the same host lock. Keep the current API digest when deploying only the SPA. Verify TLS, /health, API readiness, real session and deep links. Restore the last compatible image pair if verification fails.

Use an Ubuntu reverse proxy with Let's Encrypt and private service networks. Keep PostgreSQL off public ports. Image build, rollback and off-site recovery testing remain pending.
