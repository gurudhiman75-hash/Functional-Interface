import { parsePibPostedDateListing, type PibHistoricalEntry } from "./pib-historical-backfill";

const indiaDate = (at: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(at);
const MAX_PER_DAY = 500;

/**
 * PIB's RSS feed carries only the latest ~20 releases, far fewer than a day's total. The month page
 * lists every release with its date, so read today's and yesterday's (in case a run was missed).
 * Links take the same form as the RSS ones, so a release seen by both is stored once.
 */
export function parsePibDailyList(html: string, listingUrl: string, now = new Date()): PibHistoricalEntry[] {
  return [indiaDate(now), indiaDate(new Date(now.getTime() - 86_400_000))]
    .flatMap((date) => parsePibPostedDateListing(html, date, MAX_PER_DAY, listingUrl))
    .map((entry) => ({ ...entry, link: `https://pib.gov.in/PressReleaseIframePage.aspx?PRID=${entry.externalId}` }));
}
