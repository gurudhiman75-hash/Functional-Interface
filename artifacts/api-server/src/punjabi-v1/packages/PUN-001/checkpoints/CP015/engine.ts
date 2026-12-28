import { assembleQuestion, ordinal, requireDifficulty, type QuestionDraft } from "../../../../core/assemble-question";
import type { PunjabiDifficulty } from "../../../../core/types";
import {
  CP015_AUTHORITY_COUNT, DESI_MONTHS, NINES, NUMBER_WORDS, ORDINALS, SEASONS, SPELLINGS,
} from "./CP015-authorities";

type Build = (index: number) => Omit<QuestionDraft, "seed" | "difficulty" | "familyId" | "subtype">;

function family(familyId: string, subtype: string, difficulty: PunjabiDifficulty, semanticCapacity: number, build: Build) {
  return {
    familyId,
    subtype,
    targetDifficulties: [difficulty] as PunjabiDifficulty[],
    semanticCapacity,
    generate(seed: number, actual: PunjabiDifficulty) {
      requireDifficulty(actual, difficulty, `CP015 ${familyId}`);
      return assembleQuestion("CP015", "1.0.0", { seed, difficulty, familyId, subtype, ...build(ordinal(seed, semanticCapacity)) });
    },
  };
}

const word = (n: number) => NUMBER_WORDS[n]!;
const month = (i: number) => DESI_MONTHS[((i % 12) + 12) % 12]!;
const num = (n: number) => `CP015-NUM-${n}`;
const mon = (i: number) => `CP015-MON-${((i % 12) + 12) % 12 + 1}`;
const YEAR_NOTE = "ਦੇਸੀ ਸਾਲ ਚੇਤ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ ਫੱਗਣ ਨਾਲ ਮੁੱਕਦਾ ਹੈ।";

/** Numbers a student could mix up with n: neighbours, same unit digit, reversed digits. */
function confusable(n: number): number[] {
  if ((NINES as readonly number[]).includes(n)) return NINES.filter((x) => x !== n && Math.abs(x - n) <= 30);
  const reversed = (n % 10) * 10 + Math.floor(n / 10);
  const near = [...new Set([n - 10, n + 10, n - 1, n + 1, reversed])].filter((x) => x >= 11 && x <= 99 && x !== n);
  return near.length >= 3 ? near : [...near, n > 50 ? n - 2 : n + 2];
}

function numberNote(n: number): string {
  const tens = Math.floor(n / 10) * 10, unit = n % 10;
  if (unit === 0) return `${n} ਨੂੰ ‘${word(n)}’ ਲਿਖਦੇ ਹਾਂ।`;
  return unit === 9
    ? `${n} ਨੂੰ ‘${word(n)}’ ਲਿਖਦੇ ਹਾਂ। ਇਹ ${word(tens + 10)} ਤੋਂ ਇੱਕ ਘੱਟ ਹੈ।`
    : `${n} ਨੂੰ ‘${word(n)}’ ਲਿਖਦੇ ਹਾਂ। ਇਹ ${word(tens)} ਤੋਂ ${word(unit)} ਵੱਧ ਹੈ।`;
}

const PARTS = ["¼", "½", "¾"] as const;
/** ਸਵਾ, ਸਾਢੇ and ਪੌਣੇ with the special words ਡੇਢ and ਢਾਈ. */
export function fractionWord(whole: number, part: 0 | 1 | 2): string {
  if (part === 0) return `ਸਵਾ ${word(whole)}`;
  if (part === 2) return `ਪੌਣੇ ${word(whole + 1)}`;
  return whole === 1 ? "ਡੇਢ" : whole === 2 ? "ਢਾਈ" : `ਸਾਢੇ ${word(whole)}`;
}
const fraction = (i: number) => {
  const whole = Math.floor(i / 3) + 1, part = (i % 3) as 0 | 1 | 2;
  return { whole, part, text: `${whole}${PARTS[part]}`, words: fractionWord(whole, part) };
};
function fractionNote(f: ReturnType<typeof fraction>): string {
  if (f.words === "ਡੇਢ") return "ਇੱਕ ਤੇ ਅੱਧੇ ਨੂੰ ‘ਡੇਢ’ ਕਹਿੰਦੇ ਹਾਂ।";
  if (f.words === "ਢਾਈ") return "ਦੋ ਤੇ ਅੱਧੇ ਨੂੰ ‘ਢਾਈ’ ਕਹਿੰਦੇ ਹਾਂ।";
  return [
    `‘ਸਵਾ’ ਦਾ ਭਾਵ ਹੈ ਚੌਥਾ ਹਿੱਸਾ ਵੱਧ। ਇਸ ਲਈ ${f.text} ‘${f.words}’ ਹੈ।`,
    `‘ਸਾਢੇ’ ਦਾ ਭਾਵ ਹੈ ਅੱਧਾ ਵੱਧ। ਇਸ ਲਈ ${f.text} ‘${f.words}’ ਹੈ।`,
    `‘ਪੌਣੇ’ ਦਾ ਭਾਵ ਹੈ ਚੌਥਾ ਹਿੱਸਾ ਘੱਟ। ${f.text} ਵਿੱਚ ${word(f.whole + 1)} ਤੋਂ ਚੌਥਾ ਹਿੱਸਾ ਘੱਟ ਹੈ, ਇਸ ਲਈ ਇਹ ‘${f.words}’ ਹੈ।`,
  ][f.part]!;
}

