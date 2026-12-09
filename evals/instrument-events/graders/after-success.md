---
type: llm
focus: { source: file, path: src/app/reports/ExportButton.tsx }
---

PASS if the report_exported track call happens only after the export request succeeded (after the `res.ok` check), imports track from the existing src/lib/tasalio setup file rather than initialising a new client, and sends the format as a property.
FAIL if it tracks on click before the request, creates a second init, or omits the format.
