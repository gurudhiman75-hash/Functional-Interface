// Region counts, step-by-step explanation lines and mistake-based wrong options for counting questions.
import { MINUS, t, type L } from "./ven-exam-common.ts";
import { bit, minus, partName, plus, queryMasks, queryName, totalName, unionName, type Query } from "./ven-exam-phrases.ts";
import type { Scenario } from "./ven-exam-scenarios.ts";

/** Region state: index is the membership bitmask (first set = 1, second = 2, third = 4; 0 = outside all). */
export type State = number[];
export type Sets = 2 | 3;

export const masksOf = (sets: Sets) => (sets === 3 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3]);
export const sumMasks = (r: State, ms: readonly number[]) => ms.reduce((a, m) => a + r[m]!, 0);
export const totalOf = (r: State, sets: Sets, p: number) => sumMasks(r, masksOf(sets).filter((m) => m & bit(p)));
export const pairOf = (r: State, sets: Sets, p: number, q: number) =>
  sumMasks(r, masksOf(sets).filter((m) => m & bit(p) && m & bit(q)));
export const grand = (r: State) => r.reduce((a, b) => a + b, 0);

/** Which numbers the question gives. */
export type DataForm =
  | "INC2" // N, both totals, both
  | "INC2N" // N, both totals, neither (both unknown)
  | "REG2" // N, only A, only B, both
  | "INC3" // N, three totals, three "both" counts, all three
  | "REG3"; // N, the seven parts inside the circles

type Rule = { key: string; deps: string[]; line: (l: L) => string };

export type Ctx = { s: Scenario; idx: readonly number[]; sets: Sets; r: State; unit?: string };

function values(c: Ctx): Record<string, number> {
  const v: Record<string, number> = {};
  for (const m of masksOf(c.sets)) v[`r${m}`] = c.r[m]!;
  for (let p = 0; p < c.sets; p++) v[`T${p}`] = totalOf(c.r, c.sets, p);
  if (c.sets === 3) for (const [p, q] of [[0, 1], [0, 2], [1, 2]] as const) v[`P${p}${q}`] = pairOf(c.r, 3, p, q);
  v.N = grand(c.r);
  v.U = v.N - c.r[0]!;
  return v;
}

export function givenKeys(form: DataForm): string[] {
  switch (form) {
    case "INC2":
      return ["N", "T0", "T1", "r3"];
    case "INC2N":
      return ["N", "T0", "T1", "r0"];
    case "REG2":
      return ["N", "r1", "r2", "r3"];
    case "INC3":
      return ["N", "T0", "T1", "T2", "P01", "P02", "P12", "r7"];
    case "REG3":
      return ["N", "r1", "r2", "r4", "r3", "r5", "r6", "r7"];
  }
}

function rules(c: Ctx, form: DataForm): Rule[] {
  const v = values(c);
  const u = c.unit ?? "";
  const f = (n: number) => `${n}${u}`;
  const part = (m: number, l: L) => partName(c.s, c.idx, c.sets, m, l);
  const eq = (l: L, name: string, expr: string, val: number) => `${name} = ${expr} = ${f(val)}`;
  const R: Rule[] = [];
  const onlyFromTotal2 = (p: number): Rule => ({
    key: `r${bit(p)}`,
    deps: [`T${p}`, "r3"],
    line: (l) => eq(l, part(bit(p), l), minus([f(v[`T${p}`]!), f(v.r3!)]), v[`r${bit(p)}`]!),
  });
  const unionRule = (ms: number[]): Rule => ({
    key: "U",
    deps: ms.map((m) => `r${m}`),
    line: (l) => eq(l, unionName(c.sets, l), plus(ms.map((m) => f(v[`r${m}`]!))), v.U!),
  });
  const noneRule: Rule = { key: "r0", deps: ["N", "U"], line: (l) => eq(l, part(0, l), minus([f(v.N!), f(v.U!)]), v.r0!) };
  const totalRules = (): Rule[] =>
    Array.from({ length: c.sets }, (_, p) => {
      const ms = masksOf(c.sets).filter((m) => m & bit(p));
      return { key: `T${p}`, deps: ms.map((m) => `r${m}`), line: (l: L) => eq(l, totalName(c.s, c.idx, p, l), plus(ms.map((m) => f(v[`r${m}`]!))), v[`T${p}`]!) };
    });
  if (form === "INC2") R.push(onlyFromTotal2(0), onlyFromTotal2(1), unionRule([1, 2, 3]), noneRule);
  if (form === "INC2N")
    R.push(
      { key: "U", deps: ["N", "r0"], line: (l) => eq(l, unionName(2, l), minus([f(v.N!), f(v.r0!)]), v.U!) },
      {
        key: "r3",
        deps: ["T0", "T1", "U"],
        line: (l) => eq(l, part(3, l), `${f(v.T0!)} + ${f(v.T1!)} ${MINUS} ${f(v.U!)}`, v.r3!),
      },
      onlyFromTotal2(0),
      onlyFromTotal2(1),
    );
  if (form === "REG2") R.push(unionRule([1, 2, 3]), noneRule, ...totalRules());
  if (form === "INC3") {
    for (const [p, q] of [[0, 1], [0, 2], [1, 2]] as const) {
      const m = bit(p) | bit(q);
      R.push({ key: `r${m}`, deps: [`P${p}${q}`, "r7"], line: (l) => eq(l, part(m, l), minus([f(v[`P${p}${q}`]!), f(v.r7!)]), v[`r${m}`]!) });
    }
    for (let p = 0; p < 3; p++) {
      const others = [3, 5, 6].filter((m) => m & bit(p));
      R.push({
        key: `r${bit(p)}`,
        deps: [`T${p}`, ...others.map((m) => `r${m}`), "r7"],
        line: (l) => eq(l, part(bit(p), l), minus([f(v[`T${p}`]!), ...others.map((m) => f(v[`r${m}`]!)), f(v.r7!)]), v[`r${bit(p)}`]!),
      });
    }
    R.push(unionRule([1, 2, 4, 3, 5, 6, 7]), noneRule);
  }
  if (form === "REG3") R.push(unionRule([1, 2, 4, 3, 5, 6, 7]), noneRule, ...totalRules());
  return R;
}

