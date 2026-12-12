# Ordexa user-visible rules

The backend owns authorization, pricing, totals, stock, transitions and audit history. Render actions from the returned status and capabilities. The server rechecks every request.

| Action | Expected result |
| --- | --- |
| Create | NEW with snapshotted prices and server totals. Stock stays available. |
| Confirm NEW | CONFIRMED with one deduction. A shortage leaves order and all balances unchanged. |
| Pack CONFIRMED | PACKED with no further deduction. |
| Deliver PACKED | DELIVERED and terminal. |
| Cancel NEW | CANCELLED with no stock movement. |
| Cancel CONFIRMED or PACKED | CANCELLED with one restoration. Repeated requests have one effect. |
| Adjust inventory | Authorized change with a reason and visible movement history. |

Disable duplicate submission while pending. Retain the action key for retries. Refresh the scoped order and inventory after success or conflict. Never infer a committed transition from a network timeout. Display exact MMK, Myanmar Unicode and Asia/Yangon dates.

Keep the demo clearly labeled and isolated. Display missing live metrics as unavailable. Sales Assistant offers human help and creates NEW orders only. Analyst screens show dates, supporting sources, observed engagement, uncertainty and limitations. Planner screens label drafts, assumptions, whole-MMK suggestions and owner review. Keep payment processing, publishing and spending outside the MVP.

## Customer preorders

The proposed MVP covers a variant that is out of stock. The shop can enable preorders per variant. An expected restock date is an estimate. A waiting request neither reserves stock nor counts as a sale.

1. On the verified Telegram product screen show the variant, current MMK unit price, availability and expected date when known. Offer **Preorder** only for eligible items. Let customers choose a positive quantity, review their contact details and submit explicitly. Keep regular checkout separate.
2. Return a reference and **Waiting for stock** status. Let customers view or cancel their own waiting requests. Show a retry action with the same submission key after a timeout. Never display a receipt before server acknowledgement.
3. In the owner workspace place a **Preorders** filter in Orders. Show customer, variant, quantity, accepted price, requested time, estimated arrival and current availability. Provide accessible loading, empty, failure and conflict states. Link the scoped customer record. Sort oldest first with a stable tie-breaker.
4. After restock, allow an owner to convert a fully available request into one NEW order. If the quote has changed, ask the customer to accept the new price before conversion. If stock runs short, keep the request waiting. Refresh availability and show the server result.
5. On conversion link to normal order tracking. The owner confirms separately. Only confirmation deducts stock. A cancelled request remains visible in history. A failed Telegram notification can be retried independently.

Suggested localized labels include “Preorder” / “ကြိုတင်မှာယူရန်”, “Waiting for stock” / “ကုန်ပစ္စည်းရောက်ရန် စောင့်နေသည်” and “Cancel preorder” / “ကြိုတင်မှာယူမှု ပယ်ဖျက်ရန်”. Display timestamps in Asia/Yangon. Keep private contact details out of notifications and analytics.
