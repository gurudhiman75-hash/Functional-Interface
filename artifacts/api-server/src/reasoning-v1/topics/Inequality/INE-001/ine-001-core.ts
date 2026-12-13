// INE-001 core: seeded randomness, statement chains, the path solver used for explanations and an
// independent exhaustive search that proves every relation the questions rely on.

export type Lang = "en" | "hi" | "pa";
export type Rel = ">" | "<" | "=" | ">=" | "<=";
export type Derived = Rel | "none";

/** One written statement such as H ≥ K > R = W < D: letters with one sign between each neighbour pair. */
export interface Chain {
  readonly letters: readonly string[];
  readonly signs: readonly Rel[];
}

export interface Expr {
  readonly left: string;
  readonly rel: Rel;
  readonly right: string;
}

export interface Path {
  readonly letters: readonly string[];
  readonly signs: readonly Rel[];
}

export type Verdict = "true" | "false" | "unknown";

export interface Judgement {
  readonly expr: Expr;
  readonly path: Path;
  readonly derived: Derived;
  readonly verdict: Verdict;
  /** Letter where the signs change direction (only when derived is "none"). */
  readonly pivot?: string;
}

// ---------- randomness ----------

export function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export interface Rng {
  next(): number;
  int(n: number): number;
  pick<T>(values: readonly T[]): T;
  chance(p: number): boolean;
  shuffle<T>(values: readonly T[]): T[];
  weighted<T>(entries: readonly (readonly [T, number])[]): T;
}

export function makeRng(seed: string): Rng {
  let a = hash(seed) || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const int = (n: number) => Math.floor(next() * n);
  return {
    next,
    int,
    pick: (values) => values[int(values.length)]!,
    chance: (p) => next() < p,
    shuffle: (values) => {
      const out = [...values];
      for (let i = out.length - 1; i > 0; i -= 1) {
        const j = int(i + 1);
        [out[i], out[j]] = [out[j]!, out[i]!];
      }
      return out;
    },
    weighted: (entries) => {
      const total = entries.reduce((sum, [, w]) => sum + w, 0);
      let roll = next() * total;
      for (const [value, weight] of entries) {
        roll -= weight;
        if (roll < 0) return value;
      }
      return entries[entries.length - 1]![0];
    },
  };
}

// I and O look like a numeral and zero, X like a multiplication sign: exam papers avoid them too.
export const LETTER_POOL = "ABCDEFGHJKLMNPQRSTUVWYZ".split("");

export function pickLetters(rng: Rng, count: number, exclude: readonly string[] = []): string[] {
  return rng.shuffle(LETTER_POOL.filter((letter) => !exclude.includes(letter))).slice(0, count);
}

// ---------- signs ----------

export function showRel(rel: Rel): string {
  return rel === ">=" ? "≥" : rel === "<=" ? "≤" : rel;
}

export function flip(rel: Rel): Rel {
  return rel === ">" ? "<" : rel === "<" ? ">" : rel === ">=" ? "<=" : rel === "<=" ? ">=" : "=";
}

export function flipDerived(rel: Derived): Derived {
  return rel === "none" ? "none" : flip(rel);
}

function direction(rel: Rel): 1 | -1 | 0 {
  return rel === ">" || rel === ">=" ? 1 : rel === "<" || rel === "<=" ? -1 : 0;
}

function strict(rel: Rel): boolean {
  return rel === ">" || rel === "<";
}

export function renderChain(chain: Chain): string {
  let out = chain.letters[0]!;
  chain.signs.forEach((sign, i) => {
    out += ` ${showRel(sign)} ${chain.letters[i + 1]}`;
  });
  return out;
}

export function renderExpr(expr: Expr): string {
  return `${expr.left} ${showRel(expr.rel)} ${expr.right}`;
}

export function flipExpr(expr: Expr): Expr {
  return { left: expr.right, rel: flip(expr.rel), right: expr.left };
}

// ---------- building statements ----------

const SIGN_WEIGHTS: readonly (readonly [Rel, number])[] = [
  [">", 30], [">=", 20], ["=", 13], ["<", 22], ["<=", 15],
];

export function randomSigns(rng: Rng, count: number): Rel[] {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const signs: Rel[] = [];
    for (let i = 0; i < count; i += 1) signs.push(rng.weighted(SIGN_WEIGHTS));
    // No "= =" runs, and never an all-"=" statement: exam statements always carry real comparisons.
    const doubleEquals = signs.some((sign, i) => sign === "=" && signs[i - 1] === "=");
    const equalsOnly = signs.every((sign) => sign === "=");
    if (!doubleEquals && !equalsOnly) return signs;
  }
  return Array.from({ length: count }, (_, i) => (i % 2 === 0 ? ">" : ">="));
}

export function randomChain(rng: Rng, letters: readonly string[]): Chain {
  return { letters: [...letters], signs: randomSigns(rng, letters.length - 1) };
}

