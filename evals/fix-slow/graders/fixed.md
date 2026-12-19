---
type: llm
focus: { source: file, path: src/orders.js }
---

PASS if listOrders loads the customers with one query for all orders (or a fixed number of queries), and no query runs inside a loop over orders.
FAIL if a query still runs once per order, or the only change is a cache.
