// An independent solver that works the way a student does: it reads only the
// printed input line and the rule, and writes the steps one by one. It shares
// no code with the machine engine, so it can be used to check what the engine
// printed and whether a printed question has exactly one reading.

export type IopStudentKey = "alpha" | "value" | "len" | "dsum";
export type IopStudentSelector = Readonly<{
  kind: "num" | "word";
  key: IopStudentKey;
  dir: "asc" | "desc";
  side: "L" | "R";
}>;
export type IopStudentSchedule = "single" | "blocked" | "simul" | "alt";
export type IopStudentSpec = Readonly<{ schedule: IopStudentSchedule; phases: readonly IopStudentSelector[] }>;

/**
 * How an alternating machine treats a turn whose element is already in place.
 * "engine": the turn is used up silently and the other kind goes next.
 * "visible": a student only sees the printed steps, so the same kind keeps its turn.
 * A caselet is fair only when both readings print the same steps.
 */
export type IopAlternationConvention = "engine" | "visible";

const isNum = (token: string) => /^\d+$/.test(token);

function keyOf(token: string, key: IopStudentKey): number | string {
  if (key === "alpha") return token;
  if (key === "value") return Number(token);
  if (key === "len") return token.length;
  return [...token].reduce((sum, digit) => sum + Number(digit), 0);
}

function compare(a: number | string, b: number | string): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a) < String(b) ? -1 : String(a) > String(b) ? 1 : 0;
}

class TieError extends Error {}

function choose(open: readonly string[], selector: IopStudentSelector): string | undefined {
  const pool = open.filter((token) => (selector.kind === "num") === isNum(token));
  if (pool.length === 0) return undefined;
  const sorted = [...pool].sort((a, b) => compare(keyOf(a, selector.key), keyOf(b, selector.key)));
  const best = selector.dir === "asc" ? sorted[0]! : sorted[sorted.length - 1]!;
  const bestKey = keyOf(best, selector.key);
  if (sorted.filter((token) => keyOf(token, selector.key) === bestKey).length > 1) throw new TieError(best);
  return best;
}

type Placement = { row: string[]; left: number; right: number; moved: boolean };

function place(row: readonly string[], left: number, right: number, selector: IopStudentSelector): Placement | undefined {
  const open = row.slice(left, row.length - right);
  const token = choose(open, selector);
  if (token === undefined) return undefined;
  const next = [...row];
  const from = next.indexOf(token);
  next.splice(from, 1);
  if (selector.side === "L") {
    next.splice(left, 0, token);
    return { row: next, left: left + 1, right, moved: from !== left };
  }
  next.splice(next.length - right, 0, token);
  return { row: next, left, right: right + 1, moved: from !== row.length - right - 1 };
}

/** Steps a student writes for a select-and-place rule. Throws on a tie in the rule's key. */
export function solveSelectAndPlace(
  input: readonly string[],
  spec: IopStudentSpec,
  convention: IopAlternationConvention = "engine",
): string[][] {
  let row = [...input];
  let left = 0;
  let right = 0;
  let cursor = 0;
  const steps: string[][] = [];
  for (let guard = 0; left + right < row.length - 1 && guard < 200; guard += 1) {
    if (spec.schedule === "single" || spec.schedule === "blocked") {
      let placement: Placement | undefined;
      for (let index = cursor; index < spec.phases.length; index += 1) {
        placement = place(row, left, right, spec.phases[index]!);
        if (placement) {
          cursor = index;
          break;
        }
      }
      if (!placement) break;
      ({ row, left, right } = placement);
      if (placement.moved) steps.push(row);
    } else if (spec.schedule === "simul") {
      let moved = false;
      let any = false;
      for (const phase of spec.phases) {
        if (left + right >= row.length - 1) break;
        const placement = place(row, left, right, phase);
        if (!placement) continue;
        any = true;
        ({ row, left, right } = placement);
        moved ||= placement.moved;
      }
      if (!any) break;
      if (moved) steps.push(row);
    } else {
      let placement = place(row, left, right, spec.phases[cursor]!);
      if (!placement) {
        cursor = (cursor + 1) % spec.phases.length;
        placement = place(row, left, right, spec.phases[cursor]!);
        if (!placement) break;
      }
      if (convention === "visible") {
        while (placement && !placement.moved && left + right < row.length - 1) {
          ({ row, left, right } = placement);
          if (left + right >= row.length - 1) {
            placement = undefined;
            break;
          }
          placement = place(row, left, right, spec.phases[cursor]!);
          if (!placement) {
            const other = (cursor + 1) % spec.phases.length;
            placement = place(row, left, right, spec.phases[other]!);
            if (placement) cursor = other;
          }
        }
        if (!placement) break;
      }
      ({ row, left, right } = placement);
      if (placement.moved) steps.push(row);
      cursor = (cursor + 1) % spec.phases.length;
    }
  }
  return steps;
}

