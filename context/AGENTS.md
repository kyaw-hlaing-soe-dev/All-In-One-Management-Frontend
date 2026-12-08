# Repository Guidelines

## Application Building Context

Read these files in order before implementing a feature or making an architectural decision. Paths are relative to the repository root.

1. [`context/project-overview.md`](project-overview.md) defines the product, MVP scope, and release criteria.
2. [`context/architecture-context.md`](architecture-context.md) describes system boundaries, data ownership, and business invariants.
3. [`context/ui-context.md`](ui-context.md) defines the dashboard theme, typography, layout, and component conventions.
4. [`context/code-standards.md`](code-standards.md) covers implementation conventions and verification.
5. [`context/ai-workflow-rules.md`](ai-workflow-rules.md) explains how to scope, verify, and deliver work.
6. [`context/progress-tracker.md`](progress-tracker.md) records the current phase, completed work, open decisions, and next steps.

Update the progress tracker after each meaningful implementation change. If a change affects the documented architecture, scope, storage model, or standards, update the relevant context file before continuing.

## Frontend Setup

The frontend uses React, Vite, JavaScript/JSX, and CSS. Check `package.json`, `vite.config.js`, and `eslint.config.js` before changing tooling. `index.html` loads `src/main.jsx`, which mounts `src/App.jsx`. Shared styles live in `src/index.css`. Put imported assets in `src/assets/` and files served by their original names in `public/`.

Run `npm ci` to install locked dependencies, `npm run dev` for local development, `npm run lint` and `npm run build` for checks, and `npm run preview` to serve the built bundle. Verify changed UI flows at mobile and desktop widths, including English and Myanmar Unicode where relevant.

## Commits and Pull Requests

Use short, lowercase commit subjects such as `add design system`. Summarize the change and checks in the pull request, link the relevant issue when available, and include screenshots for visible UI changes.
