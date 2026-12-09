import { compare, divide, isZero, multiply, rational, subtract, toMixedString, type Rational } from "../foundation/rational";
import { EDITORIAL_REVIEW_LOCK } from "../../quality-audit/worked-calculation";
import { TSD_CP012_NEXT_PERMANENT_QL } from "../../TSD-002/cp012/ql-allocation";

/**
 * TSD-QL-143 (CP-003 source extension): usual journey time recovered from a fractional speed.
 *
 *   "Moving at 3/4 of its usual speed, a bus arrives 20 minutes late. Find its usual time."
 *
 * The distance is fixed, so time scales by the reciprocal of the speed fraction. If the speed is
 * p/q of usual, the journey takes q/p of the usual time; the late (or early) amount is the gap
 * |q/p − 1| × usual time. No existing CP-001..CP-012 QL owns this inverse: CP-003 QL-041 recovers a
 * usual speed from two trial speeds, and QL-038 compares two known speeds over a known distance.
 *
 * Rows are review-only (not bank-writable, not test-eligible, not publishable).
 */

if (TSD_CP012_NEXT_PERMANENT_QL !== "TSD-QL-143") {
  throw new Error(`Usual-time QL expected TSD-QL-143 to be the next free chapter QL, received ${TSD_CP012_NEXT_PERMANENT_QL}`);
}

export const TSD_USUAL_TIME_FRACTIONAL_SPEED_QL = Object.freeze({
  permanentQlId: "TSD-QL-143" as const,
  checkpointId: "TSD-CP-003" as const,
  authorityKey: "usualTimeFromSpeedFractionState" as const,
  solveMode: "usualTimeFromSpeedFraction" as const,
  learnerContract: "Recover the usual journey time, or the time at the changed speed, from a speed that is a stated fraction or percentage of usual and the resulting late or early arrival.",
  allocationStatus: "PERMANENT_QL_ALLOCATED_SOURCE_EXTENSION" as const,
  questionBankStatus: "NOT_STORED" as const,
  testEligibility: "INELIGIBLE" as const,
  publiclyPublishable: false as const,
});
/** The next free chapter QL after this extension. */
export const TSD_CHAPTER_NEXT_PERMANENT_QL = "TSD-QL-144" as const;

export type UsualTimeLang = "en" | "hi" | "pa";
export type UsualTimeTarget = "USUAL_TIME" | "CHANGED_TIME";
export type UsualTimeInput = Readonly<{
  solveMode: "usualTimeFromSpeedFraction";
  speedFraction: Rational;
  representation: "FRACTION" | "PERCENT";
  /** Minutes late (speed below usual) or early (speed above usual). */
  arrivalShiftMinutes: Rational;
  target: UsualTimeTarget;
}>;

const ONE = rational(1);

export function solveUsualTimeFromSpeedFraction(input: UsualTimeInput) {
  const k = input.speedFraction, shift = input.arrivalShiftMinutes;
  if (compare(k, rational(0)) <= 0 || compare(k, ONE) === 0 || compare(shift, rational(0)) <= 0) {
    throw new Error("Infeasible usual-time state");
  }
  const timeFactor = divide(ONE, k);
  const slower = compare(k, ONE) < 0;
  const gapFactor = slower ? subtract(timeFactor, ONE) : subtract(ONE, timeFactor);
  const usual = divide(shift, gapFactor);
  const changed = multiply(usual, timeFactor);
  return Object.freeze({ slower, timeFactor, gapFactor, usual, changed, answer: input.target === "USUAL_TIME" ? usual : changed });
}

const q = toMixedString;
const minutesInt = (v: Rational): number => {
  if (v.denominator !== 1n) throw new Error(`Usual-time state must give whole minutes, received ${q(v)}`);
  return Number(v.numerator);
};

const WORDS = {
  en: { h1: "hour", hN: "hours", m1: "minute", mN: "minutes" },
  hi: { h1: "घंटा", hN: "घंटे", m1: "मिनट", mN: "मिनट" },
  pa: { h1: "ਘੰਟਾ", hN: "ਘੰਟੇ", m1: "ਮਿੰਟ", mN: "ਮਿੰਟ" },
} as const;
export function durationText(minutes: number, lang: UsualTimeLang): string {
  const w = WORDS[lang];
  const h = Math.floor(minutes / 60), m = minutes % 60;
  const parts: string[] = [];
  if (h > 0) parts.push(`${h} ${h === 1 ? w.h1 : w.hN}`);
  if (m > 0 || h === 0) parts.push(`${m} ${m === 1 ? w.m1 : w.mN}`);
  return parts.join(" ");
}
const minWord = (lang: UsualTimeLang) => WORDS[lang].mN;

