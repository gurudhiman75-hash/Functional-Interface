/**
 * DSF-001 exam-v2 audit.
 *
 * Every reasoning question is solved again here from its printed English text alone, with solvers
 * written for this test (they share no code with the generators). Each subset of statements is
 * checked for sufficiency, and the answer class that follows must be the one the question marks
 * correct, with no other option that a careful student could defend.
 *
 * Quant questions are checked against their solved model with an independent floating-point rank
 * test, and every "not sufficient" verdict must come with a natural counterexample that fits the
 * statements but gives a different answer.
 *
 * Batch checks: option counts (banking 5, SSC 4, three-statement 5), one correct option, answers
 * spread across the batch, no LaTeX or template leftovers, and Hindi and Punjabi text written in
 * their own scripts.
 */

import assert from "node:assert/strict";
import { DSF_EXAM_V2_LANES, generateDsfExamV2Batch } from "./question-studio.ts";

type AnyQ = Readonly<Record<string, any>>;
type Verdicts = Record<number, boolean>;

const failures: string[] = [];
function check(condition: boolean, message: string): void {
  if (!condition) failures.push(message);
}

// ---------------------------------------------------------------- text helpers

function clausesOf(statement: string): string[] {
  return statement
    .trim()
    .replace(/\.$/, "")
    .replace(/^[A-Z][a-z]+ remembers that /, "")
    .split(/,\s+(?:and\s+)?/)
    .map((part) => part.trim().replace(/^it /, "the event "))
    .filter(Boolean);
}

/** Lower-cases a sentence-opening word ("Only", "The"), never a name. */
function lc(text: string): string {
  return /^(Only|Exactly|No|The|It) /.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}

class Unparsed extends Error {}
function fail(kind: string, text: string): never {
  throw new Unparsed(`${kind}: cannot read "${text}"`);
}

function masksOf(count: number): number[] {
  return Array.from({ length: (1 << count) - 1 }, (_, i) => i + 1);
}

function permutations<T>(items: readonly T[]): T[][] {
  if (items.length <= 1) return [items.slice()];
  const out: T[][] = [];
  items.forEach((item, i) => {
    for (const rest of permutations([...items.slice(0, i), ...items.slice(i + 1)])) out.push([item, ...rest]);
  });
  return out;
}

/** Sufficiency by brute force: the answer is the same in every world that fits the chosen statements. */
function bruteVerdicts<W>(worlds: readonly W[], statements: readonly ((w: W) => boolean)[], answer: (w: W) => string): Verdicts {
  const verdicts: Verdicts = {};
  for (const mask of masksOf(statements.length)) {
    const fits = worlds.filter((w) => statements.every((holds, s) => !(mask & (1 << s)) || holds(w)));
    if (!fits.length) throw new Error("no world fits the statements together");
    verdicts[mask] = new Set(fits.map(answer)).size === 1;
  }
  return verdicts;
}

// ---------------------------------------------------------------- ranking

const WORD_NUM: Record<string, number> = { no: 0, one: 1, two: 2, three: 3, four: 4 };
const ORD_NUM: Record<string, number> = { second: 2, third: 3, fourth: 4 };

