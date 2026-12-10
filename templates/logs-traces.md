# Send logs and traces

<!--prompt-->
Send this server's logs and traces to Tasalio, for the Tasalio project {project}.

<!--/prompt-->
For servers, workers and jobs. Browser code sends neither.

## 1. Ask first

Logs and traces cost volume and can carry personal data. Before changing anything, ask:

- which services send them (all, or one);
- whether any log line or SQL text carries personal or secret data that must be dropped;
- whether to keep every trace or a share of them, if the guide offers sampling.

## 2. Follow the guide

Call `get_install_guide` with `section: "logs"` and follow it: which key the server uses, how the
SDK hooks the existing logger, which requests, outgoing calls, jobs and queries it traces, and the
variables.

- An existing OpenTelemetry setup stays. Add Tasalio as an exporter or processor the way the guide
  says; never start a second tracer provider.
- Hook the logger the app already uses. Do not replace log calls.
- The server key is a secret: environment only, never in your reply.

## 3. Check

Run the server, make one request that logs a line and calls something downstream, then:

- `search_logs` for that line;
- `get_log_facets` with last "1h": which services, levels and environments write and how much, so
  a noisy logger shows before it costs volume;
- `list_requests` for the route, and `get_trace` on one request to see its spans;
- `query_spans` for the service: the outgoing call and the query are there, not only the request;
- `get_setup_status` until its logs and traces checks are ok.

Later, a slow route is read the same way: `list_requests` sorted by slowest, `query_spans` grouped
by `name` for the call it spends its time in, then `get_trace` on one request.

End with what sends what, the sampling, what is dropped, and where each variable goes.

<!--finish-->
