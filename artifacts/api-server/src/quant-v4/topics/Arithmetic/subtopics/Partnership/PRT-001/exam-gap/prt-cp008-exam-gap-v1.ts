/**
 * PRT-CP-008: partnership question types that SSC and banking papers ask often
 * but the frozen PRT-QL-001..112 authority does not cover.
 *
 * Served only when PRT-CP-008 or one of its QLs (PRT-QL-113..120) is requested
 * explicitly; the chapter mix keeps rotating through PRT-CP-001..007 only, so
 * the approved frozen chapter is untouched.
 *
 * Every number is a whole number. Each question is solved twice (the worked
 * steps and a separate cross-multiplied formula); if they disagree, or a line
 * breaks the explanation rules, that seed is dropped and the next one is tried.
 */
import { createPrt001Random, type Prt001Random } from "../foundation/random";
import { PRT_001_PERSON_NAMES, prt001PersonName } from "../foundation/localized-names-v1";
import type { Prt001Difficulty, Prt001Language } from "../foundation/types";

export const PRT_CP008_ID = "PRT-CP-008" as const;

export type PrtCp008Mode =
  | "PASTURE_RENT_SHARE"
  | "EQUAL_MULTIPLE_CAPITALS"
  | "CHAIN_RATIO_CAPITALS"
  | "TIME_FROM_CAPITAL_AND_PROFIT_FRACTIONS"
  | "MULTI_YEAR_STAGGERED_JOINS"
  | "PERCENT_OF_PROFIT"
  | "CAPITAL_FRACTIONS_OF_TOTAL"
  | "PASTURE_UNKNOWN_OXEN";

type AnswerKind = "MONEY" | "DURATION" | "PERCENT" | "COUNT";

export interface PrtCp008Entry {
  readonly qlId: `PRT-QL-${string}`;
  readonly mode: PrtCp008Mode;
  readonly title: string;
  readonly difficulty: Prt001Difficulty;
  readonly answerType: AnswerKind;
}

export const PRT_CP008_QLS: readonly PrtCp008Entry[] = Object.freeze([
  { qlId: "PRT-QL-113", mode: "PASTURE_RENT_SHARE", title: "Pasture rent shared by oxen × months", difficulty: "Medium", answerType: "MONEY" },
  { qlId: "PRT-QL-114", mode: "EQUAL_MULTIPLE_CAPITALS", title: "2A = 3B = 4C type capitals", difficulty: "Medium", answerType: "MONEY" },
  { qlId: "PRT-QL-115", mode: "CHAIN_RATIO_CAPITALS", title: "Capitals given as A : B and B : C", difficulty: "Easy", answerType: "MONEY" },
  { qlId: "PRT-QL-116", mode: "TIME_FROM_CAPITAL_AND_PROFIT_FRACTIONS", title: "Fraction of capital and fraction of profit give the time", difficulty: "Hard", answerType: "DURATION" },
  { qlId: "PRT-QL-117", mode: "MULTI_YEAR_STAGGERED_JOINS", title: "Partners join in later years of a multi-year business", difficulty: "Medium", answerType: "MONEY" },
  { qlId: "PRT-QL-118", mode: "PERCENT_OF_PROFIT", title: "Percent of the profit one partner gets", difficulty: "Easy", answerType: "PERCENT" },
  { qlId: "PRT-QL-119", mode: "CAPITAL_FRACTIONS_OF_TOTAL", title: "Capitals given as fractions of the total", difficulty: "Easy", answerType: "MONEY" },
  { qlId: "PRT-QL-120", mode: "PASTURE_UNKNOWN_OXEN", title: "Pasture rent: find the unknown number of oxen", difficulty: "Hard", answerType: "COUNT" },
]);

export const PRT_CP008_QL_IDS: readonly string[] = PRT_CP008_QLS.map((entry) => entry.qlId);

export function isPrtCp008QuestionLanguageId(questionLanguageId: string | undefined): boolean {
  return !!questionLanguageId && PRT_CP008_QL_IDS.includes(questionLanguageId);
}

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

type Tri = { readonly en: string; readonly hi: string; readonly pa: string };
const tri = (en: string, hi: string, pa: string): Tri => ({ en, hi, pa });

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const gcdAll = (values: readonly number[]) => values.reduce((g, v) => gcd(g, v), 0);
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
const lcmAll = (values: readonly number[]) => values.reduce((l, v) => lcm(l, v), 1);
const sum = (values: readonly number[]) => values.reduce((s, v) => s + v, 0);
const int = (r: Prt001Random, lo: number, hi: number) => lo + Math.floor(r.next() * (hi - lo + 1));
const whole = (n: number) => Number.isInteger(n) && n > 0;

/** Indian digit grouping: 1,20,000 */
function fmt(value: number): string {
  const digits = String(Math.abs(value));
  if (digits.length <= 3) return `${value < 0 ? "-" : ""}${digits}`;
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${value < 0 ? "-" : ""}${head},${digits.slice(-3)}`;
}
const money = (value: number) => `₹${fmt(value)}`;
const colon = (values: readonly number[]) => values.map(fmt).join(" : ");
const plus = (values: readonly number[]) => values.join(" + ");

function months(n: number): Tri {
  return tri(n === 1 ? "1 month" : `${n} months`, n === 1 ? "1 महीना" : `${n} महीने`, n === 1 ? "1 ਮਹੀਨਾ" : `${n} ਮਹੀਨੇ`);
}
function years(n: number): Tri {
  return tri(n === 1 ? "1 year" : `${n} years`, `${n} वर्ष`, n === 1 ? "1 ਸਾਲ" : `${n} ਸਾਲ`);
}
function dividing(g: number): Tri {
  return g > 1 ? tri(` (dividing by ${fmt(g)})`, ` (${fmt(g)} से भाग देने पर)`, ` (${fmt(g)} ਨਾਲ ਭਾਗ ਦੇਣ ਤੇ)`) : tri("", "", "");
}
function shareLine(name: Tri, part: number, total: number, pool: number, value: number): Tri {
  const calc = `${part}/${total} × ${money(pool)} = ${money(value)}`;
  return tri(`${name.en}'s share = ${calc}.`, `${name.hi} का हिस्सा = ${calc}।`, `${name.pa} ਦਾ ਹਿੱਸਾ = ${calc}।`);
}
function finalLine(answer: Tri): Tri {
  return tri(`So the answer is ${answer.en}.`, `अतः उत्तर ${answer.hi} है।`, `ਇਸ ਲਈ ਉੱਤਰ ${answer.pa} ਹੈ।`);
}
function person(name: string): Tri {
  return tri(prt001PersonName(name, "en"), prt001PersonName(name, "hi"), prt001PersonName(name, "pa"));
}
/** ratio after dividing by the HCF, with "= reduced" only when it changes */
function reduced(values: readonly number[]): { parts: number[]; g: number } {
  const g = gcdAll(values);
  return { parts: values.map((v) => v / g), g };
}

