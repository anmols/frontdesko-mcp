// The public address must stay open to AI apps that call from a web page.
import { SELF } from "cloudflare:test";
import { expect, it } from "vitest";

const body = JSON.stringify({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "e2e", version: "0.0.0" } },
});

it.each([undefined, "https://claude.ai", "https://chatgpt.com"])("answers on the public host, origin %s", async (origin) => {
  const resp = await SELF.fetch("https://mcp.frontdesko.app/mcp", {
    method: "POST",
    headers: {
      Host: "mcp.frontdesko.app",
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      ...(origin ? { Origin: origin } : {}),
    },
    body,
  });
  const text = await resp.text();
  expect(resp.status, text.slice(0, 300)).toBe(200);
  expect(text).toContain("frontdesko");
});
