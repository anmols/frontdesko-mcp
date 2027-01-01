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
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "Custom quote (no published price)" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "30+ rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Mint plan and up, from $35/month)", competitor: "Yes" },
      { feature: "Booking engine bundled", frontdesko: "Yes (free plan)", competitor: "Yes" },
      { feature: "OTA channel count", frontdesko: "75+ (core OTAs + regional)", competitor: "450+ (Cloudbeds' own figure)" },
      { feature: "Payment gateways", frontdesko: "Stripe, Razorpay (UPI), Xendit, Midtrans, PayMongo, Yigim (your own account)", competitor: "Stripe, PayPal primary" },
      { feature: "Multi-currency", frontdesko: "One currency per hotel; guests can view prices in other currencies on the booking page", competitor: "Yes" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "Not published (ask in your quote)" },
      { feature: "Free trial", frontdesko: "Not needed — free forever", competitor: "Demo only" },
      { feature: "WhatsApp guest messaging", frontdesko: "WhatsApp contact link in the guest app (no automated WhatsApp yet)", competitor: "Via add-on integration" },
      { feature: "Support depth", frontdesko: "Email, WhatsApp, phone and live chat on every plan, 9 AM-9 PM India time (not 24/7)", competitor: "24/7 chat, phone on enterprise" },
    ]
  },
  "ezee": {
    name: "eZee Absolute",
    vsUrl: "https://frontdesko.app/frontdesko-vs-ezee",
    summary:
      "eZee Absolute — now marketed globally as Yanolja Cloud Solution after Yanolja's 2019 acquisition — is the dominant incumbent PMS for small-to-mid independent hotels across India, Southeast Asia, and the Middle East. It's been in market since 2005, has one of the largest install bases of any independent-hotel PMS in the region, and ships a genuinely full product suite: PMS, channel manager (eZee Centrix, 130+ OTA connections), booking engine, revenue management, and a native POS module.",
    rows: [
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "₹7,200/mo (Essential, 1-5 rooms; PMS + channel manager + booking engine)" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "10-150+ rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Mint plan and up, from $35/month)", competitor: "Yes (from Essential, the entry plan)" },
      { feature: "Booking engine bundled", frontdesko: "Yes (free plan)", competitor: "Yes (from Essential, the entry plan)" },
      { feature: "Channel network size", frontdesko: "75+ (core OTAs + regional)", competitor: "eZee Centrix — 130+ OTAs" },
      { feature: "POS / F&B module", frontdesko: "Yes, free (unlimited rooms)", competitor: "Yes (add-on, ₹4,500 per outlet/month)" },
      { feature: "Payment gateways", frontdesko: "Stripe, Razorpay (UPI), Xendit, Midtrans, PayMongo, Yigim (your own account)", competitor: "UPI, Razorpay (India-strong; thinner in LatAm/Africa)" },
      { feature: "Years in market", frontdesko: "Since 2024", competitor: "Since 2005 (20+ years)" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "Not stated on its pricing page" },
      { feature: "Free trial", frontdesko: "Not needed — free forever", competitor: "Not mentioned on its pricing page" },
      { feature: "Best-known-for", frontdesko: "Flat pricing, modern UX, fast onboarding", competitor: "Feature breadth, channel reach, install base" },
    ]
  },
  "hotelogix": {
    name: "Hotelogix",
    vsUrl: "https://frontdesko.app/frontdesko-vs-hotelogix",
    summary:
      "Hotelogix is an India-origin cloud PMS in market since 2008, now headquartered in Singapore with offices across India, the US, UAE, Thailand, and the Philippines. It's built up an estimated 10,000+ property install base across 100+ countries, with genuinely deep India-market fit: GST invoicing, native MakeMyTrip and Goibibo support, and pricing tiers designed around Indian independent hotels and budget properties.",
    rows: [
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "$4.99/month × rooms (Premium, minimum $90/month, billed monthly); its own calculator, checked 1 January 2027" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "1-100 rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Mint plan and up, from $35/month), no interface picking", competitor: "One of the interfaces you pick: any 3 in Premium Plus ($7.99/month × rooms, minimum $135), any 6 in Platinum" },
      { feature: "Booking engine bundled", frontdesko: "Yes (free plan)", competitor: "Yes, in every plan; the payment gateway is a separate interface" },
      { feature: "Channel network size", frontdesko: "75+ (core OTAs + regional)", competitor: "100+ OTAs (vendor-reported, varies by market)" },
      { feature: "India OTA support", frontdesko: "MakeMyTrip, Goibibo, plus GST invoicing", competitor: "MakeMyTrip, Goibibo, GST invoicing (deep, native focus)" },
      { feature: "POS module", frontdesko: "Yes, free (unlimited rooms)", competitor: "Yes, in every plan" },
      { feature: "Years in market", frontdesko: "Since 2024", competitor: "Since 2008 (18+ years)" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "Basic setup included; custom training or setup costs extra" },
      { feature: "Free trial", frontdesko: "No trial: the PMS is free forever", competitor: "15 days" },
    ]
  },
  "little-hotelier": {
    name: "Little Hotelier",
    vsUrl: "https://frontdesko.app/frontdesko-vs-little-hotelier",
    summary:
      "Both target the same customer — independent B&Bs, guesthouses, inns, and small hotels — which makes this the closest comparison in this series. The split is mostly about channel breadth versus price.",
    rows: [
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "$179/mo (Pro, 2-5 rooms, excl. tax)" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "Up to ~30 rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Mint plan and up, from $35/month)", competitor: "Yes (Pro, its only plan)" },
      { feature: "Booking engine bundled", frontdesko: "Yes (free plan)", competitor: "Yes (Pro, its only plan)" },
      { feature: "Channel network size", frontdesko: "75+ (core OTAs + regional)", competitor: "SiteMinder network — hundreds globally" },
      { feature: "Payment gateways", frontdesko: "Stripe, Razorpay (UPI), Xendit, Midtrans, PayMongo, Yigim (your own account)", competitor: "Card payments (Adyen-backed), limited regional rails" },
      { feature: "Booking / transaction fees", frontdesko: "None", competitor: "Variable booking fees on Hotel Metasearch and Channels Plus add-ons; payment transaction fees" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "Not stated on its pricing page" },
      { feature: "Free trial", frontdesko: "Not needed — free forever", competitor: "30 days to 3 months free (page shows both); payment details required" },
      { feature: "WhatsApp guest messaging", frontdesko: "WhatsApp contact link in the guest app (no automated WhatsApp yet)", competitor: "Via Guest Engagement add-on" },
      { feature: "Best-known-for", frontdesko: "Predictable flat pricing, regional depth", competitor: "SiteMinder's global channel network, brand trust" },
    ]
  },
  "mews": {
    name: "Mews",
    vsUrl: "https://frontdesko.app/frontdesko-vs-mews",
    summary:
      "Both are modern, well-built products. The split is mostly about size, budget, and geography.",
    rows: [
      { feature: "Starting price", frontdesko: "Free forever (unlimited rooms, PMS)", competitor: "No published price (quote only; priced per room)" },
      { feature: "Best fit room count", frontdesko: "1-50 rooms", competitor: "40-500+ rooms" },
      { feature: "PMS included", frontdesko: "Yes", competitor: "Yes (base module)" },
      { feature: "Channel manager bundled", frontdesko: "Yes (Mint plan and up, from $35/month)", competitor: "Included in Mews Pro (400-channel distribution network); not stated for Core" },
      { feature: "Booking engine bundled", frontdesko: "Yes (free plan)", competitor: "Included in Mews Pro; not stated for Core" },
      { feature: "Third-party marketplace", frontdesko: "No marketplace; built-in booking site, payment gateway and door lock connections", competitor: "1,000+ apps in Marketplace" },
      { feature: "Payment gateways", frontdesko: "Stripe, Razorpay (UPI), Xendit, Midtrans, PayMongo, Yigim (your own account)", competitor: "Mews Payments (Stripe-backed)" },
      { feature: "Multi-property / chain", frontdesko: "One sign-in for several properties, each run separately; no group dashboard or combined report", competitor: "Mews Chain (unlimited)" },
      { feature: "Setup fee", frontdesko: "$0", competitor: "Not stated on its pricing page" },
      { feature: "Free trial", frontdesko: "No trial: the PMS is free forever", competitor: "Not mentioned on its pricing page" },
      { feature: "WhatsApp guest messaging", frontdesko: "WhatsApp contact link in the guest app (no automated WhatsApp yet)", competitor: "Via Marketplace integration" },
      { feature: "Best-known-for", frontdesko: "Predictable flat pricing, regional depth", competitor: "Best-in-class UX, open platform" },
    ]
  },
};