function solveRanking(q: AnyQ): Verdicts {
  const intro = q.stem.split("\n")[0] as string;
  const names = intro.match(/^(.*) are five /)![1]!.split(/, | and /);
  assert.equal(names.length, 5, intro);
  const HIGH = "(?:taller|older)";
  const LOW = "(?:shorter|younger)";
  const N = "([A-Z][a-z]*)";
  // world[i] = rank of names[i], 0 = highest.
  type Pred = (rank: Record<string, number>) => boolean;
  const clause = (raw: string): Pred => {
    const c = lc(raw);
    let m: RegExpMatchArray | null;
    if ((m = c.match(new RegExp(`^${N} is ${HIGH} than ${N} but ${LOW} than ${N}$`, "i")))) { const [, a, b, h] = m; return (r) => r[a!]! < r[b!]! && r[a!]! > r[h!]!; }
    if ((m = c.match(new RegExp(`^${N} scored more marks than ${N} but fewer than ${N}$`, "i")))) { const [, a, b, h] = m; return (r) => r[a!]! < r[b!]! && r[a!]! > r[h!]!; }
    if ((m = c.match(new RegExp(`^${N} is ${HIGH} than ${N}$`, "i")))) { const [, a, b] = m; return (r) => r[a!]! < r[b!]!; }
    if ((m = c.match(new RegExp(`^${N} is ${LOW} than ${N}$`, "i")))) { const [, a, b] = m; return (r) => r[a!]! > r[b!]!; }
    if ((m = c.match(new RegExp(`^${N} scored more marks than ${N}$`, "i")))) { const [, a, b] = m; return (r) => r[a!]! < r[b!]!; }
    if ((m = c.match(new RegExp(`^${N} scored fewer marks than ${N}$`, "i")))) { const [, a, b] = m; return (r) => r[a!]! > r[b!]!; }
    if ((m = c.match(new RegExp(`^(?:only|exactly) (one|two|three|four) (?:person|persons|student|students) (?:is|are) ${HIGH} than ${N}$`, "i")))) { const n = WORD_NUM[m[1]!]!; const a = m[2]!; return (r) => r[a]! === n; }
    if ((m = c.match(new RegExp(`^(?:only|exactly) (one|two|three|four) (?:student|students) scored more marks than ${N}$`, "i")))) { const n = WORD_NUM[m[1]!]!; const a = m[2]!; return (r) => r[a]! === n; }
    if ((m = c.match(new RegExp(`^no one (?:is ${HIGH} than|scored more marks than) ${N}$`, "i")))) { const a = m[1]!; return (r) => r[a]! === 0; }
    if ((m = c.match(new RegExp(`^${N} is not the (tallest|oldest)$`, "i"))) || (m = c.match(new RegExp(`^${N} did not score the (highest) marks$`, "i")))) { const a = m[1]!; return (r) => r[a]! !== 0; }
    if ((m = c.match(new RegExp(`^${N} is not the (shortest|youngest)$`, "i"))) || (m = c.match(new RegExp(`^${N} did not score the (lowest) marks$`, "i")))) { const a = m[1]!; return (r) => r[a]! !== 4; }
    if ((m = c.match(new RegExp(`^${N} is the (tallest|oldest)$`, "i"))) || (m = c.match(new RegExp(`^${N} scored the (highest) marks$`, "i")))) { const a = m[1]!; return (r) => r[a]! === 0; }
    if ((m = c.match(new RegExp(`^${N} is the (shortest|youngest)$`, "i"))) || (m = c.match(new RegExp(`^${N} scored the (lowest) marks$`, "i")))) { const a = m[1]!; return (r) => r[a]! === 4; }
    if ((m = c.match(new RegExp(`^${N} is the (second|third|fourth) (?:tallest|oldest)$`, "i"))) || (m = c.match(new RegExp(`^${N} scored the (second|third|fourth) highest marks$`, "i")))) { const a = m[1]!; const k = ORD_NUM[m[2]!]! - 1; return (r) => r[a]! === k; }
    return fail("ranking", raw);
  };
  const question = q.stem.split("\n")[1] as string;
  let answer: (r: Record<string, number>) => string;
  let m: RegExpMatchArray | null;
  const byRank = (k: number) => (r: Record<string, number>) => names.find((n) => r[n] === k)!;
  if (/^Who is the (tallest|oldest) among/.test(question) || /^Who scored the highest marks among/.test(question)) answer = byRank(0);
  else if (/^Who is the (shortest|youngest) among/.test(question) || /^Who scored the lowest marks among/.test(question)) answer = byRank(4);
  else if ((m = question.match(/^Who is the (second|third|fourth) (?:tallest|oldest) among/)) || (m = question.match(/^Who scored the (second|third|fourth) highest marks among/))) answer = byRank(ORD_NUM[m[1]!]! - 1);
  else if ((m = question.match(/^Is ([A-Z][a-z]*) (taller|older) than ([A-Z][a-z]*)\?$/)) || (m = question.match(/^Did ([A-Z][a-z]*) score (more) marks than ([A-Z][a-z]*)\?$/))) { const [, a, , b] = m; answer = (r) => String(r[a!]! < r[b!]!); }
  else if ((m = question.match(/^Is ([A-Z][a-z]*) (shorter|younger) than ([A-Z][a-z]*)\?$/)) || (m = question.match(/^Did ([A-Z][a-z]*) score (fewer) marks than ([A-Z][a-z]*)\?$/))) { const [, a, , b] = m; answer = (r) => String(r[a!]! > r[b!]!); }
  else if ((m = question.match(/^How many (?:of them|students) (?:are (?:taller|older) than|scored more marks than) ([A-Z][a-z]*)\?$/))) { const a = m[1]!; answer = (r) => String(r[a]!); }
  else return fail("ranking question", question);
  const worlds = permutations([0, 1, 2, 3, 4]).map((ranks) => Object.fromEntries(names.map((n, i) => [n, ranks[i]!])) as Record<string, number>);
  const preds = (q.statements as { text: string }[]).map((s) => { const ps = clausesOf(s.text).map(clause); return (r: Record<string, number>) => ps.every((p) => p(r)); });
  return bruteVerdicts(worlds, preds, answer);
}

// ---------------------------------------------------------------- seating

function solveSeating(q: AnyQ): Verdicts {
  const intro = q.stem.split("\n")[0] as string;
  const row = /sit in a row facing north/.test(intro);
  const circle = /around a circular table, facing the centre/.test(intro);
  assert.ok(row || circle, intro);
  const names = intro.match(/^(?:Five persons|Six friends) (.*) sit /)![1]!.split(/, | and /);
  const n = names.length;
  // Row: seats left to right. Circle: seats clockwise seen from above; facing the centre, a person's left is clockwise.
  const posOf = (w: string[], x: string) => w.indexOf(x);
  const at = (w: string[], x: string, side: "left" | "right", k: number): string | undefined => {
    const i = posOf(w, x);
    if (row) { const j = side === "right" ? i + k : i - k; return j >= 0 && j < n ? w[j] : undefined; }
    const j = side === "left" ? (i + k) % n : (i - k + 4 * n) % n;
    return w[j];
  };
  const dist = (w: string[], a: string, b: string) => { const d = Math.abs(posOf(w, a) - posOf(w, b)); return row ? d : Math.min(d, n - d); };
  const K: Record<string, number> = { immediate: 1, second: 2, third: 3 };
  type Pred = (w: string[]) => boolean;
  const clause = (raw: string): Pred => {
    const c = lc(raw);
    let m: RegExpMatchArray | null;
    if ((m = c.match(/^([A-Z]) sits to the immediate (left|right) of ([A-Z])$/i))) { const [, a, side, b] = m; return (w) => at(w, b!, side as "left", 1) === a; }
    if ((m = c.match(/^([A-Z]) sits (second|third) to the (left|right) of ([A-Z])$/i))) { const [, a, k, side, b] = m; return (w) => at(w, b!, side as "left", K[k!]!) === a; }
    if ((m = c.match(/^([A-Z]) sits next to ([A-Z])$/i))) { const [, a, b] = m; return (w) => dist(w, a!, b!) === 1; }
    if ((m = c.match(/^([A-Z]) does not sit next to ([A-Z])$/i))) { const [, a, b] = m; return (w) => dist(w, a!, b!) !== 1; }
    if ((m = c.match(/^only (one|two|three) persons? sits? between ([A-Z]) and ([A-Z])$/i))) { const k = WORD_NUM[m[1]!]!; const [, , a, b] = m; return (w) => dist(w, a!, b!) === k + 1; }
    if ((m = c.match(/^([A-Z]) sits at one of the extreme ends$/i))) { const a = m[1]!; return (w) => posOf(w, a) === 0 || posOf(w, a) === n - 1; }
    if ((m = c.match(/^([A-Z]) does not sit at either end of the row$/i))) { const a = m[1]!; return (w) => posOf(w, a) !== 0 && posOf(w, a) !== n - 1; }
    if ((m = c.match(/^([A-Z]) sits at the extreme (left|right) end$/i))) { const [, a, side] = m; return (w) => posOf(w, a!) === (side === "left" ? 0 : n - 1); }
    if ((m = c.match(/^([A-Z]) sits opposite ([A-Z])$/i))) { const [, a, b] = m; return (w) => dist(w, a!, b!) === n / 2; }
    return fail("seating", raw);
  };
  const question = q.stem.split("\n")[1] as string;
  let answer: (w: string[]) => string;
  let m: RegExpMatchArray | null;
  if (question === "Who sits in the middle of the row?") answer = (w) => w[2]!;
  else if ((m = question.match(/^Who sits at the extreme (left|right) end of the row\?$/))) { const side = m[1]; answer = (w) => (side === "left" ? w[0]! : w[n - 1]!); }
  else if ((m = question.match(/^Who sits to the immediate (left|right) of ([A-Z])\?$/))) { const [, side, x] = m; answer = (w) => at(w, x!, side as "left", 1) ?? "nobody"; }
  else if ((m = question.match(/^Who sits (second|third) to the (left|right) of ([A-Z])\?$/))) { const [, k, side, x] = m; answer = (w) => at(w, x!, side as "left", K[k!]!) ?? "nobody"; }
  else if ((m = question.match(/^Who sits opposite ([A-Z])\?$/))) { const x = m[1]!; answer = (w) => at(w, x, "left", n / 2)!; }
  else return fail("seating question", question);
  const worlds = permutations(names);
  const preds = (q.statements as { text: string }[]).map((s) => { const ps = clausesOf(s.text).map(clause); return (w: string[]) => ps.every((p) => p(w)); });
  const verdicts = bruteVerdicts(worlds, preds, answer);
  // The question must have a person as its answer.
  const all = worlds.filter((w) => preds.every((p) => p(w)));
  check(all.some((w) => answer(w) !== "nobody"), `${q.questionId}: no one sits in the asked seat`);
  return verdicts;
}

