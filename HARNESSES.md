# Harnesses

What each agent reads from this repo, and the limits that shape the skills and the server's MCP
text.

## What each one reads

| Client | Manifest | MCP config | Skills | Notes |
|---|---|---|---|---|
| Claude Code | `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` (`tasalio@tasalio`) | `.mcp.json` | `skills/` as `/tasalio:<name>` | `claude plugin validate --strict` and `claude plugin eval` run in CI |
| Claude (web, Desktop, Cowork) | Anthropic's plugin directory, once listed | claude.ai connector | from the directory listing | Scheduled tasks (routines) use claude.ai connectors, not the plugin's `.mcp.json` |
| Codex | root `plugin.json` (`extensions.com.openai`), `.agents/plugins/marketplace.json` | `mcp.json` | `skills/` | The directory upload is a ZIP from `scripts/package-openai.mjs`, which adds the OAuth endpoints OpenAI asks for |
| Cursor | `.cursor-plugin/plugin.json`, `.cursor-plugin/marketplace.json` | `mcp.json` | `skills/`, `rules/tasalio.mdc` | Reads only the first page of `tools/list` |
| Copilot CLI | root `plugin.json`, `.claude-plugin/marketplace.json` (`tasalio@tasalio`) | `mcp.json` | `skills/` | Skips a server entry that carries `extensions` |
| VS Code (Copilot) | root `plugin.json`, found by its `$schema`; installed with Chat: Install Plugin from Source and the repository URL, or from `.claude-plugin/marketplace.json` once the repository is in `chat.plugins.marketplaces` | `mcp.json` at the plugin root | `skills/` | Plugins need `chat.plugins.enabled`. Skips a server entry that carries `extensions` |
| Antigravity | `.antigravity-plugin/plugin.json` | `mcp_config.json` | `skills/` | Ignores `mcp.json`, `.mcp.json` and the root `plugin.json` |
| Gemini CLI | `gemini-extension.json` | `mcpServers.tasalio.httpUrl` in it | `skills/` | |
| Anything with `npx skills add` | none | added by hand | `.agents/skills/tasalio-*` | Plugin skills carry `metadata.internal`, so the CLI installs only the prefixed copies |
| Context7 | `context7.json` | | `skills/` | |

## Limits that matter

| Client | Limit | What the plugin does about it |
|---|---|---|
| Claude Code | Server instructions and upfront tool descriptions cut at 4,096 characters; deferred descriptions at 16,384; tool output warns above 10,000 tokens and stops at 25,000 by default (`MAX_MCP_OUTPUT_TOKENS`) | Skills name the tool and the argument that narrows a result |
| Claude web and Desktop | Server instructions never reach the model; a tool whose `inputSchema` serializes to 16,384 characters or more is dropped silently; read-only tools run without asking, destructive ones ask every time | The untrusted-data rule is repeated in every skill and prompt that reads captured data |
| Codex | root `plugin.json` (`extensions.com.openai`), `.agents/plugins/marketplace.json` | `mcp.json` | `skills/` | The directory upload is a ZIP from `scripts/package-openai.mjs`, which adds the OAuth endpoints OpenAI asks for |
| VS Code Copilot (older models) | Every schema sent, 128 tools at most | The server's 90 tools fit |
| OpenCode, Pi (Code Mode) | Catalog cuts each description to 120 characters | Same as Codex |
| Claude Code routines | Hourly at the most often; 30 fires per routine and 100 per account an hour; the fire endpoint reads only `text` | `fix-new-errors` defaults to every 6 hours; the page-Claude recipe finds the alert itself |

## Sources

- https://code.claude.com/docs/en/mcp, https://code.claude.com/docs/en/plugins-reference, https://code.claude.com/docs/en/routines.md
- https://platform.claude.com/docs/en/api/claude-code/routines-fire
- https://developers.openai.com/codex/mcp, https://cursor.com/docs/plugins, https://antigravity.google/docs/build-plugins, https://code.visualstudio.com/docs/agent-customization/agent-plugins, https://agent-plugins.org, https://agentskills.io/specification
