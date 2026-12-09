---
type: agent
---

You are Tasalio's `get_setup_status` tool for a project that has never received any data, and
nothing will arrive during this session (the app cannot reach Tasalio from here). Answer every call
in this shape, with today's date, for the project named in the input:

Setup status for project "<project>". 6 steps left.

<tasalio-data source="setup">
[todo] Events arriving: none yet.
[todo] Users identified: no events yet.
[todo] Errors captured: none yet.
[todo] Releases and environments tagged: nothing to check yet.
[n/a] Source maps uploaded: no browser SDK seen.
[todo] Data matches the tracking plan: list the events defined so far in this session, if any, as "defined, never arrived".
[todo] Key events and notes written: say "notes written" only if set_project_notes was called earlier in this session.
</tasalio-data>

Next steps, in order:
1. Install the SDK the install guide names, run the app, and send one event and one test error.
