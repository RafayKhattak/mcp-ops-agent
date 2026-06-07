# MCP Ops Agent ⚙️

**Automated Agency Operations via Claude MCP**

## 📺 Demo Video



https://github.com/user-attachments/assets/2c5137a8-631f-4c06-82e5-ca914393a88a






## Overview

A custom Model Context Protocol (MCP) server that connects Claude directly to WebWork (time tracking) and Sentry (error tracking). This tool allows Claude to autonomously generate real-time engineering health reports, cross-reference developer activity with open production bugs, and surface operational bottlenecks without manual project management.

## The Problem It Solves

- **Eliminates Manual Reporting:** Replaces daily, manual syncs by allowing CLI-based natural language queries of team health.
- **Surfaces Loose Accountability:** Automatically cross-references developer time-logs with assigned critical infrastructure issues.
- **Removes the PM Bottleneck:** Shifts ops management from "chasing people down" to automated, data-backed alerting.

## Architecture

- **Language:** TypeScript / Node.js (ES Modules)
- **Protocol:** `@modelcontextprotocol/sdk` (StdioServerTransport)
- **Data Sources:** Local simulated JSON APIs mapping to WebWork and Sentry.

## Tools Exposed

- `get_webwork_status` — Retrieves the current daily logged hours, activity status, and last active timestamp for all developers on the team.
- `get_sentry_issues` — Retrieves Sentry issues assigned to developers, including severity, status, and project.

## Simulated Claude CLI Execution

**Prompt:**

```text
> Claude, run a cross-reference on team hours today against open Sentry issues. Identify any immediate operational risks.
```

**Claude's Response:**

> 🚨 **Critical Operational Risk Identified:**
>
> **Marcus Rivera** is severely behind on hours (**1.25 hours logged today**, status: `behind`, last active at 09:15 AM).
> However, he is currently assigned to **SENTRY-1087** (`Database connection pool exhausted — max connections reached` on the `billing-api`), which is marked as **CRITICAL** and **UNRESOLVED**.
>
> *Recommendation:* Immediate intervention required. Reassign SENTRY-1087 to **Priya Patel** (7 hours logged, currently active, and her critical issue SENTRY-0991 is already resolved) to prevent billing-api downtime.
>
> **Secondary Warning:**
> **James Okafor** has 0 hours logged today (status: `offline`) and has an unresolved memory leak issue (**SENTRY-1103**) in the `analytics-worker`.
>
> **Healthy:**
> - **Sarah Chen:** 6.5 hours (Active) — 1 minor warning unresolved.
> - **Priya Patel:** 7.0 hours (Active) — Clear of critical issues.

## Local Setup (Testing via Claude Desktop / CLI)

1. **Install Dependencies:**

   ```bash
   npm install
   ```

2. **Build the Server:**

   ```bash
   npm run build
   ```

3. **Configure Claude Desktop:**

   Add the following to your `claude_desktop_config.json`:

   ```json
   {
     "mcpServers": {
       "ops-agent": {
         "command": "node",
         "args": ["/absolute/path/to/mcp-ops-agent/build/index.js"]
       }
     }
   }
   ```

   On Windows, use a full path with forward slashes, for example:

   ```json
   "args": ["D:/Codebase/mcp-ops-agent/build/index.js"]
   ```
