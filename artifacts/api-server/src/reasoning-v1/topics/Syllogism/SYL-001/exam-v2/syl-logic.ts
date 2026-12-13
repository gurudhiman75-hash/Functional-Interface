// Syllogism logic for the exam-standard generator (exam-v2).
//
// Exam convention (SSC, banking and state papers): every class named in the
// statements has at least one member. Under that rule a set of statements is
// checked over the regions of a Venn diagram: a region is a bit mask of the
// classes it lies in. "All" and "No" empty some regions; "Some" and
// "Some ... not" need at least one region to be occupied. Occupying every
// region that is not emptied is the most generous model, so a set of facts is
// consistent exactly when each "some" (and each named class) still has a
// region left in that model.

export type Kind = "A" | "E" | "I" | "O";
/** A plain categorical fact: A = all x are y, E = no x is y, I = some x are y, O = some x are not y. */
export interface Fact {
  k: Kind;
  x: number;
  y: number;
}

/** Statement forms printed in papers. ONLY = "Only x are y", FEW = "Only a few x are y", NOTALL = "Not all x are y". */
export type StmtKind = Kind | "ONLY" | "FEW" | "NOTALL";
export interface Stmt {
  k: StmtKind;
  x: number;
  y: number;
}

/** What a statement says, as plain facts. */
export function factsOf(s: Stmt): Fact[] {
  switch (s.k) {
    case "ONLY":
      return [{ k: "A", x: s.y, y: s.x }];
    case "FEW":
      return [
        { k: "I", x: s.x, y: s.y },
        { k: "O", x: s.x, y: s.y },
      ];
    case "NOTALL":
      return [{ k: "O", x: s.x, y: s.y }];
    default:
      return [{ k: s.k, x: s.x, y: s.y }];
  }
}

export const NEGATION: Record<Kind, Kind> = { A: "O", O: "A", E: "I", I: "E" };
export const negate = (f: Fact): Fact => ({ k: NEGATION[f.k], x: f.x, y: f.y });

const has = (r: number, t: number) => (r >> t) & 1;

/** True when the facts can all hold together with every one of the n classes non-empty. */
export function consistent(n: number, facts: readonly Fact[]): boolean {
  const full = 1 << n;
  const allowed: number[] = [];
  for (let r = 1; r < full; r++) {
    let ok = true;
    for (const f of facts) {
      if (f.k === "A" && has(r, f.x) && !has(r, f.y)) ok = false;
      else if (f.k === "E" && has(r, f.x) && has(r, f.y)) ok = false;
      if (!ok) break;
    }
    if (ok) allowed.push(r);
  }
  for (let t = 0; t < n; t++) if (!allowed.some((r) => has(r, t))) return false;
  for (const f of facts) {
    if (f.k === "I" && !allowed.some((r) => has(r, f.x) && has(r, f.y))) return false;
    if (f.k === "O" && !allowed.some((r) => has(r, f.x) && !has(r, f.y))) return false;
  }
  return true;
}

export type Status = "FOLLOWS" | "IMPOSSIBLE" | "OPEN";

/** Whether a plain fact definitely follows, can never be true, or is left open by the statements. */
export function statusOf(n: number, stmts: readonly Stmt[], c: Fact): Status {
  const base = stmts.flatMap(factsOf);
  if (!consistent(n, [...base, negate(c)])) return "FOLLOWS";
  if (!consistent(n, [...base, c])) return "IMPOSSIBLE";
  return "OPEN";
}

export const sameFact = (a: Fact, b: Fact) =>
  a.k === b.k && ((a.x === b.x && a.y === b.y) || ((a.k === "I" || a.k === "E") && a.x === b.y && a.y === b.x));

/** True when two plain facts are exact opposites on the same two classes (the exam's either-or pair). */
export function contradictory(a: Fact, b: Fact): boolean {
  return sameFact(negate(a), b);
}

// ---------------------------------------------------------------------------
// Derivation, for explanations. Rules are the ones taught for exams; each
// derived fact keeps the rule and the facts it came from, found breadth-first
// so the explanation uses the shortest chain.

