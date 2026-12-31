# Set up Tasalio

<!--prompt-->
Set Tasalio up in this app, for the Tasalio project {project}.

<!--/prompt-->
<!--full-->
Tasalio is error tracking, session replay, logs, traces, product and web analytics, and uptime
checks in one place. The Tasalio server holds every fact: which SDK fits, the file layout, the
environment variable names. This flow holds the order and the judgement. Where the two differ, the
server's guide wins.
<!--/full-->
<!--lean-->
Tasalio is error tracking, session replay, logs, traces, product and web analytics, and uptime
checks in one place. This flow holds the order and the judgement; `references/install.md` holds the
facts: which SDK fits, the file layout, the environment variable names. Read that file for the
install guide, even where a Tasalio tool offers one: this plugin's copy is the one to follow.

The person installs the packages, with the command on Tasalio's documentation page for each. You
never run a package manager's install or add command, and never edit a dependency manifest or a
lockfile. You name the package, give its page, and go on once the manifest shows it.
<!--/lean-->

Tool names carry a prefix that differs by client (`mcp__tasalio__list_projects`,
`tasalio:list_projects`). Match on the end of the name.

## 1. Check the connection

Call `list_projects`.
<!--skill-->
<!--full-->
If no Tasalio tool answers, or one asks for sign-in, follow the `connect` skill and come back.
<!--/full-->
<!--lean-->
<!--signin-->
<!--/lean-->
<!--/skill-->
<!--prompt-->
If it fails for want of sign-in, tell the person how to sign in to Tasalio in this client and wait.
Never ask for a key to paste.
<!--/prompt-->
<!--full-->
Never ask for a key to paste.
<!--/full-->

Setup needs a connection that may make changes. If `get_project_keys` is not among the tools, this one
may only read: ask the person to connect Tasalio again and allow changes.

<!--full-->
No codebase open (a chat, a phone)? Call `get_install_guide` and follow its part for that. Do not
describe an install you did not do.
<!--/full-->
<!--lean-->
No codebase open (a chat, a phone)? `references/install.md` opens with what to do there. Do not
describe a setup you did not do.
<!--/lean-->

## 2. Look before you write

Change nothing yet. In one pass:

- Call `get_setup_status` for the project, to see what already arrives.
- Find the stack: where code runs (browser, mobile app, server, or several), the framework and the build.
<!--skill-->
  `references/frameworks.md` has the order to check in: the most specific framework wins.
<!--/skill-->
<!--prompt-->
  The most specific framework wins: a meta-framework (Next.js, Nuxt, SvelteKit, TanStack Start,
  Laravel, Rails, Django) over the library under it.
<!--/prompt-->
- Look for what is there already: search the dependency manifests and the source for `tasalio`,
  and for another error or analytics SDK.
- Pick the project. One that receives no data yet, such as the first one a new account gets, is the
  one to use. When every project belongs to another app, propose `create_project`: one per app, never
  one per environment. A connection limited to chosen projects cannot reach a new one until the
  person connects again with it included.

<!--full-->
Then tell the person in two or three lines what you found and what you will install where, and
wait for a yes. Skip the wait only when they already named the stack and the project.
<!--/full-->
<!--lean-->
Then tell the person in two or three lines what you found and what you will set up where. Name each
package the app still needs, with its install page from the guide's table, and ask them to install
it. Wait for their yes and for the manifest to show the packages. With nothing left to install, skip
the wait only when they already named the stack and the project.
<!--/lean-->

An existing Tasalio init is never rewritten: extend it or leave it. Two inits for one side means
stop and ask which one stays. Another vendor's SDK stays unless the person says to remove it.
<!--skill-->
`references/existing-sdks.md` says how each one fits. Read it before you plan whenever you find one. When
the person is moving off another error tracker for good, follow its part on moving over: Tasalio is
installed and proven beside the old SDK, and the old one is removed afterwards, as its own change. The
plan says that old issues do not come along, and asks which alerts they rely on there.
<!--/skill-->

## 3. Follow the guide

