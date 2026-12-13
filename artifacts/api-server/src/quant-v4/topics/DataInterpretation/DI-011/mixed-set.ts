/**
 * DI-011 Mixed / Multi-Chart DI (V2).
 *
 * Every set is a genuinely linked exam-style set: two displays that describe
 * the same five categories in different ways (share + split, total + rate,
 * expenditure + profit %, base + growth, count + average). Medium and hard
 * questions cannot be answered from one display alone.
 *
 * Hindi and Punjabi text is authored per language inside each layout module;
 * nothing is machine-translated from the English strings.
 */
import { hashSeed } from "../DI-001/exact";
import { BAR_LINE_MODULE } from "./bar-line";
import { BAR_TABLE_MODULE } from "./bar-table";
import { buildOptionValues, choose, difficultyPlan, formatValue, LANGS, rngFrom, shuffle, valueKey, type BuiltTask, type PairModule } from "./common";
import { LINE_TABLE_MODULE } from "./line-table";
import { PIE_TABLE_MODULE } from "./pie-table";
import { TWO_TABLE_MODULE } from "./two-table";
import type { Di011Difficulty, Di011ExamProfile, Di011Lang, Di011PairKind, Di011Question, Di011QuestionSet, Di011Stimulus, Di011TaskKind } from "./types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MODULES: Readonly<Record<Di011PairKind, PairModule<any>>> = {
  PIE_TABLE: PIE_TABLE_MODULE,
  BAR_LINE: BAR_LINE_MODULE,
  BAR_TABLE: BAR_TABLE_MODULE,
  LINE_TABLE: LINE_TABLE_MODULE,
  TWO_TABLE_JOIN: TWO_TABLE_MODULE,
};

export const DI011_PAIR_KINDS: readonly Di011PairKind[] = ["PIE_TABLE", "BAR_LINE", "BAR_TABLE", "LINE_TABLE", "TWO_TABLE_JOIN"];
export const DI011_TASK_KINDS: readonly Di011TaskKind[] = DI011_PAIR_KINDS.flatMap((pair) => {
  const pools = MODULES[pair].pools;
  return [...pools.Easy, ...pools.Medium, ...pools.Hard];
});
export const DI011_TASK_KINDS_BY_PAIR: Readonly<Record<Di011PairKind, readonly Di011TaskKind[]>> = Object.fromEntries(
  DI011_PAIR_KINDS.map((pair) => [pair, [...MODULES[pair].pools.Easy, ...MODULES[pair].pools.Medium, ...MODULES[pair].pools.Hard]]),
) as Record<Di011PairKind, readonly Di011TaskKind[]>;
export const DI011_CONTEXT_IDS: Readonly<Record<Di011PairKind, readonly string[]>> = Object.fromEntries(
  DI011_PAIR_KINDS.map((pair) => [pair, MODULES[pair].contexts.map((ctx) => MODULES[pair].contextId(ctx))]),
) as Record<Di011PairKind, readonly string[]>;

/** includeDifficulty: when a caller (Question Studio, the chapter mix) needs one question of a band
 *  the exam's usual plan leaves out (an Easy item in a Mains set), the first slot takes that band. */
export type Di011GenerateInput = Readonly<{ seed: string; examProfile: Di011ExamProfile; pairKind?: Di011PairKind; contextId?: string; includeDifficulty?: Di011Difficulty }>;

function planFor(examProfile: Di011ExamProfile, include?: Di011Difficulty): Di011Difficulty[] {
  const plan = [...difficultyPlan(examProfile)];
  if (include && !plan.includes(include)) plan[0] = include;
  return plan;
}

export function generateDi011MixedSet(input: Di011GenerateInput): Di011QuestionSet {
  const { seed, examProfile } = input;
  const pairKind = input.pairKind ?? DI011_PAIR_KINDS[hashSeed(`DI-011:pair:${seed}`) % DI011_PAIR_KINDS.length]!;
  const mod = MODULES[pairKind];
  const rng = rngFrom(`DI-011:v2:${pairKind}:${examProfile}:${seed}`);
  const ctx = input.contextId ? mod.contexts.find((c) => mod.contextId(c) === input.contextId) ?? choose(rng, mod.contexts) : choose(rng, mod.contexts);
  const contextId = mod.contextId(ctx);
  const data = mod.makeData(rng, ctx);
  const texts = Object.fromEntries(LANGS.map((lang) => [lang, mod.stimulusText(ctx, data, lang)])) as Record<Di011Lang, ReturnType<typeof mod.stimulusText>>;

  const stimulusFor = (lang: Di011Lang): Di011Stimulus => {
    const t = texts[lang];
    return {
      kind: "MIXED_MULTI_CHART", pairKind, contextId, language: lang,
      title: t.title, instruction: t.instruction, ...(t.note ? { note: t.note } : {}), categoryHeader: t.categoryHeader,
      left: { ...t.left, field: mod.fields.left }, right: { ...t.right, field: mod.fields.right },
      ...(data.total ? { total: data.total } : {}),
      rows: data.rows.map((row, i) => ({ ...row, category: t.labels[i]! })),
    };
  };
  const stimuli = { en: stimulusFor("en"), hi: stimulusFor("hi"), pa: stimulusFor("pa") };

  const used = new Set<Di011TaskKind>();
  const usedQuestions = new Set<string>();
  const questions: Di011Question[] = planFor(examProfile, input.includeDifficulty).map((difficulty, qi) => {
    const pool = mod.pools[difficulty];
    const ordered = [...shuffle(rng, pool.filter((k: Di011TaskKind) => !used.has(k))), ...shuffle(rng, pool.filter((k: Di011TaskKind) => used.has(k)))];
    let built: BuiltTask | null = null;
    for (let attempt = 0; attempt < 4 && !built; attempt += 1) {
      for (const kind of ordered) {
        const candidate = mod.build(kind, rngFrom(`${seed}:${qi}:${attempt}:${kind}`), ctx, data);
        if (candidate && !usedQuestions.has(`${kind}:${candidate.refs.join(",")}`)) { built = candidate; break; }
      }
    }
    if (!built) throw new Error(`DI-011 could not build a ${difficulty} question for ${pairKind}`);
    used.add(built.kind);
    usedQuestions.add(`${built.kind}:${built.refs.join(",")}`);

    const optionRng = rngFrom(`${seed}:${qi}:options`);
    const values = shuffle(optionRng, buildOptionValues(built.answer, built.traps, optionRng, data.rows.length));
    const correctIndex = values.findIndex((v) => valueKey(v) === valueKey(built!.answer));
    const textFor = (lang: Di011Lang) => {
      const options = values.map((v) => formatValue(v, texts[lang].labels));
      return { stem: built!.text[lang].stem, options, answer: options[correctIndex]!, explanation: { keyIdea: texts[lang].keyIdea, steps: built!.text[lang].steps } };
    };
    const en = textFor("en");
    return {
      questionId: `DI-011:${pairKind}:${hashSeed(seed).toString(36)}:${qi + 1}`,
      kind: built.kind, difficulty, refs: built.refs,
      stem: en.stem, options: en.options, correctIndex, answer: en.answer, explanation: en.explanation,
      localized: { hi: textFor("hi"), pa: textFor("pa") },
    };
  });

  return {
    packageId: "DI-011",
    setId: `DI-011:${pairKind}:${contextId}:${hashSeed(`${seed}:${examProfile}`).toString(36)}`,
    seed, examProfile,
    stimulus: stimuli.en,
    stimuli,
    questions,
  };
}
