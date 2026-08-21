// Fetch + parse + score frontdesko.app/llms-full.txt (the site's full-text
// export for AI agents). Format per section:
//   \n\n---\n\n# <title>\nURL: https://frontdesko.app/<slug>\n\n<body>

export const LLMS_FULL_URL = "https://frontdesko.app/llms-full.txt";

export interface Section {
  title: string;
  url: string;
  body: string;
}

export function decodeHtmlEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&"); // double-encoded titles (&amp;amp;) need two passes
}

export function parseLlmsFull(text: string): Section[] {
  const sections: Section[] = [];
  for (const raw of text.split("\n\n---\n\n")) {
    const m = raw.match(/^# (.+)\nURL: (\S+)\n\n([\s\S]*)$/);
    if (!m) continue;
    sections.push({
      title: decodeHtmlEntities(decodeHtmlEntities(m[1].trim())),
      url: m[2].trim(),
      body: m[3].trim(),
    });
  }
  return sections;
}

export interface Chunk {
  section: Section;
  text: string;
}

export function chunkSection(section: Section, maxLen = 800): Chunk[] {
  const chunks: Chunk[] = [];
  let current = "";
  for (const para of section.body.split(/\n{2,}/)) {
    if (current && current.length + para.length > maxLen) {
      chunks.push({ section, text: current.trim() });
      current = "";
    }
    current += (current ? "\n\n" : "") + para;
  }
  if (current.trim()) chunks.push({ section, text: current.trim() });
  return chunks;
}

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "of", "to", "in", "for", "on", "is", "are",
  "with", "how", "what", "does", "do", "i", "my", "your", "it", "at", "by",
]);

export function tokenize(q: string): string[] {
  return q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

export function scoreChunk(tokens: string[], chunk: Chunk): number {
  if (tokens.length === 0) return 0;
  const text = chunk.text.toLowerCase();
  const title = chunk.section.title.toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (title.includes(t)) score += 3;
    let idx = -1;
    let hits = 0;
    while ((idx = text.indexOf(t, idx + 1)) !== -1 && hits < 5) hits++;
    score += hits;
  }
  return score;
}

export interface SearchResult {
  title: string;
  url: string;
  excerpt: string;
  score: number;
}

export function searchSections(sections: Section[], query: string, topN = 3): SearchResult[] {
  const tokens = tokenize(query);
  const scored: { chunk: Chunk; score: number }[] = [];
  for (const section of sections) {
    for (const chunk of chunkSection(section)) {
      const score = scoreChunk(tokens, chunk);
      if (score > 0) scored.push({ chunk, score });
    }
  }
  scored.sort((a, b) => b.score - a.score);
  const results: SearchResult[] = [];
  const seenUrls = new Set<string>();
  for (const { chunk, score } of scored) {
    if (seenUrls.has(chunk.section.url)) continue;
    seenUrls.add(chunk.section.url);
    results.push({
      title: chunk.section.title,
      url: chunk.section.url,
      excerpt: chunk.text.length > 400 ? chunk.text.slice(0, 400) + "…" : chunk.text,
      score,
    });
    if (results.length >= topN) break;
  }
  return results;
}

export async function fetchLlmsFull(): Promise<string> {
  const resp = await fetch(LLMS_FULL_URL, {
    cf: { cacheEverything: true, cacheTtl: 3600 },
    signal: AbortSignal.timeout(10_000),
  } as RequestInit);
  if (!resp.ok) throw new Error(`llms-full.txt fetch failed: HTTP ${resp.status}`);
  return resp.text();
}