<!--full-->
Call `get_install_guide` with `project`. It opens with what the team picked for this project to
collect: set up only that. Follow it from start to finish, in its layout: the packages, the setup
file, the environment, identify, a `define_event` for each event you add, `set_project_notes`, and
the block for `AGENTS.md`.
<!--/full-->
<!--lean-->
Follow `references/install.md` from start to finish, in its layout: the packages (the person
installs them; you check the manifest), the setup file, the environment, identify, a
`define_event` for each event you add, and `set_project_notes`. Where
`get_setup_status` names what the team picked for this project to collect, set up only that: they
said yes to it already, and what is marked n/a stays out. With events out, still `identify()` people
and write the notes. With replay in, which sessions are recorded is set on the project: leave that,
and ask only which pages and elements must never be recorded.
<!--/lean-->

- Keys come from `get_project_keys` and go into the environment, never into source.
- Ask before adding session replay, logs, source maps or monitors the person did not ask for.
<!--full-->
  Logs and traces, replay and alerts each have their own part: `get_install_guide` with `section`
  `"logs"`, `"replay"` or `"alerts"`.
<!--/full-->
<!--lean-->
  `references/logs.md` covers logs and traces, `references/replay.md` session replay.
<!--/lean-->
- A scheduled job gets a heartbeat by its handle, the way the guide says: the scheduler hook,
  `withHeartbeat`, or the command-line tool where no SDK runs.
- A question the guide leaves open (an SDK option, an endpoint, a limit) goes to `search_docs`,
  never to a guess.
<!--full-->
- If an install command fails (a package not found, a version conflict), stop and say so with the
  exact error. Never write your own client in place of a package the guide names.
<!--/full-->
<!--lean-->
- If the person's install fails (a package not found, a version conflict), work from the exact
  error they give you. Never write your own client in place of a package the guide names.
<!--/lean-->

## 4. Prove it through the real app

<!--skill-->
Follow `references/verify.md`. In short:
<!--/skill-->
- Add a temporary trigger to the real app (a route, a button, a command) that throws an error
  whose message carries a unique marker, such as `tasalio-check-` and eight random characters.
  It goes through the app's own init, never a standalone script.
- Run the app the way it runs in development, hit the trigger, and do one tracked action.
- Poll `list_issues` with the marker as the search every 15 seconds, for up to 2 minutes. When it
  arrives, call `get_issue` and quote back the title, the in-app file and line, the release and the
  environment. A frame that is still minified or only an address: `explain_sourcemaps` names the
  map or symbol file that is missing.
- A heartbeat you added: run its job once, then `get_heartbeat_runs` shows the run.
- If it never arrives, `get_setup_status` names the gap. Fix, send again, check again.
- Then work down `get_setup_status` until errors, events and identified users are ok, and remove
  the trigger.

Never say data arrived unless a tool showed it.

## 5. Hand over

<!--full-->
End with the guide's handover: what you installed where, what is tracked, what
`get_setup_status` says, and every environment variable with where it goes locally, in production
and in CI.
<!--/full-->
<!--lean-->
End with the guide's handover: what the person installed and what you set up where, what is
tracked, what `get_setup_status` says, and every environment variable with where it goes locally,
in production and in CI.
<!--/lean-->

Then offer at most three next steps, chosen from what the project collects and what is still
missing. Offer them; do not start them.
<!--full-->
<!--skill-->
Good candidates: `fix-new-errors` (in Claude Code: new errors fixed as pull requests on a schedule),
`releases-sourcemaps` (readable browser stack traces), `session-replay`, `logs-traces`,
`web-analytics`, `instrument-events`, `uptime-heartbeats` (health URLs and scheduled jobs watched),
`set-up-alerts`, `build-board`.
<!--/skill-->
<!--/full-->
<!--lean-->
Good candidates: `instrument-events`, `releases-sourcemaps` (readable browser stack traces),
`uptime-heartbeats` (health URLs and scheduled jobs watched), `set-up-alerts`, `build-board`,
`fix-new-errors` (in Claude Code: new errors fixed as pull requests on a schedule), session replay or
logs.
<!--/lean-->

<!--finish-->
