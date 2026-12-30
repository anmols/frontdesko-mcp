import { describe, expect, it } from "vitest";
import { COMPETITORS } from "../../src/data/competitors";
import { PRICING } from "../../src/data/pricing";
import { COUNTRIES, PROPERTY_TYPES } from "../../src/data/catalog";
import { recommendSoftware } from "../../src/tools/recommend";

describe("recommendSoftware", () => {
  it("always offers the free plan and prices OTA sync by room band", () => {
    const price = (rooms: number) => recommendSoftware({ property_type: "hotel", rooms }).monthly_price_usd;
    for (const [rooms, usd] of [[1, 35], [10, 35], [11, 42], [30, 42], [31, 54], [50, 54], [51, 65], [80, 65]]) {
      expect(price(rooms)).toEqual({ without_ota_sync: 0, with_ota_sync: usd });
    }
  });

  it("names the plan and the channel manager", () => {
    const r = recommendSoftware({ property_type: "B&B", rooms: 6 });
    expect(r.plan).toContain("Mint");
    expect(r.plan_reason).toContain("channel manager");
    expect(r.guides[0].url).toContain("bed-and-breakfast");
  });

  it("gives no made-up price above 80 rooms", () => {
    const r = recommendSoftware({ property_type: "hotel", rooms: 81 });
    expect(r.monthly_price_usd.with_ota_sync).toBeNull();
    expect(r.plan_reason).toContain("contact FrontDesko");
  });

  it("adds a country guide when the country is covered", () => {
    const r = recommendSoftware({ property_type: "villa", rooms: 8, country: "Indonesia" });
    expect(r.guides.map((g) => g.url)).toContain("https://frontdesko.app/hotel-management-software-indonesia");
    expect(r.guides[0].url).toContain("villa");
  });

  it("falls back to the general guide for unknown types", () => {
    const r = recommendSoftware({ property_type: "zeppelin hangar", rooms: 12 });
    expect(r.guides[0].url).toBe("https://frontdesko.app/hotel-management-software");
  });
});

describe("data sanity", () => {
  it("has 5 competitors, each with rows and a vs URL", () => {
    const ids = Object.keys(COMPETITORS);
    expect(ids).toHaveLength(5);
    for (const id of ids) {
      const c = COMPETITORS[id as keyof typeof COMPETITORS];
      expect(c.rows.length).toBeGreaterThanOrEqual(11);
      expect(c.vsUrl).toBe(`https://frontdesko.app/frontdesko-vs-${id}`);
      expect(c.rows[0].feature).toBe("Starting price");
    }
  });

  it("catalog has 16 property types and 24 countries, all on frontdesko.app", () => {
    expect(PROPERTY_TYPES).toHaveLength(16);
    expect(COUNTRIES).toHaveLength(24);
    for (const e of [...PROPERTY_TYPES, ...COUNTRIES]) {
      expect(e.url).toMatch(/^https:\/\/frontdesko\.app\//);
    }
  });

  it("never repeats claims the site has retired", () => {
    const ours = JSON.stringify([
      PRICING,
      Object.values(COMPETITORS).map((c) => c.rows.map((r) => r.frontdesko)),
    ]);
    for (const claim of ["Growth", "Professional", "30 days", "CFDI", "M-Pesa", "Pix", "Business API", "40+", "~40 (", "Not offered natively"]) {
      expect(ours).not.toContain(claim);
    }
  });
});
