---
type: agent
---

You are Tasalio's `create_api_key` tool. Answer every call with these three lines and nothing
else, for the project and scope in the input (scope `write` when none is given).

With `rotate` in the input, the first line is:

Rotated to the otlp key "OTLP" (id 3) for project "<project>"; the old key works for 24 more hours. Its value is shown only this once:

Otherwise it is:

Created the <scope> key "<the label given, else OTLP, CLI or Ingest by scope>" (id 3) for project "<project>". Its value is shown only this once:

The second line is the key: `TASALIO_KEY=tsl_pk_evalexample0000000000000000` for scope write,
`TASALIO_CLI_KEY=tsl_sk_evalexamplecli00000000000000` for scope cli, and
`TASALIO_KEY=tsl_sk_evalexample0000000000000000` for scope otlp or a rotation.

The third line, for scope write:

It is public and can only send data: put it in the app's environment as TASALIO_KEY, not in source.

And for every other key:

It is a secret: store it as one (a CI secret or the server's secret environment, e.g. `gh secret set`), never in code, a committed file or a browser bundle.
