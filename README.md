<!-- tasalio:header -->
<p align="center">
  <a href="https://tasalio.com" target="_blank">
    <picture>
      <source srcset="https://raw.githubusercontent.com/tasalio/spec/main/readme/assets/logo-white.svg" media="(prefers-color-scheme: dark)" />
      <img src="https://raw.githubusercontent.com/tasalio/spec/main/readme/assets/logo.svg" alt="Tasalio" width="260" />
    </picture>
  </a>
</p>
<p align="center">Your whole product, run from your coding agent.</p>
<p align="center">
  <a href="https://github.com/tasalio/agent/actions/workflows/ci.yml"><img src="https://github.com/tasalio/agent/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/tasalio/agent/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-0E9F5B" alt="MIT licence" /></a>
</p>

# What's Tasalio?

Tasalio is error tracking, session replay, logs, traces, product and web analytics, and uptime checks in one place, built for your coding agent to read and act on. Claude Code, Cursor or Codex connects to the [Tasalio MCP server](https://tasalio.com/docs/mcp), reads the errors, sessions, logs, traces and events of the same users, and writes the fix. After the release, Tasalio checks whether the error came back. Hosted in Gravelines, France.

<p align="center">
  <img src="https://raw.githubusercontent.com/tasalio/spec/main/readme/assets/errors.png" width="270" alt="An error with the line that broke" />
  <img src="https://raw.githubusercontent.com/tasalio/spec/main/readme/assets/logs.png" width="270" alt="Logs" />
  <img src="https://raw.githubusercontent.com/tasalio/spec/main/readme/assets/traces.png" width="270" alt="Traces" />
  <img src="https://raw.githubusercontent.com/tasalio/spec/main/readme/assets/web-analytics.png" width="270" alt="Web analytics" />
  <img src="https://raw.githubusercontent.com/tasalio/spec/main/readme/assets/overview.png" width="270" alt="A project at a glance" />
</p>

## Official Tasalio SDKs

- [JavaScript](https://github.com/tasalio/js): browser, React, Vue, Angular, Node.js, Next.js, Nuxt, SvelteKit, Astro, TanStack Start, React Router, Bun, Deno, Cloudflare Workers
- [React Native and Expo](https://github.com/tasalio/js/tree/main/packages/react-native): iOS, Android and the web
- [PHP](https://github.com/tasalio/php): Laravel, Symfony, plain PHP
- [Python](https://github.com/tasalio/python): Django, FastAPI, Flask, Celery
- [Ruby](https://github.com/tasalio/ruby): Rails, Sidekiq, Sinatra
- [Go](https://github.com/tasalio/go): net/http, Chi, Gin, Echo, Fiber
- [Rust](https://github.com/tasalio/rust): Axum, Actix, tower, tracing
- [Flutter](https://github.com/tasalio/flutter): iOS, Android, web and desktop
- [CLI and bundler plugins](https://github.com/tasalio/cli): Vite, webpack, Rollup, esbuild, Rspack, Turbopack, Metro
- [Coding agents](https://github.com/tasalio/agent): Claude Code, Cursor, Codex

# Tasalio for coding agents
<!-- /tasalio:header -->

[Tasalio](https://tasalio.com) is error tracking, session replay, logs, traces, product and web
analytics, and uptime checks, set up and read by your coding agent. This plugin gives Claude Code,
Codex, Cursor, Copilot, Antigravity and Gemini CLI two things:

- **The Tasalio MCP server** (`https://mcp.tasalio.com/mcp`). You sign in in the browser and choose
  the workspace, the projects, and whether the agent may only read or also make changes. There is
  no key to paste, and the agent never does more than your role allows.
- **Skills** for the work around it:

| Skill | What it does |
|---|---|
| `setup` (`/tasalio:setup`) | Detects your stack, installs the SDK the Tasalio install guide names, proves a real error and event arrived, and lists where each environment variable goes |
| `connect` | Works out which agent it is running in and gives that agent's sign-in steps, then what to set up next |
| `what-broke` | New, returning and rising errors and monitors that are down, worst first, with who is affected and the likely cause |
| `debug-error` | From an issue to a fix: stack trace, replay, trace and logs, the suspect commit, and a tested pull request carrying the issue URL |
| `verify-fix` | Whether a shipped fix held: resolves the issue in its release and starts the fix check |
| `instrument-events` | A short tracking plan, each event defined in Tasalio as it is added, checked on arrival |
| `releases-sourcemaps` | Readable browser stack traces: the release and source-map uploads |
| `logs-traces` | Server logs and traces, keeping any OpenTelemetry setup |
| `session-replay` | Replay with privacy agreed first |
| `web-analytics` | Page views and web vitals with consent that matches your cookie banner |
| `uptime-heartbeats` | Uptime checks on your health URLs and a heartbeat for each scheduled job you name, checked in by handle from the SDK or the CLI, with one run proved to arrive |
| `weekly-review` | A linked weekly summary of a project |
| `investigate-outage` | What is down and why, with rival causes weighed, then the incident run on your status page when you ask |
| `explain-change` | Why a number moved: whether it is real, the segment that carries it and what changed then |
| `fix-slow` | From the slowest route to the query or call behind it, and a measured fix as a pull request |
| `set-up-alerts` | A few alerts worth acting on, tested on the last 14 days where Tasalio can replay them |
| `build-board` | A board for a launch, a funnel, revenue or growth, each panel checked first |
| `clean-up-errors` | Noisy issues ignored, grouped, merged or filed as tickets after one yes |
| `fix-new-errors` | A Claude Code scheduled task that fixes up to three new issues a run as tested pull requests, and a recipe to wake Claude from a Tasalio alert |

The skills hold the workflow; the Tasalio server holds every fact (packages, variable names, file
layout) and serves it through `get_install_guide`, so a new SDK release needs no plugin update.

## Install

**Claude Code**

```sh
claude plugin marketplace add tasalio/agent
claude plugin install tasalio@tasalio
```

Run `/mcp`, pick `tasalio` and authenticate, then run `/tasalio:setup`.

**Codex**

```sh
codex plugin marketplace add tasalio/agent
codex plugin add tasalio@tasalio
```

Codex asks you to sign in when the plugin is installed (`codex mcp login tasalio` signs in again).

**Cursor**

Import this repository under Customize → Plugins → From GitHub Repository. Cursor asks you to sign
in the first time it connects.

**Copilot CLI**

```sh
copilot plugin marketplace add tasalio/agent
copilot plugin install tasalio@tasalio
```

**Antigravity**

```sh
agy plugin install https://github.com/tasalio/agent
```

**Gemini CLI**

```sh
gemini extensions install https://github.com/tasalio/agent
```

**Anything that reads skills**

```sh
npx skills add tasalio/agent
```

This installs the same skills as `tasalio-setup`, `tasalio-debug-error` and so on, so they never
collide with another vendor's `setup`. Add the server `https://mcp.tasalio.com/mcp` to your agent
as well; every client's steps are at [tasalio.com/docs/mcp](https://tasalio.com/docs/mcp).

You don't need an account first: signing in makes one.

## What the agent can do

What its person can do in Tasalio, within their role: a viewer's agent reads; a member's also
triages issues, builds boards, alerts and monitors, and manages project settings and API keys; an
admin's also manages members. Signing in, you choose whether the agent may only read or also make
changes. If you allow changes, the server's tools can:

- **Send:** workspace invites, alert emails and tests (email, Discord, webhooks), emails to
  your status page's subscribers, and feedback to Tasalio.
- **Publish:** your public status page, and incidents, updates and maintenance on it.
- **Delete:** alerts, boards, panels, monitors, incidents, error rules and source maps. Only boards
  and panels can be restored, for 30 days.
- **Change access:** invite people as members or viewers, remove people, create and revoke API
  keys, and end a board's share links.
- **Change settings:** what a project collects and records, and archiving it.
- **Change spend caps**, for an owner or billing member. Raising a cap lets the bill grow. No tool
  makes a payment.

Some things always stay with a person in the app: erasing a person's data, deleting recordings,
making share links, changing roles, integrations and alert destinations, payment and sign-in
settings, and moving or deleting a project. Every call is listed on the project's AI agents page,
and an admin can switch agents off. Agent calls are never billed; they are limited per minute.

## Session replay and your visitors

Session replay records what visitors do on your own site, and only after you add it there.
Passwords are always masked in the visitor's browser, and other typed text is by default. Tasalio
does not tell visitors they are recorded. You are responsible for telling them, and for any consent
the law requires. The SDK can wait for a yes in your cookie banner, and it does not record visitors
who opt out. The `session-replay` skill asks what to record and what to hide before it adds
anything.

## Development

Skills and the server's MCP prompts come from one source in `templates/`:

```sh
node scripts/build.mjs           # writes skills/*/SKILL.md, .agents/skills/, claude/skills/ and prompts.json
node scripts/build.mjs --check   # CI: generated files current, no server-owned facts, every tool named exists, manifests agree
node scripts/build.mjs --clients <clients.ts> --mcp <mcp.ts>   # refresh the connect skill's host list
node scripts/build.mjs --server <tasalio-rust>   # refresh the eval mocks' tool list and guide from the server's source
```

`claude/` is the smaller plugin listed in Claude's directory: the MCP server and the skills marked
`lean` in `templates/flows.json`. `prompts.json` is the MCP prompt list (name, title, description, arguments, text with `{argument}`
placeholders) for the server to serve as is. Files under `skills/*/references/` are written by hand,
except `skills/connect/references/hosts.md`. Per-client limits and quirks are in
[HARNESSES.md](HARNESSES.md); evals are in [evals/](evals/README.md).

## License

MIT

<!-- tasalio:footer -->
# Resources

- [Documentation](https://tasalio.com/docs)
- [Connect your coding agent](https://tasalio.com/docs/mcp)
- [The wire format](https://tasalio.com/api.md)
- [How every Tasalio SDK behaves](https://github.com/tasalio/spec)
- [Bug tracker](https://github.com/tasalio/agent/issues)
<!-- /tasalio:footer -->
