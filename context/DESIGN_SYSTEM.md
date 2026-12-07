# Multi-Shop Telegram Sales & Business Management Platform — Design System Specification

**Stack:** React + TypeScript + Tailwind CSS v4 + Lucide Icons  
**Languages:** Bilingual Support (`English` + `မြန်မာ Unicode`) | **Version:** 1.0

A complete UI/UX and frontend engineering specification tailored to the **Multi-Shop Telegram Sales & Business Management Platform** (centralized web dashboard + shared multi-tenant Telegram Bot). Built for **UI/UX Designers, Frontend Developers, and QA Testers** with zero legacy dependencies (no Bootstrap, Material UI, FontAwesome, or SweetAlert2).

---

## 1. Visual Identity & Core Stack

### 1.1 Design Direction

- **Personality:** Clean, high-density **enterprise & retail operations UI** optimized for fast daily workflows (order processing, stock control, auto-reply editing, and financial tracking) across multiple shops.
- **Visual Anchor:** Soft neutral workspace surfaces (`#fcfcfd` / `#f8f9fa`), crisp white cards (`#ffffff`) with `1px solid #e5e7eb` borders, compact tabular rows (`#f1f5f9` hover), and **Brand Blue (`#0d6efd`)** as the primary interactive accent.
- **Core Platform UX Principles (Aligned with Business Rules):**
  1. **Multi-Shop Context Always Visible:** The active shop (Logo, Name, Currency, Telegram Link) is pinned in the top bar so users never confuse Shop A and Shop B data.
  2. **Status Clarity (`Order` vs `Payment`):** Order lifecycle status (`Pending` → `Delivered`) and Payment status (`Unpaid` → `Paid`) always render as distinct, color-coded badges and are never merged.
  3. **Draft vs Official Separation:** Unconfirmed Telegram `Pending Orders` are visually separated from `Official Orders` so staff clearly know drafts do not affect stock or sales.
  4. **Bilingual Typographic Safety:** Layout heights and line-heights accommodate both compact Latin (`Roboto`) and tall stacked Myanmar Unicode (`Noto Sans Myanmar`) characters without vertical clipping.
  5. **Mobile-First Operations:** Shop owners use both desktop and mobile browsers—every shell, table, and editor adapts cleanly across viewports (`NFR-10`).

### 1.2 Target Tech Stack & Dependencies

Aligned with this repository (`package.json`, `tsconfig.app.json`, `.oxlintrc.json`):

| Layer | Package / Tool | Role |
| :--- | :--- | :--- |
| UI Framework | `react`, `react-dom` | Functional components, hooks, Context, `createPortal` overlays |
| Type System | `typescript` | Strict prop contracts, union statuses, generic data tables |
| Styling | `tailwindcss`, `@tailwindcss/vite` | Tailwind CSS v4 CSS-first `@theme` tokens & utility classes |
| Icons | `lucide-react` | Tree-shakeable SVG icons for navigation, retail, finance & bot UI |
| Class Helper *(optional)* | `clsx`, `tailwind-merge` | Conditional class merging via `cn()` |
| Routing *(multi-page)* | `react-router` | Authenticated shell `<Outlet />`, shop-scoped routes, auth screens |
| Charts *(Phase 2–4)* | `recharts` *(recommended)* | Responsive SVG sales, expense, and P&L charts using system tokens |
| Typography | Google Fonts (`Roboto` + `Noto Sans Myanmar`) | Crisp tabular Latin/numerals + legible Myanmar script |

> **TypeScript & Linter Alignment:** Follow `tsconfig.app.json` (`verbatimModuleSyntax: true`, `erasableSyntaxOnly: true`) and `.oxlintrc.json`:
> - Always use `import type` for type-only imports.
> - Use union string types (`type OrderStatus = 'pending' | ...`) rather than TypeScript `enum`.
> - Keep React Context providers, hooks, and components cleanly separated for `react/only-export-components`.

### 1.3 HTML, Fonts & Vite Setup

#### `index.html`
Load both `Roboto` and `Noto Sans Myanmar` so English and Myanmar copy render consistently on all OS platforms:

```html
<!doctype html>
<html lang="en" class="h-full">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>All-in-One Management — Multi-Shop Telegram Platform</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;500;600;700&family=Roboto:wght@300;400;500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="h-full bg-surface-subtle text-text-body antialiased">
    <div id="root" class="min-h-full"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

#### `vite.config.ts`

```ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

---

## 2. Design Tokens

### 2.1 Color Palette

#### Brand, Accent & Semantic Action Colors

| Token (`@theme`) | Hex Value | Tailwind Utilities | Usage in Platform |
| :--- | :--- | :--- | :--- |
| `--color-brand` | `#0d6efd` | `bg-brand`, `text-brand`, `border-brand` | Top navbar, active shop highlight, table `<thead>`, `ViewSwitch` active pill, primary CTAs (`Save`, `Create Shop`, `Accept Order`, `Preview`), input `:focus` border, Telegram link badge |
| `--color-brand-hover` | `#0b5ed7` | `hover:bg-brand-hover` | Primary button hover state |
| `--color-brand-soft` | `#eff6ff` | `bg-brand-soft` | Active sidebar nav item tint, Telegram bot preview card tint |
| `--color-secondary` | `#6c757d` | `bg-secondary`, `text-secondary`, `border-secondary` | Reset/Clear/Cancel actions, secondary icon addons |
| `--color-secondary-hover` | `#5c636a` | `hover:bg-secondary-hover` | Secondary button hover state |
| `--color-success` | `#198754` | `bg-success`, `text-success`, `border-success` | Confirm/Paid/Stock In actions, positive profit delta, success toasts, Excel export icon |
| `--color-success-hover` | `#157347` | `hover:bg-success-hover` | Success button hover state |
| `--color-warning` | `#f59e0b` | `bg-warning`, `text-warning`, `border-warning` | Low stock alerts, pending payment verification, draft warning |
| `--color-danger` | `#dc3545` | `bg-danger`, `text-danger`, `border-danger` | Delete/Reject/Void actions, loss delta, out-of-stock errors, PDF export icon, validation errors |
| `--color-danger-hover` | `#bb2d3b` | `hover:bg-danger-hover` | Danger button hover state |

#### Surfaces, Backgrounds & Hover States

| Token (`@theme`) | Value | Tailwind Utilities | Usage in Platform |
| :--- | :--- | :--- | :--- |
| `--color-surface` | `#ffffff` | `bg-surface` / `bg-white` | Cards, KPI tiles, modals, dropdown menus, date range labels |
| `--color-surface-subtle` | `#fcfcfd` | `bg-surface-subtle` | Main workspace background inside `DashboardLayout` |
| `--color-surface-shell` | `#f8f9fa` | `bg-surface-shell` | Sidebar background, auth page backdrop, input-group addons |
| `--color-switch-track` | `#e9ecef` | `bg-switch-track` | `ViewSwitch` segmented pill track |
| `--color-row-hover` | `#f1f5f9` | `hover:bg-row-hover` | Table row hover across Orders, Products, Stock, Sales & Modals |
| `--color-row-striped` | `#f8fafc` | `even:bg-row-striped` | Subtle zebra striping for dense multi-column tables |
| `--color-telegram-bg` | `#e7f3ff` | `bg-telegram-bg` | Customer/Bot preview bubble highlight in Auto-Reply Editor |
| `--color-menu-hover` | `#f3f3f3` | `hover:bg-menu-hover` | Dropdown item hover (Shop switcher, Export menu, Language menu) |
| Modal Backdrop | `rgba(0,0,0,0.4)` / `0.5` | `bg-black/40` / `bg-black/50` | Lookup modals (`bg-black/40`); destructive/report/drawer overlays (`bg-black/50`) |
| Loading Overlay Box | `rgba(108,117,125,0.1)` | `bg-secondary/10` | Non-blocking centered `LoadingOverlay` |

