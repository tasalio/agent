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

## Secret key (servers only)
TASALIO_KEY=tsl_sk_evalexample0000000000000000
A Tasalio backend SDK takes it as TASALIO_KEY in the server's environment and sends errors, events, logs and traces with it. It can only send data. Showing it to you here is expected and is no reason to rotate it: write it straight into the gitignored env file or the host's secret store, and never repeat it in a reply, a browser bundle or a committed file.

## Source-map key (secret, only for browser code that ships minified)
None exists. If this app needs one, create it with create_api_key (scope cli). It is shown once.
It goes in the build environment as TASALIO_CLI_KEY: a CI secret, or the host's build-time environment. Never in the bundle, a committed file, or this conversation.

Next: install the SDK the install guide names for this stack, send one event, then call get_setup_status.
