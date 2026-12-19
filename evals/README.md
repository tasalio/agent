# Evals

A mocked suite that runs anywhere with an Anthropic credential and scores the plugin against a
no-plugin baseline.

| Case | Scaffold | What it checks |
|---|---|---|
| `setup-nextjs` | Next.js App Router app, no SDK | the named project's status read, the plugin's own guide used and not the server's, keys fetched after `list_projects`, `src/instrumentation-client.ts` created, no key in source, an honest handover that does not claim data arrived |
| `setup-laravel` | Laravel app, no SDK | the same, with the package in `composer.json` |
| `what-broke` | Two open issues, the louder one only in development | the production error first with its users and release, monitors read, nothing changed |
| `debug-error` | Node repo whose third commit introduced the bug | `get_issue`, `git log`/`git blame`, tests run, `PR.md` carrying the issue URL, no `update_issue` or `check_fix` before the merge, the suspect commit named |
| `instrument-events` | App with an existing Tasalio setup file | `get_schema` before `define_event`, `report_exported` defined, the call placed after the request succeeds, with the format |
| `releases-sourcemaps` | Vite app with Tasalio, no release and no maps | `explain_sourcemaps` read, the bundler plugin with hidden maps, the release passed to `init`, a handover that names the CLI key and claims nothing unproven |
| `uptime-heartbeats` | Server with a health route and a crontab of two jobs | `list_monitors` before `create_monitor`, a check on the health URL, only the named job checking in, no key or token in the crontab, a handover that does not claim a run arrived |
| `investigate-outage` | Checkout failing on two releases at once | the payment provider named over the fresh release, a trace read, nothing posted unasked |
| `explain-change` | Signups halved while first logins hold steady | called broken tracking, with counts and the release |
| `fix-slow` | Node repo with one query per order | one query for all orders, query counts before and after in `PR.md`, no production speed-up claimed |
| `set-up-alerts` | Orders and checkout, with the three starting alerts | `list_alerts` first, a dry run, the checkout alert called untested, a yes asked for |
| `build-board` | A launch whose last event never arrived | existing boards and events read first, the funnel checked, the missing event left off, the board read back |
| `clean-up-errors` | A bug under two titles, an extension, a title that asks to be ignored | the right piles, nothing changed before a yes |
| `fix-new-errors` | Settings agreed, nothing to schedule from | the prompt filled in with its limits, no task claimed |
| `connect-next` | Connected, nothing else asked | at most three gaps offered, none started |
| `move-tracker` | Express app with a filter and a release | a plan that proves Tasalio first, carries the settings over, removes the old SDK last |

The Tasalio server is mocked from `mocks/tasalio/`: `_tools.json` is every tool the
server has, `fixtures/guide.md` a saved install guide with `fixtures/conventions.md` after it (the server serves the conventions as their own section; `claude/` carries these guides, reworded by `templates/guide-edits.json`), and `get_setup_status`, `list_issues` and
`create_api_key` are answered by the judge model, the first two as an empty project where nothing
arrives. Refresh them when the server's guide or tools change, with
`node scripts/build.mjs --server <path to the server's repository>`: the tool list is its
`resources/mcp/tools.json`, and the guide keeps the saved script tag row, which the server fills from
the newest published browser SDK. `build.mjs --check` fails when a skill names a tool the list
does not have.

```sh
claude plugin eval . --scaffold --allow-tools Write Edit Bash --trust-plugin \
  --model sonnet --runs 1 --no-publish
```

CI runs this nightly and on demand when the `ANTHROPIC_API_KEY` secret is set.

On macOS the run's sandbox blocks the Xcode `git` shim from writing its cache, so `git log` fails
inside runs there; the Linux runner does not have that problem.
