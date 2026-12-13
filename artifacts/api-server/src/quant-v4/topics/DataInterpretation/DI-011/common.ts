import { hashSeed } from "../DI-001/exact";
import type { Di011Datum, Di011Difficulty, Di011Display, Di011Lang, Di011PairKind, Di011TaskKind } from "./types";

export const LANGS: readonly Di011Lang[] = ["en", "hi", "pa"];

export type Rng = () => number;
export function rngFrom(seed: string): Rng {
  let a = hashSeed(seed) || 0x9e3779b9;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function int(rng: Rng, lo: number, hi: number): number { return lo + Math.floor(rng() * (hi - lo + 1)); }
export function choose<T>(rng: Rng, items: readonly T[]): T { return items[Math.floor(rng() * items.length)]!; }
export function shuffle<T>(rng: Rng, items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(rng() * (i + 1)); [out[i], out[j]] = [out[j]!, out[i]!]; }
  return out;
}
/** Two different indices out of n. */
export function pair(rng: Rng, n = 5): [number, number] { const a = int(rng, 0, n - 1); let b = int(rng, 0, n - 2); if (b >= a) b += 1; return [a, b]; }
export function gcd(a: number, b: number): number { let x = Math.abs(a), y = Math.abs(b); while (y) { const t = x % y; x = y; y = t; } return x || 1; }
export function simplify(a: number, b: number): [number, number] { const g = gcd(a, b); return [a / g, b / g]; }
export function round2(v: number): number { return Math.round(v * 100) / 100; }
export function isWhole(v: number): boolean { return Math.abs(v - Math.round(v)) < 1e-9; }

/** Indian digit grouping (1,20,000), at most two decimals. */
export function fmt(v: number): string {
  const r = round2(v);
  const s = Math.abs(r).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  return r < 0 ? `−${s}` : s;
}
export function fmtSigned(v: number): string { return v > 0 ? `+${fmt(v)}` : fmt(v); }

export type Value =
  | Readonly<{ kind: "num"; v: number; suffix?: "%" }>
  | Readonly<{ kind: "ratio"; a: number; b: number }>
  | Readonly<{ kind: "label"; i: number }>;
export const num = (v: number, suffix?: "%"): Value => ({ kind: "num", v: round2(v), ...(suffix ? { suffix } : {}) });
export const ratioOf = (a: number, b: number): Value => { const [x, y] = simplify(a, b); return { kind: "ratio", a: x, b: y }; };
export const label = (i: number): Value => ({ kind: "label", i });

export function valueKey(value: Value): string {
  if (value.kind === "num") return `n:${value.v}${value.suffix ?? ""}`;
  if (value.kind === "ratio") return `r:${value.a}:${value.b}`;
  return `l:${value.i}`;
}
export function formatValue(value: Value, labels: readonly string[]): string {
  if (value.kind === "num") return `${fmt(value.v)}${value.suffix ?? ""}`;
  if (value.kind === "ratio") return `${value.a} : ${value.b}`;
  return labels[value.i]!;
}

export type LangText = Readonly<{ stem: string; steps: readonly string[] }>;
export type BuiltTask = Readonly<{
  kind: Di011TaskKind;
  refs: readonly number[];
  answer: Value;
  /** Error-based wrong answers, most plausible first. */
  traps: readonly Value[];
  text: Readonly<Record<Di011Lang, LangText>>;
}>;

export type PairData = Readonly<{ rows: readonly Di011Datum[]; total?: number }>;
export type StimulusText = Readonly<{
  title: string; instruction: string; note?: string; categoryHeader: string;
  left: Omit<Di011Display, "field">; right: Omit<Di011Display, "field">;
  labels: readonly string[];
  /** Short reminder of how the two displays link; used as the explanation's key idea. */
  keyIdea: string;
}>;

export type PairModule<C> = Readonly<{
  pairKind: Di011PairKind;
  contexts: readonly C[];
  contextId: (ctx: C) => string;
  fields: Readonly<{ left: Di011Display["field"]; right: Di011Display["field"] }>;
  makeData: (rng: Rng, ctx: C) => PairData;
  stimulusText: (ctx: C, data: PairData, lang: Di011Lang) => StimulusText;
  pools: Readonly<Record<Di011Difficulty, readonly Di011TaskKind[]>>;
  build: (kind: Di011TaskKind, rng: Rng, ctx: C, data: PairData) => BuiltTask | null;
}>;

/** Numeric options: traps first, then evenly spaced near misses on the answer's scale. */
export function buildOptionValues(answer: Value, traps: readonly Value[], rng: Rng, categoryCount = 5): Value[] {
  const seen = new Set<string>([valueKey(answer)]);
  const out: Value[] = [answer];
  const push = (v: Value) => {
    if (out.length >= 5) return;
    if (v.kind === "num" && (!Number.isFinite(v.v) || v.v < 0)) return;
    if (v.kind === "num" && answer.kind === "num" && answer.v > 0 && v.v === 0) return;
    if (v.kind === "ratio" && (v.a <= 0 || v.b <= 0)) return;
    const key = valueKey(v);
    if (seen.has(key)) return;
    seen.add(key); out.push(v);
  };
  const biggestTerm = answer.kind === "ratio" ? Math.max(answer.a, answer.b, 10) : 0;
  for (const t of traps) {
    if (t.kind === "ratio") {
      const r = ratioOf(t.a, t.b);
      if (r.kind === "ratio" && Math.max(r.a, r.b) <= biggestTerm * 3) push(r);
    } else if (t.kind === "num") {
      // A whole-number answer never gets a decimal distractor; it would give the answer away.
      if (answer.kind === "num" && isWhole(answer.v) && !isWhole(t.v)) continue;
      push(num(t.v, t.suffix));
    } else push(t);
  }
  if (answer.kind === "label") {
    for (let i = 0; i < categoryCount; i += 1) push(label(i));
  } else if (answer.kind === "ratio") {
    const deltas = [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [2, 1], [1, 2], [2, 0], [0, 2], [3, 1], [1, 3]] as const;
    for (const [da, db] of shuffle(rng, deltas)) push(ratioOf(answer.a + da, answer.b + db));
  } else {
    const v = answer.v;
    const decimals = isWhole(v) ? 0 : 2;
    const magnitude = Math.abs(v);
    const step = answer.suffix === "%"
      ? (magnitude >= 20 ? 5 : magnitude >= 5 ? 2 : 1)
      : magnitude >= 5000 ? 100 * Math.max(1, Math.round(magnitude / 20000)) : magnitude >= 1000 ? 40 : magnitude >= 200 ? 20 : magnitude >= 50 ? 5 : magnitude >= 10 ? 2 : 1;
    const multipliers = shuffle(rng, [1, -1, 2, -2, 3, -3, 4, 5, -4, 6]);
    for (const m of multipliers) {
      const candidate = decimals ? round2(v + m * step + (m > 0 ? 0.4 : -0.4)) : v + m * step;
      push(num(candidate, answer.suffix));
    }
  }
  if (out.length < 5) throw new Error(`DI-011 could not build five options for ${valueKey(answer)}`);
  return out;
}

export function difficultyPlan(profile: "BANKING_PRELIMS" | "BANKING_MAINS"): readonly Di011Difficulty[] {
  return profile === "BANKING_MAINS" ? ["Medium", "Medium", "Hard", "Hard", "Hard"] : ["Easy", "Medium", "Medium", "Hard", "Hard"];
}
