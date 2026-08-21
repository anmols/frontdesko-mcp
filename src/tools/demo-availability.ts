import type { Env } from "../types";

// Live read-only call against FrontDesko's public booking-engine API, pointed at
// a dedicated DEMO property. The api_key is a Worker secret and is scrubbed from
// every path that could reach a caller.

const AVAILABILITY_URL = "https://api.staydesko.com/api/booking-engine/availability/";
const MAX_NIGHTS = 30;

export interface AvailabilityInput {
  checkin_date: string;
  checkout_date: string;
  adults: number;
  children?: number;
}

export type AvailabilityResult =
  | { status: "not_configured"; message: string; see: string }
  | { status: "rate_limited"; message: string }
  | { status: "invalid"; message: string }
  | {
      status: "ok";
      checkin_date: string;
      checkout_date: string;
      nights: number;
      rooms: RoomOffer[];
      note: string;
      book_a_demo: string;
    }
  | { status: "upstream_error"; message: string };

export interface RoomOffer {
  room_type: string;
  max_occupancy: number | null;
  nightly_rate: number | null;
  currency: string | null;
  available: boolean;
}

function parseDate(s: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = new Date(s + "T00:00:00Z");
  return Number.isNaN(d.getTime()) ? null : d;
}

export function validateAvailabilityInput(i: AvailabilityInput, now: Date): string | null {
  const checkin = parseDate(i.checkin_date);
  const checkout = parseDate(i.checkout_date);
  if (!checkin || !checkout) return "Dates must be YYYY-MM-DD.";
  const today = new Date(now.toISOString().slice(0, 10) + "T00:00:00Z");
  if (checkin < today) return "checkin_date cannot be in the past.";
  if (checkout <= checkin) return "checkout_date must be after checkin_date.";
  const nights = (checkout.getTime() - checkin.getTime()) / 86_400_000;
  if (nights > MAX_NIGHTS) return `Stays are capped at ${MAX_NIGHTS} nights for the demo.`;
  if (i.adults < 1 || i.adults > 10) return "adults must be between 1 and 10.";
  return null;
}

/** Whitelist-map the upstream response; never pass it through raw. */
export function mapRooms(payload: unknown): RoomOffer[] {
  const rooms: RoomOffer[] = [];
  const data = payload as Record<string, unknown>;
  const list =
    (Array.isArray(data?.rooms) && data.rooms) ||
    (Array.isArray(data?.room_types) && data.room_types) ||
    (Array.isArray(data?.data) && data.data) ||
    (Array.isArray(data?.available_rooms) && data.available_rooms) ||
    [];
  for (const item of list as Record<string, unknown>[]) {
    if (typeof item !== "object" || item === null) continue;
    const num = (v: unknown): number | null =>
      typeof v === "number" ? v : typeof v === "string" && v !== "" && !Number.isNaN(Number(v)) ? Number(v) : null;
    // The live API nests the type: { room_type: { name, max_occupancy, … }, price_per_night, … }
    const nested = (typeof item.room_type === "object" && item.room_type !== null
      ? item.room_type
      : {}) as Record<string, unknown>;
    rooms.push({
      room_type: String(nested.name ?? item.name ?? (typeof item.room_type === "string" ? item.room_type : null) ?? item.title ?? "Room"),
      max_occupancy: num(nested.max_occupancy ?? item.max_occupancy ?? item.max_guests ?? item.capacity),
      nightly_rate: num(item.price_per_night ?? item.rate ?? item.price ?? item.base_rate),
      currency: typeof item.currency === "string" ? item.currency : null,
      available: item.available !== false && item.is_available !== false,
    });
  }
  return rooms;
}

export async function checkDemoAvailability(i: AvailabilityInput, env: Env, clientIp: string): Promise<AvailabilityResult> {
  if (env.DEMO_RATE_LIMITER) {
    const { success } = await env.DEMO_RATE_LIMITER.limit({ key: clientIp });
    if (!success) {
      return { status: "rate_limited", message: "Demo availability is limited to 10 requests per minute per caller. Try again shortly." };
    }
  }

  if (!env.DEMO_API_KEY) {
    return {
      status: "not_configured",
      message: "The live demo property is not configured yet. The content tools work now; live availability is coming.",
      see: "https://frontdesko.app/demo",
    };
  }

  const invalid = validateAvailabilityInput(i, new Date());
  if (invalid) return { status: "invalid", message: invalid };

  const url = new URL(AVAILABILITY_URL);
  url.searchParams.set("api_key", env.DEMO_API_KEY);
  url.searchParams.set("checkin_date", i.checkin_date);
  url.searchParams.set("checkout_date", i.checkout_date);
  url.searchParams.set("adults", String(i.adults));
  url.searchParams.set("children", String(i.children ?? 0));

  try {
    const resp = await fetch(url.toString(), { signal: AbortSignal.timeout(8000) });
    if (!resp.ok) {
      return { status: "upstream_error", message: `Demo backend responded with HTTP ${resp.status}. Try again later.` };
    }
    const payload = (await resp.json()) as unknown;
    const nights = Math.round(
      (new Date(i.checkout_date).getTime() - new Date(i.checkin_date).getTime()) / 86_400_000
    );
    return {
      status: "ok",
      checkin_date: i.checkin_date,
      checkout_date: i.checkout_date,
      nights,
      rooms: mapRooms(payload),
      note: "Live data from the FrontDesko demo property — the same booking engine every FrontDesko hotel gets free.",
      book_a_demo: "https://frontdesko.app/demo",
    };
  } catch {
    // Deliberately generic: the URL (which carries the key) must never leak.
    return { status: "upstream_error", message: "Demo backend did not respond in time. Try again later." };
  }
}
