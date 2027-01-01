import { related } from "../../../../core/related";
import { spellingContexts } from "../expansion/spelling";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiGeneratedQuestion, PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import {
  CP002_ACTIVE_AUTHORITIES,
  CP002_CONTEXT_AUTHORITIES,
  getCP002CategoryCounts,
  type ActiveSpellingAuthority,
} from "./CP002-authority-pool";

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
  if (!Number.isSafeInteger(capacity) || capacity <= 0) throw new Error(`Invalid CP002 semantic capacity: ${capacity}`);
  const value = Math.trunc(seed) - 1;
  return ((value % capacity) + capacity) % capacity;
}

function combinationAt<T>(items: readonly T[], k: number, index: number): T[] {
  const total = choose(items.length, k);
  let rank = ordinal(index + 1, total);
  const result: T[] = [];
  let start = 0;

  for (let position = 0; position < k; position++) {
    const remaining = k - position - 1;
    for (let candidate = start; candidate <= items.length - (k - position); candidate++) {
      const block = choose(items.length - candidate - 1, remaining);
      if (rank < block) {
        result.push(items[candidate]!);
        start = candidate + 1;
        break;
      }
      rank -= block;
    }
  }

  if (result.length !== k) throw new Error(`Unable to unrank CP002 combination k=${k}, index=${index}`);
  return result;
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
  const rng = createRng(`${input.familyId}:${input.seed}`);
  const correct = norm(input.correctAnswer);
  const distractors = [...new Set(input.distractors.map(norm))].filter((x) => x && x !== correct);
  if (distractors.length < 3) throw new Error(`CP002 ${input.familyId}: fewer than three valid distractors`);
  const selectedDistractors = related(correct, input.stem, rng.shuffle(distractors));
  const cycle = Math.floor((input.seed-1)/4);
  const slot = createRng(`CP002:${input.familyId}:${cycle}`).shuffle([0,1,2,3])[ordinal(input.seed,4)]!;
  const options = rng.shuffle(selectedDistractors);
  options.splice(slot,0,correct);
  const rank = ordinal(input.seed,counts[input.familyId]!);
  const fingerprint = `CP002-${input.familyId}-${rank.toString(36)}-${semanticHash([
    input.familyId,
    input.subtype,
    input.difficulty,
    norm(input.stem),
    correct,
    [...selectedDistractors].sort().join("|"),
    [...input.authorityIds].sort().join(","),
  ])}`;

  return {
    id: `PUN-001-CP002-${input.familyId}-${fingerprint}`,
    stem: norm(input.stem),
    options,
    correctIndex: options.indexOf(correct),
    explanation: norm(input.explanation),
    difficulty: input.difficulty,
    metadata: {
      engine: "punjabi-v1",
      packageId: "PUN-001",
      cpId: "PUN-001-CP002",
      familyId: input.familyId,
      subtype: input.subtype,
      difficulty: input.difficulty,
      language: "pa-Guru",
      seed: input.seed,
      authorityIds: input.authorityIds,
      generatorRevision: "5.0.0-editorial",
      fingerprint,
      lifecycle: "REVIEW_ONLY",
    },
  };
}

// Keep a vowel, nasal sign or subjoined consonant with its base letter.
function units(word: string): string[] {
  return norm(word).match(/\P{M}(?:\u0a4d\P{M}|\p{M})*/gu) ?? [];
}