/** Subjects: English, Hindi (with verb ending), Punjabi (with verb ending). */
const ACTORS = [
  ["A bus", "एक बस", "ती", "ਇੱਕ ਬੱਸ", "ਦੀ"],
  ["A delivery van", "एक डिलीवरी वैन", "ती", "ਇੱਕ ਡਿਲੀਵਰੀ ਵੈਨ", "ਦੀ"],
  ["A truck", "एक ट्रक", "ता", "ਇੱਕ ਟਰੱਕ", "ਦਾ"],
  ["A train", "एक रेलगाड़ी", "ती", "ਇੱਕ ਰੇਲਗੱਡੀ", "ਦੀ"],
  ["A car", "एक कार", "ती", "ਇੱਕ ਕਾਰ", "ਦੀ"],
  ["A scooter rider", "एक स्कूटर", "ता", "ਇੱਕ ਸਕੂਟਰ", "ਦਾ"],
  ["A school bus", "एक स्कूल बस", "ती", "ਇੱਕ ਸਕੂਲ ਬੱਸ", "ਦੀ"],
  ["A cyclist", "एक साइकिल", "ती", "ਇੱਕ ਸਾਈਕਲ", "ਦਾ"],
] as const;

/** [numerator, denominator, representation, minutes late/early, target]; each gives whole minutes. */
const STATES = [
  [3, 4, "FRACTION", 20, "USUAL_TIME"],
  [4, 5, "PERCENT", 15, "USUAL_TIME"],
  [2, 3, "FRACTION", 30, "CHANGED_TIME"],
  [5, 6, "FRACTION", 10, "USUAL_TIME"],
  [7, 8, "FRACTION", 10, "CHANGED_TIME"],
  [3, 4, "PERCENT", 40, "USUAL_TIME"],
  [9, 10, "PERCENT", 6, "CHANGED_TIME"],
  [3, 5, "FRACTION", 24, "USUAL_TIME"],
  [5, 4, "FRACTION", 12, "USUAL_TIME"],
  [6, 5, "PERCENT", 15, "USUAL_TIME"],
  [4, 3, "FRACTION", 20, "CHANGED_TIME"],
  [3, 2, "FRACTION", 30, "USUAL_TIME"],
  [5, 4, "PERCENT", 24, "CHANGED_TIME"],
  [7, 6, "FRACTION", 5, "USUAL_TIME"],
  [3, 2, "PERCENT", 40, "CHANGED_TIME"],
  [8, 5, "FRACTION", 36, "USUAL_TIME"],
] as const;

function speedPhrase(p: number, d: number, rep: "FRACTION" | "PERCENT"): string {
  return rep === "PERCENT" ? `${(p * 100) / d}%` : `${p}/${d}`;
}

function stemFor(input: UsualTimeInput, p: number, d: number, actor: (typeof ACTORS)[number], lang: UsualTimeLang): string {
  const f = speedPhrase(p, d, input.representation);
  const s = minutesInt(input.arrivalShiftMinutes);
  const slower = p < d;
  const usual = input.target === "USUAL_TIME";
  if (lang === "en") {
    const lead = `Moving at ${f} of its usual speed, ${actor[0].replace(/^A/u, "a")} reaches its destination ${s} minutes ${slower ? "late" : "early"}.`;
    return `${lead} ${usual ? "What is its usual travel time for this journey?" : `How long does the journey take at the ${slower ? "reduced" : "increased"} speed?`}`;
  }
  if (lang === "hi") {
    const lead = `${actor[1]} अपनी सामान्य गति की ${f} गति से चलकर गंतव्य पर ${s} मिनट ${slower ? "देर से" : "पहले"} पहुँच${actor[2]} है।`;
    return `${lead} ${usual ? "इस यात्रा का सामान्य समय ज्ञात कीजिए।" : `${slower ? "घटी" : "बढ़ी"} हुई गति से यह यात्रा कितने समय में पूरी होती है?`}`;
  }
  const lead = `${actor[3]} ਆਪਣੀ ਆਮ ਰਫ਼ਤਾਰ ਦੀ ${f} ਰਫ਼ਤਾਰ ਨਾਲ ਚੱਲ ਕੇ ਮੰਜ਼ਿਲ ਉੱਤੇ ${s} ਮਿੰਟ ${slower ? "ਦੇਰੀ ਨਾਲ" : "ਪਹਿਲਾਂ"} ਪਹੁੰਚ${actor[4]} ਹੈ।`;
  return `${lead} ${usual ? "ਇਸ ਸਫ਼ਰ ਦਾ ਆਮ ਸਮਾਂ ਪਤਾ ਕਰੋ।" : `${slower ? "ਘਟੀ" : "ਵਧੀ"} ਹੋਈ ਰਫ਼ਤਾਰ ਨਾਲ ਇਹ ਸਫ਼ਰ ਕਿੰਨੇ ਸਮੇਂ ਵਿੱਚ ਪੂਰਾ ਹੁੰਦਾ ਹੈ?`}`;
}