// ---------------------------------------------------------------- direction

type Pair = readonly [number, number]; // value, multiple of a vanishing epsilon
const INF: Pair = [Infinity, 0];
const less = (a: Pair, b: Pair) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
const plus = (a: Pair, b: Pair): Pair => [a[0] + b[0], a[1] + b[1]];

function solveDirection(q: AnyQ): Verdicts {
  const intro = q.stem.split("\n")[0] as string;
  const names = intro.match(/^(.*) are five points on a flat ground\.$/)![1]!.split(/, | and /);
  const idx = (x: string) => { const i = names.indexOf(x); if (i < 0) fail("direction point", x); return i; };
  const UNIT: Record<string, Pair> = { north: [0, 1], south: [0, -1], east: [1, 0], west: [-1, 0], "north-east": [1, 1], "north-west": [-1, 1], "south-east": [1, -1], "south-west": [-1, -1] };
  // Each fact: per axis, a - b = c exactly, or the sign of a - b.
  type Axis = { a: number; b: number; exact?: number; sign?: 1 | -1 | 0 };
  const factsOf = (raw: string): [Axis, Axis] => {
    const c = lc(raw);
    let m: RegExpMatchArray | null;
    if ((m = c.match(/^([A-Z]) is (\d+) m (north|south|east|west) of ([A-Z])$/i))) {
      const [, a, d, dir, b] = m; const u = UNIT[dir!.toLowerCase()]!; const dd = Number(d);
      return [{ a: idx(a!), b: idx(b!), exact: u[0] * dd }, { a: idx(a!), b: idx(b!), exact: u[1] * dd }];
    }
    if ((m = c.match(/^([A-Z]) is to the (north|south|east|west|north-east|north-west|south-east|south-west) of ([A-Z])$/i))) {
      const [, a, dir, b] = m; const u = UNIT[dir!.toLowerCase()]!;
      return [{ a: idx(a!), b: idx(b!), sign: u[0] as 1 }, { a: idx(a!), b: idx(b!), sign: u[1] as 1 }];
    }
    return fail("direction", raw);
  };
  /** Bounds of x_p - x_t on one axis: [lowest, highest], each with its epsilon part. */
  const bounds = (axisFacts: Axis[], p: number, t: number): { lo: Pair; hi: Pair } => {
    const d: Pair[][] = names.map((_, i) => names.map((__, j) => (i === j ? ([0, 0] as Pair) : INF)));
    const edge = (u: number, v: number, w: Pair) => { if (less(w, d[u]![v]!)) d[u]![v] = w; }; // x_v <= x_u + w
    for (const f of axisFacts) {
      if (f.exact !== undefined) { edge(f.b, f.a, [f.exact, 0]); edge(f.a, f.b, [-f.exact, 0]); }
      else if (f.sign === 0) { edge(f.b, f.a, [0, 0]); edge(f.a, f.b, [0, 0]); }
      else if (f.sign === 1) edge(f.a, f.b, [0, -1]); // x_a > x_b
      else edge(f.b, f.a, [0, -1]); // x_a < x_b
    }
    for (let k = 0; k < names.length; k += 1) for (let i = 0; i < names.length; i += 1) for (let j = 0; j < names.length; j += 1) {
      if (d[i]![k]![0] === Infinity || d[k]![j]![0] === Infinity) continue;
      const via = plus(d[i]![k]!, d[k]![j]!);
      if (less(via, d[i]![j]!)) d[i]![j] = via;
    }
    for (let i = 0; i < names.length; i += 1) if (less(d[i]![i]!, [0, 0])) throw new Error(`${q.questionId}: direction facts contradict each other`);
    const hi = d[t]![p]!; const back = d[p]![t]!;
    return { lo: [-back[0], -back[1]], hi };
  };
  const question = q.stem.split("\n")[1] as string;
  let m = question.match(/^In which direction is ([A-Z]) with respect to ([A-Z])\?$/);
  const kind = m ? "direction" : "distance";
  if (!m) m = question.match(/^What is the shortest distance between ([A-Z]) and ([A-Z])\?$/);
  if (!m) fail("direction question", question);
  const p = idx(m[1]!); const t = idx(m[2]!);
  const statements = (q.statements as { text: string }[]).map((s) => clausesOf(s.text).map(factsOf));
  const verdicts: Verdicts = {};
  for (const mask of masksOf(statements.length)) {
    const facts = statements.flatMap((group, s) => (mask & (1 << s) ? group : []));
    const axes = [0, 1].map((axis) => bounds(facts.map((f) => f[axis as 0 | 1]), p, t));
    if (kind === "distance") {
      verdicts[mask] = axes.every(({ lo, hi }) => hi[0] !== Infinity && lo[0] !== -Infinity && lo[1] === 0 && hi[1] === 0 && lo[0] === hi[0]);
    } else {
      const sign = ({ lo, hi }: { lo: Pair; hi: Pair }) => {
        if (less([0, 0], lo)) return 1;
        if (less(hi, [0, 0])) return -1;
        if (lo[0] === 0 && lo[1] === 0 && hi[0] === 0 && hi[1] === 0) return 0;
        return undefined;
      };
      const signs = axes.map(sign);
      verdicts[mask] = signs.every((s) => s !== undefined) && !(signs[0] === 0 && signs[1] === 0);
    }
  }
  return verdicts;
}

