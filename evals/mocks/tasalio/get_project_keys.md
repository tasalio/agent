---
expect:
  project: string
---

Keys for project "{{input.project}}" (id 7).

## Public key (browsers and mobile apps)
TASALIO_KEY=tsl_pk_evalexample0000000000000000
Key id 1. It ships in browser bundles and can only send events to this project. Put it in the app's environment as TASALIO_KEY, never in source, and never treat it as a secret.
Ingest host: https://in.tasalio.com (the SDK default: leave `host` and TASALIO_HOST out)
Sentry-compatible DSN, for an app that already runs a Sentry SDK (errors only): https://tsl_pk_evalexample0000000000000000@in.tasalio.com/7
Bugsnag-compatible endpoints, for an app that already runs a Bugsnag SDK (errors only; apiKey is the public key): endpoints: { notify: "https://in.tasalio.com/bugsnag/notify", sessions: "https://in.tasalio.com/bugsnag/sessions" }

## Secret key (servers only)
One is active ("Secret", id 2, created 2026-12-01, never used). Its value is kept only as a hash, so it is never shown here. For a server SDK, get a value from create_api_key: `rotate` with this id when the key was never used or you can update every server that holds it (the old value stops after 24 hours), otherwise scope otlp for a second key beside it.
A Tasalio server SDK takes it as TASALIO_KEY in the server's environment and sends errors, events, logs and traces with it. It can only send data. Write the value create_api_key returns straight into the gitignored env file or the host's secret store, and never repeat it in a reply, a browser bundle or a committed file.
For an OpenTelemetry SDK: OTEL_EXPORTER_OTLP_ENDPOINT=https://in.tasalio.com, OTEL_EXPORTER_OTLP_HEADERS=Authorization=Bearer%20<that key>, OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf, OTEL_METRICS_EXPORTER=none. get_install_guide with section "logs" has each stack.

## CLI key (secret, uploads source maps; only for browser code that ships minified)
None exists. If this app needs one, create it with create_api_key (scope cli). It is shown once.
It goes in the build environment as TASALIO_CLI_KEY: a CI secret (GitHub Actions: `gh secret set TASALIO_CLI_KEY`), or the host's build-time environment. Never in the bundle, a committed file, or this conversation.

Next: install the SDK the install guide names for this stack, send one event, then call get_setup_status.
