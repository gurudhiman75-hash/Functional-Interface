import { assembleQuestion, ordinal, requireDifficulty, type QuestionDraft } from "../../../../core/assemble-question";
import type { PunjabiDifficulty } from "../../../../core/types";
import {
  CP016_AUTHORITY_COUNT, GAP_SENTENCES, HYPHENATED, MARK_USES, MARKS, NOT_HYPHENATED,
  OVERLAPPING, PUNCTUATED_SENTENCES, SHORT_FORMS, type MarkId, type MarkUse,
} from "./CP016-authorities";

type Build = (index: number) => Omit<QuestionDraft, "seed" | "difficulty" | "familyId" | "subtype">;

function family(familyId: string, subtype: string, difficulty: PunjabiDifficulty, semanticCapacity: number, build: Build) {
  return {
    familyId,
    subtype,
    targetDifficulties: [difficulty] as PunjabiDifficulty[],
    semanticCapacity,
    generate(seed: number, actual: PunjabiDifficulty) {
      requireDifficulty(actual, difficulty, `CP016 ${familyId}`);
      return assembleQuestion("CP016", "1.0.0", { seed, difficulty, familyId, subtype, ...build(ordinal(seed, semanticCapacity)) });
    },
  };
}

const mark = (id: MarkId) => MARKS.find((m) => m.id === id)!;
/** Name with its symbol, for example ਕਾਮਾ ( , ). The bracket already shows itself. */
const label = (id: MarkId) => id === "BRACKET" ? "ਬਰੈਕਟ ( )" : `${mark(id).name} ( ${mark(id).symbol} )`;
const clash = (a: MarkId, b: MarkId) => a === b
  || OVERLAPPING.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const otherMarks = (id: MarkId) => MARKS.filter((m) => !clash(id, m.id));
const otherUses = (id: MarkId) => MARK_USES.filter((u) => !clash(id, u.mark));

