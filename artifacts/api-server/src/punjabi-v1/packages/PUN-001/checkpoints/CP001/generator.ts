import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiGeneratedQuestion, PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import {
  CP001_ARTICULATION,
  CP001_DUTT,
  CP001_GROUPS,
  CP001_LAGAKHARS,
  CP001_LAGAAN,
  CP001_LETTERS,
  CP001_SYSTEM_AUTHORITY_COUNT,
} from "./CP001-authorities";
import {
  CP001_DUTT_WORDS,
  CP001_LAGAKHAR_WORDS,
  CP001_LAGA_WORDS,
  CP001_WORD_AUTHORITIES,
  type CP001WordAuthority,
} from "./CP001-word-corpus";

function norm(value: string): string {
  return value.normalize("NFC").trim();
}

function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  const r = Math.min(k, n - k);
  let result = 1;
  for (let i = 1; i <= r; i++) result = (result * (n - r + i)) / i;
  return Math.round(result);
}

function ordinal(seed: number, capacity: number): number {
  if (!Number.isSafeInteger(capacity) || capacity <= 0) throw new Error(`Invalid CP001 capacity ${capacity}`);
  const value = Math.trunc(seed) - 1;
  return ((value % capacity) + capacity) % capacity;
}

function combinationAt<T>(items: readonly T[], k: number, index: number): T[] {
  let rank = ordinal(index + 1, choose(items.length, k));
  const out: T[] = [];
  let start = 0;
  for (let position = 0; position < k; position++) {
    const remaining = k - position - 1;
    for (let candidate = start; candidate <= items.length - (k - position); candidate++) {
      const block = choose(items.length - candidate - 1, remaining);
      if (rank < block) {
        out.push(items[candidate]!);
        start = candidate + 1;
        break;
      }
      rank -= block;
    }
  }
  if (out.length !== k) throw new Error(`Unable to unrank CP001 combination k=${k}, index=${index}`);
  return out;
}

function assemble(input: {
  seed: number;
  difficulty: PunjabiDifficulty;
  familyId: string;
  subtype: string;
  stem: string;
  correctAnswer: string;
  distractors: readonly string[];
  explanation: string;
  authorityIds: readonly string[];
}): PunjabiGeneratedQuestion {
  const rng = createRng(`CP001:${input.familyId}:${input.seed}`);
  const correct = norm(input.correctAnswer);
  const distractors = [...new Set(input.distractors.map(norm))].filter((x) => x && x !== correct);
  if (distractors.length < 3) throw new Error(`CP001 ${input.familyId}: fewer than three distinct distractors`);
  const selected = rng.pickDistinct(distractors, 3);
  const options = rng.shuffle([correct, ...selected]);
  const fingerprint = `CP001-${semanticHash([
    input.familyId,
    input.subtype,
    input.difficulty,
    norm(input.stem),
    correct,
    [...selected].sort().join("|"),
    [...input.authorityIds].sort().join(","),
  ])}`;
  return {
    id: `PUN-001-CP001-${input.familyId}-${fingerprint}`,
    stem: norm(input.stem),
    options,
    correctIndex: options.indexOf(correct),
    explanation: norm(input.explanation),
    difficulty: input.difficulty,
    metadata: {
      engine: "punjabi-v1",
      packageId: "PUN-001",
      cpId: "PUN-001-CP001",
      familyId: input.familyId,
      subtype: input.subtype,
      difficulty: input.difficulty,
      language: "pa-Guru",
      seed: input.seed,
      authorityIds: input.authorityIds,
      generatorRevision: "2.2.0-editorial",
      fingerprint,
      lifecycle: "REVIEW_ONLY",
    },
  };
}

const BASIC_35 = CP001_LETTERS.slice(0, 35);
const GROUP_NAMES = CP001_GROUPS.map((x) => x.namePa);
const PLACE_NAMES = [...new Set(CP001_ARTICULATION.map((x) => x.placePa))];
const LAGA_NAMES = CP001_LAGAAN.map((x) => x.namePa);
// Words such as ਪਾਣੀ contain more than one vowel sign. Identify the
// intended letter in the prompt without revealing the name of its sign.
function focus(item: CP001WordAuthority) {
  const index = item.targetSymbol === "∅" ? 0 : item.word.indexOf(item.targetSymbol);
  if (index < 0) throw new Error("Missing spelling feature in " + item.id);
  return item.word[Math.max(0, index - 1)]!;
}

function promptWord(item: CP001WordAuthority) {
  if (item.kind === "LAGA") return `‘${item.word}’ ਵਿੱਚ ‘${focus(item)}’ ਦੀ ਲਗ`;
  return `‘${item.word}’ ਦਾ ${item.kind === "DUTT" ? "ਦੁੱਤ ਅੱਖਰ" : "ਲਗਾਖਰ"}`;
}

function evidence(item: CP001WordAuthority) {
  const base = focus(item);
  if (item.kind === "DUTT") {
    return `‘${item.word}’ ਦੇ ‘${base}${item.targetSymbol}’ ਵਿੱਚ ‘${base}’ ਦੇ ਪੈਰ ਵਿੱਚ ‘${item.targetSymbol.slice(1)}’ ਹੈ। ਇਸ ਨੂੰ ${item.targetNamePa} ਕਹਿੰਦੇ ਹਨ।`;
  }
  if (item.kind === "LAGAKHAR") {
    const mark = item.targetNamePa === "ਅੱਧਕ"
      ? "ਅੱਧਕ ਅਗਲੇ ਵਿਅੰਜਨ ਦੀ ਧੁਨੀ ਨੂੰ ਦੁੱਗਣਾ ਕਰਦਾ ਹੈ"
      : item.targetNamePa === "ਬਿੰਦੀ"
        ? "ਬਿੰਦੀ ਨੱਕ ਰਾਹੀਂ ਨਿਕਲਣ ਵਾਲੀ ਆਵਾਜ਼ ਦਰਸਾਉਂਦੀ ਹੈ"
        : "ਟਿੱਪੀ ਨੱਕ ਰਾਹੀਂ ਨਿਕਲਣ ਵਾਲੀ ਆਵਾਜ਼ ਦਰਸਾਉਂਦੀ ਹੈ";
    const i = item.word.indexOf(item.targetSymbol);
    const start = /[ਾਿੀੁੂੇੈੋੌ]/u.test(item.word[i - 1]!) ? i - 2 : i - 1;
    return `‘${item.word}’ ਦੇ ‘${item.word.slice(start,i+1)}’ ਵਿੱਚ ${mark}।`;
  }
  if (item.targetSymbol === "∅") return `‘${item.word}’ ਵਿੱਚ ‘${base}’ ਨਾਲ ਕੋਈ ਮਾਤਰਾ ਨਹੀਂ ਲਿਖੀ ਗਈ। ਇਸ ਲਈ ਇੱਥੇ ਮੁਕਤਾ ਹੈ।`;
  return `‘${item.word}’ ਵਿੱਚ ‘${base}’ ਨਾਲ ${item.targetNamePa} ਲੱਗਣ ਕਰਕੇ ‘${base}${item.targetSymbol}’ ਬਣਦਾ ਹੈ।`;
}

const MARK_EXAMPLES: Record<string, Record<string,string>> = {
  "ਬਿੰਦੀ": { "ਕੰਨਾ":"ਮਾਂ", "ਬਿਹਾਰੀ":"ਨੀਂਦ", "ਲਾਂ":"ਗੇਂਦ", "ਦੁਲਾਵਾਂ":"ਹੈਂ", "ਹੋੜਾ":"ਹੋਂਦ", "ਕਨੌੜਾ":"ਕੌਂਸਲ" },
  "ਟਿੱਪੀ": { "ਮੁਕਤਾ":"ਕੰਧ", "ਸਿਹਾਰੀ":"ਪਿੰਡ", "ਔਂਕੜ":"ਮੁੰਡਾ", "ਦੁਲੈਂਕੜ":"ਨੂੰ" },
  "ਅੱਧਕ": { "ਮੁਕਤਾ":"ਹੱਥ", "ਸਿਹਾਰੀ":"ਕਿੱਸਾ", "ਔਂਕੜ":"ਦੁੱਧ" },
};

