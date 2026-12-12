# Data ownership at the browser boundary

The backend repository owns database design, migrations and seed data in prisma and context/DATABASE_DESIGN.md. Its initial audit found a PostgreSQL datasource with no models. Live database contents await inspection. The earlier SaaS schema proposal is historical and must never be applied as an Ordexa migration.

| Server owner | Browser representation |
| --- | --- |
| Users, Auth and Business Profile | Verified session, capabilities and active business ID |
| Products and Inventory | Approved variant price strings, available quantities and movement history |
| Customers and Orders | Scoped customer references, server totals, price snapshots, status and history |
| Analytics | Aggregated results and reporting window |
| Sales Assistant | Authorized conversations and handover state |
| Marketing Analyst and Planner | Dated evidence, limitations, reviewed plans and calendar entries |

Use [generated contracts](API_INTEGRATION.md). Store private responses in scoped Query cache. Minimize persisted preferences. Keep customer data, secrets and server records out of browser persistence. Existing MMK formatting rejects unsafe integers. Verify the supported amount range or adopt exact integer formatting before handling larger values.
