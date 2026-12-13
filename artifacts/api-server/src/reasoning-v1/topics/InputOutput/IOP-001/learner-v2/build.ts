// IOP-001 learner layer v2: builds an exam-style question set (5 questions on
// one machine) from a machine trace, in English, Hindi or Punjabi.
//
// Every choice (format, question kinds, positions, distractors, option order)
// is made from the seed alone, so the Hindi and Punjabi sets are the same
// questions as the English set, written in another language.

import type { IopEnglishTrace } from "../english-production-types.ts";
import {
  iopPartialTraceIsUnambiguous,
  iopStudentReadingsAgree,
  solveIopStudentTrace,
} from "./student-solver.ts";
import {
  andSoOn,
  answerLine,
  directions,
  endWord,
  inputLabel,
  type IopLearnerFormat,
  type IopLearnerLanguage,
  type IopMachineShape,
  type IopSide,
  lastStepNote,
  newInputLabel,
  newInputLead,
  ordinal,
  positionAnswer,
  quote,
  roman,
  ruleLead,
  ruleText,
  sameInputLead,
  stepLabel,
} from "./text.ts";

export const IOP_LEARNER_KINDS = [
  "STEP_OUTPUT",
  "FINAL_OUTPUT",
  "STEPS_TO_COMPLETE",
  "ELEMENT_AT_POSITION",
  "RELATIVE_ELEMENT",
  "POSITION_OF_ELEMENT",
  "ELEMENTS_BETWEEN",
  "NUMBER_SUM",
  "STEP_NUMBER",
  "PREVIOUS_STEP",
  "MISSING_STEP",
  "REMAINING_STEP_COUNT",
  "PARTIAL_STEP_FORWARD",
  "STEP_VALUE_SUM",
] as const;
export type IopLearnerKind = (typeof IOP_LEARNER_KINDS)[number];

export const IOP_LEARNER_QUESTIONS_PER_SET = 5;

const BOX_KINDS: readonly IopLearnerKind[] = ["STEP_OUTPUT", "FINAL_OUTPUT", "STEP_VALUE_SUM"];
const LINE_KINDS: readonly IopLearnerKind[] = IOP_LEARNER_KINDS.filter((kind) => kind !== "STEP_VALUE_SUM");

const WORD_ONLY_MODES = new Set([
  "QL001_WORD_ALPHA_ASC_LEFT",
  "QL001_WORD_ALPHA_DESC_RIGHT",
  "QL001_WORD_LENGTH_ASC_LEFT",
  "QL001_WORD_LENGTH_DESC_RIGHT",
  "QL006_TEXT_RBI_LASTLETTER_VOWELCOUNT_REMOVE_SORT_SHIFT",
]);
const NUMBER_ONLY_MODES = new Set([
  "QL001_NUMBER_ASC_LEFT",
  "QL001_NUMBER_DIGIT_SUM_ASC_LEFT",
  "QL003_SIMULTANEOUS_001",
  "QL004_ALTERNATING_001",
  "QL005_NUM_PARITY_REVERSE_INCREMENT_TWO_ENDED",
]);

const isBoxMode = (sourceModeId: string) => sourceModeId.startsWith("QL008_");
const isSelectAndPlace = (sourceModeId: string) => /^QL00[1-4]_/.test(sourceModeId);
const isNumberToken = (token: string) => /^\d+$/.test(token);

/** Question kinds a source mode can carry. */
export function iopLearnerKindsFor(sourceModeId: string): readonly IopLearnerKind[] {
  if (isBoxMode(sourceModeId)) return BOX_KINDS;
  return LINE_KINDS.filter((kind) => {
    if (kind === "NUMBER_SUM") return !WORD_ONLY_MODES.has(sourceModeId);
    if (kind === "PARTIAL_STEP_FORWARD") return isSelectAndPlace(sourceModeId);
    return true;
  });
}

function machineShape(sourceModeId: string): IopMachineShape {
  if (isBoxMode(sourceModeId)) return "BOXES";
  if (sourceModeId.startsWith("QL006_")) return "CHANGING_WORDS";
  if (sourceModeId.startsWith("QL005_")) return "CHANGING_NUMBERS";
  if (sourceModeId.startsWith("QL007_")) return "CHANGING_MIXED";
  if (WORD_ONLY_MODES.has(sourceModeId)) return "WORDS";
  if (NUMBER_ONLY_MODES.has(sourceModeId)) return "NUMBERS";
  return "MIXED";
}

// ---------------------------------------------------------------------------
// Seeded choices
// ---------------------------------------------------------------------------

function hashText(value: string): number {
  let hash = 2166136261 >>> 0;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash || 0x9e3779b9;
}

class Chooser {
  private state: number;
  constructor(seed: string) {
    this.state = hashText(seed);
  }
  next(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(maxExclusive: number): number {
    return Math.floor(this.next() * maxExclusive);
  }
  pick<T>(items: readonly T[]): T {
    if (items.length === 0) throw new Error("Nothing to pick from");
    return items[this.int(items.length)]!;
  }
  shuffle<T>(items: readonly T[]): T[] {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const other = this.int(index + 1);
      [copy[index], copy[other]] = [copy[other]!, copy[index]!];
    }
    return copy;
  }
}

// ---------------------------------------------------------------------------
// Values shown as options. Kept language-neutral until rendering.
// ---------------------------------------------------------------------------

type Value =
  | { readonly t: "row"; readonly row: readonly string[] }
  | { readonly t: "token"; readonly token: string }
  | { readonly t: "pos"; readonly side: IopSide; readonly n: number }
  | { readonly t: "count"; readonly n: number }
  | { readonly t: "step"; readonly n: number }
  | { readonly t: "num"; readonly text: string };

function valueKey(value: Value): string {
  switch (value.t) {
    case "row":
      return `row:${value.row.join(" ")}`;
    case "token":
      return `token:${value.token}`;
    case "pos":
      return `pos:${value.side}:${value.n}`;
    case "count":
      return `count:${value.n}`;
    case "step":
      return `step:${value.n}`;
    case "num":
      return `num:${value.text}`;
  }
}

function renderValue(value: Value, language: IopLearnerLanguage): string {
  switch (value.t) {
    case "row":
      return value.row.join(" ");
    case "token":
      return value.token;
    case "pos":
      return positionAnswer(language, value.side, value.n);
    case "count":
      return String(value.n);
    case "step":
      return stepLabel(language, value.n);
    case "num":
      return value.text;
  }
}

// ---------------------------------------------------------------------------
// Question plans
// ---------------------------------------------------------------------------

type Plan = {
  readonly kind: IopLearnerKind;
  readonly answer: Value;
  readonly options: readonly Value[];
  readonly answerIndex: number;
  readonly params: Readonly<Record<string, number | string>>;
  /** Highest step of the worked trace that the explanation must show. */
  readonly through: number;
};

type Rows = readonly (readonly string[])[];

type Context = {
  readonly sourceModeId: string;
  readonly format: IopLearnerFormat;
  /** Rows of the trace the questions are about: [input, Step I, ...]. */
  readonly rows: Rows;
  readonly last: number;
  /** Number of steps printed in the shared text (0 for a new input). */
  readonly shown: number;
  /** Lowest step number a question may ask the learner to work out. */
  readonly firstHidden: number;
  readonly alternate?: { readonly rows: Rows; readonly given: number };
  readonly choose: Chooser;
};

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, index) => from + index);

