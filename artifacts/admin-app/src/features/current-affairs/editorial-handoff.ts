export type PriorityHeadline = {
  id: string; url: string; title: string;
  bankingReview?: string | null; priorityReview?: string | null; relatedUrls?: string[];
};
export type PriorityStatus = "picked" | "skipped" | "needs_review";
type PriorityGroup<T> = { headline: T; headlines: T[]; keys: string[]; status: PriorityStatus };

export function coverageSourceIdentity(value: string): string {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const pibId = host === "pib.gov.in" ? url.searchParams.get("PRID") : null;
    return pibId ? "pib:" + pibId : host + url.pathname.replace(/\/$/, "") + url.search;
  } catch { return value; }
}

function editorialEventIdentity(title: string): string | null {
  const edition = /\b(20\d{2})\b/.exec(title)?.[1];
  if (edition && /\bshilp guru\b/i.test(title) && /\bnational handicrafts awards\b/i.test(title)) {
    return "shilp-guru-and-national-handicrafts-awards:" + edition;
  }
  return null;
}

function identities(item: PriorityHeadline): string[] {
  const keys = [item.url, ...(item.relatedUrls ?? [])].map(coverageSourceIdentity).filter(Boolean);
  const event = editorialEventIdentity(item.title);
  return [...new Set(event ? [...keys, event] : keys)];
}

export function editorialCoverage<T extends PriorityHeadline>(
  headlines: readonly T[], added: ReadonlySet<string>, chosenIds: ReadonlySet<string>, skipped: ReadonlySet<string>,
): PriorityGroup<T>[] {
  const addedKeys = new Set([...added].map(coverageSourceIdentity));
  const groups: { headlines: T[]; keys: Set<string> }[] = [];
  // Merge transitively through known URLs and conservative explicit event aliases.
  for (const item of headlines) {
    const keys = identities(item);
    const overlaps = groups.filter((group) => keys.some((key) => group.keys.has(key)));
    const first = overlaps[0];
    if (!first) { groups.push({ headlines: [item], keys: new Set(keys) }); continue; }
    first.headlines.push(item);
    for (const key of keys) first.keys.add(key);
    for (const other of overlaps.slice(1)) {
      first.headlines.push(...other.headlines);
      for (const key of other.keys) first.keys.add(key);
      groups.splice(groups.indexOf(other), 1);
    }
  }
  return groups.flatMap(({ headlines: members, keys }) => {
    const headline = members.find((item) => item.priorityReview || item.bankingReview);
    if (!headline) return [];
    const aliases = [...keys];
    const status: PriorityStatus = aliases.some((key) => addedKeys.has(key)) || members.some((item) => chosenIds.has(item.id))
      ? "picked" : aliases.some((key) => skipped.has(key)) ? "skipped" : "needs_review";
    return [{ headline, headlines: members, keys: aliases, status }];
  });
}

export function readCoverageSkips(date: string, storage?: Pick<Storage, "getItem">): Set<string> {
  try {
    const raw: unknown = JSON.parse((storage ?? window.localStorage).getItem("examtree.stories-coverage.v1." + date) ?? "[]");
    return new Set(Array.isArray(raw) ? raw.filter((item): item is string => typeof item === "string" && item.length <= 2000).slice(0, 500) : []);
  } catch { return new Set(); }
}

export function writeCoverageSkips(date: string, keys: ReadonlySet<string>, storage?: Pick<Storage, "setItem">) {
  try {
    (storage ?? window.localStorage).setItem("examtree.stories-coverage.v1." + date, JSON.stringify([...keys].slice(-500)));
    return true;
  } catch { return false; }
}