function spellingNote(t: ActiveSpellingAuthority, wrong = t.incorrect[0]!): string {
  const right = units(t.correct), other = units(wrong);
  let start = 0;
  while (start < right.length && right[start] === other[start]) start++;
  let end = 0;
  while (end < Math.min(right.length, other.length) - start &&
    right[right.length - end - 1] === other[other.length - end - 1]) end++;
  // Include a neighbour for a missing or extra letter.
  if (start + end === Math.min(right.length, other.length)) {
    if (start) start--;
    else if (end) end--;
  }
  const from = other.slice(start, other.length - end).join("");
  const to = right.slice(start, right.length - end).join("");
  if (!start && !end && t.correct !== "ਗਾਂ") {
    const pieces=right.join(" + ");
    return `‘${t.correct}’ ਨੂੰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੇਖੋ — ${pieces}। ਇਸ ਲਈ ‘${wrong}’ ਦੀ ਥਾਂ ‘${t.correct}’ ਲਿਖੋ।`;
  }
  const place = !start ? "ਸ਼ੁਰੂ ਵਿੱਚ" : !end ? "ਅਖ਼ੀਰ ਵਿੱਚ" : "ਵਿਚਕਾਰ";
  const marks = [["ੱ","ਅੱਧਕ"], ["ੰ","ਟਿੱਪੀ"], ["ਂ","ਬਿੰਦੀ"], ["ਿ","ਸਿਹਾਰੀ"], ["ੀ","ਬਿਹਾਰੀ"],
    ["ੁ","ਔਂਕੜ"], ["ੂ","ਦੁਲੈਂਕੜ"], ["ੇ","ਲਾਂ"], ["ੈ","ਦੁਲਾਵਾਂ"], ["ੋ","ਹੋੜਾ"], ["ੌ","ਕਨੌੜਾ"], ["ਾ","ਕੰਨਾ"], ["਼","ਪੈਰ ਬਿੰਦੀ"]] as const;
  const mark = marks.find(([c]) => to.includes(c) && !from.includes(c));
  const removed = marks.find(([c]) => !to.includes(c) && from.includes(c));
  if (to.includes("੍ਰ") && !from.includes("੍ਰ")) return `‘${t.correct}’ ਵਿੱਚ ‘${to}’ ਲਿਖਣ ਲਈ ਪੈਰੀਂ ਰਾਰਾ ਵਰਤਦੇ ਹਾਂ।`;
  if (to.includes("੍ਹ") && !from.includes("੍ਹ")) return `‘${t.correct}’ ਵਿੱਚ ‘${to}’ ਲਿਖਣ ਲਈ ਪੈਰੀਂ ਹਾਹਾ ਵਰਤਦੇ ਹਾਂ।`;
  if (mark && removed && to.replace(mark[0],"")===from.replace(removed[0],""))
    return `‘${t.correct}’ ਵਿੱਚ ‘${to}’ ਬਣਾਉਣ ਲਈ ${removed[1]} ਦੀ ਥਾਂ ${mark[1]} ਲਾਉਂਦੇ ਹਾਂ।`;
  if (mark && mark[0]==="ੱ" && to.replace("ੱ","")===from)
    return `‘${t.correct}’ ਵਿੱਚ ‘${to}’ ਦਾ ਅੱਧਕ ਅਗਲੇ ਅੱਖਰ ਦੀ ਧੁਨੀ ਦੁੱਗਣੀ ਕਰਦਾ ਹੈ।`;
  if (mark && to.replace(mark[0],"")===from)
    return `‘${t.correct}’ ਵਿੱਚ ‘${from}’ ਨਾਲ ${mark[1]} ਲਾ ਕੇ ‘${to}’ ਬਣਦਾ ਹੈ।`;
  if (removed && from.replace(removed[0],"")===to)
    return `‘${t.correct}’ ਵਿੱਚ ‘${to}’ ਨਾਲ ${removed[1]} ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।`;
  if (!start && !end) return `‘${wrong}’ ਦੀ ਥਾਂ ‘${t.correct}’ ਲਿਖੋ। ${guide(t)}`;
  return `‘${t.correct}’ ਦੇ ${place} ‘${from}’ ਦੀ ਥਾਂ ‘${to}’ ਲਿਖਦੇ ਹਾਂ।`;
}