function finishPlan(
  context: Context,
  kind: IopLearnerKind,
  answer: Value,
  distractors: readonly Value[],
  params: Record<string, number | string>,
  through: number,
): Plan | undefined {
  const seen = new Set([valueKey(answer)]);
  const unique: Value[] = [];
  for (const candidate of distractors) {
    const key = valueKey(candidate);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(candidate);
    if (unique.length === 3) break;
  }
  if (unique.length < 3) return undefined;
  const answerIndex = context.choose.int(4);
  const options = [...unique];
  options.splice(answerIndex, 0, answer);
  return { kind, answer, options, answerIndex, params, through };
}

function nearMisses(row: readonly string[], choose: Chooser): Value[] {
  const swaps = choose.shuffle(range(0, row.length - 2)).filter((index) => row[index] !== row[index + 1]);
  return swaps.map((index) => {
    const copy = [...row];
    [copy[index], copy[index + 1]] = [copy[index + 1]!, copy[index]!];
    return { t: "row", row: copy } as const;
  });
}

function rowDistractors(context: Context, step: number, preferTrace = 2): Value[] {
  const { rows, choose } = context;
  const traceRows = choose
    .shuffle([step - 1, step + 1, step - 2, step + 2].filter((index) => index >= 0 && index <= context.last && index !== step))
    .map((index) => ({ t: "row", row: rows[index]! }) as const);
  const misses = nearMisses(rows[step]!, choose);
  return [...traceRows.slice(0, preferTrace), ...misses, ...traceRows.slice(preferTrace)];
}

function countDistractors(answer: number, min = 0): Value[] {
  return [answer + 1, answer - 1, answer + 2, answer - 2, answer + 3]
    .filter((n) => n >= min)
    .map((n) => ({ t: "count", n }) as const);
}

function uniqueIn(row: readonly string[], token: string): boolean {
  return row.filter((value) => value === token).length === 1;
}

function indexFrom(side: IopSide, position: number, length: number): number {
  return side === "L" ? position - 1 : length - position;
}

function questionSteps(context: Context): number[] {
  return range(Math.max(1, context.firstHidden), context.last);
}

function planLine(context: Context, kind: IopLearnerKind): Plan | undefined {
  const { rows, last, choose } = context;
  const steps = questionSteps(context);
  const hasSteps = steps.length > 0;
  switch (kind) {
    case "STEP_OUTPUT": {
      const candidates = steps.filter((step) => step < last);
      if (candidates.length === 0) return undefined;
      const step = choose.pick(candidates);
      return finishPlan(context, kind, { t: "row", row: rows[step]! }, rowDistractors(context, step), { step }, step);
    }
    case "FINAL_OUTPUT": {
      if (last < context.firstHidden) return undefined;
      return finishPlan(context, kind, { t: "row", row: rows[last]! }, rowDistractors(context, last, 1), { step: last }, last);
    }
    case "PREVIOUS_STEP": {
      const step = last - 1;
      if (step < Math.max(1, context.firstHidden)) return undefined;
      return finishPlan(context, kind, { t: "row", row: rows[step]! }, rowDistractors(context, step), { step }, last);
    }
    case "STEPS_TO_COMPLETE":
      return finishPlan(context, kind, { t: "count", n: last }, countDistractors(last, 1), {}, last);
    case "REMAINING_STEP_COUNT": {
      const candidates = range(1, last - 1);
      if (candidates.length === 0) return undefined;
      const step = choose.pick(candidates);
      return finishPlan(context, kind, { t: "count", n: last - step }, countDistractors(last - step, 0), { step }, last);
    }
    case "STEP_NUMBER": {
      const candidates = steps.filter((step) => rows.filter((row) => row.join(" ") === rows[step]!.join(" ")).length === 1);
      if (candidates.length === 0) return undefined;
      const step = choose.pick(candidates);
      const others = choose.shuffle(range(1, Math.max(last, 4)).filter((n) => n !== step)).map((n) => ({ t: "step", n }) as const);
      return finishPlan(context, kind, { t: "step", n: step }, others, { step }, step);
    }
    case "MISSING_STEP": {
      if (context.format !== "NEW_INPUT") return undefined;
      const candidates = range(2, last - 1);
      if (candidates.length === 0) return undefined;
      const step = choose.pick(candidates);
      const distractors = [
        ...nearMisses(rows[step]!, choose).slice(0, 2),
        { t: "row", row: rows[step - 1]! } as const,
        { t: "row", row: rows[step + 1]! } as const,
        ...nearMisses(rows[step]!, choose),
      ];
      return finishPlan(context, kind, { t: "row", row: rows[step]! }, distractors, { step }, step + 1);
    }
    case "PARTIAL_STEP_FORWARD": {
      const alternate = context.alternate;
      if (context.format !== "NEW_INPUT" || !alternate) return undefined;
      const altRows = alternate.rows;
      const altLast = altRows.length - 1;
      const distractors = [
        { t: "row", row: altRows[altLast - 1]! } as const,
        ...nearMisses(altRows[altLast]!, choose),
      ];
      return finishPlan(context, kind, { t: "row", row: altRows[altLast]! }, distractors, { given: alternate.given }, 0);
    }
    case "ELEMENT_AT_POSITION": {
      if (!hasSteps) return undefined;
      const step = choose.pick(steps);
      const row = rows[step]!;
      const side: IopSide = choose.int(2) === 0 ? "L" : "R";
      const position = 2 + choose.int(Math.max(1, row.length - 3));
      const at = (n: number, s: IopSide) => row[indexFrom(s, n, row.length)];
      const answer = at(position, side)!;
      const other: IopSide = side === "L" ? "R" : "L";
      const distractors = [at(position + 1, side), at(position - 1, side), at(position, other), at(position + 2, side), at(position - 2, side)]
        .filter((token): token is string => token !== undefined)
        .map((token) => ({ t: "token", token }) as const);
      return finishPlan(context, kind, { t: "token", token: answer }, distractors, { step, side, position }, step);
    }
    case "RELATIVE_ELEMENT": {
      if (!hasSteps) return undefined;
      const step = choose.pick(steps);
      const row = rows[step]!;
      const side: IopSide = choose.int(2) === 0 ? "L" : "R";
      const position = 2 + choose.int(Math.max(1, row.length - 3));
      const anchorIndex = indexFrom(side, position, row.length);
      const direction: IopSide = choose.int(2) === 0 ? "L" : "R";
      const sign = direction === "L" ? -1 : 1;
      const offsets = [1, 2, 3].filter((d) => row[anchorIndex + sign * d] !== undefined);
      if (offsets.length === 0) return undefined;
      const offset = choose.pick(offsets);
      const answer = row[anchorIndex + sign * offset]!;
      const distractors = [
        row[anchorIndex - sign * offset],
        row[anchorIndex + sign * (offset + 1)],
        row[anchorIndex + sign * (offset - 1)],
        row[anchorIndex - sign * (offset + 1)],
        row[anchorIndex + sign * (offset + 2)],
        row[indexFrom(side === "L" ? "R" : "L", position, row.length) + sign * offset],
      ]
        .filter((token): token is string => token !== undefined)
        .map((token) => ({ t: "token", token }) as const);
      return finishPlan(
        context,
        kind,
        { t: "token", token: answer },
        distractors,
        { step, side, position, direction, offset },
        step,
      );
    }
    case "POSITION_OF_ELEMENT": {
      if (!hasSteps) return undefined;
      const step = choose.pick(steps);
      const row = rows[step]!;
      const indices = range(1, row.length - 2).filter((index) => uniqueIn(row, row[index]!));
      if (indices.length === 0) return undefined;
      const index = choose.pick(indices);
      const side: IopSide = choose.int(2) === 0 ? "L" : "R";
      const other: IopSide = side === "L" ? "R" : "L";
      const position = side === "L" ? index + 1 : row.length - index;
      const distractors: Value[] = [
        { t: "pos", side, n: position + 1 },
        { t: "pos", side: other, n: position },
        { t: "pos", side, n: position - 1 },
        { t: "pos", side, n: position + 2 },
      ].filter((value) => value.t === "pos" && value.n >= 1 && value.n <= row.length) as Value[];
      return finishPlan(context, kind, { t: "pos", side, n: position }, distractors, { step, side, element: row[index]! }, step);
    }
    case "ELEMENTS_BETWEEN": {
      if (!hasSteps) return undefined;
      const step = choose.pick(steps);
      const row = rows[step]!;
      const pairs: Array<[number, number]> = [];
      for (let a = 0; a < row.length; a += 1) {
        for (let b = a + 2; b < row.length; b += 1) {
          if (uniqueIn(row, row[a]!) && uniqueIn(row, row[b]!)) pairs.push([a, b]);
        }
      }
      if (pairs.length === 0) return undefined;
      const [a, b] = choose.pick(pairs);
      const [first, second] = choose.int(2) === 0 ? [a, b] : [b, a];
      const count = b - a - 1;
      return finishPlan(context, kind, { t: "count", n: count }, countDistractors(count, 0), { step, first: row[first]!, second: row[second]! }, step);
    }
    case "NUMBER_SUM": {
      const candidates: Array<[number, number, number]> = [];
      for (const step of steps) {
        const row = rows[step]!;
        for (let p1 = 1; p1 <= Math.min(4, row.length); p1 += 1) {
          for (let p2 = 1; p2 <= Math.min(4, row.length); p2 += 1) {
            const i1 = p1 - 1;
            const i2 = row.length - p2;
            if (i1 === i2 || p1 === 1 && p2 === 1) continue;
            if (isNumberToken(row[i1]!) && isNumberToken(row[i2]!)) candidates.push([step, p1, p2]);
          }
        }
      }
      if (candidates.length === 0) return undefined;
      const [step, p1, p2] = choose.pick(candidates);
      const row = rows[step]!;
      const value = (index: number) => (row[index] !== undefined && isNumberToken(row[index]!) ? Number(row[index]) : undefined);
      const i1 = p1 - 1;
      const i2 = row.length - p2;
      const sum = Number(row[i1]) + Number(row[i2]);
      const near: number[] = [];
      for (const [x, y] of [[i1 + 1, i2], [i1, i2 - 1], [i1 - 1, i2], [i1, i2 + 1], [row.length - p1, p2 - 1]] as const) {
        const vx = value(x);
        const vy = value(y);
        if (vx !== undefined && vy !== undefined && x !== y) near.push(vx + vy);
      }
      const distractors = [...near, sum + 10, sum - 10, sum + 1, sum - 1, sum + 9]
        .filter((n) => n > 0)
        .map((n) => ({ t: "num", text: String(n) }) as const);
      return finishPlan(context, kind, { t: "num", text: String(sum) }, distractors, { step, p1, p2 }, step);
    }
    case "STEP_VALUE_SUM":
      return undefined;
  }
}

