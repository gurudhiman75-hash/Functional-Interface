export type BankingReviewHeadline = {
  id: string; url: string; title: string; bankingReview?: string | null; relatedUrls?: string[];
};

function sourceIdentity(value: string): string {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const pibId = host === "pib.gov.in" ? url.searchParams.get("PRID") : null;
    return pibId ? "pib:" + pibId : host + url.pathname.replace(/\/$/, "") + url.search;
  } catch { return value; }
}

function identities(item: BankingReviewHeadline) {
  return [item.url, ...(item.relatedUrls ?? [])].map(sourceIdentity);
}

/** Recognize alternatives in the same headline group or PIB release across URLs. */
export function unpickedBankingHeadlines<T extends BankingReviewHeadline>(
  headlines: readonly T[], added: ReadonlySet<string>, chosenIds: ReadonlySet<string>,
): T[] {
  const covered = new Set([...added].map(sourceIdentity));
  for (const item of headlines) {
    if (chosenIds.has(item.id)) for (const key of identities(item)) covered.add(key);
  }
  return headlines.filter((item) => {
    if (!item.bankingReview) return false;
    const keys = identities(item);
    if (keys.some((key) => covered.has(key))) return false;
    for (const key of keys) covered.add(key);
    return true;
  });
}
