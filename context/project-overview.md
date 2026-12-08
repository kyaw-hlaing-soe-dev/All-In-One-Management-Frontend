# Project Overview

## Product

All-in-One Business Management System is a SaaS platform for Myanmar online sellers and small retailers. Its 15-day MVP helps businesses manage stock, sell in store and through Telegram, fulfill orders, record expenses, and understand sales performance in one workspace.

## Target businesses

- Clothing and cosmetics shops that need variant-level SKUs and stock.
- Facebook, Telegram, and other online sellers that need centralized order processing.
- Small retail shops that need a simple checkout and receipt workflow.

## MVP scope

| Module | Requirements | MVP outcome |
| --- | --- | --- |
| Authentication and business management | AUTH-01–08 | Register, sign in or out, manage user and business profiles, and set language and business defaults. |
| Employee and role management | RBAC-01–07 | Invite and list employees, assign Owner, Manager, or Staff roles, and enforce permissions on the server and in navigation. |
| Subscriptions | SUB-01–08 | Show Free and Pro plans and the current subscription. Support manual payment review and activation, feature restrictions, and employee and product limits. |
| Inventory | INV-01–15 | Manage products, images, categories, prices, and variants with unique SKUs and individual stock. Support archive, stock adjustments and history, low-stock alerts, and search and filters. |
| Order management | ORD-01–15 | Create, view, process, and cancel shared orders from POS, Telegram, and manual entry. Track customers, delivery, discounts, totals, source, and separate order and payment statuses. |
| Mini POS | POS-01–15 | Search products, edit cart items and quantities, apply discounts, record Cash, KBZPay, or WavePay, complete checkout, generate receipts, and view sales history. |
| Expenses | EXP-01–11 | Record, edit, void, and filter categorized MMK expenses with dates, payment methods, descriptions, and monthly summaries. |
| Dashboard and analytics | DASH-01–12 | Show sales, orders, expenses, gross profit, and net operating result. Include date filters, sales and expense charts, payment breakdowns, best sellers, low stock, and recent transactions. |
| Telegram sales bot | BOT-01–55 | Configure bot connection and messages, browse or search products, validate cart stock, complete checkout, review payment proof, and track orders through customer notifications and staff alerts. |
| Platform administration | ADM-01–07 | Authenticate administrators, view users and businesses, manage plans and subscriptions, and verify subscription payments. |

Default expense categories are Rent, Electricity, Internet, Staff Salary, Delivery Fee, Packaging, Marketing, and Other Expenses.

## Myanmar requirements

- Use Myanmar kyat (MMK), the Asia/Yangon business timezone, and English and Myanmar Unicode.
- Validate Myanmar phone numbers. Capture township or city, address, and delivery fee for delivery orders. Support pickup in Telegram.
- Record Cash for POS and Cash on Delivery (COD) for Telegram. Support KBZPay and WavePay through manual verification. Automated payment gateways and advanced billing automation are outside the MVP.

## Telegram customer journey

1. Open the business bot, browse categories or search by name, and check images, MMK prices, and availability.
2. Add products to the cart, adjust quantities, and review items, discounts, and totals.
3. Provide a name and Myanmar phone number, choose delivery or pickup, and supply delivery details when applicable.
4. Choose COD, KBZPay, or WavePay. Review the complete order summary and confirm. The platform creates a uniquely numbered order and alerts staff.
5. For KBZPay or WavePay, follow the business's transfer instructions and submit a payment screenshot. Staff manually verify the payment and update its status. The bot sends payment confirmation.
6. Track the order in Telegram and receive relevant status updates as staff process it.

For subscriptions, the business owner selects a plan, follows transfer instructions, and submits payment information. A platform administrator verifies payment and activates the subscription.

## Delivery priorities

- **P0:** Registration, sign-in, business creation, inventory and variants, shared orders, POS checkout, Telegram browsing through order creation, and manual payment verification.
- **P1:** Expenses and monthly summaries, basic analytics, Owner/Manager/Staff administration, and platform administration. Tenant isolation and server-side authorization apply from the first protected feature.
- **P2:** Advanced subscription and billing automation, advanced reporting, and business insights.

## 15-day schedule

| Day | Planned output |
| --- | --- |
| 1–2 | Project foundation, database design, and authentication with verification. |
| 3 | Business management and basic employee access. |
| 4–5 | Products, categories, variants, stock tracking, and movement history. |
| 6–7 | Shared orders, independent statuses, and stock transactions. |
| 8 | POS checkout and receipts. |
| 9 | Expense management. |
| 10 | Dashboard and basic analytics. |
| 11–13 | Telegram setup and browsing, cart and checkout, payment review, order creation, and notifications. |
| 14–15 | Integration testing, fixes, final verification, and deployment. |

Manual subscription activation and platform administration have no explicit day allocations in the supplied schedule. Track their delivery before committing to a release date for those features.

## Release criteria

- A user can register and create a business. Owners can manage products, variants, and stock.
- Authorized staff can create and process orders and update order and payment statuses independently.
- A shop can complete a POS transaction and record expenses.
- Telegram customers can browse and check out. Telegram orders appear in the staff dashboard, and customers receive relevant status notifications.
- Orders from every channel share the same inventory. Repeated requests and concurrent checkouts preserve stock consistency and business data isolation.