/**
 * Two or three statements that share exactly one letter with what came before (a tree), as in
 * banking papers: "A ≥ B > C; D < C ≤ E".
 */
export function randomCombined(rng: Rng, sizes: readonly number[], exclude: readonly string[] = []): Chain[] {
  const total = sizes.reduce((sum, size) => sum + size, 0) - (sizes.length - 1);
  const fresh = pickLetters(rng, total, exclude);
  const chains: Chain[] = [];
  const used: string[] = [];
  for (const size of sizes) {
    if (!chains.length) {
      const letters = fresh.splice(0, size);
      used.push(...letters);
      chains.push(randomChain(rng, letters));
      continue;
    }
    const shared = rng.pick(used);
    const letters = fresh.splice(0, size - 1);
    const position = rng.int(size);
    letters.splice(position, 0, shared);
    used.push(...letters.filter((letter) => letter !== shared));
    chains.push(randomChain(rng, letters));
  }
  return chains;
}

export function lettersOf(chains: readonly Chain[]): string[] {
  const out: string[] = [];
  for (const chain of chains) for (const letter of chain.letters) if (!out.includes(letter)) out.push(letter);
  return out;
}

// ---------- path solver (the method a learner uses) ----------

interface Edge { readonly to: string; readonly sign: Rel }

function adjacency(chains: readonly Chain[]): Map<string, Edge[]> {
  const adj = new Map<string, Edge[]>();
  const add = (from: string, to: string, sign: Rel) => {
    if (!adj.has(from)) adj.set(from, []);
    adj.get(from)!.push({ to, sign });
  };
  for (const chain of chains) {
    chain.signs.forEach((sign, i) => {
      const a = chain.letters[i]!;
      const b = chain.letters[i + 1]!;
      add(a, b, sign);
      add(b, a, flip(sign));
    });
  }
  return adj;
}

/** The unique path between two letters (statements form a tree), signs read from x towards y. */
export function pathBetween(chains: readonly Chain[], x: string, y: string): Path | undefined {
  const adj = adjacency(chains);
  const previous = new Map<string, { from: string; sign: Rel }>();
  const queue = [x];
  const seen = new Set([x]);
  while (queue.length) {
    const current = queue.shift()!;
    if (current === y) break;
    for (const edge of adj.get(current) ?? []) {
      if (seen.has(edge.to)) continue;
      seen.add(edge.to);
      previous.set(edge.to, { from: current, sign: edge.sign });
      queue.push(edge.to);
    }
  }
  if (!seen.has(y)) return undefined;
  const letters = [y];
  const signs: Rel[] = [];
  let cursor = y;
  while (cursor !== x) {
    const step = previous.get(cursor)!;
    signs.unshift(step.sign);
    letters.unshift(step.from);
    cursor = step.from;
  }
  return { letters, signs };
}

export function combineSigns(signs: readonly Rel[]): { derived: Derived; pivotIndex?: number } {
  let dir: 1 | -1 | 0 = 0;
  let isStrict = false;
  for (let i = 0; i < signs.length; i += 1) {
    const d = direction(signs[i]!);
    if (d === 0) continue;
    if (dir === 0) dir = d;
    else if (dir !== d) return { derived: "none", pivotIndex: i };
    if (strict(signs[i]!)) isStrict = true;
  }
  if (dir === 0) return { derived: "=" };
  return { derived: dir === 1 ? (isStrict ? ">" : ">=") : isStrict ? "<" : "<=" };
}

export function entails(derived: Derived, rel: Rel): boolean {
  if (derived === "none") return false;
  if (derived === rel) return true;
  if (derived === ">") return rel === ">=";
  if (derived === "<") return rel === "<=";
  if (derived === "=") return rel === ">=" || rel === "<=";
  return false;
}

/** True when what is known rules the expression out entirely. */
export function contradicts(derived: Derived, rel: Rel): boolean {
  if (derived === "none") return false;
  const possible = possibleAtoms(derived);
  return possible.every((atom) => !atomSatisfies(atom, rel));
}

export type Atom = ">" | "=" | "<";

export function possibleAtoms(derived: Derived): Atom[] {
  if (derived === ">") return [">"];
  if (derived === "<") return ["<"];
  if (derived === "=") return ["="];
  if (derived === ">=") return [">", "="];
  if (derived === "<=") return ["<", "="];
  return [">", "=", "<"];
}

export function atomSatisfies(atom: Atom, rel: Rel): boolean {
  if (rel === ">") return atom === ">";
  if (rel === "<") return atom === "<";
  if (rel === "=") return atom === "=";
  if (rel === ">=") return atom !== "<";
  return atom !== ">";
}

export function derive(chains: readonly Chain[], x: string, y: string): { path: Path; derived: Derived; pivot?: string } {
  const path = pathBetween(chains, x, y);
  if (!path) throw new Error(`INE-001: ${x} and ${y} are not linked.`);
  const { derived, pivotIndex } = combineSigns(path.signs);
  return { path, derived, pivot: pivotIndex === undefined ? undefined : path.letters[pivotIndex] };
}