const W = (key: IopStudentKey, dir: "asc" | "desc", side: "L" | "R"): IopStudentSelector => ({ kind: "word", key, dir, side });
const N = (key: IopStudentKey, dir: "asc" | "desc", side: "L" | "R"): IopStudentSelector => ({ kind: "num", key, dir, side });

export const IOP_STUDENT_SELECT_AND_PLACE_SPECS: Readonly<Record<string, IopStudentSpec>> = Object.freeze({
  QL001_WORD_ALPHA_ASC_LEFT: { schedule: "single", phases: [W("alpha", "asc", "L")] },
  QL001_WORD_ALPHA_DESC_RIGHT: { schedule: "single", phases: [W("alpha", "desc", "R")] },
  QL001_NUMBER_ASC_LEFT: { schedule: "single", phases: [N("value", "asc", "L")] },
  QL001_WORD_LENGTH_ASC_LEFT: { schedule: "single", phases: [W("len", "asc", "L")] },
  QL001_NUMBER_DIGIT_SUM_ASC_LEFT: { schedule: "single", phases: [N("dsum", "asc", "L")] },
  QL001_WORD_LENGTH_DESC_RIGHT: { schedule: "single", phases: [W("len", "desc", "R")] },
  QL002_BLOCKED_001: { schedule: "blocked", phases: [N("value", "asc", "L"), W("alpha", "asc", "L")] },
  QL002_BLOCKED_002: { schedule: "blocked", phases: [W("alpha", "desc", "R"), N("value", "asc", "L")] },
  QL002_BLOCKED_003: { schedule: "blocked", phases: [N("value", "desc", "R"), W("alpha", "asc", "L")] },
  QL003_SIMULTANEOUS_001: { schedule: "simul", phases: [N("value", "asc", "L"), N("value", "desc", "R")] },
  QL003_SIMULTANEOUS_002: { schedule: "simul", phases: [N("value", "asc", "L"), W("alpha", "desc", "R")] },
  QL003_SIMULTANEOUS_003: { schedule: "simul", phases: [W("alpha", "asc", "L"), N("value", "desc", "R")] },
  QL004_ALTERNATING_001: { schedule: "alt", phases: [N("value", "asc", "L"), N("value", "desc", "R")] },
  QL004_ALTERNATING_002: { schedule: "alt", phases: [N("value", "asc", "L"), W("alpha", "desc", "R")] },
  QL004_ALTERNATING_003: { schedule: "alt", phases: [W("alpha", "asc", "L"), N("value", "desc", "R")] },
});

const VOWELS = "aeiou";

export function solveParityReverseIncrement(input: readonly string[]): string[][] {
  let left: string[] = [];
  const right: string[] = [];
  const middle = [...input];
  const steps: string[][] = [];
  for (;;) {
    const odds = middle.filter((token) => Number(token) % 2 === 1).sort((a, b) => Number(a) - Number(b));
    const evens = middle.filter((token) => Number(token) % 2 === 0).sort((a, b) => Number(a) - Number(b));
    if (odds.length === 0 && evens.length === 0) break;
    const odd = odds[0];
    const even = evens[0];
    if (odd) {
      middle.splice(middle.indexOf(odd), 1);
      left = [[...odd].reverse().join(""), ...left];
    }
    if (even) {
      middle.splice(middle.indexOf(even), 1);
      right.push(String(Number(even) + 1));
    }
    steps.push([...left, ...middle, ...right]);
  }
  return steps;
}

export function solveLastLetterVowelShift(input: readonly string[]): string[][] {
  const vowelCount = (word: string) => [...word].filter((letter) => VOWELS.includes(letter)).length;
  const stepOne = [...input].sort((a, b) => compare(a[a.length - 1]!, b[b.length - 1]!));
  const stepTwo = [...stepOne].sort((a, b) => vowelCount(a) - vowelCount(b));
  const stepThree = stepTwo.map((word) => [...word].filter((letter) => !VOWELS.includes(letter)).join(""));
  const stepFour = stepThree.map((word) => [...word].sort().join(""));
  const stepFive = stepFour.map((word) =>
    [...word].map((letter) => String.fromCharCode(((letter.charCodeAt(0) - 97 + 24) % 26) + 97)).join(""),
  );
  return [stepOne, stepTwo, stepThree, stepFour, stepFive];
}

