import { bankingReviewReason } from "./banking-coverage-policy";

export const PRIORITY_SOURCE_SWEEPS = [
  { key: "state_schemes", label: "State and Punjab schemes", category: "state_affairs", domains: ["pib.gov.in", "punjab.gov.in", "punjabrajbhavan.gov.in", "chdpr.gov.in", "pbsc.nic.in", "newsonair.gov.in", "up.gov.in"],
    page: "https://www.pib.gov.in/AllRelease.aspx?lang=1&reg=1", focus: "India state cabinet new scheme state Punjab Chandigarh eligibility beneficiaries launched policy scholarship pension official announcement" },
  { key: "national_decisions", label: "National decisions", category: "national_governance", domains: ["pib.gov.in", "egazette.gov.in", "indiacode.nic.in"],
    page: "https://www.pib.gov.in/AllRelease.aspx?lang=1&reg=3", focus: "India Union Cabinet approves bill parliament passed Act constitutional amendment national scheme rules treaty official announcement" },
  { key: "reports", label: "Reports and indices", category: "reports_indices", domains: ["pib.gov.in", "mospi.gov.in", "niti.gov.in", "worldbank.org", "undp.org"],
    page: "https://www.mospi.gov.in/", focus: "India official reports and indices released NITI Aayog NSO CPI GDP economy report survey data rankings India" },
  { key: "appointments", label: "Major appointments", category: "appointments", domains: ["pib.gov.in", "dopt.gov.in", "presidentofindia.gov.in", "rbi.org.in", "newsonair.gov.in"],
    page: "https://www.pib.gov.in/AllRelease.aspx?lang=1&reg=3", focus: "India official appointment governor chairperson director general CAG chief justice commissioner takes charge assumes office" },
  { key: "awards", label: "Major awards and honours", category: "awards_honours", domains: ["pib.gov.in", "awards.gov.in", "presidentofindia.gov.in", "nobelprize.org", "unesco.org"],
    page: "https://www.pib.gov.in/AllRelease.aspx?lang=1&reg=3", focus: "India national award honoree winner recipient conferred presented Shilp Guru national handicraft Padma Nobel UNESCO award announcement" },
  { key: "science", label: "Science, health and space", category: "science_technology", domains: ["pib.gov.in", "isro.gov.in", "dst.gov.in", "dbtindia.gov.in", "icmr.gov.in", "ccras.nic.in"],
    page: "https://www.isro.gov.in/", focus: "India official ISRO space launch science research first technology landmark breakthrough mission health launch vaccine domestic industrial first rare earth facility" },
  { key: "sports", label: "Major sports results", category: "sports", domains: ["pib.gov.in", "sportsauthorityofindia.gov.in", "olympics.com", "fide.com", "icc-cricket.com", "fih.hockey", "fifa.com", "bwfbadminton.com"],
    page: "https://www.sportsauthorityofindia.gov.in/", focus: "Official international national champion title winner medal world championship world cup Olympics Asian Games Commonwealth national games India major result chess cricket hockey" },
] as const;

export type PriorityArea = typeof PRIORITY_SOURCE_SWEEPS[number]["key"];
export type PriorityCategory = "banking" | PriorityArea;

