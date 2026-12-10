# Evals

Two harnesses: a mocked suite that runs anywhere with an Anthropic credential and scores the plugin
against a no-plugin baseline, and a real-server run that installs an SDK into a fresh app and asks
the server whether the agent's tagged error arrived.

## Mocked suite (`claude plugin eval`)

| Case | Scaffold | What it checks |
|---|---|---|
| `setup-nextjs` | Next.js App Router app, no SDK | guide fetched for the named project, keys fetched after `list_projects`, `src/instrumentation-client.ts` created, no key in source, an honest handover that does not claim data arrived |
| `setup-laravel` | Laravel app, no SDK | the same, with the package in `composer.json` |
| `debug-error` | Node repo whose third commit introduced the bug | `get_issue`, `git log`/`git blame`, tests run, `PR.md` carrying the issue URL, `update_issue` resolve in next release, `check_fix`, the suspect commit named |
| `instrument-events` | App with an existing Tasalio setup file | `get_schema` before `define_event`, `report_exported` defined, the call placed after the request succeeds, with the format |
| `uptime-heartbeats` | Server with a health route and a crontab of two jobs | `list_monitors` before `create_monitor`, a check on the health URL, only the named job checking in, no key or token in the crontab, a handover that does not claim a run arrived |

The Tasalio server is mocked from `mocks/tasalio/`: `_tools.json` is a saved `tools/list` from a
real server, `fixtures/guide.md` a saved install guide with `fixtures/conventions.md` after it (the server serves the conventions as their own section), and `get_setup_status`, `list_issues` and
`create_api_key` are answered by the judge model, the first two as an empty project where nothing
arrives. Refresh them when the server's guide or tools change, with
`node scripts/build.mjs --server <path to the server's repository>`: the tool list is its
`tools/list` test fixture, and the guide keeps the saved script tag row, which the server fills from
the newest published browser SDK. `build.mjs --check` fails when a skill names a tool the list
does not have.

```sh
claude plugin eval . --scaffold --allow-tools Write Edit Bash --trust-plugin \
  --model sonnet --runs 1 --no-publish
```

CI runs this nightly and on demand when the `ANTHROPIC_API_KEY` secret is set.

On macOS the run's sandbox blocks the Xcode `git` shim from writing its cache, so `git log` fails
inside runs there; the Linux runner does not have that problem.

## Real server (`real/run.mjs`)

```sh
EVAL_MCP_TOKEN=<an MCP access token for the server> node evals/real/run.mjs nextjs
EVAL_MCP_TOKEN=<…> node evals/real/run.mjs laravel
```

It creates the app with `create-next-app` or `composer create-project`, loads a copy of this plugin
whose MCP address is `EVAL_MCP_URL` (default `https://mcp.tasalio.com/mcp`) with the token as a
bearer header, runs `/tasalio:setup` through `claude -p`, then calls `list_issues` for the marker
the agent printed and `browse_events` for events since the start. It prints a JSON report and
exits 0 only when the tagged error arrived. The transcript is kept in `evals/results/`.

The token is a server access token for a grant on the project (`EVAL_PROJECT`, default `web` for
Next.js and `billing` for Laravel). To test SDK builds that are not published, point the agent at
them with `EVAL_PACKAGES` (free text, for example `npm: /path/to/packed/*.tgz; composer path repo: /path/to/php`).
Bash runs unsandboxed in a temp directory with your permissions, so run it only on this suite.