export function judge(chains: readonly Chain[], expr: Expr): Judgement {
  const { path, derived, pivot } = derive(chains, expr.left, expr.right);
  const verdict: Verdict = entails(derived, expr.rel) ? "true" : contradicts(derived, expr.rel) ? "false" : "unknown";
  return { expr, path, derived, verdict, pivot };
}

// ---------- independent proof: exhaustive search over every ordering of the letters ----------

type Constraint = readonly [string, Rel, string];

function bfsOrder(chains: readonly Chain[]): string[] {
  const all = lettersOf(chains);
  const adj = adjacency(chains);
  const order: string[] = [];
  for (const start of all) {
    if (order.includes(start)) continue;
    const queue = [start];
    order.push(start);
    while (queue.length) {
      const current = queue.shift()!;
      for (const edge of adj.get(current) ?? []) {
        if (order.includes(edge.to)) continue;
        order.push(edge.to);
        queue.push(edge.to);
      }
    }
  }
  return order;
}

function holds(a: number, rel: Rel, b: number): boolean {
  if (rel === ">") return a > b;
  if (rel === "<") return a < b;
  if (rel === "=") return a === b;
  if (rel === ">=") return a >= b;
  return a <= b;
}

export class OrderSearch {
  private readonly letters: string[];
  private readonly base: Constraint[];
  private readonly memo = new Map<string, boolean>();

  constructor(chains: readonly Chain[]) {
    this.letters = bfsOrder(chains);
    this.base = [];
    for (const chain of chains) {
      chain.signs.forEach((sign, i) => this.base.push([chain.letters[i]!, sign, chain.letters[i + 1]!]));
    }
    if (!this.satisfiable([])) throw new Error("INE-001 statements contradict each other.");
  }

  /**
   * Is there a ranking of all letters (a total preorder; ranks 0..n-1 cover every case) that meets
   * the statements plus the extra constraints? Exhaustive backtracking, so "no" is a proof.
   */
  satisfiable(extra: readonly Constraint[]): boolean {
    const key = extra.map((c) => c.join("")).join("|");
    const cached = this.memo.get(key);
    if (cached !== undefined) return cached;
    const constraints = [...this.base, ...extra];
    const letters = this.letters;
    const n = letters.length;
    const rank = new Map<string, number>();
    const check = (letter: string) => constraints.every(([a, rel, b]) => {
      if (a !== letter && b !== letter) return true;
      const ra = rank.get(a);
      const rb = rank.get(b);
      return ra === undefined || rb === undefined || holds(ra, rel, rb);
    });
    // n ranks are enough to place n letters in every possible order, ties included.
    const visit = (index: number): boolean => {
      if (index === n) return true;
      const letter = letters[index]!;
      for (let r = 0; r < n; r += 1) {
        rank.set(letter, r);
        if (check(letter) && visit(index + 1)) return true;
      }
      rank.delete(letter);
      return false;
    };
    const found = visit(0);
    this.memo.set(key, found);
    return found;
  }

  possible(x: string, y: string): Atom[] {
    const out: Atom[] = [];
    if (this.satisfiable([[x, ">", y]])) out.push(">");
    if (this.satisfiable([[x, "=", y]])) out.push("=");
    if (this.satisfiable([[x, "<", y]])) out.push("<");
    return out;
  }

  derived(x: string, y: string): Derived {
    const atoms = this.possible(x, y).join("");
    if (atoms === ">") return ">";
    if (atoms === "<") return "<";
    if (atoms === "=") return "=";
    if (atoms === ">=") return ">=";
    if (atoms === "=<") return "<=";
    return "none";
  }
}

/** Cross-checks the learner's path method against the exhaustive search; throws on any mismatch. */
export function proveJudgement(search: OrderSearch, judgement: Judgement): void {
  const searched = search.derived(judgement.expr.left, judgement.expr.right);
  if (searched !== judgement.derived) {
    throw new Error(
      `INE-001 solver mismatch for ${renderExpr(judgement.expr)}: path gives ${judgement.derived}, search gives ${searched}.`,
    );
  }
}

/** Two conclusions on the same pair that cannot both hold and together cover every possible case. */
export function isEitherOr(chains: readonly Chain[], first: Expr, second: Expr): boolean {
  const samePair = (first.left === second.left && first.right === second.right) ||
    (first.left === second.right && first.right === second.left);
  if (!samePair) return false;
  const b = first.left === second.left ? second : flipExpr(second);
  const { derived } = derive(chains, first.left, first.right);
  if (entails(derived, first.rel) || entails(derived, b.rel)) return false;
  const atoms = possibleAtoms(derived);
  return atoms.every((atom) => atomSatisfies(atom, first.rel) !== atomSatisfies(atom, b.rel));
}

export function t(lang: Lang, en: string, hi: string, pa: string): string {
  return lang === "en" ? en : lang === "hi" ? hi : pa;
}
