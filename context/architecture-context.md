# Architecture Context

## Current stack

| Boundary | Verified baseline | MVP responsibility |
| --- | --- | --- |
| Web frontend | This repository (`all-in-one-management-frontend`) uses React 19, strict TypeScript, Vite, React Router, Tailwind CSS v4, shadcn/ui primitives, TanStack Query, Zustand, React Hook Form, Zod, react-i18next, OpenAPI TypeScript (`contracts/openapi.json`), Vitest + RTL + MSW, and Playwright, managed with pnpm and GitHub Flow. | Business onboarding, stock and order operations, POS, expenses, analytics, and platform administration UI. |
| Backend | The sibling `all-in-one-management-backend` repository uses NestJS, the Express adapter, and strict TypeScript. The application exposes the scaffold root endpoint. | Authentication integration, business-scoped APIs, shared order processing, stock transactions, payment verification records, and analytics. |
| Telegram | Integration is pending. | Bot configuration, customer sessions and carts, checkout, incoming webhook handling, and outbound notifications. |
| Persistence | The inspected scaffolds have no selected database, ORM, or upload storage integration. | Business records, transaction history, and access-controlled storage for product images and payment proof. |

The [UI context](ui-context.md) describes the frontend stack, tokens, and design patterns. See [API_INTEGRATION.md](API_INTEGRATION.md) for the separate-repository OpenAPI type-generation workflow.

The public preview at `/app/demo/:module` displays a local demo business. Production tenant routes require verified membership before loading business data.

## System boundaries

- The browser collects inputs and displays server results. Role-based menus improve navigation. The backend authorizes every protected read and mutation, checks business membership, and enforces plan limits.
- The backend resolves business scope from authenticated membership or the verified bot connection. Scope products, categories, variants, orders, expenses, employees, carts, and uploaded payment evidence to the appropriate business.
- Owner, Manager, and Staff are business roles. Platform administrators have separate authorization for subscription review and platform-wide operations.
- Manual orders, POS sales, and Telegram orders call the same backend order service. Telegram checkout uses the same order totals, stock rules, and order numbering as the other channels.

## Orders, stock, and payments

- Track order status as Pending, Confirmed, Processing, Shipped, Delivered, or Cancelled. Track payment status independently as Unpaid, Partially Paid, Paid, or Refunded.
- Keep a SKU and quantity at the product variant level where variants exist. Record manual adjustments and order-related changes in stock movement history.
- Validate live stock before confirmation. At the defined deduction point, commit the order write or transition, stock change, and movement record together. Duplicate requests and overlapping retries must produce at most one deduction per supported order operation. Concurrent orders competing for the same stock must preserve accurate quantities.
- Keep unconfirmed Telegram carts and drafts out of stock deductions and sales calculations. Confirmed Telegram orders and completed POS checkout must follow the defined stock deduction rules. Manual order transitions and cancellation restoration rules are tracked as open decisions.
- Manual KBZPay and WavePay verification records staff decisions and updates payment status. Subscription verification and activation are platform administration actions.

## Telegram and reporting

- Key carts by business and Telegram customer ID. Keep bot tokens on the server. Limit order tracking to the customer associated with the order and current business.
- Send customer notifications for confirmation, processing, shipping, delivery, cancellation, and verified payment as applicable. Notify staff of new orders. Send status notifications after the corresponding order or payment update succeeds.
- Report actual recorded sales, cost of goods sold, and operating expenses using MMK and Asia/Yangon date boundaries. Gross profit equals net sales minus cost of goods sold. Net operating result equals gross profit minus operating expenses.

## Pending architectural decisions

Use the [progress tracker](progress-tracker.md) for the outstanding choices on authentication, persistence, upload handling, bot topology, order transitions, and API contracts. Resolve each choice in the relevant context file before implementing the affected unit.