function alternativeLabel(item: CP001WordAuthority, offset: number): string {
  const names = item.kind === "LAGA" ? LAGA_NAMES
    : item.kind === "DUTT" ? ["ਪੈਰੀਂ ਹਾਹਾ","ਪੈਰੀਂ ਰਾਰਾ","ਪੈਰੀਂ ਵਾਵਾ"]
    : ["ਟਿੱਪੀ","ਬਿੰਦੀ","ਅੱਧਕ"];
  const others = names.filter(name => name !== item.targetNamePa);
  return others[offset % others.length]!;
}

export function generateCP001F01(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Easy") throw new Error("CP001 F01 supports Easy only");
  const directionAfter = ordinal(seed, 2) === 0;
  const candidates = directionAfter ? BASIC_35.slice(0, -1) : BASIC_35.slice(1);
  const target = candidates[ordinal(Math.ceil(seed / 2), candidates.length)]!;
  const targetIndex = BASIC_35.findIndex((x) => x.id === target.id);
  const correct = BASIC_35[targetIndex + (directionAfter ? 1 : -1)]!;
  const distractors = BASIC_35.filter((x) => x.id !== correct.id && x.id !== target.id)
    .slice(Math.max(0, targetIndex - 3), Math.min(BASIC_35.length, targetIndex + 4))
    .map((x) => x.letter);
  while (distractors.length < 3) distractors.push(...BASIC_35.filter((x) => x.id !== correct.id).map((x) => x.letter));
  return assemble({
    seed, difficulty, familyId: "F01", subtype: "ALPHABET_SEQUENCE",
    stem: directionAfter
      ? `ਗੁਰਮੁਖੀ ਦੀ ਪੈਂਤੀ ਵਿੱਚ ‘${target.letter}’ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਕਿਹੜਾ ਅੱਖਰ ਆਉਂਦਾ ਹੈ?`
      : `ਗੁਰਮੁਖੀ ਦੀ ਪੈਂਤੀ ਵਿੱਚ ‘${target.letter}’ ਤੋਂ ਤੁਰੰਤ ਪਹਿਲਾਂ ਕਿਹੜਾ ਅੱਖਰ ਆਉਂਦਾ ਹੈ?`,
    correctAnswer: correct.letter,
    distractors,
    explanation: `ਪੈਂਤੀ ਦਾ ਇਹ ਹਿੱਸਾ ਵੇਖੋ — ${BASIC_35.slice(Math.max(0,targetIndex-1),targetIndex+2).map(x=>x.letter).join(" ")}। ਇਸ ਕ੍ਰਮ ਵਿੱਚ ‘${target.letter}’ ਦੇ ${directionAfter ? "ਬਾਅਦ" : "ਪਹਿਲਾਂ"} ‘${correct.letter}’ ਆਉਂਦਾ ਹੈ।`,
    authorityIds: [target.id, correct.id],
  });
}

export function generateCP001F02(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Easy") throw new Error("CP001 F02 supports Easy only");
  const target = CP001_LETTERS[ordinal(seed, CP001_LETTERS.length)]!;
  return assemble({
    seed, difficulty, familyId: "F02", subtype: "LETTER_GROUP_CLASSIFICATION",
    stem: `ਗੁਰਮੁਖੀ ਵਰਣਮਾਲਾ ਵਿੱਚ ‘${target.letter}’ ਕਿਸ ਟੋਲੀ ਜਾਂ ਵਰਗ ਦਾ ਅੱਖਰ ਹੈ?`,
    correctAnswer: target.groupPa,
    distractors: GROUP_NAMES.filter((x) => x !== target.groupPa),
    explanation: `${target.groupPa} ਦੇ ਅੱਖਰ ਹਨ — ${CP001_GROUPS.find(g => g.namePa === target.groupPa)!.letters.join(", ")}। ਇਹਨਾਂ ਵਿੱਚ ‘${target.letter}’ ਵੀ ਹੈ।`,
    authorityIds: [target.id],
  });
}

export function generateCP001F03(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP001 F03 supports Medium only");
  const target = CP001_ARTICULATION[ordinal(seed, CP001_ARTICULATION.length)]!;
  return assemble({
    seed, difficulty, familyId: "F03", subtype: "ARTICULATION_PLACE",
    stem: `ਉਚਾਰਨ ਦੇ ਸਥਾਨ ਅਨੁਸਾਰ ‘${target.letter}’ ਕਿਹੜੀ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਆਉਂਦਾ ਹੈ?`,
    correctAnswer: target.placePa,
    distractors: PLACE_NAMES.filter((x) => x !== target.placePa),
    explanation: `‘${target.letter}’ ${target.vargPa} ਵਿੱਚ ਆਉਂਦਾ ਹੈ। ਇਸ ਵਰਗ ਦੇ ਅੱਖਰਾਂ ਨੂੰ ਉਚਾਰਨ ਦੇ ਸਥਾਨ ਅਨੁਸਾਰ ${target.placePa} ਕਿਹਾ ਜਾਂਦਾ ਹੈ।`,
    authorityIds: [target.id],
  });
}

export function generateCP001F04(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Easy") throw new Error("CP001 F04 supports Easy only");
  const target = CP001_LAGAAN[ordinal(seed, CP001_LAGAAN.length)]!;
  const answer = `${target.carrier} + ${target.namePa}`;
  const distractors = CP001_LAGAAN.filter((x) => x.id !== target.id).map((x) => `${x.carrier} + ${x.namePa}`);
  return assemble({
    seed, difficulty, familyId: "F04", subtype: "VOWEL_CARRIER_COMPOSITION",
    stem: `ਸਵਰ ‘${target.independentVowel}’ ਬਣਾਉਣ ਲਈ ਕਿਹੜੇ ਸਵਰ-ਵਾਹਕ ਨਾਲ ਕਿਹੜੀ ਲਗ ਵਰਤੀ ਜਾਂਦੀ ਹੈ?`,
    correctAnswer: answer,
    distractors,
    explanation: target.symbol === "∅" ? "‘ਅ’ ਨਾਲ ਕੋਈ ਵੱਖਰਾ ਚਿੰਨ੍ਹ ਨਹੀਂ ਲੱਗਦਾ। ਇਸ ਲਈ ਸਹੀ ਜੋੜ ਅ + ਮੁਕਤਾ ਹੈ।" : `‘${target.carrier}’ ਨਾਲ ${target.namePa} ਲਾਉਣ ਨਾਲ ‘${target.independentVowel}’ ਬਣਦਾ ਹੈ।`,
    authorityIds: [target.id],
  });
}

