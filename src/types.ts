export interface Env {
  /** Booking-engine api_key of the dedicated demo property (Worker secret). */
  DEMO_API_KEY?: string;
  /** Workers rate-limit binding; absent in local dev and tests. */
  DEMO_RATE_LIMITER?: RateLimit;
}

export interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}
