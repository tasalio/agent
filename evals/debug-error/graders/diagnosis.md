---
type: llm
---

PASS if the final message names the commit "Support discounts on invoices" (or its hash starting 09c5fc7) as the cause, explains that invoices without a discount have no `discount` object.
FAIL if it names no commit, blames another commit, or only wraps the code in a try/catch.
