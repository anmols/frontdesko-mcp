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
        // Public, read-only, no sign-in or cookies: any web app may call it.
        // Without this, agents >= 0.39 refuses browser callers such as claude.ai.
        allowedOriginHostnames: "*",
      });
      return handler(request, env, ctx);
    }
    // Anything else is 404. Answering 200 on /.well-known/oauth-* made
    // directory checkers report that this open server needs a sign-in.
    if (url.pathname !== "/") {
      return Response.json({ error: "Not found", endpoint: INFO.endpoint }, { status: 404 });
    }
    return Response.json(INFO, {
      headers: { "Cache-Control": "public, max-age=3600" },
    });
  },
} satisfies ExportedHandler<Env>;