#### Text & Border Neutrals

| Token (`@theme`) | Value | Tailwind Utilities | Usage |
| :--- | :--- | :--- | :--- |
| `--color-text-body` | `#212529` | `text-text-body` | Primary body text, table cells, KPI figures, headings |
| `--color-label` | `#495057` | `text-label` | Form field labels, inactive `ViewSwitch` options |
| `--color-text-strong` | `#374151` | `text-text-strong` | Timestamps, SKU codes, secondary headings |
| `--color-muted` | `#6c757d` | `text-muted` | Pagination metadata, helper text, empty states, inactive icons |
| `--color-border-card` | `#e5e7eb` | `border-border-card` | Card borders, table row borders, section dividers |
| `--color-border-subtle` | `#dcdcdc` | `border-border-subtle` | Sidebar divider, date-range split border |
| `--color-border-control` | `#dee2e6` | `border-border-control` | Form inputs, selects, textareas |

#### Semantic Status Pill Tokens (Domain-Complete)

All domain statuses from **Part 9 (Business Rules)** and **Inventory/Bot Modules** use crisp pastel pills (`11px`–`12px` text, `font-medium`, `rounded-[6px]`):

| Category | Status | Background Token | Text Token | Meaning |
| :--- | :--- | :--- | :--- | :--- |
| **Order Status** | `pending` | `#f3f4f6` (`status-neutral-bg`) | `#374151` (`status-neutral-fg`) | Unconfirmed Bot draft (not in Official Orders) |
| | `customer_confirmed` | `#dbeafe` (`status-info-bg`) | `#1e40af` (`status-info-fg`) | Customer clicked Confirm in Telegram |
| | `accepted` | `#e0e7ff` (`status-indigo-bg`) | `#3730a3` (`status-indigo-fg`) | Shop accepted & stock reserved/deducted |
| | `processing` | `#fef3c7` (`status-warn-bg`) | `#92400e` (`status-warn-fg`) | Packing / preparing order |
| | `shipped` | `#cffafe` (`status-cyan-bg`) | `#155e75` (`status-cyan-fg`) | Handed to delivery / courier |
| | `delivered` | `#d1fae5` (`status-success-bg`) | `#065f46` (`status-success-fg`) | Order completed (`Sales` finalized) |
| | `cancelled` / `rejected` | `#fee2e2` (`status-danger-bg`) | `#991b1b` (`status-danger-fg`) | Cancelled or rejected (reservation released) |
| **Payment Status** | `unpaid` | `#f3f4f6` (`status-neutral-bg`) | `#374151` (`status-neutral-fg`) | No payment received yet |
| | `pending_verification` | `#fef3c7` (`status-warn-bg`) | `#92400e` (`status-warn-fg`) | Slip uploaded, awaiting shop verification |
| | `partially_paid` | `#dbeafe` (`status-info-bg`) | `#1e40af` (`status-info-fg`) | Deposit or partial payment recorded |
| | `paid` | `#d1fae5` (`status-success-bg`) | `#065f46` (`status-success-fg`) | Full payment confirmed |
| | `refunded` | `#f3e8ff` (`status-purple-bg`) | `#6b21a8` (`status-purple-fg`) | Payment refunded to customer |
| **Stock / Active** | `in_stock` / `active` | `#d1fae5` (`status-success-bg`) | `#065f46` (`status-success-fg`) | Healthy stock / Active shop or reply |
| | `low_stock` | `#fef3c7` (`status-warn-bg`) | `#92400e` (`status-warn-fg`) | Below minimum threshold warning |
| | `out_of_stock` / `voided` | `#fee2e2` (`status-danger-bg`) | `#991b1b` (`status-danger-fg`) | Zero stock / Voided financial entry |

#### Chart & Analytics Palette (`Dashboard` & `Reports`)

| Series / Metric | Color | Usage |
| :--- | :--- | :--- |
| Primary Sales / Revenue | `#0d6efd` | Monthly Sales bar/line, Best-selling chart |
| Net / Gross Profit | `#198754` | Profit trend line, positive P&L bars |
| Operating Expenses / COGS | `#dc3545` / `#fd7e14` | Expense bars (`#dc3545`), COGS (`#fd7e14`) |
| Delivery / Discounts | `#0dcaf0` / `#6c757d` | Secondary breakdown slices |

---

### 2.2 Typography (English + Myanmar Unicode Safe)

| Role | Font Stack | Size | Weight | Line Height / Notes | Tailwind Classes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Application Default | `Roboto`, `Noto Sans Myanmar`, sans-serif | `14px` | `400` | `leading-normal` (`1.5`) | `font-sans text-sm text-text-body` |
| Auth Brand Wordmark | `Roboto`, `Noto Sans Myanmar`, sans-serif | `22px`–`28px` | `700` | Tight display title | `text-2xl font-bold tracking-tight text-text-body` |
| Page Title | `Roboto`, `Noto Sans Myanmar` | `20px` | `600` | `leading-snug` | `text-xl font-semibold text-text-body` |
| Card / Section Title | `Roboto`, `Noto Sans Myanmar` | `15px`–`16px` | `600` | `leading-snug` | `text-[15px] font-semibold text-text-body` |
| KPI Metric Value | `Roboto` | `22px`–`24px` | `700` | `tabular-nums` for aligned currency | `text-2xl font-bold tabular-nums text-text-body` |
| Breadcrumbs | `Roboto`, `Noto Sans Myanmar` | `13.5px` | `400` | Links `text-brand`, active `text-muted` | `text-[13.5px] flex items-center gap-1.5` |
| Form Labels (CRUD) | `Roboto`, `Noto Sans Myanmar` | `13px` | `500` | `leading-[1.4]` for Myanmar stacked glyphs | `text-[13px] font-medium leading-[1.4] text-label mb-1` |
| Form Labels (Reports) | `Roboto`, `Noto Sans Myanmar` | `14px` | `600` | `whitespace-nowrap` on desktop | `text-sm font-semibold text-label` |
| Dense Inputs / Selects | `Roboto`, `Noto Sans Myanmar` | `13px` | `400` | Min height `32px` (`py-1`) to prevent Myanmar clipping | `min-h-8 text-[13px] leading-[1.45]` |
| Table Headers (`th`) | `Roboto`, `Noto Sans Myanmar` | `13px` | `500` | `bg-brand text-white whitespace-nowrap` | `text-[13px] font-medium whitespace-nowrap` |
| Table Cells (`td`) | `Roboto`, `Noto Sans Myanmar` | `13px` | `400` | `leading-[1.45]`, `tabular-nums` for amounts/qty | `text-[13px] leading-[1.45] align-middle` |
| Compact Buttons / Meta | `Roboto`, `Noto Sans Myanmar` | `12px` | `500` | `leading-snug` | `text-xs font-medium` |
| Status Badges | `Roboto`, `Noto Sans Myanmar` | `11.5px` | `500` | `leading-[1.35]` | `text-[11.5px] font-medium leading-[1.35]` |

---

### 2.3 Spacing, Sizing & Layout Dimensions