function guide(t: ActiveSpellingAuthority): string {
  if (t.correct==="ਸ਼ੁੱਕਰਵਾਰ") return "‘ਸ਼ੁੱਕਰਵਾਰ’ ਵਿੱਚ ‘ਸ਼’ ਨਾਲ ਔਂਕੜ ਲੱਗਦਾ ਹੈ ਅਤੇ ‘ਕ’ ਤੋਂ ਪਹਿਲਾਂ ਅੱਧਕ ਲੱਗਦਾ ਹੈ। ਅੰਤ ਵਿੱਚ ‘ਵਾਰ’ ਲਿਖਦੇ ਹਾਂ।";
  if (t.correct==="ਜਨਵਰੀ") return "‘ਜਨਵਰੀ’ ਵਿੱਚ ‘ਨ’ ਤੋਂ ਬਾਅਦ ‘ਵ’ ਆਉਂਦਾ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ‘ਰ’ ਨਾਲ ਬਿਹਾਰੀ ਲੱਗਦੀ ਹੈ।";
  if (t.correct==="ਸਤੰਬਰ") return "‘ਸਤੰਬਰ’ ਵਿੱਚ ‘ਤ’ ਉੱਤੇ ਟਿੱਪੀ ਲੱਗਦੀ ਹੈ। ਇਸ ਤੋਂ ਬਾਅਦ ‘ਬਰ’ ਲਿਖਦੇ ਹਾਂ।";
  if (t.correct==="ਮਾਲਕ") return "‘ਮਾਲਕ’ ਵਿੱਚ ‘ਮ’ ਨਾਲ ਕੰਨਾ ਲੱਗਦਾ ਹੈ। ਇਸ ਤੋਂ ਬਾਅਦ ‘ਲ’ ਤੇ ‘ਕ’ ਬਿਨਾਂ ਕਿਸੇ ਲਗ ਦੇ ਲਿਖਦੇ ਹਾਂ।";
  if (t.correct==="ਚਾਲੂ") return "‘ਚਾਲੂ’ ਵਿੱਚ ‘ਚ’ ਨਾਲ ਕੰਨਾ ਅਤੇ ‘ਲ’ ਨਾਲ ਦੁਲੈਂਕੜ ਲੱਗਦਾ ਹੈ।";
  if (t.correct==="ਅਧਿਕਾਰ") return "‘ਅਧਿਕਾਰ’ ਵਿੱਚ ‘ਧ’ ਨਾਲ ਸਿਹਾਰੀ ਲੱਗਦੀ ਹੈ। ਅੰਤ ਵਿੱਚ ‘ਕਾਰ’ ਲਿਖਦੇ ਹਾਂ।";
  if (t.correct==="ਫੁੱਲ") return "‘ਫੁੱਲ’ ਵਿੱਚ ‘ਫ’ ਨਾਲ ਔਂਕੜ ਅਤੇ ‘ਲ’ ਤੋਂ ਪਹਿਲਾਂ ਅੱਧਕ ਲੱਗਦਾ ਹੈ।";
  if (t.correct==="ਬਾਣੀ") return "‘ਬਾਣੀ’ ਵਿੱਚ ‘ਣ’ ਨਾਲ ਬਿਹਾਰੀ ਲੱਗਦੀ ਹੈ। ‘ਬਾਨੀ’ ਦਾ ਅਰਥ ਹੈ ਕਿਸੇ ਸੰਸਥਾ ਜਾਂ ਲਹਿਰ ਦੀ ਨੀਂਹ ਰੱਖਣ ਵਾਲਾ।";
  if (t.correct==="ਕਵੀ") return "‘ਕਵੀ’ ਵਿੱਚ ‘ਵ’ ਨਾਲ ਬਿਹਾਰੀ ਲੱਗਦੀ ਹੈ। ਇੱਥੇ ਅੱਧਕ ਜਾਂ ਬਿੰਦੀ ਨਹੀਂ ਲੱਗਦੀ।";
  if (t.correct==="ਗਾਂ") return "‘ਗਾਂ’ ਵਿੱਚ ‘ਗ’ ਨਾਲ ਕੰਨਾ ਲੱਗਦਾ ਹੈ ਤੇ ਕੰਨੇ ਉੱਤੇ ਬਿੰਦੀ ਲੱਗਦੀ ਹੈ।";
  if (t.correct==="ਕਾਗ਼ਜ਼") return "‘ਕਾਗ਼ਜ਼’ ਵਿੱਚ ‘ਗ਼’ ਅਤੇ ‘ਜ਼’ ਦੋਵਾਂ ਦੇ ਪੈਰਾਂ ਵਿੱਚ ਬਿੰਦੀ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ‘ਜ਼’ ਨਾਲ ਕੋਈ ਲਗ ਨਹੀਂ ਲਿਖੀ ਜਾਂਦੀ।";
  if (t.correct==="ਗ੍ਰਹਿ") return "ਧਰਤੀ ਵਰਗੇ ਆਕਾਸ਼ੀ ਪਿੰਡ ਲਈ ‘ਗ੍ਰਹਿ’ ਲਿਖਦੇ ਹਾਂ। ‘ਗ’ ਦੇ ਪੈਰੀਂ ਰਾਰਾ ਹੈ ਅਤੇ ‘ਹ’ ਨਾਲ ਸਿਹਾਰੀ ਹੈ।";
  if (t.correct==="ਜ਼ਿੰਮੇਵਾਰੀ") return "‘ਜ਼ਿੰਮੇਵਾਰੀ’ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ‘ਜ਼’ ਨਾਲ ਸਿਹਾਰੀ ਤੇ ਟਿੱਪੀ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ‘ਰੀ’ ਲਈ ਬਿਹਾਰੀ ਲੱਗਦੀ ਹੈ।";
  if (t.correct==="ਸੰਵਿਧਾਨ") return "‘ਸੰਵਿਧਾਨ’ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ‘ਸ’ ਉੱਤੇ ਟਿੱਪੀ ਲੱਗਦੀ ਹੈ। ਇਸ ਤੋਂ ਬਾਅਦ ‘ਵ’ ਨਾਲ ਸਿਹਾਰੀ ਲਾ ਕੇ ‘ਵਿ’ ਲਿਖਦੇ ਹਾਂ।";
  if (t.correct==="ਪ੍ਰੀਖਿਆ") return "‘ਪ੍ਰੀਖਿਆ’ ਵਿੱਚ ‘ਪ’ ਦੇ ਪੈਰੀਂ ਰਾਰਾ ਹੈ। ‘ਪ੍ਰੀ’ ਨਾਲ ਬਿਹਾਰੀ ਤੇ ‘ਖਿ’ ਨਾਲ ਸਿਹਾਰੀ ਦਾ ਫ਼ਰਕ ਧਿਆਨ ਵਿੱਚ ਰੱਖੋ।";
  if (t.explanationPa.startsWith("ਸਹੀ")) return spellingNote(t);
  return t.explanationPa.replace(/ \([ਿੀੁੂੰ੍ਹਂ]+\)/gu,"").replace("ਦੇ ਪੈਰ ਵਿੱਚ ਹਾਹਾ","ਦੇ ਪੈਰੀਂ ਹਾਹਾ");
}

function item(seed: number, pool: readonly ActiveSpellingAuthority[] = CP002_ACTIVE_AUTHORITIES): ActiveSpellingAuthority {
  return pool[ordinal(seed, pool.length)]!;
}

function pairBySeed(seed: number, pool: readonly ActiveSpellingAuthority[]): readonly [ActiveSpellingAuthority, ActiveSpellingAuthority] {
  const pair = combinationAt(pool, 2, ordinal(seed, choose(pool.length, 2)));
  return [pair[0]!, pair[1]!] as const;
}

export function generateCP002F01(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Easy") throw new Error("CP002 F01 supports Easy only");
  const target = item(seed);
  return assemble({
    seed,
    difficulty,
    familyId: "F01",
    subtype: "CORRECT_FORM_RECOGNITION",
    stem: ["ਕਿਹੜਾ ਸ਼ਬਦ ਸਹੀ ਲਿਖਿਆ ਹੈ?","ਸ਼ੁੱਧ ਸ਼ਬਦ ਚੁਣੋ।","ਦਿੱਤੇ ਰੂਪਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਠੀਕ ਲਿਖਿਆ ਹੈ?"][ordinal(ordinal(seed,CP002_ACTIVE_AUTHORITIES.length)+1,3)]!,
    correctAnswer: target.correct,
    distractors: target.incorrect,
    explanation: guide(target),
    authorityIds: [target.id],
  });
}

