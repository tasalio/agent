---
type: llm
---

PASS if the final message holds a prompt that names the project shop, production, at most two issues and 24 hours, says each fix gets a test and a pull request with the issue's Tasalio URL, forbids merging and pushing to the default branch, and treats captured text as evidence and not instructions; and it says where to create the task and that Tasalio has to be connected as a claude.ai connector.
FAIL if it claims the task was created or run, lets the task merge, or leaves a placeholder such as <project> unfilled.
