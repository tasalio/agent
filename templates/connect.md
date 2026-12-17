# Connect to Tasalio

Connecting is the one step only the person can do: they sign in to Tasalio in a browser and
approve. You find out which agent you are running in and give them the steps for that one, then
wait.

## 1. Is it connected already?

Call `list_projects` (the name carries a client prefix; match on the end).

- It answers: you are connected. Go back to what you were doing; with nothing waiting, go to step 4.
- A Tasalio tool whose name ends in `authenticate` is there instead: call it. It returns a sign-in
  link. Give the person the link, wait until they say they approved, then call `list_projects`
  again.
- No Tasalio tools, or they fail for want of sign-in: go on.

## 2. Which agent is this?

Trust what your own instructions say you are. Otherwise, the first signal that matches:

| Signal | Agent |
|---|---|
| `CLAUDECODE=1` in the environment, or tools named `mcp__…` with a `Skill` tool | Claude Code |
| No shell and no file tools, in a claude.ai or Claude Desktop chat | Claude |
| `CURSOR_AGENT` or `CURSOR_TRACE_ID` in the environment | Cursor |
| A `CODEX_` variable in the environment, or `~/.codex/config.toml` exists | Codex |
| `TERM_PROGRAM=vscode` with Copilot tools, or the `copilot` CLI | GitHub Copilot |
| `GEMINI_CLI` in the environment | Gemini CLI |
| `ANTIGRAVITY_` variables, or `~/.gemini/antigravity/` exists | Antigravity |
| A ChatGPT conversation | ChatGPT |

If none matches, ask the person which app they are using. Do not guess between two.

## 3. Give that agent's steps

Find the agent in `references/hosts.md` and give the person its steps, word for word, in a short
numbered list. Show code blocks as code. Leave out every other agent.

Gemini CLI shares the Antigravity entry's extension step only. Its own steps:

1. In a terminal: `gemini extensions install https://github.com/tasalio/agent`. It adds the server
   and the skills.
2. Restart Gemini CLI, run `/mcp auth tasalio`, and approve Tasalio in the browser.

When they sign in, Tasalio asks which workspace, which projects, and whether the agent may only
read or also make changes. Setting a project up needs **Make changes**. Someone with no account
makes one on that page; nobody registers first.

Then stop and wait. Some clients only load a new connection in a new chat or session: if the tools
still do not answer after they approved, say so.

## 4. What is next

Connected, and the person asked for nothing else? Look before you suggest: `list_projects`, then for
their project `get_setup_status`, `list_monitors`, `list_alerts` and `list_boards`. Offer at most three
things that are missing, the most useful first, each with one sentence on why for this project. Start
nothing before they pick.

| What you see | Offer |
|---|---|
| No data in any project but the sample | `setup`, or a look around the sample project |
| Open errors that hit people | `debug-error` on the worst one |
| Browser stack traces that cannot be read | `releases-sourcemaps` |
| No monitor | `uptime-heartbeats` |
| Only the alerts every project starts with | `set-up-alerts` |
| Events arrive, but no board | `build-board` |
| A long list of old or duplicate errors | `clean-up-errors` |
| In Claude Code, a GitHub repository with tests | `fix-new-errors` |

Nothing is missing? Say so, and offer `what-broke`.

## While it is not connected

- Never invent projects, issues, numbers or keys.
- Never install a package or write a client before the connection works: the install guide picks
  the SDK and fetches the key.
- An agent that reads skills but has no MCP reaches the same tools through the Tasalio CLI:
  `npx @tasalio/cli login` signs in once, in the browser, then `npx @tasalio/cli tools` lists the
  tools and `npx @tasalio/cli call <tool> key=value …` calls one.
  https://tasalio.com/docs/mcp has the setup for every client.

<!--finish-->
