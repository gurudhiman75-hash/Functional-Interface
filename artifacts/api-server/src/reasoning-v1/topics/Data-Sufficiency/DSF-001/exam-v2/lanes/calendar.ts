/**
 * Calendar DS, three exam forms:
 *  - DAY-MEMORY: people remember the weekday of an event as ranges ("after Tuesday but before Friday").
 *  - DATE-IN-MONTH: the weekday of the 1st is given; clues give a weekday, a date range or odd/even.
 *  - DATE-WEEKDAY: "What day of the week was 15 August 2003?" from the weekday of the same date in
 *    another year or of another date in the same year (odd-day counting).
 * Worlds: the 7 weekdays, or the dates of the month; the third form is solved by date arithmetic.
 */

import {
  andList,
  orList,
  classFits,
  clauseList,
  evaluateSubsets,
  maskList,
  statementsAreDistinct,
  tri,
  type DsCase,
  type DsxLane,
  type LaneRequest,
  type Lang,
  type Rng,
  type SubsetFinding,
} from "../core.ts";
import { MALE_NAMES, FEMALE_NAMES } from "../names.ts";

const DAYS: Record<Lang, string[]> = {
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  hi: ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार", "रविवार"],
  pa: ["ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ", "ਸ਼ਨੀਵਾਰ", "ਐਤਵਾਰ"],
};
const MONTHS: Record<Lang, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
  pa: ["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ", "ਜੂਨ", "ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ", "ਦਸੰਬਰ"],
};
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

interface Event { en: string; hi: string; pa: string }
const EVENTS: readonly Event[] = [
  { en: "the meeting", hi: "बैठक", pa: "ਮੀਟਿੰਗ" },
  { en: "the exam", hi: "परीक्षा", pa: "ਪ੍ਰੀਖਿਆ" },
  { en: "the picnic", hi: "पिकनिक", pa: "ਪਿਕਨਿਕ" },
  { en: "the seminar", hi: "संगोष्ठी", pa: "ਗੋਸ਼ਟੀ" },
];

export type CalClue =
  | { kind: "dayRange"; after?: number; before?: number }
  | { kind: "notDay"; day: number }
  | { kind: "isDay"; day: number }
  | { kind: "dateRange"; after?: number; before?: number }
  | { kind: "parity"; even: boolean };

/** World: a weekday 0..6 (DAY-MEMORY) or a date 1..n (DATE-IN-MONTH). */
function weekdayOfDate(date: number, firstDay: number): number { return (firstDay + date - 1) % 7; }

export function calHolds(clue: CalClue, world: number, family: "memory" | "date", firstDay: number): boolean {
  const day = family === "memory" ? world : weekdayOfDate(world, firstDay);
  switch (clue.kind) {
    case "dayRange": return (clue.after === undefined || day > clue.after) && (clue.before === undefined || day < clue.before);
    case "notDay": return day !== clue.day;
    case "isDay": return day === clue.day;
    case "dateRange": return (clue.after === undefined || world > clue.after) && (clue.before === undefined || world < clue.before);
    case "parity": return (world % 2 === 0) === clue.even;
  }
}

function clueText(clue: CalClue, event: Event, month: number, lang: Lang, first = true): string {
  return clueTextRaw(clue, event, month, lang, first).trim();
}