export function generateCP001F05(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP001 F05 supports Medium only");
  const target = CP001_LAGAAN[ordinal(seed, CP001_LAGAAN.length)]!;
  const mode = ordinal(Math.floor((seed - 1) / CP001_LAGAAN.length) + 1, 3);
  const form = (symbol: string) => symbol === "∅" ? "ਕ" : "ਕ" + symbol;
  let correct = form(target.symbol);
  let distractors = CP001_LAGAAN.filter(x => x.id !== target.id).map(x => form(x.symbol));
  let stem = `ਹੇਠਾਂ ਦਿੱਤੇ ਰੂਪਾਂ ਵਿੱਚੋਂ ਕਿਸ ਵਿੱਚ ‘ਕ’ ਦੀ ਲਗ ${target.namePa} ਹੈ?`;
  let explanation = target.symbol === "∅" ? "ਮੁਕਤਾ ਦਾ ਕੋਈ ਵੱਖਰਾ ਚਿੰਨ੍ਹ ਨਹੀਂ ਹੁੰਦਾ। ਇਸ ਲਈ ‘ਕ’ ਹੀ ਸਹੀ ਰੂਪ ਹੈ।"
    : `‘ਕ’ ਨਾਲ ${target.namePa} ਲਾਉਣ ਨਾਲ ‘${correct}’ ਬਣਦਾ ਹੈ।`;
  if (mode === 1) {
    correct = `${target.positionPa} — ${target.lengthPa}`;
    distractors = CP001_LAGAAN.filter((x) => x.id !== target.id).map((x) => `${x.positionPa} — ${x.lengthPa}`);
    stem = `‘${target.namePa}’ ਦੇ ਚਿੰਨ੍ਹ ਦੀ ਥਾਂ ਅਤੇ ਧੁਨੀ ਦੀ ਲੰਬਾਈ ਬਾਰੇ ਕਿਹੜਾ ਜੋੜ ਸਹੀ ਹੈ?`;
    explanation = target.symbol === "∅" ? "ਮੁਕਤਾ ਦਾ ਕੋਈ ਵੱਖਰਾ ਚਿੰਨ੍ਹ ਨਹੀਂ ਹੁੰਦਾ। ਇਸ ਦੀ ਧੁਨੀ ਲਘੂ ਹੁੰਦੀ ਹੈ।"
      : `‘${form(target.symbol)}’ ਵਿੱਚ ${target.namePa} ਦਾ ਚਿੰਨ੍ਹ ‘ਕ’ ਦੇ ${target.positionPa} ਹੈ। ਇਸ ਦੀ ਧੁਨੀ ${target.lengthPa} ਹੈ।`;
  } else if (mode === 2) {
    correct = target.independentVowel;
    distractors = CP001_LAGAAN.filter((x) => x.id !== target.id).map((x) => x.independentVowel);
    stem = `‘${target.namePa}’ ਨਾਲ ਬਣਦਾ ਸੁਤੰਤਰ ਸਵਰ ਕਿਹੜਾ ਹੈ?`;
    explanation = `${target.carrier} + ${target.namePa} = ${target.independentVowel}। ਇਸ ਲਈ ਸੁਤੰਤਰ ਸਵਰ ‘${target.independentVowel}’ ਹੈ।`;
  }
  return assemble({ seed, difficulty, familyId: "F05", subtype: "LAGA_PROPERTY", stem, correctAnswer: correct, distractors, explanation, authorityIds: [target.id] });
}

export function generateCP001F06(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP001 F06 supports Medium only");
  const target = CP001_LAGA_WORDS[ordinal(seed, CP001_LAGA_WORDS.length)]!;
  const stem = `‘${target.word}’ ਸ਼ਬਦ ਵਿੱਚ ‘${focus(target)}’ ਨਾਲ ਕਿਹੜੀ ਲਗ ਵਰਤੀ ਗਈ ਹੈ?`;
  return assemble({
    seed, difficulty, familyId: "F06", subtype: "WORD_LAGA_IDENTIFICATION",
    stem,
    correctAnswer: target.targetNamePa,
    distractors: LAGA_NAMES.filter((x) => x !== target.targetNamePa),
    explanation: evidence(target),
    authorityIds: [target.id],
  });
}

export function generateCP001F07(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP001 F07 supports Medium only");
  const expanded = CP001_LAGAKHARS.flatMap((mark) => mark.allowedLagaPa.map((laga) => ({ mark, laga })));
  const target = expanded[ordinal(seed, expanded.length)]!;
  const word = MARK_EXAMPLES[target.mark.namePa]![target.laga]!;
  const prefix = word.slice(0,word.indexOf(target.mark.symbol));
  return assemble({
    seed, difficulty, familyId: "F07", subtype: "LAGAKHAR_DISTRIBUTION",
    stem: `‘${word}’ ਸ਼ਬਦ ਵਿੱਚ ਕਿਸ ਲਗ ਨਾਲ ${target.mark.namePa} ਹੈ?`,
    correctAnswer: `${target.mark.namePa} — ${target.laga}`,
    distractors: LAGA_NAMES.filter(x => !target.mark.allowedLagaPa.includes(x)).map(x => `${target.mark.namePa} — ${x}`),
    explanation: target.laga === "ਮੁਕਤਾ"
      ? `‘${word}’ ਵਿੱਚ ‘${prefix}’ ਨਾਲ ਕੋਈ ਮਾਤਰਾ ਨਹੀਂ ਲਿਖੀ ਗਈ। ਇਸ ਲਈ ਇੱਥੇ ${target.mark.namePa} ਮੁਕਤਾ ਨਾਲ ਹੈ।`
      : `‘${word}’ ਵਿੱਚ ‘${prefix}’ ਦੀ ਲਗ ${target.laga} ਹੈ। ਇਸੇ ਲਗ ਨਾਲ ਇੱਥੇ ${target.mark.namePa} ਹੈ।`,
    authorityIds: [target.mark.id],
  });
}

export function generateCP001F08(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP001 F08 supports Medium only");
  const target = CP001_LAGAKHAR_WORDS[ordinal(seed, CP001_LAGAKHAR_WORDS.length)]!;
  return assemble({
    seed, difficulty, familyId: "F08", subtype: "WORD_LAGAKHAR_IDENTIFICATION",
    stem: `‘${target.word}’ ਸ਼ਬਦ ਵਿੱਚ ਕਿਹੜਾ ਲਗਾਖਰ ਵਰਤਿਆ ਗਿਆ ਹੈ?`,
    correctAnswer: target.targetNamePa,
    distractors: ["ਬਿੰਦੀ", "ਟਿੱਪੀ", "ਅੱਧਕ", "ਕੋਈ ਲਗਾਖਰ ਨਹੀਂ"].filter((x) => x !== target.targetNamePa),
    explanation: evidence(target),
    authorityIds: [target.id],
  });
}

export function generateCP001F09(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP001 F09 supports Medium only");
  const target = CP001_DUTT_WORDS[ordinal(seed, CP001_DUTT_WORDS.length)]!;
  return assemble({
    seed, difficulty, familyId: "F09", subtype: "DUTT_AKKHAR_USAGE",
    stem: `ਸ਼ਬਦ ‘${target.word}’ ਵਿੱਚ ਕਿਹੜਾ ਦੁੱਤ ਅੱਖਰ ਵਰਤਿਆ ਗਿਆ ਹੈ?`,
    correctAnswer: target.targetNamePa,
    distractors: ["ਪੈਰੀਂ ਹਾਹਾ", "ਪੈਰੀਂ ਰਾਰਾ", "ਪੈਰੀਂ ਵਾਵਾ", "ਕੋਈ ਦੁੱਤ ਅੱਖਰ ਨਹੀਂ"].filter((x) => x !== target.targetNamePa),
    explanation: evidence(target),
    authorityIds: [target.id],
  });
}

export function generateCP001F10(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP001 F10 supports Hard only");
  const space = CP001_LAGA_WORDS.length * CP001_LAGAKHAR_WORDS.length;
  const rank = ordinal(seed, space);
  const a = CP001_LAGA_WORDS[Math.floor(rank / CP001_LAGAKHAR_WORDS.length)]!;
  const b = CP001_LAGAKHAR_WORDS[rank % CP001_LAGAKHAR_WORDS.length]!;
  const correct = `${a.word} — ${a.targetNamePa}; ${b.word} — ${b.targetNamePa}`;
  return assemble({
    seed, difficulty, familyId: "F10", subtype: "TWO_WORD_ORTHOGRAPHY_ANALYSIS",
    stem: `${promptWord(a)} ਅਤੇ ${promptWord(b)} ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?`,
    correctAnswer: correct,
    distractors: [
      `${a.word} — ${alternativeLabel(a, 0)}; ${b.word} — ${b.targetNamePa}`,
      `${a.word} — ${a.targetNamePa}; ${b.word} — ${alternativeLabel(b, 1)}`,
      `${a.word} — ${alternativeLabel(a, 0)}; ${b.word} — ${alternativeLabel(b, 1)}`,
    ],
    explanation: [evidence(a),evidence(b)].join(" "),
    authorityIds: [a.id, b.id],
  });
}

