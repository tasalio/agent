# Tasalio for Claude

[Tasalio](https://tasalio.com) is error tracking, session replay, logs, traces, product and web
analytics, and uptime checks, set up and read by Claude. This plugin holds the connection to the
Tasalio MCP server and the five skills for the work around it.

| Skill | What it does |
|---|---|
| `setup` | Detects your stack, installs the right SDK, proves a real error and event arrived, and lists where each environment variable goes |
| `debug-error` | From an issue to a fix: stack trace, replay, trace and logs, the suspect commit, and a tested pull request |
| `verify-fix` | Whether a shipped fix held |
| `instrument-events` | A short tracking plan, each event defined in Tasalio as it is added, checked on arrival |
| `weekly-review` | A linked weekly summary of a project |

## Install

```
/plugin install tasalio --marketplace tasalio/agent
```

In Claude Code, run `/mcp`, pick `tasalio` and authenticate. You sign in in the browser and choose
the workspace, the projects, and whether Claude may only read or also make changes. There is no key
to paste. You don't need an account first: signing in makes one.

Then try:

- Set up Tasalio in this app.
- What broke since yesterday?
- Debug this Tasalio issue and open a pull request with the fix.

## What Claude can do

Only what your role in Tasalio allows. If you allow changes, the tools can also send workspace
invites and alert notifications, publish to your status page, delete alerts, boards, monitors and
incidents, manage members and API keys, and change settings and spend caps. None makes a payment.

Session replay records visitors to your own site only after you add it there. You are responsible
for telling them, and for any consent the law requires.

## Where data goes

- **Tasalio** (`mcp.tasalio.com`): what Claude asks and changes through the tools, kept in your
  workspace with a log of each call.
- **Your Git host**, only when you ask for a fix: `debug-error` pushes a branch and opens a pull
  request with the diagnosis and the Tasalio issue link, through the tools you are signed in to.
- **Your app**, once `setup` adds the Tasalio SDK, sends its own errors and events to Tasalio. The
  packages come from your language's package registry.

[Documentation](https://tasalio.com/docs/mcp) · [Privacy](https://tasalio.com/legal/privacy) ·
[Terms](https://tasalio.com/legal/terms) · john@tasalio.com
