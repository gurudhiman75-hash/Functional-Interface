import type { QuickDesk } from './quick-desk-api';

const STALE_HOURS = 12;

/** Must-include headlines that no story in the post was made from. */
export function notPicked(headlines: QuickDesk['headlines'], storyUrls: ReadonlySet<string>) {
  return headlines.flatMap((item) => {
    const group = [item, ...item.duplicates];
    const reason = group.find((one) => one.mustInclude)?.mustInclude;
    return reason && !group.some((one) => storyUrls.has(one.url)) ? [{ id: item.id, title: item.title, url: item.url, reason }] : [];
  });
}

/** A warning when nothing has been fetched for half a day, otherwise null. */
export function staleFetch(lastFetchedAt: string | null | undefined, now = Date.now()) {
  if (lastFetchedAt === undefined) return null;
  if (lastFetchedAt === null) return 'No headlines have been fetched yet. Press Fetch latest.';
  const hours = Math.floor((now - Date.parse(lastFetchedAt)) / 3_600_000);
  if (hours < STALE_HOURS) return null;
  const since = hours < 48 ? `${hours} hours` : `${Math.floor(hours / 24)} days`;
  return `No headlines have been fetched for ${since}. Press Fetch latest and check the scheduled fetch.`;
}
