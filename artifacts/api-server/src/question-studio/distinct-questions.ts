import { createHash } from "node:crypto";

/**
 * Keeps one Question Studio run free of repeats. A chapter generator may return
 * the same question twice when its pool is small; here repeats are dropped and
 * replaced with fresh draws. When the pool is used up the run stops with the
 * number that is really available, instead of filling up with copies.
 */
type Question = Record<string, unknown>;

/** Fields that hold the passage, data or figure a generic question line refers to. */
const CONTEXT_FIELDS = [
  "passage", "sharedPrompt", "sharedStimulus", "prompt", "sentence", "sentences", "segments", "fragments", "questionText", "setupText",
  "statements", "conclusions", "assumptions", "arguments", "courses", "stimulus", "stimulusHtml", "stimulusSvgs", "optionSvgs", "figure", "svg", "diagram", "table", "chart", "media",
] as const;

// Case is kept: letter series such as "XXx, XxX" differ only in capitals.
const plain = (value: unknown): string =>
  (typeof value === "string" ? value : value === undefined || value === null ? "" : JSON.stringify(value))
    .replace(/\s+/g, " ").trim();

const digest = (value: string) => createHash("sha256").update(value).digest("hex").slice(0, 12);

/** Two keys: same question with the same options, and same worked question with other wrong options. */
export function questionContentKeys(question: Question): string[] {
  const stem = plain(question.stem ?? question.text);
  // Without any wording there is nothing to compare, so it never counts as a repeat.
  if (!stem) return [];
  const context = CONTEXT_FIELDS.map((field) => plain(question[field])).join("\u0001");
  const options = (Array.isArray(question.options) ? question.options : []).map(plain);
  const keys = [digest(`options\u0000${stem}\u0000${context}\u0000${[...options].sort().join("\u0001")}`)];
  const answer = options[Number(question.correctIndex ?? question.correct)] ?? "";
  if (answer && (/\d/.test(stem) || context.replace(/\u0001/g, ""))) {
    keys.push(digest(`answer\u0000${stem}\u0000${context}\u0000${answer}\u0000${plain(question.explanation)}`));
  }
  return keys;
}

export const questionContentKey = (question: Question) => questionContentKeys(question)[0];

export class DistinctQuestions {
  private readonly used = new Set<string>();
  private readonly avoided: ReadonlySet<string>;

  /** `avoid` lists questions already saved for this chapter. They are used only when nothing fresh is left. */
  constructor(avoid: readonly string[] = []) {
    this.avoided = new Set(avoid);
  }

  /** Records the question and returns true when this run has not used it yet. */
  take(question: Question): boolean {
    const keys = questionContentKeys(question);
    if (keys.some((key) => this.used.has(key))) return false;
    for (const key of keys) this.used.add(key);
    return true;
  }

  has(question: Question): boolean {
    return questionContentKeys(question).some((key) => this.used.has(key));
  }

  wasSavedBefore(question: Question): boolean {
    return this.avoided.size > 0 && questionContentKeys(question).some((key) => this.avoided.has(key));
  }
}

/** Smallest extra draw: near the end of a pool most single draws are repeats. */
export const TOP_UP_DRAW = 5;
const MAX_TOP_UP_ROUNDS = 12;
const MAX_IDLE_ROUNDS = 4;

/**
 * Picks `count` different questions from `first`, then from extra draws.
 * Returns fewer only when repeated fresh draws bring nothing new.
 */
export async function pickDistinctQuestions<T extends Question>(input: {
  count: number;
  first: readonly T[];
  distinct: DistinctQuestions;
  /** One extra draw. Errors mean the source has nothing more for this request. */
  more: (round: number, missing: number) => Promise<readonly T[]>;
}): Promise<T[]> {
  const picked: T[] = [];
  const seenBefore: T[] = [];
  const add = (questions: readonly T[]) => {
    let fresh = 0;
    for (const question of questions) {
      if (picked.length === input.count) break;
      if (input.distinct.has(question)) continue;
      if (input.distinct.wasSavedBefore(question)) {
        seenBefore.push(question);
        continue;
      }
      input.distinct.take(question);
      picked.push(question);
      fresh += 1;
    }
    return fresh;
  };
  add(input.first);
  let idle = 0;
  for (let round = 1; round <= MAX_TOP_UP_ROUNDS && picked.length < input.count && idle < MAX_IDLE_ROUNDS; round += 1) {
    let extra: readonly T[];
    try {
      extra = await input.more(round, input.count - picked.length);
    } catch {
      break;
    }
    idle = add(extra) ? 0 : idle + 1;
  }
  for (const question of seenBefore) {
    if (picked.length === input.count) break;
    if (input.distinct.take(question)) picked.push(question);
  }
  return picked;
}

export function notEnoughDistinctQuestions(input: { scope: string; requested: number; available: number }) {
  const { scope, requested, available } = input;
  return Object.assign(
    new Error(available > 0
      ? `Only ${available} different question${available === 1 ? " is" : "s are"} available for ${scope}. Ask for ${available} or fewer, or widen the selection. (Requested ${requested}.)`
      : `No questions are available for ${scope}. Choose another checkpoint or difficulty.`),
    { statusCode: 422, code: "NOT_ENOUGH_DISTINCT_QUESTIONS", details: { requested, available } },
  );
}
