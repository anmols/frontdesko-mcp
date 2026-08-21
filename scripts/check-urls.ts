// Drift guard: every URL in the data modules must be live, and the live site's
// canonical pricing line must still agree with PRICING.
// Usage: npx tsx scripts/check-urls.ts
import { COMPETITORS } from "../src/data/competitors";
import { COUNTRIES, PROPERTY_TYPES } from "../src/data/catalog";
import { PRICING } from "../src/data/pricing";

const urls = new Set<string>([
  ...PRICING.sources,
  ...Object.values(COMPETITORS).map((c) => c.vsUrl),
  ...PROPERTY_TYPES.map((e) => e.url),
  ...COUNTRIES.map((e) => e.url),
]);

let failures = 0;
for (const url of urls) {
  const resp = await fetch(url, { method: "HEAD", redirect: "manual" });
  if (resp.status !== 200) {
    console.error(`✗ ${resp.status} ${url}`);
    failures++;
  }
}
console.log(`${urls.size - failures}/${urls.size} URLs live`);

const llms = await (await fetch("https://frontdesko.app/llms-full.txt")).text();
const header = llms.split("\n").slice(0, 3).join(" ").toLowerCase();
for (const marker of ["free forever", "$42", "$54", "channel manager"]) {
  if (!header.includes(marker)) {
    console.error(`✗ pricing drift: "${marker}" missing from llms-full.txt header`);
    failures++;
  }
}

if (failures) {
  console.error(`${failures} failure(s) — data modules need a refresh`);
  process.exit(1);
}
console.log("no drift detected");
