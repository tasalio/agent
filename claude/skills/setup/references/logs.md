## Logs and traces

Log lines and traces from the app's servers. Servers only: a browser or mobile app keeps to events,
errors and replay. The key is the project's secret key (`tsl_sk_…`): `get_project_keys` says whether
one exists and `create_api_key` (scope `otlp`) shows its value once. It is a secret: the server's
environment, never a bundle or a committed file. With the public key nothing here is sent.
**Ask the person before turning it on**, and say what it sends: every log line from `info` up, and
one trace for each request, with its outgoing calls and its queries.

### With a Tasalio server SDK

The SDK from step 4 sends both once `TASALIO_KEY` is the secret key, with nothing more to
install. Where the table names the app's own logger, replace no log calls. `logs: false` or
`traces: false` turns one off, `TASALIO_TRACES_SAMPLE_RATE` (0 to 1) keeps a share of the traces,
and `TASALIO_SERVICE` names the service.

| SDK | Logs | Traces |
|---|---|---|
| `@tasalio/node` and the JavaScript framework packages | `logger.info(message, attributes)` and its other levels; `captureConsole: true` also sends `console.*` | each request, and outgoing `fetch`, `http` and `https` calls; `startSpan(name, fn)` |
| Laravel | `Log::` lines, through the `tasalio` channel that `tasalio:install` adds to `LOG_STACK` | requests, queued jobs, commands, scheduled tasks, queries and `Http::` calls |
| Symfony | Monolog, through a handler the bundle adds | requests, commands, Messenger messages, `HttpClient` calls and DBAL 4 queries |
| Plain PHP | `$tasalio->logger()->info(…)` | `startRequest([…])` and `endRequest($status)` around each request |
| Python | `logging` records from INFO up; `tasalio.logger.info(…)`; loguru: `logger.add(tasalio.loguru.sink)` | requests through the framework's middleware, Django ORM queries, and outgoing `urllib`, `http.client`, `requests` and `httpx` calls; `tasalio.start_span(name, fn)` |
| Ruby | `Rails.logger` from info up; `Tasalio.logger.info(…)` | requests, jobs, `Net::HTTP` calls, and in Rails queries, view renders and cache calls; `Tasalio.start_span(name) { … }` |
| Go | `tasalio.SlogHandler(handler)`, `tasaliozap.Core()` or `tasaliozerolog.Writer()`; the `…Context` slog methods tie a line to its request | `tasalio.Middleware` or the framework's adapter, `tasalio.RoundTripper(nil)` on the HTTP client, `tasalio.StartSpan(ctx, name, fn)` |
| Rust | `tasalio::tracing::layer(&client)` (feature `tracing`): events from `INFO` up | that layer's spans, the tower or actix layer for each request, and the `reqwest-middleware` feature for outgoing calls |

### An app that already runs OpenTelemetry

Its tracer provider stays; never start a second one. Add Tasalio to it, so its spans arrive with
the visitor on them and nothing is traced twice:

- **Node:** `init({ traces: false })`, `identityProcessor` in the `NodeSDK`'s `spanProcessors`,
  and its OTLP HTTP exporters built from `exporterConfig().traces` and `.logs`, both from
  `@tasalio/node/otel`. An app with no OpenTelemetry yet that wants its instrumentations calls
  `await register()` from the same import instead, with that package's OpenTelemetry peer
  dependencies installed. Next.js with `@vercel/otel`:
  `export { register, onRequestError } from '@tasalio/nextjs/otel'` in `instrumentation.ts`.
- **PHP:** `Tasalio\OpenTelemetry\IdentitySpanProcessor` and `IdentityLogRecordProcessor` on the
  app's providers put the visitor on what they export; point their exporter here with the four
  lines below.
- **Python:** the `otel` extra (`tasalio[otel]`), then `tasalio.otel.setup()` after `tasalio.init()`.
- **Ruby:** nothing, when `OpenTelemetry::SDK.configure` runs in an initializer that loads before
  Tasalio's.
- **Go:** `tasaliootel.Register(tracerProvider)` from `github.com/tasalio/go/otel`, with
  `tasalio.Middleware` outside `otelhttp`.

### A language with no Tasalio SDK

The language's OpenTelemetry SDK, with these four lines. Compression is gzip or none.

```
OTEL_EXPORTER_OTLP_ENDPOINT=https://in.tasalio.com
OTEL_EXPORTER_OTLP_HEADERS=Authorization=Bearer%20<the secret key>
OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf
OTEL_METRICS_EXPORTER=none
```

Metrics are not stored, so the last line stops the SDK sending them. Set the protocol even where
it looks like the default: several SDKs default to gRPC, which is not served. Name the service
with `OTEL_SERVICE_NAME`, and the release and environment with
`OTEL_RESOURCE_ATTRIBUTES=service.version=<git sha>,deployment.environment.name=production`.

### Sentry SDKs

An app whose Sentry DSN already points here can send traces and logs with no new package. A person
turns on "Take traces and logs from Sentry SDKs" in the project's settings, then the app sets a
traces sample rate and turns on logs (`enable_logs`). Server SDKs only, and those rows are marked as
written with a public key.

### Reading them

`search_logs` (patterns first, lines when asked), `list_requests` (routes with rate, errors and
duration, compared with the release before), `get_trace` (one request, through every service), and
`run_sql` over `logs` and `spans`. `get_issue` shows the trace an error happened in. After setting
up, call `get_setup_status`: an OpenTelemetry SDK says a refusal only in the app's own log.
