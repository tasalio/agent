# Connecting each agent

Generated from the Tasalio app's own list of clients by `scripts/build.mjs --clients`; do not edit by hand. The address for every client is `https://mcp.tasalio.com/mcp`.

## Claude Code

Terminal. A coding agent.

**Sign in:** Run /mcp, pick tasalio and choose Authenticate.

**With the Tasalio plugin:**

1. Add the Tasalio marketplace and install the plugin.

   ```bash
   claude plugin marketplace add tasalio/agent
   claude plugin install tasalio@tasalio
   ```

**Without the plugin:**

1. Add the server from your terminal.

   ```bash
   claude mcp add --transport http tasalio "https://mcp.tasalio.com/mcp?login"
   ```
2. In Claude Code, run /mcp, pick tasalio and choose Authenticate.

**Then:** Run the setup skill.

   ```text
   /tasalio:setup
   ```

## Claude

Web and desktop. A chat: it cannot edit code, so it hands the person the lines to add.

**Sign in:** Claude opens Tasalio in a tab; approve it there. If a chat that was already open still asks for sign-in, start a new one.

**Add the server:**

1. In Claude on the web or Claude Desktop, open Customize → Connectors (claude.ai/customize/connectors) and choose Add custom connector.
2. Paste the address above, add it, then Connect. Start a new chat afterwards.

**Then:** Ask it to set Tasalio up. A chat cannot edit your code, so it hands you the lines to add; in the Code tab or Claude Code it does the work itself.

   ```text
   Set up Tasalio for my app: call get_install_guide on the Tasalio connector and follow it.
   ```

## Cursor

Editor. A coding agent.

**Sign in:** Cursor asks the first time it connects; approve it in the browser.

**With the Tasalio plugin:**

1. Import the plugin under Customize → Plugins → From GitHub Repository. It adds the server and the setup skill.

   ```text
   tasalio/agent
   ```
2. Or add just the server in one click.
   Add to Cursor: <cursor://anysphere.cursor-deeplink/mcp/install?name=tasalio&config=eyJ1cmwiOiJodHRwczovL21jcC50YXNhbGlvLmNvbS9tY3AifQ==>

**Without the plugin:**

1. Add the server to Cursor in one click, or paste this into ~/.cursor/mcp.json.
   Add to Cursor: <cursor://anysphere.cursor-deeplink/mcp/install?name=tasalio&config=eyJ1cmwiOiJodHRwczovL21jcC50YXNhbGlvLmNvbS9tY3AifQ==>

   ```json
   {
     "mcpServers": {
       "tasalio": {
         "url": "https://mcp.tasalio.com/mcp"
       }
     }
   }
   ```
2. Cursor asks you to sign in the first time it connects.

**Then:** Ask it to set Tasalio up.

   ```text
   Set up Tasalio in this project
   ```

## Codex

Terminal, editor and app. A coding agent.

**Sign in:** Run codex mcp login tasalio, then approve it in the browser.

**With the Tasalio plugin:**

1. Add the Tasalio marketplace and install the plugin.

   ```bash
   codex plugin marketplace add tasalio/agent
   codex plugin add tasalio@tasalio
   ```

**Without the plugin:**

1. Add the server from your terminal. The CLI, the editor extension and the app share it.

   ```bash
   codex mcp add tasalio --url "https://mcp.tasalio.com/mcp"
   ```
2. Sign in from your terminal.

   ```bash
   codex mcp login tasalio
   ```

**Then:** Ask it to set Tasalio up.

   ```text
   Set up Tasalio in this project
   ```

## GitHub Copilot

VS Code and Copilot CLI. A coding agent.

**Sign in:** Copilot opens Tasalio in the browser; approve it there.

**With the Tasalio plugin:**

1. In Copilot CLI, add the Tasalio marketplace and install the plugin.

   ```bash
   copilot plugin marketplace add tasalio/agent
   copilot plugin install tasalio@tasalio
   ```
2. In VS Code, add the server from your terminal.

   ```bash
   code --add-mcp '{"name":"tasalio","type":"http","url":"https://mcp.tasalio.com/mcp"}'
   ```

**Without the plugin:**

1. In VS Code, add the server from your terminal.

   ```bash
   code --add-mcp '{"name":"tasalio","type":"http","url":"https://mcp.tasalio.com/mcp"}'
   ```
2. In Copilot CLI, add it the same way.

   ```bash
   copilot mcp add --transport http tasalio "https://mcp.tasalio.com/mcp"
   ```
3. Copilot asks you to sign in the first time it uses Tasalio.

**Then:** Ask it to set Tasalio up.

   ```text
   Set up Tasalio in this project: call get_install_guide on the Tasalio MCP server and follow it.
   ```

## Antigravity

Google, and Gemini CLI. A coding agent.

**Sign in:** Approve Tasalio in the browser, then paste the code it shows into Antigravity’s Enter authorization code box.

**With the Tasalio plugin:**

1. Install the plugin from your terminal. It adds the server and the skills.

   ```bash
   agy plugin install https://github.com/tasalio/agent
   ```
2. In Gemini CLI, install the extension instead.

   ```bash
   gemini extensions install https://github.com/tasalio/agent
   ```

**Without the plugin:**

1. Add the server to ~/.gemini/config/mcp_config.json. The app and the agy CLI share it.

   ```json
   {
     "mcpServers": {
       "tasalio": {
         "serverUrl": "https://mcp.tasalio.com/mcp"
       }
     }
   }
   ```
2. In Antigravity, open Customizations → Installed → MCP Servers and choose Authenticate on tasalio.

**Then:** Ask it to set Tasalio up.

   ```text
   Set up Tasalio in this project: call get_install_guide on the Tasalio MCP server and follow it.
   ```

## ChatGPT

Business and Enterprise. A chat: it cannot edit code, so it hands the person the lines to add.

**Sign in:** ChatGPT opens Tasalio in a tab; approve it there.

**Add the server:**

1. In ChatGPT, open Plugins, choose + and Add custom MCP server, and paste the address above. Business, Enterprise and Edu plans get full access; Pro can only read.

**Then:** Ask it to set Tasalio up. A chat cannot edit your code, so it hands you the lines to add.

   ```text
   Set up Tasalio for my app: call get_install_guide on the Tasalio plugin and follow it.
   ```

## Other

Any agent with browser sign-in. A coding agent.

**Sign in:** The client opens Tasalio in the browser; approve it there.

**Add the server:**

1. Add Tasalio to the agents on this machine in one go. Works with Windsurf, Zed, Warp, Kiro, OpenCode, Amp, Cline, Goose and more.

   ```bash
   npx add-mcp "https://mcp.tasalio.com/mcp" -g
   ```
2. Or add this address to any MCP client that signs in through the browser. There is no key to copy.

   ```text
   https://mcp.tasalio.com/mcp
   ```
3. If your tool reads skills, add the setup skill to your project. It lands where your agent looks.

   ```bash
   npx skills add tasalio/agent
   ```

**Then:** Ask it to set Tasalio up.

   ```text
   Set up Tasalio in this project: call get_install_guide on the Tasalio MCP server and follow it.
   ```