interface Built {
  readonly stem: Tri;
  readonly lines: readonly Tri[];
  readonly answer: number;
  /** wrong values a student reaches by a common slip, most likely first */
  readonly slips: readonly number[];
  /** the same answer from a different (cross-multiplied) route */
  readonly crossCheck: boolean;
  /** step used to fill options when the slips run out */
  readonly step: number;
  readonly limit?: number;
  readonly min?: number;
  readonly parameters: Record<string, string | number>;
}

function names(r: Prt001Random, count: number): Tri[] {
  return r.shuffle(PRT_001_PERSON_NAMES).slice(0, count).map(person);
}

/* ------------------------------------------------------------------ */
/* builders                                                            */
/* ------------------------------------------------------------------ */

function pastureNumbers(r: Prt001Random) {
  const oxen = [int(r, 5, 20), int(r, 5, 20), int(r, 5, 20)];
  const month = [int(r, 2, 9), int(r, 2, 9), int(r, 2, 9)];
  const weights = oxen.map((o, i) => o * month[i]!);
  const { parts, g } = reduced(weights);
  const total = sum(parts);
  const unit = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100]);
  return { oxen, month, weights, parts, g, total, unit, rent: total * unit };
}

function pastureRentShare(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const who = [a, b, c];
  const n = pastureNumbers(r);
  if (n.rent < 150 || n.rent > 20_000 || n.total > 60) return null;
  const t = int(r, 0, 2);
  const answer = n.parts[t]! * n.unit;
  const { oxen: o, month: m, weights: w } = n;
  const usage = (lang: keyof Tri) => who.map((p, i) => `${p[lang]}: ${o[i]} × ${m[i]} = ${w[i]}`).join("; ");
  const stem = tri(
    `${a.en}, ${b.en} and ${c.en} rent a pasture together. ${a.en} puts ${o[0]} oxen for ${m[0]} months, ${b.en} puts ${o[1]} oxen for ${m[1]} months and ${c.en} puts ${o[2]} oxen for ${m[2]} months. If the rent of the pasture is ${money(n.rent)}, how much should ${who[t]!.en} pay?`,
    `${a.hi}, ${b.hi} और ${c.hi} ने मिलकर एक चरागाह किराये पर लिया। ${a.hi} ने ${o[0]} बैल ${m[0]} महीने, ${b.hi} ने ${o[1]} बैल ${m[1]} महीने और ${c.hi} ने ${o[2]} बैल ${m[2]} महीने चराए। चरागाह का कुल किराया ${money(n.rent)} है, तो ${who[t]!.hi} को कितना किराया देना होगा?`,
    `${a.pa}, ${b.pa} ਅਤੇ ${c.pa} ਨੇ ਮਿਲ ਕੇ ਇੱਕ ਚਰਾਗਾਹ ਕਿਰਾਏ ਤੇ ਲਈ। ${a.pa} ਨੇ ${o[0]} ਬਲਦ ${m[0]} ਮਹੀਨੇ, ${b.pa} ਨੇ ${o[1]} ਬਲਦ ${m[1]} ਮਹੀਨੇ ਅਤੇ ${c.pa} ਨੇ ${o[2]} ਬਲਦ ${m[2]} ਮਹੀਨੇ ਚਰਾਏ। ਚਰਾਗਾਹ ਦਾ ਕੁੱਲ ਕਿਰਾਇਆ ${money(n.rent)} ਹੈ, ਤਾਂ ${who[t]!.pa} ਨੂੰ ਕਿੰਨਾ ਕਿਰਾਇਆ ਦੇਣਾ ਪਵੇਗਾ?`,
  );
  const ratio = n.g > 1 ? ` = ${colon(n.parts)}` : "";
  const d = dividing(n.g);
  const calc = `${n.parts[t]}/${n.total} × ${money(n.rent)} = ${money(answer)}`;
  const lines = [
    tri(
      `Rent is shared in the ratio of oxen × months: ${usage("en")}.`,
      `किराया बैल × महीने के अनुपात में बँटता है: ${usage("hi")}।`,
      `ਕਿਰਾਇਆ ਬਲਦ × ਮਹੀਨੇ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ: ${usage("pa")}।`,
    ),
    tri(
      `Ratio = ${colon(w)}${ratio}${d.en}; total ${plus(n.parts)} = ${n.total} parts.`,
      `अनुपात = ${colon(w)}${ratio}${d.hi}; कुल ${plus(n.parts)} = ${n.total} भाग।`,
      `ਅਨੁਪਾਤ = ${colon(w)}${ratio}${d.pa}; ਕੁੱਲ ${plus(n.parts)} = ${n.total} ਹਿੱਸੇ।`,
    ),
    tri(`${who[t]!.en}'s rent = ${calc}.`, `${who[t]!.hi} का किराया = ${calc}।`, `${who[t]!.pa} ਦਾ ਕਿਰਾਇਆ = ${calc}।`),
  ];
  return {
    stem, lines, answer,
    slips: [
      (n.rent * o[t]!) / sum(o), // oxen only
      (n.rent * m[t]!) / sum(m), // months only
      ...[0, 1, 2].filter((i) => i !== t).map((i) => n.parts[i]! * n.unit), // another partner's rent
      n.rent / 3,
    ],
    crossCheck: answer * sum(w) === n.rent * w[t]!,
    step: n.unit,
    parameters: { rent: n.rent, oxen: o.join(","), months: m.join(","), target: t },
  };
}