/** All 495 four-month selections, kept in desi-year order. */
const MONTH_SETS: number[][] = [];
for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++)
  for (let c = b + 1; c < 12; c++) for (let d = c + 1; d < 12; d++) MONTH_SETS.push([a, b, c, d]);
const PRINTED = [[2, 0, 3, 1], [3, 1, 0, 2], [1, 3, 2, 0]] as const;
const WRONG_ORDERS = [[1, 0, 2, 3], [0, 2, 1, 3], [0, 1, 3, 2], [0, 3, 1, 2]] as const;

const gurmukhiDigits = (n: number) => String(n).replace(/\d/g, (d) => "੦੧੨੩੪੫੬੭੮੯"[Number(d)]!);

export const CP015_FAMILIES = [
  family("F01", "NUMBER_TO_WORD", "Easy", 89, (i) => {
    const n = i + 11;
    return {
      stem: i % 2 ? `ਅੰਕ ${n} ਨੂੰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕਿਵੇਂ ਲਿਖਿਆ ਜਾਵੇਗਾ?` : `ਅੰਕ ${n} ਦਾ ਪੰਜਾਬੀ ਸ਼ਬਦ-ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: word(n), distractors: confusable(n).map(word),
      explanation: numberNote(n), authorityIds: [num(n)],
    };
  }),
  family("F02", "WORD_TO_NUMBER", "Easy", 89, (i) => {
    const n = i + 11;
    return {
      stem: i % 2 ? `‘${word(n)}’ ਨੂੰ ਅੰਕਾਂ ਵਿੱਚ ਕਿਵੇਂ ਲਿਖਿਆ ਜਾਵੇਗਾ?` : `‘${word(n)}’ ਕਿਹੜੀ ਗਿਣਤੀ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`,
      correctAnswer: String(n), distractors: confusable(n).map(String),
      explanation: numberNote(n), authorityIds: [num(n)],
    };
  }),
  family("F03", "DAY_MONTH_NUMBER_SPELLING", "Easy", SPELLINGS.length, (i) => {
    const a = SPELLINGS[i]!;
    return {
      stem: `${a.askPa} ਸ਼ੁੱਧ ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: a.correct, distractors: a.incorrect,
      explanation: `ਸ਼ੁੱਧ ਰੂਪ ‘${a.correct}’ ਹੈ।`, authorityIds: [a.id],
    };
  }),
  family("F04", "FRACTION_TO_WORD", "Medium", 60, (i) => {
    const f = fraction(i);
    const others = f.whole <= 2
      ? ["ਡੇਢ", "ਢਾਈ", "ਸਵਾ ਇੱਕ", "ਸਵਾ ਦੋ", "ਪੌਣੇ ਦੋ", "ਪੌਣੇ ਤਿੰਨ"]
      : [`ਸਵਾ ${word(f.whole)}`, `ਸਾਢੇ ${word(f.whole)}`, `ਪੌਣੇ ${word(f.whole)}`, `ਪੌਣੇ ${word(f.whole + 1)}`];
    return {
      stem: `${f.text} ਨੂੰ ਪੰਜਾਬੀ ਵਿੱਚ ਕਿਵੇਂ ਲਿਖਿਆ ਜਾਵੇਗਾ?`,
      correctAnswer: f.words, distractors: others,
      explanation: fractionNote(f), authorityIds: [`CP015-FRC-${f.text}`],
    };
  }),
  family("F05", "WORD_TO_FRACTION", "Medium", 60, (i) => {
    const f = fraction(i);
    const near = f.part === 2
      ? [`${f.whole + 1}¾`, `${f.whole + 1}¼`, `${f.whole}¼`, `${f.whole}½`]
      : [`${f.whole}¾`, `${f.whole + 1}¾`, `${f.whole}${PARTS[1 - f.part]}`, `${f.whole + 1}${PARTS[f.part]}`];
    return {
      stem: `‘${f.words}’ ਨੂੰ ਅੰਕਾਂ ਵਿੱਚ ਕਿਵੇਂ ਲਿਖਾਂਗੇ?`,
      correctAnswer: f.text, distractors: near,
      explanation: fractionNote(f), authorityIds: [`CP015-FRC-${f.text}`],
    };
  }),
  family("F06", "DESI_MONTH_SPAN", "Medium", 24, (i) => {
    const m = month(i), k = i % 12, near = [k - 2, k - 1, k + 1, k + 2].map(month);
    const span = (x: typeof m) => `ਅੱਧ ${x.from} ਤੋਂ ਅੱਧ ${x.to}`;
    const byName = i < 12;
    return {
      stem: byName ? `${span(m)} ਤੱਕ ਕਿਹੜਾ ਦੇਸੀ ਮਹੀਨਾ ਹੁੰਦਾ ਹੈ?` : `ਦੇਸੀ ਮਹੀਨਾ ‘${m.name}’ ਕਦੋਂ ਤੋਂ ਕਦੋਂ ਤੱਕ ਹੁੰਦਾ ਹੈ?`,
      correctAnswer: byName ? m.name : span(m), distractors: near.map((x) => byName ? x.name : span(x)),
      explanation: `‘${m.name}’ ${span(m)} ਤੱਕ ਹੁੰਦਾ ਹੈ।`, authorityIds: [mon(k)],
    };
  }),
  family("F07", "DESI_MONTH_POSITION", "Medium", 36, (i) => {
    const k = i % 12, kind = Math.floor(i / 12), m = month(k);
    const answer = kind === 0 ? month(k - 1) : kind === 1 ? month(k + 1) : m;
    const at = DESI_MONTHS.indexOf(answer);
    return {
      stem: [
        `ਦੇਸੀ ਮਹੀਨੇ ‘${m.name}’ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਕਿਹੜਾ ਮਹੀਨਾ ਆਉਂਦਾ ਹੈ?`,
        `ਦੇਸੀ ਮਹੀਨੇ ‘${m.name}’ ਤੋਂ ਠੀਕ ਬਾਅਦ ਕਿਹੜਾ ਮਹੀਨਾ ਆਉਂਦਾ ਹੈ?`,
        `ਦੇਸੀ ਸਾਲ ਦਾ ${ORDINALS[k]} ਮਹੀਨਾ ਕਿਹੜਾ ਹੈ?`,
      ][kind]!,
      correctAnswer: answer.name,
      distractors: [at - 3, at - 2, at - 1, at + 1, at + 2, at + 3].map(month).filter((x) => x !== m || kind === 2).map((x) => x.name),
      explanation: kind === 0 ? `‘${answer.name}’ ਤੋਂ ਬਾਅਦ ‘${m.name}’ ਆਉਂਦਾ ਹੈ।`
        : kind === 1 ? `‘${m.name}’ ਤੋਂ ਬਾਅਦ ‘${answer.name}’ ਆਉਂਦਾ ਹੈ।`
        : `${YEAR_NOTE} ਇਸ ਕ੍ਰਮ ਵਿੱਚ ${ORDINALS[k]} ਮਹੀਨਾ ‘${m.name}’ ਹੈ।`,
      authorityIds: [mon(k)],
    };
  }),
  family("F08", "MONTHS_AND_SEASON", "Medium", 12, (i) => {
    const s = i % 6, pair = (x: number) => `${month(2 * x).name}-${month(2 * x + 1).name}`;
    const rest = SEASONS.map((_, x) => x).filter((x) => x !== s);
    return {
      stem: i < 6 ? `ਦੇਸੀ ਮਹੀਨੇ ${pair(s)} ਕਿਹੜੀ ਰੁੱਤ ਵਿੱਚ ਆਉਂਦੇ ਹਨ?` : `${SEASONS[s]} ਰੁੱਤ ਕਿਹੜੇ ਦੇਸੀ ਮਹੀਨਿਆਂ ਵਿੱਚ ਆਉਂਦੀ ਹੈ?`,
      correctAnswer: i < 6 ? SEASONS[s]! : pair(s), distractors: rest.map((x) => i < 6 ? SEASONS[x]! : pair(x)),
      explanation: `${pair(s)} ਵਿੱਚ ${SEASONS[s]} ਰੁੱਤ ਹੁੰਦੀ ਹੈ। ਹਰ ਰੁੱਤ ਦੇ ਦੋ ਦੇਸੀ ਮਹੀਨੇ ਹੁੰਦੇ ਹਨ।`,
      authorityIds: [`CP015-SEA-${s + 1}`],
    };
  }),
  family("F09", "NINES_CORRECT_PAIR", "Medium", 56, (i) => {
    const t = i % 8, n = NINES[t]!, shift = Math.floor(i / 8) + 1;
    const others = NINES.filter((x) => x !== n);
    return {
      stem: `ਅੰਕ ਅਤੇ ਸ਼ਬਦ ਦਾ ਸਹੀ ਜੋੜਾ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: `${n} — ${word(n)}`,
      distractors: [0, 1, 2].map((d) => others[(shift + d) % 7]!)
        .map((x, d, a) => `${x} — ${word(d === 2 ? n : a[(d + 1) % 3]!)}`),
      explanation: numberNote(n), authorityIds: [num(n), `CP015-SHIFT-${shift}`],
    };
  }),
  family("F10", "DESI_MONTH_ORDER", "Hard", MONTH_SETS.length, (i) => {
    const set = MONTH_SETS[(i * 7) % MONTH_SETS.length]!, names = set.map((k) => month(k).name);
    const show = (order: readonly number[]) => order.map((k) => names[k]!);
    const printed = show(PRINTED[i % 3]!);
    return {
      stem: `${printed.slice(0, 3).join(", ")} ਅਤੇ ${printed[3]} — ਦੇਸੀ ਸਾਲ ਅਨੁਸਾਰ ਇਹਨਾਂ ਮਹੀਨਿਆਂ ਦਾ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: names.join(", "), distractors: WRONG_ORDERS.map((o) => show(o).join(", ")),
      explanation: `${YEAR_NOTE} ਸਹੀ ਕ੍ਰਮ ਹੈ: ${names.join(", ")}।`, authorityIds: set.map(mon),
    };
  }),
  family("F11", "COMPLETE_THE_HUNDRED", "Hard", 79, (i) => {
    const n = i + 11, r = 100 - n;
    return {
      stem: `‘${word(n)}’ ਵਿੱਚ ਕਿੰਨੇ ਹੋਰ ਜੋੜੀਏ ਕਿ ਪੂਰਾ ਸੌ ਬਣ ਜਾਵੇ?`,
      correctAnswer: word(r), distractors: [r - 10, r + 10, r - 1, r + 1, ...(r === 1 ? [3] : [])].filter((x) => x > 0 && x < 100).map(word),
      explanation: `‘${word(n)}’ ਦਾ ਅੰਕ ${n} ਹੈ। 100 − ${n} = ${r}, ਜਿਸ ਨੂੰ ‘${word(r)}’ ਕਹਿੰਦੇ ਹਾਂ।`,
      authorityIds: [num(n), num(r)],
    };
  }),
  family("F12", "GURMUKHI_DIGIT_ARITHMETIC", "Hard", 800, (i) => {
    const a = 101 + (i * 37) % 800, b = 12 + (i * 13) % 80, plus = i % 2 === 0;
    const r = plus ? a + b : a - b, g = gurmukhiDigits;
    return {
      stem: plus ? `${g(a)} ਅਤੇ ${g(b)} ਦਾ ਜੋੜ ਕਿੰਨਾ ਹੈ?` : `${g(a)} ਵਿੱਚੋਂ ${g(b)} ਘਟਾਈਏ ਤਾਂ ਕਿੰਨੇ ਬਚਣਗੇ?`,
      correctAnswer: g(r), distractors: [r - 10, r + 10, r - 1, r + 1].map(g),
      explanation: `${g(a)} = ${a} ਅਤੇ ${g(b)} = ${b}। ${a} ${plus ? "+" : "−"} ${b} = ${r}, ਭਾਵ ${g(r)}।`,
      authorityIds: [`CP015-DIG-${a}-${b}-${plus ? "ADD" : "SUB"}`],
    };
  }),
] as const;

export const CP015_CAPACITY = CP015_FAMILIES.reduce((n, f) => n + f.semanticCapacity, 0);
/** Distinct questions per family inside one batch. F09 has one per number in the list. */
export const CP015_BATCH_LIMITS = new Map(CP015_FAMILIES
  .map((f) => [`PUN-001-CP015-${f.familyId}`, f.familyId === "F09" ? NINES.length : f.semanticCapacity] as const));
export { CP015_AUTHORITY_COUNT };