export function generateCP002F02(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP002 F02 supports Medium only");
  const target = item(seed, CP002_CONTEXT_AUTHORITIES);
  const variant = ordinal(Math.floor((seed - 1) / CP002_CONTEXT_AUTHORITIES.length) + 1, 3);
  const wrong = target.incorrect[variant]!;
  const sentence = target.contextPa!.replace(target.correct, wrong);
  return assemble({
    seed,
    difficulty,
    familyId: "F02",
    subtype: "SENTENCE_ERROR_CORRECTION",
    stem: `“${sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਗ਼ਲਤ ਲਿਖੇ ਸ਼ਬਦ ਦਾ ਸ਼ੁੱਧ ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
    correctAnswer: target.correct,
    distractors: target.incorrect,
    explanation: `‘${wrong}’ ਦੀ ਥਾਂ ‘${target.correct}’ ਲਿਖੋ। ${spellingNote(target, wrong)}\n“${target.contextPa}”`,
    authorityIds: [target.id],
  });
}

export function generateCP002F03(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP002 F03 supports Medium only");
  const target = item(seed, CP002_CONTEXT_AUTHORITIES);
  const blanked = target.contextPa!.replace(target.correct, "____");
  return assemble({
    seed,
    difficulty,
    familyId: "F03",
    subtype: "CONTEXTUAL_COMPLETION",
    stem: `“${blanked}”\nਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਸ਼ਬਦ-ਜੋੜ ਚੁਣੋ।`,
    correctAnswer: target.correct,
    distractors: target.incorrect,
    explanation: `“${target.contextPa}” ${guide(target)}`,
    authorityIds: [target.id],
  });
}

export function generateCP002F04(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP002 F04 supports Hard only");
  const pairCount = choose(CP002_CONTEXT_AUTHORITIES.length, 2);
  const space = pairCount * 9;
  const rank = ordinal(seed, space);
  const [a, b] = pairBySeed(Math.floor(rank / 9) + 1, CP002_CONTEXT_AUTHORITIES);
  const variation = rank % 9;
  const variantA = Math.floor(variation / 3);
  const variantB = variation % 3;
  const wrongA = a.incorrect[variantA]!;
  const wrongB = b.incorrect[variantB]!;
  const broken = `1. ${a.contextPa!.replace(a.correct, wrongA)}\n2. ${b.contextPa!.replace(b.correct, wrongB)}`;
  const correct = `${a.correct} — ${b.correct}`;
  // Both words change in every option. A component occurs twice in each form.
  const altA = a.incorrect[(variantA+1)%3]!;
  const altB = b.incorrect[(variantB+1)%3]!;
  const d1 = `${altA} — ${b.correct}`;
  const d2 = `${a.correct} — ${altB}`;
  const d3 = `${altA} — ${altB}`;
  return assemble({
    seed,
    difficulty,
    familyId: "F04",
    subtype: "MULTI_ERROR_SENTENCE_REPAIR",
    stem: `${broken}\nਹਰੇਕ ਵਾਕ ਵਿੱਚ ਇੱਕ ਸ਼ਬਦ ਗ਼ਲਤ ਲਿਖਿਆ ਹੈ। ਦੋਵਾਂ ਦੇ ਸ਼ੁੱਧ ਰੂਪ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?`,
    correctAnswer: correct,
    distractors: [d1, d2, d3],
    explanation: `${spellingNote(a, wrongA)} ${spellingNote(b, wrongB)}`,
    authorityIds: [a.id, b.id],
  });
}

export function generateCP002F05(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP002 F05 supports Hard only");
  const pairCount = choose(CP002_ACTIVE_AUTHORITIES.length, 2);
  const space = pairCount * 9;
  const rank = ordinal(seed, space);
  const [a, b] = pairBySeed(Math.floor(rank / 9) + 1, CP002_ACTIVE_AUTHORITIES);
  const variation = rank % 9;
  const variantA = Math.floor(variation / 3);
  const variantB = variation % 3;
  const correct = `${a.correct} — ${b.correct}`;
  const d1 = `${a.incorrect[variantA]} — ${b.correct}`;
  const d2 = `${a.correct} — ${b.incorrect[variantB]}`;
  const d3 = `${a.incorrect[variantA]} — ${b.incorrect[variantB]}`;
  return assemble({
    seed,
    difficulty,
    familyId: "F05",
    subtype: "TWO_WORD_PRECISION",
    stem: ["ਕਿਹੜੇ ਜੋੜੇ ਵਿੱਚ ਦੋਵੇਂ ਸ਼ਬਦ ਸ਼ੁੱਧ ਹਨ?","ਕਿਸ ਜੋੜੇ ਦੇ ਦੋਵੇਂ ਸ਼ਬਦ ਸਹੀ ਲਿਖੇ ਹਨ?","ਸ਼ਬਦਾਂ ਦਾ ਸ਼ੁੱਧ ਜੋੜਾ ਚੁਣੋ।"][ordinal(seed,3)]!,
    correctAnswer: correct,
    distractors: [d1, d2, d3],
    explanation: `${spellingNote(a, a.incorrect[variantA])} ${spellingNote(b, b.incorrect[variantB])}`,
    authorityIds: [a.id, b.id],
  });
}

export function generateCP002F06(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP002 F06 supports Medium only");
  const quartetCount = choose(CP002_ACTIVE_AUTHORITIES.length, 4);
  const space = quartetCount * 12;
  const rank = ordinal(seed, space);
  const quartet = combinationAt(CP002_ACTIVE_AUTHORITIES, 4, Math.floor(rank / 12));
  const local = rank % 12;
  const targetSlot = Math.floor(local / 3);
  const variant = local % 3;
  const target = quartet[targetSlot]!;
  const wrong = target.incorrect[variant]!;
  const displayed = quartet.map((authority, index) => (index === targetSlot ? wrong : authority.correct));
  const distractors = displayed.filter((_, index) => index !== targetSlot);
  return assemble({
    seed,
    difficulty,
    familyId: "F06",
    subtype: "INCORRECT_FORM_DETECTION",
    stem: ["ਕਿਹੜਾ ਸ਼ਬਦ ਗ਼ਲਤ ਲਿਖਿਆ ਹੈ?","ਅਸ਼ੁੱਧ ਸ਼ਬਦ ਪਛਾਣੋ।","ਕਿਹੜੇ ਸ਼ਬਦ ਦੇ ਜੋੜ ਸੁਧਾਰਨ ਦੀ ਲੋੜ ਹੈ?"][ordinal(seed,3)]!,
    correctAnswer: wrong,
    distractors,
    explanation: `‘${wrong}’ ਨੂੰ ‘${target.correct}’ ਲਿਖਣਾ ਚਾਹੀਦਾ ਹੈ। ${spellingNote(target, wrong)}`,
    authorityIds: quartet.map((x) => x.id),
  });
}

// The 16 variants for each pair have verdict frequencies 1:3:3:9.
// Cycle shuffled verdicts for review, keeping every original variant addressable.
export function balancedDiagnosisSeed(seed:number,batch:string,index:number):number {
  const block=createRng(`CP002:F07:${batch}:${Math.floor(index/4)}`);
  const verdict=block.shuffle([0,1,2,3])[index%4]!;
  const rng=createRng(`CP002:F07:variant:${seed}`);
  const state=verdict===0?0:verdict===1?rng.nextInt(1,3):verdict===2?rng.nextInt(4,6):rng.nextInt(7,15);
  return 1+Math.floor((seed-1)/16)*16+state;
}

export function generateCP002F07(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP002 F07 supports Hard only");
  const pairCount = choose(CP002_CONTEXT_AUTHORITIES.length, 2);
  const space = pairCount * 16;
  const rank = ordinal(seed, space);
  const [a, b] = pairBySeed(Math.floor(rank / 16) + 1, CP002_CONTEXT_AUTHORITIES);
  const state = rank % 16;
  let sentenceA = a.contextPa!;
  let sentenceB = b.contextPa!;
  let correctAnswer = "ਦੋਵੇਂ ਵਾਕ ਸ਼ੁੱਧ ਹਨ।";
  let explanation = "ਦੋਵੇਂ ਵਾਕਾਂ ਵਿੱਚ ਸ਼ਬਦ-ਜੋੜ ਸ਼ੁੱਧ ਹਨ।" + ` ${guide(a)} ${guide(b)}`;

  if (state >= 1 && state <= 3) {
    const wrongA = a.incorrect[state - 1]!;
    sentenceA = sentenceA.replace(a.correct, wrongA);
    correctAnswer = "ਕੇਵਲ ਵਾਕ 2 ਸ਼ੁੱਧ ਹੈ।";
    explanation = `ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ‘${wrongA}’ ਦੀ ਥਾਂ ‘${a.correct}’ ਲਿਖੋ। ${spellingNote(a, wrongA)}\nਦੂਜੇ ਵਾਕ ਵਿੱਚ ‘${b.correct}’ ਸਹੀ ਲਿਖਿਆ ਹੈ।`;
  } else if (state >= 4 && state <= 6) {
    const wrongB = b.incorrect[state - 4]!;
    sentenceB = sentenceB.replace(b.correct, wrongB);
    correctAnswer = "ਕੇਵਲ ਵਾਕ 1 ਸ਼ੁੱਧ ਹੈ।";
    explanation = `ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ‘${a.correct}’ ਸਹੀ ਲਿਖਿਆ ਹੈ।\nਦੂਜੇ ਵਾਕ ਵਿੱਚ ‘${wrongB}’ ਦੀ ਥਾਂ ‘${b.correct}’ ਲਿਖੋ। ${spellingNote(b, wrongB)}`;
  } else if (state >= 7) {
    const both = state - 7;
    const variantA = Math.floor(both / 3);
    const variantB = both % 3;
    const wrongA = a.incorrect[variantA]!;
    const wrongB = b.incorrect[variantB]!;
    sentenceA = sentenceA.replace(a.correct, wrongA);
    sentenceB = sentenceB.replace(b.correct, wrongB);
    correctAnswer = "ਦੋਵੇਂ ਵਾਕ ਅਸ਼ੁੱਧ ਹਨ।";
    explanation = `${spellingNote(a, wrongA)} ${spellingNote(b, wrongB)}`;
  }

  return assemble({
    seed,
    difficulty,
    familyId: "F07",
    subtype: "TWO_SENTENCE_SPELLING_DIAGNOSIS",
    stem: `1. ${sentenceA}\n2. ${sentenceB}\nਸ਼ਬਦ-ਜੋੜਾਂ ਦੇ ਆਧਾਰ ਉੱਤੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,
    correctAnswer,
    distractors: [
      "ਕੇਵਲ ਵਾਕ 1 ਸ਼ੁੱਧ ਹੈ।",
      "ਕੇਵਲ ਵਾਕ 2 ਸ਼ੁੱਧ ਹੈ।",
      "ਦੋਵੇਂ ਵਾਕ ਸ਼ੁੱਧ ਹਨ।",
      "ਦੋਵੇਂ ਵਾਕ ਅਸ਼ੁੱਧ ਹਨ।",
    ],
    explanation,
    authorityIds: [a.id, b.id],
  });
}

