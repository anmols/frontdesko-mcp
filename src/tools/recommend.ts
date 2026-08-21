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
  monthly_price_usd: number | null;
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
  let plan: string;
  let reason: string;
  let price: number | null;
  if (i.rooms > 50) {
    plan = "Professional (talk to us)";
    reason = "Above 50 rooms — Professional covers it, but contact FrontDesko for a fit check at this size.";
    price = 54;
  } else if (i.rooms > 30) {
    plan = "Professional";
    reason = "30–50 rooms: Professional adds advanced analytics, multi-property support and API access on top of the channel manager + AI assistant.";
    price = 54;
  } else if (i.rooms >= 10) {
    plan = "Growth";
    reason = "10–30 rooms: Growth adds the channel manager (OTA sync) and the Ask FrontDesko AI assistant to everything in Free.";
    price = 42;
  } else {
    plan = "Free";
    reason = "Under 10 rooms: the free plan (PMS, direct booking engine, guest app, POS — unlimited rooms, free forever) is usually enough. Add Growth only when OTA volume justifies a channel manager.";
    price = 0;
  }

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
    monthly_price_usd: price,
    guides,
    sources: [...PRICING.sources],
  };
}
