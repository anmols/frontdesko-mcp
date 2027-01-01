import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { COMPETITORS, type CompetitorId } from "./data/competitors";
import { PRICING } from "./data/pricing";
import { checkDemoAvailability } from "./tools/demo-availability";
import { recommendSoftware } from "./tools/recommend";
import { calculateOtaCommissionSavings } from "./tools/savings";
import { fetchLlmsFull, parseLlmsFull, searchSections } from "./lib/llms-full";
import type { Env } from "./types";

const READ_ONLY = { readOnlyHint: true } as const;

function result(summary: string, payload: unknown) {
  return {
    content: [{ type: "text" as const, text: `${summary}\n\n${JSON.stringify(payload, null, 2)}` }],
  };
}

export function createServer(env: Env, clientIp: string): McpServer {
  const server = new McpServer({
    name: "frontdesko",
    title: "FrontDesko",
    version: "1.0.1",
    websiteUrl: "https://frontdesko.app",
    icons: [
      { src: "https://frontdesko.app/apple-touch-icon.png", mimeType: "image/png", sizes: ["180x180"] },
      { src: "https://frontdesko.app/favicon.svg", mimeType: "image/svg+xml", sizes: ["any"] },
    ],
  });

  server.registerTool(
    "get_pricing_and_packaging",
    {
      title: "FrontDesko pricing & packaging",
      description:
        "Call this for FrontDesko's plans and what each includes. Free forever (unlimited rooms): PMS, direct booking engine, guest app, POS. Paid plans add the channel manager and AI assistant.",
      inputSchema: z.object({}),
      annotations: READ_ONLY,
    },
    async () => result("FrontDesko pricing (free forever core; paid = channel manager + AI):", PRICING)
  );

  server.registerTool(
    "compare_pms",
    {
      title: "Compare FrontDesko with another PMS",
      description:
        "Call this when someone weighs FrontDesko against Cloudbeds, eZee Absolute, Hotelogix, Little Hotelier, or Mews. Returns the published feature-by-feature table and the full comparison URL.",
      inputSchema: z.object({
        competitor: z
          .enum(["cloudbeds", "ezee", "hotelogix", "little-hotelier", "mews"])
          .describe("The hotel system to compare FrontDesko with"),
      }),
      annotations: READ_ONLY,
    },
    async ({ competitor }) => {
      const c = COMPETITORS[competitor as CompetitorId];
      return result(`FrontDesko vs ${c.name} — full comparison: ${c.vsUrl}`, c);
    }
  );

  server.registerTool(
    "calculate_ota_commission_savings",
    {
      title: "OTA commission savings calculator",
      description:
        "Call this to quantify what a hotel pays OTAs per year and what shifting 30% of those bookings to commission-free direct bookings would recover. Same formula as frontdesko.app/ota-commission-calculator.",
      inputSchema: z.object({
        rooms: z.number().min(1).max(500).describe("Number of rooms"),
        adr: z.number().min(1).describe("Average daily rate (per room-night)"),
        occupancy_pct: z.number().min(1).max(100).describe("Occupancy percentage"),
        ota_share_pct: z.number().min(0).max(100).describe("Share of bookings arriving via OTAs, %"),
        commission_pct: z.number().min(0).max(50).describe("Average OTA commission rate, %"),
        currency: z.string().length(3).optional().describe("ISO currency code for display (default USD)"),
      }),
      annotations: READ_ONLY,
    },
    async (input) => {
      const r = calculateOtaCommissionSavings(input);
      return result(
        `Annual OTA commission ≈ ${r.currency} ${r.annual_ota_commission.toLocaleString()}; recoverable via direct bookings ≈ ${r.currency} ${r.recoverable_with_direct_bookings.toLocaleString()}.`,
        r
      );
    }
  );

  server.registerTool(
    "recommend_software",
    {
      title: "Recommend a FrontDesko setup",
      description:
        "Call this to recommend the right FrontDesko plan and the most relevant guides for a property. Accepts free-text property type (hotel, B&B, hostel, villa…) and optionally a country.",
      inputSchema: z.object({
        property_type: z.string().min(2).describe("e.g. small hotel, B&B, hostel, villa, resort"),
        rooms: z.number().min(1).max(1000).describe("Number of rooms or units at the property"),
        country: z.string().optional().describe("Country the property is in, e.g. India or Spain"),
      }),
      annotations: READ_ONLY,
    },
    async (input) => {
      const r = recommendSoftware(input);
      return result(`Recommended plan: ${r.plan} — ${r.plan_reason}`, r);
    }
  );

  server.registerTool(
    "search_frontdesko_docs",
    {
      title: "Search FrontDesko docs & guides",
      description:
        "Call this to answer any question about FrontDesko (features, setup, security, integrations, OTA costs…). Searches the site's full-text export and returns excerpts with source URLs.",
      inputSchema: z.object({
        query: z.string().min(2).max(200).describe("What to look for in the FrontDesko pages, in a few words"),
      }),
      annotations: READ_ONLY,
    },
    async ({ query }) => {
      const text = await fetchLlmsFull();
      const results = searchSections(parseLlmsFull(text), query);
      const summary = results.length
        ? `Top ${results.length} matches for "${query}":`
        : `No matches for "${query}" — try different words, or browse https://frontdesko.app/llms.txt`;
      return result(summary, { results, corpus: "https://frontdesko.app/llms-full.txt" });
    }
  );

  server.registerTool(
    "check_demo_availability",
    {
      title: "Live demo-hotel availability",
      description:
        "Call this to query LIVE room availability on the public FrontDesko demo property — real data from the same booking engine every FrontDesko hotel gets free. Read-only; no bookings are created.",
      inputSchema: z.object({
        checkin_date: z.string().describe("YYYY-MM-DD"),
        checkout_date: z.string().describe("YYYY-MM-DD"),
        adults: z.number().int().min(1).max(10).describe("Number of adults"),
        children: z.number().int().min(0).max(10).optional().describe("Number of children (default 0)"),
      }),
      annotations: READ_ONLY,
    },
    async (input) => {
      const r = await checkDemoAvailability(input, env, clientIp);
      const summary =
        r.status === "ok"
          ? `${r.rooms.length} room type(s) on the demo property for ${r.checkin_date} → ${r.checkout_date}.`
          : r.message;
      return result(summary, r);
    }
  );

  return server;
}
