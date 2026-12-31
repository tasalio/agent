# Tasalio for Claude

Ask Claude what broke, and get the fix. [Tasalio](https://tasalio.com) keeps your product's errors,
session replays, logs, traces, analytics and uptime checks in one place, so Claude can follow one
failing user from the click to the line of code, and open a tested pull request.

![An error in Tasalio, with sample data: the line that broke, who it hit and the release it came from](./errors.png)

## Try it

- **What broke since yesterday?** New and returning errors, worst first, with who is affected, the
  release they began in and the likely cause.
- **Fix this: `<link to a Tasalio issue>`.** Claude reads the stack trace, the replay and the trace,
  finds the suspect commit, writes a failing test and the fix, and opens a pull request.
- **Did the fix work?** Claude checks the release is out, and Tasalio keeps watching for the error.
- **Set up Tasalio in this app.** Claude picks the SDK for your stack and names the package for you
  to install, then sets it up and shows you a real error from your own app arriving.
- **Track how many people export a report.** Events with clear names, described as they are added.
- **Tell me when the site is down or the nightly job fails.** An uptime check on your health URL and a
  heartbeat on each scheduled job you name.
- **Why is this stack trace unreadable?** Claude finds the missing source map and wires the upload.
- **Why is the checkout down?** What failed, since when and the likeliest cause, then updates for your
  status page when you ask for them.
- **Why did signups drop?** Whether it is real, where it happened and what changed that day.
- **Why is this page slow?** The query or call behind it, and a measured fix as a pull request.
- **Alert me when orders stop.** Tested on your last 14 days before it is saved.
- **Build a board for the launch.** Each number checked before it goes on.
- **Clean up my error list.** Duplicates merged and noise ignored, after you agree to the list.
- **Fix new errors every morning.** A Claude Code scheduled task that opens pull requests for you to
  review.
- **Write this week's review.** What moved, why, and what to do next, with a link for every claim.

Works with JavaScript and TypeScript (Next.js, Nuxt, SvelteKit, Astro, React Router, React Native),
PHP, Python, Ruby, Go, Rust and Flutter.

## Start

Connect Tasalio when Claude asks, or run `/mcp` in Claude Code and pick `tasalio`. You sign in in the
browser and choose the projects, and whether Claude may only read or also make changes. Setting up
needs changes allowed. There is no key to paste, and no account to make first: signing in makes one, with a sample project to explore.

Setting up and fixing need your code, so use Claude Code or the Code tab. The questions work in any
chat.

## What Claude can do

Only what your role in Tasalio allows. If you allow changes, the tools can also send workspace
invites and alert notifications, publish to your status page, create and update tickets in GitHub or
Linear when your workspace has connected them, delete alerts, boards, monitors and incidents, manage
members and API keys, and change settings and spend caps. None makes a payment.

Session replay records visitors to your own site only after you add it there. You are responsible
for telling them, and for any consent the law requires.

## Where data goes

- **Tasalio** (`mcp.tasalio.com`): what Claude asks and changes through the tools, kept in your
  workspace with a log of each call.
- **Your Git host**, when you ask for a fix: `debug-error` and `fix-slow` push a branch and open a pull
  request with the diagnosis and the Tasalio link, through the tools you are signed in to.
- **Claude Code's scheduled tasks**, when you ask for `fix-new-errors`: you agree the schedule and the
  prompt first. The task runs in Anthropic's cloud, opens pull requests on your repository and never
  merges. To start it from a Tasalio alert, you create the task's token yourself and put it in a Tasalio
  webhook, which can start that one task and nothing else.
- **Your app**, once the Tasalio SDK is set up in it, sends its own errors and events to Tasalio.
  You install the SDK package yourself, from your language's package registry: Claude names it and
  gives its page in Tasalio's documentation, and never installs a package or edits your dependency
  files.

The setup instructions are files in this plugin (`skills/setup/references`); Claude does not fetch
them. It looks up product documentation through Tasalio's `search_docs` tool. With your yes, `setup`
adds a short note about Tasalio to your repository's `AGENTS.md`.

[Documentation](https://tasalio.com/docs/mcp) · [Privacy](https://tasalio.com/legal/privacy) ·
[Terms](https://tasalio.com/legal/terms) · john@tasalio.com
