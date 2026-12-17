# What is already there

Search the dependency manifests and the source before writing anything. What you find decides the
plan; say it to the person before you change code.

## Tasalio is already there

- One init per side: extend it if something is missing (identify, a framework adapter, the
  release), and leave its options alone otherwise.
- Two inits for one side, or a hand-written client beside an SDK: stop and ask which one stays.
- An init that reads a key straight from source: tell the person, move it to the environment only
  if they agree, and treat the key as leaked if it was a secret (`secrets.md`).

## Sentry

- `get_project_keys` has a Sentry-compatible address. Changing the app's DSN to it sends its errors
  to Tasalio with no other code change. It carries errors only, not product events or identity.
- Offer it as the quickest way to try Tasalio, or for a language with no Tasalio package. The
  Tasalio SDK is still what carries events, identity, logs and traces.
- Never run the Sentry SDK and a Tasalio SDK so that both capture the same errors into Tasalio. If
  the person keeps Sentry pointed at Sentry and adds Tasalio beside it, that is their choice: say
  that errors are then captured twice, by two SDKs.

### Moving over for good

Read the Sentry setup in the code first (every `init`, the build plugin, CI, the environment names) and
show the person what carries over before changing anything:

| In Sentry | In Tasalio |
|---|---|
| `ignoreErrors`, `beforeSend`, `beforeBreadcrumb` | The SDK's own option for it, where its README has one. Copy the rule, not the code: Tasalio's hook gets its own record |
| An inbound filter, a fingerprint rule | `save_issue_rule`, kind `ignore` or `grouping`, after showing the rule: an ignore rule drops matching errors for good |
| `release`, `environment` | The same values, so that both tools name a deploy alike while they run side by side |
| `setUser`, `setTag`, `captureException` | `identify()`, the error's properties, `captureException`, as the guide names them |
| The source map upload in the build | The `tasalio-releases-sourcemaps` skill. Remove the old upload only with the SDK |
| Performance, replay, crons | Their own parts of the guide. Ask before adding each |
| Alerts | The `tasalio-set-up-alerts` skill. They live in Sentry, not the code: read them with Sentry's own tools when the person has those connected, else ask for the two or three they rely on |

Old issues do not come along: Tasalio starts from the first error it receives, so say that before the
switch. Install Tasalio and prove an error arrives first, with Sentry still in place. Removing Sentry
is its own change, after the person has seen Tasalio catch what they expect. Then the DSN, the auth token
and the build plugin go with it.

## Other error trackers (Bugsnag, Rollbar, Honeybadger, Datadog RUM, LogRocket)

Leave them in place unless the person says to remove them. Removing one is its own change, after
Tasalio is proven.

## Other analytics (PostHog, Segment, Mixpanel, Amplitude, Google Analytics, Plausible)

- Page views counted by two tools are fine. Two tools sending the same custom event is fine too.
- Reuse the event names the app already sends when they fit the conventions; the guide says how to
  define existing calls without renaming a live event.
- A Segment-style wrapper (`analytics.track`) is the place to add Tasalio, once, rather than at each
  call site.

## A cookie banner or consent tool

Find it before writing `init`: the guide's consent part depends on it.
