import { describe, expect, it } from "vitest";
import { calculateOtaCommissionSavings } from "../../src/tools/savings";

describe("calculateOtaCommissionSavings", () => {
  it("matches the site calculator's golden numbers", () => {
    // rooms=20, adr=100, occ=70, ota=60, comm=18 — verified against
    // frontdesko.app/ota-commission-calculator's published formula.
    const r = calculateOtaCommissionSavings({
      rooms: 20,
      adr: 100,
      occupancy_pct: 70,
      ota_share_pct: 60,
      commission_pct: 18,
    });
    expect(r.monthly_rooms_sold).toBe(420);
    expect(r.monthly_room_revenue).toBe(42_000);
    expect(r.monthly_ota_commission).toBe(4536);
    expect(r.annual_ota_commission).toBe(54_432);
    expect(r.recoverable_with_direct_bookings).toBeCloseTo(16_329.6, 2);
    expect(r.currency).toBe("USD");
    expect(r.source).toContain("frontdesko.app");
  });

  it("respects the currency override and states its assumptions", () => {
    const r = calculateOtaCommissionSavings({
      rooms: 10,
      adr: 3000,
      occupancy_pct: 50,
      ota_share_pct: 80,
      commission_pct: 20,
      currency: "INR",
    });
    expect(r.currency).toBe("INR");
    expect(r.assumptions.join(" ")).toContain("30%");
  });
});