const CATEGORIES: Record<PriorityCategory, string> = {
  banking: "Banking",
  state_schemes: "State and Punjab schemes",
  national_decisions: "National decisions",
  reports: "Reports and indices",
  appointments: "Appointments",
  awards: "Awards and honours",
  science: "Science and health",
  sports: "Major sports",
};
const ROUTINE_OR_FUTURE = /\b(?:invitation (?:for|of) (?:an? )?(?:eoi|expression of interest)|expression of interest|application[s]? invited|nominations? invited|call for (?:papers|applications|nominations)|training camp|courtesy call|paid tribute|bids? invited|to (?:be held|confer|launch|present|host|inaugurate)|will (?:confer|launch|present|host|inaugurate))\b/i;
const ACTION = /\b(?:sets?|launch(?:es|ed)?|approv(?:es|ed|al)|announc(?:es|ed|ement)|introduc(?:es|ed|tion)|establish(?:es|ed)?|expand(?:s|ed)|revis(?:es|ed|ion)|extends?|extended|inaugurat(?:es|ed|ion)|notif(?:ies|ied|ication)|rolls? out|start(?:s|ed)|releases?|released|unveils?|unveiled|present(?:s|ed)|implement(?:s|ed|ation)|becomes?|became|enact(?:s|ed|ment)|(?:has |have )?become an? act|pass(?:es|ed)|accords? assent|receive[sd]? assent|gets? (?:presidential )?assent|comes? into force)\b/i;
const STATE = /\b(?:state government|state cabinet|chief minister|up cm|punjab|chandigarh|himachal pradesh|haryana|sikkim|odisha|bihar|kerala|tamil nadu|maharashtra|rajasthan|karnataka|uttar pradesh|uttarakhand|madhya pradesh|gujarat|assam|nagaland|tripura|telangana|andhra pradesh|west bengal|manipur|meghalaya|mizoram|arunachal pradesh|jharkhand|chhattisgarh|goa|delhi|jammu and kashmir|ladakh|union territory)\b/i;
const GEO = /\b(?:india|indian|bharat)\b/i;
const SCHEME = /\b(?:scheme|yojana|policy|programme?|mission|subsidy|eligibility|beneficiar(?:y|ies)|scholarship|pension|housing|pucca house|portal|initiative)\b/i;
const NATIONAL = /\b(?:union cabinet|cabinet|parliament|lok sabha|rajya sabha|constitution(?:al)?|presidential assent|bill|amendment|ordinance|treaty|ministry)\b/i;
const NATIONAL_DECISION = /\b(?:union cabinet|cabinet|parliament|lok sabha|rajya sabha|constitution(?:al)?|presidential assent|bill|amendment|ordinance|treaty|national policy|central scheme|regulations?|rules)\b/i;
const REPORT = /\b(?:reports?|index|indices|rankings?|survey|framework|consumer price index|cpi|gdp|industrial production|economic outlook|poverty estimates)\b/i;
const REPORT_BODY = /\b(?:niti aayog|nso|mospi|world bank|undp|global|national|india|rbi|quantum risk assessment)\b/i;
const APPOINT_ACTION = /\b(?:appoint(?:s|ed|ment)|takes? (?:charge|office|oath)|assumes? (?:charge|office)|sworn in|administers? (?:the )?oath|named as|becomes?)\b/i;
const POST = /\b(?:governor|lieutenant governor|chairperson|chairman|chairwoman|chief justice|chief election commissioner|election commissioner|comptroller and auditor general|cag|director general|deputy governor|chief of (?:the )?(?:army|naval|air|defence) staff|cabinet secretary|chief information commissioner)\b/i;
const AWARD_ACTION = /\b(?:confer(?:s|red)?|present(?:s|ed)|honou?r(?:s|ed)?|receives?|received|wins?|won|awarded|named (?:the |as )?(?:winner|recipient)|awardees? announced)\b/i;
const MAJOR_AWARD = /\b(?:national (?:\w+\s+){0,4}awards?|shilp guru|padma(?: (?:vibhushan|bhushan|shri))?|bharat ratna|nobel|booker|dadasaheb phalke|j[aá]nanpith|sahitya akademi|arjuna award|khel ratna|unesco (?:\w+\s+){0,4}(?:award|prize))\b/i;
const SCIENCE = /\b(?:isro|satellite|space|quantum|research|science|rare[- ]earth|permanent magnet|biotech|ayurveda research|vaccine|genome|semiconductor|supercomput|technology|scientific|astronomy|launch vehicle)\b/i;
const SCIENCE_MILESTONE = /\b(?:first|milestone|commercial[- ]scale|commission(?:s|ed|ing)|successful(?:ly)?|launch(?:es|ed)?|mission|breakthrough|unveil(?:s|ed)?|opens?|inaugurat(?:es|ed|ion)|develop(?:s|ed)|trial|approval|research scheme|research programme)\b/i;
const MAJOR_SPORT = /\b(?:olympic(?:s| games)?|paralympic(?:s| games)?|asian games|commonwealth games|world (?:\w+\s+){0,3}championship|world champion|world cup|national games|khelo india|asian championship|grand slam|candidates tournament)\b/i;
const SPORT_RESULT = /\b(?:wins?|won|defeats?|beat(?:s)?|champion(?:s)?|clinches?|medal(?:s)?|gold|silver|bronze|sets? (?:the |a )?(?:new )?record|title|crowns?|crowned|to host|awarded hosting)\b/i;
const SPORT_ROUTINE = /\b(?:qualifying|qualification|friendly|league stage|group stage|warm[- ]up|preliminary round|readiness|preview|daily schedule|ticket sales|squad announced)\b/i;

