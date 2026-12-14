/**
 * Direction-and-distance DS: points on flat ground, facts like "Q is 6 m north of T" or "R is to the east of S".
 * Each axis is solved on its own as a difference-constraint system (exact gaps and "somewhere east" facts),
 * which is exact for these fact types.
 */

import {
  classFits,
  clauseList,
  maskList,
  tri,
  type DsCase,
  type DsxLane,
  type LaneRequest,
  type Lang,
  type Rng,
  type SubsetFinding,
} from "../core.ts";

type Dir = "N" | "S" | "E" | "W" | "NE" | "NW" | "SE" | "SW";
export interface DirFact {
  readonly a: string;
  readonly b: string;
  readonly dir: Dir;
  /** Metres, for exact facts along one axis; absent for "somewhere in that direction". */
  readonly dist?: number;
}
export type DirTarget = { kind: "direction" | "distance"; p: string; t: string };

type Pt = readonly [number, number];

const DIR_WORD: Record<Lang, Record<Dir, string>> = {
  en: { N: "north", S: "south", E: "east", W: "west", NE: "north-east", NW: "north-west", SE: "south-east", SW: "south-west" },
  hi: { N: "उत्तर", S: "दक्षिण", E: "पूर्व", W: "पश्चिम", NE: "उत्तर-पूर्व", NW: "उत्तर-पश्चिम", SE: "दक्षिण-पूर्व", SW: "दक्षिण-पश्चिम" },
  pa: { N: "ਉੱਤਰ", S: "ਦੱਖਣ", E: "ਪੂਰਬ", W: "ਪੱਛਮ", NE: "ਉੱਤਰ-ਪੂਰਬ", NW: "ਉੱਤਰ-ਪੱਛਮ", SE: "ਦੱਖਣ-ਪੂਰਬ", SW: "ਦੱਖਣ-ਪੱਛਮ" },
};
const UNIT: Record<Lang, string> = { en: "m", hi: "मीटर", pa: "ਮੀਟਰ" };

function dirOf(dx: number, dy: number): Dir | undefined {
  const ns = dy > 0 ? "N" : dy < 0 ? "S" : "";
  const ew = dx > 0 ? "E" : dx < 0 ? "W" : "";
  return (ns + ew || undefined) as Dir | undefined;
}

// ---------------------------------------------------------------- axis solver

type AxisFact = { kind: "eq"; a: string; b: string; c: number } | { kind: "gt"; a: string; b: string };
export type AxisResult = { kind: "exact"; value: number } | { kind: "range"; can: { neg: boolean; zero: boolean; pos: boolean } };

function axisFacts(facts: readonly DirFact[], axis: 0 | 1): AxisFact[] {
  const out: AxisFact[] = [];
  for (const fact of facts) {
    const dir = fact.dir;
    const sign = axis === 1
      ? (dir.includes("N") ? 1 : dir.includes("S") ? -1 : 0)
      : (dir.includes("E") ? 1 : dir.includes("W") ? -1 : 0);
    if (sign === 0) out.push({ kind: "eq", a: fact.a, b: fact.b, c: 0 });
    else if (fact.dist !== undefined) out.push({ kind: "eq", a: fact.a, b: fact.b, c: sign * fact.dist });
    else out.push(sign > 0 ? { kind: "gt", a: fact.a, b: fact.b } : { kind: "gt", a: fact.b, b: fact.a });
  }
  return out;
}