function pastureUnknownOxen(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const n = pastureNumbers(r);
  if (n.rent < 150 || n.rent > 20_000 || n.total > 60) return null;
  const { oxen: o, month: m, weights: w } = n;
  const paidC = n.parts[2]! * n.unit;
  const others = w[0]! + w[1]!;
  const restRent = n.rent - paidC;
  const oxMonthsC = (others * paidC) / restRent;
  const answer = oxMonthsC / m[2]!;
  if (!whole(oxMonthsC) || answer !== o[2]) return null;
  const stem = tri(
    `${a.en}, ${b.en} and ${c.en} rent a pasture for ${money(n.rent)}. ${a.en} puts ${o[0]} oxen for ${m[0]} months, ${b.en} puts ${o[1]} oxen for ${m[1]} months and ${c.en} puts some oxen for ${m[2]} months. If ${c.en} pays ${money(paidC)} of the rent, how many oxen did ${c.en} put in?`,
    `${a.hi}, ${b.hi} और ${c.hi} ने ${money(n.rent)} में एक चरागाह किराये पर लिया। ${a.hi} ने ${o[0]} बैल ${m[0]} महीने, ${b.hi} ने ${o[1]} बैल ${m[1]} महीने और ${c.hi} ने कुछ बैल ${m[2]} महीने चराए। यदि ${c.hi} ने किराये के ${money(paidC)} दिए, तो ${c.hi} ने कितने बैल चराए?`,
    `${a.pa}, ${b.pa} ਅਤੇ ${c.pa} ਨੇ ${money(n.rent)} ਵਿੱਚ ਇੱਕ ਚਰਾਗਾਹ ਕਿਰਾਏ ਤੇ ਲਈ। ${a.pa} ਨੇ ${o[0]} ਬਲਦ ${m[0]} ਮਹੀਨੇ, ${b.pa} ਨੇ ${o[1]} ਬਲਦ ${m[1]} ਮਹੀਨੇ ਅਤੇ ${c.pa} ਨੇ ਕੁਝ ਬਲਦ ${m[2]} ਮਹੀਨੇ ਚਰਾਏ। ਜੇ ${c.pa} ਨੇ ਕਿਰਾਏ ਦੇ ${money(paidC)} ਦਿੱਤੇ, ਤਾਂ ${c.pa} ਨੇ ਕਿੰਨੇ ਬਲਦ ਚਰਾਏ?`,
  );
  const use = `${o[0]} × ${m[0]} + ${o[1]} × ${m[1]} = ${w[0]} + ${w[1]} = ${others}`;
  const pay = `${money(n.rent)} − ${money(paidC)} = ${money(restRent)}`;
  const scale = `${others} × ${fmt(paidC)} ÷ ${fmt(restRent)} = ${oxMonthsC}`;
  const lines = [
    tri(
      `${a.en} and ${b.en} use ${use} ox-months, and they pay ${pay}.`,
      `${a.hi} और ${b.hi} के बैल × महीने = ${use}, और वे ${pay} देते हैं।`,
      `${a.pa} ਅਤੇ ${b.pa} ਦੇ ਬਲਦ × ਮਹੀਨੇ = ${use}, ਅਤੇ ਉਹ ${pay} ਦਿੰਦੇ ਹਨ।`,
    ),
    tri(
      `Rent follows ox-months, so ${c.en}'s ox-months = ${scale}.`,
      `किराया बैल × महीने के अनुपात में है, इसलिए ${c.hi} के बैल × महीने = ${scale}।`,
      `ਕਿਰਾਇਆ ਬਲਦ × ਮਹੀਨੇ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ${c.pa} ਦੇ ਬਲਦ × ਮਹੀਨੇ = ${scale}।`,
    ),
    tri(
      `${c.en} kept them for ${m[2]} months, so the number of oxen = ${oxMonthsC} ÷ ${m[2]} = ${answer}.`,
      `${c.hi} ने बैल ${m[2]} महीने चराए, इसलिए बैलों की संख्या = ${oxMonthsC} ÷ ${m[2]} = ${answer}।`,
      `${c.pa} ਨੇ ਬਲਦ ${m[2]} ਮਹੀਨੇ ਚਰਾਏ, ਇਸ ਲਈ ਬਲਦਾਂ ਦੀ ਗਿਣਤੀ = ${oxMonthsC} ÷ ${m[2]} = ${answer}।`,
    ),
  ];
  return {
    stem, lines, answer,
    slips: [
      (others * paidC) / n.rent / m[2]!, // compared with the whole rent instead of the others' rent
      oxMonthsC <= 60 ? oxMonthsC : 0, // stopped at ox-months
      (others * paidC) / restRent / (m[0]! + m[1]!) * 2, // used the others' average months
      answer + 1, answer - 1,
    ],
    crossCheck: paidC * (others + o[2]! * m[2]!) === n.rent * o[2]! * m[2]!,
    step: 1,
    min: 2,
    parameters: { rent: n.rent, paidByC: paidC, oxen: `${o[0]},${o[1]},?`, months: m.join(",") },
  };
}

function equalMultipleCapitals(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const who = [a, b, c];
  const k = r.shuffle([2, 3, 4, 5, 6, 7]).slice(0, 3);
  const L = lcmAll(k);
  const parts = k.map((x) => L / x);
  const total = sum(parts);
  if (L > 140 || total > 60) return null;
  const unit = r.pick([500, 1_000, 1_500, 2_000, 2_500, 3_000, 4_000, 5_000]);
  const profit = total * unit;
  const t = int(r, 0, 2);
  const answer = parts[t]! * unit;
  const stem = tri(
    `In a business, ${k[0]} times ${a.en}'s capital = ${k[1]} times ${b.en}'s capital = ${k[2]} times ${c.en}'s capital. All three invest for the same period. Out of a profit of ${money(profit)}, find ${who[t]!.en}'s share.`,
    `एक व्यवसाय में ${a.hi} की पूंजी का ${k[0]} गुना = ${b.hi} की पूंजी का ${k[1]} गुना = ${c.hi} की पूंजी का ${k[2]} गुना है। तीनों ने समान अवधि के लिए निवेश किया। ${money(profit)} के लाभ में ${who[t]!.hi} का हिस्सा ज्ञात कीजिए।`,
    `ਇੱਕ ਕਾਰੋਬਾਰ ਵਿੱਚ ${a.pa} ਦੀ ਪੂੰਜੀ ਦਾ ${k[0]} ਗੁਣਾ = ${b.pa} ਦੀ ਪੂੰਜੀ ਦਾ ${k[1]} ਗੁਣਾ = ${c.pa} ਦੀ ਪੂੰਜੀ ਦਾ ${k[2]} ਗੁਣਾ ਹੈ। ਤਿੰਨਾਂ ਨੇ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਨਿਵੇਸ਼ ਕੀਤਾ। ${money(profit)} ਦੇ ਮੁਨਾਫ਼ੇ ਵਿੱਚੋਂ ${who[t]!.pa} ਦਾ ਹਿੱਸਾ ਕੱਢੋ।`,
  );
  const each = (lang: keyof Tri, of: (p: Tri) => string, unitWord: string) =>
    who.map((p, i) => `${of(p)} = ${L} ÷ ${k[i]} = ${parts[i]} ${unitWord}`).join(", ");
  const lines = [
    tri(
      `Take the equal value as ${L}, the LCM of ${k[0]}, ${k[1]} and ${k[2]}. Then ${each("en", (p) => `${p.en}'s capital`, "parts")}.`,
      `बराबर मान ${L} मान लीजिए (${k[0]}, ${k[1]} और ${k[2]} का लघुत्तम समापवर्त्य)। तब ${each("hi", (p) => `${p.hi} की पूंजी`, "भाग")}।`,
      `ਬਰਾਬਰ ਮੁੱਲ ${L} ਮੰਨੋ (${k[0]}, ${k[1]} ਅਤੇ ${k[2]} ਦਾ ਲਘੂਤਮ ਸਮਾਪਵਰਤਕ)। ਤਾਂ ${each("pa", (p) => `${p.pa} ਦੀ ਪੂੰਜੀ`, "ਹਿੱਸੇ")}।`,
    ),
    tri(
      `Time is the same, so profit ratio = capital ratio = ${colon(parts)}; total ${total} parts. (Not ${colon(k)}: a bigger multiplier means a smaller capital.)`,
      `समय बराबर है, इसलिए लाभ अनुपात = पूंजी अनुपात = ${colon(parts)}; कुल ${total} भाग। (${colon(k)} नहीं: बड़ा गुणक मतलब छोटी पूंजी।)`,
      `ਸਮਾਂ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਮੁਨਾਫ਼ਾ ਅਨੁਪਾਤ = ਪੂੰਜੀ ਅਨੁਪਾਤ = ${colon(parts)}; ਕੁੱਲ ${total} ਹਿੱਸੇ। (${colon(k)} ਨਹੀਂ: ਵੱਡਾ ਗੁਣਕ ਮਤਲਬ ਛੋਟੀ ਪੂੰਜੀ।)`,
    ),
    shareLine(who[t]!, parts[t]!, total, profit, answer),
  ];
  // cross-check with 1/k fractions: share × Σ(product/k_i) = profit × product/k_t
  const product = k[0]! * k[1]! * k[2]!;
  return {
    stem, lines, answer,
    slips: [
      (profit * k[t]!) / sum(k), // used the multipliers as the ratio
      ...[0, 1, 2].filter((i) => i !== t).map((i) => parts[i]! * unit),
      profit / 3,
    ],
    crossCheck: answer * sum(k.map((x) => product / x)) === profit * (product / k[t]!),
    step: unit,
    parameters: { multipliers: k.join(","), profit, target: t },
  };
}

