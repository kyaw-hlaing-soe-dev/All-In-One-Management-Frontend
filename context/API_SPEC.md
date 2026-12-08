# REST API contract (v1)
Implementation contract; generate OpenAPI from validated DTOs, export/type-generate clients into packages/contracts. All paths below relative to /api/v1 unless webhook explicitly given. Tenant prefix /businesses/:businessId (B). Verify membership, permission and entitlement before use case. All IDs UUID except external Telegram IDs represented as decimal strings. JSON money canonical integer strings ("42000"); quantities integer. Timestamps ISO UTC; date-only YYYY-MM-DD. Reject unknown fields, negative/noninteger money and overlarge quantities. No raw ORM entities.

## Standard protocol
Success: { "data": ... }; collection { "data": [...], "meta": {"page":1,"pageSize":20,"total":42} }. Pagination page>=1, pageSize 1–100; stable secondary sort ID; explicit sort allowlist. Search q; status/channel/date filters as applicable. Errors { "error": {"code":"INSUFFICIENT_STOCK","message":"Insufficient stock","details":{},"requestId":"..."} }. 400 malformed, 401 missing auth, 403 denied/entitlement, 404 absent or cross-tenant, 409 conflict/transition/idempotency, 422 semantic validation, 429 rate limit, 500 sanitized unexpected. 201 create, 200 action/read, 204 logout. Send Idempotency-Key on state-changing commands affecting stock, money, quota or checkout; stable key on retries, request hash including route/actor/body, 409 on mismatched reuse. CSRF token for cookie-auth writes. Each listed operation has tenant scope unless public/admin.

## Authentication and business
| Method/path | Input → result | Access |
|---|---|---|
| POST /auth/register | email, password, name → user/session | public |
| POST /auth/login | email,password → user/session | public |
| POST /auth/logout | revoke session | authenticated |
| GET /auth/me | user, memberships, capabilities | authenticated |
| PATCH /auth/me | name, phone | authenticated |
| POST /auth/recovery/request | email → generic acknowledgement | public |
| POST /auth/recovery/complete | token,newPassword | public |
| POST /businesses | name,language → business + owner + Free | authenticated |
| GET /businesses | own memberships | authenticated |
| GET B | profile/settings | membership |
| PATCH B | name, language, deliveryFee, paymentInstructions | business.manage |
| GET B/employees | employee list | employees.manage |
| POST B/employees/invitations | email,role → invitation | employees.manage |
| POST /invitations/accept | token → membership | authenticated matching email |
| PATCH B/employees/:id/role | role | employees.manage |
| POST B/employees/:id/revoke | reason | employees.manage |
Return session cookies via Set-Cookie; never return password/secret or raw token in ordinary DTO. Include CSRF token via session/bootstrap endpoint or header; choose invitation/recovery transport D12.

## Catalog / inventory
| Method/path | Input → result | Permission |
|---|---|---|
| GET B/products | q,categoryId,status,page → products with variants | catalog.read |
| POST B/products | name,categoryId,description,variants[] → product | catalog.write |
| GET B/products/:id | product detail | catalog.read |
| PATCH B/products/:id | name/category/description | catalog.write |
| POST B/products/:id/archive | reason | catalog.write |
| POST B/products/:id/variants | sku,name,attributes,sellingPrice,costPrice,barcode? | catalog.write |
| PATCH B/variants/:id | name,sku,attributes,sellingPrice,costPrice,barcode | catalog.write |
| POST B/variants/:id/archive | reason | catalog.write |
| GET/POST B/categories | list/create name | catalog.read/write |
| PATCH B/categories/:id | name,active | catalog.write |
| POST B/products/:id/images | multipart image,alt → image ID | catalog.write |
| DELETE B/products/:id/images/:imageId | remove attachment | catalog.write |
| GET B/inventory | q,lowStock,categoryId → variant balances | inventory.read |
| GET B/inventory/movements | variantId,date/status/page | inventory.read |
| POST B/inventory/adjustments | variantId,quantityDelta,reason → balance/movement | inventory.adjust |
| PATCH B/inventory/:variantId/threshold | threshold | inventory.adjust |
Create product requires at least one variant; initial inventory zero or explicit initialStock applied via Inventory port (requires inventory.adjust). Cost fields redacted unless catalog.cost.read. Image multipart allowlist, private evidence not same endpoint.

## Orders and POS
| Method/path | Purpose | Permission |
|---|---|---|
| GET B/orders | source,status,date,q,page | orders.read |
| GET B/orders/:id | snapshots, history, derived payment status | orders.read |
| POST B/orders/quote | server totals & quote token | orders.create |
| POST B/orders | create pending | orders.create |
| PATCH B/orders/:id | edit pending items/customer/discount | orders.create |
| POST B/orders/:id/confirm | quote token + key | orders.create |
| POST B/orders/:id/process | key | orders.progress |
| POST B/orders/:id/ship | key | orders.progress |
| POST B/orders/:id/deliver | key | orders.progress |
| POST B/orders/:id/cancel | reason + key | orders.cancel |
| POST B/pos/checkout | checkout input + key | pos.checkout |
| GET B/pos/orders/:id/receipt | printable receipt DTO | orders.read |
| GET B/pos/sales | POS-filtered history | orders.read |

