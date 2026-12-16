// The daily job searches each official source separately. A broad banking search
// can otherwise return only RBI media coverage and mask a rural-finance gap.
export const BANKING_SOURCE_SWEEPS = [
  { key: "pib", label: "PIB national releases", domain: "pib.gov.in", page: "https://www.pib.gov.in/ViewRss.aspx?lang=1&reg=3",
    focus: "PIB Delhi national ministry press release India government financial services development bank loan scheme financing agreement signing" },
  { key: "pib_regional", label: "PIB regional releases", domain: "pib.gov.in", page: "https://www.pib.gov.in/AllRelease.aspx?lang=1&reg=1",
    focus: "PIB regional office press release PIB Mumbai Chandigarh Kolkata Chennai Guwahati Hyderabad state NABARD SIDBI rural credit scheme development bank loan signing" },
  { key: "rbi", label: "RBI", domain: "rbi.org.in", page: "https://www.rbi.org.in/Scripts/rss.aspx",
    focus: "Reserve Bank of India press release monetary policy repo rate regulatory directions payments banking decision new rules" },
  { key: "nabard", label: "NABARD", domain: "nabard.org", page: "https://www.nabard.org/",
    focus: "NABARD official announcement rural development agriculture refinance loan scheme funding partnership" },
  { key: "sidbi", label: "SIDBI", domain: "sidbi.in", page: "https://www.sidbi.in/en/press-releases",
    focus: "SIDBI press release MSME loan funding credit guarantee scheme partnership" },
  { key: "adb", label: "ADB", domain: "adb.org", page: "https://www.adb.org/countries/india",
    focus: "Asian Development Bank India country press release signed approved loan agreement financing roads infrastructure or state scheme" },
  { key: "aiib", label: "AIIB", domain: "aiib.org", page: "https://www.aiib.org/en/news-events/news/",
    focus: "Asian Infrastructure Investment Bank India press release signed approved loan agreement climate public infrastructure financing NABARD" },
] as const;

const DOMESTIC_BODIES = /\b(?:rbi|nabard|sidbi|nabfid|npci|sebi|irdai|pfrda|reserve bank of india|national bank for agriculture and rural development|small industries development bank of india|department of financial services)\b/i;
const DEVELOPMENT_BANK = /\b(?:adb|aiib|asian development bank|asian infrastructure investment bank|world bank|ifc|new development bank)\b/i;
const INDIA_LINK = /\b(?:india|indian|sikkim|nagaland|karnataka|punjab|bihar)\b/i;
const GOVERNMENT = /\b(?:government|ministry|union cabinet|cabinet)\b/i;
const FINANCING = /\b(?:loans?|financing|credit|refinanc(?:e|ing)|funding|guarantee)\b/i;
const FINANCIAL_POLICY = /\b(?:interest subvention|interest subsidy|credit guarantee|deposit insurance|digital lending|microfinance|financial inclusion|banking|payments?)\b/i;
const POLICY_CHANGE = /\b(?:scheme|programme?|mission|facility|framework|directions?|regulations?|monetary policy|repo rate|bank rate|cash reserve ratio|statutory liquidity ratio|policy decision)\b/i;
const MATERIAL_ACTION = /\b(?:set[st]?|sign(?:s|ed|ing)?|ink(?:s|ed)?|launch(?:es|ed)?|approv(?:es|ed|al)|announc(?:es|ed|ement)|introduc(?:es|ed|tion)|establish(?:es|ed)?|rais(?:es|ed)|cuts?|reduc(?:es|ed|tion)|revis(?:es|ed|ion)|expand(?:s|ed)?|issue[sd]?|notifi(?:es|ed|cation)|operationali[sz](?:es|ed|ation))\b/i;
const ROUTINE = /\b(?:weekly statistical supplement|daily reference rate|auction results?|treasury bills? auction|penalty|monetary penalty|cancellation of (?:the )?licen[cs]e|market watch|training programme|tender notice)\b/i;
const RBI_CIRCULAR_PATH = /^\/scripts\/(?:bs_circularindexdisplay|notificationuser)\.aspx$/i;
const RBI_FORMAL_CHANGE_TITLE = /\b(?:amendment|repeal) directions\b/i;

export function bankingSourceForUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port) return undefined;
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    // The requested discovery domains are the institutions' public editorial
    // sites, not every subdomain (e.g. procurement portals and user uploads).
    return BANKING_SOURCE_SWEEPS.find((item) => host === item.domain || (item.key === "rbi" && host === "m.rbi.org.in"));
  } catch { return undefined; }
}

export function bankingReviewReason(title: string, summary: string, url: string): string | null {
  const source = bankingSourceForUrl(url);
  if (!source || ROUTINE.test(title)) return null;
  const context = title + " " + summary;
  const domestic = DOMESTIC_BODIES.test(context) || ["rbi", "nabard", "sidbi"].includes(source.key);
  const development = DEVELOPMENT_BANK.test(context) || ["adb", "aiib"].includes(source.key);
  // Partner banks announce projects worldwide; the item needs an Indian link.
  const india = domestic || INDIA_LINK.test(context) || INDIA_LINK.test(new URL(url).pathname);
  if (development && !india) return null;
  // RBI circulars often use a formal document title rather than a headline verb.
  // Match a document ID, not the circular index, and keep routine exclusions above.
  if (source.key === "rbi" && RBI_FORMAL_CHANGE_TITLE.test(title)) {
    const documentUrl = new URL(url);
    if (RBI_CIRCULAR_PATH.test(documentUrl.pathname)
      && [...documentUrl.searchParams].some(([key, value]) => key.toLowerCase() === "id" && /^\d+$/.test(value))) {
      return "Banking scheme, regulator decision or policy change";
    }
  }
  if (!MATERIAL_ACTION.test(title) && !/\bmonetary policy statement\b/i.test(title)) return null;
  if (FINANCING.test(title) && (domestic || development || GOVERNMENT.test(context))) {
    return "Major loan, credit or development financing";
  }
  if (POLICY_CHANGE.test(title) && (domestic || development || (GOVERNMENT.test(context) && FINANCIAL_POLICY.test(title)))) {
    return "Banking scheme, regulator decision or policy change";
  }
  return null;
}