// ---------------------------------------------------------------- blood relations

function solveBlood(q: AnyQ): Verdicts {
  const question = q.stem.split("\n").at(-1) as string;
  const qm = question.match(/^How is ([A-Z]) related to ([A-Z])\?$/);
  if (!qm) fail("blood question", question);
  const [, P, Q] = qm;
  type Fact = { kind: "rel"; a: string; rel: "parent" | "child" | "sibling" | "spouse"; g: "m" | "f"; b: string } | { kind: "gender"; a: string; g: "m" | "f" };
  const WORDS: Record<string, ["parent" | "child" | "sibling" | "spouse", "m" | "f"]> = {
    father: ["parent", "m"], mother: ["parent", "f"], son: ["child", "m"], daughter: ["child", "f"],
    brother: ["sibling", "m"], sister: ["sibling", "f"], husband: ["spouse", "m"], wife: ["spouse", "f"],
  };
  const factOf = (raw: string): Fact => {
    const c = lc(raw);
    let m: RegExpMatchArray | null;
    if ((m = c.match(/^([A-Z]) is the (father|mother|son|daughter|brother|sister|husband|wife) of ([A-Z])$/i))) {
      const [rel, g] = WORDS[m[2]!]!; return { kind: "rel", a: m[1]!, rel, g, b: m[3]! };
    }
    if ((m = c.match(/^([A-Z]) is a (man|woman)$/i))) return { kind: "gender", a: m[1]!, g: m[2] === "man" ? "m" : "f" };
    return fail("blood", raw);
  };
  const statements = (q.statements as { text: string }[]).map((s) => clausesOf(s.text).map(factOf));
  const verdicts: Verdicts = {};
  for (const mask of masksOf(statements.length)) {
    const facts = statements.flatMap((group, s) => (mask & (1 << s) ? group : []));
    // Each person belongs to a birth family (as a child) and a marriage family (as a parent).
    const parentOf = new Map<string, string>();
    const find = (x: string): string => { const up = parentOf.get(x); if (!up || up === x) return x; const root = find(up); parentOf.set(x, root); return root; };
    const union = (x: string, y: string) => { const a = find(x); const b = find(y); if (a !== b) parentOf.set(a, b); };
    const birth = (x: string) => find(`B:${x}`);
    const marr = (x: string) => find(`M:${x}`);
    const gender = new Map<string, "m" | "f">();
    const people = new Set<string>([P!, Q!]);
    for (const f of facts) {
      people.add(f.a);
      if (f.kind === "gender") { gender.set(f.a, f.g); continue; }
      people.add(f.b);
      gender.set(f.a, f.g);
      if (f.rel === "parent") union(`M:${f.a}`, `B:${f.b}`);
      if (f.rel === "child") union(`B:${f.a}`, `M:${f.b}`);
      if (f.rel === "sibling") union(`B:${f.a}`, `B:${f.b}`);
      if (f.rel === "spouse") union(`M:${f.a}`, `M:${f.b}`);
    }
    // A married couple is a man and a woman.
    for (let round = 0; round < 3; round += 1) {
      for (const x of people) for (const y of people) {
        if (x !== y && marr(x) === marr(y) && gender.has(x) && !gender.has(y)) gender.set(y, gender.get(x) === "m" ? "f" : "m");
      }
    }
    const one = (x: string, y: string): string | undefined => {
      if (x === y) return undefined;
      if (marr(x) === marr(y)) return "M";
      if (marr(x) === birth(y)) return "D"; // x is a parent of y
      if (birth(x) === marr(y)) return "U"; // x is a child of y
      if (birth(x) === birth(y)) return "S";
      return undefined;
    };
    let sufficient = false;
    const direct = one(P!, Q!);
    if (direct) sufficient = gender.has(P!);
    else {
      const NEEDS_MIDDLE: Record<string, boolean> = { UU: true, DD: true, SD: true, US: true, DM: false, MU: false };
      const routes = [...people].flatMap((x) => {
        const r1 = one(P!, x); const r2 = one(x, Q!);
        return r1 && r2 && `${r1}${r2}` in NEEDS_MIDDLE ? [{ x, shape: `${r1}${r2}` }] : [];
      });
      sufficient = gender.has(P!) && routes.some((route) => !NEEDS_MIDDLE[route.shape] || gender.has(route.x));
      // A route whose middle gender is unknown would leave paternal or maternal open.
      check(!(gender.has(P!) && routes.length && !sufficient), `${q.questionId}: ${P} and ${Q} are linked but the side of the family is unknown`);
    }
    verdicts[mask] = sufficient;
  }
  return verdicts;
}

// ---------------------------------------------------------------- inequality

