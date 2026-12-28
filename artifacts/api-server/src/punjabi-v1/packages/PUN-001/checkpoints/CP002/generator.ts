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
  const selectedDistractors = rng.pickDistinct(distractors, 3);
  const options = rng.shuffle([correct, ...selectedDistractors]);
  const fingerprint = `CP002-${semanticHash([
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
      generatorRevision: "3.0.0-forward-port",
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
  const correction = `‘${wrong}’ ਦੀ ਥਾਂ ‘${t.correct}’ ਲਿਖੋ।`;
  if (!start && !end) return correction;
  const place = !start ? "ਸ਼ੁਰੂ ਵਿੱਚ" : !end ? "ਅੰਤ ਵਿੱਚ" : "ਵਿਚਕਾਰ";
  const marks = [["ੱ","ਅੱਧਕ"], ["ੰ","ਟਿੱਪੀ"], ["ਂ","ਬਿੰਦੀ"], ["ਿ","ਸਿਹਾਰੀ"], ["ੀ","ਬਿਹਾਰੀ"],
    ["ੁ","ਔਂਕੜ"], ["ੂ","ਦੁਲੈਂਕੜ"], ["ੇ","ਲਾਂ"], ["ੈ","ਦੁਲਾਵਾਂ"], ["ੋ","ਹੋੜਾ"], ["ੌ","ਕਨੌੜਾ"], ["ਾ","ਕੰਨਾ"]] as const;
  const sign = marks.find(([symbol]) => to.includes(symbol) && !from.includes(symbol));
  if (sign) {
    const name = sign[1].replace(/ਾ$/u,"ੇ");
    return `${correction} ‘${to}’ ਵਿੱਚ ${name} ਦੀ ਵਰਤੋਂ ਹੁੰਦੀ ਹੈ।`;
  }
  return `‘${t.correct}’ ਦੇ ${place} ‘${from}’ ਦੀ ਥਾਂ ‘${to}’ ਲਿਖਦੇ ਹਾਂ।`;
}

function guide(t: ActiveSpellingAuthority): string {
  return t.explanationPa.startsWith("ਸਹੀ") ? spellingNote(t) : t.explanationPa;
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
    stem: ["ਕਿਹੜੇ ਸ਼ਬਦ ਦੇ ਜੋੜ ਸਹੀ ਹਨ?","ਸ਼ੁੱਧ ਸ਼ਬਦ ਚੁਣੋ।","ਦਿੱਤੇ ਰੂਪਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਠੀਕ ਲਿਖਿਆ ਹੈ?"][ordinal(seed,3)]!,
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
    explanation: `ਸ਼ੁੱਧ ਵਾਕ ਹੈ “${target.contextPa}” ${spellingNote(target, wrong)}`,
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
    stem: `“${blanked}”\nਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸ਼ੁੱਧ ਸ਼ਬਦ ਚੁਣੋ।`,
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
  const correct = `${a.contextPa} ${b.contextPa}`;
  const d1 = `${a.contextPa!.replace(a.correct, wrongA)} ${b.contextPa}`;
  const d2 = `${a.contextPa} ${b.contextPa!.replace(b.correct, wrongB)}`;
  const d3 = `${a.contextPa!.replace(a.correct, a.incorrect[(variantA + 1) % 3]!)} ${b.contextPa!.replace(b.correct, b.incorrect[(variantB + 1) % 3]!)}`;
  return assemble({
    seed,
    difficulty,
    familyId: "F04",
    subtype: "MULTI_ERROR_SENTENCE_REPAIR",
    stem: `${broken}\nਹਰੇਕ ਵਾਕ ਵਿੱਚ ਇੱਕ ਸ਼ਬਦ ਗ਼ਲਤ ਲਿਖਿਆ ਹੈ। ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਦੋਵੇਂ ਗ਼ਲਤੀਆਂ ਸੁਧਾਰੀਆਂ ਗਈਆਂ ਹਨ?`,
    correctAnswer: correct,
    distractors: [d1, d2, d3],
    explanation: `1. ${spellingNote(a, wrongA)}\n2. ${spellingNote(b, wrongB)}`,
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
    stem: ["ਕਿਹੜੇ ਜੋੜੇ ਵਿੱਚ ਦੋਵੇਂ ਸ਼ਬਦ ਸ਼ੁੱਧ ਹਨ?","ਦੋਵੇਂ ਸ਼ਬਦ ਠੀਕ ਲਿਖੇ ਹੋਏ ਕਿਸ ਜੋੜੇ ਵਿੱਚ ਹਨ?","ਸ਼ਬਦਾਂ ਦਾ ਸ਼ੁੱਧ ਜੋੜਾ ਚੁਣੋ।"][ordinal(seed,3)]!,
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
    stem: ["ਕਿਹੜੇ ਸ਼ਬਦ ਦੇ ਜੋੜ ਗ਼ਲਤ ਹਨ?","ਅਸ਼ੁੱਧ ਸ਼ਬਦ ਪਛਾਣੋ।","ਕਿਹੜੇ ਸ਼ਬਦ ਦੇ ਜੋੜ ਸੁਧਾਰਨ ਦੀ ਲੋੜ ਹੈ?"][ordinal(seed,3)]!,
    correctAnswer: wrong,
    distractors,
    explanation: spellingNote(target, wrong),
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
    explanation = `${spellingNote(a, wrongA)} ਦੂਜਾ ਵਾਕ ਸ਼ੁੱਧ ਹੈ।`;
  } else if (state >= 4 && state <= 6) {
    const wrongB = b.incorrect[state - 4]!;
    sentenceB = sentenceB.replace(b.correct, wrongB);
    correctAnswer = "ਕੇਵਲ ਵਾਕ 1 ਸ਼ੁੱਧ ਹੈ।";
    explanation = `ਪਹਿਲਾ ਵਾਕ ਸ਼ੁੱਧ ਹੈ। ${spellingNote(b, wrongB)}`;
  } else if (state >= 7) {
    const both = state - 7;
    const variantA = Math.floor(both / 3);
    const variantB = both % 3;
    const wrongA = a.incorrect[variantA]!;
    const wrongB = b.incorrect[variantB]!;
    sentenceA = sentenceA.replace(a.correct, wrongA);
    sentenceB = sentenceB.replace(b.correct, wrongB);
    correctAnswer = "ਦੋਵੇਂ ਵਾਕ ਅਸ਼ੁੱਧ ਹਨ।";
    explanation = `1. ${spellingNote(a, wrongA)}\n2. ${spellingNote(b, wrongB)}`;
  }

  return assemble({
    seed,
    difficulty,
    familyId: "F07",
    subtype: "TWO_SENTENCE_SPELLING_DIAGNOSIS",
    stem: `1. ${sentenceA}\n2. ${sentenceB}\nਸ਼ਬਦ-ਜੋੜਾਂ ਪੱਖੋਂ ਕਿਹੜੇ ਵਾਕ ਸ਼ੁੱਧ ਹਨ?`,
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

// Walk targets, not spelling variants. Keep the original generator seed for replay.
const words = CP002_ACTIVE_AUTHORITIES.length;
const contexts = CP002_CONTEXT_AUTHORITIES.length;
export const spellingTargets: Readonly<Record<string, number>> = {
  F01: words, F02: contexts, F03: contexts, F04: choose(contexts, 2),
  F05: choose(words, 2), F06: words, F07: choose(contexts, 2),
};

export function spellingDrawSeed(familyId: string, start: number, step: number): number {
  switch (familyId) {
    case "F02": return 1 + Math.floor((start-1)/contexts)%3 * contexts + ordinal(start+step, contexts);
    case "F04":
    case "F05": return start + 9 * step;
    case "F07": return start + 16 * step;
    case "F06": {
      // A 32-bit draw cannot reach all quartet ranks. Pick the tested word
      // first, then rank its quartet back into the existing replay format.
      const target = ordinal(start + step, words);
      const rng = createRng("CP002:quartet:" + start + ":" + step);
      const peers = rng.pickDistinct(Array.from({length:words},(_,i)=>i).filter(i=>i!==target),3);
      const indices = [target,...peers].sort((a,b)=>a-b);
      let rank = 0, next = 0;
      for (const [i,index] of indices.entries()) {
        for (; next < index; next++) rank += choose(words - next - 1, 3 - i);
        next = index + 1;
      }
      return 1 + rank * 12 + indices.indexOf(target) * 3 + rng.nextInt(0,2);
    }
    default: return start + step;
  }
}

export function getCP002BreadthReport() {
  const categoryCounts = getCP002CategoryCounts();
  const capacities = {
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
] as const;