export function sourceHost(value: string): string {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.port && !url.username && !url.password
      ? url.hostname.toLowerCase().replace(/^www\./, "") : "";
  } catch { return ""; }
}

export function matchesPriorityDomain(url: string, domains: readonly string[]) {
  const host = sourceHost(url);
  return Boolean(host && domains.some((domain) => host === domain || host.endsWith("." + domain)));
}

export function editorialPriorityReason(title: string, summary: string, url: string): { category: PriorityCategory; label: string } | null {
  const banking = bankingReviewReason(title, summary, url);
  if (banking) return { category: "banking", label: "Banking · " + banking };
  if (ROUTINE_OR_FUTURE.test(title)) return null;
  const host = sourceHost(url);
  if (!host) return null;
  const context = title + " " + summary;
  const allowed = (key: PriorityArea) => matchesPriorityDomain(url, PRIORITY_SOURCE_SWEEPS.find((lane) => lane.key === key)!.domains);
  const reason = (category: PriorityCategory) => ({ category, label: CATEGORIES[category] });
  const punjabSource = /(?:^|\.)(?:punjab\.gov\.in|punjabrajbhavan\.gov\.in|chdpr\.gov\.in|pbsc\.nic\.in)$/.test(host);
  if (allowed("awards") && MAJOR_AWARD.test(title) && AWARD_ACTION.test(title)) return reason("awards");
  if (allowed("appointments") && APPOINT_ACTION.test(title) && POST.test(context)) return reason("appointments");
  if (allowed("sports") && MAJOR_SPORT.test(title) && SPORT_RESULT.test(title) && !SPORT_ROUTINE.test(title)) return reason("sports");
  if (allowed("reports") && REPORT.test(title) && (
    (/^(?:mospi|niti)\.gov\.in$/.test(host) && (ACTION.test(title) || /\b(?:CPI|GDP|IIP|consumer price index|industrial production)\b/i.test(title)))
    || (REPORT_BODY.test(context) && ACTION.test(title) && (!/worldbank|undp/.test(host) || GEO.test(context)))
  )) return reason("reports");
  if (allowed("science") && SCIENCE.test(context) && (SCIENCE_MILESTONE.test(title)
    || (SCIENCE.test(title) && /\b(?:first commercial[- ]scale|first (?:domestic|indigenous)|new facility (?:opened|inaugurated))\b/i.test(summary)))) return reason("science");
  if (allowed("science") && GEO.test(title) && /\brare[- ]earth\b/i.test(title) && /\b(?:takes off|permanent magnet manufacturing)\b/i.test(title)) {
    return { category: "science", label: "Science and industry · verify the reported milestone" };
  }
  const stateSpecificChange = SCHEME.test(title) && STATE.test(title) &&
    /\b(?:eligibility (?:criteria )?(?:was |were )?(?:changed|expanded|relaxed|revised)|(?:changed|expanded|relaxed|revised) eligibility|[\d,]+ (?:homes|beneficiaries|households) approved)\b/i.test(summary);
  if (allowed("state_schemes") && (stateSpecificChange || (ACTION.test(title) && SCHEME.test(title)
    && (punjabSource || STATE.test(context)) && !/\b(?:union cabinet|government of india|central government)\b/i.test(title)))) return reason("state_schemes");
  if (allowed("state_schemes") && STATE.test(title) && /\b(?:pucca house|affordable housing|rural housing|crop insurance|scholarship|social pension)\b/i.test(title)
    && /\b(?:every eligible|eligibility|eligible families|eligible households|eligible farmers)\b/i.test(title)) {
    return { category: "state_schemes", label: "State scheme · verify eligibility and approvals" };
  }
  if (allowed("national_decisions") && NATIONAL.test(context) && ACTION.test(title) && (NATIONAL_DECISION.test(title) || SCHEME.test(title))) {
    return reason("national_decisions");
  }
  return null;
}
