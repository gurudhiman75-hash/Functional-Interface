/**
 * Coded-inequality DS (banking form): "Is M > T?" or "What is the relation between M and T?"
 * Statements are chains of signs. Truth comes from the sign graph (a path with a strict sign gives ">"),
 * which is exact for chains of >, ≥, =, ≤, <. An integer enumeration double-checks every case.
 */

import {
  classFits,
  maskList,
  tri,
  type DsCase,
  type DsxLane,
  type LaneRequest,
  type Lang,
  type Rng,
  type SubsetFinding,
} from "../core.ts";

export type Sign = ">" | "≥" | "=" | "≤" | "<";
export interface Atom { readonly u: string; readonly op: Sign; readonly v: string }
/** One statement: one or two chains, e.g. [["M","≥","R",">","S"], ["T","=","S"]]. */
export type Chain = readonly string[];

export type IneqTarget =
  | { kind: "yes"; x: string; op: ">" | "≥" | "<" | "=" ; y: string }
  | { kind: "relation"; x: string; y: string };

interface Edge { to: string; strict: boolean; sym: ">" | "≥" | "=" }

const LETTER_POOLS = ["MRSTKP", "ABCDEF", "JKLMNO", "PQRSTU", "DFHKMW", "VWXYZQ"];

export function chainAtoms(chain: Chain): Atom[] {
  const atoms: Atom[] = [];
  for (let index = 1; index < chain.length; index += 2) {
    atoms.push({ u: chain[index - 1]!, op: chain[index] as Sign, v: chain[index + 1]! });
  }
  return atoms;
}

function graphOf(atoms: readonly Atom[]): Map<string, Edge[]> {
  const graph = new Map<string, Edge[]>();
  const add = (from: string, edge: Edge) => graph.set(from, [...(graph.get(from) ?? []), edge]);
  for (const { u, op, v } of atoms) {
    if (op === ">") add(u, { to: v, strict: true, sym: ">" });
    if (op === "≥") add(u, { to: v, strict: false, sym: "≥" });
    if (op === "<") add(v, { to: u, strict: true, sym: ">" });
    if (op === "≤") add(v, { to: u, strict: false, sym: "≥" });
    if (op === "=") { add(u, { to: v, strict: false, sym: "=" }); add(v, { to: u, strict: false, sym: "=" }); }
  }
  return graph;
}

