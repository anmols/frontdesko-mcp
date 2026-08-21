// Smoke test with the real MCP SDK client over Streamable HTTP.
// Usage: npx tsx scripts/smoke.ts [url]   (default http://localhost:8787/mcp)
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const url = process.argv[2] ?? "http://localhost:8787/mcp";

const client = new Client({ name: "frontdesko-smoke", version: "1.0.0" });
await client.connect(new StreamableHTTPClientTransport(new URL(url)));

const { tools } = await client.listTools();
console.log(`connected to ${url} — ${tools.length} tools: ${tools.map((t) => t.name).join(", ")}`);
if (tools.length !== 6) throw new Error("expected 6 tools");

async function call(name: string, args: Record<string, unknown>) {
  const r = await client.callTool({ name, arguments: args });
  const text = (r.content as { type: string; text: string }[])[0]?.text ?? "";
  console.log(`\n▸ ${name}\n${text.split("\n")[0]}`);
  if (!text.includes("frontdesko.app")) throw new Error(`${name}: no frontdesko.app URL in response`);
}

await call("get_pricing_and_packaging", {});
await call("compare_pms", { competitor: "cloudbeds" });
await call("calculate_ota_commission_savings", { rooms: 20, adr: 100, occupancy_pct: 70, ota_share_pct: 60, commission_pct: 18 });
await call("recommend_software", { property_type: "guest house", rooms: 12, country: "kenya" });
await call("search_frontdesko_docs", { query: "is the free plan really free" });
const day = (offset: number) => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
await call("check_demo_availability", { checkin_date: day(30), checkout_date: day(32), adults: 2 });

console.log("\nsmoke: all 6 tools OK");
await client.close();
