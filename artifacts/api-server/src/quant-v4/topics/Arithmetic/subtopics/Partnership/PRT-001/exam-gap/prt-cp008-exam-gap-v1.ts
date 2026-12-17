/**
 * PRT-CP-008: partnership question types that SSC and banking papers ask often
 * but the frozen PRT-QL-001..112 authority does not cover.
 *
 * CP008 is included in Chapter Mix and can also be selected directly.
 *
 * Every number is a whole number. Each question is solved twice (the worked
 * steps and a separate cross-multiplied formula); if they disagree, or a line
 * breaks the explanation rules, that seed is dropped and the next one is tried.
 */
import { createPrt001Random, type Prt001Random } from "../foundation/random";
import { teachingNote } from "../foundation/exam-wording";
import { drawPartners } from "../foundation/partner-draw";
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
  | "PASTURE_UNKNOWN_OXEN"
  | "MANAGEMENT_PERCENT"
  | "LINKED_PERCENT"
  | "JOIN_INCREASE"
  | "TWO_EXITS";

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
  { qlId: "PRT-QL-121", mode: "MANAGEMENT_PERCENT", title: "Total percentage including management pay", difficulty: "Medium", answerType: "PERCENT" },
  { qlId: "PRT-QL-122", mode: "LINKED_PERCENT", title: "Profit share from linked percentages", difficulty: "Medium", answerType: "MONEY" },
  { qlId: "PRT-QL-123", mode: "JOIN_INCREASE", title: "Late investment after a capital increase", difficulty: "Hard", answerType: "MONEY" },
  { qlId: "PRT-QL-124", mode: "TWO_EXITS", title: "Find a share from the difference after two exits", difficulty: "Hard", answerType: "MONEY" },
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
  readonly firstCalculation?: Tri;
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