// ---------------------------------------------------------------------------
// Box machine (QL008)
// ---------------------------------------------------------------------------

function boxNumbers(token: string): [number, number] {
  const match = token.match(/(\d+)\D+(\d+)/);
  if (!match) throw new Error(`Unreadable box ${token}`);
  return [Number(match[1]), Number(match[2])];
}

function boxDistractors(context: Context, step: number): Value[] {
  const boxes = context.rows[0]!.map(boxNumbers);
  const products = context.rows[1]!.map(boxNumbers);
  const combined = context.rows[2]!.map(Number);
  const row = (values: readonly string[]) => ({ t: "row", row: values }) as const;
  if (step === 1) {
    const straight = [0, 1, 2].map((i) => `(${boxes[i]![0] * boxes[i + 3]![0]},${boxes[i]![1] * boxes[i + 3]![1]})`);
    const flipped = products.map(([a, b]) => `(${b},${a})`);
    const mirror = [0, 1, 2].map((i) => `(${boxes[i]![0] * boxes[5 - i]![1]},${boxes[i]![1] * boxes[5 - i]![0]})`);
    return [row(straight), row(flipped), row(mirror), ...nearMisses(context.rows[1]!, context.choose)];
  }
  if (step === 2) {
    const parts = products.map(([a, b]) => {
      const two = a >= 10 ? a : b;
      const one = a >= 10 ? b : a;
      return { one, tens: Math.floor(two / 10), units: two % 10 };
    });
    const added = parts.map(({ one, tens, units }) => String(one + tens + units));
    const reversed = parts.map(({ one, tens, units }) => String(one - tens + units));
    const shifted = combined.map((value, index) => String(index === 1 ? value + 1 : value));
    return [row(added), row(reversed), row(shifted), ...nearMisses(context.rows[2]!, context.choose)];
  }
  const [c0, c1, c2] = combined as [number, number, number];
  const inverse = [(c0 / c1).toFixed(2), (c1 / c2).toFixed(2)];
  const wrongPairs = [(c2 / c0).toFixed(2), (c2 / c1).toFixed(2)];
  const swapped = [...context.rows[3]!].reverse();
  return [row(inverse), row(swapped), row(wrongPairs), row([(c1 / c0 + 0.1).toFixed(2), (c2 / c1).toFixed(2)])];
}