/** Worked, question-specific lines. Every number comes from this question; arithmetic is recomputed. */
export function usualTimeWorkedLines(input: UsualTimeInput, lang: UsualTimeLang): string[] {
  const sol = solveUsualTimeFromSpeedFraction(input);
  const k = input.speedFraction, p = Number(k.numerator), d = Number(k.denominator);
  const t = (en: string, hi: string, pa: string) => (lang === "en" ? en : lang === "hi" ? hi : pa);
  const shift = minutesInt(input.arrivalShiftMinutes), U = minutesInt(sol.usual), N = minutesInt(sol.changed);
  const m = minWord(lang);
  const withHours = (n: number) => (n >= 60 ? ` = ${durationText(n, lang)}` : "");
  const percentNote = input.representation === "PERCENT"
    ? t(`${speedPhrase(p, d, "PERCENT")} of the usual speed is ${p}/${d} of it. `, `सामान्य गति का ${speedPhrase(p, d, "PERCENT")} उसका ${p}/${d} है। `, `ਆਮ ਰਫ਼ਤਾਰ ਦਾ ${speedPhrase(p, d, "PERCENT")} ਉਸ ਦਾ ${p}/${d} ਹੈ। `)
    : "";
  const lines = [
    percentNote + t(
      `The distance does not change, so time moves opposite to speed: at ${p}/${d} of the usual speed the journey takes ${d}/${p} of the usual time.`,
      `दूरी नहीं बदलती, इसलिए समय गति के उलटे अनुपात में बदलता है: सामान्य गति की ${p}/${d} गति पर यात्रा में सामान्य समय का ${d}/${p} लगता है।`,
      `ਦੂਰੀ ਨਹੀਂ ਬਦਲਦੀ, ਇਸ ਲਈ ਸਮਾਂ ਰਫ਼ਤਾਰ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਬਦਲਦਾ ਹੈ: ਆਮ ਰਫ਼ਤਾਰ ਦੀ ${p}/${d} ਰਫ਼ਤਾਰ ਉੱਤੇ ਸਫ਼ਰ ਵਿੱਚ ਆਮ ਸਮੇਂ ਦਾ ${d}/${p} ਲੱਗਦਾ ਹੈ।`),
    sol.slower
      ? t(`Extra time = ${d}/${p} − 1 = ${q(sol.gapFactor)} of the usual time, and this extra time is the ${shift} minutes of delay.`,
          `अतिरिक्त समय = ${d}/${p} − 1 = सामान्य समय का ${q(sol.gapFactor)}, और यही ${shift} मिनट की देरी है।`,
          `ਵਾਧੂ ਸਮਾਂ = ${d}/${p} − 1 = ਆਮ ਸਮੇਂ ਦਾ ${q(sol.gapFactor)}, ਅਤੇ ਇਹੀ ${shift} ਮਿੰਟ ਦੀ ਦੇਰੀ ਹੈ।`)
      : t(`Time saved = 1 − ${d}/${p} = ${q(sol.gapFactor)} of the usual time, and this saving is the ${shift} minutes by which it is early.`,
          `बचा समय = 1 − ${d}/${p} = सामान्य समय का ${q(sol.gapFactor)}, और यही ${shift} मिनट पहले पहुँचना है।`,
          `ਬਚਿਆ ਸਮਾਂ = 1 − ${d}/${p} = ਆਮ ਸਮੇਂ ਦਾ ${q(sol.gapFactor)}, ਅਤੇ ਇਹੀ ${shift} ਮਿੰਟ ਪਹਿਲਾਂ ਪਹੁੰਚਣਾ ਹੈ।`),
    t(`Usual time = ${shift} ÷ ${q(sol.gapFactor)} = ${U} ${m}${withHours(U)}.`,
      `सामान्य समय = ${shift} ÷ ${q(sol.gapFactor)} = ${U} ${m}${withHours(U)}।`,
      `ਆਮ ਸਮਾਂ = ${shift} ÷ ${q(sol.gapFactor)} = ${U} ${m}${withHours(U)}।`),
  ];
  const changedLine = t(
    `Time at the ${sol.slower ? "reduced" : "increased"} speed = ${U} × ${d}/${p} = ${N} ${m}${withHours(N)}.`,
    `${sol.slower ? "घटी" : "बढ़ी"} हुई गति पर समय = ${U} × ${d}/${p} = ${N} ${m}${withHours(N)}।`,
    `${sol.slower ? "ਘਟੀ" : "ਵਧੀ"} ਹੋਈ ਰਫ਼ਤਾਰ ਉੱਤੇ ਸਮਾਂ = ${U} × ${d}/${p} = ${N} ${m}${withHours(N)}।`);
  const check = sol.slower
    ? t(`Check: ${N} − ${U} = ${shift} minutes late.`, `जाँच: ${N} − ${U} = ${shift} मिनट की देरी।`, `ਜਾਂਚ: ${N} − ${U} = ${shift} ਮਿੰਟ ਦੀ ਦੇਰੀ।`)
    : t(`Check: ${U} − ${N} = ${shift} minutes early.`, `जाँच: ${U} − ${N} = ${shift} मिनट पहले।`, `ਜਾਂਚ: ${U} − ${N} = ${shift} ਮਿੰਟ ਪਹਿਲਾਂ।`);
  lines.push(changedLine, check);
  const answer = durationText(input.target === "USUAL_TIME" ? U : N, lang);
  lines.push(t(`So the answer is ${answer}.`, `अतः उत्तर ${answer} है।`, `ਇਸ ਲਈ ਉੱਤਰ ${answer} ਹੈ।`));
  return lines;
}