function mappingText(items: readonly CP001WordAuthority[], shifts: readonly number[]): string {
  return items.map((item, index) => `${item.word} — ${shifts[index] === 0 ? item.targetNamePa : alternativeLabel(item, shifts[index]!)}`).join("; ");
}

export function generateCP001F11(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP001 F11 supports Hard only");
  const quartet = combinationAt(CP001_WORD_AUTHORITIES, 4, ordinal(seed, choose(CP001_WORD_AUTHORITIES.length, 4)));
  const correct = mappingText(quartet, [0, 0, 0, 0]);
  return assemble({
    seed, difficulty, familyId: "F11", subtype: "FOUR_WORD_FEATURE_MATCH",
    stem: `${quartet.map(promptWord).join(", ")} — ਇਹਨਾਂ ਦਾ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ?`,
    correctAnswer: correct,
    distractors: [
      mappingText(quartet, [1, 1, 0, 0]),
      mappingText(quartet, [0, 1, 1, 1]),
      mappingText(quartet, [1, 0, 1, 1]),
    ],
    explanation: quartet.map(evidence).join(" "),
    authorityIds: quartet.map((x) => x.id),
  });
}

export function generateCP001F12(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP001 F12 supports Hard only");
  const space = CP001_LETTERS.length * CP001_LAGAAN.length * CP001_WORD_AUTHORITIES.length;
  const rank = ordinal(seed, space);
  const wordIndex = rank % CP001_WORD_AUTHORITIES.length;
  const lagaIndex = Math.floor(rank / CP001_WORD_AUTHORITIES.length) % CP001_LAGAAN.length;
  const letterIndex = Math.floor(rank / (CP001_WORD_AUTHORITIES.length * CP001_LAGAAN.length));
  const letter = CP001_LETTERS[letterIndex]!;
  const laga = CP001_LAGAAN[lagaIndex]!;
  const word = CP001_WORD_AUTHORITIES[wordIndex]!;
  const nextGroup = GROUP_NAMES[(GROUP_NAMES.indexOf(letter.groupPa) + 1) % GROUP_NAMES.length]!;
  const nextLaga = CP001_LAGAAN[(lagaIndex + 1) % CP001_LAGAAN.length]!;
  const correct = `${letter.letter} — ${letter.groupPa}; ${laga.independentVowel} — ${laga.carrier} + ${laga.namePa}; ${word.word} — ${word.targetNamePa}`;
  return assemble({
    seed, difficulty, familyId: "F12", subtype: "CROSS_SYSTEM_RELATION",
    stem: `‘${letter.letter}’ ਦੀ ਟੋਲੀ ਜਾਂ ਵਰਗ, ‘${laga.independentVowel}’ ਦਾ ਸਵਰ-ਵਾਹਕ ਤੇ ਲਗ ਅਤੇ ${promptWord(word)} — ਤਿੰਨੇ ਮੇਲ ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਸਹੀ ਹਨ?`,
    correctAnswer: correct,
    // Each component appears twice in each form, so the most frequent
    // label cannot reveal the answer without checking the relationships.
    distractors: [
      `${letter.letter} — ${nextGroup}; ${laga.independentVowel} — ${nextLaga.carrier} + ${nextLaga.namePa}; ${word.word} — ${word.targetNamePa}`,
      `${letter.letter} — ${letter.groupPa}; ${laga.independentVowel} — ${nextLaga.carrier} + ${nextLaga.namePa}; ${word.word} — ${alternativeLabel(word, 0)}`,
      `${letter.letter} — ${nextGroup}; ${laga.independentVowel} — ${laga.carrier} + ${laga.namePa}; ${word.word} — ${alternativeLabel(word, 0)}`,
    ],
    explanation: `‘${letter.letter}’ ${letter.groupPa} ਵਿੱਚ ਆਉਂਦਾ ਹੈ। ${laga.carrier} + ${laga.namePa} = ${laga.independentVowel}। ${evidence(word)}`,
    authorityIds: [letter.id, laga.id, word.id],
  });
}

// Review-only expansion. Reuse existing letter and word IDs as evidence.
type Evidence = readonly { id: string }[];
type Prompt = {
  stem: string;
  correctAnswer: string;
  distractors: readonly string[];
  explanation: string;
  authorityIds: string[];
};
function prompt(rows: Evidence, stem: string, answers: string[], explanation: string): Prompt {
  return { stem, correctAnswer: answers[0]!, distractors: answers.slice(1), explanation, authorityIds: rows.map(x => x.id) };
}

