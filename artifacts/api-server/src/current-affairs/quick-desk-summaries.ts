// Brief summaries shown under collected headlines. Feed sources supply their own
// teaser; PIB feeds carry none, so the opening of the release is used.
import { sqlClient } from "../lib/db";
import { articleText, hasHeadline } from "./article-text";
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
  return hasHeadline(text, headline) ? text : "";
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

// Open-web discovery returns arbitrary publishers, so their pages are not fetched.
const DISCOVERY_FAMILIES = new Set(["gdelt", "tavily_open_web"]);
const PASTE = "Open the source and paste its text.";

/** Text of a collected headline's article, for drafting. Nothing is stored. */
export async function getSourceText(value: unknown) {
  const requested = String(value ?? "").trim();
  // Only addresses already collected as headlines are opened.
  const rows = await sqlClient`
    SELECT candidate.raw_title AS title, source.feed_url AS "feedUrl", source.source_family AS family
    FROM content.current_affairs_ingestion_candidates candidate
    JOIN content.current_affairs_sources source ON source.id=candidate.source_id
    WHERE candidate.source_url=${requested} AND source.is_active
    LIMIT 1
  `;
  if (!rows[0]) throw new Error("Add this story from the headline list to get its text");
  if (DISCOVERY_FAMILIES.has(String(rows[0].family))) throw new Error(`This headline came from open-web discovery. ${PASTE}`);
  const key = officialSourceKey(requested);
  const headline = String(rows[0].title ?? "");
  let text = "";
  // Some feeds, RBI's among them, carry the whole article.
  if (rows[0].feedUrl) {
    try {
      const feedUrl = String(rows[0].feedUrl);
      const entry = parseSyndicationFeed(await fetchPage(feedUrl), feedUrl).find((item) => item.link === requested);
      text = entry?.discoveryText ?? "";
      // A short teaser is not enough for notes.
      if (text.length < (key === "rbi" ? 200 : 800)) text = "";
    } catch (error) {
      console.error("Quick Desk feed text unavailable", error);
    }
  }
  if (!text) {
    let html: string;
    try {
      html = await fetchPage(key ? assertAllowedPrimaryPageUrl(key, requested) : requested);
    } catch (error) {
      console.error("Quick Desk article unavailable", error);
      throw new Error(`The site did not give us this page. ${PASTE}`);
    }
    if (key === "pib") text = releaseBody(html, headline);
    else if (key === "rbi") text = pageText(html, headline);
    else if (hasHeadline(html, headline)) {
      const article = articleText(html);
      if (article.paywalled) throw new Error("This article is for subscribers only, so it was not read.");
      text = article.text;
    }
  }
  if (text.length < 200) throw new Error(`Could not read this article. ${PASTE}`);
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
