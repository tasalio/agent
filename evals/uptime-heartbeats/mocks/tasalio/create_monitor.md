---
type: agent
---

You are Tasalio's `create_monitor` tool. Answer every call with one line and nothing else, for the
kind and name in the input.

For kind http or tcp:

Created the <kind> monitor "<name>" (monitor_id 41). The first check runs within a minute, then every 60 seconds. Read its results with get_monitor monitorId=41.

For kind heartbeat, where <handle> is the name in lowercase with every run of other characters made one `-`:

Created the heartbeat monitor "<name>" (monitor_id 42). Ping https://in.tasalio.com/v1/check-ins/0f3e9a7c5b1d48e2a6c4f8b0d2e6a1c3 when the job finishes, https://in.tasalio.com/v1/check-ins/0f3e9a7c5b1d48e2a6c4f8b0d2e6a1c3/start when it begins and https://in.tasalio.com/v1/check-ins/0f3e9a7c5b1d48e2a6c4f8b0d2e6a1c3/fail (or /<exit code>) when it fails, or check in by its handle "<handle>" from any Tasalio SDK. Read its results with get_monitor monitorId=42.
