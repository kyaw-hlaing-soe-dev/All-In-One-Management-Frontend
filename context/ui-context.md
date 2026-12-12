# UI Context

## Theme

Use the existing light theme as the baseline for a retail dashboard with neutral backgrounds, white cards, subtle borders, and brand blue for primary actions. Keep dense screens readable during frequent tasks such as order processing, stock adjustments, and report review.

Define shared tokens in `src/styles/globals.css` with Tailwind CSS v4 `@theme` support (and printable receipt rules in `src/styles/print.css`). Feature components use shared tokens such as `bg-[var(--color-surface)]`, `text-[var(--color-text-body)]`, `border-[var(--color-border-card)]`, and `text-[var(--color-brand)]` or Tailwind theme utilities (`bg-surface`, `text-text-body`, `border-border-card`, `text-brand`).

| Role | CSS token | Value |
| --- | --- | --- |
| Workspace background | `--color-surface-subtle` | `#fcfcfd` |
| Card and dialog surface | `--color-surface` | `#ffffff` |
| Sidebar and auth backdrop | `--color-surface-shell` | `#f8f9fa` |
| Table row hover | `--color-row-hover` | `#f1f5f9` |
| Card and row border | `--color-border-card` | `#e5e7eb` |
| Form control border | `--color-border-control` | `#dee2e6` |
| Primary text | `--color-text-body` | `#212529` |
| Form labels | `--color-label` | `#495057` |
| Secondary text | `--color-muted` | `#6c757d` |
| Brand and primary actions | `--color-brand` | `#0d6efd` |
| Primary action hover | `--color-brand-hover` | `#0b5ed7` |
| Active navigation tint | `--color-brand-soft` | `#eff6ff` |
| Success | `--color-success` | `#198754` |
| Warning | `--color-warning` | `#f59e0b` |
| Error and destructive actions | `--color-danger` | `#dc3545` |

Add dark equivalents through semantic CSS variables. Check focus, contrast, chart labels and reduced motion in both themes.

## Typography

| Role | Font stack | Usage |
| --- | --- | --- |
| Application UI | Roboto, Noto Sans Myanmar, system sans-serif | Use 14 px body text and 20 px page titles. Load fonts through the Vite HTML entry or global stylesheet. |
| Tables and forms | Same application font stack | Use approximately 13 px text and 1.45–1.5 line height. Allow longer labels to wrap and controls to grow. |
| Financial and stock figures | Roboto with tabular numerals | Right-align amounts and quantities in tables. Display currency in MMK and use Asia/Yangon for business dates. |

Test English and Myanmar Unicode labels at 375 px and at 1280 px or wider. Check for clipped Myanmar glyphs in form controls, status badges, and table rows.

## Border Radius

| Context | Tailwind utility | Radius |
| --- | --- | --- |
| Sidebar links | `rounded-ds-sm` | 4 px |
| Compact buttons, inputs, and status badges | `rounded-ds-md` | 6 px |
| Alerts and Telegram message previews | `rounded-ds-base` | 8 px |
| Cards and KPI tiles | `rounded-ds-lg` | 10 px |
| Dialogs and authentication cards | `rounded-ds-xl` | 12 px |

## Status Indicators

Use text and color together. Show NEW in neutral, CONFIRMED in blue, PACKED in amber, DELIVERED in green and CANCELLED in red. Separate Telegram drafts from recorded orders. Pair stock badges with available quantities. Distinguish draft plans, owner review and dated evidence.

## Component Library

The application uses React 19, strict TypeScript, Tailwind CSS v4, shadcn/ui primitives (`src/shared/components/ui/`), and Lucide icons. Compose shared buttons, form fields, data tables, status badges, KPI cards, feedback states, and dialogs from reusable React components in `src/shared/components/`. Keep feature-specific behavior in the corresponding screens under `src/features/` and server-enforced rules in the backend.

Use accessible names for controls, visible keyboard focus, and keyboard dismissal and focus restoration for dialogs and drawers. Give tables and forms appropriate loading, empty, error, and success states.

## Layout Patterns

- **Dashboard shell.** Show the active business name and MMK in the sticky navbar alongside the language selector and account controls. Where a user can switch businesses, clear prior business data from view while the new context loads. Show navigation for the user's authorized areas.
- **Responsive navigation.** Use a collapsible desktop sidebar and a mobile drawer. Use workspace padding of 16 px on mobile and 24 px on desktop.
- **Operational lists.** Put search and relevant filters above tables. Keep row actions consistent. On mobile, use a scrollable table or stacked rows that retain identifiers, statuses, and essential actions.
- **Analytics.** Group live metrics with date filters, shop, period and MMK. Provide accessible summaries and distinguish unavailable values from zero.
- **Telegram.** Show order source, history and human handover state to authorized users.
- **Marketing.** Keep observation dates, sources and limitations visible beside findings. Separate plan suggestions from actual performance.

## Icons

Use Lucide React stroke icons. Use 14 px for compact actions, 16 px in forms and the navbar, and 20 px for navigation and KPI icons. Examples include `LayoutDashboard`, `ShoppingBag`, `Package`, `Receipt`, and `Bot`. Give icon-only buttons accessible labels.
