import { createMcpHandler } from "agents/mcp/server";
import { createServer } from "./server";
import type { Env } from "./types";

const INFO = {
  name: "FrontDesko MCP server",
  description:
    "Public Model Context Protocol server for FrontDesko — the simple, free, modern hotel PMS for independent hotels (PMS, direct booking engine, guest app, POS free forever; channel manager + AI assistant on paid plans).",
  endpoint: "https://mcp.frontdesko.app/mcp",
  transport: "streamable-http",
  auth: "none",
  tools: [
    "get_pricing_and_packaging",
    "compare_pms",
    "calculate_ota_commission_savings",
    "recommend_software",
    "search_frontdesko_docs",
    "check_demo_availability",
  ],
  website: "https://frontdesko.app",
  source: "https://github.com/anmols/frontdesko-mcp",
};

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/mcp") {
      const clientIp = request.headers.get("CF-Connecting-IP") ?? "local";
      // No allowedHostnames override: localhost gets matching defaults in dev,
      // and in production Cloudflare routes only mcp.frontdesko.app here.
      const handler = createMcpHandler(() => createServer(env, clientIp), {
        route: "/mcp",
      });
      return handler(request, env, ctx);
    }
    return Response.json(INFO, {
      headers: { "Cache-Control": "public, max-age=3600" },
    });
  },
} satisfies ExportedHandler<Env>;
