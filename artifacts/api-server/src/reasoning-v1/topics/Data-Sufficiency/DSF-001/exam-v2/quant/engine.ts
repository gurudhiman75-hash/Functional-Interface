/**
 * Quant DS engine.
 *
 * Every quant scenario is written so that each statement is one or more linear equations in a
 * few unknowns (lengths and speeds, present ages, cost and selling price, work units and daily
 * rates, digits, ...). That keeps the maths exact:
 *  - a statement set is sufficient when every "needed" linear form of the target lies in the
 *    row space of its equations (exact rational elimination);
 *  - it is shown insufficient by an explicit second set of values that satisfies the same
 *    equations, stays natural (positive, whole where it must be, inside the scenario's limits)
 *    and gives a different answer. If no such natural second world is found the case is
 *    thrown away, so the explanation never claims "not fixed" without a printed example.
 */

import {
  andList,
  classFits,
  maskList,
  tri,
  type DsCase,
  type LaneRequest,
  type Lang,
  type Rng,
  type SubsetFinding,
  type Tri,
  type Difficulty,
} from "../core.ts";

// ---------------------------------------------------------------- exact fractions

export interface Q { readonly n: bigint; readonly d: bigint }

const babs = (x: bigint) => (x < 0n ? -x : x);
function gcd(a: bigint, b: bigint): bigint { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a || 1n; }
function norm(n: bigint, d: bigint): Q {
  if (d === 0n) throw new Error("division by zero");
  if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
export function qOf(value: number): Q {
  if (Number.isInteger(value)) return { n: BigInt(value), d: 1n };
  for (let scale = 10; scale <= 1e9; scale *= 10) {
    const scaled = value * scale;
    if (Math.abs(scaled - Math.round(scaled)) < 1e-7) return norm(BigInt(Math.round(scaled)), BigInt(scale));
  }
  throw new Error(`coefficient ${value} is not a short decimal`);
}
const qAdd = (a: Q, b: Q) => norm(a.n * b.d + b.n * a.d, a.d * b.d);
const qSub = (a: Q, b: Q) => norm(a.n * b.d - b.n * a.d, a.d * b.d);
const qMul = (a: Q, b: Q) => norm(a.n * b.n, a.d * b.d);
const qDiv = (a: Q, b: Q) => norm(a.n * b.d, a.d * b.n);
const qZero = (a: Q) => a.n === 0n;
const qNum = (a: Q) => Number(a.n) / Number(a.d);
const ZERO: Q = { n: 0n, d: 1n };

/** Row-reduces in place and returns the rank. */
function rref(rows: Q[][], width: number): { rank: number; pivots: number[] } {
  let rank = 0;
  const pivots: number[] = [];
  for (let col = 0; col < width && rank < rows.length; col += 1) {
    const pivot = rows.findIndex((row, index) => index >= rank && !qZero(row[col]!));
    if (pivot < 0) continue;
    [rows[rank], rows[pivot]] = [rows[pivot]!, rows[rank]!];
    const lead = rows[rank]![col]!;
    rows[rank] = rows[rank]!.map((value) => qDiv(value, lead));
    for (let r = 0; r < rows.length; r += 1) {
      if (r === rank || qZero(rows[r]![col]!)) continue;
      const factor = rows[r]![col]!;
      rows[r] = rows[r]!.map((value, c) => qSub(value, qMul(factor, rows[rank]![c]!)));
    }
    pivots.push(col);
    rank += 1;
  }
  return { rank, pivots };
}

// ---------------------------------------------------------------- scenario types

export type Form = Readonly<Record<string, number>>;
export type Vals = Readonly<Record<string, number>>;

export interface QuantVar {
  readonly key: string;
  /** How the unknown is printed in the explanation's equations. */
  readonly sym: string;
  readonly integer: boolean;
  readonly min: number;
  readonly max: number;
}

export interface QuantFact {
  readonly id: string;
  readonly form: Form;
  /** The statement sentence. */
  readonly text: Tri;
  /** The equation the statement gives, in the explanation's symbols. */
  readonly eq: Tri;
  /** Facts that only make sense together with others (e.g. "the speed is 54 km/h") can be marked easy. */
  readonly weight?: number;
  /** A worked fact (a cost of fencing, a distance covered in a time) is never a mere restatement. */
  readonly derived?: boolean;
}

export interface QuantTarget {
  readonly value: (vals: Vals) => number;
  /** Linear forms whose values settle the target. */
  readonly needed: readonly Form[];
  /** A statement that is a multiple of one of these forms just restates the answer. */
  readonly giveaway: readonly Form[];
  /** "the length of the train" */
  readonly name: Tri;
  /** "240 m" */
  readonly show: (value: number, lang: Lang) => string;
}

export interface QuantScenario {
  readonly familyId: string;
  readonly vars: readonly QuantVar[];
  readonly truth: Vals;
  readonly intro?: Tri;
  readonly question: Tri;
  /** "Let the length of the train be L m and its speed be v m/s." */
  readonly lead?: Tri;
  readonly facts: readonly QuantFact[];
  readonly target: QuantTarget;
  /** Extra checks a second world must pass to look natural (whole days, digits, ...). */
  readonly valid?: (vals: Vals) => boolean;
  /** How one world is described in "it fits both ... and ...". Defaults to "L = 240, v = 20". */
  readonly world?: (vals: Vals, lang: Lang) => string;
  /** True when the world description already shows the answer, so "giving ..." is left out. */
  readonly worldShowsAnswer?: boolean;
  /** Separator between two facts printed in one statement (default: a space after a full stop). */
  readonly factJoin?: string;
  /** How many facts a statement may hold (default 1 or 2). */
  readonly maxFactsPerStatement?: number;
  /** Algebra keeps the classic trap of two statements that are the same equation scaled. */
  readonly allowEquivalent?: boolean;
}

export type QuantTemplate = (rng: Rng) => QuantScenario | undefined;

// ---------------------------------------------------------------- algebra on scenarios

function rowOf(form: Form, vars: readonly QuantVar[]): Q[] {
  for (const key of Object.keys(form)) if (!vars.some((v) => v.key === key)) throw new Error(`unknown variable ${key}`);
  return vars.map((v) => qOf(form[v.key] ?? 0));
}

export function rankOf(forms: readonly Form[], vars: readonly QuantVar[]): number {
  if (!forms.length) return 0;
  return rref(forms.map((form) => rowOf(form, vars)), vars.length).rank;
}

export function inRowSpace(form: Form, facts: readonly Form[], vars: readonly QuantVar[]): boolean {
  return rankOf(facts, vars) === rankOf([...facts, form], vars);
}

/** Integer basis of the null space of the fact rows. */
export function nullBasis(facts: readonly Form[], vars: readonly QuantVar[]): number[][] {
  const width = vars.length;
  const rows = facts.map((form) => rowOf(form, vars));
  const { pivots } = rows.length ? rref(rows, width) : { pivots: [] as number[] };
  const free = vars.map((_, i) => i).filter((i) => !pivots.includes(i));
  return free.map((freeCol) => {
    const vector: Q[] = vars.map(() => ZERO);
    vector[freeCol] = { n: 1n, d: 1n };
    pivots.forEach((pivotCol, r) => { vector[pivotCol] = qSub(ZERO, rows[r]![freeCol]!); });
    let lcm = 1n;
    for (const value of vector) lcm = (lcm * value.d) / gcd(lcm, value.d);
    const ints = vector.map((value) => (value.n * lcm) / value.d);
    let g = 0n;
    for (const value of ints) g = gcd(g, value);
    return ints.map((value) => Number(value / (g || 1n)));
  });
}

export function evalForm(form: Form, vals: Vals): number {
  return Object.entries(form).reduce((sum, [key, coeff]) => sum + coeff * vals[key]!, 0);
}

const close = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

export function worldFits(scenario: QuantScenario, vals: Vals): boolean {
  for (const v of scenario.vars) {
    const value = vals[v.key]!;
    if (!Number.isFinite(value)) return false;
    if (v.integer && !close(value, Math.round(value))) return false;
    if (value < v.min - 1e-9 || value > v.max + 1e-9) return false;
  }
  return !scenario.valid || scenario.valid(vals);
}

const STEPS: readonly number[] = (() => {
  const out: number[] = [];
  for (const den of [1, 2, 3, 4, 5]) for (let num = 1; num <= 24; num += 1) {
    const t = num / den;
    if (!out.some((x) => close(x, t))) out.push(t);
  }
  return out.sort((a, b) => a - b).flatMap((t) => [t, -t]);
})();

/** A natural second world that satisfies the same facts but changes the answer. */
export function counterexample(scenario: QuantScenario, facts: readonly Form[]): Vals | undefined {
  const basis = nullBasis(facts, scenario.vars);
  if (!basis.length) return undefined;
  const directions: number[][] = [...basis];
  for (let i = 0; i < basis.length; i += 1) for (let j = i + 1; j < basis.length; j += 1) {
    directions.push(basis[i]!.map((x, k) => x + basis[j]![k]!));
    directions.push(basis[i]!.map((x, k) => x - basis[j]![k]!));
  }
  const truthValue = scenario.target.value(scenario.truth);
  // Prefer round second worlds (multiples of 10 or 5) over the first one found, then small steps.
  const nice = (vals: Vals) => scenario.vars.reduce((score, v) => {
    const value = Math.abs(vals[v.key]!);
    return score + (isWholeNum(value / 10) ? 2 : isWholeNum(value / 5) ? 1 : isWholeNum(value) ? 0 : -1);
  }, 0);
  let best: { vals: Vals; score: number; rank: number } | undefined;
  let rank = 0;
  for (const t of STEPS) {
    for (const direction of directions) {
      rank += 1;
      const vals: Record<string, number> = {};
      scenario.vars.forEach((v, k) => { vals[v.key] = Math.round((scenario.truth[v.key]! + t * direction[k]!) * 1e9) / 1e9; });
      if (!worldFits(scenario, vals)) continue;
      // Every fact must still hold exactly (guards against rounding).
      if (!facts.every((form) => close(evalForm(form, vals), evalForm(form, scenario.truth)))) continue;
      const value = scenario.target.value(vals);
      if (!Number.isFinite(value) || close(value, truthValue)) continue;
      const score = nice(vals) - Math.abs(t) / 20;
      if (!best || score > best.score) best = { vals, score, rank };
    }
    if (best && rank - best.rank > 240) break;
  }
  return best?.vals;
}

const isWholeNum = (value: number) => Math.abs(value - Math.round(value)) < 1e-9;

function parallel(a: Form, b: Form, vars: readonly QuantVar[]): boolean {
  return rankOf([a, b], vars) === 1;
}

// ---------------------------------------------------------------- text

export function fmtNum(value: number): string {
  const rounded = Math.round(value * 1e6) / 1e6;
  return rounded < 0 ? `−${String(-rounded)}` : String(rounded);
}

function defaultWorld(scenario: QuantScenario, vals: Vals): string {
  const text = scenario.vars.map((v) => `${v.sym} = ${fmtNum(vals[v.key]!)}`).join(", ");
  return scenario.vars.length > 1 ? `(${text})` : text;
}

function eqList(eqs: string[], lang: Lang): string { return andList(eqs, lang); }

function sufficientReason(scenario: QuantScenario, facts: readonly QuantFact[], lang: Lang): string {
  const name = scenario.target.name[lang];
  const value = scenario.target.show(scenario.target.value(scenario.truth), lang);
  const eqs = facts.map((fact) => fact.eq[lang]);
  if (lang === "en") {
    return eqs.length === 1 ? `This gives ${eqs[0]}, so ${name} is ${value}.` : `These give ${eqList(eqs, lang)}. Solving them, ${name} is ${value}.`;
  }
  if (lang === "hi") {
    return eqs.length === 1 ? `इससे ${eqs[0]} मिलता है, इसलिए ${name} ${value} है।` : `इनसे ${eqList(eqs, lang)} मिलते हैं। इन्हें हल करने पर ${name} ${value} है।`;
  }
  return eqs.length === 1 ? `ਇਸ ਤੋਂ ${eqs[0]} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ ${name} ${value} ਹੈ।` : `ਇਨ੍ਹਾਂ ਤੋਂ ${eqList(eqs, lang)} ਮਿਲਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਨੂੰ ਹੱਲ ਕਰਨ 'ਤੇ ${name} ${value} ਹੈ।`;
}

function insufficientReason(scenario: QuantScenario, facts: readonly QuantFact[], other: Vals, lang: Lang): string {
  const name = scenario.target.name[lang];
  const world = (vals: Vals) => (scenario.world ? scenario.world(vals, lang) : defaultWorld(scenario, vals));
  const show = (vals: Vals) => scenario.target.show(scenario.target.value(vals), lang);
  const eqs = facts.map((fact) => fact.eq[lang]);
  const a = world(scenario.truth);
  const b = world(other);
  // When the scenario describes a world in words the answer is already visible in it.
  const giving = !scenario.worldShowsAnswer;
  if (lang === "en") {
    const head = eqs.length === 1 ? `This gives only ${eqs[0]}.` : `These give only ${eqList(eqs, lang)}.`;
    const tail = giving ? `, giving ${show(scenario.truth)} and ${show(other)}` : "";
    return `${head} Both ${a} and ${b} fit${tail}, so ${name} is not fixed.`;
  }
  if (lang === "hi") {
    const head = eqs.length === 1 ? `इससे केवल ${eqs[0]} मिलता है।` : `इनसे केवल ${eqList(eqs, lang)} मिलते हैं।`;
    const tail = giving ? `, जिनसे क्रमशः ${show(scenario.truth)} और ${show(other)} मिलते हैं` : "";
    return `${head} ${a} तथा ${b} दोनों ${eqs.length === 1 ? "इस" : "इन"} पर सही बैठते हैं${tail}, इसलिए ${name} निश्चित नहीं है।`;
  }
  const head = eqs.length === 1 ? `ਇਸ ਤੋਂ ਸਿਰਫ਼ ${eqs[0]} ਮਿਲਦਾ ਹੈ।` : `ਇਨ੍ਹਾਂ ਤੋਂ ਸਿਰਫ਼ ${eqList(eqs, lang)} ਮਿਲਦੇ ਹਨ।`;
  const tail = giving ? `, ਜਿਨ੍ਹਾਂ ਤੋਂ ਕ੍ਰਮਵਾਰ ${show(scenario.truth)} ਅਤੇ ${show(other)} ਮਿਲਦੇ ਹਨ` : "";
  return `${head} ${a} ਅਤੇ ${b} ਦੋਵੇਂ ${eqs.length === 1 ? "ਇਸ" : "ਇਨ੍ਹਾਂ"} ਨਾਲ ਮੇਲ ਖਾਂਦੇ ਹਨ${tail}, ਇਸ ਲਈ ${name} ਨਿਸ਼ਚਿਤ ਨਹੀਂ ਹੈ।`;
}

// ---------------------------------------------------------------- case builder

export interface QuantModel {
  readonly familyId: string;
  readonly vars: readonly QuantVar[];
  readonly truth: Vals;
  readonly statements: readonly (readonly Form[])[];
  readonly neededForms: readonly Form[];
  readonly counterexamples: Readonly<Record<number, Vals>>;
}

export function buildQuantCase(laneId: string, templates: readonly QuantTemplate[], rng: Rng, request: LaneRequest): DsCase | undefined {
  const count = request.statementCount;
  const scenario = rng.pick(templates)(rng);
  if (!scenario) return undefined;
  const { vars, facts, target } = scenario;
  if (!facts.every((fact) => close(evalForm(fact.form, scenario.truth), evalForm(fact.form, scenario.truth)))) return undefined;
  if (!worldFits(scenario, scenario.truth)) throw new Error(`${scenario.familyId}: the true values break the scenario's own limits`);
  const usable = facts.filter((fact) => fact.derived || !target.giveaway.some((form) => parallel(fact.form, form, vars)));
  if (usable.length < count) return undefined;
  const maxPer = scenario.maxFactsPerStatement ?? 2;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const shuffled = rng.shuffle(usable);
    const statements: QuantFact[][] = [];
    let cursor = 0;
    for (let s = 0; s < count; s += 1) {
      const pairChance = request.targetClass === "EACH_STATEMENT_ALONE" ? 0.7 : 0.3;
      const size = maxPer > 1 && rng.chance(pairChance) ? 2 : 1;
      statements.push(shuffled.slice(cursor, cursor + size));
      cursor += size;
    }
    if (statements.some((group) => group.length === 0)) continue;
    // No statement may hold a fact that adds nothing to the other fact in it.
    if (statements.some((group) => rankOf(group.map((f) => f.form), vars) < group.length)) continue;
    // Two statements may say the same thing in different words (a real exam trap), but never with the same fact.
    const findings: Record<number, SubsetFinding> = {};
    const counterexamples: Record<number, Vals> = {};
    let broken = false;
    for (const mask of maskList(count)) {
      const chosen = statements.flatMap((group, s) => (mask & (1 << s) ? group : []));
      const forms = chosen.map((fact) => fact.form);
      const sufficient = target.needed.every((form) => inRowSpace(form, forms, vars));
      if (sufficient) {
        findings[mask] = { sufficient: true, reason: tri(sufficientReason(scenario, chosen, "en"), sufficientReason(scenario, chosen, "hi"), sufficientReason(scenario, chosen, "pa")) };
        continue;
      }
      const other = counterexample(scenario, forms);
      if (!other) { broken = true; break; }
      counterexamples[mask] = other;
      findings[mask] = { sufficient: false, reason: tri(insufficientReason(scenario, chosen, other, "en"), insufficientReason(scenario, chosen, other, "hi"), insufficientReason(scenario, chosen, other, "pa")) };
    }
    if (broken) continue;
    if (!classFits(findings, count, request)) continue;
    // Difficulty follows the work a solver does: the facts they must combine to get the answer,
    // a little for the facts they read and set aside, one more for a third unknown, one more when
    // nothing settles the answer (they must see that two cases still fit), and one more when all
    // three statements are needed.
    const factsIn = (mask: number) => statements.reduce((sum, group, s) => sum + (mask & (1 << s) ? group.length : 0), 0);
    const totalFacts = factsIn((1 << count) - 1);
    const sufficientMasks = maskList(count).filter((mask) => findings[mask]!.sufficient);
    const smallest = sufficientMasks.length ? Math.min(...sufficientMasks.map(factsIn)) : totalFacts;
    const score = smallest
      + 0.5 * (totalFacts - smallest)
      + (vars.length >= 3 ? 1 : 0)
      + (sufficientMasks.length ? 0 : 1)
      + (sufficientMasks.length === 1 && sufficientMasks[0] === (1 << count) - 1 && count === 3 ? 1 : 0);
    const difficulty: Difficulty = score <= 2 ? "Easy" : score <= 3 ? "Medium" : "Hard";
    if (request.difficulty && request.difficulty !== difficulty) continue;
    const model: QuantModel = {
      familyId: scenario.familyId,
      vars,
      truth: scenario.truth,
      statements: statements.map((group) => group.map((fact) => fact.form)),
      neededForms: target.needed,
      counterexamples,
    };
    const joinTexts = (lang: Lang) => (group: QuantFact[]) => group.map((fact) => fact.text[lang]).join(scenario.factJoin ?? " ");
    return {
      laneId,
      familyId: scenario.familyId,
      difficulty,
      intro: scenario.intro,
      question: scenario.question,
      explanationLead: scenario.lead,
      statements: statements.map((group) => tri(joinTexts("en")(group), joinTexts("hi")(group), joinTexts("pa")(group))),
      findings,
      model,
      signature: `Q:${laneId}:${scenario.familyId}:${JSON.stringify(scenario.truth)}:${statements.map((g) => g.map((f) => f.id).join("+")).join("/")}`,
    };
  }
  return undefined;
}