const VERDICTS = ["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ", "ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ", "ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ", "ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
const claim = (id: MarkId, use: MarkUse) => `‘${mark(id).name}’ ਦੀ ਵਰਤੋਂ ${use.usePa} ਹੁੰਦੀ ਹੈ।`;

export const CP016_FAMILIES = [
  family("F01", "SYMBOL_TO_NAME", "Easy", MARKS.length, (i) => {
    const m = MARKS[i]!;
    return {
      stem: `ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ( ${m.id === "BRACKET" ? "()" : m.symbol} ) ਦਾ ਨਾਂ ਕੀ ਹੈ?`,
      correctAnswer: m.name, distractors: MARKS.filter((x) => x !== m).map((x) => x.name),
      explanation: `ਇਸ ਚਿੰਨ੍ਹ ਨੂੰ ‘${m.name}’ ਕਹਿੰਦੇ ਹਨ।`, authorityIds: [`CP016-MRK-${m.id}`],
    };
  }),
  family("F02", "NAME_TO_SYMBOL", "Easy", MARKS.length, (i) => {
    const m = MARKS[i]!;
    return {
      stem: `‘${m.name}’ ਲਈ ਕਿਹੜਾ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`,
      correctAnswer: m.symbol, distractors: MARKS.filter((x) => x !== m).map((x) => x.symbol),
      explanation: `${label(m.id)} ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਹੈ।`, authorityIds: [`CP016-MRK-${m.id}`],
    };
  }),
  family("F03", "HYPHEN_WORD_PAIR", "Easy", HYPHENATED.length, (i) => {
    const words = HYPHENATED[i]!, joined = words.replace(" ", "-");
    const rest = [0, 1, 2, 3, 4].map((d) => NOT_HYPHENATED[(i * 5 + d) % NOT_HYPHENATED.length]!);
    const start = i % 2 ? "ਕਿਹੜੇ ਸ਼ਬਦ-ਜੋੜੇ ਦੇ ਵਿਚਕਾਰ ਜੋੜਨੀ ( - ) ਲੱਗੇਗੀ?" : "ਜੋੜਨੀ ( - ) ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਦੇ ਵਿਚਕਾਰ ਲਾਈ ਜਾਵੇਗੀ?";
    return {
      stem: start, correctAnswer: words, distractors: rest,
      explanation: `ਸਹੀ ਰੂਪ ‘${joined}’ ਹੈ। ਜੁੜਵੇਂ ਜਾਂ ਦੁਹਰਾਏ ਗਏ ਸ਼ਬਦਾਂ ਵਿਚਕਾਰ ਜੋੜਨੀ ਲੱਗਦੀ ਹੈ।`,
      authorityIds: [`CP016-HYP-${String(i + 1).padStart(2, "0")}`],
    };
  }),
  family("F04", "USE_TO_MARK", "Medium", MARK_USES.length, (i) => {
    const u = MARK_USES[i]!;
    return {
      stem: `${u.usePa} ਕਿਹੜਾ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`,
      correctAnswer: label(u.mark), distractors: otherMarks(u.mark).map((m) => label(m.id)),
      explanation: claim(u.mark, u), authorityIds: [u.id],
    };
  }),
  family("F05", "MARK_TO_USE", "Medium", MARK_USES.length, (i) => {
    const u = MARK_USES[i]!;
    const second = MARK_USES.findIndex((x) => x.mark === u.mark) !== i;
    return {
      stem: second ? `ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ${label(u.mark)} ਕਿੱਥੇ ਜਾਂ ਕਿਸ ਲਈ ਲਾਇਆ ਜਾਂਦਾ ਹੈ?` : `${label(u.mark)} ਦੀ ਵਰਤੋਂ ਕਿੱਥੇ ਜਾਂ ਕਿਸ ਲਈ ਕੀਤੀ ਜਾਂਦੀ ਹੈ?`,
      correctAnswer: u.usePa, distractors: otherUses(u.mark).map((x) => x.usePa),
      explanation: claim(u.mark, u), authorityIds: [u.id],
    };
  }),
  family("F06", "MARK_FOR_GAP", "Medium", GAP_SENTENCES.length, (i) => {
    const g = GAP_SENTENCES[i]!;
    return {
      stem: `“${g.textPa}”\nਵਾਕ ਵਿੱਚ ▢ ਦੀ ਥਾਂ ਕਿਹੜਾ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਆਵੇਗਾ?`,
      correctAnswer: label(g.mark), distractors: g.wrong.map(label),
      explanation: g.whyPa, authorityIds: [g.id],
    };
  }),
  family("F07", "APOSTROPHE_SHORT_FORM", "Medium", SHORT_FORMS.length * 2, (i) => {
    const a = SHORT_FORMS[i % SHORT_FORMS.length]!, short = `’${a.short}`, toShort = i < SHORT_FORMS.length;
    const sentence = a.textPa.replace("{}", toShort ? a.full : short);
    const meanings = ["ਉੱਤੇ", "ਵਿੱਚ", "ਵਿੱਚੋਂ", "ਅਤੇ", "ਨੂੰ"].filter((x) => x !== a.full);
    return {
      stem: toShort
        ? `“${sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.full}’ ਦਾ ਸਹੀ ਛੋਟਾ ਰੂਪ ਕਿਹੜਾ ਹੈ?`
        : `“${sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਛੁੱਟ-ਮਰੋੜੀ ਵਾਲਾ ਸ਼ਬਦ ਕਿਸ ਪੂਰੇ ਸ਼ਬਦ ਦੀ ਥਾਂ ਆਇਆ ਹੈ?`,
      correctAnswer: toShort ? short : a.full,
      distractors: toShort ? [`${a.short}’`, `-${a.short}`, `${a.short}.`, `,${a.short}`] : meanings,
      explanation: `‘${a.full}’ ਦਾ ਛੋਟਾ ਰੂਪ ${short} ਹੈ। ਛੱਡਿਆ ਗਿਆ ਹਿੱਸਾ ਸ਼ੁਰੂ ਵਿੱਚ ਸੀ, ਇਸ ਲਈ ਛੁੱਟ-ਮਰੋੜੀ ‘${a.short}’ ਤੋਂ ਪਹਿਲਾਂ ਲੱਗਦੀ ਹੈ।`,
      authorityIds: [a.id],
    };
  }),
  family("F08", "CORRECTLY_PUNCTUATED_SENTENCE", "Medium", PUNCTUATED_SENTENCES.length, (i) => {
    const s = PUNCTUATED_SENTENCES[i]!;
    return {
      stem: ["ਕਿਹੜੇ ਵਾਕ ਵਿੱਚ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹਾਂ ਦੀ ਵਰਤੋਂ ਸਹੀ ਹੈ?", "ਵਿਸਰਾਮ ਚਿੰਨ੍ਹਾਂ ਪੱਖੋਂ ਸ਼ੁੱਧ ਵਾਕ ਚੁਣੋ।"][i % 2]!,
      correctAnswer: s.correct, distractors: s.wrong, explanation: s.whyPa, authorityIds: [s.id],
    };
  }),
  family("F09", "TWO_STATEMENT_MARK_USE", "Hard", MARK_USES.length * 5 * 4, (i) => {
    const pattern = i % 4, pair = Math.floor(i / 4), at = Math.floor(pair / 5), step = (pair % 5) + 1;
    const first = MARK_USES[at]!, second = MARK_USES[(at + step) % MARK_USES.length]!;
    const firstTrue = pattern === 0 || pattern === 1, secondTrue = pattern === 0 || pattern === 2;
    const wrongFor = (u: MarkUse, shift: number) => { const m = otherMarks(u.mark); return m[(at + step + shift) % m.length]!.id; };
    return {
      stem: `ਕਥਨ 1: ${claim(firstTrue ? first.mark : wrongFor(first, 0), first)}\nਕਥਨ 2: ${claim(secondTrue ? second.mark : wrongFor(second, 3), second)}\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: VERDICTS[pattern]!, distractors: VERDICTS,
      explanation: `1. ${claim(first.mark, first)}\n2. ${claim(second.mark, second)}`, authorityIds: [first.id, second.id],
    };
  }),
] as const;

export const CP016_CAPACITY = CP016_FAMILIES.reduce((n, f) => n + f.semanticCapacity, 0);
/** Distinct questions per family inside one batch. */
export const CP016_BATCH_LIMITS = new Map(CP016_FAMILIES
  .map((f) => [`PUN-001-CP016-${f.familyId}`, f.semanticCapacity] as const));
export { CP016_AUTHORITY_COUNT };
