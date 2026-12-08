# Business rules and acceptance criteria
Source requirements BR-01–10 are retained; detailed policies below are proposed defaults subject to ARCHITECTURE.md D01–D12.

## BR-01 Shared commerce and BR-03/09 inventory consistency
- Catalog owns prices; Inventory owns quantity; Sales owns fulfillment. Every product has >=1 active variant when sellable (default variant for non-option product); SKU unique per tenant. Archive rather than delete historical records.
- Initial stock and adjustments create signed append-only movement with actor/reason. Stock never negative; quantity positive whole units. Low stock is quantity <= configured threshold; notify on crossing into low state, not every read.
- Cart is not reservation. Pending order has no stock effect. Confirm atomically deducts stock once. POS checkout confirms and delivers in one transaction. Telegram customer confirmation creates confirmed order if quote and stock valid. On stale price or fee, return new quote and require explicit reconfirmation.
- Order snapshots become immutable upon confirmation. Pending edits reprice before confirmation. Order numbers unique per tenant, never reused; gaps acceptable. Duplicate variant lines consolidated before deduction. Discount <= item subtotal; delivery fee >=0; pickup fee zero.
- Transaction failure leaves no order/stock/payment/outbox partial commit. Lock stock in deterministic variant order; conditional decrement only when sufficient. Retry deadlock/serialization with same command key, bounded backoff.
- Acceptance: two channels compete for final unit; exactly one succeeds, one insufficient stock. Crash before commit rolls back. Replay returns same order and one movement per variant. Cross-tenant variant rejected.

## BR-06 Lifecycle
| From | Allowed next | Stock effect |
|---|---|---|
| PENDING | CONFIRMED, CANCELLED | confirm deducts; cancel none |
| CONFIRMED | PROCESSING, CANCELLED, DELIVERED (POS/pickup) | cancel restores |
| PROCESSING | SHIPPED, DELIVERED (pickup), CANCELLED | cancel restores |
| SHIPPED | DELIVERED | none |
| DELIVERED / CANCELLED | none | none |
Every transition records actor, prior/next status, reason if required, timestamp. Shipment requires delivery fulfillment. Confirm/cancel are explicit commands; concurrent transition serialized on order row. No generic status patch. Cancellation after shipment unsupported; return workflow deferred. Confirmed unpaid Telegram orders hold stock; owner may cancel after follow-up. Automatic timeout requires D05 decision.
Acceptance: duplicate confirmation/cancellation has no second effect; invalid transition returns 409; delivered unpaid COD valid; cannot cancel shipped or delivered through ordinary command.

## BR-02 Payments
Cash/COD verified only when collected by authorized cashier/staff. KBZPay/WavePay manual evidence submission creates PENDING payment; no gateway or automatic proof acceptance. Owner/manager verifies actual receipt; record reference, actor, timestamp. Rejection retains record and reason; new submission creates new payment. Verify under order lock; verified amount cannot exceed total unless separately approved overpayment policy (not in MVP). Pending submissions do not count toward collections. Refund records positive amount against verified payment; cumulative refund <= verified payment. Refund records actual money returned, never triggers external transfer or stock change. Cancellation preserves payments and exposes refund due; no new payment on cancelled order except recording authorized refund.
Payment status derived independently: net collections = verified amounts minus refunds; no verified payments => UNPAID; net between zero and total => PARTIALLY_PAID; net equals total => PAID; net zero after full refund => REFUNDED. Partial refund with net >0 is PARTIALLY_PAID plus refundedAmount (source has four statuses). Zero-total confirmed order PAID by definition. Cancelled paid order can be PAID until refund recorded.
Acceptance: screenshot alone not paid; repeated verify/refund idempotent; unauthorized verifier rejected; overcollection/overrefund rejected; refund does not change stock.

## BR-04 Telegram
Private chats only in MVP. Resolve bot tenant from webhook secret and bot ID; numeric Telegram user ID identifies customer per bot/tenant, never username. Cart is persisted and versioned; validate callback ownership and stale confirmation; customers can view only own orders via bot. Browse active variants/category/search/photos, show live availability, out-of-stock label, bilingual messages. Collect name/phone, pickup or delivery, township/city/address for delivery, fee, payment selection, final summary and confirmation. KBZPay/WavePay instructions tenant-owned; screenshot upload attaches to customer's order only. Staff notifications go to approved chat binding. Disable bot blocks new purchases; existing orders remain in dashboard.
Acceptance: duplicate webhook and repeated confirmation create one order; cart from tenant A never appears in B; stale confirmation returns refreshed cart; wrong customer cannot track order or upload evidence.

