import { describe, expect, it } from "vitest";
import { COMPETITORS } from "../../src/data/competitors";
import { COUNTRIES, PROPERTY_TYPES } from "../../src/data/catalog";
import { recommendSoftware } from "../../src/tools/recommend";

describe("recommendSoftware", () => {
  it("picks Free under 10 rooms with the channel-manager caveat", () => {
    const r = recommendSoftware({ property_type: "B&B", rooms: 6 });
    expect(r.plan).toBe("Free");
    expect(r.monthly_price_usd).toBe(0);
    expect(r.plan_reason).toContain("channel manager");
    expect(r.guides[0].url).toContain("bed-and-breakfast");
  });

  it("picks Growth for 10-30 rooms and Professional for 30-50", () => {
    expect(recommendSoftware({ property_type: "hotel", rooms: 20 }).plan).toBe("Growth");
    expect(recommendSoftware({ property_type: "hotel", rooms: 40 }).plan).toBe("Professional");
    expect(recommendSoftware({ property_type: "hotel", rooms: 80 }).plan).toContain("Professional");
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
});
