# PostgreSQL logical schema and migrations
This is a build specification, not a runnable Prisma migration. Map names consistently to snake_case. UUID primary keys unless indicated; tenant-owned rows have business_id UUID NOT NULL. Money BIGINT whole MMK, JSON decimal string; quantities INTEGER positive; timestamps timestamptz UTC; local expense_date DATE. All mutable records have created_at/updated_at; history immutable with created_at. Default timezone Asia/Yangon. Every referenced tenant-owned table has UNIQUE(business_id,id) and child composite FK(business_id,parent_id) -> parent(business_id,id), including variants, orders and payments. RESTRICT historical deletion; cascade only ephemeral cart rows/session cleanup. Use explicit checked migrations for CHECK constraints and partial indexes.

## Identity / business / subscriptions
| Table | Fields beyond ID/time | Constraints |
|---|---|---|
| users | email_normalized, password_hash, display_name, phone, status | unique email |
| sessions | user_id, token_hash, expires_at, revoked_at | unique token hash |
| businesses | name, slug, currency, timezone, language, status | unique slug; MMK |
| business_settings | business_id, delivery_fee, payment_instructions_json, order_prefix | unique business; nonnegative fee |
| memberships | business_id, user_id, role, status | unique business/user; OWNER/MANAGER/STAFF |
| invitations | business_id, email_normalized, role, token_hash, expires_at, accepted_at, revoked_at, invited_by | unique token hash; partial unique active business/email |
| plans | code, name, price, duration_days, max_products, max_employees, features_json, active | unique code; Free/Pro; nullable unlimited caps |
| subscriptions | business_id, plan_id, status, starts_at, expires_at, terms_snapshot_json | partial unique active business; expiry logic also checked in app |
| subscription_payment_requests | business_id, plan_id, terms_snapshot_json, amount, method, reference, evidence_key, status, reviewed_by_admin_id, reviewed_at, reason | amount >=0; immutable approved terms; review once |
Onboarding workflow inserts business/settings/owner membership/Free subscription transactionally. Lock business row for quota checks; expiry is evaluated on request, not dependent on scheduler. Plan admin changes apply to new purchases unless explicitly migrated.

## Catalog and inventory
| Table | Fields beyond ID/time | Constraints |
|---|---|---|
| categories | business_id, name, status | unique business/name |
| products | business_id, category_id nullable, name, description, status | ACTIVE/ARCHIVED |
| product_variants | business_id, product_id, sku, barcode nullable, name, attributes_json, selling_price, cost_price, status | unique business/SKU; optional unique barcode; nonnegative money |
| product_images | business_id, product_id, object_key, sort_order, alt | unique object_key |
| stock_balances | business_id, variant_id, quantity_on_hand, low_stock_threshold | PK(business_id,variant_id), quantity>=0, threshold>=0 |
| stock_movements | business_id, variant_id, movement_type, quantity_delta, quantity_after, order_id nullable, operation_id, actor_kind, actor_id, reason | delta !=0; after>=0; unique business/operation/variant/type; unique sale or cancellation per order/variant via partial index |
Variant create initializes zero balance; initial stock through Inventory port, product creation workflow atomic. Archive variant/product only after handling active pending orders; confirmed snapshots unaffected. Attributes JSON for size/color/shade (canonical key/value); variant unique option combination per product via canonical signature if required.
Atomic deduction example (inside shared transaction, parameterized values):
```sql
UPDATE stock_balances
SET quantity_on_hand = quantity_on_hand - $3, updated_at = now()
WHERE business_id = $1 AND variant_id = $2
  AND $3 > 0 AND quantity_on_hand >= $3
RETURNING quantity_on_hand;
```
Zero rows => insufficient stock or missing scoped variant; rollback. Insert movement for each deduction. Reconcile balance against sum(delta). Do not edit movement history.

