# Installing the Tasalio MCP server

Tasalio is a hosted MCP server. There is nothing to clone, build or run, and no key to paste: the
user signs in in the browser and chooses the workspace, the projects, and whether the agent may
only read or also make changes.

1. Add this entry to the client's MCP settings. In Cline that is `cline_mcp_settings.json`, opened
   from MCP Servers → Configure.

   ```json
   {
     "mcpServers": {
       "tasalio": {
         "type": "streamableHttp",
         "url": "https://mcp.tasalio.com/mcp"
       }
     }
   }
   ```

2. Sign in: in Cline's MCP Servers list, choose Authorize on `tasalio`. The browser opens Tasalio;
   the user approves there.

3. Check the connection by calling `list_projects`. If the user has no project for this app yet,
   call `create_project` (one per app, never one per environment). Then call `get_install_guide`
   and follow it: it installs the SDK for the stack and proves a real error and event arrive.

Optional: `npx skills add tasalio/agent` adds the setup, debugging and instrumentation skills to
the project.