function solveInequality(q: AnyQ): Verdicts {
  const question = q.stem.split("\n").at(-1) as string;
  type Op = ">" | "≥" | "=" | "≤" | "<";
  let x: string; let y: string; let ask: Op | "relation";
  let m = question.match(/^What is the relation between ([A-Z]) and ([A-Z])\?$/);
  if (m) { x = m[1]!; y = m[2]!; ask = "relation"; }
  else if ((m = question.match(/^Is ([A-Z]) (>|≥|=|≤|<) ([A-Z])\?$/))) { x = m[1]!; ask = m[2] as Op; y = m[3]!; }
  else return fail("inequality question", question);
  const atomsOf = (text: string) => text.split(/,\s*/).flatMap((chain) => {
    const tokens = chain.trim().split(/\s+/);
    if (tokens.length < 3 || tokens.length % 2 === 0) fail("inequality", chain);
    const out: { u: string; op: Op; v: string }[] = [];
    for (let i = 1; i < tokens.length; i += 2) {
      if (!/^[A-Z]$/.test(tokens[i - 1]!) || !/^[A-Z]$/.test(tokens[i + 1]!) || !["<", "≤", "=", "≥", ">"].includes(tokens[i]!)) fail("inequality", chain);
      out.push({ u: tokens[i - 1]!, op: tokens[i] as Op, v: tokens[i + 1]! });
    }
    return out;
  });
  const statements = (q.statements as { text: string }[]).map((s) => atomsOf(s.text.replace(/\.$/, "")));
  const verdicts: Verdicts = {};
  for (const mask of masksOf(statements.length)) {
    const atoms = statements.flatMap((group, s) => (mask & (1 << s) ? group : []));
    const letters = [...new Set([x, y, ...atoms.flatMap((a) => [a.u, a.v])])];
    // ge[a][b]: 0 nothing known, 1 a ≥ b, 2 a > b.
    const ge = new Map<string, number>();
    const key = (a: string, b: string) => `${a}${b}`;
    const set = (a: string, b: string, v: number) => { if ((ge.get(key(a, b)) ?? 0) < v) ge.set(key(a, b), v); };
    for (const l of letters) set(l, l, 1);
    for (const { u, op, v } of atoms) {
      if (op === ">") set(u, v, 2); if (op === "≥") set(u, v, 1);
      if (op === "<") set(v, u, 2); if (op === "≤") set(v, u, 1);
      if (op === "=") { set(u, v, 1); set(v, u, 1); }
    }
    for (const k of letters) for (const i of letters) for (const j of letters) {
      const a = ge.get(key(i, k)) ?? 0; const b = ge.get(key(k, j)) ?? 0;
      if (a && b) set(i, j, Math.max(a, b));
    }
    for (const l of letters) assert.notEqual(ge.get(key(l, l)), 2, `${q.questionId}: inequality chains contradict each other`);
    const xy = ge.get(key(x, y)) ?? 0; const yx = ge.get(key(y, x)) ?? 0;
    const possible = new Set<string>();
    if (!yx) possible.add(">");
    if (xy !== 2 && yx !== 2) possible.add("=");
    if (!xy) possible.add("<");
    if (ask === "relation") verdicts[mask] = possible.size === 1;
    else {
      const yes: Record<Op, string[]> = { ">": [">"], "≥": [">", "="], "=": ["="], "≤": ["<", "="], "<": ["<"] };
      const answers = new Set([...possible].map((r) => yes[ask as Op].includes(r)));
      verdicts[mask] = answers.size === 1;
    }
  }
  return verdicts;
}

// ---------------------------------------------------------------- coding

function solveCoding(q: AnyQ): Verdicts {
  const question = q.stem.split("\n").at(-1) as string;
  let target: { word?: string; code?: string };
  let m = question.match(/^What is the code for '([a-z]+)'\?$/);
  if (m) target = { word: m[1]! };
  else if ((m = question.match(/^What does '([a-z]+)' stand for\?$/))) target = { code: m[1]! };
  else return fail("coding question", question);
  const sentenceOf = (raw: string) => {
    const s = raw.match(/^'([a-z ]+)' is written as '([a-z ]+)'$/i);
    if (!s) fail("coding", raw);
    const words = s[1]!.split(" "); const codes = s[2]!.split(" ");
    assert.equal(words.length, codes.length, raw);
    return { words, codes };
  };
  const statements = (q.statements as { text: string }[]).map((s) => clausesOf(s.text).map(sentenceOf));
  const verdicts: Verdicts = {};
  for (const mask of masksOf(statements.length)) {
    const sentences = statements.flatMap((group, s) => (mask & (1 << s) ? group : []));
    const words = [...new Set(sentences.flatMap((s) => s.words))];
    const codes = [...new Set(sentences.flatMap((s) => s.codes))];
    if (words.length !== codes.length) throw new Error(`${q.questionId}: code sentences cannot all be true`);
    const answers = new Set<string>();
    const assign = new Map<string, string>();
    const used = new Set<string>();
    const fits = () => sentences.every((s) => s.words.every((w) => s.codes.includes(assign.get(w)!)));
    const walk = (i: number) => {
      if (i === words.length) {
        if (!fits()) return;
        if (target.word) answers.add(assign.get(target.word) ?? "?");
        else answers.add(words.find((w) => assign.get(w) === target.code) ?? "?");
        return;
      }
      const w = words[i]!;
      for (const c of codes) {
        if (used.has(c) || !sentences.every((s) => !s.words.includes(w) || s.codes.includes(c))) continue;
        assign.set(w, c); used.add(c); walk(i + 1); used.delete(c); assign.delete(w);
      }
    };
    walk(0);
    if (!answers.size) throw new Error(`${q.questionId}: no code assignment fits`);
    verdicts[mask] = answers.size === 1 && !answers.has("?");
  }
  return verdicts;
}

// ---------------------------------------------------------------- calendar

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
function realWeekday(day: number, month: string, year: number): number {
  const js = new Date(Date.UTC(year, MONTHS.indexOf(month), day)).getUTCDay(); // 0 = Sunday
  return (js + 6) % 7;
}

