# Send logs and traces

<!--prompt-->
Send this server's logs and traces to Tasalio, for the Tasalio project {project}.

<!--/prompt-->
For servers, workers and jobs. Browser code sends neither.

## 1. Ask first

Logs and traces cost volume and can carry personal data. Before changing anything, ask:

- which services send them (all, or one);
- the lowest level to send (`info` unless they say otherwise);
- whether any log line or SQL text carries personal or secret data that must be dropped;
- whether to keep every trace or a share of them, if the guide offers sampling.

## 2. Follow the guide

Call `get_install_guide` with `section: "logs"` and follow it: which key the server uses, how the
SDK hooks the existing logger, which requests, outgoing calls, jobs and queries it traces, and the
variables.

- An existing OpenTelemetry setup stays. Add Tasalio as an exporter or processor the way the guide
  says; never start a second tracer provider.
- Hook the logger the app already uses. Do not replace log calls.
- The secret key is a secret: environment only, never in your reply.
- The level goes in `logLevel`. What must never leave goes in the guide's redaction options
  (`redactedKeys`, `redactValues`), on top of what the SDK filters already.
- A question the guide leaves open goes to `search_docs`, never to a guess.

## 3. Check

Run the server, make one request that logs a line and calls something downstream, then:

- `get_log_facets` to see the service, its levels and its environment arrive, then `search_logs`
  for that line;
- `list_requests` for the route, `list_request_examples` for one request of it, and `get_trace` on
  that request to see its spans;
- `query_spans` grouped by name, to see the database statements and outgoing calls are traced;
- `get_setup_status` until its logs and traces checks are ok.

End with what sends what, the sampling, what is dropped, and where each variable goes.

<!--finish-->