## BR-05 Myanmar localization
MMK whole integer amounts; parse/format consistently; no floating point arithmetic. Store timestamps UTC, compute local date range [start,end) Asia/Yangon; expense dates local date. Normalize phone digits/spacing and +95/09, retain display format; configurable validation, no exclusion based on unconfirmed carrier prefixes. Delivery township/city text configurable; pickup no delivery address required. UTF-8 and Myanmar Unicode; en/my translations including bot prompts and validation messages. Acceptance: Myanmar text round-trips, search works, midnight local report correct.

## BR-07/08 Tenancy and permissions
Each tenant request validated membership + current role + business status; background jobs and bot actor scoped. Never trust submitted businessId or roles; use composite tenant references. Cross-tenant object lookup returns 404; unauthorized same-tenant action returns 403. Admin separate realm, audit all actions.
| Permission | Owner | Manager | Staff |
|---|---|---|---|
| catalog.read, inventory.read, orders.read, orders.create, pos.checkout | yes | yes | yes |
| orders.progress, payments.collectCash | yes | yes | yes |
| catalog.write, inventory.adjust, orders.cancel, payments.verify, payments.refund | yes | yes | no |
| expenses.manage, reports.profit, catalog.cost.read | yes | yes | no |
| employees.manage, business.manage, telegram.manage, subscriptions.manage | yes | no | no |
Last active owner cannot be removed/demoted. Employee invite single-use expiry; role changes revoke/refresh permissions immediately. UI sidebar follows server capabilities. Staff dashboard excludes restricted cost/profit. Acceptance: denied direct API even if UI bypassed; stale membership fails; tenant switch removes old cache.

## Subscription
Free/Pro configurable; baseline manual approval in scope, recurring payments deferred. Plan entitlement and employee/product counters checked under tenant lock at creation/activation. Count active products (not variants) and active memberships + pending invites, including owner, pending D02/D11. Plan expiry fallback Free; preserve data and fulfillment, block new restricted creation. No deletion on downgrade. Subscription payment requests separate from sales receipts; admin verifies and approves atomically, with recorded plan terms and audit. Acceptance: concurrent creation at limit permits only one; reject duplicate approval; payment proof alone cannot activate.

## Expenses and reporting
Default categories Rent, Electricity, Internet, Staff Salary, Delivery Fee, Packaging, Marketing, Other Expenses. Expense amount positive, date required, payment method and description; edit audited; void with reason, retain record. Inventory acquisition is not operating expense for profit computation.
Proposed pilot reporting: fulfilled orders by completed_at; net product sales = subtotal - discounts - recognized product returns (returns unsupported in pilot); delivery fee separate delivery income; COGS = quantity * unit cost snapshot; gross profit = net product sales - COGS; operating result = gross profit - nonvoid operating expenses (including actual delivery expense). Show delivery income separately; include it in net sales only if owner approves accounting policy D04. Refunds on fulfilled orders require classification: show cash refunds separately and don't silently reduce COGS; pilot reports label adjustment caveat. Cash collections by verified_at, refunds by refunded_at; no summing order totals as cash. Reports by local dates, recent transactions, sales/expense chart, top quantity sold, low stock, payment method totals. No full accounting claims.
Acceptance: cancelled order excluded, delivered unpaid counted as sales not cash, product cost edit does not alter past COGS, void expense excluded, filters tenant-scoped, no double-counting via joins.

## BR-10 Notifications
Events OrderConfirmed, OrderStatusChanged (processing/shipped/delivered/cancelled), PaymentVerified/Rejected, StockLow, SubscriptionActivated. Outbox atomic with business write; send after commit, retry bounded with backoff, log failures. Workers authorized by immutable event tenant, re-check bot active and destination binding. Notification failure does not corrupt sale. Acceptance: Telegram down still commits sale, event persists and retry can deliver; replay deduplicates local log.