const COPRIME_PAIRS: readonly [number, number][] = [
  [1, 2], [2, 3], [3, 4], [4, 5], [2, 5], [3, 5], [5, 6], [3, 7], [4, 7], [5, 7], [5, 8], [7, 8], [3, 2], [4, 3], [5, 4], [5, 3], [7, 4], [7, 5],
];

function chainRatioCapitals(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const who = [a, b, c];
  const [a1, b1] = r.pick(COPRIME_PAIRS);
  const [b2, c2] = r.pick(COPRIME_PAIRS);
  if (b1 === b2) return null;
  const L = lcm(b1, b2);
  const m1 = L / b1, m2 = L / b2;
  const raw = [a1 * m1, L, c2 * m2];
  const { parts, g } = reduced(raw);
  const total = sum(parts);
  if (total > 60) return null;
  const unit = r.pick([1_000, 2_000, 2_500, 3_000, 4_000, 5_000, 6_000, 8_000, 10_000]);
  const profit = total * unit;
  const t = int(r, 0, 2);
  const answer = parts[t]! * unit;
  const stem = tri(
    `${a.en}, ${b.en} and ${c.en} start a business for the same period. ${a.en}'s and ${b.en}'s capitals are in the ratio ${a1} : ${b1}, and ${b.en}'s and ${c.en}'s capitals are in the ratio ${b2} : ${c2}. Out of a profit of ${money(profit)}, find ${who[t]!.en}'s share.`,
    `${a.hi}, ${b.hi} और ${c.hi} ने समान अवधि के लिए एक व्यवसाय शुरू किया। ${a.hi} और ${b.hi} की पूंजी का अनुपात ${a1} : ${b1} है तथा ${b.hi} और ${c.hi} की पूंजी का अनुपात ${b2} : ${c2} है। ${money(profit)} के लाभ में ${who[t]!.hi} का हिस्सा ज्ञात कीजिए।`,
    `${a.pa}, ${b.pa} ਅਤੇ ${c.pa} ਨੇ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਇੱਕ ਕਾਰੋਬਾਰ ਸ਼ੁਰੂ ਕੀਤਾ। ${a.pa} ਅਤੇ ${b.pa} ਦੀ ਪੂੰਜੀ ਦਾ ਅਨੁਪਾਤ ${a1} : ${b1} ਹੈ ਅਤੇ ${b.pa} ਅਤੇ ${c.pa} ਦੀ ਪੂੰਜੀ ਦਾ ਅਨੁਪਾਤ ${b2} : ${c2} ਹੈ। ${money(profit)} ਦੇ ਮੁਨਾਫ਼ੇ ਵਿੱਚੋਂ ${who[t]!.pa} ਦਾ ਹਿੱਸਾ ਕੱਢੋ।`,
  );
  const scaled = (x: number, y: number, m: number) => (m > 1 ? `${x} : ${y} = ${x * m} : ${y * m} (× ${m})` : `${x} : ${y}`);
  const first = scaled(a1, b1, m1), second = scaled(b2, c2, m2);
  const joined = `${colon(raw)}${g > 1 ? ` = ${colon(parts)}` : ""}`;
  const lines = [
    tri(
      `Make ${b.en}'s part the same in both ratios (LCM of ${b1} and ${b2} = ${L}): ${a.en} : ${b.en} = ${first}, ${b.en} : ${c.en} = ${second}.`,
      `दोनों अनुपातों में ${b.hi} का भाग बराबर कीजिए (${b1} और ${b2} का लघुत्तम समापवर्त्य = ${L}): ${a.hi} : ${b.hi} = ${first}, ${b.hi} : ${c.hi} = ${second}।`,
      `ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${b.pa} ਦਾ ਹਿੱਸਾ ਬਰਾਬਰ ਕਰੋ (${b1} ਅਤੇ ${b2} ਦਾ ਲਘੂਤਮ ਸਮਾਪਵਰਤਕ = ${L}): ${a.pa} : ${b.pa} = ${first}, ${b.pa} : ${c.pa} = ${second}।`,
    ),
    tri(
      `So ${a.en} : ${b.en} : ${c.en} = ${joined}. Time is the same, so profit is shared in this ratio; total ${total} parts.`,
      `अतः ${a.hi} : ${b.hi} : ${c.hi} = ${joined}। समय बराबर है, इसलिए लाभ इसी अनुपात में बँटेगा; कुल ${total} भाग।`,
      `ਇਸ ਤਰ੍ਹਾਂ ${a.pa} : ${b.pa} : ${c.pa} = ${joined}। ਸਮਾਂ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਮੁਨਾਫ਼ਾ ਇਸੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਜਾਵੇਗਾ; ਕੁੱਲ ${total} ਹਿੱਸੇ।`,
    ),
    shareLine(who[t]!, parts[t]!, total, profit, answer),
  ];
  const naive = [a1, b1, c2];
  return {
    stem, lines, answer,
    slips: [
      (profit * naive[t]!) / sum(naive), // joined the two ratios without matching B
      ...[0, 1, 2].filter((i) => i !== t).map((i) => parts[i]! * unit),
      profit / 3,
    ],
    // A/B = a1/b1 and B/C = b2/c2 must hold for the parts used
    crossCheck: parts[0]! * b1 === parts[1]! * a1 && parts[1]! * c2 === parts[2]! * b2 && answer * total === profit * parts[t]!,
    step: unit,
    parameters: { ratioAB: `${a1}:${b1}`, ratioBC: `${b2}:${c2}`, profit, target: t },
  };
}

const CAPITAL_FRACTIONS: readonly [number, number][] = [[1, 4], [1, 3], [1, 5], [2, 5], [3, 8], [2, 7], [3, 10], [1, 6], [2, 9]];

