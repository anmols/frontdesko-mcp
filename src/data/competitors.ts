// Comparison data transcribed from frontdesko.app's published vs-pages.
// Source of truth: https://frontdesko.app/frontdesko-vs-<competitor> — keep in sync
// via `npm run check-urls`. Competitor figures reflect public information as noted
// on each page.

export type CompetitorId =
  | "cloudbeds"
  | "ezee"
  | "hotelogix"
  | "little-hotelier"
  | "mews";

export interface ComparisonRow {
  feature: string;
  frontdesko: string;
  competitor: string;
}

export interface CompetitorComparison {
  name: string;
  vsUrl: string;
  summary: string;
  rows: ComparisonRow[];
}

export const COMPETITORS: Record<CompetitorId, CompetitorComparison> = {
  "cloudbeds": {
    name: "Cloudbeds",
    vsUrl: "https://frontdesko.app/frontdesko-vs-cloudbeds",
    summary:
      "Both are real products serving real markets. The split is mostly about size and budget.",
    rows: [
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "Custom quote (~$300+/mo)" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "30+ rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Growth plan +)", competitor: "Yes" },
      { feature: "Booking engine bundled", frontdesko: "Yes (Growth plan +)", competitor: "Yes" },
      { feature: "OTA channel count", frontdesko: "40+ (core OTAs + regional)", competitor: "300+ (broadest in segment)" },
      { feature: "Regional payment rails", frontdesko: "UPI, Razorpay, Pix, M-Pesa, CFDI", competitor: "Stripe, PayPal primary" },
      { feature: "Multi-currency", frontdesko: "23 currencies native", competitor: "Yes" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "$0-2,000 (varies)" },
      { feature: "Free trial", frontdesko: "30 days (no card)", competitor: "Demo only" },
      { feature: "WhatsApp guest messaging", frontdesko: "Native (Business API)", competitor: "Via add-on integration" },
      { feature: "Support depth", frontdesko: "Chat + email (free tier), priority + phone (paid)", competitor: "24/7 chat, phone on enterprise" },
    ]
  },
  "ezee": {
    name: "eZee Absolute",
    vsUrl: "https://frontdesko.app/frontdesko-vs-ezee",
    summary:
      "eZee Absolute — now marketed globally as Yanolja Cloud Solution after Yanolja's 2019 acquisition — is the dominant incumbent PMS for small-to-mid independent hotels across India, Southeast Asia, and the Middle East. It's been in market since 2005, has one of the largest install bases of any independent-hotel PMS in the region, and ships a genuinely full product suite: PMS, channel manager (eZee Centrix, 130+ OTA connections), booking engine, revenue management, and a native POS module.",
    rows: [
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "~₹2,250/mo ($27) PMS-only (Classic)" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "10-150+ rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Growth plan +)", competitor: "Yes (Star / Champion tier)" },
      { feature: "Booking engine bundled", frontdesko: "Yes (Growth plan +)", competitor: "Yes (Elite / Champion tier)" },
      { feature: "Channel network size", frontdesko: "~40 (core OTAs + regional)", competitor: "eZee Centrix — 130+ OTAs" },
      { feature: "POS / F&B module", frontdesko: "Not offered natively", competitor: "Yes (native, add-on cost)" },
      { feature: "Regional payment rails", frontdesko: "UPI, Razorpay, Pix, M-Pesa, CFDI", competitor: "UPI, Razorpay (India-strong; thinner in LatAm/Africa)" },
      { feature: "Years in market", frontdesko: "Since 2023", competitor: "Since 2005 (20+ years)" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "$0 self-serve; varies for assisted setup" },
      { feature: "Free trial", frontdesko: "30 days (no card)", competitor: "14 days (no card)" },
      { feature: "Best-known-for", frontdesko: "Flat pricing, modern UX, fast onboarding", competitor: "Feature breadth, channel reach, install base" },
    ]
  },
  "hotelogix": {
    name: "Hotelogix",
    vsUrl: "https://frontdesko.app/frontdesko-vs-hotelogix",
    summary:
      "Hotelogix is an India-origin cloud PMS in market since 2008, now headquartered in Singapore with offices across India, the US, UAE, Thailand, and the Philippines. It's built up an estimated 10,000+ property install base across 100+ countries, with genuinely deep India-market fit: GST-compliant invoicing, native MakeMyTrip and Goibibo support, and pricing tiers designed around Indian independent hotels and budget properties.",
    rows: [
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "Free (Freemium, no channel manager/payments)" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "1-100 rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Growth plan +), no interface picking", competitor: "Not standard — pick as 1 of 3 interfaces (Premium Plus) or add-on" },
      { feature: "Booking engine bundled", frontdesko: "Yes (Growth plan +)", competitor: "Yes (Premium tier +, with payments)" },
      { feature: "Channel network size", frontdesko: "~40 (core OTAs + regional)", competitor: "100+ OTAs (vendor-reported, varies by market)" },
      { feature: "India OTA support", frontdesko: "MakeMyTrip, Goibibo, plus GST invoicing", competitor: "MakeMyTrip, Goibibo, GST invoicing (deep, native focus)" },
      { feature: "POS module", frontdesko: "Not offered natively", competitor: "Yes, included from Freemium tier" },
      { feature: "Years in market", frontdesko: "Since 2023", competitor: "Since 2008 (18+ years)" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "$0 self-serve; interface add-ons billed separately" },
      { feature: "Free trial", frontdesko: "30 days (no card)", competitor: "15 days" },
    ]
  },
  "little-hotelier": {
    name: "Little Hotelier",
    vsUrl: "https://frontdesko.app/frontdesko-vs-little-hotelier",
    summary:
      "Both target the same customer — independent B&Bs, guesthouses, inns, and small hotels — which makes this the closest comparison in this series. The split is mostly about channel breadth versus price.",
    rows: [
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "~$29/mo (Basics) + 1% booking fee" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "Up to ~30 rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Growth plan +)", competitor: "Yes (Pro plan +)" },
      { feature: "Booking engine bundled", frontdesko: "Yes (Growth plan +)", competitor: "Yes (Pro plan +)" },
      { feature: "Channel network size", frontdesko: "~40 (core OTAs + regional)", competitor: "SiteMinder network — hundreds globally" },
      { feature: "Regional payment rails", frontdesko: "UPI, Razorpay, Pix, M-Pesa, CFDI", competitor: "Card payments (Adyen-backed), limited regional rails" },
      { feature: "Booking / transaction fees", frontdesko: "None", competitor: "Variable booking fee on some tiers" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "$0 self-onboarded; fee for assisted setup" },
      { feature: "Free trial", frontdesko: "30 days (no card)", competitor: "30 days" },
      { feature: "WhatsApp guest messaging", frontdesko: "Native (Business API)", competitor: "Via Guest Engagement add-on" },
      { feature: "Best-known-for", frontdesko: "Predictable flat pricing, regional depth", competitor: "SiteMinder's global channel network, brand trust" },
    ]
  },
  "mews": {
    name: "Mews",
    vsUrl: "https://frontdesko.app/frontdesko-vs-mews",
    summary:
      "Both are modern, well-built products. The split is mostly about size, budget, and geography.",
    rows: [
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "€5-8/room/mo (base PMS only)" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "40-500+ rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes (base module)" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Growth plan +)", competitor: "Paid add-on" },
      { feature: "Booking engine bundled", frontdesko: "Yes (Growth plan +)", competitor: "Paid add-on" },
      { feature: "Third-party marketplace", frontdesko: "Curated ~40 integrations", competitor: "1,000+ apps in Marketplace" },
      { feature: "Regional payment rails", frontdesko: "UPI, Razorpay, Pix, M-Pesa, CFDI", competitor: "Mews Payments (Stripe-backed)" },
      { feature: "Multi-property / chain", frontdesko: "Yes (up to ~20)", competitor: "Mews Chain (unlimited)" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "€500-3,000 (varies)" },
      { feature: "Free trial", frontdesko: "30 days (no card)", competitor: "Demo only" },
      { feature: "WhatsApp guest messaging", frontdesko: "Native (Business API)", competitor: "Via Marketplace integration" },
      { feature: "Best-known-for", frontdesko: "Predictable flat pricing, regional depth", competitor: "Best-in-class UX, open platform" },
    ]
  },
};
