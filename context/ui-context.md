# UI Context

## Theme

Use a light retail operations dashboard with neutral backgrounds, white cards, subtle borders, and brand blue for primary actions. Keep dense screens readable during frequent tasks such as order processing, stock adjustments, and POS checkout.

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

Keep order and payment status in separate labeled fields and controls. Show a text label on every badge. Use stock availability and payment proof review as separate indicators.

| Category | Status labels | Treatment |
| --- | --- | --- |
| Order | Pending, Confirmed, Processing, Shipped, Delivered, Cancelled | Neutral for Pending, blue for Confirmed, amber for Processing, cyan for Shipped, green for Delivered, red for Cancelled. |
| Payment | Unpaid, Partially Paid, Paid, Refunded | Neutral for Unpaid, blue for Partially Paid, green for Paid, purple for Refunded. Use an amber review indicator when a submitted screenshot awaits manual verification. |
| Stock | In stock, Low stock, Out of stock | Green, amber, and red respectively. Pair the badge with the available quantity where useful. |

Distinguish unconfirmed Telegram drafts from orders created in the shared system. Keep drafts out of recorded sales and stock deductions. Use separate action labels for changing an order status and verifying a payment.

## Component Library

The application uses React 19, strict TypeScript, Tailwind CSS v4, shadcn/ui primitives (`src/shared/components/ui/`), and Lucide icons. Compose shared buttons, form fields, data tables, status badges, KPI cards, feedback states, and dialogs from reusable React components in `src/shared/components/`. Keep feature-specific behavior in the corresponding screens under `src/features/` and server-enforced rules in the backend.

Use accessible names for controls, visible keyboard focus, and keyboard dismissal and focus restoration for dialogs and drawers. Give tables and forms appropriate loading, empty, error, and success states.

## Layout Patterns

- **Dashboard shell.** Show the active business name and MMK in the sticky navbar alongside the language selector and account controls. Where a user can switch businesses, clear prior business data from view while the new context loads. Show navigation for the user's authorized areas.
- **Responsive navigation.** Use a collapsible desktop sidebar and a mobile drawer. Use workspace padding of 16 px on mobile and 24 px on desktop.
- **Operational lists.** Put search and relevant filters above tables. Keep row actions consistent. On mobile, use a scrollable table or stacked rows that retain identifiers, statuses, and essential actions.
- **Mini POS.** Keep product search, cart quantities, totals, and the checkout action easy to reach. Stack the catalog and cart on narrow screens.
- **Finance and reporting.** Group headline metrics and date filters above charts or recent transactions. Use distinct series colors for sales and expenses. Display business scope, the period, and MMK alongside totals.
- **Telegram and payment review.** Show the source on order rows. In order details, group delivery information, payment proof, and order history so staff can review them without losing their place.

## Icons

Use Lucide React stroke icons. Use 14 px for compact actions, 16 px in forms and the navbar, and 20 px for navigation and KPI icons. Examples include `LayoutDashboard`, `ShoppingBag`, `Package`, `Receipt`, and `Bot`. Give icon-only buttons accessible labels.
