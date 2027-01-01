import { related } from "../../../../core/related";
import { practiceWords } from "./practice-words";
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
  const selected = related(correct, input.stem, rng.shuffle(distractors));
  // Balance each complete group of four seeds without a fixed answer cycle.
  const block = Math.floor((input.seed - 1) / 4);
  const slots = createRng(input.familyId + ":slots:" + block).shuffle([0,1,2,3]);
  const options = rng.shuffle(selected);
  options.splice(slots[ordinal(input.seed,4)]!,0,correct);
  // Different combinations can share the short content hash. Namespace it by
  // family and prompt ordinal, which stays stable across full seed cycles.
  const rank = ordinal(input.seed, promptCounts[input.familyId]!);
  const fingerprint = `CP001-${input.familyId}-${rank.toString(36)}-${semanticHash([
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
      generatorRevision: "2.3.0-editorial",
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
// Keep a base and its nukta together, including in subjoined forms.
function baseStart(word: string, end: number) {
  let i = Math.max(0, end - 1);
  if (i > 0 && word[i] === "਼") i--;
  if (i >= 2 && word[i - 1] === "੍") i -= 2;
  return i;
}

function focus(item: CP001WordAuthority) {
  const index = item.targetSymbol === "∅" ? 0 : item.word.indexOf(item.targetSymbol);
  if (index < 0) throw new Error("Missing spelling feature in " + item.id);
  return index === 0 ? item.word[0]! : item.word.slice(baseStart(item.word,index), index);
}

function letterPrompt(item: CP001WordAuthority) {
  const base = focus(item);
  // Two different vowels may be attached to the same consonant in one word.
  return item.word.indexOf(base) !== item.word.lastIndexOf(base)
    ? `ਪਹਿਲੇ ‘${base}’` : `‘${base}’`;
}

function promptWord(item: CP001WordAuthority) {
  if (item.kind === "LAGA") return `‘${item.word}’ ਵਿੱਚ ${letterPrompt(item)} ਦੀ ਲਗ`;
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
  return `‘${item.word}’ ਵਿੱਚ ${letterPrompt(item)} ਨਾਲ ${item.targetNamePa} ਲੱਗਣ ਕਰਕੇ ‘${base}${item.targetSymbol}’ ਬਣਦਾ ਹੈ।`;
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
  const shift = createRng(item.id + ":" + offset).nextInt(0,others.length-1);
  return others[shift % others.length]!;
}

export function generateCP001F01(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Easy") throw new Error("CP001 F01 supports Easy only");
  const directionAfter = ordinal(seed, 2) === 0;
  const candidates = directionAfter ? BASIC_35.slice(0, -1) : BASIC_35.slice(1);
  const target = candidates[ordinal(Math.ceil(seed / 2), candidates.length)]!;
  const targetIndex = BASIC_35.findIndex((x) => x.id === target.id);
  const correct = BASIC_35[targetIndex + (directionAfter ? 1 : -1)]!;
  const distractors = BASIC_35.filter((x) => x.id !== correct.id && x.id !== target.id)
    .sort((a,b)=>Math.abs(a.order-target.order)-Math.abs(b.order-target.order))
    .slice(0,6).map(x=>x.letter);
  return assemble({
    seed, difficulty, familyId: "F01", subtype: "ALPHABET_SEQUENCE",
    stem: directionAfter
      ? `ਗੁਰਮੁਖੀ ਦੀ ਪੈਂਤੀ ਵਿੱਚ ‘${target.letter}’ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਕਿਹੜਾ ਅੱਖਰ ਆਉਂਦਾ ਹੈ?`
      : `ਗੁਰਮੁਖੀ ਦੀ ਪੈਂਤੀ ਵਿੱਚ ‘${target.letter}’ ਤੋਂ ਤੁਰੰਤ ਪਹਿਲਾਂ ਕਿਹੜਾ ਅੱਖਰ ਆਉਂਦਾ ਹੈ?`,
    correctAnswer: correct.letter,
    distractors,
    explanation: `ਪੈਂਤੀ ਵਿੱਚ ਇਹ ਕ੍ਰਮ ਹੈ — ${BASIC_35.slice(Math.max(0,targetIndex-1),targetIndex+2).map(x=>x.letter).join(", ")}। ਇਸ ਲਈ ‘${target.letter}’ ਤੋਂ ਤੁਰੰਤ ${directionAfter ? "ਬਾਅਦ" : "ਪਹਿਲਾਂ"} ‘${correct.letter}’ ਆਉਂਦਾ ਹੈ।`,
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
    explanation: target.symbol === "∅" ? "‘ਅ’ ਨਾਲ ਕੋਈ ਵੱਖਰਾ ਚਿੰਨ੍ਹ ਨਹੀਂ ਲੱਗਦਾ। ਇਸ ਲਈ ਸਹੀ ਜੋੜ ਅ + ਮੁਕਤਾ ਹੈ।" : `‘${target.carrier}’ ਨੂੰ ${target.namePa} ਲਾਉਣ ਉੱਤੇ ‘${target.independentVowel}’ ਬਣਦਾ ਹੈ।`,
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
  let stem = `‘ਕ’ ਨਾਲ ${target.namePa} ਲਾਉਣ ਉੱਤੇ ਕਿਹੜਾ ਰੂਪ ਬਣਦਾ ਹੈ?`;
  let explanation = target.symbol === "∅" ? "ਮੁਕਤਾ ਦਾ ਕੋਈ ਵੱਖਰਾ ਚਿੰਨ੍ਹ ਨਹੀਂ ਹੁੰਦਾ। ਇਸ ਲਈ ‘ਕ’ ਹੀ ਸਹੀ ਰੂਪ ਹੈ।"
    : `‘ਕ’ ਨੂੰ ${target.namePa} ਲਾਉਣ ਉੱਤੇ ‘${correct}’ ਬਣਦਾ ਹੈ।`;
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
  const stem = `‘${target.word}’ ਸ਼ਬਦ ਵਿੱਚ ${letterPrompt(target)} ਨਾਲ ਕਿਹੜੀ ਲਗ ਵਰਤੀ ਗਈ ਹੈ?`;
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
    stem: `‘${word}’ ਵਿੱਚ ${target.mark.namePa} ਕਿਹੜੀ ਲਗ ਨਾਲ ${target.mark.namePa === "ਅੱਧਕ" ? "ਵਰਤਿਆ ਗਿਆ" : "ਵਰਤੀ ਗਈ"} ਹੈ?`,
    correctAnswer: target.laga,
    distractors: LAGA_NAMES.filter(x => x !== target.laga),
    explanation: target.laga === "ਮੁਕਤਾ"
      ? `‘${word}’ ਵਿੱਚ ‘${prefix}’ ਨਾਲ ਕੋਈ ਮਾਤਰਾ ਨਹੀਂ ਲਿਖੀ ਗਈ। ਇਸ ਲਈ ਇੱਥੇ ${target.mark.namePa} ਮੁਕਤਾ ਨਾਲ ਹੈ।`
      : `‘${word}’ ਵਿੱਚ ‘${prefix}’ ਉੱਤੇ ${target.mark.namePa} ਹੈ। ‘${prefix}’ ਦੀ ਲਗ ${target.laga} ਹੈ।`,
    authorityIds: [target.mark.id],
  });
}

// Include genuine negative cases. Use comparable spellings for each type.
const unmarked = ["ਕਮਲ","ਮਿਹਨਤ","ਚਮਚਾ","ਜਲ","ਮੋਤੀ","ਹਲ","ਸਕੂਲ","ਖੇਡ","ਗੁਲਾਬ","ਨੀਲਾ"]
  .map(word=>practiceWords.find(w=>w.word===word)!);
const plain = ["ਪਹਾੜ","ਕਹਾਣੀ","ਕਰਮ","ਵਾਹਨ","ਹਵਾ"].map(word=>practiceWords.find(w=>w.word===word)!);
// Read the actual spelling. Exclude ambiguous multi-mark targets and words
// already tested by these two families.
function moreSigns(rows:readonly CP001WordAuthority[],kind:"DUTT"|"LAGAKHAR"){
  const seen=new Set(rows.map(r=>r.word.normalize()));
  const signs=new Map(rows.map(r=>[r.targetSymbol,r]));
  return practiceWords.flatMap(({id,word})=>{
    const found=[...signs].filter(([symbol])=>word.includes(symbol));
    if(seen.has(word)||found.length!==1)return [];
    seen.add(word);
    const [symbol,source]=found[0]!;
    if(word.indexOf(symbol)!==word.lastIndexOf(symbol))return [];
    return [{id,word,kind,sourceStatus:"REVIEW_PENDING" as const,targetNamePa:source.targetNamePa,targetSymbol:symbol}];
  });
}
const moreMarks=moreSigns(CP001_LAGAKHAR_WORDS,"LAGAKHAR").slice(0,12);
const moreDutt=moreSigns(CP001_DUTT_WORDS,"DUTT");
const markPool=[...CP001_LAGAKHAR_WORDS,...unmarked,...moreMarks];
const duttPool=[...CP001_DUTT_WORDS,...plain,...moreDutt];

export function generateCP001F08(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP001 F08 supports Medium only");
  const target = markPool[ordinal(seed, markPool.length)]!;
  const key = "targetNamePa" in target ? target.targetNamePa : "ਕੋਈ ਲਗਾਖਰ ਨਹੀਂ";
  return assemble({
    seed, difficulty, familyId: "F08", subtype: "WORD_LAGAKHAR_IDENTIFICATION",
    stem: `‘${target.word}’ ਵਿੱਚ ਕਿਹੜਾ ਲਗਾਖਰ ਹੈ?`,
    correctAnswer: key,
    distractors: ["ਬਿੰਦੀ", "ਟਿੱਪੀ", "ਅੱਧਕ", "ਕੋਈ ਲਗਾਖਰ ਨਹੀਂ"].filter((x) => x !== key),
    explanation: "targetNamePa" in target ? evidence(target) : `‘${target.word}’ ਵਿੱਚ ਬਿੰਦੀ, ਟਿੱਪੀ ਜਾਂ ਅੱਧਕ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਨਹੀਂ ਹੈ।`,
    authorityIds: [target.id],
  });
}

export function generateCP001F09(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP001 F09 supports Medium only");
  const target = duttPool[ordinal(seed, duttPool.length)]!;
  const key = "targetNamePa" in target ? target.targetNamePa : "ਕੋਈ ਦੁੱਤ ਅੱਖਰ ਨਹੀਂ";
  return assemble({
    seed, difficulty, familyId: "F09", subtype: "DUTT_AKKHAR_USAGE",
    stem: `‘${target.word}’ ਵਿੱਚ ਕਿਹੜਾ ਦੁੱਤ ਅੱਖਰ ਹੈ?`,
    correctAnswer: key,
    distractors: ["ਪੈਰੀਂ ਹਾਹਾ", "ਪੈਰੀਂ ਰਾਰਾ", "ਪੈਰੀਂ ਵਾਵਾ", "ਕੋਈ ਦੁੱਤ ਅੱਖਰ ਨਹੀਂ"].filter((x) => x !== key),
    explanation: "targetNamePa" in target ? evidence(target) : `‘${target.word}’ ਵਿੱਚ ਕਿਸੇ ਅੱਖਰ ਦੇ ਪੈਰੀਂ ਹ, ਰ ਜਾਂ ਵ ਨਹੀਂ ਲਿਖਿਆ ਗਿਆ।`,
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
  const summary = new Set(quartet.map(q=>q.targetNamePa)).size===1
    ? quartet.map(q=>"‘"+q.word+"’").join(", ")+" — ਚਾਰੇ ਸ਼ਬਦਾਂ ਦਾ ਸਹੀ ਮੇਲ "+quartet[0]!.targetNamePa+" ਨਾਲ ਹੈ। "+evidence(quartet[0]!)
    : quartet.map((item,i) => `${i+1}. ${evidence(item)}`).join("\n");
  return assemble({
    seed, difficulty, familyId: "F11", subtype: "FOUR_WORD_FEATURE_MATCH",
    stem: `${quartet.map((item,i) => `${i+1}. ${promptWord(item)}`).join("\n")}\nਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਚਾਰੇ ਮੇਲ ਸਹੀ ਹਨ?`,
    correctAnswer: correct,
    distractors: [
      mappingText(quartet, [1, 1, 0, 0]),
      mappingText(quartet, [0, 1, 1, 1]),
      mappingText(quartet, [1, 0, 1, 1]),
    ],
    explanation: summary,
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
    stem: `1. ‘${letter.letter}’ ਦੀ ਟੋਲੀ ਜਾਂ ਵਰਗ\n2. ‘${laga.independentVowel}’ ਦਾ ਸਵਰ-ਵਾਹਕ ਤੇ ਲਗ\n3. ${promptWord(word)}\nਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਤਿੰਨੇ ਮੇਲ ਸਹੀ ਹਨ?`,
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
  const rng = createRng(`word-choice:${rank}`);
  const yes = rng.pickOne(CP001_WORD_AUTHORITIES.filter(qualifies));
  const no = rng.pickDistinct(CP001_WORD_AUTHORITIES.filter(w => !qualifies(w)), 3);
  const words = [yes,...no];
  const label = feature.namePa;
  const stem = negative ? `ਕਿਹੜੇ ਸ਼ਬਦ ਵਿੱਚ ${label} ਨਹੀਂ ਹੈ?` : `ਕਿਹੜੇ ਸ਼ਬਦ ਵਿੱਚ ${label} ਹੈ?`;
  const marked = negative ? no : [yes];
  const proof = marked.map(w => {
    const i = w.word.indexOf(feature.symbol);
    const start = /[ਾਿੀੁੂੇੈੋੌ]/u.test(w.word[i-1]!) ? i-2 : i-1;
    return `‘${w.word}’ ਵਿੱਚ ‘${w.word.slice(baseStart(w.word,start+1),i+feature.symbol.length)}’`;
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
  return prompt([a,b],`ਪੈਂਤੀ ਵਿੱਚ ‘${a.letter}’ ਤੋਂ ‘${b.letter}’ ਤੱਕ ਦੋਵੇਂ ਸਿਰਿਆਂ ਦੇ ਅੱਖਰਾਂ ਸਮੇਤ ਕੁੱਲ ਕਿੰਨੇ ਅੱਖਰ ਹਨ?`,
    nearby(n,seed),`‘${a.letter}’ ਦਾ ਸਥਾਨ ${a.order} ਅਤੇ ‘${b.letter}’ ਦਾ ਸਥਾਨ ${b.order} ਹੈ। ਦੋਵੇਂ ਅੱਖਰ ਗਿਣਤੀ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ, ਇਸ ਲਈ ${b.order} − ${a.order} + 1 = ${n}।`);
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
// The practice bank is separate so new words cannot multiply the legacy
// four-word pool or renumber its existing combinations.
type Practice = typeof practiceWords[number];
const visible = CP001_LAGAAN.slice(1);
const written = (word:string) => Array.from(word).flatMap(ch=>visible.filter(l=>l.symbol===ch));
const signList = (word:string) => written(word).map(l=>l.namePa).join(", ");
const practice = practiceWords.map(row=>({...row, signs:written(row.word)}));
const oneSign = practice.filter(x=>x.signs.length===1);
const manySigns = practice.filter(x=>x.signs.length>1);
const doubles = practice.filter(x=>x.word.includes("ੱ"));
const dotted = practice.filter(x=>x.word.includes("਼"));
const letterOrder = (c:string) => BASIC_35.findIndex(x=>x.letter===c);
const sequence = (i:number,j:number) => BASIC_35.slice(i,j+1).map(x=>x.letter).join(", ");
const alphabet = BASIC_35.map(x=>x.letter);
const pick = <T,>(items:readonly T[],seed:number) => items[ordinal(seed,items.length)]!;
const spanPairs = intervalPairs.filter(([a,b])=>b.order-a.order>2);
const missing = BASIC_35.slice(1,-1);
const series = Array.from({length:5},(_,i)=>CP001_ARTICULATION.slice(i*5,i*5+5));
const sameInitial: Practice[][] = [];
for (const initial of alphabet) {
  const pool = practice.filter(x=>x.word[0]===initial && letterOrder(x.word[1]!)>=3 && x.word[2]!=="਼");
  const choices = [...new Map(pool.map(x=>[x.word[1],x])).values()]
    .sort((a,b)=>letterOrder(a.word[1]!)-letterOrder(b.word[1]!));
  for (let i=0;i<choose(choices.length,4);i++) sameInitial.push(combinationAt(choices,4,i));
}
function position(seed:number,reverse:boolean) {
  const x=pick(BASIC_35,seed);
  const start=Math.min(30,Math.max(0,x.order-3));
  const block=BASIC_35.slice(start,start+5);
  const values=[x,...block.filter(b=>b!==x)].map(b=>reverse?b.letter:String(b.order));
  return prompt(block,reverse?`ਪੈਂਤੀ ਵਿੱਚ ਸਥਾਨ ਨੰਬਰ ${x.order} ਉੱਤੇ ਕਿਹੜਾ ਅੱਖਰ ਹੈ?`:
    `ਪੈਂਤੀ ਵਿੱਚ ‘${x.letter}’ ਦਾ ਸਥਾਨ ਕਿਹੜਾ ਹੈ?`,
    values,`ਸਥਾਨ ${start+1} ਤੋਂ ${start+5} ਤੱਕ ਕ੍ਰਮ ਹੈ — ${sequence(start,start+4)}। ਇਸ ਲਈ ‘${x.letter}’ ਦਾ ਸਥਾਨ ${x.order} ਹੈ।`);
}
function between(seed:number) {
  const [a,b]=pick(spanPairs,seed);
  const n=b.order-a.order-1;
  return prompt([a,b],`ਪੈਂਤੀ ਵਿੱਚ ‘${a.letter}’ ਅਤੇ ‘${b.letter}’ ਨੂੰ ਛੱਡ ਕੇ ਇਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ਅੱਖਰ ਹਨ?`,
    nearby(n,seed),`‘${a.letter}’ ਦਾ ਸਥਾਨ ${a.order} ਹੈ ਤੇ ‘${b.letter}’ ਦਾ ${b.order}। ਦੋਵਾਂ ਅੱਖਰਾਂ ਨੂੰ ਛੱਡ ਕੇ ${b.order} − ${a.order} − 1 = ${n} ਅੱਖਰ ਬਚਦੇ ਹਨ।`);
}
function gap(seed:number) {
  const x=pick(missing,seed), i=x.order-1;
  const start=Math.min(31,Math.max(0,i-2));
  const rows=BASIC_35.slice(start,start+4);
  return prompt(rows,`“${rows.map(r=>r===x?"___":r.letter).join(", ")}”\nਪੈਂਤੀ ਅਨੁਸਾਰ ਖ਼ਾਲੀ ਥਾਂ ਉੱਤੇ ਕਿਹੜਾ ਅੱਖਰ ਆਵੇਗਾ?`,
    [x.letter,...alphabet.filter(a=>!rows.some(r=>r.letter===a))],
    `‘${alphabet[i-1]}’ ਅਤੇ ‘${alphabet[i+1]}’ ਵਿਚਕਾਰ ‘${x.letter}’ ਆਉਂਦਾ ਹੈ। ਸਹੀ ਕ੍ਰਮ ਹੈ — ${sequence(start,start+3)}।`);
}
function articulation(seed:number) {
  const x=pick(CP001_ARTICULATION,seed);
  const row=series.find(r=>r.includes(x))!;
  const others=series.filter(r=>r!==row).map(r=>r[x.positionInVarg-1]!);
  return prompt([...row,...others],`ਪੈਂਤੀ ਦੇ ਕ੍ਰਮ ਅਨੁਸਾਰ ${x.placePa.split(" / ")[0]} ਵਿਅੰਜਨਾਂ ਵਿੱਚ ਸਥਾਨ ਨੰਬਰ ${x.positionInVarg} ਉੱਤੇ ਕਿਹੜਾ ਅੱਖਰ ਹੈ?`,
    [x.letter,...others.map(y=>y.letter)],`${x.vargPa} ਦੇ ਅੱਖਰ ਹਨ — ${row.map(y=>y.letter).join(", ")}। ਇਸ ਕ੍ਰਮ ਵਿੱਚ ‘${x.letter}’ ਦਾ ਸਥਾਨ ${x.positionInVarg} ਹੈ।`);
}
function outsider(seed:number) {
  const rank=ordinal(seed,100), x=CP001_ARTICULATION[Math.floor(rank/4)]!;
  const row=series.filter(r=>!r.includes(x))[rank%4]!;
  const peers=createRng("peers:"+rank).pickDistinct(row,3);
  const rows=createRng("odd:"+rank).shuffle([...peers,x]);
  return prompt(rows,`‘${rows.map(r=>r.letter).join(", ")}’ ਵਿੱਚੋਂ ਕਿਹੜਾ ਅੱਖਰ ਬਾਕੀ ਤਿੰਨਾਂ ਦੇ ਵਰਗ ਵਿੱਚ ਨਹੀਂ ਆਉਂਦਾ?`,
    [x,...peers].map(y=>y.letter),`${peers.map(y=>y.letter).join(", ")} ਤਿੰਨੇ ${row[0]!.vargPa} ਦੇ ਹਨ। ‘${x.letter}’ ${x.vargPa} ਦਾ ਹੈ।`);
}
function nasal(seed:number) {
  const x=pick(CP001_ARTICULATION,seed);
  const row=series.find(r=>r.includes(x))!;
  const key=row[4]!;
  return prompt(row,`‘${x.letter}’ ਦੇ ਵਰਗ ਦਾ ਨਾਸਕੀ ਵਿਅੰਜਨ ਕਿਹੜਾ ਹੈ?`,
    [key.letter,...series.filter(r=>r!==row).map(r=>r[4]!.letter)],
    `‘${x.letter}’ ${x.vargPa} ਵਿੱਚ ਆਉਂਦਾ ਹੈ। ਇਸ ਵਰਗ ਦਾ ਕ੍ਰਮ ਹੈ — ${row.map(y=>y.letter).join(", ")}। ਇਸ ਵਰਗ ਦਾ ਆਖ਼ਰੀ ਅੱਖਰ ‘${key.letter}’ ਨਾਸਕੀ ਵਿਅੰਜਨ ਹੈ।`);
}
function secondLetter(seed:number) {
  const rows=pick(sameInitial,seed);
  const render=(s:string)=>Array.from(s,c=>rows[Number(c)]!.word).join(", ");
  const [given,...wrong]=createRng("second:"+seed).pickDistinct(["1032","1203","0213","3012","3210","1023","0132","2130","0312"],4).map(render);
  return prompt(rows,`‘${given}’ ਦੇ ਪਹਿਲੇ ਅੱਖਰ ਇੱਕੋ ਹਨ। ਦੂਜੇ ਅੱਖਰ ਨੂੰ ਵੇਖਦਿਆਂ ਪੈਂਤੀ ਅਨੁਸਾਰ ਇਨ੍ਹਾਂ ਸ਼ਬਦਾਂ ਦਾ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?`,
    [render("0123"),...wrong],`ਚਾਰੇ ਸ਼ਬਦ ‘${rows[0]!.word[0]}’ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ। ਦੂਜੇ ਅੱਖਰਾਂ ਦਾ ਕ੍ਰਮ ${rows.map(r=>r.word[1]).join(", ")} ਹੈ। ਇਸ ਲਈ ਸਹੀ ਤਰਤੀਬ ਹੈ — ${render("0123")}।`);
}
function signSequence(seed:number) {
  const x=pick(manySigns,seed);
  const labels=x.signs.map(s=>s.namePa);
  const variants=new Set([labels.join(", "),[...labels].reverse().join(", ")]);
  for(const j of createRng(seed).shuffle(labels.map((_,i)=>i))) {
    const copy=[...labels];
    copy[j]=pick(visible.filter(l=>l.namePa!==labels[j]),seed+j).namePa;
    variants.add(copy.join(", "));
  }
  for(let k=1;k<=3;k++) variants.add(x.signs.map(l=>visible[(visible.indexOf(l)+k)%9]!.namePa).join(", "));
  return prompt([x,...x.signs],`‘${x.word}’ ਦੇ ਅੱਖਰਾਂ ਨਾਲ ਲੱਗੇ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ ਕਿਸ ਕ੍ਰਮ ਵਿੱਚ ਆਉਂਦੇ ਹਨ?`,
    [...variants],`‘${x.word}’ ਵਿੱਚ ${x.signs.map(l=>l.namePa+" (◌"+l.symbol+")").join(", ")} ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।`);
}
function countOne(seed:number) {
  const x=pick(practice,seed);
  const n=x.signs.length;
  const list=n===1?`ਇੱਕੋ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ ਹੈ — ${signList(x.word)}।`:n?`ਮਾਤਰਾ-ਚਿੰਨ੍ਹ ਇਸ ਕ੍ਰਮ ਵਿੱਚ ਹਨ — ${signList(x.word)}।`:"ਕੋਈ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ ਨਹੀਂ ਲਿਖਿਆ ਗਿਆ।";
  return prompt([x,...x.signs],`ਮੁਕਤਾ ਅਤੇ ਲਗਾਖਰ ਛੱਡ ਕੇ ‘${x.word}’ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ ਲਿਖੇ ਹਨ?`,
    [n,...[0,1,2,3,4].filter(k=>k!==n)].map(String),`‘${x.word}’ ਵਿੱਚ ${list} ਕੁੱਲ ਗਿਣਤੀ ${n} ਹੈ।`);
}
function equalCount(seed:number) {
  const x=pick(practice,seed), rng=createRng("same:"+seed);
  const rows=[rng.pickOne(practice.filter(y=>y!==x&&y.signs.length===x.signs.length)),
    ...rng.pickDistinct(practice.filter(y=>y.signs.length!==x.signs.length),3)];
  const proof = [x,...rows].map(y => `‘${y.word}’ — ${y.signs.length}${y.signs.length ? " (" + signList(y.word) + ")" : ""}`);
  return prompt([x,...rows],`ਮੁਕਤਾ ਅਤੇ ਲਗਾਖਰ ਛੱਡ ਕੇ ਕਿਸ ਸ਼ਬਦ ਵਿੱਚ ‘${x.word}’ ਜਿੰਨੇ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ ਹਨ?`,
    rows.map(y=>y.word),`${proof.join("। ")}। ਇਸ ਲਈ ‘${x.word}’ ਅਤੇ ‘${rows[0]!.word}’ ਵਿੱਚ ਮਾਤਰਾ-ਚਿੰਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਬਰਾਬਰ ਹੈ।`);
}

const allWords = [...CP001_WORD_AUTHORITIES,...practiceWords];
function wrongPair(seed:number) {
  const x=pick(oneSign,seed), rng=createRng("pair:"+seed);
  const good=rng.pickDistinct(oneSign.filter(y=>y.signs[0]!==x.signs[0]),3);
  const wrong=rng.pickOne(visible.filter(l=>l!==x.signs[0]));
  const rows=[x,...good];
  const pairs=rows.map((r,i)=>r.word+" — "+(i===0?wrong.namePa:r.signs[0]!.namePa));
  return prompt(rows,`ਇਹ ਸ਼ਬਦ ਵੇਖੋ — ${rng.shuffle(rows).map(y=>y.word).join(", ")}। ਕਿਹੜੇ ਸ਼ਬਦ ਨਾਲ ਗ਼ਲਤ ਲਗ ਦਿੱਤੀ ਗਈ ਹੈ?`,
    pairs,`‘${x.word}’ ਵਿੱਚ ${x.signs[0]!.namePa} (◌${x.signs[0]!.symbol}) ਹੈ। ਇਸ ਲਈ ‘${x.word} — ${wrong.namePa}’ ਵਾਲਾ ਜੋੜ ਗ਼ਲਤ ਹੈ।`);
}
const judgments=["ਕੇਵਲ ਪਹਿਲਾ","ਕੇਵਲ ਦੂਜਾ","ਦੋਵੇਂ","ਕੋਈ ਵੀ ਨਹੀਂ"];
function statements(seed:number) {
  const x=pick(oneSign,seed), rng=createRng("facts:"+seed);
  const y=rng.pickOne(oneSign.filter(z=>z.signs[0]!==x.signs[0]));
  const rows=[x,y], code=ordinal(seed,4);
  const claims=rows.map((r,i)=>{
    const l=i===code||code===2?r.signs[0]!:rng.pickOne(visible.filter(l=>l!==r.signs[0]));
    return `${i+1}. ‘${r.word}’ ਵਿੱਚ ${l.namePa} ਹੈ।`;
  });
  return prompt(rows,`${claims.join("\n")}\nਇਨ੍ਹਾਂ ਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,
    [judgments[code]!,...judgments.filter((_,i)=>i!==code)],
    rows.map((r,i) => {
      const verdict = code === i || code === 2 ? "ਸਹੀ" : "ਗ਼ਲਤ";
      return `${i+1}. ${verdict}। ‘${r.word}’ ਵਿੱਚ ${r.signs[0]!.namePa} (◌${r.signs[0]!.symbol}) ਹੈ।`;
    }).join("\n"));
}
function doubled(seed:number) {
  const x=pick(doubles,seed);
  const i=x.word.indexOf("ੱ");
  const c=x.word[i+1]!;
  const other=alphabet.slice(3).filter(l=>l!==c);
  return prompt([x,CP001_LAGAKHARS[2]!],`‘${x.word}’ ਵਿੱਚ ਅੱਧਕ ਕਿਹੜੇ ਵਿਅੰਜਨ ਦੀ ਧੁਨੀ ਦੁੱਗਣੀ ਕਰਦਾ ਹੈ?`,
    [c,...other],`‘${x.word}’ ਵਿੱਚ ਅੱਧਕ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ‘${c}’ ਆਉਂਦਾ ਹੈ। ਇਸ ਲਈ ‘${c}’ ਦੀ ਧੁਨੀ ਦੁੱਗਣੀ ਹੁੰਦੀ ਹੈ।`);
}
function dot(seed:number) {
  const x=pick(dotted,seed);
  const i=x.word.indexOf("਼");
  const c=x.word.slice(i-1,i+1);
  return prompt([x],`‘${x.word}’ ਵਿੱਚ ਪੈਰ ਬਿੰਦੀ ਵਾਲਾ ਅੱਖਰ ਕਿਹੜਾ ਹੈ?`,
    [c,...extraLetters.map(l=>norm(l.letter)).filter(l=>l!==c)],
    `‘${x.word}’ ਵਿੱਚ ‘${c[0]}’ ਦੇ ਪੈਰ ਵਿੱਚ ਬਿੰਦੀ ਲਾ ਕੇ ‘${c}’ ਲਿਖਿਆ ਗਿਆ ਹੈ।`);
}
function matchSigns(seed:number) {
  const x=pick(oneSign,seed);
  const rng=createRng("match:"+seed);
  const signs=[x.signs[0]!,...rng.pickDistinct(visible.filter(l=>l!==x.signs[0]),3)];
  const rows=signs.map((l,i)=>i===0?x:rng.pickOne(oneSign.filter(r=>r.signs[0]===l)));
  const order=rng.shuffle(signs);
  const code=(indices:number[])=>indices.map(i=>order.indexOf(signs[i]!)+1).join(", ");
  return prompt(rows,`ਹੇਠਾਂ ਸ਼ਬਦਾਂ ਅਤੇ ਲਗਾਂ ਦੀਆਂ ਦੋ ਸੂਚੀਆਂ ਦਿੱਤੀਆਂ ਹਨ।\n${rows.map((r,i)=>"ੳਅੲਸ"[i]+". "+r.word).join("\n")}\n\n${order.map((l,i)=>(i+1)+". "+l.namePa).join("\n")}\nਹਰੇਕ ਸ਼ਬਦ ਨੂੰ ਉਸ ਦੀ ਲਗ ਨਾਲ ਮਿਲਾ ਕੇ ੳ, ਅ, ੲ, ਸ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਸਹੀ ਉੱਤਰ ਚੁਣੋ।`,
    [[0,1,2,3],[1,0,3,2],[2,3,0,1],[3,2,1,0]].map(code),
    rows.map((r,i)=>`${"ੳਅੲਸ"[i]}. ${r.word} — ${signs[i]!.namePa} (${order.indexOf(signs[i]!)+1})`).join("\n")+"\nਸਹੀ ਕ੍ਰਮ — "+code([0,1,2,3])+"।");
}
function transform(seed:number) {
  const rank=ordinal(seed,32*9);
  const letter=BASIC_35[3+Math.floor(rank/9)]!;
  const target=visible[rank%9]!;
  const source=visible[(rank%9+1+Math.floor(rank/9)%8)%9]!;
  const form=(symbol:string)=>letter.letter+symbol;
  return prompt([letter,source,target],`‘${form(source.symbol)}’ ਵਿੱਚ ${source.namePa} ਦੀ ਥਾਂ ${target.namePa} ਲਾਉਣ ਨਾਲ ਕਿਹੜਾ ਰੂਪ ਬਣੇਗਾ?`,
    [form(target.symbol),...visible.filter(l=>l!==target).map(l=>form(l.symbol))],
    `${source.namePa} ਹਟਾਉਣ ਨਾਲ ‘${letter.letter}’ ਬਚਦਾ ਹੈ। ਇਸ ਨਾਲ ${target.namePa} ਲਾ ਕੇ ‘${form(target.symbol)}’ ਬਣਦਾ ਹੈ।`);
}
const closePairs = [
  ["ਦਿਨ","ਦੀਨ","ਇੱਕ ਹਫ਼ਤੇ ਵਿੱਚ ਸੱਤ ___ ਹੁੰਦੇ ਹਨ।"],
  ["ਦੀਨ","ਦਿਨ","ਗੁਰੂ ਜੀ ਨੇ ___-ਦੁਖੀਆਂ ਦੀ ਸੇਵਾ ਕੀਤੀ।"],
  ["ਪੁਲ","ਪੂਲ","ਨਦੀ ਪਾਰ ਕਰਨ ਲਈ ਨਵਾਂ ___ ਬਣਾਇਆ ਗਿਆ।"],
  ["ਪੂਲ","ਪੁਲ","ਤੈਰਾਕਾਂ ਨੇ ਸਵੀਮਿੰਗ ___ ਵਿੱਚ ਅਭਿਆਸ ਕੀਤਾ।"],
  ["ਮੇਲ","ਮੈਲ","ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਰੰਗਾਂ ਦਾ ਚੰਗਾ ___ ਹੈ।"],
  ["ਮੈਲ","ਮੇਲ","ਸਾਬਣ ਨਾਲ ਕੱਪੜਿਆਂ ਦੀ ___ ਉਤਰ ਗਈ।"],
  ["ਕੋਲ","ਕੌਲ","ਮੇਰੇ ___ ਦੋ ਕਿਤਾਬਾਂ ਹਨ।"],
  ["ਕੌਲ","ਕੋਲ","ਉਸ ਨੇ ਔਖੇ ਵੇਲੇ ਵੀ ਆਪਣਾ ___ ਨਿਭਾਇਆ।"],
  ["ਚੋਰ","ਚੌਰ","ਪੁਲਿਸ ਨੇ ਗਹਿਣੇ ਚੋਰੀ ਕਰਨ ਵਾਲੇ ___ ਨੂੰ ਫੜ ਲਿਆ।"],
  ["ਚੌਰ","ਚੋਰ","ਸੇਵਾਦਾਰ ਨੇ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੇ ਪ੍ਰਕਾਸ਼ ਸਮੇਂ ___ ਸਾਹਿਬ ਦੀ ਸੇਵਾ ਕੀਤੀ।"],
  ["ਮੋਰ","ਮੌਰ","ਮੀਂਹ ਪੈਂਦਿਆਂ ਹੀ ___ ਨੇ ਖੰਭ ਖਿਲਾਰ ਲਏ।"],
  ["ਸੇਰ","ਸ਼ੇਰ","ਪੁਰਾਣੇ ਸਮੇਂ ਵਿੱਚ ਭਾਰ ਤੋਲਣ ਦੀ ਇੱਕ ਇਕਾਈ ਨੂੰ ___ ਕਿਹਾ ਜਾਂਦਾ ਸੀ।"],
  ["ਸ਼ੇਰ","ਸੇਰ","ਜੰਗਲ ਵਿੱਚ ___ ਦੀ ਦਹਾੜ ਸੁਣਾਈ ਦਿੱਤੀ।"],
  ["ਪਤਾ","ਪੱਤਾ","ਚਿੱਠੀ ਉੱਤੇ ਘਰ ਦਾ ਪੂਰਾ ___ ਲਿਖੋ।"],
  ["ਪੱਤਾ","ਪਤਾ","ਰੁੱਖ ਤੋਂ ਇੱਕ ਸੁੱਕਾ ___ ਡਿੱਗਿਆ।"],
  ["ਸੁੱਟ","ਸੱਟ","ਕੂੜਾ ਕੂੜੇਦਾਨ ਵਿੱਚ ___ ਦਿਓ।"],
  ["ਸੱਟ","ਸੁੱਟ","ਡਿੱਗਣ ਨਾਲ ਉਸ ਦੇ ਗੋਡੇ ਉੱਤੇ ___ ਲੱਗ ਗਈ।"],
  ["ਘਰ","ਘੜ","ਉਹ ਸਕੂਲ ਤੋਂ ਸਿੱਧਾ ___ ਆਇਆ।"],
  ["ਘੜ","ਘਰ","ਘੁਮਿਆਰ ਮਿੱਟੀ ਦਾ ਭਾਂਡਾ ___ ਰਿਹਾ ਹੈ।"],
  ["ਪੜ੍ਹ","ਪੜ","ਇਹ ਪੈਰਾ ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ___ ਕੇ ਸੁਣਾਓ।"],
] as const;
function context(seed:number) {
  const [answer,near,sentence]=pick(closePairs,seed);
  const variants:Record<string,string[]>={
    "ਦਿਨ":["ਦਨ","ਦੁਨ"],"ਦੀਨ":["ਦੂਨ","ਦੇਨ"],"ਪੁਲ":["ਪਲ","ਪੋਲ"],"ਪੂਲ":["ਪਲ","ਪੋਲ"],
    "ਮੇਲ":["ਮਲ","ਮੋਲ"],"ਮੈਲ":["ਮਿਲ","ਮੂਲ"],"ਕੋਲ":["ਕਲ","ਕੁਲ"],"ਕੌਲ":["ਕਾਲ","ਕੁਲ"],
    "ਚੋਰ":["ਚਾਰ","ਚਿਰ"],"ਚੌਰ":["ਚਾਰ","ਚੂਰ"],"ਮੋਰ":["ਮਾਰ","ਮੂਰ"],"ਸੇਰ":["ਸੈਰ","ਸ਼ੋਰ"],
    "ਸ਼ੇਰ":["ਸੈਰ","ਸ਼ੋਰ"],"ਪਤਾ":["ਪਾਤਾ","ਪਿੱਤਾ"],"ਪੱਤਾ":["ਪਾਤਾ","ਪਿੱਤਾ"],
    "ਸੁੱਟ":["ਸਿੱਟ","ਸੁੱਤ"],"ਸੱਟ":["ਸੱਤ","ਸਿੱਟ"],"ਘਰ":["ਘੇਰ","ਘੁਰ"],"ਘੜ":["ਘੇਰ","ਘੁਰ"],"ਪੜ੍ਹ":["ਪਰ","ਫੜ"],
  };
  const row=allWords.find(w=>w.word===answer)!;
  return prompt([row],`“${sentence}”\nਖ਼ਾਲੀ ਥਾਂ ਲਈ ਢੁਕਵਾਂ ਸ਼ਬਦ ਚੁਣੋ।`,
    [answer,near,...variants[answer]!],`${sentence.replace("___",answer)} ${contextReasons[ordinal(seed,closePairs.length)]}`);
}
const contextReasons=[
  "ਸਮੇਂ ਦੀ ਇਕਾਈ ਲਈ ‘ਦ’ ਨਾਲ ਸਿਹਾਰੀ ਲੱਗਦੀ ਹੈ।","ਲੋੜਵੰਦ ਦੇ ਅਰਥ ਵਿੱਚ ‘ਦ’ ਨਾਲ ਬਿਹਾਰੀ ਲੱਗਦੀ ਹੈ।",
  "ਨਦੀ ਉੱਤੇ ਬਣੇ ਰਸਤੇ ਲਈ ‘ਪ’ ਨਾਲ ਔਂਕੜ ਲੱਗਦਾ ਹੈ।","ਤੈਰਨ ਵਾਲੇ ਤਲਾਬ ਲਈ ‘ਪ’ ਨਾਲ ਦੁਲੈਂਕੜ ਲੱਗਦਾ ਹੈ।",
  "ਰੰਗਾਂ ਦੀ ਆਪਸੀ ਇਕਸੁਰਤਾ ਲਈ ‘ਮ’ ਨਾਲ ਲਾਂ ਲੱਗਦੀ ਹੈ।","ਗੰਦਗੀ ਦੇ ਅਰਥ ਵਿੱਚ ‘ਮ’ ਨਾਲ ਦੁਲਾਵਾਂ ਲੱਗਦੀਆਂ ਹਨ।",
  "‘ਮੇਰੇ ਕੋਲ’ ਵਿੱਚ ‘ਕ’ ਨਾਲ ਹੋੜਾ ਲੱਗਦਾ ਹੈ। ‘ਕੌਲ’ ਦਾ ਅਰਥ ਵਾਅਦਾ ਹੈ।","ਵਾਅਦੇ ਦੇ ਅਰਥ ਵਿੱਚ ‘ਕ’ ਨਾਲ ਕਨੌੜਾ ਲੱਗਦਾ ਹੈ।",
  "ਚੋਰੀ ਕਰਨ ਵਾਲੇ ਲਈ ‘ਚ’ ਨਾਲ ਹੋੜਾ ਲੱਗਦਾ ਹੈ।","ਚੌਰ ਦੀ ਸੇਵਾ ਲਈ ‘ਚ’ ਨਾਲ ਕਨੌੜਾ ਲੱਗਦਾ ਹੈ।",
  "ਪੰਛੀ ਦੇ ਨਾਂ ਵਿੱਚ ‘ਮ’ ਨਾਲ ਹੋੜਾ ਲੱਗਦਾ ਹੈ।","ਤੋਲ ਦੀ ਪੁਰਾਣੀ ਇਕਾਈ ਲਈ ‘ਸ’ ਵਰਤਦੇ ਹਾਂ।",
  "ਜਾਨਵਰ ਦੇ ਨਾਂ ਵਿੱਚ ਪੈਰ ਬਿੰਦੀ ਵਾਲਾ ‘ਸ਼’ ਆਉਂਦਾ ਹੈ।","ਟਿਕਾਣੇ ਲਈ ‘ਪਤਾ’ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ। ‘ਪੱਤਾ’ ਰੁੱਖ ਦਾ ਹੁੰਦਾ ਹੈ।",
  "ਰੁੱਖ ਦੇ ਪੱਤੇ ਲਈ ਅੱਧਕ ਨਾਲ ‘ਤ’ ਦੀ ਧੁਨੀ ਦੁੱਗਣੀ ਹੁੰਦੀ ਹੈ।","ਸੁੱਟਣ ਦੀ ਕਿਰਿਆ ਲਈ ‘ਸ’ ਨਾਲ ਔਂਕੜ ਲੱਗਦਾ ਹੈ।",
  "ਚੋਟ ਨੂੰ ‘ਸੱਟ’ ਕਹਿੰਦੇ ਹਨ। ‘ਸੁੱਟ’ ਦਾ ਅਰਥ ਹੈ ਕਿਸੇ ਚੀਜ਼ ਨੂੰ ਵਗਾਹ ਕੇ ਮਾਰਨਾ।","ਰਿਹਾਇਸ਼ ਦੇ ਅਰਥ ਵਿੱਚ ਅੰਤਲਾ ਅੱਖਰ ‘ਰ’ ਹੈ।",
  "ਭਾਂਡਾ ਬਣਾਉਣ ਦੀ ਕਿਰਿਆ ਲਈ ਅੰਤ ਵਿੱਚ ‘ੜ’ ਆਉਂਦਾ ਹੈ।","ਪੜ੍ਹਨ ਦੀ ਕਿਰਿਆ ਵਿੱਚ ‘ੜ’ ਦੇ ਪੈਰੀਂ ਹਾਹਾ ਲੱਗਦਾ ਹੈ।",
];
const markedWords = practice.filter(x=>CP001_LAGAKHARS.filter(l=>x.word.includes(l.symbol)).length===1);
function sameMark(seed:number) {
  const x=pick(markedWords,seed), rng=createRng("same-mark:"+seed);
  const mark=CP001_LAGAKHARS.find(l=>x.word.includes(l.symbol))!;
  const y=rng.pickOne(markedWords.filter(r=>r!==x&&r.word.includes(mark.symbol)));
  const wrong=rng.pickDistinct(markedWords.filter(r=>!r.word.includes(mark.symbol)),3);
  return prompt([x,y,mark,...wrong],`‘${x.word}’ ਵਿੱਚ ਵਰਤਿਆ ਲਗਾਖਰ ਹੋਰ ਕਿਹੜੇ ਸ਼ਬਦ ਵਿੱਚ ਹੈ?`,
    [y,...wrong].map(r=>r.word),`‘${x.word}’ ਤੇ ‘${y.word}’ ਦੋਵਾਂ ਵਿੱਚ ${mark.namePa} (◌${mark.symbol}) ਹੈ। ਬਾਕੀ ਸ਼ਬਦਾਂ ਵਿੱਚ ਲਗਾਖਰ ਇਸ ਤਰ੍ਹਾਂ ਹਨ — ${wrong.map(w=>w.word+" ("+CP001_LAGAKHARS.find(l=>w.word.includes(l.symbol))!.namePa+")").join(", ")}।`);
}
const nasalGroups = series.map(r=>r[4]!);
function missingNasal(seed:number) {
  const code=ordinal(seed,20);
  const row=series[Math.floor(code/4)]!;
  const other=series.filter(r=>r!==row)[code%4]!;
  const a=row[4]!,b=other[4]!;
  const [c,d]=nasalGroups.filter(r=>r!==a&&r!==b);
  return prompt([...row,...other],`ਪਹਿਲਾਂ ${row[0]!.vargPa} ਤੇ ਫਿਰ ${other[0]!.vargPa} ਦਾ ਨਾਸਕੀ ਵਿਅੰਜਨ ਲਿਖੀਏ ਤਾਂ ਕਿਹੜਾ ਜੋੜ ਬਣੇਗਾ?`,
    [[a,b],[b,a],[a,d!],[c!,b]].map(([x,y])=>x!.letter+", "+y!.letter),
    `${row[0]!.vargPa} ਦਾ ਆਖ਼ਰੀ ਅੱਖਰ ‘${a.letter}’ ਅਤੇ ${other[0]!.vargPa} ਦਾ ‘${b.letter}’ ਹੈ। ਦੋਵੇਂ ਨਾਸਕੀ ਹਨ।`);
}
function singleSignMatch(seed:number) {
  const x=pick(oneSign,seed),rng=createRng("laga:"+seed);
  const l=x.signs[0]!;
  const y=rng.pickOne(oneSign.filter(r=>r!==x&&r.signs[0]===l));
  const alternatives=rng.pickDistinct(visible.filter(v=>v!==l),3).map(v=>rng.pickOne(oneSign.filter(r=>r.signs[0]===v)));
  return prompt([x,y,l,...alternatives],`‘${x.word}’ ਵਿੱਚ ਲਿਖਿਆ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ ਕਿਹੜੇ ਹੋਰ ਸ਼ਬਦ ਵਿੱਚ ਵੀ ਹੈ?`,
    [y,...alternatives].map(r=>r.word),`‘${x.word}’ ਤੇ ‘${y.word}’ ਵਿੱਚ ਇੱਕੋ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ ਹੈ — ${l.namePa} (◌${l.symbol})। ਬਾਕੀ ਸ਼ਬਦਾਂ ਦੀਆਂ ਲਗਾਂ ਹਨ — ${alternatives.map(r=>r.word+" — "+r.signs[0]!.namePa).join(", ")}।`);
}

