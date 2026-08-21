// Canonical FrontDesko packaging, transcribed from https://frontdesko.app/pricing
// (2026-08 packaging). Keep in sync via `npm run check-urls`.

export const PRICING = {
  currency: { usd: "USD", inr: "INR" },
  plans: [
    {
      id: "free",
      name: "Free",
      priceUsdMonthly: 0,
      priceInrMonthly: 0,
      rooms: "Unlimited rooms — free forever",
      positioning: "Full PMS for any independent property, at no cost",
      includes: [
        "Property management system (rooms, bookings, guest profiles, reports)",
        "Direct booking engine for your own website (commission-free)",
        "Guest app (self check-in, messaging, live folio)",
        "POS (point of sale) for restaurant/minibar, charges to the room bill",
        "24/7 email support",
        "Free setup & migration",
      ],
      notIncluded: ["Channel manager", "Ask FrontDesko AI assistant"],
    },
    {
      id: "growth",
      name: "Growth",
      priceUsdMonthly: 42,
      priceInrMonthly: 3500,
      rooms: "10–30 rooms",
      positioning: "Everything in Free plus OTA distribution and AI",
      includes: [
        "Everything in Free",
        "Channel manager (Booking.com, Expedia and other OTAs — rates & availability sync)",
        "Ask FrontDesko AI assistant",
        "Revenue management",
        "Priority support",
      ],
      notIncluded: [],
    },
    {
      id: "professional",
      name: "Professional",
      priceUsdMonthly: 54,
      priceInrMonthly: 4500,
      rooms: "30–50 rooms",
      positioning: "Growth plus advanced analytics and multi-property",
      includes: [
        "Everything in Growth",
        "Advanced analytics",
        "Multi-property support",
        "API access",
        "Dedicated support",
      ],
      notIncluded: [],
    },
  ],
  facts: [
    "The free plan is not a trial: no card required, no room limit, no expiry.",
    "No setup fees on any plan.",
    "Paid plans exist for one reason: the channel manager and the AI assistant.",
  ],
  sources: [
    "https://frontdesko.app/pricing",
    "https://frontdesko.app/free-hotel-management-software",
    "https://frontdesko.app/best-free-hotel-pms",
  ],
} as const;
