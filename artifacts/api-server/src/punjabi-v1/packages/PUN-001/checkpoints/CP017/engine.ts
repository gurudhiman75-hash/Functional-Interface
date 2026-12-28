import { assembleQuestion, ordinal, requireDifficulty, type QuestionDraft } from "../../../../core/assemble-question";
import type { PunjabiDifficulty } from "../../../../core/types";
import {
  CP017_AUTHORITY_COUNT, DIALECT_FACTS, DIALECTS, LONG_VOWELS, PLACE_NOTES, SCRIPT_FACTS,
  SHORT_VOWELS, SOUND_KINDS, SOUND_ROWS, TERMS, type DialectId, type Term,
} from "./CP017-authorities";

type Build = (index: number) => Omit<QuestionDraft, "seed" | "difficulty" | "familyId" | "subtype">;

function family(familyId: string, subtype: string, difficulty: PunjabiDifficulty, semanticCapacity: number, build: Build) {
  return {
    familyId,
    subtype,
    targetDifficulties: [difficulty] as PunjabiDifficulty[],
    semanticCapacity,
    generate(seed: number, actual: PunjabiDifficulty) {
      requireDifficulty(actual, difficulty, `CP017 ${familyId}`);
      return assembleQuestion("CP017", "1.0.0", { seed, difficulty, familyId, subtype, ...build(ordinal(seed, semanticCapacity)) });
    },
  };
}

/** Three of the five letters in a row. */
const TRIPLES: number[][] = [];
for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 5; c++) TRIPLES.push([a, b, c]);

const overlaps = (a: Term, b: Term) => a.id === b.id || !!a.near?.includes(b.id) || !!b.near?.includes(a.id);
const otherTerms = (t: Term) => TERMS.filter((x) => !overlaps(t, x));
const termId = (t: Term) => `CP017-TRM-${t.id}`;

const dialect = (id: DialectId) => DIALECTS.find((d) => d.id === id)!;
const PLACES = DIALECTS.flatMap((d) => d.places.map((placePa) => ({ placePa, dialect: d })));
/** The four dialects of Indian Punjab. Each has enough places to list together. */
const MAIN = DIALECTS.slice(0, 4);
const list = (items: readonly string[]) => `${items.slice(0, -1).join(", ")} ਅਤੇ ${items.at(-1)}`;
const placeNote = (p: string, d: string) => `${p} ਦੇ ਇਲਾਕੇ ਵਿੱਚ ${d} ਬੋਲੀ ਜਾਂਦੀ ਹੈ।`;

const ORDERS = [[0, 1, 2, 3], [2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 1, 0], [1, 0, 3, 2], [2, 3, 0, 1]] as const;
const SWAPS = [[1, 0, 2, 3], [0, 1, 3, 2], [3, 1, 2, 0], [0, 2, 1, 3]] as const;

