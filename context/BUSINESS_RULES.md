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