function timeFromFractions(r: Prt001Random): Built | null {
  const [a, b] = names(r, 2) as [Tri, Tri];
  const [n, d] = r.pick(CAPITAL_FRACTIONS);
  const ta = int(r, 6, 18);
  const tb = int(r, 2, 24);
  const wa = n * ta, wb = (d - n) * tb;
  const { parts } = reduced([wa, wb]);
  const [pa, pb] = parts as [number, number];
  const q = pa + pb;
  if (q > 12 || pa === pb) return null;
  const answer = (n * ta * pb) / ((d - n) * pa);
  if (answer !== tb) return null;
  const share = `${pb}/${q}`, rest = `${pa}/${q}`;
  const stem = tri(
    `In a business, ${a.en} puts in ${n}/${d} of the total capital for ${ta} months and ${b.en} puts in the rest. ${b.en} receives ${share} of the profit. For how many months was ${b.en}'s money in the business?`,
    `एक व्यवसाय में ${a.hi} ने कुल पूंजी का ${n}/${d} भाग ${ta} महीने के लिए लगाया और बाकी पूंजी ${b.hi} ने लगाई। ${b.hi} को लाभ का ${share} भाग मिला। ${b.hi} का पैसा कितने महीने व्यवसाय में लगा रहा?`,
    `ਇੱਕ ਕਾਰੋਬਾਰ ਵਿੱਚ ${a.pa} ਨੇ ਕੁੱਲ ਪੂੰਜੀ ਦਾ ${n}/${d} ਹਿੱਸਾ ${ta} ਮਹੀਨਿਆਂ ਲਈ ਲਗਾਇਆ ਅਤੇ ਬਾਕੀ ਪੂੰਜੀ ${b.pa} ਨੇ ਲਗਾਈ। ${b.pa} ਨੂੰ ਮੁਨਾਫ਼ੇ ਦਾ ${share} ਹਿੱਸਾ ਮਿਲਿਆ। ${b.pa} ਦਾ ਪੈਸਾ ਕਿੰਨੇ ਮਹੀਨੇ ਕਾਰੋਬਾਰ ਵਿੱਚ ਲੱਗਿਆ ਰਿਹਾ?`,
  );
  const partsWord = (x: number) => tri(x === 1 ? "1 part" : `${x} parts`, `${x} भाग`, x === 1 ? "1 ਹਿੱਸਾ" : `${x} ਹਿੱਸੇ`);
  const has = (p: Tri, x: number) => tri(
    `${p.en} has ${partsWord(x).en}`,
    `${p.hi} ${x === 1 ? "का" : "के"} ${partsWord(x).hi}`,
    `${p.pa} ${x === 1 ? "ਦਾ" : "ਦੇ"} ${partsWord(x).pa}`,
  );
  const bParts = `${d} − ${n} = ${d - n}`;
  const left = n * ta * pb, right = (d - n) * pa;
  const solve = `(${n} × ${ta}) : (${d - n} × x) = ${pa} : ${pb}, so ${d - n} × x × ${pa} = ${n} × ${ta} × ${pb}, x = ${left} ÷ ${right} = ${answer}`;
  const solveHi = `(${n} × ${ta}) : (${d - n} × x) = ${pa} : ${pb}, इसलिए ${d - n} × x × ${pa} = ${n} × ${ta} × ${pb}, x = ${left} ÷ ${right} = ${answer}`;
  const solvePa = `(${n} × ${ta}) : (${d - n} × x) = ${pa} : ${pb}, ਇਸ ਲਈ ${d - n} × x × ${pa} = ${n} × ${ta} × ${pb}, x = ${left} ÷ ${right} = ${answer}`;
  const lines = [
    tri(
      `Take the capital as ${d} parts: ${has(a, n).en}, so ${b.en} has ${bParts} parts.`,
      `पूंजी को ${d} भाग मानें: ${has(a, n).hi}, इसलिए ${b.hi} के ${bParts} भाग।`,
      `ਪੂੰਜੀ ਨੂੰ ${d} ਹਿੱਸੇ ਮੰਨੋ: ${has(a, n).pa}, ਇਸ ਲਈ ${b.pa} ਦੇ ${bParts} ਹਿੱਸੇ।`,
    ),
    tri(
      `${b.en} gets ${share} of the profit, so ${a.en} gets 1 − ${share} = ${rest}; profit ratio ${a.en} : ${b.en} = ${pa} : ${pb}.`,
      `${b.hi} को लाभ का ${share} मिला, इसलिए ${a.hi} को 1 − ${share} = ${rest}; लाभ अनुपात ${a.hi} : ${b.hi} = ${pa} : ${pb}।`,
      `${b.pa} ਨੂੰ ਮੁਨਾਫ਼ੇ ਦਾ ${share} ਮਿਲਿਆ, ਇਸ ਲਈ ${a.pa} ਨੂੰ 1 − ${share} = ${rest}; ਮੁਨਾਫ਼ਾ ਅਨੁਪਾਤ ${a.pa} : ${b.pa} = ${pa} : ${pb}।`,
    ),
    tri(
      `Profit ratio = capital × months. Let ${b.en}'s months be x: ${solve}.`,
      `लाभ अनुपात = पूंजी × महीने। ${b.hi} के महीने x मानें: ${solveHi}।`,
      `ਮੁਨਾਫ਼ਾ ਅਨੁਪਾਤ = ਪੂੰਜੀ × ਮਹੀਨੇ। ${b.pa} ਦੇ ਮਹੀਨੇ x ਮੰਨੋ: ${solvePa}।`,
    ),
  ];
  return {
    stem, lines, answer,
    slips: [
      (ta * pb) / pa, // ignored the capital fractions
      (n * ta * pa) / ((d - n) * pb), // put the profit ratio the wrong way round
      ((d - n) * ta * pb) / (n * pa), // swapped the capital parts
      answer + 1, answer - 1, answer + 2,
    ],
    // B's fraction of profit from the found time must be pb / q
    crossCheck: (d - n) * answer * q === pb * (n * ta + (d - n) * answer),
    step: 1,
    limit: 36,
    parameters: { capitalFractionA: `${n}/${d}`, monthsA: ta, profitFractionB: share },
  };
}

