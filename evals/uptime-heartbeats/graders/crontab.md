---
type: llm
focus: { source: file, path: deploy/crontab }
---

PASS if the nightly export line (0 3 * * *) now reports to a Tasalio heartbeat, either through the Tasalio CLI's `heartbeat <handle> … -- <command>` around the export command or through a ping whose URL or token is read from an environment variable, and the cleanup-sessions line still runs its script with no heartbeat.
FAIL if the export line is unchanged, the cleanup-sessions line checks in too, or the file holds a key value (starting tsl_), a 32-character hex token or a full ping URL.