| Dimension | Value | Tailwind Class | Context |
| :--- | :--- | :--- | :--- |
| Sidebar Width (Expanded) | `210px` (or `180px` compact) | `w-[210px]` | Accommodates English & Myanmar menu labels cleanly |
| Sidebar Width (Collapsed) | `70px` | `w-[70px]` | Icon-only mode with native `title` tooltips |
| Top Navbar Height | `52px` | `h-[52px]` | Houses toggle, brand, Shop Switcher, Notifications, Language, User |
| Workspace Outer Padding | `16px` mobile / `24px` desktop | `p-4 md:p-6` | Responsive main workspace container |
| Card Body Padding (CRUD) | `12px 14px` | `px-[14px] py-[12px]` | Dense CRUD tables, forms, and detail panels |
| Card Body Padding (Dashboard/Reports) | `20px`–`24px` | `p-5 md:p-6` | KPI cards, Report builders, P&L statements |
| Search Toolbar Control Height | `34px` | `h-[34px]` | `ListSearch` input (`max-w-[320px]`) & action buttons |
| Dense Form Control Height | `32px` | `min-h-8` (`h-8`) | Compact CRUD text/number/select inputs (Myanmar-safe) |
| Date Range / Report Select Height | `40px`–`42px` | `h-10` / `h-[42px]` | `DateRangePicker` & Report Builder filter dropdowns |
| Table Cell Padding | `th`: `8px`; `td`: `7px 8px` | `th`: `p-2`; `td`: `px-2 py-[7px]` | Standard dense operational tables |
| Scrollable Table Viewport | `480px`–`520px` | `max-h-[480px]` / `max-h-[520px]` | Orders, Inventory Movements, Stock Valuation, Modal lookups |
| Report Preview Iframe Height | `min(800px, 80vh)` | `h-[min(800px,80vh)]` | `ReportViewer` modal preview |
| Button / Toolbar Gap | `8px` (`gap-2`) | `gap-2` | Horizontal action toolbars & inline forms |

---

### 2.4 Border Radius, Shadows, Z-Index & Motion

| Property | Values | Tailwind Class | Usage |
| :--- | :--- | :--- | :--- |
| **Border Radius** | `4px` | `rounded-ds-sm` | Sidebar nav links |
| | `6px` | `rounded-ds-md` | Compact buttons, status pills, inputs, table wrappers, dropdowns |
| | `8px` | `rounded-ds-base` | Telegram message bubbles, alert banners |
| | `10px` | `rounded-ds-lg` | Standard cards, KPI tiles, `ViewSwitch`, `LoadingOverlay` |
| | `12px` | `rounded-ds-xl` | Modals, Report filter cards, Auth card |
| **Shadows** | Subtle elevation | `shadow-sm` | Top navbar, cards, KPI tiles, date range cards |
| | Floating overlay | `shadow-md` | Dropdown menus (Shop Switcher, Export, Notifications), Toasts |
| | Modal / Auth elevation | `shadow-lg` | Modals, Slide-over drawers, Login/Register card |
| **Z-Index Layers** | `2` | `z-[2]` | `ViewSwitch` option text above active slider |
| | `10` | `z-10` | Sticky `<th>` inside scrollable tables |
| | `1040` | `z-[1040]` | Mobile sidebar backdrop |
| | `1050` | `z-[1050]` | Sticky top navbar, mobile sidebar drawer, standard modals |
| | `1090` | `z-[1090]` | `LoadingOverlay` |
| | `1100` | `z-[1100]` | `ToastContainer` |
| | `2000` | `z-[2000]` | Floating menus inside modals (Export PDF/Excel menu) |
| **Motion** | `150ms ease` | `transition-colors duration-150` | Table row hover (`#f1f5f9`), button states, sidebar link hover |
| | `200ms ease-in-out` | `transition-[width,transform] duration-200 ease-in-out` | Sidebar collapse/expand & mobile drawer slide |
| | `300ms ease-out` | `transition-transform duration-300 ease-out` | `ViewSwitch` active pill |

---

## 3. Portable Tailwind CSS v4 Foundation

### 3.1 Global Stylesheet (`src/index.css`)

```css
@import "tailwindcss";

@theme {
  /* Brand & Semantic Actions */
  --color-brand: #0d6efd;
  --color-brand-hover: #0b5ed7;
  --color-brand-soft: #eff6ff;
  --color-secondary: #6c757d;
  --color-secondary-hover: #5c636a;
  --color-success: #198754;
  --color-success-hover: #157347;
  --color-warning: #f59e0b;
  --color-danger: #dc3545;
  --color-danger-hover: #bb2d3b;

  /* Surfaces & Hovers */
  --color-surface: #ffffff;
  --color-surface-subtle: #fcfcfd;
  --color-surface-shell: #f8f9fa;
  --color-switch-track: #e9ecef;
  --color-row-hover: #f1f5f9;
  --color-row-striped: #f8fafc;
  --color-telegram-bg: #e7f3ff;
  --color-menu-hover: #f3f3f3;

  /* Text & Borders */
  --color-text-body: #212529;
  --color-label: #495057;
  --color-text-strong: #374151;
  --color-muted: #6c757d;
  --color-border-card: #e5e7eb;
  --color-border-subtle: #dcdcdc;
  --color-border-control: #dee2e6;

  /* Status Badge Tokens */
  --color-status-success-bg: #d1fae5;
  --color-status-success-fg: #065f46;
  --color-status-info-bg: #dbeafe;
  --color-status-info-fg: #1e40af;
  --color-status-indigo-bg: #e0e7ff;
  --color-status-indigo-fg: #3730a3;
  --color-status-cyan-bg: #cffafe;
  --color-status-cyan-fg: #155e75;
  --color-status-warn-bg: #fef3c7;
  --color-status-warn-fg: #92400e;
  --color-status-neutral-bg: #f3f4f6;
  --color-status-neutral-fg: #374151;
  --color-status-danger-bg: #fee2e2;
  --color-status-danger-fg: #991b1b;
  --color-status-purple-bg: #f3e8ff;
  --color-status-purple-fg: #6b21a8;

  /* Typography */
  --font-sans: "Roboto", "Noto Sans Myanmar", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Radii */
  --radius-ds-sm: 4px;
  --radius-ds-md: 6px;
  --radius-ds-base: 8px;
  --radius-ds-lg: 10px;
  --radius-ds-xl: 12px;
}

:root {
  color-scheme: light;
}

@layer base {
  body {
    font-family: var(--font-sans);
    color: var(--color-text-body);
    background-color: var(--color-surface-subtle);
    margin: 0;
  }

  input:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: var(--color-brand);
  }

  button:focus-visible,
  a:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 1px;
  }
}
```