/** Possible values of x_p - x_t on one axis. */
export function solveAxis(facts: readonly AxisFact[], p: string, t: string): AxisResult {
  // Union-find with offsets: x_node = offset[node] + X_root.
  const parent = new Map<string, string>();
  const offset = new Map<string, number>();
  const find = (node: string): string => {
    if (!parent.has(node)) { parent.set(node, node); offset.set(node, 0); }
    const up = parent.get(node)!;
    if (up === node) return node;
    const root = find(up);
    offset.set(node, offset.get(node)! + offset.get(up)!);
    parent.set(node, root);
    return root;
  };
  for (const fact of facts) {
    if (fact.kind !== "eq") continue;
    const ra = find(fact.a); const rb = find(fact.b);
    if (ra === rb) continue;
    // x_a - x_b = c  =>  X_ra = X_rb + c + off_b - off_a
    parent.set(ra, rb);
    offset.set(ra, fact.c + offset.get(fact.b)! - offset.get(fact.a)!);
  }
  find(p); find(t);
  const rp = find(p); const rt = find(t);
  const base = offset.get(p)! - offset.get(t)!;
  if (rp === rt) return { kind: "exact", value: base };
  // Strict edges between roots: X_ra - X_rb > off_b - off_a.
  const edges: { from: string; to: string; w: number }[] = [];
  for (const fact of facts) {
    if (fact.kind !== "gt") continue;
    const ra = find(fact.a); const rb = find(fact.b);
    edges.push({ from: rb, to: ra, w: offset.get(fact.b)! - offset.get(fact.a)! });
  }
  const longest = (from: string, to: string): number | undefined => {
    const best = new Map<string, number>([[from, 0]]);
    for (let round = 0; round < 12; round += 1) {
      for (const edge of edges) {
        const start = best.get(edge.from);
        if (start === undefined) continue;
        const value = start + edge.w;
        if ((best.get(edge.to) ?? -Infinity) < value) best.set(edge.to, value);
      }
    }
    return best.get(to);
  };
  const low = longest(rt, rp); // X_rp - X_rt > low
  const high = longest(rp, rt); // X_rt - X_rp > high
  const lower = low === undefined ? -Infinity : low + base; // value > lower
  const upper = high === undefined ? Infinity : -high + base; // value < upper
  return { kind: "range", can: { neg: lower < 0, zero: lower < 0 && upper > 0, pos: upper > 0 } };
}

function settled(result: AxisResult): number | undefined {
  if (result.kind === "exact") return Math.sign(result.value);
  const { neg, zero, pos } = result.can;
  if (pos && !neg && !zero) return 1;
  if (neg && !pos && !zero) return -1;
  return undefined;
}

export function solveDirection(facts: readonly DirFact[], target: DirTarget): string | undefined {
  const x = solveAxis(axisFacts(facts, 0), target.p, target.t);
  const y = solveAxis(axisFacts(facts, 1), target.p, target.t);
  if (target.kind === "distance") {
    return x.kind === "exact" && y.kind === "exact" ? String(Math.hypot(x.value, y.value)) : undefined;
  }
  const sx = settled(x); const sy = settled(y);
  if (sx === undefined || sy === undefined) return undefined;
  return dirOf(sx, sy) ?? "SAME";
}

// ---------------------------------------------------------------- text

function factText(fact: DirFact, lang: Lang): string {
  const word = DIR_WORD[lang][fact.dir];
  if (fact.dist !== undefined) {
    if (lang === "en") return `${fact.a} is ${fact.dist} m ${word} of ${fact.b}`;
    if (lang === "hi") return `${fact.a}, ${fact.b} से ${fact.dist} मीटर ${word} में है`;
    return `${fact.a}, ${fact.b} ਤੋਂ ${fact.dist} ਮੀਟਰ ${word} ਵਿੱਚ ਹੈ`;
  }
  if (lang === "en") return `${fact.a} is to the ${word} of ${fact.b}`;
  if (lang === "hi") return `${fact.a}, ${fact.b} के ${word} में है`;
  return `${fact.a}, ${fact.b} ਦੇ ${word} ਵਿੱਚ ਹੈ`;
}

const STOP: Record<Lang, string> = { en: ".", hi: "।", pa: "।" };
function sentence(parts: string[], lang: Lang): string {
  const text = clauseList(parts, lang);
  return text.charAt(0).toUpperCase() + text.slice(1) + STOP[lang];
}

function axisPhrase(result: AxisResult, axis: 0 | 1, lang: Lang): string | undefined {
  if (result.kind !== "exact" || result.value === 0) return undefined;
  const dir: Dir = axis === 0 ? (result.value > 0 ? "E" : "W") : (result.value > 0 ? "N" : "S");
  const word = DIR_WORD[lang][dir];
  return lang === "en" ? `${Math.abs(result.value)} m ${word}` : `${Math.abs(result.value)} ${UNIT[lang]} ${word}`;
}