function planBox(context: Context, kind: IopLearnerKind, step: number): Plan | undefined {
  const { rows } = context;
  if (kind === "STEP_OUTPUT") {
    return finishPlan(context, kind, { t: "row", row: rows[step]! }, boxDistractors(context, step), { step }, step);
  }
  if (kind === "FINAL_OUTPUT") {
    const answer = rows[4]![0]!;
    const [r1, r2] = rows[3]!.map(Number) as [number, number];
    const candidates = [(r1 + r2).toFixed(2), rows[3]![1]!, rows[3]![0]!, (Number(answer) + 0.5).toFixed(2), (Number(answer) + 1).toFixed(2)];
    return finishPlan(
      context,
      kind,
      { t: "num", text: answer },
      candidates.map((text) => ({ t: "num", text }) as const),
      { step: 4 },
      4,
    );
  }
  if (kind === "STEP_VALUE_SUM") {
    const values = step === 1 ? rows[1]!.flatMap(boxNumbers) : rows[2]!.map(Number);
    const sum = values.reduce((total, value) => total + value, 0);
    const candidates = [sum + 1, sum - 1, sum + 2, sum - 2, sum + 10].map((n) => ({ t: "num", text: String(n) }) as const);
    return finishPlan(context, kind, { t: "num", text: String(sum) }, context.choose.shuffle(candidates), { step }, step);
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

function rowLine(language: IopLearnerLanguage, step: number, row: readonly string[]): string {
  return `${stepLabel(language, step)}: ${row.join(" ")}`;
}

function stepRef(language: IopLearnerLanguage, format: IopLearnerFormat, step: number): string {
  const isNew = format === "NEW_INPUT";
  if (language === "hi") return isNew ? `नए इनपुट के चरण ${step}` : `चरण ${step}`;
  if (language === "pa") return isNew ? `ਨਵੇਂ ਇਨਪੁੱਟ ਦੇ ਪੜਾਅ ${step}` : `ਪੜਾਅ ${step}`;
  return isNew ? `Step ${roman(step)} of the new input` : `Step ${roman(step)}`;
}

function forInput(language: IopLearnerLanguage, format: IopLearnerFormat): string {
  if (format !== "NEW_INPUT") return "";
  if (language === "hi") return "नए इनपुट के लिए ";
  if (language === "pa") return "ਨਵੇਂ ਇਨਪੁੱਟ ਲਈ ";
  return " for the new input";
}

function arrangementOf(language: IopLearnerLanguage, format: IopLearnerFormat): string {
  const isNew = format === "NEW_INPUT";
  if (language === "hi") return isNew ? "नए इनपुट की व्यवस्था" : "व्यवस्था";
  if (language === "pa") return isNew ? "ਨਵੇਂ ਇਨਪੁੱਟ ਦੀ ਤਰਤੀਬ" : "ਤਰਤੀਬ";
  return isNew ? "the arrangement of the new input" : "the arrangement";
}

function directionWord(language: IopLearnerLanguage, direction: IopSide): string {
  if (language === "hi") return direction === "L" ? "बाईं ओर" : "दाईं ओर";
  if (language === "pa") return direction === "L" ? "ਖੱਬੇ ਪਾਸੇ" : "ਸੱਜੇ ਪਾਸੇ";
  return direction === "L" ? "left" : "right";
}

function renderStem(context: Context, plan: Plan, language: IopLearnerLanguage): string {
  const { format, rows } = context;
  const p = plan.params;
  const step = Number(p.step ?? 0);
  const ref = () => stepRef(language, format, step);
  const box = isBoxMode(context.sourceModeId);
  switch (plan.kind) {
    case "STEP_OUTPUT":
      if (language === "hi") return `${forInput(language, format)}${stepLabel(language, step)} निम्नलिखित में से कौन-सा है?`;
      if (language === "pa") return `${forInput(language, format)}${stepLabel(language, step)} ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਹੈ?`;
      return `Which of the following is ${stepLabel(language, step)}${forInput(language, format)}?`;
    case "FINAL_OUTPUT":
      if (box) {
        if (language === "hi") return "नए इनपुट के अंतिम चरण में मान क्या है?";
        if (language === "pa") return "ਨਵੇਂ ਇਨਪੁੱਟ ਦੇ ਆਖਰੀ ਪੜਾਅ ਵਿੱਚ ਮੁੱਲ ਕੀ ਹੈ?";
        return "What is the value in the last step for the new input?";
      }
      if (language === "hi") return `${forInput(language, format)}अंतिम चरण निम्नलिखित में से कौन-सा है?`;
      if (language === "pa") return `${forInput(language, format)}ਆਖਰੀ ਪੜਾਅ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਹੈ?`;
      return `Which of the following is the last step${forInput(language, format)}?`;
    case "PREVIOUS_STEP":
      if (language === "hi") return `${forInput(language, format)}अंतिम चरण से ठीक पहले वाला चरण निम्नलिखित में से कौन-सा है?`;
      if (language === "pa") return `${forInput(language, format)}ਆਖਰੀ ਪੜਾਅ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਵਾਲਾ ਪੜਾਅ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਹੈ?`;
      return `Which of the following is the second last step${forInput(language, format)}?`;
    case "STEPS_TO_COMPLETE":
      if (language === "hi") return `${arrangementOf(language, format)} पूरी करने के लिए कितने चरण चाहिए?`;
      if (language === "pa") return `${arrangementOf(language, format)} ਪੂਰੀ ਕਰਨ ਲਈ ਕਿੰਨੇ ਪੜਾਅ ਲੱਗਦੇ ਹਨ?`;
      return `How many steps are needed to complete ${arrangementOf(language, format)}?`;
    case "REMAINING_STEP_COUNT":
      if (language === "hi") return `${arrangementOf(language, format)} पूरी करने के लिए चरण ${step} के बाद और कितने चरण चाहिए?`;
      if (language === "pa") return `${arrangementOf(language, format)} ਪੂਰੀ ਕਰਨ ਲਈ ਪੜਾਅ ${step} ਤੋਂ ਬਾਅਦ ਹੋਰ ਕਿੰਨੇ ਪੜਾਅ ਲੱਗਦੇ ਹਨ?`;
      return `After Step ${roman(step)}, how many more steps are needed to complete ${arrangementOf(language, format)}?`;
    case "STEP_NUMBER": {
      const row = rows[step]!.join(" ");
      const isNew = format === "NEW_INPUT";
      if (language === "hi") return `निम्नलिखित व्यवस्था पर विचार कीजिए:\n${row}\nयह ${isNew ? "नए इनपुट के " : ""}किस चरण में आती है?`;
      if (language === "pa") return `ਹੇਠ ਲਿਖੀ ਤਰਤੀਬ 'ਤੇ ਵਿਚਾਰ ਕਰੋ:\n${row}\nਇਹ ${isNew ? "ਨਵੇਂ ਇਨਪੁੱਟ ਦੇ " : ""}ਕਿਸ ਪੜਾਅ ਵਿੱਚ ਆਉਂਦੀ ਹੈ?`;
      return `Consider the following arrangement:\n${row}\nIn which step${isNew ? " of the new input" : ""} does it appear?`;
    }
    case "MISSING_STEP": {
      const before = rowLine(language, step - 1, rows[step - 1]!);
      const after = rowLine(language, step + 1, rows[step + 1]!);
      if (language === "hi") return `नए इनपुट के दो चरण इस प्रकार हैं:\n${before}\n${after}\nचरण ${step} निम्नलिखित में से कौन-सा है?`;
      if (language === "pa") return `ਨਵੇਂ ਇਨਪੁੱਟ ਦੇ ਦੋ ਪੜਾਅ ਇਸ ਪ੍ਰਕਾਰ ਹਨ:\n${before}\n${after}\nਪੜਾਅ ${step} ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਹੈ?`;
      return `Two steps of the new input are as follows:\n${before}\n${after}\nWhich of the following is Step ${roman(step)}?`;
    }
    case "PARTIAL_STEP_FORWARD": {
      const given = Number(p.given);
      const line = rowLine(language, given, context.alternate!.rows[given]!);
      if (language === "hi") return `किसी अन्य इनपुट का चरण ${given} इस प्रकार है:\n${line}\nउसी नियम के अनुसार, उसका अंतिम चरण निम्नलिखित में से कौन-सा होगा?`;
      if (language === "pa") return `ਕਿਸੇ ਹੋਰ ਇਨਪੁੱਟ ਦਾ ਪੜਾਅ ${given} ਇਸ ਪ੍ਰਕਾਰ ਹੈ:\n${line}\nਉਸੇ ਨਿਯਮ ਅਨੁਸਾਰ, ਉਸਦਾ ਆਖਰੀ ਪੜਾਅ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਹੋਵੇਗਾ?`;
      return `Step ${roman(given)} of another input is as follows:\n${line}\nFollowing the same rule, which of the following will be its last step?`;
    }
    case "ELEMENT_AT_POSITION": {
      const end = endWord(language, p.side as IopSide);
      const n = Number(p.position);
      if (language === "hi") return `${ref()} में ${end} से ${ordinal(language, n)} तत्व कौन-सा है?`;
      if (language === "pa") return `${ref()} ਵਿੱਚ ${end} ਤੋਂ ${ordinal(language, n)} ਤੱਤ ਕਿਹੜਾ ਹੈ?`;
      return `In ${ref()}, which element is ${ordinal(language, n)} from ${end}?`;
    }
    case "RELATIVE_ELEMENT": {
      const end = endWord(language, p.side as IopSide);
      const n = Number(p.position);
      const d = Number(p.offset);
      const dir = directionWord(language, p.direction as IopSide);
      if (language === "hi") return `${ref()} में ${end} से ${ordinal(language, n, true)} तत्व के ${dir} ${ordinal(language, d)} तत्व कौन-सा है?`;
      if (language === "pa") return `${ref()} ਵਿੱਚ ${end} ਤੋਂ ${ordinal(language, n, true)} ਤੱਤ ਦੇ ${dir} ${ordinal(language, d)} ਤੱਤ ਕਿਹੜਾ ਹੈ?`;
      return `In ${ref()}, which element is ${ordinal(language, d)} to the ${dir} of the element that is ${ordinal(language, n)} from ${end}?`;
    }
    case "POSITION_OF_ELEMENT": {
      const end = endWord(language, p.side as IopSide);
      const element = quote(String(p.element));
      if (language === "hi") return `${ref()} में ${end} से ${element} का स्थान क्या है?`;
      if (language === "pa") return `${ref()} ਵਿੱਚ ${end} ਤੋਂ ${element} ਦਾ ਸਥਾਨ ਕੀ ਹੈ?`;
      return `In ${ref()}, what is the position of ${element} from ${end}?`;
    }
    case "ELEMENTS_BETWEEN": {
      const a = quote(String(p.first));
      const b = quote(String(p.second));
      if (language === "hi") return `${ref()} में ${a} और ${b} के बीच कितने तत्व हैं?`;
      if (language === "pa") return `${ref()} ਵਿੱਚ ${a} ਅਤੇ ${b} ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ਤੱਤ ਹਨ?`;
      return `In ${ref()}, how many elements are there between ${a} and ${b}?`;
    }
    case "NUMBER_SUM": {
      const p1 = Number(p.p1);
      const p2 = Number(p.p2);
      if (language === "hi") return `${ref()} में ${endWord(language, "L")} से ${ordinal(language, p1, true)} और ${endWord(language, "R")} से ${ordinal(language, p2, true)} तत्व का योग क्या है?`;
      if (language === "pa") return `${ref()} ਵਿੱਚ ${endWord(language, "L")} ਤੋਂ ${ordinal(language, p1, true)} ਅਤੇ ${endWord(language, "R")} ਤੋਂ ${ordinal(language, p2, true)} ਤੱਤ ਦਾ ਜੋੜ ਕੀ ਹੈ?`;
      return `In ${ref()}, what is the sum of the element that is ${ordinal(language, p1)} from the left end and the element that is ${ordinal(language, p2)} from the right end?`;
    }
    case "STEP_VALUE_SUM":
      if (language === "hi") return `नए इनपुट के चरण ${step} की सभी संख्याओं का योग क्या है?`;
      if (language === "pa") return `ਨਵੇਂ ਇਨਪੁੱਟ ਦੇ ਪੜਾਅ ${step} ਦੀਆਂ ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ ਕੀ ਹੈ?`;
      return `What is the sum of all the numbers in Step ${roman(step)} for the new input?`;
  }
}

function countingList(row: readonly string[], side: IopSide, upTo: number): string {
  const ordered = side === "L" ? row : [...row].reverse();
  return ordered
    .slice(0, upTo)
    .map((token, index) => `${token} (${index + 1})`)
    .join(", ");
}

function countingLine(language: IopLearnerLanguage, step: number, side: IopSide, list: string): string {
  const end = endWord(language, side);
  if (language === "hi") return `चरण ${step} में ${end} से गिनने पर: ${list}।`;
  if (language === "pa") return `ਪੜਾਅ ${step} ਵਿੱਚ ${end} ਤੋਂ ਗਿਣਨ 'ਤੇ: ${list}।`;
  return `Counting from ${end} in Step ${roman(step)}: ${list}.`;
}

function lastStepReason(language: IopLearnerLanguage, sourceModeId: string, last: number): string {
  if (sourceModeId.startsWith("QL006_") || isBoxMode(sourceModeId)) {
    if (language === "hi") return `चरण ${last} नियम की अंतिम क्रिया है, इसलिए यही अंतिम चरण है।`;
    if (language === "pa") return `ਪੜਾਅ ${last} ਨਿਯਮ ਦੀ ਆਖਰੀ ਕਿਰਿਆ ਹੈ, ਇਸ ਲਈ ਇਹੀ ਆਖਰੀ ਪੜਾਅ ਹੈ।`;
    return `Step ${roman(last)} is the last operation of the rule, so it is the last step.`;
  }
  if (!isSelectAndPlace(sourceModeId)) {
    if (language === "hi") return `चरण ${last} के बाद नियम के लिए कोई तत्व नहीं बचता, इसलिए यही अंतिम चरण है।`;
    if (language === "pa") return `ਪੜਾਅ ${last} ਤੋਂ ਬਾਅਦ ਨਿਯਮ ਲਈ ਕੋਈ ਤੱਤ ਨਹੀਂ ਬਚਦਾ, ਇਸ ਲਈ ਇਹੀ ਆਖਰੀ ਪੜਾਅ ਹੈ।`;
    return `After Step ${roman(last)} nothing is left for the rule to use, so it is the last step.`;
  }
  if (language === "hi") return `चरण ${last} के बाद हर तत्व अपने स्थान पर है, इसलिए यही अंतिम चरण है।`;
  if (language === "pa") return `ਪੜਾਅ ${last} ਤੋਂ ਬਾਅਦ ਹਰ ਤੱਤ ਆਪਣੀ ਥਾਂ 'ਤੇ ਹੈ, ਇਸ ਲਈ ਇਹੀ ਆਖਰੀ ਪੜਾਅ ਹੈ।`;
  return `After Step ${roman(last)} every element is in its place, so it is the last step.`;
}

function boxWorking(language: IopLearnerLanguage, rows: Rows, through: number): string[] {
  const lines: string[] = [];
  lines.push(language === "hi" ? "नए खानों पर यही नियम लगाने पर:" : language === "pa" ? "ਨਵੇਂ ਖਾਨਿਆਂ 'ਤੇ ਇਹੀ ਨਿਯਮ ਲਾਉਣ 'ਤੇ:" : "Applying the rule to the new boxes:");
  const boxes = rows[0]!.map(boxNumbers);
  const products = rows[1]!.map(boxNumbers);
  const boxesWord = language === "hi" ? "खाने" : language === "pa" ? "ਖਾਨੇ" : "Boxes";
  const andWord = language === "hi" ? "और" : language === "pa" ? "ਅਤੇ" : "and";
  for (let i = 0; i < 3; i += 1) {
    const [a1, b1] = boxes[i]!;
    const [a4, b4] = boxes[i + 3]!;
    lines.push(`${boxesWord} ${i + 1} ${andWord} ${i + 4}: ${a1} × ${b4} = ${a1 * b4}, ${b1} × ${a4} = ${b1 * a4}`);
  }
  lines.push(rowLine(language, 1, rows[1]!));
  if (through < 2) return lines;
  for (const [a, b] of products) {
    const two = a >= 10 ? a : b;
    const one = a >= 10 ? b : a;
    lines.push(`(${a},${b}): ${one} + ${Math.floor(two / 10)} − ${two % 10} = ${one + Math.floor(two / 10) - (two % 10)}`);
  }
  lines.push(rowLine(language, 2, rows[2]!));
  if (through < 3) return lines;
  const combined = rows[2]!;
  lines.push(`${combined[1]} ÷ ${combined[0]} = ${rows[3]![0]}, ${combined[2]} ÷ ${combined[1]} = ${rows[3]![1]}`);
  lines.push(rowLine(language, 3, rows[3]!));
  if (through < 4) return lines;
  const [r1, r2] = rows[3]!;
  const [big, small] = Number(r1) >= Number(r2) ? [r1, r2] : [r2, r1];
  lines.push(`${big} − ${small} = ${rows[4]![0]}`);
  lines.push(rowLine(language, 4, rows[4]!));
  return lines;
}

function lineWorking(context: Context, language: IopLearnerLanguage, through: number): string[] {
  const { rows, format, shown } = context;
  if (through <= 0) return [];
  if (format === "NEW_INPUT") {
    const header = language === "hi" ? "नए इनपुट पर यही नियम लगाने पर:" : language === "pa" ? "ਨਵੇਂ ਇਨਪੁੱਟ 'ਤੇ ਇਹੀ ਨਿਯਮ ਲਾਉਣ 'ਤੇ:" : "Applying the rule to the new input:";
    return [header, `${inputLabel(language)}: ${rows[0]!.join(" ")}`, ...range(1, through).map((step) => rowLine(language, step, rows[step]!))];
  }
  if (through <= shown) {
    const header = language === "hi" ? "दिए गए चरणों से:" : language === "pa" ? "ਦਿੱਤੇ ਗਏ ਪੜਾਵਾਂ ਤੋਂ:" : "From the given steps:";
    return [header, rowLine(language, through, rows[through]!)];
  }
  const header = language === "hi"
    ? `चरण ${shown} से आगे जारी रखने पर:`
    : language === "pa"
      ? `ਪੜਾਅ ${shown} ਤੋਂ ਅੱਗੇ ਜਾਰੀ ਰੱਖਣ 'ਤੇ:`
      : `Continuing from Step ${roman(shown)}:`;
  return [header, ...range(shown + 1, through).map((step) => rowLine(language, step, rows[step]!))];
}

function renderWorking(context: Context, plan: Plan, language: IopLearnerLanguage): string[] {
  const { rows, last, sourceModeId } = context;
  const p = plan.params;
  const step = Number(p.step ?? 0);
  const box = isBoxMode(sourceModeId);
  const lines = box ? boxWorking(language, rows, plan.through) : lineWorking(context, language, plan.through);
  switch (plan.kind) {
    case "STEP_OUTPUT":
      break;
    case "FINAL_OUTPUT":
    case "STEPS_TO_COMPLETE":
      lines.push(lastStepReason(language, sourceModeId, last));
      break;
    case "PREVIOUS_STEP":
      lines.push(lastStepReason(language, sourceModeId, last));
      if (language === "hi") lines.push(`इसलिए अंतिम चरण से ठीक पहले वाला चरण, चरण ${last - 1} है।`);
      else if (language === "pa") lines.push(`ਇਸ ਲਈ ਆਖਰੀ ਪੜਾਅ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਵਾਲਾ ਪੜਾਅ, ਪੜਾਅ ${last - 1} ਹੈ।`);
      else lines.push(`So, the step just before the last step is Step ${roman(last - 1)}.`);
      break;
    case "REMAINING_STEP_COUNT":
      lines.push(lastStepReason(language, sourceModeId, last));
      if (language === "hi") lines.push(`इसलिए चरण ${step} के बाद ${last} − ${step} = ${last - step} और चरण चाहिए।`);
      else if (language === "pa") lines.push(`ਇਸ ਲਈ ਪੜਾਅ ${step} ਤੋਂ ਬਾਅਦ ${last} − ${step} = ${last - step} ਹੋਰ ਪੜਾਅ ਲੱਗਦੇ ਹਨ।`);
      else lines.push(`So, after Step ${roman(step)}, ${last} − ${step} = ${last - step} more steps are needed.`);
      break;
    case "STEP_NUMBER":
      if (language === "hi") lines.push(`दी गई व्यवस्था ऊपर के चरण ${step} से मेल खाती है।`);
      else if (language === "pa") lines.push(`ਦਿੱਤੀ ਗਈ ਤਰਤੀਬ ਉੱਪਰਲੇ ਪੜਾਅ ${step} ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਹੈ।`);
      else lines.push(`The given arrangement matches Step ${roman(step)} above.`);
      break;
    case "MISSING_STEP":
      if (language === "hi") lines.push(`चरण ${step - 1} पर नियम एक बार लगाने से चरण ${step} मिलता है, और फिर एक बार लगाने से दिया गया चरण ${step + 1} मिलता है।`);
      else if (language === "pa") lines.push(`ਪੜਾਅ ${step - 1} 'ਤੇ ਨਿਯਮ ਇੱਕ ਵਾਰ ਲਾਉਣ ਨਾਲ ਪੜਾਅ ${step} ਮਿਲਦਾ ਹੈ, ਅਤੇ ਫਿਰ ਇੱਕ ਵਾਰ ਲਾਉਣ ਨਾਲ ਦਿੱਤਾ ਗਿਆ ਪੜਾਅ ${step + 1} ਮਿਲਦਾ ਹੈ।`);
      else lines.push(`Applying the rule once to Step ${roman(step - 1)} gives Step ${roman(step)}, and applying it once more gives the given Step ${roman(step + 1)}.`);
      break;
    case "PARTIAL_STEP_FORWARD": {
      const alternate = context.alternate!;
      const given = alternate.given;
      const altLast = alternate.rows.length - 1;
      if (language === "hi") lines.push(`दिए गए चरण ${given} से यही नियम लगाने पर:`);
      else if (language === "pa") lines.push(`ਦਿੱਤੇ ਗਏ ਪੜਾਅ ${given} ਤੋਂ ਇਹੀ ਨਿਯਮ ਲਾਉਣ 'ਤੇ:`);
      else lines.push(`Applying the same rule from the given Step ${roman(given)}:`);
      for (const index of range(given + 1, altLast)) lines.push(rowLine(language, index, alternate.rows[index]!));
      lines.push(lastStepReason(language, sourceModeId, altLast));
      break;
    }
    case "ELEMENT_AT_POSITION": {
      const side = p.side as IopSide;
      lines.push(countingLine(language, step, side, countingList(rows[step]!, side, Number(p.position))));
      break;
    }
    case "RELATIVE_ELEMENT": {
      const side = p.side as IopSide;
      const row = rows[step]!;
      const n = Number(p.position);
      const offset = Number(p.offset);
      const direction = p.direction as IopSide;
      const anchorIndex = indexFrom(side, n, row.length);
      const anchor = quote(row[anchorIndex]!);
      const target = quote(row[anchorIndex + (direction === "L" ? -offset : offset)]!);
      const dir = directionWord(language, direction);
      const end = endWord(language, side);
      lines.push(countingLine(language, step, side, countingList(row, side, n)));
      if (language === "hi") lines.push(`${end} से ${ordinal(language, n)} तत्व ${anchor} है। ${anchor} से ${dir} ${offset} स्थान चलने पर ${target} मिलता है।`);
      else if (language === "pa") lines.push(`${end} ਤੋਂ ${ordinal(language, n)} ਤੱਤ ${anchor} ਹੈ। ${anchor} ਤੋਂ ${dir} ${offset} ਥਾਂ ਜਾਣ 'ਤੇ ${target} ਮਿਲਦਾ ਹੈ।`);
      else lines.push(`The element ${ordinal(language, n)} from ${end} is ${anchor}. Moving ${offset} ${offset === 1 ? "place" : "places"} to the ${dir} of ${anchor} gives ${target}.`);
      break;
    }
    case "POSITION_OF_ELEMENT": {
      const side = p.side as IopSide;
      const answer = plan.answer.t === "pos" ? plan.answer.n : 0;
      lines.push(countingLine(language, step, side, countingList(rows[step]!, side, answer)));
      break;
    }
    case "ELEMENTS_BETWEEN": {
      const row = rows[step]!;
      const a = row.indexOf(String(p.first));
      const b = row.indexOf(String(p.second));
      const between = row.slice(Math.min(a, b) + 1, Math.max(a, b));
      const count = between.length;
      const first = quote(String(p.first));
      const second = quote(String(p.second));
      if (language === "hi") lines.push(`चरण ${step} में ${first} और ${second} के बीच ये तत्व हैं: ${between.join(", ")}, यानी ${count} तत्व।`);
      else if (language === "pa") lines.push(`ਪੜਾਅ ${step} ਵਿੱਚ ${first} ਅਤੇ ${second} ਦੇ ਵਿਚਕਾਰ ਇਹ ਤੱਤ ਹਨ: ${between.join(", ")}, ਭਾਵ ${count} ਤੱਤ।`);
      else lines.push(`In Step ${roman(step)}, the elements between ${first} and ${second} are ${between.join(", ")}, that is ${count} ${count === 1 ? "element" : "elements"}.`);
      break;
    }
    case "NUMBER_SUM": {
      const row = rows[step]!;
      const p1 = Number(p.p1);
      const p2 = Number(p.p2);
      const x = row[p1 - 1]!;
      const y = row[row.length - p2]!;
      const sum = Number(x) + Number(y);
      if (language === "hi") lines.push(`चरण ${step} में ${endWord(language, "L")} से ${ordinal(language, p1)} तत्व ${x} है और ${endWord(language, "R")} से ${ordinal(language, p2)} तत्व ${y} है, इसलिए योग ${x} + ${y} = ${sum} है।`);
      else if (language === "pa") lines.push(`ਪੜਾਅ ${step} ਵਿੱਚ ${endWord(language, "L")} ਤੋਂ ${ordinal(language, p1)} ਤੱਤ ${x} ਹੈ ਅਤੇ ${endWord(language, "R")} ਤੋਂ ${ordinal(language, p2)} ਤੱਤ ${y} ਹੈ, ਇਸ ਲਈ ਜੋੜ ${x} + ${y} = ${sum} ਹੈ।`);
      else lines.push(`In Step ${roman(step)}, the element ${ordinal(language, p1)} from the left end is ${x} and the element ${ordinal(language, p2)} from the right end is ${y}, so the sum is ${x} + ${y} = ${sum}.`);
      break;
    }
    case "STEP_VALUE_SUM": {
      const values = step === 1 ? rows[1]!.flatMap(boxNumbers) : rows[2]!.map(Number);
      const sum = values.reduce((total, value) => total + value, 0);
      const expression = values.join(" + ");
      if (language === "hi") lines.push(`चरण ${step} की सभी संख्याओं का योग ${expression} = ${sum} है।`);
      else if (language === "pa") lines.push(`ਪੜਾਅ ${step} ਦੀਆਂ ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ ${expression} = ${sum} ਹੈ।`);
      else lines.push(`The sum of all the numbers in Step ${roman(step)} is ${expression} = ${sum}.`);
      break;
    }
  }
  return lines;
}

// ---------------------------------------------------------------------------
// Public builder
// ---------------------------------------------------------------------------

export type IopLearnerSource = Readonly<{
  qlId: string;
  sourceModeId: string;
  seed: string;
  demonstration: IopEnglishTrace;
  target: IopEnglishTrace;
  /** Another input under the same rule, for "Step II of another input" questions. */
  alternate?: IopEnglishTrace;
}>;

export type IopLearnerQuestion = Readonly<{
  order: number;
  kind: IopLearnerKind;
  stem: string;
  options: readonly string[];
  answerIndex: number;
  answer: string;
  rule: string;
  working: string;
  explanation: string;
  params: Readonly<Record<string, number | string>>;
}>;

export type IopLearnerSet = Readonly<{
  format: IopLearnerFormat;
  language: IopLearnerLanguage;
  directions: string;
  sharedPrompt: string;
  rule: string;
  /** The trace the questions are about, as printed (boxes written as pairs). */
  rows: readonly (readonly string[])[];
  shownSteps: number;
  questions: readonly IopLearnerQuestion[];
}>;

function displayToken(token: string): string {
  const box = token.match(/^[BG]\d[[(](\d+),(\d+)[\])]$/);
  return box ? `(${box[1]},${box[2]})` : token;
}

export function displayIopTrace(trace: IopEnglishTrace): string[][] {
  return [trace.input.map(displayToken), ...trace.steps.map((row) => row.map(displayToken))];
}

const LINE_SLOTS_NEW: readonly (readonly IopLearnerKind[])[] = [
  ["STEP_OUTPUT", "STEP_NUMBER"],
  ["ELEMENT_AT_POSITION", "RELATIVE_ELEMENT"],
  ["POSITION_OF_ELEMENT", "ELEMENTS_BETWEEN", "NUMBER_SUM"],
  ["FINAL_OUTPUT", "PREVIOUS_STEP", "MISSING_STEP"],
  ["STEPS_TO_COMPLETE", "REMAINING_STEP_COUNT", "PARTIAL_STEP_FORWARD"],
];
const LINE_SLOTS_PARTIAL: readonly (readonly IopLearnerKind[])[] = [
  ["STEP_OUTPUT", "STEP_NUMBER"],
  ["ELEMENT_AT_POSITION", "RELATIVE_ELEMENT"],
  ["POSITION_OF_ELEMENT", "ELEMENTS_BETWEEN", "NUMBER_SUM"],
  ["FINAL_OUTPUT", "PREVIOUS_STEP"],
  ["STEPS_TO_COMPLETE", "REMAINING_STEP_COUNT"],
];
const PARTIAL_ONLY_EXCLUDED: ReadonlySet<IopLearnerKind> = new Set(["MISSING_STEP", "PARTIAL_STEP_FORWARD"]);

function chooseFormat(source: IopLearnerSource, rows: Rows, choose: Chooser, onlyKind?: IopLearnerKind): { format: IopLearnerFormat; shown: number } {
  const wantsPartial = choose.int(100) < 35;
  if (!wantsPartial || !isSelectAndPlace(source.sourceModeId)) return { format: "NEW_INPUT", shown: 0 };
  if (onlyKind && (PARTIAL_ONLY_EXCLUDED.has(onlyKind) || onlyKind === "STEP_VALUE_SUM")) return { format: "NEW_INPUT", shown: 0 };
  const last = rows.length - 1;
  const steps = rows.slice(1);
  for (const shown of [2, 3]) {
    if (shown > last - 2) break;
    if (iopPartialTraceIsUnambiguous(rows[0]!, steps, shown)) return { format: "SAME_INPUT", shown };
  }
  return { format: "NEW_INPUT", shown: 0 };
}

function alternateFor(source: IopLearnerSource): { rows: Rows; given: number } | undefined {
  if (!source.alternate || !isSelectAndPlace(source.sourceModeId)) return undefined;
  const rows = displayIopTrace(source.alternate);
  const last = rows.length - 1;
  const given = 2;
  if (given > last - 2) return undefined;
  if (!iopStudentReadingsAgree(source.sourceModeId, rows[0]!, rows.slice(1))) return undefined;
  // A student given only Step II must reach the same last step by applying the rule to it.
  for (const convention of ["engine", "visible"] as const) {
    if (convention === "visible" && !source.sourceModeId.startsWith("QL004_")) continue;
    try {
      const continued = solveIopStudentTrace(source.sourceModeId, rows[given]!, convention);
      const final = continued.length > 0 ? continued[continued.length - 1]! : rows[given]!;
      if (final.join(" ") !== rows[last]!.join(" ")) return undefined;
    } catch {
      return undefined;
    }
  }
  return { rows, given };
}

function sharedPromptFor(context: Context, language: IopLearnerLanguage, demonstration: Rows): string {
  const shape = machineShape(context.sourceModeId);
  const head = directions(language, shape, context.format);
  if (context.format === "SAME_INPUT") {
    const shownLines = range(1, context.shown).map((step) => rowLine(language, step, context.rows[step]!));
    return [
      head,
      "",
      `${inputLabel(language)}: ${context.rows[0]!.join(" ")}`,
      ...shownLines,
      andSoOn(language),
      "",
      sameInputLead(language),
    ].join("\n");
  }
  const demoLast = demonstration.length - 1;
  return [
    head,
    "",
    `${inputLabel(language)}: ${demonstration[0]!.join(" ")}`,
    ...range(1, demoLast).map((step) => rowLine(language, step, demonstration[step]!)),
    lastStepNote(language, demoLast),
    "",
    newInputLead(language),
    "",
    `${newInputLabel(language)}: ${context.rows[0]!.join(" ")}`,
  ].join("\n");
}

/**
 * Build one exam-style set. Returns undefined when the machine trace cannot be
 * printed fairly (for example, when two readings of an alternating rule give
 * different steps), so the caller should try another seed.
 */
export function buildIopLearnerSet(
  source: IopLearnerSource,
  language: IopLearnerLanguage,
  options: Readonly<{ onlyKind?: IopLearnerKind; questionCount?: number }> = {},
): IopLearnerSet | undefined {
  const demonstration = displayIopTrace(source.demonstration);
  const rows = displayIopTrace(source.target);
  if (!iopStudentReadingsAgree(source.sourceModeId, rows[0]!, rows.slice(1))) return undefined;
  const choose = new Chooser(`${source.seed}|${source.sourceModeId}|LEARNER-V2`);
  const { format, shown } = chooseFormat(source, rows, choose, options.onlyKind);
  if (format === "NEW_INPUT" && !iopStudentReadingsAgree(source.sourceModeId, demonstration[0]!, demonstration.slice(1))) return undefined;
  const supported = iopLearnerKindsFor(source.sourceModeId);
  if (options.onlyKind && !supported.includes(options.onlyKind)) return undefined;

  const context: Context = {
    sourceModeId: source.sourceModeId,
    format,
    rows,
    last: rows.length - 1,
    shown,
    firstHidden: format === "SAME_INPUT" ? shown + 1 : 1,
    alternate: alternateFor(source),
    choose,
  };

  const plans: Plan[] = [];
  const box = isBoxMode(source.sourceModeId);
  const wanted = options.questionCount ?? IOP_LEARNER_QUESTIONS_PER_SET;
  const seenStems = new Set<string>();
  const add = (plan: Plan | undefined) => {
    if (!plan) return;
    const key = `${plan.kind}|${JSON.stringify(plan.params)}`;
    if (seenStems.has(key)) return;
    seenStems.add(key);
    plans.push(plan);
  };

  if (box) {
    const boxSlots: Array<[IopLearnerKind, number]> = [
      ["STEP_OUTPUT", 1],
      choose.int(2) === 0 ? ["STEP_OUTPUT", 2] : ["STEP_VALUE_SUM", 1],
      ["STEP_VALUE_SUM", 2],
      ["STEP_OUTPUT", 3],
      ["FINAL_OUTPUT", 4],
    ];
    const slots = options.onlyKind
      ? ([["STEP_OUTPUT", 1], ["STEP_OUTPUT", 2], ["STEP_OUTPUT", 3], ["STEP_VALUE_SUM", 1], ["STEP_VALUE_SUM", 2], ["FINAL_OUTPUT", 4]] as Array<[IopLearnerKind, number]>)
          .filter(([kind]) => kind === options.onlyKind)
      : boxSlots;
    for (const [kind, step] of slots) add(planBox(context, kind, step));
  } else if (options.onlyKind) {
    for (let attempt = 0; attempt < 6 && plans.length < Math.min(wanted, 2); attempt += 1) add(planLine(context, options.onlyKind));
  } else {
    const slots = format === "SAME_INPUT" ? LINE_SLOTS_PARTIAL : LINE_SLOTS_NEW;
    for (const slot of slots) {
      const available = choose.shuffle(slot.filter((kind) => supported.includes(kind)));
      for (const kind of available) {
        const before = plans.length;
        add(planLine(context, kind));
        if (plans.length > before) break;
      }
    }
  }

  // When fewer questions are wanted than the set holds, drop random slots (keeping
  // exam order) so every question form gets a fair share of short batches.
  const keep = new Set(choose.shuffle(range(0, plans.length - 1)).slice(0, wanted));
  const selected = plans.filter((_, index) => keep.has(index));
  if (selected.length === 0) return undefined;
  if (!options.onlyKind && selected.length < Math.min(wanted, IOP_LEARNER_QUESTIONS_PER_SET)) return undefined;

  const rule = ruleText(language, source.sourceModeId);
  const questions = selected.map((plan, index): IopLearnerQuestion => {
    const stem = renderStem(context, plan, language);
    const optionTexts = plan.options.map((value) => renderValue(value, language));
    const answer = renderValue(plan.answer, language);
    const working = renderWorking(context, plan, language);
    const explanation = [`${ruleLead(language)}: ${rule}`, "", ...working, "", answerLine(language, answer)].join("\n");
    return {
      order: index + 1,
      kind: plan.kind,
      stem,
      options: optionTexts,
      answerIndex: plan.answerIndex,
      answer,
      rule,
      working: working.join("\n"),
      explanation,
      params: plan.params,
    };
  });

  return {
    format,
    language,
    directions: directions(language, machineShape(source.sourceModeId), format),
    sharedPrompt: sharedPromptFor(context, language, demonstration),
    rule,
    rows,
    shownSteps: shown,
    questions,
  };
}