export function solveTransformedPair(input: readonly string[]): string[][] {
  let made: string[] = [];
  let rest = [...input];
  const steps: string[][] = [];
  while (rest.some((token) => !isNum(token)) && rest.some(isNum)) {
    const word = rest.filter((token) => !isNum(token)).sort(compare)[0]!;
    const number = rest.filter(isNum).sort((a, b) => Number(a) - Number(b))[0]!;
    rest = rest.filter((token) => token !== word && token !== number);
    const newWord = [...word].map((letter) => (VOWELS.includes(letter) ? String.fromCharCode(letter.charCodeAt(0) + 1) : letter)).join("");
    const newNumber = String([...number].reduce((sum, digit) => sum + Number(digit), 0));
    made = [newNumber, newWord, ...made];
    steps.push([...made, ...rest]);
  }
  return steps;
}

/** Boxes are written as "(a,b)" pairs on the printed line. */
export function solveBoxes(input: readonly string[]): string[][] {
  const boxes = input.map((token) => {
    const match = token.match(/^\D*(\d+)\D+(\d+)\D*$/);
    if (!match) throw new Error(`Unreadable box ${token}`);
    return [Number(match[1]), Number(match[2])] as const;
  });
  const products = [0, 1, 2].map((index) => [boxes[index]![0] * boxes[index + 3]![1], boxes[index]![1] * boxes[index + 3]![0]] as const);
  const combined = products.map(([a, b]) => {
    const two = a >= 10 ? a : b;
    const one = a >= 10 ? b : a;
    return one + Math.floor(two / 10) - (two % 10);
  });
  const ratios = [(combined[1]! / combined[0]!).toFixed(2), (combined[2]! / combined[1]!).toFixed(2)];
  const difference = Math.abs(Number(ratios[0]) - Number(ratios[1])).toFixed(2);
  return [products.map(([a, b]) => `(${a},${b})`), combined.map(String), ratios, [difference]];
}

/** Solve a printed input line for any IOP-001 source mode. */
export function solveIopStudentTrace(
  sourceModeId: string,
  input: readonly string[],
  convention: IopAlternationConvention = "engine",
): string[][] {
  const spec = IOP_STUDENT_SELECT_AND_PLACE_SPECS[sourceModeId];
  if (spec) return solveSelectAndPlace(input, spec, convention);
  if (sourceModeId.startsWith("QL005_")) return solveParityReverseIncrement(input);
  if (sourceModeId.startsWith("QL006_")) return solveLastLetterVowelShift(input);
  if (sourceModeId.startsWith("QL007_")) return solveTransformedPair(input);
  if (sourceModeId.startsWith("QL008_")) return solveBoxes(input);
  throw new Error(`No student solver for ${sourceModeId}`);
}

function sameRows(a: readonly (readonly string[])[], b: readonly (readonly string[])[]): boolean {
  return a.length === b.length && a.every((row, index) => row.join(" ") === b[index]!.join(" "));
}

/** Both readings of the rule print exactly the expected steps. */
export function iopStudentReadingsAgree(
  sourceModeId: string,
  input: readonly string[],
  expectedSteps: readonly (readonly string[])[],
): boolean {
  try {
    if (!sameRows(solveIopStudentTrace(sourceModeId, input, "engine"), expectedSteps)) return false;
    if (sourceModeId.startsWith("QL004_") && !sameRows(solveIopStudentTrace(sourceModeId, input, "visible"), expectedSteps)) return false;
    return true;
  } catch (error) {
    if (error instanceof TieError) return false;
    throw error;
  }
}

/**
 * When only the input and its first `shown` steps are printed, every rule a
 * student could reasonably read from them must lead to the same full
 * arrangement. Rules tried: every select-and-place rule of this chapter, in
 * both alternation readings.
 */
export function iopPartialTraceIsUnambiguous(
  input: readonly string[],
  fullSteps: readonly (readonly string[])[],
  shown: number,
): boolean {
  const shownRows = fullSteps.slice(0, shown);
  let consistent = 0;
  for (const spec of Object.values(IOP_STUDENT_SELECT_AND_PLACE_SPECS)) {
    for (const convention of ["engine", "visible"] as const) {
      if (spec.schedule !== "alt" && convention === "visible") continue;
      let steps: string[][];
      try {
        steps = solveSelectAndPlace(input, spec, convention);
      } catch (error) {
        if (error instanceof TieError) continue;
        throw error;
      }
      if (!sameRows(steps.slice(0, shown), shownRows) || steps.length < shown) continue;
      if (!sameRows(steps, fullSteps)) return false;
      consistent += 1;
    }
  }
  return consistent > 0;
}