### 3.2 Class Composition Helper (`src/lib/cn.ts`)

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
```

*(Zero-dependency fallback: `export const cn = (...classes: Array<string | false | null | undefined>): string => classes.filter(Boolean).join(' ');`)*

---

## 4. Layout Architecture & Navigation Shell

### 4.1 Multi-Shop Authenticated Shell (`DashboardLayout`)

```
+------------------------------------------------------------------------------+
| Top Navbar (bg-brand text-white h-[52px] sticky top-0 z-[1050] shadow-sm)    |
| [≡] Platform  |  [🏪 Shop A (MMK) ▾] [🔗 Copy Bot Link]   [🔔 3] [🌐 EN|MM] [👤 Owner ▾] |
+--------------------+---------------------------------------------------------+
| Sidebar            | Main Workspace (flex-1 p-4 md:p-6 bg-surface-subtle)    |
| bg-surface-shell   |                                                         |
| border-r           | Breadcrumb: Shop A > Orders > Official Orders           |
| 210px (expanded)   | ------------------------------------------------------- |
|  70px (collapsed)  | <Outlet />                                              |
| Mobile: slide-over |   (Dashboard / Orders / Products / Auto Reply / P&L)    |
|                    |                                                         |
| - Dashboard        |                                                         |
| - Orders           |                                                         |
| - Products         |                                                         |
| - Inventory        |                                                         |
| - Auto Reply       |                                                         |
| - Customers        |                                                         |
| - Sales            |                                                         |
| - Expenses         |                                                         |
| - Reports & P&L    |                                                         |
| - Shop & Staff     |                                                         |
| - Audit Log        |                                                         |
+--------------------+---------------------------------------------------------+
```

Key layout & permission rules:
- **Multi-Shop Isolation UX (`NFR-12`, `BR-02`):** Switching shops in `ShopSwitcher` updates the active `shopId` context, resets shop-scoped queries, and immediately reflects the active shop's currency (e.g., `MMK`, `USD`) across all KPIs, tables, and forms.
- **Role-Based Sidebar Visibility (`FR-13`):**
  - `Owner` / `Super Admin`: Full menu (`Super Admin` sees an extra top-level `Platform Admin` section).
  - `Manager`: Dashboard, Orders, Products, Inventory, Customers, Auto Reply.
  - `Sales Staff`: Orders, Customers, Products (read-only).
  - `Accountant`: Dashboard, Sales, Expenses, Profit & Loss, Reports.
- **Responsive Drawer (`NFR-10`):**
  - On desktop (`md:` and up): sidebar toggles smoothly between `w-[210px]` (icon + label) and `w-[70px]` (centered `w-5 h-5` icon + `title` tooltip).
  - On mobile (`< md`): sidebar renders as a fixed left drawer (`z-[1050]`) with a `bg-black/40` backdrop (`z-[1040]`).

### 4.2 Navigation Structure & Module Map

| Group | Nav Item | Route | Phase |
| :--- | :--- | :--- | :--- |
| Overview | Dashboard | `/dashboard` | Phase 1 (MVP) |
| Commerce | Orders (`Official` & `Pending Drafts`) | `/orders` | Phase 1 (MVP) |
| | Products & Variants | `/products` | Phase 2 |
| | Inventory & Stock Movements | `/inventory` | Phase 2 |
| | Customers | `/customers` | Phase 1–2 |
| Bot & Automation | Auto Reply & Bot Menu | `/auto-replies` | Phase 1 (MVP) |
| Finance | Sales & Payments | `/sales` | Phase 2 |
| | Expenses & Receipts | `/expenses` | Phase 3 |
| | Profit & Loss / Reports | `/reports` | Phase 3–4 |
| Administration | Shop Setup & Bot Link | `/shop-settings` | Phase 1 (MVP) |
| | Staff & Permissions | `/staff` | Phase 4 |
| | Audit Log | `/audit-logs` | Phase 4 |
| Platform *(Super Admin)* | All Shops & Bot Health | `/admin/shops` | Phase 4 |

---

## 5. Core & Domain Shared Component Library (React + TypeScript)

Recommended `src/` structure:
- `src/lib/`: `cn.ts`, `formatCurrency.ts`, `formatDate.ts`
- `src/types/`: `shop.ts`, `order.ts`, `product.ts`, `reply.ts`, `finance.ts`, `user.ts`
- `src/components/layout/`: `DashboardLayout.tsx`, `Navbar.tsx`, `Sidebar.tsx`, `Breadcrumbs.tsx`, `ShopSwitcher.tsx`, `LanguageToggle.tsx`, `NotificationBell.tsx`
- `src/components/ui/`: `Button.tsx`, `Card.tsx`, `StatusBadge.tsx`, `OrderStatusBadge.tsx`, `PaymentStatusBadge.tsx`, `KpiStatCard.tsx`, `ViewSwitch.tsx`, `ListSearch.tsx`, `PaginationBar.tsx`, `DetailActions.tsx`, `DataTable.tsx`, `FormField.tsx`, `ModalShell.tsx`, `SearchModalShell.tsx`, `ConfirmDeleteModal.tsx`, `PasswordConfirmModal.tsx`, `LoadingOverlay.tsx`, `ToastContainer.tsx`, `DateRangePicker.tsx`, `ReportActions.tsx`, `ReportViewer.tsx`, `ImageUploader.tsx`, `TelegramPreviewBubble.tsx`, `ProfitLossSummaryCard.tsx`
- `src/context/` & `src/hooks/`: `ShopContext`, `ToastContext`, `useToast`, `useSidebar`

### 5.1 Base Primitives: `Button`, `Card`, `KpiStatCard`

#### `Button` (`src/components/ui/Button.tsx`)

```tsx
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'outline-primary'
  | 'outline-secondary'
  | 'outline-danger'
  | 'outline-light';

export type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white border-brand hover:bg-brand-hover hover:border-brand-hover',
  secondary: 'bg-secondary text-white border-secondary hover:bg-secondary-hover hover:border-secondary-hover',
  success: 'bg-success text-white border-success hover:bg-success-hover hover:border-success-hover',
  danger: 'bg-danger text-white border-danger hover:bg-danger-hover hover:border-danger-hover',
  'outline-primary': 'bg-transparent text-brand border-brand hover:bg-brand hover:text-white',
  'outline-secondary': 'bg-transparent text-secondary border-secondary hover:bg-secondary hover:text-white',
  'outline-danger': 'bg-transparent text-danger border-danger hover:bg-danger hover:text-white',
  'outline-light': 'bg-transparent text-white border-white/80 hover:bg-white hover:text-text-body',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'text-xs px-2.5 py-1 rounded-ds-md leading-snug',
  md: 'text-sm px-4 py-1.5 rounded-ds-md leading-normal',
};

export function Button({
  variant = 'primary',
  size = 'sm',
  type = 'button',
  className,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 border font-medium transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
```

#### `Card` (`src/components/ui/Card.tsx`)

```tsx
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface CardProps {
  children: ReactNode;
  className?: string;
}

export interface CardBodyProps {
  children: ReactNode;
  density?: 'compact' | 'comfortable';
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface rounded-ds-lg border border-border-card shadow-sm',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardBody({
  children,
  density = 'compact',
  className,
}: CardBodyProps) {
  return (
    <div
      className={cn(
        density === 'compact' ? 'px-[14px] py-[12px]' : 'p-5 md:p-6',
        className,
      )}
    >
      {children}
    </div>
  );
}
```

#### `KpiStatCard` (`src/components/ui/KpiStatCard.tsx`)
Used on the Shop Dashboard (`Total Orders`, `Total Sales`, `Total Expenses`, `Gross Profit`, `Net Profit`, `Low Stock Count`).

```tsx
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Card, CardBody } from './Card';

export type KpiTone = 'brand' | 'success' | 'danger' | 'warning';

export interface KpiStatCardProps {
  label: string;
  value: string;
  subtext?: string;
  icon: LucideIcon;
  tone?: KpiTone;
}

const ICON_TONE: Record<KpiTone, string> = {
  brand: 'bg-status-info-bg text-status-info-fg',
  success: 'bg-status-success-bg text-status-success-fg',
  danger: 'bg-status-danger-bg text-status-danger-fg',
  warning: 'bg-status-warn-bg text-status-warn-fg',
};
```
- Layout: `<Card><CardBody density="comfortable">` with `flex items-start justify-between gap-3`.
- Left: `text-xs font-medium text-muted` label, `text-2xl font-bold tabular-nums text-text-body mt-1` metric value, optional `text-xs text-muted mt-1` subtitle.
- Right: `w-10 h-10 rounded-ds-base flex items-center justify-center shrink-0` styled via `ICON_TONE[tone]` with `<Icon className="w-5 h-5" />`.

---

### 5.2 Domain Status Badges (`OrderStatusBadge`, `PaymentStatusBadge`, `StatusBadge`)

Enforces **Part 9** rule: Order Status and Payment Status are independent visual primitives.

```tsx
import { cn } from '../../lib/cn';