/** Best chain from x down to y: a strict one if any exists. Returns the printed chain, e.g. "M ≥ R > T". */
function chainBetween(graph: Map<string, Edge[]>, x: string, y: string): { strict: boolean; text: string } | undefined {
  type State = { node: string; strict: boolean; path: string[] };
  const seen = new Set<string>();
  const queue: State[] = [{ node: x, strict: false, path: [x] }];
  let best: State | undefined;
  while (queue.length) {
    const state = queue.shift()!;
    const key = `${state.node}|${state.strict}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (state.node === y && state.path.length > 1) {
      if (state.strict) { best = state; break; }
      if (!best) best = state;
      continue;
    }
    for (const edge of graph.get(state.node) ?? []) {
      if (state.path.includes(edge.to) && edge.to !== y) continue;
      queue.push({ node: edge.to, strict: state.strict || edge.strict, path: [...state.path, edge.sym, edge.to] });
    }
  }
  return best ? { strict: best.strict, text: best.path.join(" ") } : undefined;
}

type Known = { rel: ">" | "<" | "=" | "≥" | "≤" | "?"; down?: string; up?: string };

function knownRelation(atoms: readonly Atom[], x: string, y: string): Known {
  const graph = graphOf(atoms);
  const down = chainBetween(graph, x, y);
  const up = chainBetween(graph, y, x);
  if (down?.strict) return { rel: ">", down: down.text };
  if (up?.strict) return { rel: "<", up: up.text };
  if (down && up) return { rel: "=", down: down.text, up: up.text };
  if (down) return { rel: "≥", down: down.text };
  if (up) return { rel: "≤", up: up.text };
  return { rel: "?" };
}

/** "yes", "no", or undefined when not fixed; for relation targets ">", "<", "=" or undefined. */
export function solveIneq(atoms: readonly Atom[], target: IneqTarget): string | undefined {
  const known = knownRelation(atoms, target.x, target.y);
  if (target.kind === "relation") return known.rel === ">" || known.rel === "<" || known.rel === "=" ? known.rel : undefined;
  const r = known.rel;
  switch (target.op) {
    case ">": return r === ">" ? "yes" : r === "<" || r === "=" || r === "≤" ? "no" : undefined;
    case "<": return r === "<" ? "yes" : r === ">" || r === "=" || r === "≥" ? "no" : undefined;
    case "≥": return r === ">" || r === "=" || r === "≥" ? "yes" : r === "<" ? "no" : undefined;
    case "=": return r === "=" ? "yes" : r === ">" || r === "<" ? "no" : undefined;
  }
}

function holds(op: Sign, a: number, b: number): boolean {
  return op === ">" ? a > b : op === "≥" ? a >= b : op === "=" ? a === b : op === "≤" ? a <= b : a < b;
}

/** Brute-force cross-check over integer values 1..7. */
function enumerateCheck(atoms: readonly Atom[], letters: readonly string[], target: IneqTarget): string | undefined {
  const answers = new Set<string>();
  const values = new Array(letters.length).fill(1);
  const index = new Map(letters.map((letter, i) => [letter, i]));
  const total = 7 ** letters.length;
  for (let code = 0; code < total; code += 1) {
    let rest = code;
    for (let i = 0; i < letters.length; i += 1) { values[i] = (rest % 7) + 1; rest = Math.floor(rest / 7); }
    if (!atoms.every(({ u, op, v }) => holds(op, values[index.get(u)!]!, values[index.get(v)!]!))) continue;
    const a = values[index.get(target.x)!]!; const b = values[index.get(target.y)!]!;
    answers.add(target.kind === "relation" ? (a > b ? ">" : a < b ? "<" : "=") : holds(target.op, a, b) ? "yes" : "no");
    if (answers.size > 1) return undefined;
  }
  return [...answers][0];
}

const chainText = (chain: Chain) => chain.join(" ");
const statementText = (chains: readonly Chain[]) => chains.map(chainText).join(", ");

function questionOf(target: IneqTarget, lang: Lang): string {
  if (target.kind === "relation") {
    return lang === "en" ? `What is the relation between ${target.x} and ${target.y}?`
      : lang === "hi" ? `${target.x} और ${target.y} के बीच क्या संबंध है?` : `${target.x} ਅਤੇ ${target.y} ਵਿਚਕਾਰ ਕੀ ਸੰਬੰਧ ਹੈ?`;
  }
  const expr = `${target.x} ${target.op} ${target.y}`;
  return lang === "en" ? `Is ${expr}?` : lang === "hi" ? `क्या ${expr} है?` : `ਕੀ ${expr} ਹੈ?`;
}

function reason(known: Known, answer: string | undefined, target: IneqTarget, lang: Lang): string {
  const { x, y } = target;
  const chain = known.rel === "=" ? `${known.down}` : known.down ?? known.up;
  const claim = target.kind === "yes" ? `${x} ${target.op} ${y}` : "";
  if (answer !== undefined) {
    const result = target.kind === "relation" ? `${x} ${answer} ${y}` : claim;
    if (lang === "en") {
      const tail = target.kind === "relation" ? `so ${result}.` : answer === "yes" ? `so ${claim} is true.` : `so ${claim} is not true.`;
      return `Joining the signs gives ${chain}, ${tail}`;
    }
    if (lang === "hi") {
      const tail = target.kind === "relation" ? `इसलिए ${result} है।` : answer === "yes" ? `इसलिए ${claim} सत्य है।` : `इसलिए ${claim} सत्य नहीं है।`;
      return `चिह्नों को जोड़ने पर ${chain} मिलता है, ${tail}`;
    }
    const tail = target.kind === "relation" ? `ਇਸ ਲਈ ${result} ਹੈ।` : answer === "yes" ? `ਇਸ ਲਈ ${claim} ਸੱਚ ਹੈ।` : `ਇਸ ਲਈ ${claim} ਸੱਚ ਨਹੀਂ ਹੈ।`;
    return `ਚਿੰਨ੍ਹਾਂ ਨੂੰ ਜੋੜਨ 'ਤੇ ${chain} ਮਿਲਦਾ ਹੈ, ${tail}`;
  }
  if (chain) {
    if (lang === "en") {
      if (target.kind !== "relation") return `This gives only ${chain}, which does not settle whether ${claim}.`;
      const may = known.rel === "≥" ? "greater than or equal to" : "less than or equal to";
      return `This gives only ${chain}, so ${x} may be ${may} ${y}; the exact relation is not fixed.`;
    }
    if (lang === "hi") return target.kind === "relation"
      ? `इससे केवल ${chain} मिलता है, जिससे ${x} और ${y} के बीच का संबंध तय नहीं होता।`
      : `इससे केवल ${chain} मिलता है, जिससे यह तय नहीं होता कि ${claim} है या नहीं।`;
    return target.kind === "relation"
      ? `ਇਸ ਤੋਂ ਸਿਰਫ਼ ${chain} ਮਿਲਦਾ ਹੈ, ਜਿਸ ਨਾਲ ${x} ਅਤੇ ${y} ਵਿਚਕਾਰ ਸੰਬੰਧ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।`
      : `ਇਸ ਤੋਂ ਸਿਰਫ਼ ${chain} ਮਿਲਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਇਹ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ${claim} ਹੈ ਜਾਂ ਨਹੀਂ।`;
  }
  if (lang === "en") return `${x} and ${y} are not joined by a chain of signs in one direction, so the relation between them cannot be found.`;
  if (lang === "hi") return `${x} और ${y} एक ही दिशा के चिह्नों की किसी शृंखला से नहीं जुड़ते, इसलिए इनके बीच का संबंध तय नहीं किया जा सकता।`;
  return `${x} ਅਤੇ ${y} ਇੱਕੋ ਦਿਸ਼ਾ ਦੇ ਚਿੰਨ੍ਹਾਂ ਦੀ ਕਿਸੇ ਲੜੀ ਨਾਲ ਨਹੀਂ ਜੁੜਦੇ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਵਿਚਕਾਰ ਸੰਬੰਧ ਤੈਅ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।`;
}

