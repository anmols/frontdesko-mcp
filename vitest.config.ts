import { defineWorkersConfig } from "@cloudflare/vitest-pool-workers/config";

export default defineWorkersConfig({
  test: {
    poolOptions: {
      workers: {
        // Deliberately not reading wrangler.jsonc: the unsafe ratelimit binding
        // is production-only; tests exercise the DEMO_RATE_LIMITER-absent path.
        main: "./src/index.ts",
        // No compatibilityFlags here: the pool injects its own set (including
        // node compat); overriding it breaks the test runner itself.
        miniflare: {
          compatibilityDate: "2026-08-01",
        },
      },
    },
  },
});