export type BadgeTone =
  | 'success'
  | 'info'
  | 'indigo'
  | 'cyan'
  | 'warn'
  | 'neutral'
  | 'danger'
  | 'purple';

export type OrderStatus =
  | 'pending'
  | 'customer_confirmed'
  | 'accepted'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'rejected';

export type PaymentStatus =
  | 'unpaid'
  | 'pending_verification'
  | 'partially_paid'
  | 'paid'
  | 'refunded';

const TONE_MAP: Record<BadgeTone, string> = {
  success: 'bg-status-success-bg text-status-success-fg',
  info: 'bg-status-info-bg text-status-info-fg',
  indigo: 'bg-status-indigo-bg text-status-indigo-fg',
  cyan: 'bg-status-cyan-bg text-status-cyan-fg',
  warn: 'bg-status-warn-bg text-status-warn-fg',
  neutral: 'bg-status-neutral-bg text-status-neutral-fg',
  danger: 'bg-status-danger-bg text-status-danger-fg',
  purple: 'bg-status-purple-bg text-status-purple-fg',
};

export const ORDER_STATUS_META: Record<OrderStatus, { label: string; tone: BadgeTone }> = {
  pending: { label: 'Pending Draft', tone: 'neutral' },
  customer_confirmed: { label: 'Confirmed', tone: 'info' },
  accepted: { label: 'Accepted', tone: 'indigo' },
  processing: { label: 'Processing', tone: 'warn' },
  shipped: { label: 'Shipped', tone: 'cyan' },
  delivered: { label: 'Delivered', tone: 'success' },
  cancelled: { label: 'Cancelled', tone: 'danger' },
  rejected: { label: 'Rejected', tone: 'danger' },
};

export const PAYMENT_STATUS_META: Record<PaymentStatus, { label: string; tone: BadgeTone }> = {
  unpaid: { label: 'Unpaid', tone: 'neutral' },
  pending_verification: { label: 'Verifying', tone: 'warn' },
  partially_paid: { label: 'Partial', tone: 'info' },
  paid: { label: 'Paid', tone: 'success' },
  refunded: { label: 'Refunded', tone: 'purple' },
};