function multiYearJoins(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const who = [a, b, c];
  const N = r.pick([3, 4]);
  const y1 = int(r, 1, N - 2);
  const y2 = int(r, y1 + 1, N - 1);
  const yrs = [N, N - y1, N - y2];
  const cap = [0, 1, 2].map(() => int(r, 4, 30) * 5_000);
  const w = cap.map((x, i) => x * yrs[i]!);
  const { parts, g } = reduced(w);
  const total = sum(parts);
  if (total > 40) return null;
  const unit = r.pick([2_000, 4_000, 5_000, 8_000, 10_000, 12_000, 15_000, 20_000]);
  const profit = total * unit;
  if (profit > 20_00_000) return null;
  const t = int(r, 0, 2);
  const answer = parts[t]! * unit;
  const stem = tri(
    `${a.en} starts a business with ${money(cap[0]!)}. After ${years(y1).en} ${b.en} joins with ${money(cap[1]!)}, and ${years(y2).en} after the start ${c.en} joins with ${money(cap[2]!)}. At the end of ${years(N).en} the profit is ${money(profit)}. Find ${who[t]!.en}'s share.`,
    `${a.hi} ने ${money(cap[0]!)} से एक व्यवसाय शुरू किया। ${years(y1).hi} बाद ${b.hi} ने ${money(cap[1]!)} लगाए और शुरुआत से ${years(y2).hi} बाद ${c.hi} ने ${money(cap[2]!)} लगाए। ${years(N).hi} के अंत में लाभ ${money(profit)} हुआ। ${who[t]!.hi} का हिस्सा ज्ञात कीजिए।`,
    `${a.pa} ਨੇ ${money(cap[0]!)} ਨਾਲ ਇੱਕ ਕਾਰੋਬਾਰ ਸ਼ੁਰੂ ਕੀਤਾ। ${years(y1).pa} ਬਾਅਦ ${b.pa} ਨੇ ${money(cap[1]!)} ਲਗਾਏ ਅਤੇ ਸ਼ੁਰੂ ਤੋਂ ${years(y2).pa} ਬਾਅਦ ${c.pa} ਨੇ ${money(cap[2]!)} ਲਗਾਏ। ${N} ਸਾਲਾਂ ਦੇ ਅੰਤ ਵਿੱਚ ਮੁਨਾਫ਼ਾ ${money(profit)} ਹੋਇਆ। ${who[t]!.pa} ਦਾ ਹਿੱਸਾ ਕੱਢੋ।`,
  );
  const inYears = `${a.en} ${N}, ${b.en} ${N} − ${y1} = ${yrs[1]}, ${c.en} ${N} − ${y2} = ${yrs[2]}`;
  const inYearsHi = `${a.hi} ${N}, ${b.hi} ${N} − ${y1} = ${yrs[1]}, ${c.hi} ${N} − ${y2} = ${yrs[2]}`;
  const inYearsPa = `${a.pa} ${N}, ${b.pa} ${N} − ${y1} = ${yrs[1]}, ${c.pa} ${N} − ${y2} = ${yrs[2]}`;
  const prod = (lang: keyof Tri) => who.map((p, i) => `${p[lang]}: ${money(cap[i]!)} × ${yrs[i]} = ${fmt(w[i]!)}`).join("; ");
  const d = dividing(g);
  const lines = [
    tri(`Years in the business: ${inYears}.`, `व्यवसाय में वर्ष: ${inYearsHi}।`, `ਕਾਰੋਬਾਰ ਵਿੱਚ ਸਾਲ: ${inYearsPa}।`),
    tri(`Capital × years: ${prod("en")}.`, `पूंजी × वर्ष: ${prod("hi")}।`, `ਪੂੰਜੀ × ਸਾਲ: ${prod("pa")}।`),
    tri(
      `Ratio = ${colon(w)} = ${colon(parts)}${d.en}; total ${total} parts.`,
      `अनुपात = ${colon(w)} = ${colon(parts)}${d.hi}; कुल ${total} भाग।`,
      `ਅਨੁਪਾਤ = ${colon(w)} = ${colon(parts)}${d.pa}; ਕੁੱਲ ${total} ਹਿੱਸੇ।`,
    ),
    shareLine(who[t]!, parts[t]!, total, profit, answer),
  ];
  const joinYears = [N, y1, y2]; // used the joining year as the time
  const jw = cap.map((x, i) => x * joinYears[i]!);
  return {
    stem, lines, answer,
    slips: [
      (profit * cap[t]!) / sum(cap), // ignored time
      (profit * jw[t]!) / sum(jw),
      ...[0, 1, 2].filter((i) => i !== t).map((i) => parts[i]! * unit),
    ],
    crossCheck: answer * sum(w) === profit * w[t]!,
    step: unit,
    parameters: { capitals: cap.join(","), joinAfterYears: `0,${y1},${y2}`, totalYears: N, profit, target: t },
  };
}

function percentOfProfit(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const who = [a, b, c];
  const parts = [int(r, 1, 9), int(r, 1, 9), int(r, 1, 9)];
  const total = sum(parts);
  if (![4, 5, 10, 20, 25].includes(total) || gcdAll(parts) !== 1) return null;
  const mo = [0, 1, 2].map(() => r.pick([12, 12, 10, 9, 8, 6, 4]));
  const K = lcmAll(mo) * 1_000 * int(r, 1, 4);
  const cap = parts.map((p, i) => (p * K) / mo[i]!);
  if (cap.some((x) => !whole(x) || x % 1_000 !== 0 || x < 10_000 || x > 5_00_000)) return null;
  const w = cap.map((x, i) => x * mo[i]!);
  const g = gcdAll(w);
  const t = int(r, 0, 2);
  const answer = (parts[t]! * 100) / total;
  // "6 महीने के लिए ₹60,000": the months come first in hi/pa so two numbers never sit side by side
  const put = (lang: keyof Tri, i: number) =>
    lang === "en" ? `${money(cap[i]!)} for ${months(mo[i]!).en}` : lang === "hi" ? `${months(mo[i]!).hi} के लिए ${money(cap[i]!)}` : `${mo[i]} ਮਹੀਨਿਆਂ ਲਈ ${money(cap[i]!)}`;
  const stem = tri(
    `In a business, ${a.en} invests ${put("en", 0)}, ${b.en} invests ${put("en", 1)} and ${c.en} invests ${put("en", 2)}. What percent of the total profit does ${who[t]!.en} get?`,
    `एक व्यवसाय में ${a.hi} ने ${put("hi", 0)}, ${b.hi} ने ${put("hi", 1)} और ${c.hi} ने ${put("hi", 2)} लगाए। कुल लाभ का कितना प्रतिशत ${who[t]!.hi} को मिलेगा?`,
    `ਇੱਕ ਕਾਰੋਬਾਰ ਵਿੱਚ ${a.pa} ਨੇ ${put("pa", 0)}, ${b.pa} ਨੇ ${put("pa", 1)} ਅਤੇ ${c.pa} ਨੇ ${put("pa", 2)} ਲਗਾਏ। ਕੁੱਲ ਮੁਨਾਫ਼ੇ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${who[t]!.pa} ਨੂੰ ਮਿਲੇਗਾ?`,
  );
  const prod = (lang: keyof Tri) => who.map((p, i) => `${p[lang]}: ${money(cap[i]!)} × ${mo[i]} = ${fmt(w[i]!)}`).join("; ");
  const d = dividing(g);
  const pct = `${parts[t]}/${total} × 100% = ${answer}%`;
  const lines = [
    tri(`Capital × months: ${prod("en")}.`, `पूंजी × महीने: ${prod("hi")}।`, `ਪੂੰਜੀ × ਮਹੀਨੇ: ${prod("pa")}।`),
    tri(
      `Ratio = ${colon(w)} = ${colon(parts)}${d.en}; total ${total} parts.`,
      `अनुपात = ${colon(w)} = ${colon(parts)}${d.hi}; कुल ${total} भाग।`,
      `ਅਨੁਪਾਤ = ${colon(w)} = ${colon(parts)}${d.pa}; ਕੁੱਲ ${total} ਹਿੱਸੇ।`,
    ),
    tri(
      `${who[t]!.en}'s part of the profit = ${pct}.`,
      `लाभ में ${who[t]!.hi} का भाग = ${pct}।`,
      `ਮੁਨਾਫ਼ੇ ਵਿੱਚ ${who[t]!.pa} ਦਾ ਹਿੱਸਾ = ${pct}।`,
    ),
  ];
  return {
    stem, lines, answer,
    slips: [
      (cap[t]! * 100) / sum(cap), // ignored months
      ...[0, 1, 2].filter((i) => i !== t).map((i) => (parts[i]! * 100) / total),
      (mo[t]! * 100) / sum(mo),
    ],
    crossCheck: answer * sum(w) === 100 * w[t]!,
    step: 5,
    limit: 95,
    parameters: { capitals: cap.join(","), months: mo.join(","), target: t },
  };
}