function signFor(a: number, b: number, rng: Rng): Sign {
  if (a > b) return rng.chance(0.6) ? ">" : "≥";
  if (a < b) return rng.chance(0.6) ? "<" : "≤";
  return rng.chance(0.6) ? "=" : rng.chance(0.5) ? "≥" : "≤";
}

function randomChain(rng: Rng, letters: readonly string[], values: Map<string, number>, length: number, avoid: (u: string, v: string) => boolean): Chain | undefined {
  const order = rng.shuffle(letters).slice(0, length);
  const chain: string[] = [order[0]!];
  for (let i = 1; i < order.length; i += 1) {
    const u = order[i - 1]!; const v = order[i]!;
    if (avoid(u, v)) return undefined;
    chain.push(signFor(values.get(u)!, values.get(v)!, rng), v);
  }
  return chain;
}

export interface IneqModel {
  readonly letters: readonly string[];
  readonly values: Readonly<Record<string, number>>;
  readonly target: IneqTarget;
  readonly statements: readonly (readonly Chain[])[];
}

function build(rng: Rng, request: LaneRequest): DsCase | undefined {
  const count = request.statementCount;
  const letters = rng.shuffle([...rng.pick(LETTER_POOLS)]).slice(0, 5);
  const values = new Map(letters.map((letter) => [letter, rng.int(1, 4)]));
  const [x, y] = [letters[0]!, letters[1]!];
  const roll = rng.int(0, 9);
  const target: IneqTarget = roll < 3 ? { kind: "relation", x, y }
    : { kind: "yes", x, y, op: roll < 6 ? ">" : roll < 8 ? "≥" : roll < 9 ? "<" : "=" };
  const avoid = (u: string, v: string) => (u === x && v === y) || (u === y && v === x);
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const statements: Chain[][] = [];
    for (let s = 0; s < count; s += 1) {
      const chains: Chain[] = [];
      const first = randomChain(rng, letters, values, rng.int(3, 4), avoid);
      if (!first) break;
      chains.push(first);
      if (rng.chance(0.3)) {
        const used = new Set(chainAtoms(first).map(({ u, v }) => [u, v].sort().join()));
        const second = randomChain(rng, letters, values, 2, (u, v) => avoid(u, v) || used.has([u, v].sort().join()));
        if (second) chains.push(second);
      }
      statements.push(chains);
    }
    if (statements.length !== count) continue;
    const texts = statements.map(statementText);
    if (new Set(texts).size !== count) continue;
    const atomsOf = (mask: number) => statements.flatMap((chains, s) => (mask & (1 << s) ? chains.flatMap(chainAtoms) : []));
    // Anti-giveaway: no single sign in any statement may settle the question.
    const singleAtoms = statements.flatMap((chains) => chains.flatMap(chainAtoms));
    if (singleAtoms.some((atom) => solveIneq([atom], target) !== undefined)) continue;
    const findings: Record<number, SubsetFinding> = {};
    const answers: Record<number, string | undefined> = {};
    for (const mask of maskList(count)) {
      const atoms = atomsOf(mask);
      const answer = solveIneq(atoms, target);
      answers[mask] = answer;
      const known = knownRelation(atoms, x, y);
      findings[mask] = { sufficient: answer !== undefined, reason: tri(reason(known, answer, target, "en"), reason(known, answer, target, "hi"), reason(known, answer, target, "pa")) };
    }
    if (!classFits(findings, count, request)) continue;
    if (maskList(count).some((mask) => enumerateCheck(atomsOf(mask), letters, target) !== answers[mask])) {
      throw new Error(`Inequality sign logic disagrees with enumeration for ${JSON.stringify(statements)}.`);
    }
    const signCount = singleAtoms.length;
    const difficulty = signCount <= 4 ? "Easy" : signCount <= 6 ? "Medium" : "Hard";
    if (request.difficulty && request.difficulty !== difficulty) continue;
    const model: IneqModel = { letters, values: Object.fromEntries(values), target, statements };
    return {
      laneId: "DSF-QS-INEQUALITY",
      familyId: target.kind === "relation" ? "INEQ-RELATION" : "INEQ-YES-NO",
      difficulty,
      question: tri(questionOf(target, "en"), questionOf(target, "hi"), questionOf(target, "pa")),
      statements: texts.map((text) => tri(text, text, text)),
      findings,
      model,
      signature: `INEQ:${JSON.stringify(target)}:${texts.join("|")}`,
    };
  }
  return undefined;
}

export const INEQUALITY_LANE: DsxLane = {
  laneId: "DSF-QS-INEQUALITY",
  label: "Coded inequalities",
  domainFamily: "REASONING",
  sourceChapter: "INQ-001",
  families: ["INEQ-YES-NO", "INEQ-RELATION"],
  supportsThree: true,
  generate: build,
};