function solveCalendar(q: AnyQ): Verdicts {
  const lines = (q.stem as string).split("\n");
  const question = lines.at(-1)!;
  const texts = (q.statements as { text: string }[]).map((s) => s.text);
  let m = question.match(/^What day of the week was (\d+) ([A-Z][a-z]+) (\d{4})\?$/);
  if (m) {
    const [, d, mon, y] = m; const truth = realWeekday(Number(d), mon!, Number(y));
    const target = `${d} ${mon} ${y}`;
    const clause = (raw: string): ((w: number) => boolean) => {
      let c: RegExpMatchArray | null;
      if ((c = raw.match(/^(\d+) ([A-Z][a-z]+) (\d{4}) was a ([A-Z][a-z]+)$/))) {
        const [, ad, am, ay, wd] = c;
        const real = realWeekday(Number(ad), am!, Number(ay));
        check(WEEKDAYS[real] === wd, `${q.questionId}: "${raw}" is not true on the calendar`);
        if (`${ad} ${am} ${ay}` === target) return (w) => WEEKDAYS[w] === wd;
        // Knowing the anchor's weekday fixes the target's: the gap in days is fixed.
        const gap = Math.round((Date.UTC(Number(y), MONTHS.indexOf(mon!), Number(d)) - Date.UTC(Number(ay), MONTHS.indexOf(am!), Number(ad))) / 86400000);
        const implied = (((WEEKDAYS.indexOf(wd!) + gap) % 7) + 7) % 7;
        return (w) => w === implied;
      }
      if ((c = raw.match(/^(\d+ [A-Z][a-z]+ \d{4}) was not a ([A-Z][a-z]+)$/)) && c[1] === target) { const wd = WEEKDAYS.indexOf(c[2]!); return (w) => w !== wd; }
      if ((c = raw.match(/^(\d+ [A-Z][a-z]+ \d{4}) was neither a Saturday nor a Sunday$/)) && c[1] === target) return (w) => w < 5;
      return fail("calendar", raw);
    };
    const preds = texts.map((t) => { const ps = clausesOf(t).map(clause); return (w: number) => ps.every((p) => p(w)); });
    const worlds = [0, 1, 2, 3, 4, 5, 6];
    check(preds.every((p) => p(truth)), `${q.questionId}: a statement is false for the real calendar`);
    return bruteVerdicts(worlds, preds, String);
  }
  const intro = lines.slice(0, -1).join(" ");
  const memory = intro.match(/^The ([a-z]+) was held on one day of a week that ran from Monday to Sunday\.$/);
  const dated = intro.match(/^In a certain year, 1 ([A-Z][a-z]+) was a ([A-Z][a-z]+)\. The ([a-z]+) was held on one day in ([A-Z][a-z]+) of that year\.$/);
  if (!memory && !dated) fail("calendar intro", intro);
  const month = dated?.[1];
  const first = dated ? WEEKDAYS.indexOf(dated[2]!) : 0;
  const length = month ? [31, 0, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][MONTHS.indexOf(month)]! : 7;
  if (month) assert.notEqual(length, 0, "February is not used");
  // World: a date 1..length, or a weekday 0..6.
  const weekday = (w: number) => (memory ? w : (first + w - 1) % 7);
  const worlds = memory ? [0, 1, 2, 3, 4, 5, 6] : Array.from({ length }, (_, i) => i + 1);
  const event = (memory ?? dated)![memory ? 1 : 3]!;
  const clause = (raw: string): ((w: number) => boolean) => {
    const c0 = lc(raw).replace(new RegExp(`^the ${event} `), "the event ");
    let c: RegExpMatchArray | null;
    const day = (name: string) => { const i = WEEKDAYS.indexOf(name); if (i < 0) fail("calendar day", name); return i; };
    const date = (text: string) => { const dm = text.match(/^(\d+) ([A-Z][a-z]+)$/); if (!dm || dm[2] !== month) fail("calendar date", text); return Number(dm[1]); };
    if ((c = c0.match(/^the event was held (after|before) ([^,]+?)(?: but (before) (.+))?$/))) {
      const parts: [string, string][] = [[c[1]!, c[2]!]]; if (c[3]) parts.push([c[3], c[4]!]);
      const tests = parts.map(([rel, what]) => {
        if (WEEKDAYS.includes(what)) { const d = day(what); return (w: number) => (rel === "after" ? weekday(w) > d : weekday(w) < d); }
        const d = date(what); return (w: number) => (rel === "after" ? w > d : w < d);
      });
      return (w) => tests.every((t) => t(w));
    }
    if ((c = c0.match(/^the event was not held on (?:a )?([A-Z][a-z]+)$/))) { const d = day(c[1]!); return (w) => weekday(w) !== d; }
    if ((c = c0.match(/^the event was held on a ([A-Z][a-z]+)$/))) { const d = day(c[1]!); return (w) => weekday(w) === d; }
    if ((c = c0.match(/^the event was held on an? (odd|even) date$/))) { const even = c[1] === "even"; return (w) => (w % 2 === 0) === even; }
    return fail("calendar", raw);
  };
  const preds = texts.map((t) => { const ps = clausesOf(t).map(clause); return (w: number) => ps.every((p) => p(w)); });
  return bruteVerdicts(worlds, preds, String);
}

// ---------------------------------------------------------------- quant (model check)

function rank(rows: number[][]): number {
  const m = rows.map((r) => r.slice());
  let r = 0;
  const cols = m[0]?.length ?? 0;
  for (let c = 0; c < cols && r < m.length; c += 1) {
    let pivot = -1; let best = 1e-9;
    for (let i = r; i < m.length; i += 1) if (Math.abs(m[i]![c]!) > best) { best = Math.abs(m[i]![c]!); pivot = i; }
    if (pivot < 0) continue;
    [m[r], m[pivot]] = [m[pivot]!, m[r]!];
    for (let i = 0; i < m.length; i += 1) {
      if (i === r) continue;
      const f = m[i]![c]! / m[r]![c]!;
      for (let j = c; j < cols; j += 1) m[i]![j]! -= f * m[r]![j]!;
    }
    r += 1;
  }
  return r;
}