const VERDICTS = ["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ", "ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ", "ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ", "ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
interface Claim { readonly id: string; readonly say: (answer: string) => string; readonly right: string; readonly wrong: readonly string[] }
/** Nasals are voiced and unaspirated too, so that label is never a wrong answer for them. */
const wrongKinds = (kind: (typeof SOUND_KINDS)[number]) => [
  ...SOUND_KINDS.filter((k) => k !== kind && !(kind.id === "NASAL" && k.id === "VOICED")).map((k) => k.namePa),
  ...(kind.id === "NASAL" ? ["ਸਵਰ"] : []),
];
const SOUND_CLAIMS: readonly Claim[] = SOUND_ROWS.flatMap((row, r) => SOUND_KINDS.map((kind): Claim => ({
  id: `CP017-SND-${r + 1}-${kind.column + 1}`,
  say: (x) => `‘${row.letters[kind.column]}’ ${x} ਧੁਨੀ ਹੈ।`,
  right: kind.namePa,
  wrong: wrongKinds(kind),
})));
const PLACE_CLAIMS: readonly Claim[] = PLACES.map((p) => ({
  id: `CP017-PLC-${p.placePa}`,
  say: (x: string) => placeNote(p.placePa, x),
  right: p.dialect.namePa,
  wrong: MAIN.filter((d) => d !== p.dialect).map((d) => d.namePa),
}));

export const CP017_FAMILIES = [
  family("F01", "TERM_FROM_MEANING", "Easy", TERMS.length, (i) => {
    const t = TERMS[i]!;
    return {
      stem: `${t.askPa} ਕੀ ਕਹਿੰਦੇ ਹਨ?`,
      correctAnswer: t.termPa, distractors: otherTerms(t).map((x) => x.termPa),
      explanation: `${t.askPa} ‘${t.termPa}’ ਕਹਿੰਦੇ ਹਨ।`, authorityIds: [termId(t)],
    };
  }),
  family("F02", "MEANING_OF_TERM", "Medium", TERMS.length, (i) => {
    const t = TERMS[i]!;
    return {
      stem: i % 2 ? `‘${t.termPa}’ ਤੋਂ ਕੀ ਭਾਵ ਹੈ?` : `‘${t.termPa}’ ਕਿਸ ਨੂੰ ਕਹਿੰਦੇ ਹਨ?`,
      correctAnswer: t.meaningPa, distractors: otherTerms(t).map((x) => x.meaningPa),
      explanation: `${t.askPa} ‘${t.termPa}’ ਕਹਿੰਦੇ ਹਨ।`, authorityIds: [termId(t)],
    };
  }),
  family("F03", "LETTER_GROUP_PLACE", "Easy", SOUND_ROWS.length * TRIPLES.length, (i) => {
    const r = i % 5, row = SOUND_ROWS[r]!, letters = TRIPLES[Math.floor(i / 5)]!.map((k) => row.letters[k]!);
    return {
      stem: `${list(letters)} ਕਿਹੋ ਜਿਹੀਆਂ ਧੁਨੀਆਂ ਹਨ?`,
      correctAnswer: row.placePa, distractors: SOUND_ROWS.filter((x) => x !== row).map((x) => x.placePa),
      explanation: `ਇਹਨਾਂ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ${PLACE_NOTES[r]}, ਇਸ ਲਈ ਇਹ ${row.placePa} ਧੁਨੀਆਂ ਹਨ।`,
      authorityIds: [`CP017-ROW-${r + 1}`],
    };
  }),
  family("F04", "ODD_LETTER_BY_PLACE", "Medium", 100, (i) => {
    const r = i % 5, row = SOUND_ROWS[r]!, odd = SOUND_ROWS[(r + 1 + (Math.floor(i / 5) % 4)) % 5]!;
    const column = Math.floor(i / 20), answer = odd.letters[column]!;
    const same = [0, 1, 2].map((d) => row.letters[(column + d) % 5]!);
    return {
      stem: `${list([...same.slice(0, column % 3), answer, ...same.slice(column % 3)])} ਵਿੱਚੋਂ ਕਿਹੜੀ ਧੁਨੀ ${row.placePa} ਨਹੀਂ ਹੈ?`,
      correctAnswer: answer, distractors: same,
      explanation: `‘${answer}’ ${odd.placePa} ਧੁਨੀ ਹੈ। ${list(same)} ${row.placePa} ਧੁਨੀਆਂ ਹਨ।`,
      authorityIds: [`CP017-ROW-${r + 1}`, `CP017-ROW-${SOUND_ROWS.indexOf(odd) + 1}`],
    };
  }),
  family("F05", "KIND_OF_LETTER", "Medium", SOUND_CLAIMS.length, (i) => {
    const row = SOUND_ROWS[Math.floor(i / 4)]!, kind = SOUND_KINDS[i % 4]!, letter = row.letters[kind.column]!;
    return {
      stem: `‘${letter}’ ਕਿਹੋ ਜਿਹੀ ਧੁਨੀ ਹੈ?`,
      correctAnswer: kind.namePa, distractors: wrongKinds(kind),
      explanation: `‘${letter}’ ${kind.namePa} ਧੁਨੀ ਹੈ। ${kind.whyPa}।`, authorityIds: [SOUND_CLAIMS[i]!.id],
    };
  }),
  family("F06", "LETTER_OF_KIND", "Medium", SOUND_CLAIMS.length, (i) => {
    const r = Math.floor(i / 4), row = SOUND_ROWS[r]!, kind = SOUND_KINDS[i % 4]!, letter = row.letters[kind.column]!;
    // The nasal of the row is voiced as well, so voiced questions use voiceless letters only.
    const voiced = kind.id === "VOICED", next = SOUND_ROWS[(r + 1) % 5]!;
    return {
      stem: voiced ? `ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਧੁਨੀ ${kind.namePa} ਹੈ?` : `${row.placePa} ਧੁਨੀਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ${kind.namePa} ਹੈ?`,
      correctAnswer: letter,
      distractors: voiced ? [...row.letters.slice(0, 2), ...next.letters.slice(0, 2)] : SOUND_KINDS.map((k) => row.letters[k.column]!),
      explanation: `‘${letter}’ ${kind.namePa} ਧੁਨੀ ਹੈ। ${kind.whyPa}।`, authorityIds: [SOUND_CLAIMS[i]!.id],
    };
  }),
  family("F07", "TONE_LETTER", "Medium", 5, (i) => {
    const row = SOUND_ROWS[i]!, answer = row.letters[3];
    return {
      stem: `${row.placePa} ਧੁਨੀਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਅੱਖਰ ਸੁਰ ਪ੍ਰਗਟ ਕਰਦਾ ਹੈ?`,
      correctAnswer: answer, distractors: row.letters.filter((x) => x !== answer),
      explanation: `ਪੰਜਾਬੀ ਵਿੱਚ ਘ, ਝ, ਢ, ਧ ਅਤੇ ਭ ਸੁਰ ਪ੍ਰਗਟ ਕਰਦੇ ਹਨ। ਇਹਨਾਂ ਵਿੱਚੋਂ ‘${answer}’ ${row.placePa} ਹੈ।`,
      authorityIds: [`CP017-TON-${i + 1}`],
    };
  }),
  family("F08", "SHORT_LONG_VOWEL", "Easy", 10, (i) => {
    const isShort = i < 3, vowel = isShort ? SHORT_VOWELS[i]! : LONG_VOWELS[i - 3]!;
    const rest = LONG_VOWELS.filter((x) => x !== vowel);
    const shown = isShort
      ? [vowel, ...[0, 2, 4].map((d) => LONG_VOWELS[(i + d) % 7]!)]
      : [...SHORT_VOWELS, vowel];
    const order = ORDERS[(i % 5) + 1]!.map((k) => shown[k]!);
    return {
      stem: `${list(order)} ਵਿੱਚੋਂ ਕਿਹੜਾ ${isShort ? "ਲਘੂ" : "ਦੀਰਘ"} ਸਵਰ ਹੈ?`,
      correctAnswer: vowel, distractors: isShort ? shown.filter((x) => x !== vowel && rest.includes(x as never)) : SHORT_VOWELS,
      explanation: `ਅ, ਇ ਅਤੇ ਉ ਲਘੂ ਸਵਰ ਹਨ। ਬਾਕੀ ਸੱਤ ਸਵਰ ਦੀਰਘ ਹਨ।`, authorityIds: [`CP017-VOW-${i + 1}`],
    };
  }),
  family("F09", "SCRIPT_AND_SOUND_FACT", "Medium", SCRIPT_FACTS.length, (i) => {
    const f = SCRIPT_FACTS[i]!;
    return { stem: f.askPa, correctAnswer: f.correct, distractors: f.wrong, explanation: f.notePa, authorityIds: [f.id] };
  }),
  family("F10", "PLACE_TO_DIALECT", "Easy", PLACES.length, (i) => {
    const p = PLACES[i]!;
    return {
      stem: i % 2 ? `${p.placePa} ਦੇ ਇਲਾਕੇ ਵਿੱਚ ਕਿਹੜੀ ਬੋਲੀ ਵਰਤੀ ਜਾਂਦੀ ਹੈ?` : `${p.placePa} ਕਿਹੜੀ ਬੋਲੀ ਦੇ ਇਲਾਕੇ ਵਿੱਚ ਆਉਂਦਾ ਹੈ?`,
      correctAnswer: p.dialect.namePa, distractors: DIALECTS.filter((d) => d !== p.dialect).map((d) => d.namePa),
      explanation: placeNote(p.placePa, p.dialect.namePa), authorityIds: [`CP017-PLC-${p.placePa}`],
    };
  }),
  family("F11", "DIALECT_TO_PLACES", "Medium", 12, (i) => {
    const d = MAIN[i % 4]!, shift = Math.floor(i / 4);
    const three = (x: typeof d, s: number) => [0, 1, 2].map((k) => x.places[(k + s) % x.places.length]!);
    const right = three(d, shift), others = MAIN.filter((x) => x !== d);
    // Each wrong group has one or two places from another dialect.
    const wrong = others.flatMap((x) => [
      [right[0]!, right[1]!, x.places[shift % x.places.length]!],
      [right[2]!, x.places[0]!, x.places[1]!],
    ]);
    return {
      stem: [`ਕਿਹੜੇ ਤਿੰਨੇ ਇਲਾਕੇ ${d.namePa} ਬੋਲੀ ਦੇ ਹਨ?`, `${d.namePa} ਬੋਲੀ ਦੇ ਇਲਾਕਿਆਂ ਦਾ ਸਹੀ ਸਮੂਹ ਕਿਹੜਾ ਹੈ?`, `ਕਿਹੜੇ ਸਮੂਹ ਦੇ ਤਿੰਨਾਂ ਇਲਾਕਿਆਂ ਵਿੱਚ ${d.namePa} ਬੋਲੀ ਜਾਂਦੀ ਹੈ?`][shift]!,
      correctAnswer: right.join(", "), distractors: wrong.map((w) => w.join(", ")),
      explanation: `${list(right)} ਵਿੱਚ ${d.namePa} ਬੋਲੀ ਜਾਂਦੀ ਹੈ।`, authorityIds: right.map((p) => `CP017-PLC-${p}`),
    };
  }),
  family("F12", "FEATURE_TO_DIALECT", "Medium", DIALECT_FACTS.length, (i) => {
    const f = DIALECT_FACTS[i]!;
    return {
      stem: `${f.askPa} ਕਿਹੜੀ ਹੈ?`,
      correctAnswer: dialect(f.dialect).namePa,
      distractors: DIALECTS.filter((d) => d.id !== f.dialect && !f.avoid?.includes(d.id)).map((d) => d.namePa),
      explanation: f.notePa, authorityIds: [f.id],
    };
  }),
  family("F13", "MATCH_PLACES_AND_DIALECTS", "Hard", 3 * 4 * 6 * 3, (i) => {
    // Mixed-radix choice of one place per main dialect; the printed order also varies.
    const n = MAIN.map((d) => d.places.length), picks: number[] = [];
    let k = i;
    for (const size of n) { picks.push(k % size); k = Math.floor(k / size); }
    const pairs = ORDERS[i % ORDERS.length]!.map((j) => ({ placePa: MAIN[j]!.places[picks[j]!]!, name: MAIN[j]!.namePa }));
    const names = pairs.map((p) => p.name);
    return {
      stem: `${pairs.map((p, j) => `${j + 1}. ${p.placePa}`).join("\n")}\nਇਹਨਾਂ ਇਲਾਕਿਆਂ ਦੀਆਂ ਬੋਲੀਆਂ ਦਾ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: names.join(", "), distractors: SWAPS.map((s) => s.map((j) => names[j]!).join(", ")),
      explanation: pairs.map((p, j) => `${j + 1}. ${p.placePa}: ${p.name}`).join("\n"),
      authorityIds: pairs.map((p) => `CP017-PLC-${p.placePa}`),
    };
  }),
  family("F14", "TWO_STATEMENTS", "Hard", SOUND_CLAIMS.length * 5 * 4, (i) => {
    const pattern = i % 4, pair = Math.floor(i / 4), at = Math.floor(pair / 5);
    const first = SOUND_CLAIMS[at]!, second = PLACE_CLAIMS[(at + (pair % 5) * 4) % PLACE_CLAIMS.length]!;
    const firstTrue = pattern === 0 || pattern === 1, secondTrue = pattern === 0 || pattern === 2;
    const wrong = (c: Claim) => c.wrong[(pair + at) % c.wrong.length]!;
    return {
      stem: `ਕਥਨ 1: ${first.say(firstTrue ? first.right : wrong(first))}\nਕਥਨ 2: ${second.say(secondTrue ? second.right : wrong(second))}\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: VERDICTS[pattern]!, distractors: VERDICTS,
      explanation: `1. ${first.say(first.right)}\n2. ${second.say(second.right)}`, authorityIds: [first.id, second.id],
    };
  }),
] as const;

export const CP017_CAPACITY = CP017_FAMILIES.reduce((n, f) => n + f.semanticCapacity, 0);
/** Distinct questions per family inside one batch. */
export const CP017_BATCH_LIMITS = new Map(CP017_FAMILIES
  .map((f) => [`PUN-001-CP017-${f.familyId}`, f.semanticCapacity] as const));
export { CP017_AUTHORITY_COUNT };