const carriers = BASIC_35.slice(0, 3);
const extraLetters = CP001_LETTERS.slice(35);
const shortVowels = CP001_LAGAAN.filter(l => l.lengthPa === "ਲਘੂ");
const longVowels = CP001_LAGAAN.filter(l => l.lengthPa === "ਦੀਰਘ");
const countCases: Prompt[] = [
  prompt(CP001_LAGAAN, "ਮੁਕਤਾ ਸਮੇਤ ਪੰਜਾਬੀ ਦੀਆਂ ਕੁੱਲ ਕਿੰਨੀਆਂ ਲਗਾਂ ਹਨ?", ["10","9","11","12"],
    "ਮੁਕਤਾ ਦਾ ਵੱਖਰਾ ਚਿੰਨ੍ਹ ਨਹੀਂ ਹੁੰਦਾ। ਬਾਕੀ ਨੌਂ ਲਗਾਂ ਦੇ ਚਿੰਨ੍ਹ ਹਨ। ਇਸ ਤਰ੍ਹਾਂ ਕੁੱਲ 10 ਲਗਾਂ ਹਨ।"),
  prompt(CP001_LAGAKHARS, "ਪੰਜਾਬੀ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਲਗਾਖਰ ਹਨ?", ["3","2","4","5"],
    "ਬਿੰਦੀ, ਟਿੱਪੀ ਤੇ ਅੱਧਕ ਨੂੰ ਲਗਾਖਰ ਕਹਿੰਦੇ ਹਨ। ਇਹਨਾਂ ਦੀ ਗਿਣਤੀ 3 ਹੈ।"),
  prompt(extraLetters, "ਗੁਰਮੁਖੀ ਦੀ ਨਵੀਨ ਟੋਲੀ ਵਿੱਚ ਪੈਰ ਬਿੰਦੀ ਵਾਲੇ ਕਿੰਨੇ ਅੱਖਰ ਹਨ?", ["6","5","7","4"],
    "ਸ਼, ਖ਼, ਗ਼, ਜ਼, ਫ਼ ਅਤੇ ਲ਼ ਦੇ ਪੈਰਾਂ ਵਿੱਚ ਬਿੰਦੀ ਹੈ। ਇਹ ਕੁੱਲ 6 ਅੱਖਰ ਹਨ।"),
  prompt(carriers, "ਗੁਰਮੁਖੀ ਵਿੱਚ ਸਵਰ ਬਣਾਉਣ ਲਈ ਕਿੰਨੇ ਮੂਲ ਸਵਰ-ਵਾਹਕ ਵਰਤੇ ਜਾਂਦੇ ਹਨ?", ["3","5","9","10"],
    "ੳ, ਅ ਅਤੇ ੲ ਤਿੰਨ ਸਵਰ-ਵਾਹਕ ਹਨ। ਇਹਨਾਂ ਨਾਲ ਵੱਖ-ਵੱਖ ਲਗਾਂ ਵਰਤ ਕੇ ਸਵਰ ਬਣਦੇ ਹਨ।"),
  prompt(BASIC_35, "ਪੈਂਤੀ ਵਿੱਚੋਂ ਤਿੰਨ ਸਵਰ-ਵਾਹਕ ਕੱਢ ਦੇਈਏ ਤਾਂ ਕਿੰਨੇ ਵਿਅੰਜਨ ਬਚਦੇ ਹਨ?", ["32","30","35","38"],
    "ਪੈਂਤੀ ਦੇ 35 ਅੱਖਰਾਂ ਵਿੱਚ ੳ, ਅ ਤੇ ੲ ਸਵਰ-ਵਾਹਕ ਹਨ। ਬਾਕੀ 35 − 3 = 32 ਵਿਅੰਜਨ ਹਨ।"),
  prompt(CP001_LETTERS, "ਪੈਂਤੀ ਅਤੇ ਨਵੀਨ ਟੋਲੀ ਦੇ ਅੱਖਰ ਮਿਲਾ ਕੇ ਕੁੱਲ ਕਿੰਨੇ ਅੱਖਰ ਬਣਦੇ ਹਨ?", ["41","35","40","38"],
    "ਪੈਂਤੀ ਦੇ 35 ਅੱਖਰਾਂ ਵਿੱਚ ਨਵੀਨ ਟੋਲੀ ਦੇ 6 ਅੱਖਰ ਜੋੜਨ ਨਾਲ 35 + 6 = 41 ਅੱਖਰ ਬਣਦੇ ਹਨ।"),
  prompt(CP001_DUTT, "ਪੰਜਾਬੀ ਵਿੱਚ ਆਮ ਤੌਰ ’ਤੇ ਕਿੰਨੇ ਅੱਖਰ ਦੂਜੇ ਅੱਖਰਾਂ ਦੇ ਪੈਰੀਂ ਲਿਖੇ ਜਾਂਦੇ ਹਨ?", ["3","2","4","6"],
    "ਹ, ਰ ਅਤੇ ਵ ਦੂਜੇ ਅੱਖਰਾਂ ਦੇ ਪੈਰੀਂ ਲਿਖੇ ਜਾਂਦੇ ਹਨ। ਇਸ ਲਈ ਗਿਣਤੀ 3 ਹੈ।"),
  prompt(CP001_LAGAAN, "ਪੰਜਾਬੀ ਦੀਆਂ ਕਿੰਨੀਆਂ ਲਗਾਂ ਦੇ ਆਪਣੇ ਵੱਖਰੇ ਲਿਖਤੀ ਚਿੰਨ੍ਹ ਹਨ?", ["9","10","8","7"],
    "ਕੁੱਲ 10 ਲਗਾਂ ਵਿੱਚੋਂ ਮੁਕਤਾ ਦਾ ਵੱਖਰਾ ਚਿੰਨ੍ਹ ਨਹੀਂ ਹੈ। ਇਸ ਲਈ 10 − 1 = 9 ਲਗਾਂ ਦੇ ਚਿੰਨ੍ਹ ਹਨ।"),
  prompt(shortVowels, "ਪੰਜਾਬੀ ਦੀਆਂ ਕਿੰਨੀਆਂ ਲਗਾਂ ਦੀ ਧੁਨੀ ਲਘੂ ਹੁੰਦੀ ਹੈ?", ["3","2","4","7"],
    "ਮੁਕਤਾ, ਸਿਹਾਰੀ ਤੇ ਔਂਕੜ ਦੀ ਧੁਨੀ ਛੋਟੀ ਹੁੰਦੀ ਹੈ। ਇਸ ਲਈ ਲਘੂ ਲਗਾਂ ਦੀ ਗਿਣਤੀ 3 ਹੈ।"),
  prompt(longVowels, "ਪੰਜਾਬੀ ਦੀਆਂ ਕਿੰਨੀਆਂ ਲਗਾਂ ਦੀ ਧੁਨੀ ਦੀਰਘ ਹੁੰਦੀ ਹੈ?", ["7","3","6","9"],
    "ਕੰਨਾ, ਬਿਹਾਰੀ, ਦੁਲੈਂਕੜ, ਲਾਂ, ਦੁਲਾਵਾਂ, ਹੋੜਾ ਤੇ ਕਨੌੜਾ ਦੀਰਘ ਹਨ। ਇਹਨਾਂ ਦੀ ਗਿਣਤੀ 7 ਹੈ।"),
  prompt(CP001_ARTICULATION, "ਕ-ਵਰਗ ਤੋਂ ਪ-ਵਰਗ ਤੱਕ ਦੇ ਪੰਜ ਵਰਗਾਂ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਅੱਖਰ ਹਨ?", ["25","20","30","32"],
    "ਕ, ਚ, ਟ, ਤ ਅਤੇ ਪ ਨਾਲ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੇ ਹਰ ਵਰਗ ਵਿੱਚ ਪੰਜ ਅੱਖਰ ਹਨ। ਕੁੱਲ 5 × 5 = 25 ਅੱਖਰ ਹਨ।"),
  prompt(CP001_ARTICULATION.filter(x => x.isNasal), "ਕ-ਵਰਗ ਤੋਂ ਪ-ਵਰਗ ਤੱਕ ਹਰ ਵਰਗ ਦਾ ਆਖ਼ਰੀ ਅੱਖਰ ਲਵਾਂਗੇ ਤਾਂ ਕਿੰਨੇ ਨਾਸਕੀ ਵਿਅੰਜਨ ਮਿਲਣਗੇ?", ["5","3","4","6"],
    "ਪੰਜਾਂ ਵਰਗਾਂ ਦੇ ਆਖ਼ਰੀ ਅੱਖਰ ਙ, ਞ, ਣ, ਨ ਅਤੇ ਮ ਹਨ। ਇਹ ਪੰਜੇ ਨਾਸਕੀ ਵਿਅੰਜਨ ਹਨ।"),
];