/** Common slips, in order of preference; the first three distinct positive values are used. */
function distractorMinutes(input: UsualTimeInput): number[] {
  const sol = solveUsualTimeFromSpeedFraction(input);
  const U = minutesInt(sol.usual), N = minutesInt(sol.changed), s = minutesInt(input.arrivalShiftMinutes);
  const correct = input.target === "USUAL_TIME" ? U : N;
  const other = input.target === "USUAL_TIME" ? N : U;
  const p = Number(input.speedFraction.numerator), d = Number(input.speedFraction.denominator);
  const pool = [
    other, // answered the other journey time
    s * d, // multiplied the delay by the fraction's denominator
    correct + s, correct - s, // added or removed the delay once more
    s * p, 2 * correct, correct + 2 * s,
  ];
  const out: number[] = [];
  for (const v of pool) if (v > 0 && v !== correct && !out.includes(v)) out.push(v);
  if (out.length < 3) throw new Error("Usual-time state lacks three distinct distractors");
  return out.slice(0, 3);
}

export type UsualTimeRow = Readonly<{
  checkpoint: "CP003";
  permanentQlId: "TSD-QL-143";
  solveMode: "usualTimeFromSpeedFraction";
  authorityKey: "usualTimeFromSpeedFractionState";
  canonicalItemId: string;
  familyId: string;
  seed: string;
  locale: UsualTimeLang;
  difficulty: "Easy" | "Medium" | "Hard";
  input: UsualTimeInput;
  stem: string;
  options: readonly string[];
  correctIndex: number;
  answerText: string;
  explanation: Readonly<{ steps: readonly string[] }>;
}>;

export const TSD_CP003_USUAL_TIME_FRACTIONAL_SPEED_ROWS: readonly UsualTimeRow[] = Object.freeze(
  STATES.flatMap(([p, d, rep, shift, target], index) => {
    const input: UsualTimeInput = Object.freeze({
      solveMode: "usualTimeFromSpeedFraction", speedFraction: rational(p, d), representation: rep,
      arrivalShiftMinutes: rational(shift), target,
    });
    const sol = solveUsualTimeFromSpeedFraction(input);
    const correct = minutesInt(sol.answer);
    const wrong = distractorMinutes(input);
    const actor = ACTORS[index % ACTORS.length]!;
    const id = `TSD-QL-143-${String(index + 1).padStart(2, "0")}`;
    const difficulty = rep === "PERCENT" || target === "CHANGED_TIME" ? "Medium" : "Easy";
    return (["en", "hi", "pa"] as const).map((locale) => {
      const values = [correct, ...wrong].map((v) => durationText(v, locale));
      const offset = index % 4;
      const options = Object.freeze([...values.slice(offset), ...values.slice(0, offset)]);
      const correctIndex = (4 - offset) % 4;
      return Object.freeze({
        ...EDITORIAL_REVIEW_LOCK,
        checkpoint: "CP003" as const,
        permanentQlId: "TSD-QL-143" as const,
        solveMode: "usualTimeFromSpeedFraction" as const,
        authorityKey: "usualTimeFromSpeedFractionState" as const,
        canonicalItemId: id, familyId: `TSD-CP003-USUAL-TIME-${rep}-${sol.slower ? "LATE" : "EARLY"}-${target}`,
        seed: `${id}:${locale}`, locale, difficulty, input,
        stem: stemFor(input, p, d, actor, locale),
        options, correctIndex, answerText: values[0]!,
        explanation: Object.freeze({ steps: Object.freeze(usualTimeWorkedLines(input, locale)) }),
      });
    });
  }),
);
