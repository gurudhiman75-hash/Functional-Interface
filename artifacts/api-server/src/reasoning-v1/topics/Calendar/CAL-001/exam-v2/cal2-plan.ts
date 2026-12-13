// The shape every CAL-001 exam-v2 question type returns, and option helpers.
import { fmtDate, fromSerial, mod7, t, wd, type D, type Difficulty, type L, type R } from "./cal2-core.ts";

export type Kind = "WEEKDAY" | "COUNT" | "YEAR" | "DATE" | "TEXT";
export type V = number | string;

export type Plan = {
  kind: Kind;
  answer: V;
  /** Wrong answers, most tempting first. At least four are needed for banking sets. */
  wrong: V[];
  /** Renders an option value. Defaults by kind. */
  show?: (l: L, v: V) => string;
  stem: (l: L) => string;
  /** Explanation lines; `order` is the option order shown to the learner. */
  explain: (l: L, order: readonly V[]) => string[];
  /** Exact facts the independent re-solver checks. */
  facts: Record<string, unknown>;
  /** Keep options in this order instead of sorting or shuffling. */
  keepOrder?: boolean;
};

export type Builder = (R: R, diff: Difficulty) => Plan;

export function showValue(plan: Plan, l: L, v: V): string {
  if (plan.show) return plan.show(l, v);
  switch (plan.kind) {
    case "WEEKDAY":
      return wd(l, v as number);
    case "DATE":
      return fmtDate(l, fromSerial(v as number));
    default:
      return String(v);
  }
}

/** Weekday distractors: preferred first, then the nearest other weekdays. */
export function wrongWeekdays(ans: number, prefs: readonly number[]): number[] {
  const out: number[] = [];
  const add = (w: number) => {
    const x = mod7(w);
    if (x !== mod7(ans) && !out.includes(x)) out.push(x);
  };
  prefs.forEach(add);
  for (const k of [1, -1, 2, -2, 3, -3]) add(ans + k);
  return out;
}

/** Number distractors: preferred first, then ans ± 1, ± 2, … (never below `min`). */
export function wrongNumbers(ans: number, prefs: readonly number[], min = 0, step = 1): number[] {
  const out: number[] = [];
  const add = (n: number) => {
    if (Number.isInteger(n) && n >= min && n !== ans && !out.includes(n)) out.push(n);
  };
  prefs.forEach(add);
  for (let k = 1; out.length < 6 && k < 40; k++) {
    add(ans + k * step);
    add(ans - k * step);
  }
  return out;
}

/** Fills to n options: answer plus the first n − 1 wrong values, then arranges them. */
export function arrange(plan: Plan, n: number, R: R): V[] {
  const wrong = plan.wrong.filter((v, i, xs) => v !== plan.answer && xs.indexOf(v) === i).slice(0, n - 1);
  if (wrong.length < n - 1) throw new Error(`CAL-001 exam-v2: only ${wrong.length} distractors for ${n} options`);
  const values = [plan.answer, ...wrong];
  if (plan.keepOrder) return values;
  if (plan.kind === "COUNT" || plan.kind === "YEAR" || plan.kind === "DATE") return [...values].sort((a, b) => (a as number) - (b as number));
  return R.shuffle(values);
}

export const sentence = (l: L, en: string, hi: string, pa: string) => t(l, en, hi, pa);
export type { D, Difficulty, L, R };