const additions = [
  ["F13","ORTHOGRAPHY_COUNTS","ਲਿਪੀ ਅਤੇ ਲਗਾਂ ਦੀ ਗਿਣਤੀ","Easy",countCases.length,(seed:number)=>countCases[ordinal(seed,countCases.length)]!],
  ["F14","SIGN_FUNCTION","ਲਗਾਂ ਤੇ ਲਗਾਖਰਾਂ ਦੇ ਕੰਮ","Medium",functionCases.length,(seed:number)=>functionCases[ordinal(seed,functionCases.length)]!],
  ["F15","WORD_WITH_OR_WITHOUT_SIGN","ਚਿੰਨ੍ਹ ਵਾਲਾ ਜਾਂ ਬਿਨਾਂ ਚਿੰਨ੍ਹ ਵਾਲਾ ਸ਼ਬਦ","Medium",features.length*2,wordChoice],
  ["F16","LETTER_ORDER","ਪੈਂਤੀ ਅਨੁਸਾਰ ਤਰਤੀਬ","Medium",choose(BASIC_35.length,4),(seed:number)=>orderPrompt(seed,false)],
  ["F17","INCLUSIVE_LETTER_COUNT","ਪੈਂਤੀ ਦੇ ਅੱਖਰਾਂ ਦੀ ਗਿਣਤੀ","Medium",intervalPairs.length,interval],
  ["F18","VISIBLE_VOWEL_COUNT","ਲਿਖੇ ਹੋਏ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ","Medium",choose(countWords.length,2),countSigns],
  ["F19","WORD_INITIAL_ORDER","ਪਹਿਲੇ ਅੱਖਰ ਅਨੁਸਾਰ ਤਰਤੀਬ","Medium",choose(orderedWords.length,4),(seed:number)=>orderPrompt(seed,true)],
  ["F20","LETTER_POSITION","ਅੱਖਰ ਦਾ ਸਥਾਨ","Easy",35,(s:number)=>position(s,false)],
  ["F21","POSITION_LETTER","ਸਥਾਨ ਤੋਂ ਅੱਖਰ","Easy",35,(s:number)=>position(s,true)],
  ["F22","EXCLUSIVE_COUNT","ਵਿਚਕਾਰਲੇ ਅੱਖਰ","Medium",spanPairs.length,between],
  ["F23","MISSING_LETTER","ਅਧੂਰਾ ਕ੍ਰਮ","Easy",missing.length,gap],
  ["F24","PLACE_TO_LETTER","ਉਚਾਰਨ ਤੇ ਵਰਗ ਵਿੱਚ ਸਥਾਨ","Medium",25,articulation],
  ["F25","ODD_GROUP","ਵੱਖਰੇ ਵਰਗ ਦਾ ਅੱਖਰ","Medium",100,outsider],
  ["F26","NASAL_IN_GROUP","ਵਰਗ ਦਾ ਨਾਸਕੀ ਵਿਅੰਜਨ","Medium",25,nasal],
  ["F27","SECOND_LETTER","ਦੂਜੇ ਅੱਖਰ ਅਨੁਸਾਰ ਕ੍ਰਮ","Hard",sameInitial.length,secondLetter],
  ["F28","SIGN_SEQUENCE","ਮਾਤਰਾਵਾਂ ਦਾ ਕ੍ਰਮ","Medium",manySigns.length,signSequence],
  ["F29","SINGLE_WORD_COUNT","ਲਿਖੀਆਂ ਮਾਤਰਾਵਾਂ ਦੀ ਗਿਣਤੀ","Easy",practice.length,countOne],
  ["F30","EQUAL_SIGN_COUNT","ਬਰਾਬਰ ਮਾਤਰਾ-ਚਿੰਨ੍ਹ","Medium",practice.length,equalCount],
  ["F31","INCORRECT_PAIR","ਗ਼ਲਤ ਜੋੜ","Hard",oneSign.length,wrongPair],
  ["F32","EVALUATE_STATEMENTS","ਕਥਨਾਂ ਦੀ ਪਰਖ","Hard",oneSign.length,statements],
  ["F33","ADDAK_TARGET","ਅੱਧਕ ਦਾ ਅਸਰ","Easy",doubles.length,doubled],
  ["F34","NUKTA_IN_WORD","ਪੈਰ ਬਿੰਦੀ ਦੀ ਪਛਾਣ","Easy",dotted.length,dot],
  ["F35","MATCH_SIGNS","ਸ਼ਬਦ ਤੇ ਲਗ ਦਾ ਮੇਲ","Hard",oneSign.length,matchSigns],
  ["F36","REPLACE_SIGN","ਲਗ ਬਦਲਣਾ","Medium",32*9,transform],
  ["F37","SPELLING_IN_CONTEXT","ਵਾਕ ਅਨੁਸਾਰ ਸ਼ਬਦ ਦੀ ਚੋਣ","Medium",closePairs.length,context],
  ["F38","SAME_MARK","ਸਾਂਝਾ ਲਗਾਖਰ","Medium",markedWords.length,sameMark],
  ["F39","NASAL_PAIR","ਨਾਸਕੀ ਵਿਅੰਜਨਾਂ ਦਾ ਜੋੜ","Medium",20,missingNasal],
  ["F40","SAME_VOWEL_SIGN","ਸਾਂਝੀ ਲਗ","Medium",oneSign.length,singleSignMatch],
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
export const CP001_ADDED_WORDS = practiceWords.length;
export const CP001_ADDED_CAPACITY = unmarked.length + plain.length + moreMarks.length + moreDutt.length + additions.reduce((total,row)=>total+row[4],0);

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
    F08: markPool.length,
    F09: duttPool.length,
    F10: CP001_LAGA_WORDS.length * CP001_LAGAKHAR_WORDS.length,
    F11: choose(CP001_WORD_AUTHORITIES.length, 4),
    F12: CP001_LETTERS.length * CP001_LAGAAN.length * CP001_WORD_AUTHORITIES.length,
  } as const;
  return {
    systemAuthorityCount: CP001_SYSTEM_AUTHORITY_COUNT,
    wordAuthorityCount: allWords.length,
    totalAtomicAuthorities: CP001_SYSTEM_AUTHORITY_COUNT + allWords.length,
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

const promptCounts: Readonly<Record<string,number>> = getCP001BreadthReport().capacities;