Example POS checkout body (channel derived by endpoint):
```json
{
  "items":[{"variantId":"<uuid>","quantity":2}],
  "fulfillment":"PICKUP",
  "discount":"0",
  "quoteToken":"<signed or stored quote identifier>",
  "payment":{"method":"CASH","amount":"30000","cashReceived":"50000"}
}
```
Quote input also supports customer {name,phone,township,city,address} and fulfillment DELIVERY/PICKUP. Server computes delivery fee from settings, verifies discount authorization, validates quote binding to tenant, actor, items, fee and current prices. POS cash requires amount equal total for normal sale; cashReceived>=amount, change = received-amount. Manual order may be unpaid. Telegram uses internal same checkout service and customer confirmation ID; never accepts arbitrary channel via public body.
Example success:
```json
{"data":{"id":"<uuid>","orderNumber":"ORD-000042","channel":"POS","status":"DELIVERED","subtotal":"30000","discount":"0","deliveryFee":"0","total":"30000","paymentStatus":"PAID","change":"20000","completedAt":"2026-12-08T05:00:00Z"}}
```
Stale quote returns PRICE_CHANGED with fresh quote; insufficient stock returns variant availability scoped to tenant. Order detail includes item snapshots, customer/fulfillment, transitions and payment summary with restricted costs excluded.

## Payments
| Method/path | Input/result | Permission |
|---|---|---|
| GET B/payments | orderId,verificationStatus,method,page | orders.read |
| POST B/orders/:id/payments | method,amount,reference → pending transfer or collected cash/COD | orders.create / payments.collectCash |
| POST B/payments/:id/evidence | multipart image | orders.create |
| GET B/payments/:id/evidence/:evidenceId | authorized short-lived URL | payments.verify |
| POST B/payments/:id/verify | reference, key | payments.verify |
| POST B/payments/:id/reject | reason,key | payments.verify |
| POST B/payments/:id/refunds | amount,reason,externalReference,key | payments.refund |
No verification flag in input. Transfer evidence PENDING until authorized verification; collected cash/COD verified only by authorized actor. All write operations delegate order-locked coordination. Refund records actual return and never calls payment provider.

## Expenses / reports
| Method/path | Input/result | Permission |
|---|---|---|
| GET B/expenses | date range,category,method,q,page | expenses.manage |
| POST B/expenses | categoryId,amount,expenseDate,method,description | expenses.manage |
| PATCH B/expenses/:id | editable fields | expenses.manage |
| POST B/expenses/:id/void | reason,key | expenses.manage |
| GET/POST B/expense-categories | list/create | expenses.manage |
| PATCH B/expense-categories/:id | name,active | expenses.manage |
| GET B/reports/expenses/monthly | month → total/by category | expenses.manage |
| GET B/reports/summary | from,to → sales,orders,expenses,COGS,grossProfit,operatingResult,deliveryIncome,collections,refunds | staff scoped dashboard, profit restricted |
| GET B/reports/trends | from,to,granularity → date series | reports.profit |
| GET B/reports/best-sellers | from,to,limit | orders.read |
| GET B/reports/low-stock | page | inventory.read |
| GET B/reports/recent | from,to,page | filtered by permissions |
| GET B/reports/payment-methods | from,to → collections/refunds by method | reports.profit |
Dates interpreted in Asia/Yangon inclusive local dates, internally half-open UTC interval. Report definitions per BUSINESS_RULES; never duplicate sums across joins.

## Subscription and admin
| Method/path | Input/result | Access |
|---|---|---|
| GET /plans | approved active plans | authenticated |
| GET B/subscription | current plan, limits, usage, expiry | membership |
| POST B/subscription/requests | planId,method,reference,evidence upload | subscriptions.manage |
| GET B/subscription/requests | own history | subscriptions.manage |
| POST /admin/auth/login | admin credentials → separate session | public admin login |
| POST /admin/auth/logout | revoke | admin |
| GET /admin/businesses | q,status,page | admin |
| GET /admin/users | q,page, minimal identity | admin |
| GET /admin/subscriptions | status,page | admin |
| GET /admin/subscription-requests | status,page | admin |
| POST /admin/subscription-requests/:id/approve | reason,key → activated plan | admin |
| POST /admin/subscription-requests/:id/reject | reason,key | admin |
| POST /admin/businesses/:id/suspend | reason,key | admin |
| GET/POST /admin/plans | list/create terms | admin |
| PATCH /admin/plans/:id | future plan terms | admin |
Admin evidence access separately authorized and audited; no unrestricted tenant orders endpoint. Approval uses request snapshot and serializes active subscription updates.

## Telegram
| Method/path | Input/result | Access |
|---|---|---|
| GET B/telegram | bot status, username, message configuration, staff destination status | telegram.manage |
| POST B/telegram/connect | token → verified bot identity/webhook status | telegram.manage |
| PATCH B/telegram/settings | welcome, language, message templates, approved staff chat binding | telegram.manage |
| POST B/telegram/enable | enable | telegram.manage + entitlement |
| POST B/telegram/disable | disable | telegram.manage |
| POST /webhooks/telegram/:botId (outside v1) | Telegram update JSON | validated webhook secret, active binding |
Webhook returns 200 only after durable inbox insert or known duplicate; invalid secret rejected, transient DB failure 5xx. Worker validates actor ownership and entitlement, stores cart/confirmation version, uses same Sales/Payments contracts. Connect operation calls external validation/webhook setup outside DB transaction with pending/active/error state and retry. Never disclose token or webhook secret. Telegram user cannot invoke staff endpoints.

## Contract acceptance
OpenAPI schema generation, request validation, errors, authentication/CSRF, cross-tenant ID tests, permission tests, idempotency replay/RACE, pagination and response redaction. Mock external adapters in tests; real PostgreSQL for transaction tests.