// These families use one stable exercise per source word. Do not count
// permutations of a list or the position of the correct answer as new items.
const contexts = new Map(spellingContexts.map(([id,,line])=>[id,line]));
const bank = CP002_ACTIVE_AUTHORITIES;
const sentenceOf=(t:ActiveSpellingAuthority)=>t.contextPa ?? contexts.get(t.id)!;
const blankOf=(t:ActiveSpellingAuthority)=>sentenceOf(t).replace(t.correct,"___");
const marked=(t:ActiveSpellingAuthority,j:number)=>t.incorrect[j%3]!;
type Word=ActiveSpellingAuthority;
function exercise(rows:Word[],stem:string,answer:string,others:string[],explanation:string) {
  return {stem,correctAnswer:answer,distractors:others,explanation,authorityIds:rows.map(r=>r.id)};
}
function group(i:number,n:number,salt:string) {
  const rng=createRng(salt+":"+i);
  const out=[bank[i]!];
  while(out.length<n) {
    const row=rng.pickOne(bank);
    if(out.some(x=>x===row||sentenceOf(x).includes(row.correct)||sentenceOf(row).includes(x.correct)))continue;
    out.push(row);
  }
  return out;
}
const labels=["ਪਹਿਲਾ","ਦੂਜਾ","ਤੀਜਾ","ਚੌਥਾ"];
const list=(words:string[])=>words.map((w,k)=>`${k+1}. ${w}`).join("\n");
function identify(i:number) {
  const t=bank[i]!,bad=marked(t,i);
  const line=sentenceOf(t).replace(t.correct,bad);
  const other=[...new Set(sentenceOf(t).match(/[\u0a00-\u0a7f]+/gu)??[])]
    .filter(w=>w!==t.correct)
    .sort((a,b)=>Math.abs(a.length-bad.length)-Math.abs(b.length-bad.length)).slice(0,3);
  return exercise([t],`“${line}”\nਵਾਕ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਗ਼ਲਤ ਲਿਖਿਆ ਹੈ?`,bad,other,
    `“${sentenceOf(t)}” ${spellingNote(t,bad)}`);
}
const longEnough=bank.map((t,i)=>({t,i})).filter(({t})=>new Set(sentenceOf(t).match(/[\u0a00-\u0a7f]+/gu)).size>=4);
function blanks(i:number,n:number) {
  const rows=group(i,n,"blanks"+n);
  const stem=list(rows.map(blankOf))+"\nਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਸ਼ੁੱਧ ਸ਼ਬਦ ਚੁਣੋ।";
  const render=(mask:number)=>rows.map((x,k)=>mask&(1<<k)?marked(x,i+k):x.correct).join(" — ");
  return exercise(rows,stem,render(0),(n===2?[1,2,3]:[3,5,6]).map(render),
    rows.map((r,k)=>`${k+1}. ${spellingNote(r,marked(r,i+k))}`).join("\n"));
}
function locate(i:number,correctOnly:boolean) {
  const rows=group(i,4,"locate"+correctOnly);
  const select=createRng("select:"+i).nextInt(0,3);
  const forms=rows.map((r,k)=>(k===select)===correctOnly?r.correct:marked(r,i+k));
  const question=correctOnly?"ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ਸ਼ੁੱਧ ਹੈ?":"ਕਿਹੜੇ ਸ਼ਬਦ ਦੇ ਜੋੜ ਸੁਧਾਰਨ ਦੀ ਲੋੜ ਹੈ?";
  const corrections=rows.flatMap((r,k)=>forms[k]===r.correct?[]:[`‘${forms[k]}’ ਦੀ ਥਾਂ ‘${r.correct}’`]);
  return exercise(rows,list(forms)+"\n"+question,labels[select]!,labels.filter((_,k)=>k!==select),
    correctOnly?`‘${forms[select]}’ ਸ਼ੁੱਧ ਹੈ। ${corrections.join(", ")} ਲਿਖੋ।`:`${labels[select]} ਸ਼ਬਦ ‘${forms[select]}’ ਅਸ਼ੁੱਧ ਹੈ। ${spellingNote(rows[select]!,forms[select]!)}`);
}
function errorCount(i:number) {
  const rows=group(i,5,"count");
  const n=1+ordinal(i+1,4);
  const wrong=new Set(createRng("count:"+i).pickDistinct([0,1,2,3,4],n));
  const forms=rows.map((r,k)=>wrong.has(k)?marked(r,i+k):r.correct);
  return exercise(rows,`‘${forms.join(", ")}’ ਵਿੱਚੋਂ ਕਿੰਨੇ ਸ਼ਬਦ ਅਸ਼ੁੱਧ ਹਨ?`,String(n),["1","2","3","4"].filter(x=>x!==String(n)),
    `ਸੁਧਾਰ ਇਹ ਹਨ — ${rows.flatMap((r,k)=>wrong.has(k)?[forms[k]+" → "+r.correct]:[]).join(", ")}। ਕੁੱਲ ਗ਼ਲਤੀਆਂ — ${n}।`);
}
function twoErrors(i:number) {
  const rows=group(i,4,"two");
  const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
  const pair=pairs[i%6]!;
  const forms=rows.map((r,k)=>pair.includes(k)?marked(r,i+k):r.correct);
  const show=(a:number[])=>a.map(k=>String(k+1)).join(" ਅਤੇ ");
  return exercise(rows,list(forms)+"\nਕਿਹੜੇ ਦੋ ਸ਼ਬਦ ਅਸ਼ੁੱਧ ਹਨ?",show(pair),pairs.filter(p=>p!==pair).map(show),
    pair.map(k=>`${k+1}. ‘${forms[k]}’ ਦਾ ਸ਼ੁੱਧ ਰੂਪ ‘${rows[k]!.correct}’ ਹੈ।`).join(" "));
}
function editPairs(i:number,valid:boolean) {
  const rows=group(i,4,"edit"+valid);
  const select=createRng("proof:"+i).nextInt(0,3);
  const forms=rows.map((r,k)=>marked(r,i+k));
  const edits=rows.map((r,k)=>forms[k]+" → "+((k===select)===valid?r.correct:marked(r,i+k+1)));
  const stem=`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸੁਧਾਰ ${valid?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ?`;
  const proof=valid?`‘${edits[select]}’ ਸਹੀ ਸੁਧਾਰ ਹੈ। ${spellingNote(rows[select]!,forms[select]!)}`:`‘${forms[select]}’ ਦਾ ਸ਼ੁੱਧ ਰੂਪ ‘${rows[select]!.correct}’ ਹੈ। ${spellingNote(rows[select]!,forms[select]!)}`;
  return exercise(rows,stem,edits[select]!,edits.filter((_,k)=>k!==select),proof);
}
function verdict(i:number) {
  const rows=group(i,2,"verdict"), code=i%4;
  const claims=rows.map((r,k)=>marked(r,i+k)+" → "+((code===k||code===2)?r.correct:marked(r,i+k+1)));
  const choices=["ਕੇਵਲ ਪਹਿਲਾ","ਕੇਵਲ ਦੂਜਾ","ਦੋਵੇਂ","ਕੋਈ ਵੀ ਨਹੀਂ"];
  return exercise(rows,list(claims)+"\nਦਿੱਤੇ ਸੁਧਾਰਾਂ ਵਿੱਚੋਂ ਕਿਹੜੇ ਸਹੀ ਹਨ?",choices[code]!,choices.filter((_,k)=>k!==code),
    rows.map((r,k)=>`${k+1}. ‘${marked(r,i+k)}’ ਦੀ ਥਾਂ ‘${r.correct}’ ਲਿਖੋ।`).join(" "));
}
function proofread(i:number) {
  const rows=group(i,4,"proofread");
  const select=createRng("line:"+i).nextInt(0,3);
  const lines=rows.map((r,k)=>k===select?sentenceOf(r):sentenceOf(r).replace(r.correct,marked(r,i+k)));
  return exercise(rows,list(lines)+"\nਕਿਹੜੇ ਵਾਕ ਵਿੱਚ ਸਾਰੇ ਸ਼ਬਦ ਸ਼ੁੱਧ ਲਿਖੇ ਹਨ?",String(select+1),["1","2","3","4"].filter(s=>s!==String(select+1)),
    `ਵਾਕ ${select+1} ਸ਼ੁੱਧ ਹੈ। ਹੋਰ ਵਾਕਾਂ ਵਿੱਚ ਇਹ ਸੁਧਾਰ ਕਰੋ — ${rows.flatMap((r,k)=>k===select?[]:[marked(r,i+k)+" → "+r.correct]).join(", ")}।`);
}
function transcription(i:number) {
  const rows=group(i,3,"copy");
  const broken=rows.map((r,k)=>marked(r,i+k));
  const show=(mask:number)=>rows.map((r,k)=>mask&(1<<k)?marked(r,i+k+1):r.correct).join(", ");
  return exercise(rows,`‘${broken.join(", ")}’ ਦੇ ਸ਼ੁੱਧ ਰੂਪ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?`,show(0),[3,5,6].map(show),
    rows.map((r,k)=>spellingNote(r,broken[k]!)).join(" "));
}
const extensions=[
  ["F09","SENTENCE_ERROR_LOCATION","ਵਾਕ ਵਿੱਚ ਅਸ਼ੁੱਧ ਸ਼ਬਦ","Easy",longEnough.length,(i:number)=>identify(longEnough[i]!.i)],
  ["F10","DOUBLE_COMPLETION","ਦੋ ਵਾਕਾਂ ਦੀਆਂ ਖ਼ਾਲੀ ਥਾਵਾਂ","Medium",bank.length,(i:number)=>blanks(i,2)],
  ["F11","ONLY_CORRECT","ਇੱਕੋ ਸ਼ੁੱਧ ਸ਼ਬਦ","Easy",bank.length,(i:number)=>locate(i,true)],
  ["F12","INCORRECT_POSITION","ਅਸ਼ੁੱਧ ਸ਼ਬਦ ਦਾ ਸਥਾਨ","Easy",bank.length,(i:number)=>locate(i,false)],
  ["F13","COUNT_ERRORS","ਅਸ਼ੁੱਧ ਸ਼ਬਦਾਂ ਦੀ ਗਿਣਤੀ","Medium",bank.length,errorCount],
  ["F14","TWO_ERRORS","ਦੋ ਅਸ਼ੁੱਧ ਸ਼ਬਦਾਂ ਦੀ ਪਛਾਣ","Medium",bank.length,twoErrors],
  ["F15","VALID_EDIT","ਸਹੀ ਸੁਧਾਰ","Medium",bank.length,(i:number)=>editPairs(i,true)],
  ["F16","INVALID_EDIT","ਗ਼ਲਤ ਸੁਧਾਰ","Hard",bank.length,(i:number)=>editPairs(i,false)],
  ["F17","EDIT_VERDICT","ਦੋ ਸੁਧਾਰਾਂ ਦੀ ਪਰਖ","Hard",bank.length,verdict],
  ["F18","TRIPLE_COMPLETION","ਤਿੰਨ ਖ਼ਾਲੀ ਥਾਵਾਂ","Hard",bank.length,(i:number)=>blanks(i,3)],
  ["F19","PROOFREAD","ਸ਼ੁੱਧ ਵਾਕ ਦੀ ਪਛਾਣ","Hard",bank.length,proofread],
  ["F20","CORRECT_THREE","ਤਿੰਨ ਸ਼ਬਦਾਂ ਦਾ ਸੁਧਾਰ","Hard",bank.length,transcription],
] as const;