function solveQuant(q: AnyQ): Verdicts {
  const model = q.model as { vars: { key: string; integer: boolean; min: number; max: number }[]; truth: Record<string, number>; statements: Record<string, number>[][]; neededForms: Record<string, number>[]; counterexamples: Record<string, Record<string, number>> };
  const keys = model.vars.map((v) => v.key);
  const vec = (form: Record<string, number>) => keys.map((k) => form[k] ?? 0);
  const value = (form: Record<string, number>, vals: Record<string, number>) => keys.reduce((s, k) => s + (form[k] ?? 0) * vals[k]!, 0);
  check(model.statements.length === q.statements.length, `${q.questionId}: model and printed statements differ in number`);
  for (const v of model.vars) {
    const t = model.truth[v.key]!;
    check(t >= v.min && t <= v.max && (!v.integer || Number.isInteger(t)), `${q.questionId}: true value of ${v.key} is outside its range`);
  }
  const verdicts: Verdicts = {};
  for (const mask of masksOf(model.statements.length)) {
    const forms = model.statements.flatMap((group, s) => (mask & (1 << s) ? group : []));
    const rows = forms.map(vec);
    const base = rank(rows);
    const sufficient = model.neededForms.every((need) => rank([...rows, vec(need)]) === base);
    verdicts[mask] = sufficient;
    if (!sufficient) {
      const other = model.counterexamples[String(mask)];
      check(!!other, `${q.questionId}: no counterexample for statements ${mask}`);
      if (!other) continue;
      for (const f of forms) check(Math.abs(value(f, other) - value(f, model.truth)) < 1e-6, `${q.questionId}: counterexample breaks a statement`);
      check(model.neededForms.some((need) => Math.abs(value(need, other) - value(need, model.truth)) > 1e-6), `${q.questionId}: counterexample gives the same answer`);
      for (const v of model.vars) {
        const o = other[v.key]!;
        check(o >= v.min && o <= v.max && (!v.integer || Number.isInteger(o)), `${q.questionId}: counterexample value ${v.key} = ${o} is not natural`);
      }
    }
  }
  return verdicts;
}

// ---------------------------------------------------------------- answers

const SOLVERS: Record<string, (q: AnyQ) => Verdicts> = {
  "DSF-QS-RANKING": solveRanking,
  "DSF-QS-SEATING": solveSeating,
  "DSF-QS-DIRECTION": solveDirection,
  "DSF-QS-BLOOD-RELATIONS": solveBlood,
  "DSF-QS-INEQUALITY": solveInequality,
  "DSF-QS-CODING": solveCoding,
  "DSF-QS-CALENDAR": solveCalendar,
};

function twoClassOf(v: Verdicts): string {
  if (v[1] && v[2]) return "EACH_STATEMENT_ALONE";
  if (v[1]) return "STATEMENT_I_ONLY";
  if (v[2]) return "STATEMENT_II_ONLY";
  if (v[3]) return "BOTH_TOGETHER_ONLY";
  return "INSUFFICIENT_EVEN_TOGETHER";
}

const ROMAN = ["I", "II", "III"];
const maskName = (mask: number) => ROMAN.filter((_, i) => mask & (1 << i)).join("+");

function minimalOf(v: Verdicts): number[] {
  return masksOf(3).filter((mask) => v[mask] && !masksOf(3).some((sub) => sub !== mask && (sub & mask) === sub && v[sub]));
}

/** Which statement groups an English three-statement option says are sufficient. */
function optionFamily(text: string): { masks: number[]; special?: "none" | "allNeeded" } {
  if (/^Even all three statements together are not sufficient/.test(text)) return { masks: [], special: "none" };
  if (/^All three statements I, II and III together are necessary/.test(text)) return { masks: [7], special: "allNeeded" };
  if (/^Any one of the three statements alone/.test(text)) return { masks: [1, 2, 4] };
  if (/^Any two of the three statements together/.test(text)) return { masks: [3, 5, 6] };
  const masks = [...text.matchAll(/statements? ((?:III|II|I)(?:(?:, | and )(?:III|II|I))*) (?:alone|together)/gi)].map((m) =>
    m[1]!.split(/, | and /).reduce((mask, name) => mask | (1 << ROMAN.indexOf(name)), 0));
  if (!masks.length) throw new Unparsed(`option: cannot read "${text}"`);
  return { masks };
}

const TWO_OPTION_EN: Record<string, RegExp[]> = {
  STATEMENT_I_ONLY: [/^The data in statement I alone are sufficient .* statement II alone are not sufficient\.$/, /^Only statement I is sufficient\.$/],
  STATEMENT_II_ONLY: [/^The data in statement II alone are sufficient .* statement I alone are not sufficient\.$/, /^Only statement II is sufficient\.$/],
  EACH_STATEMENT_ALONE: [/^The data either in statement I alone or in statement II alone are sufficient/],
  INSUFFICIENT_EVEN_TOGETHER: [/^The data in both statements I and II together are not sufficient/, /^Even both statements I and II together are not sufficient\.$/],
  BOTH_TOGETHER_ONLY: [/^The data in both statements I and II together are necessary/, /^Both statements I and II together are needed\.$/],
};

function checkAnswer(q: AnyQ, v: Verdicts): void {
  const count = q.statements.length;
  // Adding a statement never takes away sufficiency.
  for (const a of masksOf(count)) for (const b of masksOf(count)) if ((a & b) === a && v[a]) check(!!v[b], `${q.questionId}: sufficiency is not monotone`);
  const correct = q.options[q.correctIndex] as string;
  if (count === 2) {
    const expected = twoClassOf(v);
    check(q.canonicalAnswer === expected, `${q.questionId} (${q.laneId}): re-solved as ${expected}, marked ${q.canonicalAnswer}\n${q.text}`);
    if (q.language === "en") check(TWO_OPTION_EN[expected]!.some((re) => re.test(correct)), `${q.questionId}: correct option text "${correct}" does not say ${expected}`);
    return;
  }
  const family = minimalOf(v);
  const key = family.length ? family.map(maskName).join("|") : "NONE";
  const sameKey = (a: string) => a.split("|").sort().join("|");
  check(sameKey(q.canonicalAnswer) === sameKey(key), `${q.questionId} (${q.laneId}): re-solved as ${key}, marked ${q.canonicalAnswer}\n${q.text}`);
  if (q.language !== "en") return;
  const said = optionFamily(correct);
  check(JSON.stringify([...said.masks].sort()) === JSON.stringify([...family].sort()), `${q.questionId}: correct option "${correct}" does not match ${key}`);
  (q.options as string[]).forEach((text, i) => {
    if (i === q.correctIndex) return;
    const claim = optionFamily(text);
    const defensible = claim.special === "none" ? family.length === 0
      : claim.special === "allNeeded" ? key === "I+II+III"
        : claim.masks.every((mask) => v[mask]);
    check(!defensible, `${q.questionId}: distractor "${text}" is also true (${key})`);
  });
}

