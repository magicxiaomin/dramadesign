# Project Notes for Gemini CLI

## idart / Jira

- idart is Jira Data Center at `https://idart.mot.com`.
- The local Gemini CLI is configured with an `idart` MCP server:
  - Server file: `D:\tools\idart-mcp\server.js`
  - Gemini config: `C:\Users\humina\.gemini\settings.json`
  - Auth comes from the Windows user environment variable `IDART_TOKEN`.
- Do not ask the user to save the idart token into a local text file. The token is already available to the `idart` MCP server through the environment.
- Do not use `web_fetch` for protected idart pages unless explicitly asked. Prefer MCP tools from the `idart` server.

## Known Dashboard

- Dashboard ID: `89005`
- Dashboard name: `live translate dashboard`
- Dashboard URL: `https://idart.mot.com/secure/Dashboard.jspa?selectPageId=89005`
- Jira REST can read the dashboard metadata, but the dashboard gadget/filter details may not be exposed by REST. If `get_dashboard_issues` cannot discover filter IDs, ask the user for the dashboard gadget's saved filter ID or JQL.
- Known dashboard issue filter:
  - Filter ID: `382087`
  - Filter name: `ai translate DF open crs`
  - JQL: `labels in(AI_Translate_DF, U:AI_Translate) and status != closed ORDER BY createdDate DESC`
  - Current observed total: 33 open issues

## idart Analysis Workflow

1. Use `mcp_idart_get_dashboard_issues` with `dashboardId = "89005"`.
2. If no filter IDs are discoverable, use `mcp_idart_search_issues` with `filter = 382087`, unless the user gives a newer filter ID or JQL.
3. For prioritization, rank issues as P0/P1/P2/P3 using:
   - User or business impact
   - Blocking severity
   - Engineering complexity, lower complexity ranks higher when impact is comparable
   - Online/release risk
   - Strategic customer or project value
4. Output a compact table with issue key, summary, status, owner, priority, reason, risk, and recommended next action.
