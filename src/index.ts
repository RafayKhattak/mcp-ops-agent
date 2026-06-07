import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MOCK_DATA_DIR = path.join(__dirname, "..", "mock_data");

const server = new Server(
  {
    name: "mcp-ops-agent",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "get_webwork_status",
        description:
          "Retrieves the current daily logged hours and activity status for all developers on the team.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "get_sentry_issues",
        description:
          "Retrieves the current open, critical, and unresolved Sentry issues assigned to developers.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name } = request.params;

  if (name === "get_webwork_status") {
    try {
      const filePath = path.join(MOCK_DATA_DIR, "webwork.json");
      const raw = await fs.readFile(filePath, "utf-8");
      const data = JSON.parse(raw);
      return {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return {
        content: [{ type: "text", text: `Error: ${message}` }],
        isError: true,
      };
    }
  }

  if (name === "get_sentry_issues") {
    try {
      const filePath = path.join(MOCK_DATA_DIR, "sentry.json");
      const raw = await fs.readFile(filePath, "utf-8");
      const data = JSON.parse(raw);
      return {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return {
        content: [{ type: "text", text: `Error: ${message}` }],
        isError: true,
      };
    }
  }

  throw new Error("Tool not found");
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCP Ops Agent Server running on stdio");
}

main().catch(console.error);
