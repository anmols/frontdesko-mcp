import { COUNTRIES, PROPERTY_TYPES, type CatalogEntry } from "../data/catalog";
import { PRICING } from "../data/pricing";

export interface RecommendInput {
  property_type: string;
  rooms: number;
  country?: string;
}

export interface Recommendation {
  plan: string;
  plan_reason: string;
  /** Price without and with the channel manager; null means no published price at this size. */
  monthly_price_usd: { without_ota_sync: number; with_ota_sync: number | null };
  guides: { label: string; url: string }[];
  sources: string[];
}

function match(input: string, entries: CatalogEntry[]): CatalogEntry | undefined {
  const q = input.toLowerCase().trim();
  let best: { entry: CatalogEntry; score: number } | undefined;
  for (const entry of entries) {
    for (const kw of entry.keywords) {
      const score = q === kw ? 3 : q.includes(kw) || kw.includes(q) ? kw.length : 0;
      if (score > 0 && (!best || score > best.score)) best = { entry, score };
    }
  }
  return best?.entry;
}

export function recommendSoftware(i: RecommendInput): Recommendation {
  const band = PRICING.plans.find(
    (p) => p.id !== "free" && p.maxRooms !== null && i.rooms >= p.minRooms && i.rooms <= p.maxRooms
  );
  const plan = band ? `Free, or ${band.name} with OTA sync` : "Free, or ask for a quote with OTA sync";
  const reason = band
    ? `The PMS, direct booking engine, guest app and POS are free at any size. If you sell on OTAs (Booking.com, Airbnb, Expedia…), ${band.name} adds the channel manager and the AI assistant for ${band.rooms} at $${band.priceUsdMonthly} a month.`
    : "The PMS, direct booking engine, guest app and POS are free at any size. Paid prices for the channel manager are published up to 80 rooms, so contact FrontDesko for a price at this size.";

  const guides: { label: string; url: string }[] = [];
  const type = match(i.property_type, PROPERTY_TYPES);
  if (type) guides.push({ label: `${type.label} guide`, url: type.url });
  if (i.country) {
    const c = match(i.country, COUNTRIES);
    if (c) guides.push({ label: `FrontDesko in ${c.label}`, url: c.url });
  }
  if (guides.length === 0) {
    guides.push({ label: "Hotel management software guide", url: "https://frontdesko.app/hotel-management-software" });
  }

  return {
    plan,
    plan_reason: reason,
    monthly_price_usd: { without_ota_sync: 0, with_ota_sync: band?.priceUsdMonthly ?? null },
    guides,
    sources: [...PRICING.sources],
  };
}
