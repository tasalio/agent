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

The Tasalio server is mocked from `mocks/tasalio/`: `_tools.json` is a saved `tools/list` from a
real server, `fixtures/guide.md` a saved install guide with `fixtures/conventions.md` after it (the server serves the conventions as their own section; `claude/` carries these guides, reworded by `templates/guide-edits.json`), and `get_setup_status`, `list_issues` and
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