function clueTextRaw(clue: CalClue, event: Event, month: number, lang: Lang, first: boolean): string {
  const ev = first ? event[lang] : lang === "en" ? "it" : "";
  const d = DAYS[lang];
  const m = MONTHS[lang][month]!;
  const held = lang === "en" ? "was held" : lang === "hi" ? "हुई थी" : "ਹੋਈ ਸੀ";
  switch (clue.kind) {
    case "dayRange": {
      if (lang === "en") {
        const parts = [clue.after !== undefined ? `after ${d[clue.after]}` : "", clue.before !== undefined ? `before ${d[clue.before]}` : ""].filter(Boolean);
        return `${ev} was held ${parts.join(" but ")}`;
      }
      if (lang === "hi") {
        const parts = [clue.after !== undefined ? `${d[clue.after]} के बाद` : "", clue.before !== undefined ? `${d[clue.before]} से पहले` : ""].filter(Boolean);
        return `${ev} ${parts.join(" लेकिन ")} ${held}`;
      }
      const parts = [clue.after !== undefined ? `${d[clue.after]} ਤੋਂ ਬਾਅਦ` : "", clue.before !== undefined ? `${d[clue.before]} ਤੋਂ ਪਹਿਲਾਂ` : ""].filter(Boolean);
      return `${ev} ${parts.join(" ਪਰ ")} ${held}`;
    }
    case "notDay":
      return lang === "en" ? `${ev} was not held on ${d[clue.day]}` : lang === "hi" ? `${ev} ${d[clue.day]} को नहीं हुई थी` : `${ev} ${d[clue.day]} ਨੂੰ ਨਹੀਂ ਹੋਈ ਸੀ`;
    case "isDay":
      return lang === "en" ? `${ev} was held on a ${d[clue.day]}` : lang === "hi" ? `${ev} ${d[clue.day]} को हुई थी` : `${ev} ${d[clue.day]} ਨੂੰ ਹੋਈ ਸੀ`;
    case "dateRange": {
      if (lang === "en") {
        const parts = [clue.after !== undefined ? `after ${clue.after} ${m}` : "", clue.before !== undefined ? `before ${clue.before} ${m}` : ""].filter(Boolean);
        return `${ev} was held ${parts.join(" but ")}`;
      }
      if (lang === "hi") {
        const parts = [clue.after !== undefined ? `${clue.after} ${m} के बाद` : "", clue.before !== undefined ? `${clue.before} ${m} से पहले` : ""].filter(Boolean);
        return `${ev} ${parts.join(" लेकिन ")} ${held}`;
      }
      const parts = [clue.after !== undefined ? `${clue.after} ${m} ਤੋਂ ਬਾਅਦ` : "", clue.before !== undefined ? `${clue.before} ${m} ਤੋਂ ਪਹਿਲਾਂ` : ""].filter(Boolean);
      return `${ev} ${parts.join(" ਪਰ ")} ${held}`;
    }
    case "parity":
      if (lang === "en") return `${ev} was held on an ${clue.even ? "even" : "odd"} date`;
      if (lang === "hi") return `${ev} ${clue.even ? "सम" : "विषम"} तारीख को हुई थी`;
      return `${ev} ${clue.even ? "ਜਿਸਤ" : "ਟਾਂਕ"} ਤਾਰੀਖ਼ ਨੂੰ ਹੋਈ ਸੀ`;
  }
}

function rememberText(who: { en: string; hi: string; pa: string } | undefined, clauses: string[], lang: Lang): string {
  const body = clauseList(clauses, lang);
  if (!who) return body.charAt(0).toUpperCase() + body.slice(1) + (lang === "en" ? "." : "।");
  if (lang === "en") return `${who.en} remembers that ${body}.`;
  if (lang === "hi") return `${who.hi} को याद है कि ${body}।`;
  return `${who.pa} ਨੂੰ ਯਾਦ ਹੈ ਕਿ ${body}।`;
}

function valueText(world: number, family: "memory" | "date", month: number, lang: Lang): string {
  if (family === "memory") return DAYS[lang][world]!;
  return `${world} ${MONTHS[lang][month]}`;
}

function reasonFor(worlds: readonly number[], family: "memory" | "date", month: number, firstDay: number, event: Event, lang: Lang): SubsetFinding {
  const values = worlds.map((world) => valueText(world, family, month, lang));
  const ev = event[lang];
  const evCap = ev.charAt(0).toUpperCase() + ev.slice(1);
  if (worlds.length === 1) {
    const extra = family === "date" ? (lang === "en" ? ` (a ${DAYS.en[weekdayOfDate(worlds[0]!, firstDay)]})` : ` (${DAYS[lang][weekdayOfDate(worlds[0]!, firstDay)]})`) : "";
    const text = lang === "en" ? `Only ${values[0]}${extra} fits, so ${ev} was held on ${values[0]}.`
      : lang === "hi" ? `केवल ${values[0]}${extra} ही इन शर्तों पर खरा उतरता है, इसलिए ${ev} ${values[0]} को हुई थी।`
        : `ਸਿਰਫ਼ ${values[0]}${extra} ਹੀ ਇਨ੍ਹਾਂ ਸ਼ਰਤਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ, ਇਸ ਲਈ ${ev} ${values[0]} ਨੂੰ ਹੋਈ ਸੀ।`;
    return { sufficient: true, reason: tri(text, text, text) };
  }
  const shown = values.length > 6 ? [...values.slice(0, 5), lang === "en" ? "others" : lang === "hi" ? "अन्य" : "ਹੋਰ"] : values;
  const text = lang === "en" ? `${evCap} could have been held on ${orList(shown, "en")}, so the ${family === "memory" ? "day" : "date"} is not fixed.`
    : lang === "hi" ? `${ev} ${orList(shown, "hi")} को हो सकती थी, इसलिए ${family === "memory" ? "दिन" : "तारीख"} तय नहीं होता।`
      : `${ev} ${orList(shown, "pa")} ਨੂੰ ਹੋ ਸਕਦੀ ਸੀ, ਇਸ ਲਈ ${family === "memory" ? "ਦਿਨ" : "ਤਾਰੀਖ਼"} ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।`;
  return { sufficient: false, reason: tri(text, text, text) };
}