function positionLine(x: AxisResult, y: AxisResult, p: string, t: string, lang: Lang): string {
  const parts: string[] = [];
  const sides: string[] = [];
  for (const [result, axis] of [[y, 1], [x, 0]] as const) {
    const exact = axisPhrase(result, axis, lang);
    if (exact) { parts.push(exact); continue; }
    const s = settled(result);
    if (result.kind === "range" && s !== undefined) {
      sides.push(DIR_WORD[lang][axis === 0 ? (s > 0 ? "E" : "W") : (s > 0 ? "N" : "S")]);
    }
  }
  const andWord = lang === "en" ? " and " : lang === "hi" ? " और " : " ਅਤੇ ";
  if (lang === "en") {
    const bits = [...parts.map((part) => `${part}`), ...sides.map((side) => `some distance ${side}`)];
    return bits.length ? `Putting the facts together, ${p} is ${bits.join(andWord)} of ${t}.` : `${p} and ${t} are at the same point.`;
  }
  if (lang === "hi") {
    const bits = [...parts, ...sides.map((side) => `कुछ दूरी ${side}`)];
    return `तथ्यों को जोड़ने पर ${p}, ${t} से ${bits.join(andWord)} में है।`;
  }
  const bits = [...parts, ...sides.map((side) => `ਕੁਝ ਦੂਰੀ ${side}`)];
  return `ਤੱਥਾਂ ਨੂੰ ਜੋੜਨ 'ਤੇ ${p}, ${t} ਤੋਂ ${bits.join(andWord)} ਵਿੱਚ ਹੈ।`;
}

function connected(facts: readonly DirFact[], p: string, t: string): boolean {
  const seen = new Set([p]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const fact of facts) {
      if (seen.has(fact.a) !== seen.has(fact.b)) { seen.add(fact.a); seen.add(fact.b); grew = true; }
    }
  }
  return seen.has(t);
}

function reasonFor(facts: readonly DirFact[], target: DirTarget, lang: Lang): { sufficient: boolean; text: string } {
  const { p, t } = target;
  const answer = solveDirection(facts, target);
  const x = solveAxis(axisFacts(facts, 0), p, t);
  const y = solveAxis(axisFacts(facts, 1), p, t);
  if (!connected(facts, p, t)) {
    const text = lang === "en" ? `These facts do not connect ${p} with ${t}, so ${p}'s position with respect to ${t} is not known.`
      : lang === "hi" ? `ये तथ्य ${p} को ${t} से नहीं जोड़ते, इसलिए ${t} के सापेक्ष ${p} की स्थिति ज्ञात नहीं है।`
        : `ਇਹ ਤੱਥ ${p} ਨੂੰ ${t} ਨਾਲ ਨਹੀਂ ਜੋੜਦੇ, ਇਸ ਲਈ ${t} ਦੇ ਸਬੰਧ ਵਿੱਚ ${p} ਦੀ ਸਥਿਤੀ ਪਤਾ ਨਹੀਂ ਹੈ।`;
    return { sufficient: false, text };
  }
  if (answer !== undefined) {
    const line = positionLine(x, y, p, t, lang);
    if (target.kind === "direction") {
      const dir = answer as Dir;
      const word = DIR_WORD[lang][dir];
      const end = lang === "en" ? ` So ${p} is to the ${word} of ${t}.` : lang === "hi" ? ` इसलिए ${p}, ${t} के ${word} में है।` : ` ਇਸ ਲਈ ${p}, ${t} ਦੇ ${word} ਵਿੱਚ ਹੈ।`;
      return { sufficient: true, text: line + end };
    }
    const dx = x.kind === "exact" ? Math.abs(x.value) : 0;
    const dy = y.kind === "exact" ? Math.abs(y.value) : 0;
    const calc = dx && dy ? `√(${dx}² + ${dy}²) = ${answer}` : answer;
    const end = lang === "en" ? ` So the shortest distance between ${p} and ${t} is ${calc} m.`
      : lang === "hi" ? ` इसलिए ${p} और ${t} के बीच न्यूनतम दूरी ${calc} मीटर है।` : ` ਇਸ ਲਈ ${p} ਅਤੇ ${t} ਵਿਚਕਾਰ ਸਭ ਤੋਂ ਘੱਟ ਦੂਰੀ ${calc} ਮੀਟਰ ਹੈ।`;
    return { sufficient: true, text: line + end };
  }
  // Not fixed: name the axis that stays open.
  const openAxis: 0 | 1 = target.kind === "distance"
    ? (x.kind !== "exact" ? 0 : 1)
    : (settled(x) === undefined ? 0 : 1);
  const result = openAxis === 0 ? x : y;
  if (target.kind === "distance") {
    const gap = openAxis === 0
      ? (lang === "en" ? "east-west" : lang === "hi" ? "पूर्व-पश्चिम" : "ਪੂਰਬ-ਪੱਛਮ")
      : (lang === "en" ? "north-south" : lang === "hi" ? "उत्तर-दक्षिण" : "ਉੱਤਰ-ਦੱਖਣ");
    const text = lang === "en" ? `The ${gap} gap between ${p} and ${t} is not given in metres, so the distance cannot be found.`
      : lang === "hi" ? `${p} और ${t} के बीच ${gap} दिशा की दूरी मीटर में नहीं दी गई है, इसलिए दूरी ज्ञात नहीं की जा सकती।`
        : `${p} ਅਤੇ ${t} ਵਿਚਕਾਰ ${gap} ਦਿਸ਼ਾ ਦੀ ਦੂਰੀ ਮੀਟਰਾਂ ਵਿੱਚ ਨਹੀਂ ਦਿੱਤੀ ਗਈ, ਇਸ ਲਈ ਦੂਰੀ ਪਤਾ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।`;
    return { sufficient: false, text };
  }
  const can = result.kind === "range" ? result.can : { neg: false, zero: false, pos: false };
  const options: Dir[] = openAxis === 0
    ? [...(can.pos ? ["E" as Dir] : []), ...(can.neg ? ["W" as Dir] : [])]
    : [...(can.pos ? ["N" as Dir] : []), ...(can.neg ? ["S" as Dir] : [])];
  const words = options.map((dir) => DIR_WORD[lang][dir]);
  const text = lang === "en" ? `${p} could be to the ${words.join(" or to the ")} of ${t}, so the direction is not fixed.`
    : lang === "hi" ? `${p}, ${t} के ${words.join(" या ")} की ओर हो सकता है, इसलिए दिशा तय नहीं होती।`
      : `${p}, ${t} ਦੇ ${words.join(" ਜਾਂ ")} ਵੱਲ ਹੋ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਦਿਸ਼ਾ ਤੈਅ ਨਹੀਂ ਹੁੰਦੀ।`;
  return { sufficient: false, text };
}

