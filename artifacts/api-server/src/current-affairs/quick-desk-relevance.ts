// Hides headlines that are very unlikely to matter for a government-exam desk
// (individual crime, celebrity gossip, daily price/weather chatter). Nothing is
// deleted: hidden headlines stay available to review. Official sources and any
// headline with a clear exam signal are always kept.
const NOISE: Array<{ reason: string; pattern: RegExp }> = [
  {
    reason: "Crime or violence involving individuals",
    pattern: /\b(shot (dead|at|by|in)|shot and killed|stabbed|stabbing|murder(ed|s)?|gang-?rape[sd]?|rape[sd]?|molest\w*|kidnap\w*|abduct\w*|lynch\w*|beaten to death|hacked to death|opens? fire|open(ed)? fire|shooting|body (found|recovered)|dowry|honou?r killing|chain[- ]snatch\w*|robbery|looted|gangster|drug peddler|booked for|held for)\b/i,
  },
  {
    reason: "Entertainment or celebrity news",
    pattern: /\b(bollywood|tollywood|kollywood|box office|trailer|teaser|web series|reality show|bigg boss|baby bump|dating rumou?rs?|viral video|netizens|paparazzi|horoscope|zodiac|rashifal|ott release|song release|film review|movie review|on the sets? of)\b/i,
  },
  {
    reason: "Daily local chatter (weather, prices, traffic)",
    pattern: /\b(weather (today|update|forecast)|temperature (today|dips|rises)|lottery result\w*|gold rate today|silver rate today|petrol[- ]diesel price today|traffic advisory|power cut|school holiday|mercury)\b/i,
  },
  {
    reason: "Routine accident or fire report",
    pattern: /\b(road accident|bus accident|car accident|hit[- ]and[- ]run|drowned|drowns|fire breaks? out|crushed to death|electrocuted)\b/i,
  },
];

const EXAM_SIGNAL =
  /\b(RBI|SEBI|NITI Aayog|ISRO|DRDO|NABARD|IRDAI|Cabinet|Supreme Court|High Court|Parliament|Lok Sabha|Rajya Sabha|Vidhan Sabha|Bill|Act|ordinance|amendment|scheme|yojana|mission|summit|treaty|MoU|agreement|index|ranking|report|survey|GDP|inflation|repo rate|budget|policy|launch(es|ed)?|appoint(s|ed)?|award(s|ed)?|prize|Nobel|Olympic|Asian Games|Commonwealth Games|World Cup|champion(ship)?|UN|UNESCO|WHO|IMF|World Bank|G20|BRICS|SCO|ASEAN|census|Election Commission|notification|constitution(al)?|census|exports?|imports?|tariff|treaty|satellite|rocket|vaccine)\b/;

const TRUSTED_TYPES = new Set(["official", "regulator", "state_government", "international_organization"]);

export type RelevanceInput = { title: string; summary?: string; sourceType?: string };

/** Returns why a headline is hidden, or null when it should stay visible. */
export function hiddenReason(input: RelevanceInput): string | null {
  if (TRUSTED_TYPES.has(input.sourceType ?? "")) return null;
  const text = `${input.title} ${input.summary ?? ""}`;
  const noise = NOISE.find((entry) => entry.pattern.test(input.title) || entry.pattern.test(text));
  if (!noise) return null;
  // The headline itself must carry an exam signal to be rescued; summaries are too chatty.
  return EXAM_SIGNAL.test(input.title) ? null : noise.reason;
}

export function splitByRelevance<T extends RelevanceInput>(items: T[]) {
  const visible: T[] = [];
  const hidden: Array<T & { hiddenReason: string }> = [];
  for (const item of items) {
    const reason = hiddenReason(item);
    if (reason) hidden.push({ ...item, hiddenReason: reason });
    else visible.push(item);
  }
  return { visible, hidden };
}
