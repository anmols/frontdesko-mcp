import { describe, expect, it } from "vitest";
import { decodeHtmlEntities, parseLlmsFull, searchSections } from "../../src/lib/llms-full";
// @ts-expect-error vite raw import
import fixture from "../fixtures/llms-full.sample.txt?raw";

describe("parseLlmsFull", () => {
  it("splits the fixture into its 3 page sections with URLs", () => {
    const sections = parseLlmsFull(fixture);
    expect(sections).toHaveLength(3);
    expect(sections.map((s) => s.url)).toEqual([
      "https://frontdesko.app/pricing",
      "https://frontdesko.app/security",
      "https://frontdesko.app/channel-manager",
    ]);
  });

  it("decodes single- and double-encoded entities in titles", () => {
    const sections = parseLlmsFull(fixture);
    expect(sections[0].title).toBe("Hotel PMS Pricing | Frontdesko | Free Plan & Tiered Plans");
    expect(sections[1].title).toBe("Hotel Data Security & Compliance | SOC 2, GDPR | Frontdesko");
    expect(decodeHtmlEntities("&amp;amp;")).toBe("&");
  });
});

describe("searchSections", () => {
  const sections = parseLlmsFull(fixture);

  it("ranks the pricing page first for a pricing query", () => {
    const results = searchSections(sections, "pricing free plan");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].url).toBe("https://frontdesko.app/pricing");
    expect(results[0].excerpt.length).toBeLessThanOrEqual(401);
  });

  it("finds the channel manager page for an OTA sync query", () => {
    const results = searchSections(sections, "sync rates on Booking.com");
    expect(results[0].url).toBe("https://frontdesko.app/channel-manager");
  });

  it("returns nothing for gibberish", () => {
    expect(searchSections(sections, "zzqx qwerty")).toHaveLength(0);
  });
});