function fixReason(finding: SubsetFinding, build: (lang: Lang) => SubsetFinding): SubsetFinding {
  return { sufficient: finding.sufficient, reason: tri(build("en").reason.en, build("hi").reason.hi, build("pa").reason.pa) };
}

export interface CalModel {
  readonly family: "memory" | "date";
  readonly month: number;
  readonly firstDay: number;
  readonly truth: number;
  readonly statements: readonly (readonly CalClue[])[];
}

function memoryPool(rng: Rng, truth: number): CalClue[] {
  const clues: CalClue[] = [];
  for (let after = -1; after < truth; after += 1) for (let before = truth + 1; before <= 7; before += 1) {
    const clue: CalClue = { kind: "dayRange", after: after < 0 ? undefined : after, before: before > 6 ? undefined : before };
    if (clue.after === undefined && clue.before === undefined) continue;
    clues.push(clue);
  }
  for (let day = 0; day < 7; day += 1) if (day !== truth) clues.push({ kind: "notDay", day });
  return rng.shuffle(clues);
}

function datePool(rng: Rng, truth: number, days: number, firstDay: number): CalClue[] {
  const clues: CalClue[] = [{ kind: "isDay", day: weekdayOfDate(truth, firstDay) }, { kind: "parity", even: truth % 2 === 0 }];
  for (const span of [3, 5, 6, 8, 10, 12]) {
    const after = Math.max(0, truth - rng.int(1, span));
    const before = Math.min(days + 1, after + span + 1);
    if (before <= truth) continue;
    clues.push({ kind: "dateRange", after: after || undefined, before: before > days ? undefined : before });
  }
  return rng.shuffle(clues.filter((clue) => clue.kind !== "dateRange" || clue.after !== undefined || clue.before !== undefined));
}