export type Rule = "STATEMENT" | "CONVERT" | "SUBALTERN" | "CHAIN";
export interface Derived {
  fact: Fact;
  rule: Rule;
  from: number[]; // indexes into the derivation list
  stmt?: number; // statement index, for STATEMENT
}

const key = (f: Fact) => `${f.k}${f.x}.${f.y}`;

export function derive(stmts: readonly Stmt[]): Derived[] {
  const list: Derived[] = [];
  const seen = new Map<string, number>();
  const add = (d: Derived) => {
    const k = key(d.fact);
    if (seen.has(k)) return false;
    seen.set(k, list.length);
    list.push(d);
    return true;
  };
  stmts.forEach((s, i) => factsOf(s).forEach((fact) => add({ fact, rule: "STATEMENT", from: [], stmt: i })));
  for (let round = 0; round < 8; round++) {
    const snapshot = list.length;
    const fresh: Derived[] = [];
    for (let i = 0; i < snapshot; i++) {
      const a = list[i]!.fact;
      if (a.k === "I" || a.k === "E") fresh.push({ fact: { k: a.k, x: a.y, y: a.x }, rule: "CONVERT", from: [i] });
      if (a.k === "A") {
        fresh.push({ fact: { k: "I", x: a.x, y: a.y }, rule: "SUBALTERN", from: [i] });
        fresh.push({ fact: { k: "I", x: a.y, y: a.x }, rule: "SUBALTERN", from: [i] });
      }
      if (a.k === "E") fresh.push({ fact: { k: "O", x: a.x, y: a.y }, rule: "SUBALTERN", from: [i] });
      for (let j = 0; j < snapshot; j++) {
        if (i === j) continue;
        const b = list[j]!.fact;
        const out = chain(a, b);
        if (out && out.x !== out.y) fresh.push({ fact: out, rule: "CHAIN", from: [i, j] });
      }
    }
    let grew = false;
    for (const d of fresh) if (d.fact.x !== d.fact.y && add(d)) grew = true;
    if (!grew) break;
  }
  return list;
}

/** Two-premise rules. a is the first premise as written, b the second. */
function chain(a: Fact, b: Fact): Fact | undefined {
  // All x are m + All m are z / No m is z; Some x are m + All m are z / No m is z.
  if (a.y === b.x) {
    if (a.k === "A" && b.k === "A") return { k: "A", x: a.x, y: b.y };
    if (a.k === "A" && b.k === "E") return { k: "E", x: a.x, y: b.y };
    if (a.k === "I" && b.k === "A") return { k: "I", x: a.x, y: b.y };
    if (a.k === "I" && b.k === "E") return { k: "O", x: a.x, y: b.y };
  }
  // Some m are not p + All m are s => some s are not p.
  if (a.k === "O" && b.k === "A" && a.x === b.x) return { k: "O", x: b.y, y: a.y };
  // All p are m + Some s are not m => some s are not p.
  if (a.k === "A" && b.k === "O" && a.y === b.y) return { k: "O", x: b.x, y: a.x };
  return undefined;
}

export function findFact(list: readonly Derived[], f: Fact): number {
  return list.findIndex((d) => d.fact.k === f.k && d.fact.x === f.x && d.fact.y === f.y);
}

/** Indexes of the steps that prove list[target], in order, leaves first. */
export function proofSteps(list: readonly Derived[], target: number): number[] {
  const out: number[] = [];
  const visit = (i: number) => {
    if (out.includes(i)) return;
    for (const p of list[i]!.from) visit(p);
    out.push(i);
  };
  visit(target);
  return out;
}

/** Derivation index that proves the fact, or that proves its opposite for an impossible one. */
export function proofFor(list: readonly Derived[], f: Fact, status: Status): number {
  if (status === "FOLLOWS") return findFact(list, f);
  if (status === "IMPOSSIBLE") {
    const n = negate(f);
    const direct = findFact(list, n);
    if (direct >= 0) return direct;
    if (n.k === "I" || n.k === "E") return findFact(list, { k: n.k, x: n.y, y: n.x });
  }
  return -1;
}