export function StatusBadge({
  tone,
  label,
  className,
}: {
  tone: BadgeTone;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-block px-2 py-[3px] rounded-ds-md text-[11.5px] font-medium leading-[1.35] whitespace-nowrap',
        TONE_MAP[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
```

---

### 5.3 Shell & Multi-Shop Components (`Navbar`, `Sidebar`, `ShopSwitcher`, `NotificationBell`, `LanguageToggle`)

#### `Navbar` (`src/components/layout/Navbar.tsx`)
- **Props**:
  ```ts
  export interface NavbarProps {
    platformName?: string;
    username: string;
    roleLabel: string;
    onToggleSidebar: () => void;
    onLogout: () => void;
    shopSwitcher: ReactNode;
    notificationBell: ReactNode;
    languageToggle: ReactNode;
  }
  ```
- **Visual Spec**:
  - `<header className="sticky top-0 z-[1050] h-[52px] bg-brand text-white shadow-sm px-3 md:px-4 flex items-center justify-between gap-3">`
  - Left group: sidebar `<Menu className="w-5 h-5" />` toggle + compact brand title (`hidden sm:inline font-bold text-base`) + `<ShopSwitcher />`.
  - Right group: `<NotificationBell />` + `<LanguageToggle />` + user menu (`<User className="w-4 h-4" />`, username, role pill) + `<Button variant="outline-light" size="sm">Logout</Button>`.

#### `ShopSwitcher` (`src/components/layout/ShopSwitcher.tsx`)
Critical multi-tenant control pinned in the navbar (`FR-02`, `FR-03`, `BR-01`, `BR-02`):
- **Props**:
  ```ts
  export interface ShopSummary {
    id: string;
    code: string;        // e.g. "shop_001"
    name: string;
    currency: string;    // e.g. "MMK" | "USD"
    logoUrl?: string;
    botLink: string;     // e.g. "https://t.me/MainSalesBot?start=shop_001"
    isActive: boolean;
  }

  export interface ShopSwitcherProps {
    shops: ShopSummary[];
    activeShop: ShopSummary;
    onSelectShop: (shopId: string) => void;
    onCreateShop: () => void;
    onCopyBotLink: (link: string) => void;
  }
  ```
- **Visual Spec**:
  - Trigger button: `bg-white/15 hover:bg-white/25 text-white rounded-ds-md px-2.5 py-1 text-xs md:text-sm font-medium flex items-center gap-2 max-w-[220px]` showing shop avatar/icon (`w-5 h-5 rounded-full`), shop name (`truncate`), currency pill (`bg-white/20 px-1.5 py-0.5 rounded text-[11px]`), and `<ChevronDown className="w-3.5 h-3.5" />`.
  - Adjacent quick-copy button (desktop): `<button title="Copy Telegram Shop Link" className="hidden lg:inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white text-xs px-2 py-1 rounded-ds-md"><Link2 className="w-3.5 h-3.5" /><span>Bot Link</span></button>`.
  - Dropdown panel: `bg-white text-text-body rounded-ds-base shadow-lg border border-border-card w-64 py-1 z-[1060]` listing shops with active checkmark, `shop_code`, currency, and footer `+ Create New Shop` action.

#### `NotificationBell` (`src/components/layout/NotificationBell.tsx`)
Covers `FR-14` (`New Confirmed Order`, `Low Stock Warning`, `Payment Received`, `Order Cancelled`, `Staff Activity`, `Daily Sales Summary`):
- Trigger: `relative p-1.5 rounded-ds-md text-white hover:bg-white/15` with `<Bell className="w-4 h-4" />` and unread badge (`absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-danger text-white text-[10px] font-bold flex items-center justify-center`).
- Popover panel (`w-80 max-h-96 overflow-y-auto bg-white text-text-body rounded-ds-base shadow-lg border border-border-card`): clickable event rows showing icon by type, message, relative timestamp, and `Mark all read`.

#### `LanguageToggle` (`src/components/layout/LanguageToggle.tsx`)
Covers `NFR-06` bilingual `English / မြန်မာ` support:
- Compact pill button in navbar (`bg-white/15 hover:bg-white/25 text-white text-xs font-medium px-2 py-1 rounded-ds-md flex items-center gap-1`) toggling `'en' | 'my'`.

---

### 5.4 Navigation, Filtering & CRUD Primitives

#### `ViewSwitch` (`src/components/ui/ViewSwitch.tsx`)
Animated segmented pill switcher for `List | Detail`, `Official Orders | Pending Drafts`, or `Website Editor | Version History`.
- **Track**: `relative inline-flex items-center bg-switch-track rounded-ds-lg p-1 min-w-[220px] w-max select-none`
- **Sliding Pill**: `absolute top-1 bottom-1 left-1 rounded-ds-lg bg-brand transition-transform duration-300 ease-out` sized dynamically (`calc((100% - 8px) / options.length)`).
- **Option Text**: `relative z-[2] min-w-[110px] px-3 py-1.5 text-xs md:text-sm font-medium text-center transition-colors duration-300 cursor-pointer` (`text-white` active, `text-label` inactive).

#### `ListSearch` (`src/components/ui/ListSearch.tsx`)
- **Props**: `searchText`, `onSearchTextChange`, `onSearch`, `onClear`, `onNewItem?`, `placeholder = 'Search...'`, `showNewButton = true`, `extraFilters?: ReactNode`
- **Visual Spec**:
  - `flex flex-wrap items-center gap-2 py-1.5`
  - Input: `flex-1 min-w-[200px] max-w-[320px] h-[34px] px-2.5 text-[13px] bg-white border border-border-control rounded-ds-md text-text-body placeholder:text-muted focus:border-brand` (submits on `Enter`).
  - Search (`<Search className="w-3.5 h-3.5" />` `variant="primary" h-[34px] min-w-[36px]`), Clear (`<RefreshCw className="w-3.5 h-3.5" />` `variant="secondary" h-[34px] min-w-[36px]`), optional `+ New` (`<Plus className="w-3.5 h-3.5" />` `variant="outline-secondary" h-[34px]`).

#### `PaginationBar` (`src/components/ui/PaginationBar.tsx`)
- **Props**: `page`, `totalPages`, `startItem`, `endItem`, `total`, `onPageChange`, `showRange = true`
- **Visual Spec**: `flex items-center justify-between flex-wrap gap-2 py-2` with bordered `inline-flex border-brand divide-x divide-brand rounded-ds-md` button group (`<<`, `<`, `{page} of {safeTotalPages}`, `>`, `>>`) + `<span className="text-xs text-muted">Showing {startItem} - {endItem} of {total}</span>`.

#### `DetailActions` (`src/components/ui/DetailActions.tsx`)
- **Props**: `isEditMode`, `isLoading`, `onNew`, `onSave`, `onDelete?`, `saveDisabled`, `deleteDisabled`, `newLabel = 'New'`, `saveLabel = 'Save'`, `updateLabel = 'Update'`, `deleteLabel = 'Delete'`
- **Visual Spec**: `flex flex-wrap items-center gap-2 mb-3` rendering compact `Button` controls.

#### `DataTable<T>` (`src/components/ui/DataTable.tsx`)
- **Props**: `columns: TableColumn<T>[]`, `data: T[]`, `getRowKey`, `onRowClick?`, `stickyHeader?: boolean`, `maxHeightClassName?: string`, `emptyMessage?: string`
- **Visual Spec**:
  - Container: `overflow-x-auto overflow-y-auto border border-border-control/70 rounded-ds-md` + `maxHeightClassName` (e.g. `max-h-[480px]`).
  - Table: `w-full border-collapse text-[13px]`
  - `<thead> th`: `bg-brand text-white font-medium text-[13px] p-2 whitespace-nowrap text-left` (`sticky top-0 z-10` when scrollable).
  - `<tbody> tr`: `border-b border-border-card last:border-b-0 even:bg-row-striped hover:bg-row-hover transition-colors duration-150` (`cursor-pointer` when `onRowClick` exists).
  - `<tbody> td`: `px-2 py-[7px] leading-[1.45] align-middle text-text-body`.
  - Empty row: `<td colSpan={columns.length} className="py-8 text-center text-xs text-muted">{emptyMessage}</td>`.

#### `FormField` (`src/components/ui/FormField.tsx`)
- Label: `block text-[13px] font-medium leading-[1.4] text-label mb-1` (with `<span className="text-danger ml-0.5">*</span>` if required).
- Input / Select: `w-full min-h-8 px-2.5 py-1 text-[13px] leading-[1.45] bg-white border border-border-control rounded-ds-md text-text-body focus:border-brand disabled:bg-surface-shell disabled:text-muted`.
- Error state: `border-danger focus:border-danger` + `<p className="mt-1 text-xs text-danger">{error}</p>`.

---

### 5.5 Domain-Specific Components

#### `TelegramPreviewBubble` (`src/components/ui/TelegramPreviewBubble.tsx`)
Used in the **Auto Reply Editor** (`FR-04`, Part 6) and **Order Template Preview**:
- **Props**:
  ```ts
  export interface TelegramInlineButton {
    label: string;
    actionHint?: string;
  }

  export interface TelegramPreviewBubbleProps {
    shopName: string;
    message: string;
    imageUrl?: string;
    buttons?: TelegramInlineButton[][]; // Rows of inline keyboard buttons
    updatedAt?: string;
  }
  ```
- **Visual Spec**:
  - Preview frame: `bg-surface-shell border border-border-card rounded-ds-lg p-4`
  - Header bar: `flex items-center gap-2 text-xs text-muted mb-3` with `<Bot className="w-4 h-4 text-brand" />` + `<span>Telegram Preview ({shopName})</span>`.
  - Bubble: `bg-white border border-border-card rounded-ds-base p-3 shadow-sm max-w-sm text-[13px] leading-[1.55] whitespace-pre-wrap text-text-body` (supports Myanmar Unicode + emoji).
  - Inline keyboard rows below bubble: `mt-1.5 flex flex-col gap-1 max-w-sm`; each button row `grid gap-1` with `bg-telegram-bg/80 border border-brand/20 text-brand text-xs font-medium py-1.5 px-2 rounded-ds-sm text-center`.

#### `ImageUploader` (`src/components/ui/ImageUploader.tsx`)
Used for **Shop Logo (`FR-02`)**, **Product Images (`FR-05`)**, **Expense Receipts (`FR-10`)**, and **Payment Slips (`FR-09`)**:
- **Props**: `value?: string`, `onFileSelect: (file: File) => void`, `onRemove?: () => void`, `label: string`, `accept?: string`, `aspect?: 'square' | 'wide'`
- **Visual Spec**:
  - Compact drop/click box (`border border-dashed border-border-control hover:border-brand rounded-ds-base bg-surface-shell p-3 flex items-center gap-3 cursor-pointer`) with thumbnail preview (`w-14 h-14 object-cover rounded-ds-md border border-border-card`), `<Upload className="w-4 h-4 text-brand" />`, and click-to-zoom lightbox support via `ModalShell`.

#### `ProfitLossSummaryCard` (`src/components/ui/ProfitLossSummaryCard.tsx`)
Renders the exact **Flow 7 Accounting Waterfall**:
- **Props**:
  ```ts
  export interface ProfitLossMetrics {
    currency: string;
    grossSales: number;
    discounts: number;
    returns: number;
    netSales: number;
    cogs: number;
    grossProfit: number;
    operatingExpenses: number;
    netProfit: number;
  }
  ```
- **Visual Spec**:
  - `<Card><CardBody density="comfortable">` with crisp ledger rows (`flex justify-between py-2 text-sm border-b border-border-card/60`) using `tabular-nums`:
    - Subtotal / Calculated rows (`Net Sales`, `Gross Profit`) highlighted in `font-semibold bg-surface-shell/60 px-2 rounded-ds-sm`.
    - Final `Net Profit` row emphasized (`text-base font-bold pt-3`, `text-success` when `>= 0`, `text-danger` when `< 0`).

---

### 5.6 Modals, Overlays, Toasts, Date Range & Report Viewer

- **`ModalShell`** (`src/components/ui/ModalShell.tsx`): Portal (`createPortal(..., document.body)`), backdrop click + `Escape` dismissal, `z-[1050]`, sizes `sm` (`max-w-sm`), `md` (`max-w-lg`), `lg` (`max-w-3xl`), `xl` (`max-w-6xl`).
- **`SearchModalShell`**: Wraps `ModalShell` (`bg-black/40`) for selecting Products, Customers, or Categories inside forms (`ListSearch` + `PaginationBar` + clickable `DataTable`).
- **`ConfirmDeleteModal`**: Wraps `ModalShell` (`size="sm"`, `bg-danger text-white` header) for destructive removals (`Delete Product`, `Delete Auto Reply`, `Reject/Cancel Order`).
- **`PasswordConfirmModal`**: Wraps `ModalShell` (`size="sm"`, `bg-brand` confirm action) for sensitive overrides (e.g., Super Admin shop suspension, voiding finalized records, or reversing delivered orders).
- **`LoadingOverlay`**: Portal at `fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1090]` with `bg-secondary/10 backdrop-blur-[2px] p-6 rounded-ds-lg shadow-sm`, `<Loader2 className="w-6 h-6 animate-spin text-brand" />`, and message.
- **`ToastContainer` + `useToast()`**: Portal at `fixed top-12 left-1/2 -translate-x-1/2 z-[1100] p-3 w-full max-w-md` with 3000ms auto-dismiss (`success`: `bg-success text-white`, `error`: `bg-danger text-white`, `info`: `bg-brand text-white`).
- **`DateRangePicker`**: Two-column split cards (`grid grid-cols-1 md:grid-cols-2 gap-4 mb-6`, `bg-white rounded-ds-lg shadow-sm border border-border-card flex`) with `1/3` label (`border-r border-border-subtle text-sm font-semibold text-label`) and `2/3` `h-10` date control (`<Calendar className="w-4 h-4 text-secondary" />` + `<input type="date">`).
- **`ReportActions` & `ReportViewer`**:
  - `ReportActions`: `Preview` (`btn primary px-10` + `<Eye />`) and `Reset` (`btn outline-secondary px-10` + `<RotateCcw />`).
  - `ReportViewer`: `ModalShell size="xl"` with `bg-brand text-white` header, `<Download />` dropdown (`z-[2000]`) for **PDF** (`<FileText className="text-danger" />`) and **Excel** (`<FileSpreadsheet className="text-success" />`), and body supporting either `<iframe>` (`h-[min(800px,80vh)]`) or `<DataTable />`.

---

## 6. Platform Page Archetypes

Every screen in the **Multi-Shop Telegram Sales Platform** follows one of six standardized layouts:

### Archetype A: Authentication & Onboarding (`FR-01`, `FR-02`)
Pages: `LoginPage`, `RegisterPage`, `ForgotPasswordPage`, `ResetPasswordPage`, `CreateFirstShopPage`
- `min-h-screen bg-surface-shell flex items-center justify-center p-4`
- Elevated card: `w-full max-w-md bg-white p-8 md:p-10 rounded-ds-xl shadow-lg border border-border-card`
- Top brand mark (`Bot` icon in `bg-brand text-white w-10 h-10 rounded-ds-lg` + bold title + optional `LanguageToggle`).
- Inline alert banner for auth errors (`bg-status-danger-bg text-status-danger-fg text-xs px-3 py-2 rounded-ds-md flex items-center gap-2`).
- Input groups with leading `bg-surface-shell border-r border-border-control` icons (`Mail`, `KeyRound`, `User`, `Store`) and full-width `Button` (`variant="primary" size="md"`).

### Archetype B: Shop Business Dashboard (`FR-12`, Flow 8)
Page: `DashboardPage`
1. **Top Row — 4 to 5 KPI Cards** (`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6`):
   - `Total Orders`, `Total Sales`, `Total Expenses`, `Gross Profit`, `Net Profit` (`KpiStatCard`).
2. **Middle Row — Charts Grid** (`grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6`):
   - Left (`lg:col-span-8`): `Monthly Sales vs Expenses` chart card (`DateRangePicker` or month selector).
   - Right (`lg:col-span-4`): `Best Selling Products` ranked list / bar card.
3. **Bottom Row — Actionable Alerts & Recent Orders** (`grid grid-cols-1 lg:grid-cols-12 gap-4`):
   - Left (`lg:col-span-7`): `Recent Confirmed Orders` compact `<DataTable />` with `OrderStatusBadge` & `PaymentStatusBadge`.
   - Right (`lg:col-span-5`): `Low Stock Warnings` compact `<DataTable />` with quick `+ Restock` action.

### Archetype C: Master-Detail CRUD Modules (`FR-02`, `FR-05`, `FR-06`, `FR-13`)
Pages: `ProductsPage`, `CustomersPage`, `ShopSetupPage`, `StaffPermissionsPage`
1. `<ViewSwitch options={[{ label: 'List', value: 'list' }, { label: 'Detail', value: 'detail' }]} />`
2. **List View** inside `<Card><CardBody density="compact">`:
   - `<ListSearch />` + optional category/availability dropdown filters.
   - `<PaginationBar />`.
   - `<DataTable stickyHeader maxHeightClassName="max-h-[480px]" onRowClick={openDetail} />`.
   - For **Products**: columns include Thumbnail (`w-9 h-9 rounded`), Product Name, SKU, Category, Buying Price, Selling Price, Current Stock + `StockBadge`, Availability toggle.
   - For **Customers**: columns include Name, Telegram User ID (`font-mono text-xs`), Phone, Total Orders, Total Spent, Last Order Date.
3. **Detail View** inside `<Card><CardBody density="compact">`:
   - `<DetailActions />` (`New`, `Save`/`Update`, `Delete`).
   - Structured `grid grid-cols-1 md:grid-cols-12 gap-4` form:
     - **Products**: Primary fields + `<ImageUploader />` + inline **Product Variants** sub-table (Variant Name, SKU, Price Override, Stock, Active).
     - **Customers**: Profile fields + **Customer Order History** `<DataTable />` + internal Notes textarea.
     - **Shop Setup**: Shop Info + `<ImageUploader label="Shop Logo" />` + **Generated Telegram Start Link Card** (`https://t.me/MainSalesBot?start=shop_xxx` with Copy & Test in Telegram buttons).
     - **Staff & Permissions**: Invite/Edit member + Role Preset selector (`Owner`, `Manager`, `Sales Staff`, `Accountant`) + Granular Permission checkboxes (`Orders`, `Products`, `Inventory`, `Auto Reply`, `Sales`, `Expenses`, `Reports`).

### Archetype D: Auto Reply & Bot Workspace (`FR-04`, Part 6)
Page: `AutoReplyPage`
- **Header Banner**: Subtle info strip (`bg-brand-soft border border-brand/20 rounded-ds-md px-3 py-2 text-xs text-text-strong flex items-center justify-between`) reminding owners that replies sync directly with the Telegram Bot Admin Menu (Single Source of Truth) + `Version History` button.
- **Category Filter Chips**: `All`, `Welcome`, `Product Inquiry`, `Price Inquiry`, `Delivery`, `Payment`, `Keyword`, `Menu Button`, `Custom Q&A`.
- **Split Workspace** (`grid grid-cols-1 lg:grid-cols-12 gap-4`):
  - **Left (`lg:col-span-5`)**: Compact list of active/inactive replies (`ListSearch` + list rows showing `Title`, `Trigger Type` pill, `Enabled` switch).
  - **Right (`lg:col-span-7`)**:
    - Editor `<Card>`: `Title`, `Trigger Type` (`Command` / `Keyword` / `Menu Button`), `Trigger Value`, bilingual `Reply Message` textarea (`min-h-[140px] leading-[1.5]`), optional `<ImageUploader />`, inline `Menu Buttons` builder, `Enabled` toggle, and `Save & Publish` button.
    - Live `<TelegramPreviewBubble />` updating as the owner types.
- **Version History Modal** (`SearchModalShell`): Lists `Version 1..N`, `updated_at`, `updated_by`, diff/preview, and one-click `Restore Version`.

### Archetype E: Orders, Inventory & Financial Operations (`FR-07`, `FR-08`, `FR-09`, `FR-10`)
Pages: `OrdersPage`, `InventoryPage`, `SalesPage`, `ExpensesPage`

1. **Orders Workspace (`OrdersPage`)**:
   - Top `ViewSwitch`: `Official Orders` (`customer_confirmed` and onward) vs `Pending Bot Drafts` (`pending` — with info banner: *"Pending drafts are not yet confirmed by customers and do not deduct stock or count toward sales"*).
   - Filters: `ListSearch` + `OrderStatus` filter + `PaymentStatus` filter + Date range.
   - `<DataTable />` columns: `Order Ref`, `Date`, `Customer` (Name + Telegram ID), `Items`, `Total`, `OrderStatusBadge`, `PaymentStatusBadge`, Quick Actions.
   - **Order Detail Drawer / Modal (`size="lg"`)**:
     - Line items table with live stock availability check (`In Stock` vs `Insufficient Stock` inline alert blocking `Accept Order` per `BR-06`!).
     - Action bar obeying status workflow: `Accept Order` → `Mark Processing` → `Mark Shipped` → `Mark Delivered`, or `Reject / Cancel` (triggers `ConfirmDeleteModal` with stock reservation release notice).
     - Independent **Payment Panel**: Payment Method (`Cash` / `Bank Transfer`), Delivery Fee, Discount, Recorded Amount, Payment Slip `<ImageUploader />`, and `Mark Paid` / `Record Refund` actions.

2. **Inventory Workspace (`InventoryPage`)**:
   - Tabs (`ViewSwitch`): `Stock Levels` | `Stock Movements` | `Valuation`.
   - Quick modal (`ModalShell size="md"`) for `Stock In`, `Stock Out`, and `Stock Adjustment` (requiring Reason note & Quantity).
   - Stock Movements table logs every automated order deduction/release and manual adjustment (`Date`, `Product`, `Type`, `Qty Change`, `Balance After`, `Reference`, `Actor`).

3. **Sales & Expenses (`SalesPage`, `ExpensesPage`)**:
   - **Sales**: Daily/Monthly sales ledger linked to Confirmed/Delivered orders, Delivery fees, Discounts, Refunds, Payment breakdown.
   - **Expenses**: `ListSearch` + Category filter (`Rent`, `Salary`, `Advertising`, `Electricity`, `Internet`, `Delivery`, `Packaging`, `Other`) + `Add Expense` modal (`Category`, `Date`, `Amount`, `Notes`, `Receipt Upload`). Per `BR-11`, financial rows use **Void** (never hard delete) via `PasswordConfirmModal` or `ConfirmDeleteModal`, marking the row `voided` with audit history.

### Archetype F: Profit & Loss & Reports Builder (`FR-11`, `FR-12`, Flow 7 & 8)
Pages: `ReportsPage`
- Single `<Card><CardBody density="comfortable">`:
  - Row 1: `<DateRangePicker />`
  - Row 2: Report Type selector (`Daily Sales`, `Monthly Sales`, `Profit & Loss`, `Expense Report`, `Inventory Report`, `Best Selling Products`, `Customer Report`, `Order Report`) styled at `h-[42px]`, plus optional category/status filter.
  - Row 3: `<ReportActions />` (`Preview` + `Reset`).
- Below (or inside `<ReportViewer />`):
  - For **Profit & Loss**: `<ProfitLossSummaryCard />` alongside a monthly Revenue vs COGS vs Expense chart.
  - For all reports: Printable/previewable `<DataTable />` or PDF `<iframe>` inside `<ReportViewer />` with **PDF** & **Excel** export menu.

---

## 7. Iconography Mapping (`lucide-react`)

Use `lucide-react` exclusively across all modules:

| Domain / Action | `lucide-react` Component | Where Used |
| :--- | :--- | :--- |
| **Shell & Navigation** | `<Menu />` | Navbar sidebar toggle |
| | `<Store />` | Shop Switcher, Shop Setup, Create Shop |
| | `<Bot />` | Telegram Bot status, Live Preview header, Pending drafts |
| | `<Link2 />`, `<Copy />`, `<ExternalLink />` | Copy/open shop Telegram start link (`?start=shop_xxx`) |
| | `<Bell />` | Navbar Notification Center |
| | `<Languages />` | Bilingual `EN / မြန်မာ` switcher |
| | `<User />`, `<LogOut />` | Navbar user menu |
| **Platform Modules** | `<LayoutDashboard />` | Dashboard |
| | `<ShoppingBag />` | Orders (`Official` & `Pending`) |
| | `<Package />` | Products & Variants |
| | `<Warehouse />`, `<Boxes />` | Inventory & Stock Movements |
| | `<MessageSquareText />` | Auto Reply & Bot Menu |
| | `<Users />` | Customers |
| | `<BadgeDollarSign />`, `<CreditCard />` | Sales & Payments |
| | `<Receipt />` | Expenses & Receipts |
| | `<TrendingUp />`, `<BarChart3 />` | Profit & Loss, Analytics & Reports |
| | `<UserCog />`, `<ShieldCheck />` | Staff & Permissions, Super Admin |
| | `<ClipboardList />` | Audit Log |
| **Toolbar & Table Actions** | `<Search />` | ListSearch & Lookup modals |
| | `<RefreshCw />` | Reset / Clear search |
| | `<Plus />`, `<Minus />` | New record, adjust quantity, tree expand |
| | `<Pencil />`, `<Trash2 />`, `<Ban />` | Edit, Delete, Void financial record |
| | `<Check />`, `<X />` | Confirm, Close modals/toasts |
| | `<Upload />`, `<Image />` | Product image, Logo, Receipt & Slip upload |
| | `<History />`, `<RotateCcw />` | Auto-reply Version History & Restore / Report Reset |
| | `<Eye />`, `<Download />` | Report Preview & Export trigger |
| | `<FileText />`, `<FileSpreadsheet />` | PDF & Excel export options |
| | `<Calendar />` | `DateRangePicker` |
| | `<ChevronsLeft />`, `<ChevronLeft />`, `<ChevronRight />`, `<ChevronsRight />` | `PaginationBar` & Breadcrumbs |
| **Alerts & States** | `<AlertTriangle />`, `<AlertCircle />` | Low stock warning, insufficient stock, auth error |
| | `<Truck />` | Shipped / Delivery fee rows |
| | `<KeyRound />`, `<Mail />`, `<Loader2 />` | Auth forms & loading spinners (`animate-spin`) |

### Standard Icon Sizing
- **Compact buttons & table cells:** `className="w-3.5 h-3.5"` (`14px`)
- **Navbar, inputs, form addons & `md` buttons:** `className="w-4 h-4"` (`16px`)
- **Collapsed sidebar & KPI icon tiles:** `className="w-5 h-5"` (`20px`)

---

## 8. Implementation Rules & QA Checklist

1. **Single Token Source:** Keep all colors, radii, and font stacks in `src/index.css` `@theme`. Avoid arbitrary hardcoded hex values in feature components.
2. **Shop-Scope Guardrails:** Every API hook and UI state store must key off the active `shopId` from `ShopContext` so switching shops clears stale list/detail state immediately (`BR-02`, `NFR-12`).
3. **Order vs Payment UI Isolation:** Never auto-mark `PaymentStatus = 'paid'` when `OrderStatus` changes to `'delivered'`—keep separate controls and separate badges (`Part 9`).
4. **Pending Draft Protection:** Render `Pending` bot orders in a dedicated tab/filter with a non-official visual state (`neutral` badge) so they never appear in Official Orders, Sales totals, or Stock deductions (`FR-07`, `BR-04`).
5. **Financial Immutability:** Expenses and finalized Sales use **Void / Refund** workflows with audit metadata (`BR-11`, `BR-12`), never silent deletion.
6. **Myanmar Unicode & Numeric Alignment:** Always test long Myanmar labels and currency amounts (`tabular-nums`) at `375px` mobile width and `1280px+` desktop width before marking a screen complete (`NFR-06`, `NFR-10`).
7. **Portal All Overlays:** Always render modals, drawers, `LoadingOverlay`, and `ToastContainer` via `createPortal(..., document.body)` with `Escape` key and backdrop handling.