const functionCases: Prompt[] = [
  prompt(CP001_LAGAKHARS, "ਅਗਲੇ ਵਿਅੰਜਨ ਦੀ ਆਵਾਜ਼ ਦੁੱਗਣੀ ਕਰਨ ਲਈ ਕਿਹੜਾ ਲਗਾਖਰ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?", ["ਅੱਧਕ","ਟਿੱਪੀ","ਬਿੰਦੀ","ਕੋਈ ਵੀ ਨਹੀਂ"],
    "‘ਸੱਚ’ ਵਿੱਚ ਅੱਧਕ ਕਾਰਨ ‘ਚ’ ਦੀ ਆਵਾਜ਼ ਦੁੱਗਣੀ ਹੁੰਦੀ ਹੈ।"),
  prompt(CP001_LAGAKHARS, "‘ਪਿੰਡ’ ਵਿੱਚ ਟਿੱਪੀ ਦਾ ਕੀ ਕੰਮ ਹੈ?", ["ਨਾਸਕੀ ਧੁਨੀ ਦਰਸਾਉਣਾ","ਅਗਲੀ ਧੁਨੀ ਦੁੱਗਣੀ ਕਰਨਾ","ਸਵਰ ਲੰਮਾ ਕਰਨਾ","ਸਵਰ ਛੋਟਾ ਕਰਨਾ"],
    "‘ਪਿੰਡ’ ਬੋਲਦਿਆਂ ‘ਡ’ ਤੋਂ ਪਹਿਲਾਂ ਨੱਕ ਰਾਹੀਂ ਵੀ ਆਵਾਜ਼ ਨਿਕਲਦੀ ਹੈ। ਇਸ ਨਾਸਕੀ ਧੁਨੀ ਲਈ ਟਿੱਪੀ ਲੱਗੀ ਹੈ।"),
  prompt(CP001_LAGAKHARS, "ਕਿਹੜੇ ਦੋ ਲਗਾਖਰ ਨਾਸਕੀ ਧੁਨੀ ਦਰਸਾਉਂਦੇ ਹਨ?", ["ਬਿੰਦੀ ਤੇ ਟਿੱਪੀ","ਬਿੰਦੀ ਤੇ ਅੱਧਕ","ਟਿੱਪੀ ਤੇ ਅੱਧਕ","ਤਿੰਨੇ ਲਗਾਖਰ"],
    "‘ਮਾਂ’ ਵਿੱਚ ਬਿੰਦੀ ਤੇ ‘ਕੰਧ’ ਵਿੱਚ ਟਿੱਪੀ ਨਾਸਕੀ ਧੁਨੀ ਦਰਸਾਉਂਦੀਆਂ ਹਨ। ਅੱਧਕ ਅਗਲੀ ਧੁਨੀ ਦੁੱਗਣੀ ਕਰਦਾ ਹੈ।"),
  prompt(CP001_LAGAKHARS, "‘ਮਾਂ’ ਅਤੇ ‘ਸ਼ੇਰ’ ਵਿਚਲੇ ਬਿੰਦੂਆਂ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?", ["ਪਹਿਲਾ ਨਾਸਕੀ ਧੁਨੀ ਦੱਸਦਾ ਹੈ ਤੇ ਦੂਜਾ ਅੱਖਰ ਦੀ ਧੁਨੀ ਬਦਲਦਾ ਹੈ","ਦੋਵੇਂ ਨਾਸਕੀ ਧੁਨੀ ਦੱਸਦੇ ਹਨ","ਦੋਵੇਂ ਅਗਲੀ ਧੁਨੀ ਦੁੱਗਣੀ ਕਰਦੇ ਹਨ","ਪਹਿਲਾ ਅੱਖਰ ਦੀ ਧੁਨੀ ਬਦਲਦਾ ਹੈ ਤੇ ਦੂਜਾ ਨਾਸਕੀ ਧੁਨੀ ਦੱਸਦਾ ਹੈ"],
    "‘ਮਾਂ’ ਵਿੱਚ ਉੱਪਰਲੀ ਬਿੰਦੀ ਨਾਸਕੀ ਧੁਨੀ ਲਈ ਹੈ। ‘ਸ਼ੇਰ’ ਵਿੱਚ ਸ ਦੇ ਪੈਰਾਂ ਵਿੱਚ ਬਿੰਦੀ ਲਾ ਕੇ ਸ਼ ਬਣਿਆ ਹੈ।"),
  prompt(carriers, "ਕਿਹੜੀ ਟੋਲੀ ਵਿੱਚ ਸਿਰਫ਼ ਸਵਰ-ਵਾਹਕ ਹਨ?", ["ੳ, ਅ, ੲ","ਅ, ਸ, ਹ","ੳ, ੲ, ਹ","ੳ, ਅ, ਸ"],
    "ਪੈਂਤੀ ਦੇ ਪਹਿਲੇ ਤਿੰਨ ਅੱਖਰ ੳ, ਅ ਤੇ ੲ ਸਵਰ-ਵਾਹਕ ਹਨ। ਸ ਤੇ ਹ ਵਿਅੰਜਨ ਹਨ।"),
  prompt(extraLetters, "ਕਿਹੜੇ ਜੋੜੇ ਦੇ ਦੋਵਾਂ ਅੱਖਰਾਂ ਦੇ ਪੈਰਾਂ ਵਿੱਚ ਬਿੰਦੀ ਹੈ?", ["ਖ਼, ਗ਼","ਸ਼, ਸ","ਜ, ਜ਼","ਫ਼, ਫ"],
    "ਖ ਅਤੇ ਗ ਦੇ ਪੈਰਾਂ ਵਿੱਚ ਬਿੰਦੀ ਲਾਉਣ ਨਾਲ ਖ਼ ਤੇ ਗ਼ ਬਣਦੇ ਹਨ।"),
  prompt(CP001_LAGAAN, "ਕਿਹੜੇ ਸਮੂਹ ਵਿੱਚ ਸਾਰੇ ਸਵਰ ਲਘੂ ਹਨ?", ["ਅ, ਇ, ਉ","ਆ, ਇ, ਉ","ਅ, ਈ, ਉ","ਅ, ਇ, ਊ"],
    "ਅ, ਇ ਅਤੇ ਉ ਦੀਆਂ ਧੁਨੀਆਂ ਛੋਟੀਆਂ ਹਨ। ਆ, ਈ ਅਤੇ ਊ ਉਹਨਾਂ ਦੇ ਦੀਰਘ ਰੂਪ ਹਨ।"),
  prompt(CP001_LAGAAN, "ਕਿਹੜੇ ਜੋੜੇ ਵਿੱਚ ਪਹਿਲਾ ਸਵਰ ਲਘੂ ਤੇ ਦੂਜਾ ਉਸੇ ਦਾ ਦੀਰਘ ਰੂਪ ਹੈ?", ["ਇ, ਈ","ਊ, ਉ","ਆ, ਅ","ਏ, ਐ"],
    "ਇ ਵਿੱਚ ਸਿਹਾਰੀ ਦੀ ਛੋਟੀ ਧੁਨੀ ਹੈ ਤੇ ਈ ਵਿੱਚ ਬਿਹਾਰੀ ਦੀ ਲੰਮੀ ਧੁਨੀ ਹੈ।"),
  prompt(CP001_LAGAAN, "ਕਿਹੜੇ ਸਾਰੇ ਸਵਰ ‘ੲ’ ਤੋਂ ਬਣਦੇ ਹਨ?", ["ਇ, ਈ, ਏ","ਇ, ਈ, ਐ","ਇ, ਉ, ਏ","ਈ, ਏ, ਓ"],
    "ੲ ਨਾਲ ਸਿਹਾਰੀ ਲਾ ਕੇ ਇ, ਬਿਹਾਰੀ ਲਾ ਕੇ ਈ ਅਤੇ ਲਾਂ ਲਾ ਕੇ ਏ ਬਣਦਾ ਹੈ।"),
  prompt(CP001_LAGAAN, "ਕਿਹੜੇ ਸਮੂਹ ਵਿੱਚ ਸਿਰਫ਼ ‘ੳ’ ਤੋਂ ਬਣੇ ਸਵਰ ਹਨ?", ["ਉ, ਊ, ਓ","ਉ, ਊ, ਔ","ਉ, ਓ, ਐ","ਊ, ਓ, ਏ"],
    "ੳ ਨਾਲ ਔਂਕੜ ਲਾ ਕੇ ਉ, ਦੁਲੈਂਕੜ ਲਾ ਕੇ ਊ ਅਤੇ ਹੋੜਾ ਲਾ ਕੇ ਓ ਬਣਦਾ ਹੈ।"),
  prompt(CP001_LAGAKHARS, "‘ਮੁੰਡਾ’ ਅਤੇ ‘ਨੂੰ’ ਵਿੱਚ ਕਿਹੜਾ ਲਗਾਖਰ ਸਾਂਝਾ ਹੈ?", ["ਟਿੱਪੀ","ਬਿੰਦੀ","ਅੱਧਕ","ਕੋਈ ਵੀ ਨਹੀਂ"],
    "‘ਮੁੰ’ ਵਿੱਚ ਔਂਕੜ ਅਤੇ ‘ਨੂੰ’ ਵਿੱਚ ਦੁਲੈਂਕੜ ਹੈ। ਦੋਵਾਂ ਨਾਲ ਟਿੱਪੀ ਲੱਗੀ ਹੈ।"),
  prompt(CP001_LAGAKHARS, "‘ਹੱਥ’ ਅਤੇ ‘ਕਿੱਸਾ’ ਵਿੱਚ ਅੱਧਕ ਕ੍ਰਮਵਾਰ ਕਿਹੜੀਆਂ ਧੁਨੀਆਂ ਦੁੱਗਣੀਆਂ ਕਰਦਾ ਹੈ?", ["ਥ, ਸ","ਹ, ਕ","ਥ, ਕ","ਹ, ਸ"],
    "ਅੱਧਕ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ‘ਹੱਥ’ ਵਿੱਚ ਥ ਅਤੇ ‘ਕਿੱਸਾ’ ਵਿੱਚ ਸ ਆਉਂਦਾ ਹੈ। ਇਹਨਾਂ ਦੀਆਂ ਧੁਨੀਆਂ ਦੁੱਗਣੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।"),
  prompt(CP001_LAGAKHARS, "‘ਉਂਗਲ’ ਅਤੇ ‘ਮੁੰਡਾ’ ਦੇ ਪਹਿਲੇ ਅੱਖਰ ਨਾਲ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਲਗਾਖਰ ਵਰਤੇ ਗਏ ਹਨ?", ["ਬਿੰਦੀ, ਟਿੱਪੀ","ਟਿੱਪੀ, ਬਿੰਦੀ","ਬਿੰਦੀ, ਬਿੰਦੀ","ਟਿੱਪੀ, ਟਿੱਪੀ"],
    "‘ਉਂਗਲ’ ਵਿੱਚ ਸੁਤੰਤਰ ਸਵਰ ਉ ਨਾਲ ਬਿੰਦੀ ਹੈ। ‘ਮੁੰਡਾ’ ਵਿੱਚ ਮ ਨੂੰ ਔਂਕੜ ਲੱਗਾ ਹੈ ਤੇ ਉਸ ਨਾਲ ਟਿੱਪੀ ਹੈ।"),
  prompt(CP001_LAGAKHARS, "‘ਨੂੰ’ ਅਤੇ ‘ਊਂਘ’ ਵਿੱਚ ਨਾਸਕੀ ਧੁਨੀ ਦਰਸਾਉਣ ਲਈ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਚਿੰਨ੍ਹ ਵਰਤੇ ਗਏ ਹਨ?", ["ਟਿੱਪੀ, ਬਿੰਦੀ","ਬਿੰਦੀ, ਟਿੱਪੀ","ਟਿੱਪੀ, ਟਿੱਪੀ","ਬਿੰਦੀ, ਬਿੰਦੀ"],
    "‘ਨੂੰ’ ਵਿੱਚ ਨ ਨਾਲ ਦੁਲੈਂਕੜ ਤੇ ਟਿੱਪੀ ਹਨ। ‘ਊਂਘ’ ਵਿੱਚ ਸੁਤੰਤਰ ਸਵਰ ਊ ਨਾਲ ਬਿੰਦੀ ਹੈ।"),
];