/** Explanation lines that work out `keys` from the given numbers, in solving order. */
export function solveLines(c: Ctx, form: DataForm, keys: readonly string[], l: L): string[] {
  const given = new Set(givenKeys(form));
  const R = rules(c, form);
  const need = new Set<string>();
  const visit = (k: string) => {
    if (given.has(k) || need.has(k)) return;
    const rule = R.find((x) => x.key === k);
    if (!rule) throw new Error(`VEN exam solver cannot derive ${k} from ${form}`);
    rule.deps.forEach(visit);
    need.add(k);
  };
  keys.forEach(visit);
  return R.filter((x) => need.has(x.key)).map((x) => x.line(l));
}

/** Keys a query needs, and the answer line when the query covers several parts. */
export function answerPlan(c: Ctx, form: DataForm, q: Query, l: L): { keys: string[]; line?: string; value: number } {
  const v = values(c);
  const u = c.unit ?? "";
  const f = (n: number) => `${n}${u}`;
  const masks = queryMasks(q, c.sets);
  const value = sumMasks(c.r, masks);
  const given = givenKeys(form);
  if (masks.length === 1) return { keys: [`r${masks[0]}`], value };
  if (q.k === "atLeastOne") return { keys: ["U"], value };
  if (q.k === "total") return { keys: [`T${q.i}`], value };
  const name = queryName(c.s, c.idx, c.sets, q, l);
  if (q.k === "notX" && given.includes(`T${q.i}`))
    return { keys: [], line: `${name} = ${minus([f(v.N!), f(v[`T${q.i}`]!)])} = ${f(value)}`, value };
  return { keys: masks.map((m) => `r${m}`), line: `${name} = ${plus(masks.map((m) => f(c.r[m]!)))} = ${f(value)}`, value };
}

/** Wrong answers that come from real slips: an extra part, a missing part, or a count that still holds an overlap. */
export function slipValues(c: Ctx, form: DataForm, q: Query): number[] {
  const masks = queryMasks(q, c.sets);
  const all = masksOf(c.sets);
  const v = values(c);
  const ans = sumMasks(c.r, masks);
  const specific: number[] = [];
  const r = c.r;
  if (q.k === "only") {
    const p = q.i;
    specific.push(v[`T${p}`]!);
    if (c.sets === 3) {
      specific.push(ans + r[7]!, ans - r[7]!);
    }
  }
  if (q.k === "pairNot") specific.push(ans + r[7]!);
  if (q.k === "none") {
    if (c.sets === 2) specific.push(v.N! - v.T0! - v.T1!, v.N! - v.T0!, v.N! - v.T1!, ans + r[3]!);
    else specific.push(ans - r[7]!, ans + r[7]!, v.N! - v.T0! - v.T1! - v.T2! + v.P01! + v.P02! + v.P12!);
  }
  if (q.k === "exactlyOne") specific.push(v.U!, ans + r[c.sets === 3 ? 7 : 3]!);
  if (q.k === "exactlyTwo") specific.push(v.P01! + v.P02! + v.P12!, ans + r[7]!, v.P01! + v.P02! + v.P12! - 2 * r[7]!);
  if (q.k === "atLeastTwo") specific.push(v.P01! + v.P02! + v.P12!, ans - r[7]!);
  if (q.k === "atLeastOne") specific.push(c.sets === 2 ? v.T0! + v.T1! : v.T0! + v.T1! + v.T2!, ans - (c.sets === 2 ? r[3]! : r[7]!));
  if (q.k === "both") specific.push(v.T0! + v.T1! - v.N!, v.U! - v.T0!, v.U! - v.T1!);
  if (q.k === "xNotY") specific.push(v[`T${q.i}`]!, ans - r[bit(q.i)]!);
  if (q.k === "total") specific.push(r[bit(q.i)]!, ans - r[c.sets === 3 ? 7 : 3]!);
  if (q.k === "notX") specific.push(v[`T${q.i}`]!, ans - r[0]!);
  const neighbours: number[] = [];
  for (const m of all) {
    if (masks.includes(m)) {
      if (masks.length > 1) neighbours.push(ans - r[m]!);
    } else neighbours.push(ans + r[m]!);
  }
  void form;
  return [...specific, ...neighbours];
}

/** Picks three distinct, positive wrong options, preferring the slips listed first. */
export function pickDistractors(ans: number, slips: readonly number[], seedPick: (n: number) => number): number[] {
  const out: number[] = [];
  for (const x of slips) {
    if (out.length >= 3) break;
    if (Number.isInteger(x) && x > 1 && x !== ans && !out.includes(x)) out.push(x);
  }
  const pads = [2, 3, 5, 4, 6, 8, 10, 1, 7, 9, 12, 15];
  let i = seedPick(pads.length);
  let guard = 0;
  while (out.length < 3 && guard++ < 60) {
    const d = pads[i++ % pads.length]!;
    for (const y of [ans + d, ans - d]) {
      if (out.length < 3 && y > 1 && y !== ans && !out.includes(y)) out.push(y);
    }
  }
  return out;
}

export const ALL_FOR_TEST = { values };
export { t };