// ---------------------------------------------------------------- batch checks

const LEFTOVERS = /\$|\\\(|\\\[|\\frac|\\times|\\text|undefined|NaN|\[object|\{\{|\}\}|  /;

function scriptCheck(q: AnyQ): void {
  const parts = [q.stem, ...q.statements.map((s: { text: string }) => s.text), ...q.options, q.explanation] as string[];
  for (const part of parts) check(!LEFTOVERS.test(part), `${q.questionId}: leftover markup in "${part}"`);
  if (q.language === "en") return;
  for (const part of parts) {
    // Codes in quotes, single capital letters (names, statement numbers), roman numerals and units may stay in Latin.
    const latin = part.replace(/'[^']*'/g, "").match(/[A-Za-z]{2,}/g) ?? [];
    const stray = latin.filter((word) => !/^(I|II|III|km|cm|m|h)$/.test(word));
    check(stray.length === 0, `${q.questionId} (${q.language}): Latin words ${JSON.stringify(stray)} in "${part}"`);
  }
}

function itemCheck(q: AnyQ, profile: string, three: boolean): void {
  const want = three ? 5 : profile === "SSC" ? 4 : 5;
  check(q.options.length === want, `${q.questionId}: ${q.options.length} options, expected ${want}`);
  check(new Set(q.options).size === q.options.length, `${q.questionId}: two options read the same`);
  check(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length, `${q.questionId}: correct index out of range`);
  check(q.statements.length === (three ? 3 : 2), `${q.questionId}: wrong number of statements`);
  if (!three && profile === "SSC") check(q.canonicalAnswer !== "EACH_STATEMENT_ALONE", `${q.questionId}: SSC item has no option for "either alone"`);
  scriptCheck(q);
}

let solved = 0;
const unparsed = new Map<string, number>();
const t0 = Date.now();

for (const { lane } of DSF_EXAM_V2_LANES) {
  const runs = [
    { examProfile: "BANKING", qlId: "DSF-QL-001", count: 30 },
    { examProfile: "SSC", qlId: "DSF-QL-001", count: 12 },
    { examProfile: "BANKING", qlId: "DSF-QL-002", count: 15 },
  ];
  for (const run of runs) {
    const started = Date.now();
    const out = generateDsfExamV2Batch({ laneId: lane.laneId, language: "en", seed: 20261213, ...run } as any);
    if (process.env.DSF_TIMING) console.log(lane.laneId, run.examProfile, run.qlId, Date.now() - started, "ms");
    check(out.questions.length === run.count, `${lane.laneId} ${run.examProfile} ${run.qlId}: ${out.questions.length} of ${run.count} questions`);
    for (const q of out.questions) {
      const three = run.qlId === "DSF-QL-002";
      itemCheck(q, run.examProfile, three);
      const solver = SOLVERS[lane.laneId] ?? solveQuant;
      try {
        checkAnswer(q, solver(q));
        solved += 1;
      } catch (error) {
        const message = (error as Error).message;
        if (error instanceof Unparsed) unparsed.set(message, (unparsed.get(message) ?? 0) + 1);
        failures.push(`${q.questionId} (${q.laneId}): ${message}\n${q.text}`);
      }
    }
  }
}

// Mixed batches: answers spread evenly, every lane reachable, all three languages clean.
for (const language of ["en", "hi", "pa"] as const) {
  for (const run of [
    { examProfile: "BANKING", qlId: "DSF-QL-001", count: 50 },
    { examProfile: "SSC", qlId: "DSF-QL-001", count: 40 },
    { examProfile: "BANKING", qlId: "DSF-QL-002", count: 36 },
  ]) {
    const out = generateDsfExamV2Batch({ language, seed: 7 + language.length, ...run } as any);
    const tally = new Map<string, number>();
    for (const q of out.questions) {
      itemCheck(q, run.examProfile, run.qlId === "DSF-QL-002");
      tally.set(q.canonicalAnswer, (tally.get(q.canonicalAnswer) ?? 0) + 1);
    }
    const expectedKinds = run.qlId === "DSF-QL-002" ? 12 : run.examProfile === "SSC" ? 4 : 5;
    check(tally.size >= expectedKinds, `${language} ${run.examProfile} ${run.qlId}: only ${tally.size} different answers in the batch`);
    const counts = [...tally.values()];
    check(Math.max(...counts) - Math.min(...counts) <= Math.ceil(run.count / tally.size), `${language} ${run.examProfile} ${run.qlId}: answers bunch up ${JSON.stringify(Object.fromEntries(tally))}`);
  }
}

// SSC has no three-statement form.
assert.throws(() => generateDsfExamV2Batch({ examProfile: "SSC", qlId: "DSF-QL-002", count: 1, language: "en" } as any));

if (failures.length) {
  console.error(`${failures.length} problems:`);
  for (const line of failures.slice(0, 40)) console.error(" -", line);
  if (unparsed.size) console.error("Unread clauses:", JSON.stringify(Object.fromEntries([...unparsed].slice(0, 20)), null, 1));
  process.exit(1);
}
console.log(`DSF exam-v2: re-solved ${solved} questions across ${DSF_EXAM_V2_LANES.length} lanes in ${Date.now() - t0} ms; batch checks passed.`);