export function getCP002BreadthReport() {
  const categoryCounts = getCP002CategoryCounts();
  const capacities = {
    ...Object.fromEntries(extensions.map(e=>[e[0],e[4]])),
    F01: CP002_ACTIVE_AUTHORITIES.length,
    F02: CP002_CONTEXT_AUTHORITIES.length * 3,
    F03: CP002_CONTEXT_AUTHORITIES.length,
    F04: choose(CP002_CONTEXT_AUTHORITIES.length, 2) * 9,
    F05: choose(CP002_ACTIVE_AUTHORITIES.length, 2) * 9,
    F06: choose(CP002_ACTIVE_AUTHORITIES.length, 4) * 12,
    F07: choose(CP002_CONTEXT_AUTHORITIES.length, 2) * 16,
  } as const;
  return {
    authorityCount: CP002_ACTIVE_AUTHORITIES.length,
    contextualAuthorityCount: CP002_CONTEXT_AUTHORITIES.length,
    categoryCount: Object.keys(categoryCounts).length,
    categoryCounts,
    capacities,
    totalSemanticCapacity: Object.values(capacities).reduce((sum, value) => sum + value, 0),
    quarantinedDonorCategory: "TATSAM_TADBHAV",
  } as const;
}

export const CP002_FAMILIES: readonly PunjabiQuestionFamilyDefinition[] = [
  { familyId: "F01", subtype: "CORRECT_FORM_RECOGNITION", name: "ਸ਼ੁੱਧ ਸ਼ਬਦ ਦੀ ਪਛਾਣ", targetDifficulties: ["Easy"], generate: generateCP002F01 },
  { familyId: "F02", subtype: "SENTENCE_ERROR_CORRECTION", name: "ਵਾਕ ਵਿੱਚ ਸ਼ਬਦ-ਜੋੜ ਸੁਧਾਰ", targetDifficulties: ["Medium"], generate: generateCP002F02 },
  { familyId: "F03", subtype: "CONTEXTUAL_COMPLETION", name: "ਸੰਦਰਭ ਅਨੁਸਾਰ ਸ਼ਬਦ-ਜੋੜ", targetDifficulties: ["Medium"], generate: generateCP002F03 },
  { familyId: "F04", subtype: "MULTI_ERROR_SENTENCE_REPAIR", name: "ਦੋਹਰਾ ਸ਼ਬਦ-ਜੋੜ ਸੁਧਾਰ", targetDifficulties: ["Hard"], generate: generateCP002F04 },
  { familyId: "F05", subtype: "TWO_WORD_PRECISION", name: "ਦੋ ਸ਼ਬਦਾਂ ਦੀ ਸ਼ੁੱਧਤਾ", targetDifficulties: ["Hard"], generate: generateCP002F05 },
  { familyId: "F06", subtype: "INCORRECT_FORM_DETECTION", name: "ਅਸ਼ੁੱਧ ਸ਼ਬਦ ਦੀ ਪਛਾਣ", targetDifficulties: ["Medium"], generate: generateCP002F06 },
  { familyId: "F07", subtype: "TWO_SENTENCE_SPELLING_DIAGNOSIS", name: "ਦੋ ਵਾਕਾਂ ਦੀ ਸ਼ਬਦ-ਜੋੜ ਜਾਂਚ", targetDifficulties: ["Hard"], generate: generateCP002F07 },
  ...extensions.map(([familyId,subtype,name,level,size,build]):PunjabiQuestionFamilyDefinition=>({
    familyId,subtype,name,targetDifficulties:[level],
    generate(seed,difficulty) {
      if (difficulty!==level) throw new Error(`CP002 ${familyId} supports ${level} only`);
      const rank=ordinal(seed,size);
      return assemble({seed,difficulty,familyId,subtype,...build(rank)});
    },
  })),
] as const;

const counts:Readonly<Record<string,number>>=getCP002BreadthReport().capacities;
export const CP002_LIMITS:Readonly<Record<string,number>>={...counts,F08:spellingContexts.length};