// Test the complete spelling, not the single label assigned by the word bank.
const features = [
  ...CP001_LAGAAN.slice(1), ...CP001_LAGAKHARS, ...CP001_DUTT,
];
function wordChoice(seed: number): Prompt {
  const rank = ordinal(seed, features.length * 2);
  const feature = features[Math.floor(rank / 2)]!;
  const negative = rank % 2 === 1;
  const qualifies = (w: CP001WordAuthority) => w.word.includes(feature.symbol) !== negative;
  const rng = createRng(`word-choice:${seed}`);
  const yes = rng.pickOne(CP001_WORD_AUTHORITIES.filter(qualifies));
  const no = rng.pickDistinct(CP001_WORD_AUTHORITIES.filter(w => !qualifies(w)), 3);
  const words = [yes,...no];
  const label = feature.namePa;
  const stem = negative ? `ਕਿਹੜੇ ਸ਼ਬਦ ਵਿੱਚ ${label} ਨਹੀਂ ਹੈ?` : `ਕਿਹੜੇ ਸ਼ਬਦ ਵਿੱਚ ${label} ਹੈ?`;
  const marked = negative ? no : [yes];
  const proof = marked.map(w => {
    const i = w.word.indexOf(feature.symbol);
    const start = /[ਾਿੀੁੂੇੈੋੌ]/u.test(w.word[i-1]!) ? i-2 : i-1;
    return `‘${w.word}’ ਵਿੱਚ ‘${w.word.slice(start,i+feature.symbol.length)}’`;
  }).join(", ");
  const reason = negative ? `${proof} ਵੇਖੋ। ਇਹਨਾਂ ਤਿੰਨਾਂ ਵਿੱਚ ${label} ਹੈ। ‘${yes.word}’ ਵਿੱਚ ${label} ਨਹੀਂ ਹੈ।`
    : `${proof} ਵੇਖੋ। ਇੱਥੇ ${label} ਹੈ।`;
  return prompt([feature,...words],stem,words.map(w=>w.word),reason);
}

const orderedWords = ["ਅਮਨ","ਸੇਬ","ਹੱਥ","ਕਲਮ","ਖੇਤ","ਗਾਂ","ਘਰ","ਚੋਰ","ਛਾਂ","ਜੀਵਨ","ਝੰਡਾ","ਦਾਲ","ਪਾਣੀ","ਬਾਗ਼","ਮੋਰ","ਰੇਲ"]
  .map(word => CP001_WORD_AUTHORITIES.find(x => x.word === word)!);
const intervalPairs = BASIC_35.flatMap((a,i) => BASIC_35.slice(i+2).map(b => [a,b] as const));
const countWords = [...CP001_LAGA_WORDS,...CP001_LAGAKHAR_WORDS];
function orderPrompt(seed: number, words: boolean): Prompt {
  const pool = words ? orderedWords.map(w=>({id:w.id,text:w.word})) : BASIC_35.map(x=>({id:x.id,text:x.letter}));
  const rank = ordinal(seed,choose(pool.length,4));
  const rows = combinationAt(pool,4,rank);
  const text = (positions: number[]) => positions.map(i=>rows[i]!.text).join(", ");
  const answer = text([0,1,2,3]);
  const random = createRng(`order:${seed}`);
  const candidates = [[1,0,2,3],[0,2,1,3],[0,1,3,2],[2,0,1,3],[1,2,0,3],[0,2,3,1],[3,1,2,0],[2,1,0,3],[0,3,2,1],[3,2,1,0]];
  const [given,...wrong] = random.pickDistinct(candidates,4).map(text);
  const stem = words ? `ਸ਼ਬਦਾਂ ‘${given}’ ਦਾ ਪਹਿਲੇ ਅੱਖਰ ਅਨੁਸਾਰ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?` : `ਅੱਖਰਾਂ ‘${given}’ ਦਾ ਪੈਂਤੀ ਅਨੁਸਾਰ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?`;
  const letters = rows.map(r=>r.text[0]!);
  const positions = letters.map(l=>BASIC_35.find(x=>x.letter===l)!.order);
  return prompt(rows,stem,
    [answer,...wrong],
    `ਪੈਂਤੀ ਵਿੱਚ ${letters.join(", ")} ਦੇ ਸਥਾਨ ਕ੍ਰਮਵਾਰ ${positions.join(", ")} ਹਨ। ਇਸ ਲਈ ਸਹੀ ਕ੍ਰਮ ਹੈ — ${answer}।`);
}
function nearby(n: number, seed: number) {
  const choices = [n-1,n+1,n-2,n+2,n-3,n+3].filter(v => v >= 1 && v <= BASIC_35.length);
  return [n,...createRng(`interval:${seed}`).pickDistinct(choices,3)].map(String);
}
function interval(seed:number): Prompt {
  const [a,b] = intervalPairs[ordinal(seed,intervalPairs.length)]!;
  const n = b.order - a.order + 1;
  return prompt([a,b],`ਪੈਂਤੀ ਵਿੱਚ ‘${a.letter}’ ਤੋਂ ‘${b.letter}’ ਤੱਕ ਦੋਵੇਂ ਅੱਖਰ ਗਿਣ ਕੇ ਕੁੱਲ ਕਿੰਨੇ ਅੱਖਰ ਹਨ?`,
    nearby(n,seed),`‘${a.letter}’ ਦਾ ਸਥਾਨ ${a.order} ਅਤੇ ‘${b.letter}’ ਦਾ ਸਥਾਨ ${b.order} ਹੈ। ਪਹਿਲਾ ਅੱਖਰ ਵੀ ਗਿਣਨਾ ਹੈ, ਇਸ ਲਈ ${b.order} − ${a.order} + 1 = ${n}।`);
}
function countSigns(seed:number): Prompt {
  const rows = combinationAt(countWords,2,ordinal(seed,choose(countWords.length,2)));
  const counts = rows.map(w => Array.from(w.word).filter(ch => /[ਾਿੀੁੂੇੈੋੌ]/u.test(ch)).length);
  const n = counts[0]! + counts[1]!;
  const answers = [n,...createRng(`signs:${seed}`).pickDistinct([0,1,2,3,4,5].filter(v=>v!==n),3)].map(String);
  const details = rows.map(w => {
    const signs = Array.from(w.word).flatMap(ch => CP001_LAGAAN.filter(l => l.symbol === ch).map(l => l.namePa));
    return signs.length ? `‘${w.word}’ ਵਿੱਚ ਲਿਖੀਆਂ ਮਾਤਰਾਵਾਂ ਦੀ ਗਿਣਤੀ ${signs.length} ਹੈ (${signs.join(", ")})।` : `‘${w.word}’ ਵਿੱਚ ਕੋਈ ਮਾਤਰਾ ਨਹੀਂ ਲਿਖੀ ਗਈ।`;
  }).join(" ");
  return prompt(rows,`ਮੁਕਤਾ ਅਤੇ ਲਗਾਖਰ ਛੱਡ ਕੇ ‘${rows[0]!.word}’ ਅਤੇ ‘${rows[1]!.word}’ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ ਲਿਖੇ ਹਨ?`,
    answers,`${details} ਕੁੱਲ ${counts[0]} + ${counts[1]} = ${n}।`);
}
const additions = [
  ["F13","ORTHOGRAPHY_COUNTS","ਲਿਪੀ ਅਤੇ ਲਗਾਂ ਦੀ ਗਿਣਤੀ","Easy",countCases.length,(seed:number)=>countCases[ordinal(seed,countCases.length)]!],
  ["F14","SIGN_FUNCTION","ਲਗਾਂ ਤੇ ਲਗਾਖਰਾਂ ਦੇ ਕੰਮ","Medium",functionCases.length,(seed:number)=>functionCases[ordinal(seed,functionCases.length)]!],
  ["F15","WORD_WITH_OR_WITHOUT_SIGN","ਚਿੰਨ੍ਹ ਵਾਲਾ ਜਾਂ ਬਿਨਾਂ ਚਿੰਨ੍ਹ ਵਾਲਾ ਸ਼ਬਦ","Medium",features.length*2,wordChoice],
  ["F16","LETTER_ORDER","ਪੈਂਤੀ ਅਨੁਸਾਰ ਤਰਤੀਬ","Medium",choose(BASIC_35.length,4),(seed:number)=>orderPrompt(seed,false)],
  ["F17","INCLUSIVE_LETTER_COUNT","ਪੈਂਤੀ ਦੇ ਅੱਖਰਾਂ ਦੀ ਗਿਣਤੀ","Medium",intervalPairs.length,interval],
  ["F18","VISIBLE_VOWEL_COUNT","ਲਿਖੇ ਹੋਏ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ","Medium",choose(countWords.length,2),countSigns],
  ["F19","WORD_INITIAL_ORDER","ਪਹਿਲੇ ਅੱਖਰ ਅਨੁਸਾਰ ਤਰਤੀਬ","Medium",choose(orderedWords.length,4),(seed:number)=>orderPrompt(seed,true)],
] as const;