// ---------------------------------------------------------------- generation

const LETTERS = ["PQRST", "ABCDE", "JKLMN", "DFHKM", "UVWXY"];
const TRIPLES: readonly Pt[] = [[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [9, 12], [12, 9], [8, 15]];

function layout(rng: Rng, names: readonly string[], kind: DirTarget["kind"]): Map<string, Pt> {
  const [p, t, ...rest] = names;
  const pos = new Map<string, Pt>();
  pos.set(t!, [0, 0]);
  let pp: Pt;
  if (kind === "distance" || rng.chance(0.5)) {
    const [a, b] = rng.pick(TRIPLES);
    pp = [a * (rng.chance(0.5) ? 1 : -1), b * (rng.chance(0.5) ? 1 : -1)];
  } else {
    pp = [rng.pick([-10, -6, -4, 4, 6, 10]), rng.pick([-8, -5, 0, 5, 8])];
  }
  pos.set(p!, pp);
  for (const name of rest) {
    for (let tries = 0; tries < 30; tries += 1) {
      const x = rng.pick([0, pp[0], pp[0], rng.pick([-7, -3, 2, 7, 11])]);
      const y = rng.pick([0, pp[1], pp[1], rng.pick([-9, -4, 3, 6, 10])]);
      if (![...pos.values()].some(([u, v]) => u === x && v === y)) { pos.set(name, [x, y]); break; }
    }
    if (!pos.has(name)) pos.set(name, [13 + pos.size, -11]);
  }
  return pos;
}

function factPool(rng: Rng, pos: Map<string, Pt>, target: DirTarget): DirFact[] {
  const names = [...pos.keys()];
  const facts: DirFact[] = [];
  for (const a of names) for (const b of names) {
    if (a >= b) continue;
    if ((a === target.p && b === target.t) || (a === target.t && b === target.p)) continue;
    const [ax, ay] = pos.get(a)!; const [bx, by] = pos.get(b)!;
    const [u, v, dx, dy] = rng.chance(0.5) ? [a, b, ax - bx, ay - by] : [b, a, bx - ax, by - ay];
    const dir = dirOf(dx, dy)!;
    if (dx === 0 || dy === 0) {
      facts.push({ a: u, b: v, dir, dist: Math.abs(dx + dy) });
      facts.push({ a: u, b: v, dir });
    } else {
      facts.push({ a: u, b: v, dir });
    }
  }
  return facts;
}

export interface DirectionModel {
  readonly points: Readonly<Record<string, Pt>>;
  readonly target: DirTarget;
  readonly statements: readonly (readonly DirFact[])[];
}

function build(rng: Rng, request: LaneRequest): DsCase | undefined {
  const count = request.statementCount;
  const names = [...rng.pick(LETTERS)];
  const shuffled = rng.shuffle(names);
  const kind: DirTarget["kind"] = rng.chance(0.6) ? "direction" : "distance";
  const target: DirTarget = { kind, p: shuffled[0]!, t: shuffled[1]! };
  const pos = layout(rng, shuffled, kind);
  const pool = factPool(rng, pos, target);
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const statements: DirFact[][] = [];
    for (let s = 0; s < count; s += 1) statements.push(rng.shuffle(pool).slice(0, rng.chance(0.6) ? 2 : 1));
    const keys = statements.map((facts) => facts.map((f) => `${f.a}${f.b}${f.dir}${f.dist ?? ""}`).sort().join("|"));
    if (new Set(keys).size !== count) continue;
    // A statement never gives two facts about the same pair of points.
    if (statements.some((facts) => facts.length > 1 && new Set(facts.map((f) => [f.a, f.b].sort().join(""))).size < facts.length)) continue;
    const factsOf = (mask: number) => statements.flatMap((facts, s) => (mask & (1 << s) ? facts : []));
    const findings: Record<number, SubsetFinding> = {};
    for (const mask of maskList(count)) {
      const facts = factsOf(mask);
      const en = reasonFor(facts, target, "en");
      findings[mask] = { sufficient: en.sufficient, reason: tri(en.text, reasonFor(facts, target, "hi").text, reasonFor(facts, target, "pa").text) };
    }
    if (!classFits(findings, count, request)) continue;
    const total = statements.reduce((sum, facts) => sum + facts.length, 0);
    const difficulty = total <= 2 ? "Easy" : total <= 4 ? "Medium" : "Hard";
    if (request.difficulty && request.difficulty !== difficulty) continue;
    const list = (lang: Lang) => {
      const all = [...names];
      return lang === "en" ? `${all.slice(0, -1).join(", ")} and ${all.at(-1)}` : lang === "hi" ? `${all.slice(0, -1).join(", ")} और ${all.at(-1)}` : `${all.slice(0, -1).join(", ")} ਅਤੇ ${all.at(-1)}`;
    };
    const intro = tri(
      `${list("en")} are five points on a flat ground.`,
      `${list("hi")} एक समतल मैदान पर पाँच बिंदु हैं।`,
      `${list("pa")} ਇੱਕ ਪੱਧਰੇ ਮੈਦਾਨ ਉੱਤੇ ਪੰਜ ਬਿੰਦੂ ਹਨ।`,
    );
    const { p, t } = target;
    const question = kind === "direction"
      ? tri(`In which direction is ${p} with respect to ${t}?`, `${p}, ${t} के सापेक्ष किस दिशा में है?`, `${p}, ${t} ਦੇ ਸਬੰਧ ਵਿੱਚ ਕਿਸ ਦਿਸ਼ਾ ਵਿੱਚ ਹੈ?`)
      : tri(`What is the shortest distance between ${p} and ${t}?`, `${p} और ${t} के बीच न्यूनतम दूरी कितनी है?`, `${p} ਅਤੇ ${t} ਵਿਚਕਾਰ ਸਭ ਤੋਂ ਘੱਟ ਦੂਰੀ ਕਿੰਨੀ ਹੈ?`);
    const model: DirectionModel = { points: Object.fromEntries(pos), target, statements };
    return {
      laneId: "DSF-QS-DIRECTION",
      familyId: kind === "direction" ? "DIR-POINT-DIRECTION" : "DIR-POINT-DISTANCE",
      difficulty,
      intro,
      question,
      statements: statements.map((facts) => tri(
        sentence(facts.map((f) => factText(f, "en")), "en"),
        sentence(facts.map((f) => factText(f, "hi")), "hi"),
        sentence(facts.map((f) => factText(f, "pa")), "pa"),
      )),
      findings,
      model,
      signature: `DIR:${JSON.stringify(model)}`,
    };
  }
  return undefined;
}

export const DIRECTION_LANE: DsxLane = {
  laneId: "DSF-QS-DIRECTION",
  label: "Direction and distance",
  domainFamily: "REASONING",
  sourceChapter: "DIR-001",
  families: ["DIR-POINT-DIRECTION", "DIR-POINT-DISTANCE"],
  supportsThree: true,
  generate: build,
};
