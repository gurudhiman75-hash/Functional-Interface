// Brief summaries shown under collected headlines. Feed sources supply their own
// teaser; PIB feeds carry none, so the opening of the release is used.
import { sqlClient } from "../lib/db";
import { parseSyndicationFeed } from "./ingestion";
import { assertAllowedPrimaryPageUrl, extractPrimaryPageText } from "./primary-fact-extraction";
import { fetchBoundedOfficialText } from "./source-fetch";

const LIMIT = 280;
const PAGE_LIMIT = 40;
const CONCURRENCY = 5;
const TIME_BUDGET_MS = 25_000;
const ENTITIES: Record<string, string> = {
  amp: "&", quot: '"', apos: "'", nbsp: " ", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", ndash: "–", mdash: "—", hellip: "…",
};

/** One or two plain sentences, or nothing when the text only repeats the headline. */
export function briefSummary(text: string, headline = "", limit = LIMIT): string {
  const flat = text
    .replace(/&([a-z]+);/gi, (match, key) => ENTITIES[String(key).toLowerCase()] ?? match)
    .replace(/\s+/g, " ")
    .trim();
  const bare = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "");
  if (bare(flat).length < 20 || bare(flat) === bare(headline)) return "";
  if (flat.length <= limit) return flat;
  const cut = flat.slice(0, limit);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("। "));
  return end > limit / 3 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** Readable text of an official page, or nothing if it is not the expected release. */
export function pageText(html: string, headline: string): string {
  // ASP.NET pages wrap everything in one form, so keep what is inside it.
  const text = extractPrimaryPageText(html.replace(/<\/?form\b[^>]*>/gi, " ")).replace(/\s+/g, " ");
  // Guards against block pages and menus: most headline words must appear.
  const words = [...new Set(headline.toLowerCase().match(/[\p{L}\p{M}\p{N}]{4,}/gu) ?? [])];
  const lower = text.toLowerCase();
  return words.length && words.filter((word) => lower.includes(word)).length / words.length >= 0.6 ? text : "";
}

/** A PIB release from the end of its ministry and posting-date banner. */
export function releaseBody(html: string, headline: string): string {
  const text = pageText(html, headline);
  const banner = text.match(/Posted On:.{0,80}?by PIB [\p{L}]+/u);
  return banner ? text.slice(banner.index! + banner[0].length).trim() : "";
}

export const releaseSummary = (html: string, headline: string) => briefSummary(releaseBody(html, headline), headline);

const fetchPage = (url: string) => fetchBoundedOfficialText(url, {
  accept: "text/html,application/xhtml+xml,application/rss+xml,application/xml;q=0.9", maxBytes: 3_500_000, label: "Release page",
});

export function officialSourceKey(value: string): "pib" | "rbi" | null {
  for (const key of ["pib", "rbi"] as const) {
    try { assertAllowedPrimaryPageUrl(key, value); return key; } catch { /* not this publisher */ }
  }
  return null;
}

/** Full text of a collected PIB or RBI release, for drafting. Nothing is stored. */
export async function getReleaseText(value: unknown) {
  const requested = String(value ?? "").trim();
  if (!officialSourceKey(requested)) throw new Error("Official text is available only for PIB and RBI releases");
  // Only addresses already collected as headlines are opened.
  const rows = await sqlClient`
    SELECT candidate.raw_title AS title, source.feed_url AS "feedUrl"
    FROM content.current_affairs_ingestion_candidates candidate
    JOIN content.current_affairs_sources source ON source.id=candidate.source_id
    WHERE candidate.source_url=${requested}
    LIMIT 1
  `;
  if (!rows[0]) throw new Error("Add this story from the headline list to get its text");
  const key = officialSourceKey(requested)!;
  const headline = String(rows[0].title ?? "");
  let text = "";
  // RBI feeds carry the whole release, which is more reliable than its web page.
  if (key === "rbi" && rows[0].feedUrl) {
    try {
      const feedUrl = String(rows[0].feedUrl);
      const entry = parseSyndicationFeed(await fetchPage(feedUrl), feedUrl).find((item) => item.link === requested);
      text = entry?.discoveryText ?? "";
    } catch (error) {
      console.error("Quick Desk feed text unavailable", error);
    }
  }
  if (text.length < 200) {
    const html = await fetchPage(assertAllowedPrimaryPageUrl(key, requested));
    text = key === "pib" ? releaseBody(html, headline) : pageText(html, headline);
  }
  if (text.length < 200) throw new Error("Could not read the release. Open the source and paste its text.");
  return { text: text.slice(0, 20_000) };
}

/** Fills missing PIB summaries for recent headlines within a short time budget. */
export async function fillReleaseSummaries() {
  const rows = await sqlClient`
    SELECT candidate.id::text AS id, candidate.raw_title AS title, candidate.source_url AS url
    FROM content.current_affairs_ingestion_candidates candidate
    JOIN content.current_affairs_sources source ON source.id=candidate.source_id
    WHERE source.source_family='pib' AND COALESCE(candidate.raw_summary,'')=''
      AND candidate.published_at > now() - interval '2 days'
    ORDER BY candidate.published_at DESC
    LIMIT ${PAGE_LIMIT}
  `;
  const deadline = Date.now() + TIME_BUDGET_MS;
  const queue = [...rows];
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    for (let row = queue.shift(); row && Date.now() < deadline; row = queue.shift()) {
      try {
        const html = await fetchPage(assertAllowedPrimaryPageUrl("pib", String(row.url)));
        const summary = releaseSummary(html, String(row.title));
        if (summary) await sqlClient`
          UPDATE content.current_affairs_ingestion_candidates SET raw_summary=${summary}, updated_at=now() WHERE id=${String(row.id)}::uuid
        `;
      } catch (error) {
        console.error("Quick Desk release summary unavailable", error);
      }
    }
  }));
}
