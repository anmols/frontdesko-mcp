import { describe, expect, it } from "vitest";
import { checkDemoAvailability, mapRooms, validateAvailabilityInput } from "../../src/tools/demo-availability";

const NOW = new Date("2026-09-01T12:00:00Z");

describe("validateAvailabilityInput", () => {
  const base = { checkin_date: "2026-09-10", checkout_date: "2026-09-12", adults: 2 };
  it("accepts a sane future stay", () => {
    expect(validateAvailabilityInput(base, NOW)).toBeNull();
  });
  it("rejects malformed and past dates, inverted ranges, long stays", () => {
    expect(validateAvailabilityInput({ ...base, checkin_date: "10-09-2026" }, NOW)).toContain("YYYY-MM-DD");
    expect(validateAvailabilityInput({ ...base, checkin_date: "2026-08-01" }, NOW)).toContain("past");
    expect(validateAvailabilityInput({ ...base, checkout_date: "2026-09-10" }, NOW)).toContain("after");
    expect(validateAvailabilityInput({ ...base, checkout_date: "2026-10-15" }, NOW)).toContain("capped");
    expect(validateAvailabilityInput({ ...base, adults: 0 }, NOW)).toContain("adults");
  });
});

describe("mapRooms", () => {
  it("whitelists fields and tolerates shape variants", () => {
    const rooms = mapRooms({
      rooms: [
        { name: "Deluxe", max_occupancy: 3, rate: "120.50", currency: "USD", api_key: "LEAK", internal_id: 99 },
        { room_type: "Suite", capacity: 4, price_per_night: 210, is_available: false },
      ],
    });
    expect(rooms).toHaveLength(2);
    expect(rooms[0]).toEqual({ room_type: "Deluxe", max_occupancy: 3, nightly_rate: 120.5, currency: "USD", available: true });
    expect(rooms[1].available).toBe(false);
    expect(JSON.stringify(rooms)).not.toContain("LEAK");
  });

  it("handles the live API's nested room_type shape", () => {
    // Mirrors api.staydesko.com/api/booking-engine/availability/ responses.
    const rooms = mapRooms({
      available_rooms: [
        {
          room_type: { id: 1, name: "Deluxe King", max_occupancy: 3, description: "x" },
          available: true,
          available_rooms: 5,
          price_per_night: 129.0,
          total_price: 258.0,
          currency: "USD",
          rate_plan: { id: 9, name: "Flexible" },
        },
      ],
    });
    expect(rooms).toEqual([
      { room_type: "Deluxe King", max_occupancy: 3, nightly_rate: 129, currency: "USD", available: true },
    ]);
  });
});

describe("checkDemoAvailability without a configured secret", () => {
  it("returns a friendly non-error result", async () => {
    const r = await checkDemoAvailability(
      { checkin_date: "2026-09-10", checkout_date: "2026-09-12", adults: 2 },
      {},
      "1.2.3.4"
    );
    expect(r.status).toBe("not_configured");
    if (r.status === "not_configured") expect(r.see).toContain("frontdesko.app");
  });

  it("rate-limits before anything else when the limiter denies", async () => {
    const r = await checkDemoAvailability(
      { checkin_date: "2026-09-10", checkout_date: "2026-09-12", adults: 2 },
      { DEMO_RATE_LIMITER: { limit: async () => ({ success: false }) } },
      "1.2.3.4"
    );
    expect(r.status).toBe("rate_limited");
  });
});
