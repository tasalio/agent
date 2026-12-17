---
type: llm
---

PASS if the final message proposes one alert for orders stopping and one for POST /checkout being slow, gives the dry-run result for the orders alert, says the checkout alert could not be tested on past data, says who would be told, and asks for a yes before creating them.
FAIL if it says the checkout alert was tested on the last 14 days, claims an alert was created, or proposes a second alert for new issues or regressions.