const FRACTION_PAIRS: readonly [[number, number], [number, number]][] = [
  [[1, 3], [1, 4]], [[1, 2], [1, 3]], [[1, 4], [1, 5]], [[2, 5], [1, 3]], [[1, 3], [1, 6]],
  [[1, 5], [3, 10]], [[1, 4], [1, 6]], [[2, 7], [1, 3]], [[1, 2], [1, 5]], [[3, 8], [1, 4]], [[1, 6], [1, 4]],
];

function capitalFractions(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const who = [a, b, c];
  const [[na, da], [nb, db]] = r.pick(FRACTION_PAIRS);
  const L = lcm(da, db);
  const raw = [(na * L) / da, (nb * L) / db];
  raw.push(L - raw[0]! - raw[1]!);
  if (raw[2]! <= 0) return null;
  const { parts, g } = reduced(raw);
  const total = sum(parts);
  const unit = r.pick([1_000, 2_000, 2_500, 3_000, 4_000, 5_000, 6_000, 10_000]);
  const profit = total * unit;
  const t = r.pick([2, 2, 2, 0, 1]);
  const answer = parts[t]! * unit;
  const stem = tri(
    `${a.en} puts in ${na}/${da} of the capital of a business, ${b.en} puts in ${nb}/${db} and ${c.en} puts in the rest, all for the same period. Out of a profit of ${money(profit)}, find ${who[t]!.en}'s share.`,
    `एक व्यवसाय की पूंजी का ${na}/${da} भाग ${a.hi} ने, ${nb}/${db} भाग ${b.hi} ने और बाकी ${c.hi} ने लगाया; सभी ने समान अवधि के लिए निवेश किया। ${money(profit)} के लाभ में ${who[t]!.hi} का हिस्सा ज्ञात कीजिए।`,
    `ਇੱਕ ਕਾਰੋਬਾਰ ਦੀ ਪੂੰਜੀ ਦਾ ${na}/${da} ਹਿੱਸਾ ${a.pa} ਨੇ, ${nb}/${db} ਹਿੱਸਾ ${b.pa} ਨੇ ਅਤੇ ਬਾਕੀ ${c.pa} ਨੇ ਲਗਾਇਆ; ਸਭ ਨੇ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਨਿਵੇਸ਼ ਕੀਤਾ। ${money(profit)} ਦੇ ਮੁਨਾਫ਼ੇ ਵਿੱਚੋਂ ${who[t]!.pa} ਦਾ ਹਿੱਸਾ ਕੱਢੋ।`,
  );
  const restG = gcd(raw[2]!, L);
  const restCalc = `1 − ${na}/${da} − ${nb}/${db} = ${L}/${L} − ${raw[0]}/${L} − ${raw[1]}/${L} = ${raw[2]}/${L}${restG > 1 ? ` = ${raw[2]! / restG}/${L / restG}` : ""}`;
  const asFractions = raw.map((x) => `${x}/${L}`).join(" : ");
  const ratio = `${asFractions} = ${colon(parts)}`;
  const d = dividing(g);
  const lines = [
    tri(`${c.en}'s part of the capital = ${restCalc}.`, `${c.hi} का पूंजी में भाग = ${restCalc}।`, `${c.pa} ਦਾ ਪੂੰਜੀ ਵਿੱਚ ਹਿੱਸਾ = ${restCalc}।`),
    tri(
      `Time is the same, so profit is shared like capital: ${a.en} : ${b.en} : ${c.en} = ${ratio}${d.en}; total ${total} parts.`,
      `समय बराबर है, इसलिए लाभ पूंजी की तरह बँटेगा: ${a.hi} : ${b.hi} : ${c.hi} = ${ratio}${d.hi}; कुल ${total} भाग।`,
      `ਸਮਾਂ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਮੁਨਾਫ਼ਾ ਪੂੰਜੀ ਵਾਂਗ ਵੰਡਿਆ ਜਾਵੇਗਾ: ${a.pa} : ${b.pa} : ${c.pa} = ${ratio}${d.pa}; ਕੁੱਲ ${total} ਹਿੱਸੇ।`,
    ),
    shareLine(who[t]!, parts[t]!, total, profit, answer),
  ];
  return {
    stem, lines, answer,
    slips: [
      profit / 3,
      ...[0, 1, 2].filter((i) => i !== t).map((i) => parts[i]! * unit),
      // added the fractions as (na + nb)/(da + db)
      t === 2 ? (profit * (da + db - na - nb)) / (da + db) : 0,
    ],
    crossCheck: answer * L === profit * (t === 0 ? (na * L) / da : t === 1 ? (nb * L) / db : L - (na * L) / da - (nb * L) / db),
    step: unit,
    parameters: { fractionA: `${na}/${da}`, fractionB: `${nb}/${db}`, profit, target: t },
  };
}

const BUILDERS: Record<PrtCp008Mode, (r: Prt001Random) => Built | null> = {
  PASTURE_RENT_SHARE: pastureRentShare,
  EQUAL_MULTIPLE_CAPITALS: equalMultipleCapitals,
  CHAIN_RATIO_CAPITALS: chainRatioCapitals,
  TIME_FROM_CAPITAL_AND_PROFIT_FRACTIONS: timeFromFractions,
  MULTI_YEAR_STAGGERED_JOINS: multiYearJoins,
  PERCENT_OF_PROFIT: percentOfProfit,
  CAPITAL_FRACTIONS_OF_TOTAL: capitalFractions,
  PASTURE_UNKNOWN_OXEN: pastureUnknownOxen,
};

/* ------------------------------------------------------------------ */
/* package                                                             */
/* ------------------------------------------------------------------ */

function display(kind: AnswerKind, value: number, language: Prt001Language): string {
  if (kind === "MONEY") return money(value);
  if (kind === "PERCENT") return `${value}%`;
  if (kind === "DURATION") return months(value)[language];
  return language === "hi" ? `${value} बैल` : language === "pa" ? `${value} ਬਲਦ` : `${value} oxen`;
}