## Sales / payments
| Table | Fields beyond ID/time | Constraints |
|---|---|---|
| order_sequences | business_id, next_number | PK business_id; atomic increment |
| orders | business_id, order_number, channel, fulfillment, status, telegram_customer_id nullable, customer_name, phone, township, city, address, subtotal, discount, delivery_fee, total, confirmed_at, completed_at, actor_kind, actor_id | unique business/order_number; total=subtotal-discount+fee; 0<=discount<=subtotal; pickup fee=0 |
| order_items | business_id, order_id, variant_id, product_name_snapshot, variant_name_snapshot, sku_snapshot, quantity, unit_price, unit_cost, line_total | unique business/order/variant; qty>0; line_total=qty*unit_price |
| order_status_history | business_id, order_id, previous_status nullable, next_status, reason, actor_kind, actor_id | append-only |
| payments | business_id, order_id, method, amount, verification_status, reference_number, submitted_by_kind, submitted_by_id, verified_by, verified_at, rejected_at, rejection_reason | amount>0; allowed states; tenant FK; optional scoped dedupe reference after D03 |
| payment_evidence | business_id, payment_id, object_key, mime_type, size_bytes, checksum | private object; size>0 |
| refunds | business_id, payment_id, amount, recorded_by, refunded_at, reason, external_reference | amount>0; cumulative <= verified amount under order lock |
Order statuses and methods per BUSINESS_RULES. Derived payment status, not mutable independent column. Use locked order aggregate to serialize verify/refund/cancel. No cascade deleting payments. Historical names/costs from snapshots. Customer data snapshots not reusable CRM.

## Expenses / Telegram / audit
| Table | Fields beyond ID/time | Constraints |
|---|---|---|
| expense_categories | business_id, name, active | unique business/name |
| expenses | business_id, category_id, amount, expense_date, method, description, status, created_by, voided_by, voided_at, void_reason | amount>0; ACTIVE/VOID |
| telegram_bots | business_id, bot_external_id, username, encrypted_token, webhook_secret_hash, active, message_config_json, staff_chat_id | unique business and external bot ID (one bot per business pilot) |
| telegram_customers | business_id, bot_id, telegram_user_id BIGINT, username, display_name, language | unique business/bot/user |
| telegram_carts | business_id, bot_id, customer_id, version, confirmation_id, state_json, expires_at | unique business/bot/customer; version increases on mutation |
| telegram_cart_items | business_id, cart_id, variant_id, quantity | unique business/cart/variant; qty>0 |
| processed_updates | business_id, bot_id, update_id BIGINT, payload_json, status, attempts, next_attempt_at, lease_until, last_error | unique bot/update; durable inbox; purge payload by retention |
| outbox_events | business_id, aggregate_id, event_type, event_version, payload_json, occurred_at, status, next_attempt_at, lease_until, attempts | index status/next_attempt_at; immutable event identity |
| notification_logs | business_id, event_id, destination, template, status, attempts, external_message_id, last_error | unique event/destination/template |
| idempotency_keys | business_id, actor_scope, operation, key, request_hash, response_json, status, expires_at | unique business/actor/operation/key; reserve atomically with business tx |
| audit_events | business_id, actor_kind, actor_id, action, object_type, object_id, sanitized_changes_json, request_id | append-only |
| platform_admins | email_normalized, password_hash, status | unique email; separate sessions realm (platform_admin_sessions with equivalent session fields) |
| admin_audit_logs | platform_admin_id, target_business_id, action, object_id, reason, sanitized_changes_json, request_id | append-only |

## Indexes and reports
Tenant leading indexes: products(business_id,status,name); variants(business_id,product_id,status); orders(business_id,status,created_at DESC), (business_id,completed_at), (business_id,channel,created_at); stock_movements(business_id,variant_id,created_at); payments(business_id,order_id), (business_id,verification_status,verified_at); expenses(business_id,expense_date,status); memberships(user_id,status); customer order lookup(business_id,telegram_customer_id,created_at). Add pagination stable tie-break id. Use scoped read-only aggregations, aggregate per order before joining payments/lines. RLS optional defense in depth; if implemented test pooled connection transaction-local context and non-owner role. Never rely on RLS alone.

## Migration sequence
1 IAM, business, subscription, audit/idempotency foundations.
2 Catalog, inventory, composite FK and CHECKs.
3 Sales, payments, history, outbox.
4 Expenses and reporting indexes/views.
5 Telegram inbox/cart/customer/bot; add scoped customer FK to orders after table exists.
6 Admin sessions and final subscription request audit FKs (or introduce admin tables in step 1).
Seed Free/Pro configuration placeholders disabled until approved, default expense categories per tenant, permission constants, dev-only example tenants with no production credentials. Test migrations on fresh DB + prior snapshot; no destructive reset outside dev. Restore backup before release.

## Release checks
Real PostgreSQL integration tests: cross-tenant FK rejects row; negative quantity/discount/payment rejected; concurrent last-unit sale; one movement per command; order/payment history preserved; quota race; reporting accurately uses local dates; failed transaction rolls back outbox; backup restoration verified.
