// Brief summaries shown under collected headlines. Feed sources supply their own
// teaser; PIB feeds carry none, so the opening of the release is used.
import { sqlClient } from "../lib/db";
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

/** Opening of a PIB release, without the ministry and posting-date banner. */
export function releaseSummary(html: string, headline: string): string {
  // ASP.NET pages wrap everything in one form, so keep what is inside it.
  const text = extractPrimaryPageText(html.replace(/<\/?form\b[^>]*>/gi, " ")).replace(/\s+/g, " ");
  // Guards against block pages and menus: most headline words must appear.
  const words = [...new Set(headline.toLowerCase().match(/[\p{L}\p{M}\p{N}]{4,}/gu) ?? [])];
  const lower = text.toLowerCase();
  if (!words.length || words.filter((word) => lower.includes(word)).length / words.length < 0.6) return "";
  // Without the banner there is no reliable start of the release.
  const banner = text.match(/Posted On:.{0,80}?by PIB [\p{L}]+/u);
  return banner ? briefSummary(text.slice(banner.index! + banner[0].length), headline) : "";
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
        const html = await fetchBoundedOfficialText(assertAllowedPrimaryPageUrl("pib", String(row.url)), {
          accept: "text/html,application/xhtml+xml", maxBytes: 3_500_000, label: "Release page",
        });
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