type PartnerRandom = Prt001Random & { roster?: string[] };
function names(r: PartnerRandom, count: number): Tri[] {
  // Preserve the original twenty-name draw for saved questions.
  const original = r.shuffle(PRT_001_PERSON_NAMES.slice(0, 20));
  return (r.roster ?? original).slice(0, count).map(person);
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
    `Three farmers rent a pasture for ${money(n.rent)}. ${a.en} grazes ${o[0]} oxen for ${m[0]} months, ${b.en} grazes ${o[1]} for ${m[1]} months and ${c.en} grazes ${o[2]} for ${m[2]} months. If rent depends on both the number of oxen and the grazing period, what is ${who[t]!.en}'s share of the rent?`,
    `तीन किसानों ने ${money(n.rent)} में एक चरागाह किराये पर लिया। ${a.hi} ने ${o[0]} बैल ${m[0]} महीने तक, ${b.hi} ने ${o[1]} बैल ${m[1]} महीने तक और ${c.hi} ने ${o[2]} बैल ${m[2]} महीने तक चराए। बैलों की संख्या और समय के आधार पर ${who[t]!.hi} को कितना किराया देना होगा?`,
    `ਤਿੰਨ ਕਿਸਾਨਾਂ ਨੇ ${money(n.rent)} ਵਿੱਚ ਇੱਕ ਚਰਾਗਾਹ ਕਿਰਾਏ ਤੇ ਲਈ। ${a.pa} ਨੇ ${o[0]} ਬਲਦ ${m[0]} ਮਹੀਨੇ, ${b.pa} ਨੇ ${o[1]} ਬਲਦ ${m[1]} ਮਹੀਨੇ ਅਤੇ ${c.pa} ਨੇ ${o[2]} ਬਲਦ ${m[2]} ਮਹੀਨੇ ਚਰਾਏ। ਬਲਦਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਸਮੇਂ ਦੇ ਹਿਸਾਬ ਨਾਲ ${who[t]!.pa} ਕਿੰਨਾ ਕਿਰਾਇਆ ਦੇਵੇਗਾ?`,
  );
  const ratio = n.g > 1 ? ` = ${colon(n.parts)}` : "";
  const d = dividing(n.g);
  const calc = `${n.parts[t]}/${n.total} × ${money(n.rent)} = ${money(answer)}`;
  const lines = [
    tri(
      `One ox grazing for one month is one unit. Multiply the two counts for each farmer. ${usage("en")}.`,
      `एक बैल का एक महीने का किराया एक इकाई मानें। हर किसान के लिए बैलों की संख्या को महीनों से गुणा करें। ${usage("hi")}।`,
      `ਇੱਕ ਬਲਦ ਦਾ ਇੱਕ ਮਹੀਨੇ ਦਾ ਕਿਰਾਇਆ ਇੱਕ ਇਕਾਈ ਮੰਨੋ। ਹਰ ਕਿਸਾਨ ਲਈ ਬਲਦਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਮਹੀਨਿਆਂ ਨਾਲ ਗੁਣਾ ਕਰੋ। ${usage("pa")}।`,
    ),
    tri(
      `Ratio = ${colon(w)}${ratio}${d.en}; total ${plus(n.parts)} = ${n.total} parts.`,
      `अनुपात = ${colon(w)}${ratio}${d.hi}; कुल ${plus(n.parts)} = ${n.total} भाग।`,
      `ਅਨੁਪਾਤ = ${colon(w)}${ratio}${d.pa}; ਕੁੱਲ ${plus(n.parts)} = ${n.total} ਹਿੱਸੇ।`,
    ),
    tri(`${who[t]!.en}'s rent = ${calc}.`, `${who[t]!.hi} का किराया = ${calc}।`, `${who[t]!.pa} ਦਾ ਕਿਰਾਇਆ = ${calc}।`),
  ];
  return {
    firstCalculation: tri(usage("en"), usage("hi"), usage("pa")),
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
    `Three farmers share a pasture rented for ${money(n.rent)}. ${a.en} grazes ${o[0]} oxen for ${m[0]} months and ${b.en} grazes ${o[1]} oxen for ${m[1]} months. At the same monthly rate per ox, ${c.en} pays ${money(paidC)} for ${m[2]} months. How many oxen does ${c.en} graze?`,
    `एक चरागाह का कुल किराया ${money(n.rent)} है। ${a.hi} ने ${o[0]} बैल ${m[0]} महीने और ${b.hi} ने ${o[1]} बैल ${m[1]} महीने चराए। प्रति बैल समान मासिक दर से ${c.hi} ने ${m[2]} महीने के लिए ${money(paidC)} दिए। ${c.hi} ने कितने बैल चराए?`,
    `ਇੱਕ ਚਰਾਗਾਹ ਦਾ ਕੁੱਲ ਕਿਰਾਇਆ ${money(n.rent)} ਹੈ। ${a.pa} ਨੇ ${o[0]} ਬਲਦ ${m[0]} ਮਹੀਨੇ ਅਤੇ ${b.pa} ਨੇ ${o[1]} ਬਲਦ ${m[1]} ਮਹੀਨੇ ਚਰਾਏ। ਪ੍ਰਤੀ ਬਲਦ ਇੱਕੋ ਮਹੀਨਾਵਾਰ ਦਰ ਨਾਲ ${c.pa} ਨੇ ${m[2]} ਮਹੀਨਿਆਂ ਦੇ ${money(paidC)} ਦਿੱਤੇ। ${c.pa} ਨੇ ਕਿੰਨੇ ਬਲਦ ਚਰਾਏ?`,
  );
  const use = `${o[0]} × ${m[0]} + ${o[1]} × ${m[1]} = ${w[0]} + ${w[1]} = ${others}`;
  const pay = `${money(n.rent)} − ${money(paidC)} = ${money(restRent)}`;
  const scale = `${others} × ${fmt(paidC)} ÷ ${fmt(restRent)} = ${oxMonthsC}`;
  const lines = [
    tri(
      `Subtract ${c.en}'s payment from the rent. ${a.en} and ${b.en} paid ${pay} for ${use} ox-months together.`,
      `कुल किराये से ${c.hi} की रकम घटाएँ। ${a.hi} और ${b.hi} ने मिलकर ${use} बैल-महीनों के लिए ${pay} दिए।`,
      `ਕੁੱਲ ਕਿਰਾਏ ਵਿੱਚੋਂ ${c.pa} ਦੀ ਰਕਮ ਘਟਾਓ। ${a.pa} ਅਤੇ ${b.pa} ਨੇ ਮਿਲ ਕੇ ${use} ਬਲਦ-ਮਹੀਨਿਆਂ ਲਈ ${pay} ਦਿੱਤੇ।`,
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
    `Three partners invest for the same period. Multiplying the investments of ${a.en}, ${b.en} and ${c.en} by ${k[0]}, ${k[1]} and ${k[2]}, respectively, gives the same amount. How much of the profit of ${money(profit)} goes to ${who[t]!.en}?`,
    `तीनों साझेदारों ने बराबर समय के लिए पूंजी लगाई। ${a.hi}, ${b.hi} और ${c.hi} की पूंजी को क्रमशः ${k[0]}, ${k[1]} और ${k[2]} से गुणा करने पर एक ही रकम मिलती है। ${money(profit)} के मुनाफे में ${who[t]!.hi} का हिस्सा कितना है?`,
    `ਤਿੰਨਾਂ ਭਾਈਵਾਲਾਂ ਨੇ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਪੂੰਜੀ ਲਾਈ। ${a.pa}, ${b.pa} ਅਤੇ ${c.pa} ਦੀ ਪੂੰਜੀ ਨੂੰ ਕ੍ਰਮਵਾਰ ${k[0]}, ${k[1]} ਅਤੇ ${k[2]} ਨਾਲ ਗੁਣਾ ਕਰਨ ਤੇ ਇੱਕੋ ਰਕਮ ਮਿਲਦੀ ਹੈ। ${money(profit)} ਦੇ ਮੁਨਾਫ਼ੇ ਵਿੱਚ ${who[t]!.pa} ਦਾ ਹਿੱਸਾ ਕਿੰਨਾ ਹੈ?`,
  );
  const each = (lang: keyof Tri, of: (p: Tri) => string, unitWord: string) =>
    who.map((p, i) => `${of(p)} = ${L} ÷ ${k[i]} = ${parts[i]} ${unitWord}`).join(", ");
  const lines = [
    tri(
      `Choose a number divisible by all three multipliers. Take the equal value as ${L}, the LCM of ${k[0]}, ${k[1]} and ${k[2]}. Then ${each("en", (p) => `${p.en}'s capital`, "parts")}.`,
      `ऐसी संख्या लें जो तीनों से पूरी तरह कट जाए। बराबर मान ${L} मान लीजिए (${k[0]}, ${k[1]} और ${k[2]} का लघुत्तम समापवर्त्य)। तब ${each("hi", (p) => `${p.hi} की पूंजी`, "भाग")}।`,
      `ਅਜਿਹੀ ਗਿਣਤੀ ਲਓ ਜੋ ਤਿੰਨਾਂ ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਵੇ। ਬਰਾਬਰ ਮੁੱਲ ${L} ਮੰਨੋ (${k[0]}, ${k[1]} ਅਤੇ ${k[2]} ਦਾ ਲਘੂਤਮ ਸਮਾਪਵਰਤਕ)। ਤਾਂ ${each("pa", (p) => `${p.pa} ਦੀ ਪੂੰਜੀ`, "ਹਿੱਸੇ")}।`,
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
    `The investments of ${a.en} and ${b.en} are in the ratio ${a1} : ${b1} and those of ${b.en} and ${c.en} are in the ratio ${b2} : ${c2}. All three invest for the same period. If the profit is ${money(profit)}, how much does ${who[t]!.en} receive?`,
    `${a.hi} और ${b.hi} की पूंजी का अनुपात ${a1} : ${b1} है और ${b.hi} और ${c.hi} की पूंजी का अनुपात ${b2} : ${c2} है। तीनों की पूंजी बराबर समय के लिए लगी थी। कुल मुनाफा ${money(profit)} हो तो ${who[t]!.hi} को कितना मिलेगा?`,
    `${a.pa} ਅਤੇ ${b.pa} ਦੀ ਪੂੰਜੀ ਦਾ ਅਨੁਪਾਤ ${a1} : ${b1} ਹੈ ਅਤੇ ${b.pa} ਅਤੇ ${c.pa} ਦੀ ਪੂੰਜੀ ਦਾ ਅਨੁਪਾਤ ${b2} : ${c2} ਹੈ। ਤਿੰਨਾਂ ਦੀ ਪੂੰਜੀ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਲੱਗੀ ਸੀ। ਕੁੱਲ ਮੁਨਾਫ਼ਾ ${money(profit)} ਹੋਵੇ ਤਾਂ ${who[t]!.pa} ਨੂੰ ਕਿੰਨਾ ਮਿਲੇਗਾ?`,
  );
  const scaled = (x: number, y: number, m: number) => (m > 1 ? `${x} : ${y} = ${x * m} : ${y * m} (× ${m})` : `${x} : ${y}`);
  const first = scaled(a1, b1, m1), second = scaled(b2, c2, m2);
  const joined = `${colon(raw)}${g > 1 ? ` = ${colon(parts)}` : ""}`;
  const lines = [
    tri(
      `${b.en} links the two ratios. Make ${b.en}'s part the same in both ratios (LCM of ${b1} and ${b2} = ${L}): ${a.en} : ${b.en} = ${first}, ${b.en} : ${c.en} = ${second}.`,
      `दोनों अनुपातों में ${b.hi} का नाम है। दोनों अनुपातों में ${b.hi} का भाग बराबर कीजिए (${b1} और ${b2} का लघुत्तम समापवर्त्य = ${L}): ${a.hi} : ${b.hi} = ${first}, ${b.hi} : ${c.hi} = ${second}।`,
      `ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${b.pa} ਦਾ ਨਾਂ ਹੈ। ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${b.pa} ਦਾ ਹਿੱਸਾ ਬਰਾਬਰ ਕਰੋ (${b1} ਅਤੇ ${b2} ਦਾ ਲਘੂਤਮ ਸਮਾਪਵਰਤਕ = ${L}): ${a.pa} : ${b.pa} = ${first}, ${b.pa} : ${c.pa} = ${second}।`,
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
    `${a.en} invested ${n}/${d} of the total capital for ${ta} months. ${b.en} invested the balance and earned ${share} of the total profit. For how many months did ${b.en} invest?`,
    `${a.hi} ने कुल पूंजी का ${n}/${d} भाग ${ta} महीने के लिए लगाया। बाकी पूंजी ${b.hi} ने लगाई और कुल मुनाफे का ${share} भाग पाया। ${b.hi} की पूंजी कितने महीने लगी रही?`,
    `${a.pa} ਨੇ ਕੁੱਲ ਪੂੰਜੀ ਦਾ ${n}/${d} ਹਿੱਸਾ ${ta} ਮਹੀਨਿਆਂ ਲਈ ਲਾਇਆ। ਬਾਕੀ ਪੂੰਜੀ ${b.pa} ਨੇ ਲਾਈ ਅਤੇ ਕੁੱਲ ਮੁਨਾਫ਼ੇ ਦਾ ${share} ਹਿੱਸਾ ਲਿਆ। ${b.pa} ਦੀ ਪੂੰਜੀ ਕਿੰਨੇ ਮਹੀਨੇ ਲੱਗੀ ਰਹੀ?`,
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
      `The denominator tells us how many equal parts to use. Take the capital as ${d} parts: ${has(a, n).en}, so ${b.en} has ${bParts} parts.`,
      `हर बताता है कि कुल कितने बराबर हिस्से लेने हैं। पूंजी को ${d} भाग मानें: ${has(a, n).hi}, इसलिए ${b.hi} के ${bParts} भाग।`,
      `ਹਰ ਦੱਸਦਾ ਹੈ ਕਿ ਕੁੱਲ ਕਿੰਨੇ ਬਰਾਬਰ ਹਿੱਸੇ ਲੈਣੇ ਹਨ। ਪੂੰਜੀ ਨੂੰ ${d} ਹਿੱਸੇ ਮੰਨੋ: ${has(a, n).pa}, ਇਸ ਲਈ ${b.pa} ਦੇ ${bParts} ਹਿੱਸੇ।`,
    ),
    tri(
      `${b.en} gets ${share} of the profit, so ${a.en} gets 1 − ${share} = ${rest}; profit ratio ${a.en} : ${b.en} = ${pa} : ${pb}.`,
      `${b.hi} को लाभ का ${share} मिला, इसलिए ${a.hi} को 1 − ${share} = ${rest}; लाभ अनुपात ${a.hi} : ${b.hi} = ${pa} : ${pb}।`,
      `${b.pa} ਨੂੰ ਮੁਨਾਫ਼ੇ ਦਾ ${share} ਮਿਲਿਆ, ਇਸ ਲਈ ${a.pa} ਨੂੰ 1 − ${share} = ${rest}; ਮੁਨਾਫ਼ਾ ਅਨੁਪਾਤ ${a.pa} : ${b.pa} = ${pa} : ${pb}।`,
    ),
    tri(
      `Multiply each investment by its duration. Let x be the number of months ${b.en} invested: ${solve}.`,
      `हर पूंजी को उसके समय से गुणा करें। मान लें कि ${b.hi} ने x महीने के लिए निवेश किया: ${solveHi}।`,
      `ਹਰ ਰਕਮ ਨੂੰ ਉਸ ਦੇ ਸਮੇਂ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਮੰਨ ਲਓ ਕਿ ${b.pa} ਨੇ x ਮਹੀਨਿਆਂ ਲਈ ਪੈਸੇ ਲਾਏ: ${solvePa}।`,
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
    `${a.en} started a business with ${money(cap[0]!)}. From the date the business began, ${b.en} joined after ${years(y1).en} with ${money(cap[1]!)} and ${c.en} after ${years(y2).en} with ${money(cap[2]!)}. The business earned ${money(profit)} in its first ${years(N).en}. What was ${who[t]!.en}'s share?`,
    `${a.hi} ने ${money(cap[0]!)} से कारोबार शुरू किया। शुरुआत से ${years(y1).hi} बाद ${b.hi} ने ${money(cap[1]!)} और शुरुआत से ${years(y2).hi} बाद ${c.hi} ने ${money(cap[2]!)} लगाकर साझेदारी की। पहले ${years(N).hi} में कुल मुनाफा ${money(profit)} था। ${who[t]!.hi} को कितना मिला?`,
    `${a.pa} ਨੇ ${money(cap[0]!)} ਨਾਲ ਕਾਰੋਬਾਰ ਸ਼ੁਰੂ ਕੀਤਾ। ਸ਼ੁਰੂਆਤ ਤੋਂ ${years(y1).pa} ਬਾਅਦ ${b.pa} ਨੇ ${money(cap[1]!)} ਅਤੇ ਸ਼ੁਰੂਆਤ ਤੋਂ ${years(y2).pa} ਬਾਅਦ ${c.pa} ਨੇ ${money(cap[2]!)} ਲਾ ਕੇ ਸਾਂਝ ਪਾਈ। ਪਹਿਲੇ ${years(N).pa} ਵਿੱਚ ਕੁੱਲ ਮੁਨਾਫ਼ਾ ${money(profit)} ਸੀ। ${who[t]!.pa} ਨੂੰ ਕਿੰਨਾ ਮਿਲਿਆ?`,
  );
  const inYears = `${a.en} ${N}, ${b.en} ${N} − ${y1} = ${yrs[1]}, ${c.en} ${N} − ${y2} = ${yrs[2]}`;
  const inYearsHi = `${a.hi} ${N}, ${b.hi} ${N} − ${y1} = ${yrs[1]}, ${c.hi} ${N} − ${y2} = ${yrs[2]}`;
  const inYearsPa = `${a.pa} ${N}, ${b.pa} ${N} − ${y1} = ${yrs[1]}, ${c.pa} ${N} − ${y2} = ${yrs[2]}`;
  const prod = (lang: keyof Tri) => who.map((p, i) => `${p[lang]}: ${money(cap[i]!)} × ${yrs[i]} = ${fmt(w[i]!)}`).join("; ");
  const d = dividing(g);
  const lines = [
    tri(`Subtract each delay from the full term. Years in the business: ${inYears}.`, `कुल समय से हर साझेदार की देरी घटाएँ। व्यवसाय में वर्ष: ${inYearsHi}।`, `ਕੁੱਲ ਸਮੇਂ ਵਿੱਚੋਂ ਹਰ ਭਾਈਵਾਲ ਦੀ ਦੇਰੀ ਘਟਾਓ। ਕਾਰੋਬਾਰ ਵਿੱਚ ਸਾਲ: ${inYearsPa}।`),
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
    `The investments of ${a.en}, ${b.en} and ${c.en} were ${put("en", 0)}, ${put("en", 1)} and ${put("en", 2)}, respectively. What percentage of the profit went to ${who[t]!.en}?`,
    `${a.hi} ने ${put("hi", 0)}, ${b.hi} ने ${put("hi", 1)} और ${c.hi} ने ${put("hi", 2)} की पूंजी लगाई। ${who[t]!.hi} को कुल मुनाफे का कितना प्रतिशत मिला?`,
    `${a.pa} ਨੇ ${put("pa", 0)}, ${b.pa} ਨੇ ${put("pa", 1)} ਅਤੇ ${c.pa} ਨੇ ${put("pa", 2)} ਦੀ ਪੂੰਜੀ ਲਾਈ। ${who[t]!.pa} ਨੂੰ ਕੁੱਲ ਮੁਨਾਫ਼ੇ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਮਿਲਿਆ?`,
  );
  const prod = (lang: keyof Tri) => who.map((p, i) => `${p[lang]}: ${money(cap[i]!)} × ${mo[i]} = ${fmt(w[i]!)}`).join("; ");
  const d = dividing(g);
  const pct = `${parts[t]}/${total} × 100% = ${answer}%`;
  const lines = [
    tri(`Weight each amount by the time invested. Capital × months: ${prod("en")}.`, `हर रकम को उसके महीनों से गुणा करें। पूंजी × महीने: ${prod("hi")}।`, `ਹਰ ਰਕਮ ਨੂੰ ਉਸ ਦੇ ਮਹੀਨਿਆਂ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਪੂੰਜੀ × ਮਹੀਨੇ: ${prod("pa")}।`),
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
    firstCalculation: tri(prod("en"), prod("hi"), prod("pa")),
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
    `${a.en} contributed ${na}/${da} of the total capital and ${b.en} contributed ${nb}/${db}. ${c.en} supplied the balance. If all three invested for the same period, how much of the profit of ${money(profit)} did ${who[t]!.en} receive?`,
    `कुल पूंजी का ${na}/${da} भाग ${a.hi} ने और ${nb}/${db} भाग ${b.hi} ने लगाया। शेष रकम ${c.hi} ने लगाई। तीनों की पूंजी बराबर समय तक लगी रही। ${money(profit)} के मुनाफे में ${who[t]!.hi} को कितना मिला?`,
    `ਕੁੱਲ ਪੂੰਜੀ ਦਾ ${na}/${da} ਹਿੱਸਾ ${a.pa} ਨੇ ਅਤੇ ${nb}/${db} ਹਿੱਸਾ ${b.pa} ਨੇ ਲਾਇਆ। ਬਾਕੀ ਰਕਮ ${c.pa} ਨੇ ਲਾਈ। ਤਿੰਨਾਂ ਦੀ ਪੂੰਜੀ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਲੱਗੀ ਰਹੀ। ${money(profit)} ਦੇ ਮੁਨਾਫ਼ੇ ਵਿੱਚੋਂ ${who[t]!.pa} ਨੂੰ ਕਿੰਨਾ ਮਿਲਿਆ?`,
  );
  const restG = gcd(raw[2]!, L);
  const restCalc = `1 − ${na}/${da} − ${nb}/${db} = ${L}/${L} − ${raw[0]}/${L} − ${raw[1]}/${L} = ${raw[2]}/${L}${restG > 1 ? ` = ${raw[2]! / restG}/${L / restG}` : ""}`;
  const asFractions = raw.map((x) => `${x}/${L}`).join(" : ");
  const ratio = `${asFractions} = ${colon(parts)}`;
  const d = dividing(g);
  const lines = [
    tri(`Subtract the first two fractions from one whole. ${c.en}'s part of the capital = ${restCalc}.`, `पूरी पूंजी को 1 मानकर दोनों भिन्न घटाएँ। ${c.hi} का पूंजी में भाग = ${restCalc}।`, `ਪੂਰੀ ਪੂੰਜੀ ਨੂੰ 1 ਮੰਨ ਕੇ ਦੋਵੇਂ ਭਿੰਨਾਂ ਘਟਾਓ। ${c.pa} ਦਾ ਪੂੰਜੀ ਵਿੱਚ ਹਿੱਸਾ = ${restCalc}।`),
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

// The amount representing one part is selected only after simplifying the ratio.
const calc = (s: string) => tri(s, s, s);

function threePartnerSalary(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const salary = r.pick([10, 15, 20, 25, 30]);
  const x = int(r, 2, 9),
    y = int(r, 2, 9),
    z = int(r, 2, 10);
  const total = x + y + z,
    balance = 100 - salary,
    share = (balance * x) / total;
  if (!whole(share) || gcdAll([x, y, z]) !== 1) return null;
  const ratio = colon([x, y, z]),
    answer = salary + share;
  return {
    stem: tri(
      `The firm first pays ${a.en} ${salary}% of its profit for managing the business. The balance goes to ${a.en}, ${b.en} and ${c.en} in the ratio ${ratio}. Including the management payment, what percentage of the original profit does ${a.en} receive?`,
      `फर्म पहले ${a.hi} को कारोबार सँभालने के लिए कुल मुनाफे का ${salary}% देती है। बाकी मुनाफा ${a.hi}, ${b.hi} और ${c.hi} में ${ratio} के अनुपात में बँटता है। दोनों रकम मिलाकर ${a.hi} को कुल मुनाफे का कितना प्रतिशत मिलता है?`,
      `ਫ਼ਰਮ ਪਹਿਲਾਂ ${a.pa} ਨੂੰ ਕਾਰੋਬਾਰ ਸੰਭਾਲਣ ਲਈ ਕੁੱਲ ਮੁਨਾਫ਼ੇ ਦਾ ${salary}% ਦਿੰਦੀ ਹੈ। ਬਾਕੀ ਮੁਨਾਫ਼ਾ ${a.pa}, ${b.pa} ਅਤੇ ${c.pa} ਵਿੱਚ ${ratio} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ। ਦੋਵੇਂ ਰਕਮਾਂ ਮਿਲਾ ਕੇ ${a.pa} ਨੂੰ ਕੁੱਲ ਮੁਨਾਫ਼ੇ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਮਿਲਦਾ ਹੈ?`,
    ),
    lines: [
      tri(
        `Start with 100% of the profit. The partners share only what remains after ${a.en} takes ${salary}%.`,
        `कुल मुनाफा 100% मानें। ${a.hi} को ${salary}% देने के बाद बचा हिस्सा ही तीनों में बँटेगा।`,
        `ਕੁੱਲ ਮੁਨਾਫ਼ਾ 100% ਮੰਨੋ। ${a.pa} ਨੂੰ ${salary}% ਦੇਣ ਮਗਰੋਂ ਬਚਿਆ ਹਿੱਸਾ ਹੀ ਤਿੰਨਾਂ ਵਿੱਚ ਵੰਡਿਆ ਜਾਵੇਗਾ।`,
      ),
      calc(`100% − ${salary}% = ${balance}%.   ${x} + ${y} + ${z} = ${total}`),
      calc(`${x}/${total} × ${balance}% = ${share}%`),
      calc(`${salary}% + ${share}% = ${answer}%`),
    ],
    answer,
    slips: [salary, share, (100 * x) / total, 100 - answer],
    step: 5,
    limit: 99,
    crossCheck: (answer - salary) * total === x * balance,
    parameters: { salary, x, y, z },
  };
}

function linkedPercentages(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const p = r.pick([75, 80, 120, 125, 150]),
    q = r.pick([60, 75, 80, 120, 125, 150]);
  const raw = [p * q, 100 * q, 10000],
    { parts } = reduced(raw);
  if (sum(parts) > 85 || new Set(parts).size !== 3) return null;
  const unit = r.pick([500, 800, 1000, 1200, 1500]),
    profit = sum(parts) * unit;
  const answer = parts[0]! * unit;
  return {
    stem: tri(
      `${a.en} invested ${p}% of the amount invested by ${b.en}. In turn, ${b.en} invested ${q}% of the amount invested by ${c.en}. All three invested for the same period. How much of the profit of ${money(profit)} did ${a.en} earn?`,
      `${a.hi} की पूंजी ${b.hi} की पूंजी का ${p}% थी और ${b.hi} की पूंजी ${c.hi} की पूंजी का ${q}% थी। तीनों ने बराबर समय के लिए पैसा लगाया। ${money(profit)} के मुनाफे में ${a.hi} को कितना मिला?`,
      `${a.pa} ਦੀ ਪੂੰਜੀ ${b.pa} ਦੀ ਪੂੰਜੀ ਦਾ ${p}% ਸੀ ਅਤੇ ${b.pa} ਦੀ ਪੂੰਜੀ ${c.pa} ਦੀ ਪੂੰਜੀ ਦਾ ${q}% ਸੀ। ਤਿੰਨਾਂ ਨੇ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਪੈਸਾ ਲਾਇਆ। ${money(profit)} ਦੇ ਮੁਨਾਫ਼ੇ ਵਿੱਚੋਂ ${a.pa} ਨੂੰ ਕਿੰਨਾ ਮਿਲਿਆ?`,
    ),
    lines: [
      tri(
        `Work backwards from ${c.en}. Choosing ₹10,000 for ${c.en} makes both percentages easy to calculate.`,
        `${c.hi} की पूंजी ₹10,000 मानें। इससे पहले ${b.hi} और फिर ${a.hi} की पूंजी आसानी से निकाल सकते हैं।`,
        `${c.pa} ਦੀ ਪੂੰਜੀ ₹10,000 ਮੰਨੋ। ਇਸ ਤੋਂ ਪਹਿਲਾਂ ${b.pa} ਅਤੇ ਫਿਰ ${a.pa} ਦੀ ਪੂੰਜੀ ਸੌਖੀ ਕੱਢ ਸਕਦੇ ਹਾਂ।`,
      ),
      tri(
        ...mapLang(
          (l) =>
            `${b[l]}: ${q}% × ₹10,000 = ${money(raw[1]!)}.   ${a[l]}: ${p}% × ${money(raw[1]!)} = ${money(raw[0]!)}`,
        ),
      ),
      calc(`${colon(raw)} = ${colon(parts)}`),
      shareLine(a, parts[0]!, sum(parts), profit, answer),
    ],
    answer,
    slips: [unit * parts[1]!, unit * parts[2]!, profit / 3],
    limit: profit - 1,
    step: unit,
    crossCheck: answer * sum(raw) === profit * p * q,
    parameters: { p, q, profit },
  };
}

function mapLang(f: (lang: keyof Tri) => string): [string, string, string] {
  return [f("en"), f("hi"), f("pa")];
}

function lateJoinAndIncrease(r: Prt001Random): Built | null {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const x = int(r, 4, 10),
    y = int(r, 4, 9),
    z = y + int(r, 2, 5),
    w = int(r, 8, 16);
  const m = r.pick([3, 4, 6]),
    n = r.pick([7, 8, 9]);
  const [X, Y, Z, W] = [x, y, z, w].map((v) => money(v * 1000));
  const raw = [12 * x, m * y + (12 - m) * z, (12 - n) * w],
    { parts } = reduced(raw);
  if (sum(parts) > 100) return null;
  const unit = r.pick([500, 800, 1000, 1200]),
    profit = sum(parts) * unit,
    answer = unit * parts[2]!;
  return {
    stem: tri(
      `${a.en} invested ${X} and ${b.en} invested ${Y} when the business began. At the end of month ${m}, ${b.en} raised the total investment to ${Z}. At the end of month ${n}, ${c.en} joined with ${W}. What was ${c.en}'s share of the first year's profit of ${money(profit)}?`,
      `शुरुआत में ${a.hi} ने ${X} और ${b.hi} ने ${Y} लगाए। ${m} महीने पूरे होने पर ${b.hi} ने अपनी कुल पूंजी बढ़ाकर ${Z} कर ली। शुरुआत से ${n} महीने बाद ${c.hi} ने ${W} लगाकर साझेदारी की। पहले साल के ${money(profit)} के मुनाफे में ${c.hi} को कितना मिला?`,
      `ਸ਼ੁਰੂ ਵਿੱਚ ${a.pa} ਨੇ ${X} ਅਤੇ ${b.pa} ਨੇ ${Y} ਲਾਏ। ${m} ਮਹੀਨੇ ਪੂਰੇ ਹੋਣ ਤੇ ${b.pa} ਨੇ ਆਪਣੀ ਕੁੱਲ ਪੂੰਜੀ ਵਧਾ ਕੇ ${Z} ਕਰ ਲਈ। ਸ਼ੁਰੂਆਤ ਤੋਂ ${n} ਮਹੀਨੇ ਬਾਅਦ ${c.pa} ਨੇ ${W} ਲਾ ਕੇ ਸਾਂਝ ਪਾਈ। ਪਹਿਲੇ ਸਾਲ ਦੇ ${money(profit)} ਦੇ ਮੁਨਾਫ਼ੇ ਵਿੱਚੋਂ ${c.pa} ਨੂੰ ਕਿੰਨਾ ਮਿਲਿਆ?`,
    ),
    lines: [
      tri(
        `Use thousands of rupees. After month ${m}, ${Z} is the entire amount invested by ${b.en}.`,
        `रकम हजार रुपये में लें। ${m} महीने बाद ${Z} ही ${b.hi} की पूरी पूंजी है।`,
        `ਰਕਮ ਹਜ਼ਾਰ ਰੁਪਏ ਵਿੱਚ ਲਓ। ${m} ਮਹੀਨਿਆਂ ਮਗਰੋਂ ${Z} ਹੀ ${b.pa} ਦੀ ਪੂਰੀ ਪੂੰਜੀ ਹੈ।`,
      ),
      tri(
        ...mapLang(
          (l) =>
            `${a[l]}: ${x} × 12 = ${raw[0]}.   ${b[l]}: ${y} × ${m} + ${z} × ${12 - m} = ${raw[1]}`,
        ),
      ),
      tri(
        ...mapLang(
          (l) =>
            `${c[l]}: ${w} × (12 − ${n}) = ${raw[2]}.   ${colon(raw)} = ${colon(parts)}`,
        ),
      ),
      shareLine(c, parts[2]!, sum(parts), profit, answer),
    ],
    answer,
    slips: [unit * parts[0]!, unit * parts[1]!, profit / 3],
    step: unit,
    limit: profit - 1,
    crossCheck:
      answer * (12 * (x + y) + (z - y) * (12 - m)) ===
      (profit - answer) * w * (12 - n),
    parameters: { x, y, z, w, m, n, profit },
  };
}
function twoExits(r: Prt001Random): Built {
  const [a, b, c] = names(r, 3) as [Tri, Tri, Tri];
  const extra = int(r, 2, 5),
    unit = r.pick([100, 150, 200, 250, 300, 400]);
  const second = 72 + 6 * extra,
    gap = 210 - 60 - second,
    difference = gap * unit,
    answer = second * unit;
  return {
    stem: tri(
      `Three partners start together. ${b.en} invests 20% more than ${a.en} and ${c.en} invests 25% more than ${b.en}. 6 months later, ${a.en} leaves, ${b.en} takes out half of the original investment and ${c.en} increases the investment by one-third. ${b.en} stays for another ${extra} months. At year-end, ${c.en}'s share exceeds the combined shares of ${a.en} and ${b.en} by ${money(difference)}. How much profit does ${b.en} earn?`,
      `तीनों साझेदारों ने साथ शुरुआत की। ${b.hi} ने ${a.hi} से 20% अधिक और ${c.hi} ने ${b.hi} से 25% अधिक रकम लगाई। 6 महीने बाद ${a.hi} ने कारोबार छोड़ दिया। उसी समय ${b.hi} ने अपनी आधी रकम निकाल ली और ${c.hi} ने अपनी पूंजी एक तिहाई बढ़ा दी। ${b.hi} ने इसके ${extra} महीने बाद कारोबार छोड़ दिया। साल के अंत में ${c.hi} को ${a.hi} और ${b.hi} के कुल मुनाफे से ${money(difference)} अधिक मिले। ${b.hi} का मुनाफा कितना था?`,
      `ਤਿੰਨਾਂ ਭਾਈਵਾਲਾਂ ਨੇ ਇਕੱਠੇ ਸ਼ੁਰੂ ਕੀਤਾ। ${b.pa} ਨੇ ${a.pa} ਨਾਲੋਂ 20% ਵੱਧ ਅਤੇ ${c.pa} ਨੇ ${b.pa} ਨਾਲੋਂ 25% ਵੱਧ ਰਕਮ ਲਾਈ। 6 ਮਹੀਨਿਆਂ ਬਾਅਦ ${a.pa} ਨੇ ਕਾਰੋਬਾਰ ਛੱਡ ਦਿੱਤਾ। ਉਸੇ ਵੇਲੇ ${b.pa} ਨੇ ਆਪਣੀ ਅੱਧੀ ਰਕਮ ਕਢਾ ਲਈ ਅਤੇ ${c.pa} ਨੇ ਆਪਣੀ ਪੂੰਜੀ ਇੱਕ ਤਿਹਾਈ ਵਧਾ ਲਈ। ${b.pa} ਨੇ ਇਸ ਤੋਂ ${extra} ਮਹੀਨਿਆਂ ਬਾਅਦ ਕਾਰੋਬਾਰ ਛੱਡ ਦਿੱਤਾ। ਸਾਲ ਦੇ ਅਖੀਰ ਵਿੱਚ ${c.pa} ਨੂੰ ${a.pa} ਅਤੇ ${b.pa} ਦੇ ਕੁੱਲ ਮੁਨਾਫ਼ੇ ਨਾਲੋਂ ${money(difference)} ਵੱਧ ਮਿਲੇ। ${b.pa} ਦਾ ਮੁਨਾਫ਼ਾ ਕਿੰਨਾ ਸੀ?`,
    ),
    lines: [
      tri(
        `If ${a.en} invests 10 parts, ${b.en} invests 20% more, or 12 parts. For ${c.en}, add 25% of 12 to get 15 parts.`,
        `${a.hi} की पूंजी 10 हिस्से मानें तो ${b.hi} की 20% अधिक यानी 12 हिस्से होगी। ${c.hi} के लिए 12 में उसका 25% जोड़ें तो 15 हिस्से मिलेंगे।`,
        `${a.pa} ਦੀ ਪੂੰਜੀ 10 ਹਿੱਸੇ ਮੰਨੋ ਤਾਂ ${b.pa} ਦੀ 20% ਵੱਧ ਯਾਨੀ 12 ਹਿੱਸੇ ਹੋਵੇਗੀ। ${c.pa} ਲਈ 12 ਵਿੱਚ ਉਸ ਦਾ 25% ਜੋੜ ਕੇ 15 ਹਿੱਸੇ ਮਿਲਣਗੇ।`,
      ),
      tri(
        ...mapLang(
          (l) =>
            `${a[l]}: 10 × 6 = 60.   ${b[l]}: 12 × 6 + 6 × ${extra} = ${second}.   ${c[l]}: 15 × 6 + 20 × 6 = 210.`,
        ),
      ),
      calc(
        `210 − (60 + ${second}) = ${gap}.   ${money(difference)} ÷ ${gap} = ${money(unit)}`,
      ),
      tri(
        ...mapLang(
          (l) => `${b[l]}: ${second} × ${money(unit)} = ${money(answer)}`,
        ),
      ),
    ],
    answer,
    step: unit * 6,
    slips: [60 * unit, 72 * unit, 210 * unit],
    parameters: { extra, difference },
    crossCheck: answer * (35 - 10) === (answer + difference) * (12 + extra),
  };
}

const BUILDERS: Record<PrtCp008Mode, (r: Prt001Random) => Built | null> = {
  PASTURE_RENT_SHARE: pastureRentShare,
  MANAGEMENT_PERCENT: threePartnerSalary,
  LINKED_PERCENT: linkedPercentages,
  JOIN_INCREASE: lateJoinAndIncrease,
  TWO_EXITS: twoExits,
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
  const lines = built.lines.map((line) => line[language].replace(/\s{2,}/g, " ").trim());
  if (lines.length < 2 || !lines.at(-1)!.replace(/[.।]$/, "").endsWith(answer[language])) {
    lines.push(finalLine(answer)[language]);
  }
  return lines;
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
  legacy?: boolean;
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
    const random: PartnerRandom = createPrt001Random(`${seed}:${entry.qlId}:${attempt}`);
    if (!input.legacy) random.roster = drawPartners({ seed, questionLanguageId: entry.qlId }, []);
    const built = BUILDERS[entry.mode](random);
    if (!built || !built.crossCheck || !whole(built.answer)) continue;
    const values = optionValues(built, random);
    if (!values) continue;
    const options = values.map((v) => display(entry.answerType, v, language));
    const answer = display(entry.answerType, built.answer, language);
    const stem = built.stem[language];
    const lines = linesFor(built, entry, language);
    if (!input.legacy) {
      const note = teachingNote(entry.qlId, language);
      if (built.firstCalculation) lines[0] = built.firstCalculation[language];
      if (lines.length < 5) lines.unshift(note);
      else lines[0] = note + "\n" + lines[0];
      for (let j = 0; j < lines.length; j++) lines[j] = lines[j]!.replace(/; /g, "\n");
    }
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
