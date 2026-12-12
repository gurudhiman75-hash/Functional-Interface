/**
 * SEA-004 puzzle engine: a row of n persons, a hidden arrangement and a set of
 * true clues thinned until exactly one arrangement satisfies them all (checked
 * by enumerating every permutation). Queries are then computed from that single
 * arrangement. No frozen SEA-001..003 file is involved.
 */
export type Lang = "en" | "hi" | "pa";
export type Gender = "M" | "F" | "N";

export interface Person { id: string; g: Gender; en: string; hi: string; pa: string }

export type Clue =
  | { t: "END_LEFT"; a: number }
  | { t: "END_RIGHT"; a: number }
  | { t: "FROM_LEFT"; a: number; k: number }
  | { t: "FROM_RIGHT"; a: number; k: number }
  | { t: "IMM_LEFT"; a: number; b: number }   // a sits immediately to the left of b
  | { t: "IMM_RIGHT"; a: number; b: number }  // a sits immediately to the right of b
  | { t: "NEXT"; a: number; b: number }
  | { t: "NOT_NEXT"; a: number; b: number }
  | { t: "BETWEEN"; a: number; b: number; k: number };

export type Globals = { alternate?: boolean; couples?: readonly [number, number][] };

export function rng(seed: number) {
  let s = (seed ^ 0x9e3779b9) >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
export function shuffle<T>(a: readonly T[], next: () => number): T[] {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}
export function pick<T>(a: readonly T[], next: () => number): T { return a[Math.floor(next() * a.length)]!; }

export function permutations(n: number): number[][] {
  const out: number[][] = [];
  const cur: number[] = [];
  const used = new Array(n).fill(false);
  (function rec() {
    if (cur.length === n) { out.push([...cur]); return; }
    for (let i = 0; i < n; i++) if (!used[i]) { used[i] = true; cur.push(i); rec(); cur.pop(); used[i] = false; }
  })();
  return out;
}

/** order[seat] = person index; pos[person] = seat. */
export function posOf(order: readonly number[]): number[] {
  const pos: number[] = [];
  order.forEach((p, s) => { pos[p] = s; });
  return pos;
}

export function holds(c: Clue, pos: readonly number[], n: number): boolean {
  switch (c.t) {
    case "END_LEFT": return pos[c.a] === 0;
    case "END_RIGHT": return pos[c.a] === n - 1;
    case "FROM_LEFT": return pos[c.a] === c.k - 1;
    case "FROM_RIGHT": return pos[c.a] === n - c.k;
    case "IMM_LEFT": return pos[c.a]! === pos[c.b]! - 1;
    case "IMM_RIGHT": return pos[c.a]! === pos[c.b]! + 1;
    case "NEXT": return Math.abs(pos[c.a]! - pos[c.b]!) === 1;
    case "NOT_NEXT": return Math.abs(pos[c.a]! - pos[c.b]!) !== 1;
    case "BETWEEN": return Math.abs(pos[c.a]! - pos[c.b]!) === c.k + 1;
  }
}

export function globalsHold(g: Globals, order: readonly number[], people: readonly Person[]): boolean {
  if (g.alternate) {
    for (let s = 0; s + 1 < order.length; s++) if (people[order[s]!]!.g === people[order[s + 1]!]!.g) return false;
  }
  if (g.couples) {
    const pos = posOf(order);
    for (const [a, b] of g.couples) if (Math.abs(pos[a]! - pos[b]!) !== 1) return false;
  }
  return true;
}

function randomTrueClue(order: readonly number[], n: number, next: () => number): Clue {
  const pos = posOf(order);
  const types = ["END_LEFT", "END_RIGHT", "FROM_LEFT", "FROM_RIGHT", "IMM_LEFT", "IMM_RIGHT", "NEXT", "NOT_NEXT", "BETWEEN", "BETWEEN", "IMM_LEFT", "IMM_RIGHT"] as const;
  for (;;) {
    const t = pick(types, next);
    const a = Math.floor(next() * n);
    const b = Math.floor(next() * n);
    if (t === "END_LEFT") { if (pos[a] === 0) return { t, a }; }
    else if (t === "END_RIGHT") { if (pos[a] === n - 1) return { t, a }; }
    else if (t === "FROM_LEFT") { const k = pos[a]! + 1; if (k >= 2 && k <= n - 1) return { t, a, k }; }
    else if (t === "FROM_RIGHT") { const k = n - pos[a]!; if (k >= 2 && k <= n - 1) return { t, a, k }; }
    else if (a !== b) {
      if (t === "IMM_LEFT" && pos[a] === pos[b]! - 1) return { t, a, b };
      if (t === "IMM_RIGHT" && pos[a] === pos[b]! + 1) return { t, a, b };
      if (t === "NEXT" && Math.abs(pos[a]! - pos[b]!) === 1) return { t, a, b };
      if (t === "NOT_NEXT" && Math.abs(pos[a]! - pos[b]!) !== 1) return { t, a, b };
      if (t === "BETWEEN") { const d = Math.abs(pos[a]! - pos[b]!) - 1; if (d >= 1 && d <= 3) return { t, a, b, k: d }; }
    }
  }
}

export function countSolutions(n: number, clues: readonly Clue[], g: Globals, people: readonly Person[], all: readonly number[][]): number {
  let c = 0;
  for (const order of all) {
    if (!globalsHold(g, order, people)) continue;
    const pos = posOf(order);
    if (clues.every((cl) => holds(cl, pos, n))) c++;
  }
  return c;
}

/** Hidden order + clues with exactly one satisfying arrangement. */
export function buildPuzzle(people: readonly Person[], g: Globals, next: () => number, maxClues = 12) {
  const n = people.length;
  const all = permutations(n);
  const base = all.filter((o) => globalsHold(g, o, people));
  const order = base[Math.floor(next() * base.length)]!;
  let sols = base;
  const clues: Clue[] = [];
  const keyOf = (c: Clue) => JSON.stringify(c);
  const seen = new Set<string>();
  let guard = 0;
  while (sols.length > 1 && guard++ < 400) {
    const c = randomTrueClue(order, n, next);
    if (seen.has(keyOf(c))) continue;
    const after = sols.filter((o) => holds(c, posOf(o), n));
    if (after.length === sols.length) continue; // adds nothing
    seen.add(keyOf(c));
    clues.push(c);
    sols = after;
  }
  if (sols.length !== 1 || clues.length > maxClues) return null;
  // prune redundant clues
  for (const c of shuffle(clues, next)) {
    const rest = clues.filter((x) => x !== c);
    const left = base.filter((o) => { const p = posOf(o); return rest.every((cl) => holds(cl, p, n)); });
    if (left.length === 1) clues.splice(clues.indexOf(c), 1);
  }
  return { order, clues };
}