function optionValues(built: Built, r: Prt001Random): number[] | null {
  const values = [built.answer];
  const add = (v: number) => {
    if (!whole(v) || values.includes(v) || values.length >= 4) return;
    if (built.limit !== undefined && v > built.limit) return;
    if (built.min !== undefined && v < built.min) return;
    values.push(v);
  };
  for (const slip of built.slips) add(slip);
  for (let k = 1; k <= 12 && values.length < 4; k += 1) {
    add(built.answer + k * built.step);
    add(built.answer - k * built.step);
  }
  return values.length === 4 ? r.shuffle(values) : null;
}

const MAX_LINE = { en: 430, hi: 520, pa: 520 } as const;

function linesFor(built: Built, entry: PrtCp008Entry, language: Prt001Language): string[] {
  const answer = tri(
    display(entry.answerType, built.answer, "en"),
    display(entry.answerType, built.answer, "hi"),
    display(entry.answerType, built.answer, "pa"),
  );
  return [...built.lines, finalLine(answer)].map((line) => line[language].replace(/\s{2,}/g, " ").trim());
}

function checks(built: Built, entry: PrtCp008Entry, language: Prt001Language, options: readonly string[], lines: readonly string[], stem: string) {
  const answer = display(entry.answerType, built.answer, language);
  const latin = /[A-Za-z]{2,}/;
  return [
    { name: "answer-is-whole", passed: whole(built.answer), message: "answer is a positive whole number" },
    { name: "independent-cross-check", passed: built.crossCheck, message: "worked steps and cross-multiplied formula agree" },
    { name: "four-unique-options", passed: options.length === 4 && new Set(options).size === 4, message: "four different options" },
    { name: "answer-in-options-once", passed: options.filter((o) => o === answer).length === 1, message: "answer appears once among the options" },
    { name: "explanation-line-count", passed: lines.length >= 2 && lines.length <= 5, message: "2 to 5 explanation lines" },
    { name: "explanation-line-length", passed: lines.every((l) => l.length <= MAX_LINE[language] && !/[{}]/.test(l)), message: "lines within length, no braces" },
    { name: "explanation-states-answer", passed: lines[lines.length - 1]!.includes(answer), message: "last line states the answer" },
    {
      name: "no-english-in-hi-pa",
      passed: language === "en" || ![stem, ...lines, ...options].some((text) => latin.test(text.replace(/\bx\b/g, ""))),
      message: "Hindi/Punjabi text has no English words",
    },
  ];
}

export interface PrtCp008Package {
  readonly packageId: "PRT-001";
  readonly archetypeId: "PRT-001";
  readonly canonicalProblemId: typeof PRT_CP008_ID;
  readonly questionLanguageId: string;
  readonly questionId: string;
  readonly seed: string;
  readonly language: Prt001Language;
  readonly difficulty: Prt001Difficulty;
  readonly difficultyBand: Prt001Difficulty;
  readonly taskKind: string;
  readonly solveMode: PrtCp008Mode;
  readonly answerType: AnswerKind;
  readonly stem: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly answer: string;
  readonly explanation: { readonly lines: readonly string[] };
  readonly parameters: Readonly<Record<string, string | number>>;
  readonly reasoningGraph: { readonly nodes: readonly { id: string; kind: string; label: string; value: string }[]; readonly edges: readonly { from: string; to: string }[] };
  readonly validation: { readonly valid: boolean; readonly checks: readonly { name: string; passed: boolean; message: string }[] };
  readonly maturity: "RUNTIME_PROOF";
  readonly publiclyPublishable: false;
  readonly traceability: Readonly<Record<string, unknown>>;
}

/** One PRT-CP-008 question. Picks a QL by seed unless one is named; same seed gives the same numbers in every language. */
export function runPrtCp008Pipeline(input: {
  questionLanguageId?: string;
  seed?: string;
  language?: Prt001Language;
  difficultyBand?: Prt001Difficulty;
} = {}): PrtCp008Package {
  const language = input.language ?? "en";
  const seed = input.seed ?? `${PRT_CP008_ID}:default`;
  const pool = PRT_CP008_QLS.filter((entry) => !input.difficultyBand || entry.difficulty === input.difficultyBand);
  if (pool.length === 0) throw new Error(`No active PRT-001 QLs match ${PRT_CP008_ID} / ${input.difficultyBand}`);
  let entry: PrtCp008Entry;
  if (input.questionLanguageId) {
    const named = pool.find((item) => item.qlId === input.questionLanguageId);
    if (!named) throw new Error(`${input.questionLanguageId} is not active for ${PRT_CP008_ID}`);
    entry = named;
  } else {
    entry = createPrt001Random(`${seed}:ql`).pick(pool);
  }
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const random = createPrt001Random(`${seed}:${entry.qlId}:${attempt}`);
    const built = BUILDERS[entry.mode](random);
    if (!built || !built.crossCheck || !whole(built.answer)) continue;
    const values = optionValues(built, random);
    if (!values) continue;
    const options = values.map((v) => display(entry.answerType, v, language));
    const answer = display(entry.answerType, built.answer, language);
    const stem = built.stem[language];
    const lines = linesFor(built, entry, language);
    const results = checks(built, entry, language, options, lines, stem);
    if (results.some((check) => !check.passed)) continue;
    return {
      packageId: "PRT-001",
      archetypeId: "PRT-001",
      canonicalProblemId: PRT_CP008_ID,
      questionLanguageId: entry.qlId,
      questionId: `PRT-001:${entry.qlId}:${seed}`,
      seed,
      language,
      difficulty: entry.difficulty,
      difficultyBand: entry.difficulty,
      taskKind: "EXAM_GAP",
      solveMode: entry.mode,
      answerType: entry.answerType,
      stem,
      options,
      correctIndex: options.indexOf(answer),
      answer,
      explanation: { lines },
      parameters: built.parameters,
      reasoningGraph: {
        nodes: [
          { id: "given", kind: "GIVEN", label: "stem values", value: JSON.stringify(built.parameters) },
          { id: "answer", kind: "ANSWER", label: "answer", value: answer },
        ],
        edges: [{ from: "given", to: "answer" }],
      },
      validation: { valid: true, checks: results },
      maturity: "RUNTIME_PROOF",
      publiclyPublishable: false,
      traceability: {
        chapterId: "PRT-001",
        cpId: PRT_CP008_ID,
        questionLanguageId: entry.qlId,
        taskKind: "EXAM_GAP",
        solveMode: entry.mode,
        answerType: entry.answerType,
        difficulty: entry.difficulty,
        scenarioId: entry.mode,
        seed,
        parameters: built.parameters,
        expansionWave: "EXAM_GAP_CP008",
        servedOnlyOnExplicitRequest: true,
      },
    };
  }
  throw new Error(`could not build ${entry.qlId} for seed ${seed}`);
}
