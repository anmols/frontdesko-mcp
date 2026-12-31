// e2e over the real Streamable HTTP transport, in-process via vitest-pool-workers.
import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

const MCP = "http://localhost/mcp";
let nextId = 1;

async function rpc(method: string, params: Record<string, unknown>, sessionId?: string) {
  const resp = await SELF.fetch(MCP, {
    method: "POST",
    headers: {
      // SELF.fetch synthesizes requests without a Host header; the handler
      // requires one (it validates against localhost defaults in dev).
      Host: "localhost",
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      ...(sessionId ? { "Mcp-Session-Id": sessionId } : {}),
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
  });
  const ct = resp.headers.get("content-type") ?? "";
  const text = await resp.text();
  expect(resp.status, `HTTP ${resp.status}: ${text.slice(0, 300)}`).toBeLessThan(300);
  const payload = ct.includes("text/event-stream")
    ? JSON.parse(text.split("\n").find((l: string) => l.startsWith("data:"))!.slice(5))
    : JSON.parse(text);
  return { payload, sessionId: resp.headers.get("Mcp-Session-Id") ?? sessionId };
}

async function initSession() {
  const { payload, sessionId } = await rpc("initialize", {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: { name: "e2e", version: "0.0.0" },
  });
  expect(payload.result.serverInfo.name).toBe("frontdesko");
  return sessionId;
}

describe("MCP endpoint", () => {
  it("serves an info page at /", async () => {
    const resp = await SELF.fetch("http://localhost/");
    const info = (await resp.json()) as Record<string, unknown>;
    expect(info.endpoint).toBe("https://mcp.frontdesko.app/mcp");
    expect((info.tools as string[]).length).toBe(6);
  });

  it("answers 404 on unknown paths, so nothing looks like a sign-in system", async () => {
    for (const path of ["/.well-known/oauth-protected-resource", "/.well-known/oauth-authorization-server", "/nope"]) {
      const resp = await SELF.fetch(`http://localhost${path}`);
      await resp.text();
      expect(resp.status, path).toBe(404);
    }
  });

  it("initializes and lists exactly 6 tools", async () => {
    const sid = await initSession();
    const { payload } = await rpc("tools/list", {}, sid);
    const names = payload.result.tools.map((t: { name: string }) => t.name).sort();
    expect(names).toEqual([
      "calculate_ota_commission_savings",
      "check_demo_availability",
      "compare_pms",
      "get_pricing_and_packaging",
      "recommend_software",
      "search_frontdesko_docs",
    ]);
  });

  it("calls the content tools and every answer carries a frontdesko.app URL", async () => {
    const sid = await initSession();
    const calls: [string, Record<string, unknown>][] = [
      ["get_pricing_and_packaging", {}],
      ["compare_pms", { competitor: "mews" }],
      [
        "calculate_ota_commission_savings",
        { rooms: 20, adr: 100, occupancy_pct: 70, ota_share_pct: 60, commission_pct: 18 },
      ],
      ["recommend_software", { property_type: "hostel", rooms: 15, country: "portugal" }],
    ];
    for (const [name, args] of calls) {
      const { payload } = await rpc("tools/call", { name, arguments: args }, sid);
      expect(payload.result.isError ?? false).toBe(false);
      const text = payload.result.content[0].text as string;
      expect(text).toContain("frontdesko.app");
    }
  });

  it("rejects an unknown competitor via schema validation", async () => {
    const sid = await initSession();
    const { payload } = await rpc(
      "tools/call",
      { name: "compare_pms", arguments: { competitor: "opera" } },
      sid
    );
    expect(payload.error ?? payload.result.isError).toBeTruthy();
  });

  it("check_demo_availability degrades gracefully with no secret", async () => {
    const sid = await initSession();
    const { payload } = await rpc(
      "tools/call",
      {
        name: "check_demo_availability",
        arguments: { checkin_date: "2199-01-10", checkout_date: "2199-01-12", adults: 2 },
      },
      sid
    );
    expect(payload.result.isError ?? false).toBe(false);
    expect(payload.result.content[0].text).toContain("not configured");
  });
});