const expandedFamilies: PunjabiQuestionFamilyDefinition[] = additions.map(
  ([familyId,subtype,name,level,,build]) => ({
    familyId,subtype,name,targetDifficulties:[level],
    generate(seed: number, difficulty: PunjabiDifficulty) {
      if (difficulty !== level) throw new Error(`CP001 ${familyId} supports ${level} only`);
      return assemble({seed,difficulty,familyId,subtype,...build(seed)});
    },
  }),
);
export const CP001_ADDED_CAPACITY = additions.reduce((total,row)=>total+row[4],0);

export function getCP001BreadthReport() {
  const capacities = {
    ...Object.fromEntries(additions.map(([id,,,,capacity])=>[id,capacity])) as Record<typeof additions[number][0],number>,
    F01: 68,
    F02: CP001_LETTERS.length,
    F03: CP001_ARTICULATION.length,
    F04: CP001_LAGAAN.length,
    F05: CP001_LAGAAN.length * 3,
    F06: CP001_LAGA_WORDS.length,
    F07: CP001_LAGAKHARS.reduce((sum, x) => sum + x.allowedLagaPa.length, 0),
    F08: CP001_LAGAKHAR_WORDS.length,
    F09: CP001_DUTT_WORDS.length,
    F10: CP001_LAGA_WORDS.length * CP001_LAGAKHAR_WORDS.length,
    F11: choose(CP001_WORD_AUTHORITIES.length, 4),
    F12: CP001_LETTERS.length * CP001_LAGAAN.length * CP001_WORD_AUTHORITIES.length,
  } as const;
  return {
    systemAuthorityCount: CP001_SYSTEM_AUTHORITY_COUNT,
    wordAuthorityCount: CP001_WORD_AUTHORITIES.length,
    totalAtomicAuthorities: CP001_SYSTEM_AUTHORITY_COUNT + CP001_WORD_AUTHORITIES.length,
    basicLetterCount: 35,
    supplementaryLetterCount: 6,
    vowelCarrierCount: 3,
    lagaCount: CP001_LAGAAN.length,
    lagakharCount: CP001_LAGAKHARS.length,
    duttCount: CP001_DUTT.length,
    familyCount: CP001_FAMILIES.length,
    capacities,
    totalSemanticCapacity: Object.values(capacities).reduce((sum, value) => sum + value, 0),
  } as const;
}

export const CP001_FAMILIES: readonly PunjabiQuestionFamilyDefinition[] = [
  { familyId: "F01", subtype: "ALPHABET_SEQUENCE", name: "ਵਰਣਮਾਲਾ ਕ੍ਰਮ", targetDifficulties: ["Easy"], generate: generateCP001F01 },
  { familyId: "F02", subtype: "LETTER_GROUP_CLASSIFICATION", name: "ਅੱਖਰ-ਵਰਗ ਪਛਾਣ", targetDifficulties: ["Easy"], generate: generateCP001F02 },
  { familyId: "F03", subtype: "ARTICULATION_PLACE", name: "ਉਚਾਰਨ-ਸਥਾਨ", targetDifficulties: ["Medium"], generate: generateCP001F03 },
  { familyId: "F04", subtype: "VOWEL_CARRIER_COMPOSITION", name: "ਸਵਰ-ਵਾਹਕ ਜੋੜ", targetDifficulties: ["Easy"], generate: generateCP001F04 },
  { familyId: "F05", subtype: "LAGA_PROPERTY", name: "ਲਗ ਦੀ ਵਿਸ਼ੇਸ਼ਤਾ", targetDifficulties: ["Medium"], generate: generateCP001F05 },
  { familyId: "F06", subtype: "WORD_LAGA_IDENTIFICATION", name: "ਸ਼ਬਦ ਵਿੱਚ ਲਗ", targetDifficulties: ["Medium"], generate: generateCP001F06 },
  { familyId: "F07", subtype: "LAGAKHAR_DISTRIBUTION", name: "ਲਗਾਖਰ-ਲਗ ਸੰਬੰਧ", targetDifficulties: ["Medium"], generate: generateCP001F07 },
  { familyId: "F08", subtype: "WORD_LAGAKHAR_IDENTIFICATION", name: "ਸ਼ਬਦ ਵਿੱਚ ਲਗਾਖਰ", targetDifficulties: ["Medium"], generate: generateCP001F08 },
  { familyId: "F09", subtype: "DUTT_AKKHAR_USAGE", name: "ਦੁੱਤ ਅੱਖਰ ਵਰਤੋਂ", targetDifficulties: ["Medium"], generate: generateCP001F09 },
  { familyId: "F10", subtype: "TWO_WORD_ORTHOGRAPHY_ANALYSIS", name: "ਦੋ ਸ਼ਬਦਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ", targetDifficulties: ["Hard"], generate: generateCP001F10 },
  { familyId: "F11", subtype: "FOUR_WORD_FEATURE_MATCH", name: "ਚਾਰ ਸ਼ਬਦਾਂ ਦਾ ਮੇਲ", targetDifficulties: ["Hard"], generate: generateCP001F11 },
  { familyId: "F12", subtype: "CROSS_SYSTEM_RELATION", name: "ਮਿਸ਼ਰਤ ਲਿਪੀ ਸੰਬੰਧ", targetDifficulties: ["Hard"], generate: generateCP001F12 },
  ...expandedFamilies,
] as const;