function buildMonthOrMemory(rng: Rng, request: LaneRequest): DsCase | undefined {
  const count = request.statementCount;
  const family: "memory" | "date" = rng.chance(0.5) ? "memory" : "date";
  const event = rng.pick(EVENTS);
  const month = rng.pick([0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  const days = MONTH_DAYS[month]!;
  const firstDay = rng.int(0, 6);
  const worlds = family === "memory" ? [0, 1, 2, 3, 4, 5, 6] : Array.from({ length: days }, (_, i) => i + 1);
  const truth = family === "memory" ? rng.int(1, 5) : rng.int(3, days - 3);
  const pool = (family === "memory" ? memoryPool(rng, truth) : datePool(rng, truth, days, firstDay))
    .filter((clue) => worlds.filter((world) => calHolds(clue, world, family, firstDay)).length > 1);
  const rememberers = rng.shuffle([...MALE_NAMES, ...FEMALE_NAMES]).slice(0, 3);
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const statements: CalClue[][] = [];
    for (let s = 0; s < count; s += 1) statements.push(rng.shuffle(pool).slice(0, family === "memory" ? (rng.chance(0.3) ? 2 : 1) : (rng.chance(0.4) ? 2 : 1)));
    const preds = statements.map((clues) => (world: number) => clues.every((clue) => calHolds(clue, world, family, firstDay)));
    const redundant = statements.some((clues) => clues.length > 1 && clues.some((_, i) => {
      const without = clues.filter((__, j) => j !== i);
      return worlds.filter((w) => without.every((c) => calHolds(c, w, family, firstDay))).length === worlds.filter((w) => clues.every((c) => calHolds(c, w, family, firstDay))).length;
    }));
    if (redundant) continue;
    // Two ranges of the same kind in one statement read as a muddle ("after 23 August, and after 20 August but before 26 August").
    if (statements.some((clues) => clues.length > 1 && clues[0]!.kind === clues[1]!.kind && (clues[0]!.kind === "dateRange" || clues[0]!.kind === "dayRange"))) continue;
    if (!statementsAreDistinct(worlds, preds)) continue;
    const subsets = evaluateSubsets(worlds, preds, (world) => String(world));
    const findings: Record<number, SubsetFinding> = {};
    for (const mask of maskList(count)) {
      const kept = subsets[mask]!.worlds;
      const base = reasonFor(kept, family, month, firstDay, event, "en");
      findings[mask] = fixReason(base, (lang) => reasonFor(kept, family, month, firstDay, event, lang));
    }
    if (!classFits(findings, count, request)) continue;
    const total = statements.reduce((sum, clues) => sum + clues.length, 0);
    const difficulty = total <= 2 ? "Easy" : total <= 3 ? "Medium" : "Hard";
    if (request.difficulty && request.difficulty !== difficulty) continue;
    const m = (lang: Lang) => MONTHS[lang][month]!;
    const intro = family === "memory"
      ? tri(`${event.en.charAt(0).toUpperCase()}${event.en.slice(1)} was held on one day of a week that ran from Monday to Sunday.`,
        `सोमवार से रविवार तक के एक सप्ताह में किसी एक दिन ${event.hi} हुई थी।`,
        `ਸੋਮਵਾਰ ਤੋਂ ਐਤਵਾਰ ਤੱਕ ਦੇ ਇੱਕ ਹਫ਼ਤੇ ਵਿੱਚ ਕਿਸੇ ਇੱਕ ਦਿਨ ${event.pa} ਹੋਈ ਸੀ।`)
      : tri(`In a certain year, 1 ${m("en")} was a ${DAYS.en[firstDay]}. ${event.en.charAt(0).toUpperCase()}${event.en.slice(1)} was held on one day in ${m("en")} of that year.`,
        `किसी वर्ष 1 ${m("hi")} को ${DAYS.hi[firstDay]} था। उस वर्ष ${m("hi")} के किसी एक दिन ${event.hi} हुई थी।`,
        `ਕਿਸੇ ਸਾਲ 1 ${m("pa")} ਨੂੰ ${DAYS.pa[firstDay]} ਸੀ। ਉਸ ਸਾਲ ${m("pa")} ਦੇ ਕਿਸੇ ਇੱਕ ਦਿਨ ${event.pa} ਹੋਈ ਸੀ।`);
    const question = family === "memory"
      ? tri(`On which day of the week was ${event.en} held?`, `${event.hi} सप्ताह के किस दिन हुई थी?`, `${event.pa} ਹਫ਼ਤੇ ਦੇ ਕਿਸ ਦਿਨ ਹੋਈ ਸੀ?`)
      : tri(`On which date was ${event.en} held?`, `${event.hi} किस तारीख को हुई थी?`, `${event.pa} ਕਿਸ ਤਾਰੀਖ਼ ਨੂੰ ਹੋਈ ਸੀ?`);
    const model: CalModel = { family, month, firstDay, truth, statements };
    return {
      laneId: "DSF-QS-CALENDAR",
      familyId: family === "memory" ? "CAL-DAY-MEMORY" : "CAL-DATE-IN-MONTH",
      difficulty,
      intro,
      question,
      statements: statements.map((clues, s) => {
        const who = family === "memory" ? rememberers[s] : undefined;
        return tri(
          rememberText(who, clues.map((c, i) => clueText(c, event, month, "en", i === 0)), "en"),
          rememberText(who, clues.map((c, i) => clueText(c, event, month, "hi", i === 0)), "hi"),
          rememberText(who, clues.map((c, i) => clueText(c, event, month, "pa", i === 0)), "pa"),
        );
      }),
      findings,
      model,
      signature: `CAL:${event.en}:${JSON.stringify(model)}`,
    };
  }
  return undefined;
}

// ---------------------------------------------------------------- DATE-WEEKDAY (odd days)

const isLeap = (year: number) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

function daysFromEpoch(year: number, month: number, day: number): number {
  // Days since 1 January 1900 (a Monday).
  let total = 0;
  for (let y = 1900; y < year; y += 1) total += isLeap(y) ? 366 : 365;
  for (let m = 0; m < month; m += 1) total += m === 1 && isLeap(year) ? 29 : MONTH_DAYS[m]!;
  return total + day - 1;
}
export function weekdayOf(year: number, month: number, day: number): number { return daysFromEpoch(year, month, day) % 7; }

export type Anchor = { year: number; month: number; day: number };
export type OddClue = { kind: "anchor"; at: Anchor } | { kind: "notWeekend" } | { kind: "notDay"; day: number };

function dateText(at: Anchor, lang: Lang): string { return `${at.day} ${MONTHS[lang][at.month]} ${at.year}`; }

function oddClueText(clue: OddClue, target: Anchor, lang: Lang): string {
  if (clue.kind === "anchor") {
    const day = DAYS[lang][weekdayOf(clue.at.year, clue.at.month, clue.at.day)]!;
    return lang === "en" ? `${dateText(clue.at, lang)} was a ${day}.` : lang === "hi" ? `${dateText(clue.at, lang)} को ${day} था।` : `${dateText(clue.at, lang)} ਨੂੰ ${day} ਸੀ।`;
  }
  if (clue.kind === "notWeekend") {
    return lang === "en" ? `${dateText(target, lang)} was neither a Saturday nor a Sunday.`
      : lang === "hi" ? `${dateText(target, lang)} को न तो शनिवार था और न ही रविवार।` : `${dateText(target, lang)} ਨੂੰ ਨਾ ਸ਼ਨੀਵਾਰ ਸੀ ਅਤੇ ਨਾ ਹੀ ਐਤਵਾਰ।`;
  }
  const day = DAYS[lang][clue.day]!;
  return lang === "en" ? `${dateText(target, lang)} was not a ${day}.` : lang === "hi" ? `${dateText(target, lang)} को ${day} नहीं था।` : `${dateText(target, lang)} ਨੂੰ ${day} ਨਹੀਂ ਸੀ।`;
}

function oddReason(clues: readonly OddClue[], target: Anchor, lang: Lang): SubsetFinding {
  const truth = weekdayOf(target.year, target.month, target.day);
  const anchor = clues.find((clue): clue is Extract<OddClue, { kind: "anchor" }> => clue.kind === "anchor");
  if (anchor) {
    const a = anchor.at;
    const gapDays = daysFromEpoch(target.year, target.month, target.day) - daysFromEpoch(a.year, a.month, a.day);
    const odd = ((gapDays % 7) + 7) % 7;
    const from = DAYS[lang][weekdayOf(a.year, a.month, a.day)]!;
    const to = DAYS[lang][truth]!;
    const dir = gapDays > 0;
    const span = Math.abs(gapDays);
    const oddAbs = span % 7;
    const text = lang === "en"
      ? `From ${dateText(a, lang)} to ${dateText(target, lang)} there are ${span} days, which is ${Math.floor(span / 7)} week${Math.floor(span / 7) === 1 ? "" : "s"} and ${oddAbs} odd day${oddAbs === 1 ? "" : "s"}. Counting ${oddAbs} day${oddAbs === 1 ? "" : "s"} ${dir ? "forward" : "back"} from ${from} gives ${to}.`
      : lang === "hi"
        ? `${dateText(a, lang)} से ${dateText(target, lang)} तक ${span} दिन हैं, यानी ${Math.floor(span / 7)} सप्ताह और ${oddAbs} विषम दिन। ${from} से ${oddAbs} दिन ${dir ? "आगे" : "पीछे"} गिनने पर ${to} आता है।`
        : `${dateText(a, lang)} ਤੋਂ ${dateText(target, lang)} ਤੱਕ ${span} ਦਿਨ ਹਨ, ਯਾਨੀ ${Math.floor(span / 7)} ${Math.floor(span / 7) === 1 ? "ਹਫ਼ਤਾ" : "ਹਫ਼ਤੇ"} ਅਤੇ ${oddAbs} ਵਾਧੂ ਦਿਨ। ${from} ਤੋਂ ${oddAbs} ਦਿਨ ${dir ? "ਅੱਗੇ" : "ਪਿੱਛੇ"} ਗਿਣਨ 'ਤੇ ${to} ਆਉਂਦਾ ਹੈ।`;
    void odd;
    return { sufficient: true, reason: tri(text, text, text) };
  }
  const left = [0, 1, 2, 3, 4, 5, 6].filter((day) => clues.every((clue) => (clue.kind === "notWeekend" ? day < 5 : clue.kind === "notDay" ? day !== clue.day : true)));
  if (left.length === 1) {
    const text = lang === "en" ? `Only ${DAYS.en[left[0]!]} is left.` : lang === "hi" ? `केवल ${DAYS.hi[left[0]!]} बचता है।` : `ਸਿਰਫ਼ ${DAYS.pa[left[0]!]} ਬਚਦਾ ਹੈ।`;
    return { sufficient: true, reason: tri(text, text, text) };
  }
  const names = left.map((day) => DAYS[lang][day]!);
  const text = lang === "en" ? `This leaves ${andList(names, "en")} possible, so the day is not fixed.`
    : lang === "hi" ? `इससे ${andList(names, "hi")} में से कोई भी दिन संभव रहता है, इसलिए दिन तय नहीं होता।`
      : `ਇਸ ਨਾਲ ${andList(names, "pa")} ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਦਿਨ ਸੰਭਵ ਰਹਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਦਿਨ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।`;
  return { sufficient: false, reason: tri(text, text, text) };
}

export function oddAnswer(clues: readonly OddClue[], target: Anchor): number | undefined {
  if (clues.some((clue) => clue.kind === "anchor")) return weekdayOf(target.year, target.month, target.day);
  const left = [0, 1, 2, 3, 4, 5, 6].filter((day) => clues.every((clue) => (clue.kind === "notWeekend" ? day < 5 : clue.kind === "notDay" ? day !== clue.day : true)));
  return left.length === 1 ? left[0] : undefined;
}

export interface OddModel { readonly target: Anchor; readonly statements: readonly (readonly OddClue[])[] }

function buildOddDays(rng: Rng, request: LaneRequest): DsCase | undefined {
  const count = request.statementCount;
  const year = rng.int(1996, 2024);
  const month = rng.pick([0, 2, 4, 5, 7, 9, 11]);
  const day = rng.int(1, 28);
  const target: Anchor = { year, month, day };
  const truth = weekdayOf(year, month, day);
  const anchors: OddClue[] = [
    { kind: "anchor", at: { year: year - 1, month, day } },
    { kind: "anchor", at: { year: year + 1, month, day } },
    { kind: "anchor", at: { year, month, day: day <= 14 ? day + rng.int(9, 13) : day - rng.int(9, 13) } },
  ];
  const partial: OddClue[] = [
    ...(truth < 5 ? [{ kind: "notWeekend" } as OddClue] : []),
    ...[0, 1, 2, 3, 4, 5, 6].filter((d) => d !== truth).map((d) => ({ kind: "notDay", day: d }) as OddClue),
  ];
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const statements: OddClue[][] = [];
    for (let s = 0; s < count; s += 1) {
      statements.push(rng.chance(0.45) ? [rng.pick(anchors)] : [rng.pick(partial)]);
    }
    const keys = statements.map((clues) => JSON.stringify(clues));
    if (new Set(keys).size !== count) continue;
    const cluesOf = (mask: number) => statements.flatMap((clues, s) => (mask & (1 << s) ? clues : []));
    const findings: Record<number, SubsetFinding> = {};
    for (const mask of maskList(count)) {
      const clues = cluesOf(mask);
      findings[mask] = fixReason(oddReason(clues, target, "en"), (lang) => oddReason(clues, target, lang));
    }
    if (!classFits(findings, count, request)) continue;
    const difficulty = statements.some((clues) => clues.some((clue) => clue.kind === "anchor" && clue.at.year !== year)) ? "Hard" : "Medium";
    if (request.difficulty && request.difficulty !== difficulty) continue;
    const model: OddModel = { target, statements };
    return {
      laneId: "DSF-QS-CALENDAR",
      familyId: "CAL-DATE-WEEKDAY",
      difficulty,
      question: tri(`What day of the week was ${dateText(target, "en")}?`, `${dateText(target, "hi")} को सप्ताह का कौन-सा दिन था?`, `${dateText(target, "pa")} ਨੂੰ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`),
      statements: statements.map((clues) => tri(
        clues.map((c) => oddClueText(c, target, "en")).join(" "),
        clues.map((c) => oddClueText(c, target, "hi")).join(" "),
        clues.map((c) => oddClueText(c, target, "pa")).join(" "),
      )),
      findings,
      model,
      signature: `CALODD:${JSON.stringify(model)}`,
    };
  }
  return undefined;
}

export const CALENDAR_LANE: DsxLane = {
  laneId: "DSF-QS-CALENDAR",
  label: "Calendar",
  domainFamily: "REASONING",
  sourceChapter: "CAL-001",
  families: ["CAL-DAY-MEMORY", "CAL-DATE-IN-MONTH", "CAL-DATE-WEEKDAY"],
  supportsThree: true,
  generate: (rng, request) => (rng.chance(0.3) ? buildOddDays(rng, request) : buildMonthOrMemory(rng, request)),
};
