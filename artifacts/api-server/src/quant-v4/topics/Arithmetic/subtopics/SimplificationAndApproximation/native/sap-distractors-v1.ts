/**
 * SAP exam-readiness pack 4: misconception distractors for CP-005
 * (cancellation and telescoping, QL-072..089).
 *
 * The frozen generators filled these options with answer ± 1, the
 * reciprocal and 1 − answer, which a student can eliminate without doing the
 * question. Each overlay below rebuilds the three wrong options from the
 * mistakes students actually make on that type (cancelling across a sum,
 * counting a telescoping chain one term short, flipping a division, ...).
 *
 * Safety: the correct value is recomputed from the stem and must equal the
 * frozen answer; the answer keeps its position; wrong options must be
 * distinct, positive and different from the answer. If any check fails, the
 * original options are kept unchanged.
 */
import { sapCp008SlipValues } from "./sap-native-cp008-v1";
import { sapCp009SlipValues } from "./sap-native-cp009-v1";
import { addRational, divideRational, multiplyRational, subtractRational, type Rational } from "../shared/exact-rational";
import { R, eq, fmt, parseRationalText } from "./sap-exact-stepper-v1";

export const SAP_DISTRACTORS_VERSION = "SAP-DISTRACTORS-V1" as const;

const B = (s: string) => BigInt(s);
// a zero denominator gives 0, which is filtered out as a non-positive option
const F = (n: bigint, d: bigint = 1n) => (d === 0n ? R(0n) : R(n, d));
const mul = (...v: Rational[]) => v.reduce((a, b) => multiplyRational(a, b), F(1n));
const inv = (v: Rational) => (v.numerator === 0n ? R(0n) : F(v.denominator, v.numerator));

function factorialRange(from: bigint, to: bigint) {
  let p = 1n;
  for (let i = from; i <= to; i += 1n) p *= i;
  return p;
}

type Plan = { value: Rational; wrongs: Rational[] };

function plan(n: number, stem: string): Plan | undefined {
  const s = stem.trim();
  let m: RegExpExecArray | null;
  switch (n) {
    case 72: {
      m = /^Simplify: \((\d+)\/(\d+)\) × \((\d+)\/(\d+)\) × \((\d+)\/(\d+)\)\.$/u.exec(s);
      if (!m) return undefined;
      const [a, b, c, d, e, f] = m.slice(1, 7).map(B);
      const value = mul(F(a!, b!), F(c!, d!), F(e!, f!));
      return { value, wrongs: [mul(F(a!, b!), F(c!, d!), F(f!, e!)), mul(F(a!, b!), F(c!, d!)), inv(value), mul(F(b!, a!), F(c!, d!), F(e!, f!))] };
    }
    case 73: {
      m = /^Simplify (\d+)\/(\d+) by extracting the common factor/u.exec(s);
      if (!m) return undefined;
      const a = B(m[1]!);
      const b = B(m[2]!);
      let g = a;
      let h = b;
      while (h) [g, h] = [h, g % h];
      const value = F(a, b);
      // subtract the common factor instead of dividing; divide only the top; flip
      return { value, wrongs: [F(a - g, b - g), F(a / g, b), inv(value), F(a, b / g)] };
    }
    case 74: {
      m = /^Find the value of \((\d+) × (\d+) × (\d+)\) ÷ \((\d+) × (\d+) × (\d+)\)\.$/u.exec(s);
      if (!m) return undefined;
      const [a, b, c, d, e, f] = m.slice(1, 7).map(B);
      const value = F(a! * b! * c!, d! * e! * f!);
      return { value, wrongs: [inv(value), F(a! + b! + c!, d! + e! + f!), F(a! * b!, d!), F(a!, d! * e!)] };
    }
    case 75: {
      m = /^Simplify \((\d+(?: × \d+)+)\) ÷ \((\d+(?: × \d+)+)\)\.$/u.exec(s);
      if (!m) return undefined;
      const top = m[1]!.split(" × ").map(B);
      const bottom = m[2]!.split(" × ").map(B);
      const value = F(top.reduce((x, y) => x * y, 1n), bottom.reduce((x, y) => x * y, 1n));
      const first = top[0]!;
      const last = top[top.length - 1]!;
      return { value, wrongs: [inv(value), F(last), F(first * top[1]!), F(first + 1n)] };
    }
    case 76: {
      m = /^Simplify (\d+)! \/ (\d+)!/u.exec(s);
      if (!m) return undefined;
      const N = B(m[1]!);
      const k = B(m[2]!);
      const value = F(factorialRange(k + 1n, N));
      return { value, wrongs: [F(factorialRange(1n, N - k)), F(factorialRange(k, N)), F(factorialRange(k + 2n, N)), F(N / k)] };
    }
    case 77: {
      const fr = [...s.matchAll(/(\d+)\/(\d+)/gu)];
      if (fr.length < 3) return undefined;
      const last = B(fr[fr.length - 1]![2]!);
      const value = fr.reduce((acc, x) => multiplyRational(acc, F(B(x[1]!), B(x[2]!))), F(1n));
      return { value, wrongs: [F(last), F(1n, last - 1n), F(1n, last + 1n), F(1n, B(String(fr.length)))] };
    }
    case 78: {
      m = /^Simplify \((\d+)² − (\d+)²\) \/ (\d+)\.$/u.exec(s);
      if (!m) return undefined;
      const [a, b, c] = m.slice(1, 4).map(B);
      const value = F(a! * a! - b! * b!, c!);
      const other = c === a! - b! ? a! + b! : a! - b!;
      return { value, wrongs: [F(other), F(a! * a! - b! * b!), F(a! * a! - 2n * b!, c!), F((a! - b!) * (a! - b!), c!)] };
    }
    case 79: {
      m = /^Evaluate \((\d+) \+ (\d+)\)\((\d+) − (\d+)\)/u.exec(s);
      if (!m || m[1] !== m[3] || m[2] !== m[4]) return undefined;
      const a = B(m[1]!);
      const b = B(m[2]!);
      return { value: F(a * a - b * b), wrongs: [F(a * a + b * b), F((a - b) * (a - b)), F(a * a - 2n * b), F(2n * a - 2n * b)] };
    }
    case 80: {
      m = /^Simplify (\d+) ÷ \((\d+) ÷ (\d+)\)\.$/u.exec(s);
      if (!m) return undefined;
      const [a, b, c] = m.slice(1, 4).map(B);
      const value = F(a! * c!, b!);
      return { value, wrongs: [F(a!, b! * c!), F(a! * b!, c!), inv(value), F(a!, b!), F(a! * b! * c!)] };
    }
    case 81: {
      const br = [...s.matchAll(/\(1\/(\d+) − 1\/(\d+)\)/gu)];
      if (br.length < 2) return undefined;
      const a = B(br[0]![1]!);
      const z = B(br[br.length - 1]![2]!);
      const value = subtractRational(F(1n, a), F(1n, z));
      return {
        value,
        wrongs: [addRational(F(1n, a), F(1n, z)), subtractRational(F(1n, a), F(1n, z - 1n)), subtractRational(F(1n, a + 1n), F(1n, z)), F(1n, z)],
      };
    }
    case 82: {
      const fr = [...s.matchAll(/(\d+)\/(\d+)/gu)];
      if (fr.length < 3) return undefined;
      const a = B(fr[0]![2]!);
      const N = B(fr[fr.length - 1]![1]!);
      const value = fr.reduce((acc, x) => multiplyRational(acc, F(B(x[1]!), B(x[2]!))), F(1n));
      return { value, wrongs: [F(a, N), F(N - 1n, a), F(N + 1n, a), F(N, a + 1n)] };
    }
    case 83: {
      const ks = [...s.matchAll(/\(1−1\/(\d+)\)\(1\+1\/\1\)/gu)].map((x) => B(x[1]!));
      if (ks.length < 2) return undefined;
      const a = ks[0]!;
      const b = ks[ks.length - 1]!;
      const value = ks.reduce((acc, k) => multiplyRational(acc, F((k - 1n) * (k + 1n), k * k)), F(1n));
      return { value, wrongs: [F(a - 1n, b), F(b + 1n, a), inv(value), F(a - 1n, a)] };
    }
    case 84: {
      m = /^If \((\d+)\/(\d+)\) × \(□\/\1\) = (\d+), find □\.$/u.exec(s);
      if (!m) return undefined;
      const [p, q, r] = m.slice(1, 4).map(B);
      const value = F(q! * r!);
      return { value, wrongs: [F(r!, q!), F(p! * r!), F(q! * r!, p!), F(q! + r!)] };
    }
    case 86: {
      m = /^Simplify \((\d+)\/(\d+)\) × (\d+) without/u.exec(s);
      if (!m) return undefined;
      const [a, b, c] = m.slice(1, 4).map(B);
      const value = F(a! * c!, b!);
      return { value, wrongs: [F(a!, b! * c!), F(a!, b!), inv(value), F(a! + c!, b!)] };
    }
    case 87: {
      m = /^Simplify \[\((\d+) × (\d+)\) × (\d+) × (\d+)\] \/ \[\(\1 × \2\) × (\d+) × (\d+)\]\.$/u.exec(s);
      if (!m) return undefined;
      const [, , r, s1, t, u] = m.slice(1, 7).map(B);
      const value = F(r! * s1!, t! * u!);
      const num = [r!, s1!];
      const den = [t!, u!];
      let c: bigint | undefined;
      let x: bigint | undefined;
      let y: bigint | undefined;
      for (let i = 0; i < 2 && c === undefined; i += 1) {
        for (let j = 0; j < 2; j += 1) {
          if (num[i] === den[j]) {
            c = num[i];
            x = num[1 - i];
            y = den[1 - j];
            break;
          }
        }
      }
      if (c === undefined || x === undefined || y === undefined) {
        // the bracket cancels; then flip, add instead of multiply, or drop a factor
        return { value, wrongs: [inv(value), F(r! + s1!, t! + u!), F(r! * s1!, t!), F(r!, t! * u!), F(s1!, u!)] };
      }
      return { value, wrongs: [F(y, x), F(x * c, y), F(x, y * c), F(x + c, y + c)] };
    }
    case 88: {
      m = /^Simplify \[\((\d+)\/(\d+)\) \+ \(\2\/\1\)\] ÷ \[\((\d+)\)\/(\d+)\]\.$/u.exec(s);
      if (!m) return undefined;
      const [a, b, X, P] = m.slice(1, 5).map(B);
      const value = divideRational(addRational(F(a!, b!), F(b!, a!)), F(X!, P!));
      return { value, wrongs: [divideRational(F(a! + b!, a! * b!), F(X!, P!)), divideRational(F(2n), F(X!, P!)), F(X!, P!)] };
    }
    case 89: {
      m = /^Simplify \[\((\d+) × (\d+)\) \+ \(\1 × (\d+)\)\] \/ \(\1 × (\d+)\)/u.exec(s);
      if (!m) return undefined;
      const [k, p, q, r] = m.slice(1, 5).map(B);
      const value = F(p! + q!, r!);
      return { value, wrongs: [F(p! * q!, r!), F(p! + k! * q!, r!), inv(value), F(p! + q!, k! * r!)] };
    }
    default:
      return undefined;
  }
}


/* ------------------------------------------------------------------ */
/* CP-001 (QL-001..008, 016): wrong-order values instead of −answer     */
/* ------------------------------------------------------------------ */

type Tok = { nums: Rational[]; ops: string[] };

function flatTokens(expr: string): Tok | undefined {
  const flat = expr.replace(/(\d)\s*([([{⟦])/gu, "$1 × $2").replace(/[()[\]{}⟦⟧]/gu, " ").replace(/\bof\b/gu, "×").replace(/−/gu, "-").replace(/\s+/gu, " ").trim();
  const parts = flat.split(" ");
  const nums: Rational[] = [];
  const ops: string[] = [];
  let i = 0;
  // leading unary minus: "-16 + ..."
  for (const part of parts) {
    if (i % 2 === 0) {
      const v = parseRationalText(part);
      if (!v) return undefined;
      nums.push(v);
    } else {
      if (!["+", "-", "×", "÷"].includes(part)) return undefined;
      ops.push(part);
    }
    i += 1;
  }
  if (nums.length < 2 || nums.length > 5 || ops.length !== nums.length - 1) return undefined;
  return { nums, ops };
}

function applyOp(a: Rational, op: string, b: Rational): Rational | undefined {
  if (op === "+") return addRational(a, b);
  if (op === "-") return subtractRational(a, b);
  if (op === "×") return multiplyRational(a, b);
  if (b.numerator === 0n) return undefined;
  return divideRational(a, b);
}

/** values of every bracketing, plus strict left-to-right */
function wrongOrderValues(t: Tok): Rational[] {
  const memo = new Map<string, Rational[]>();
  const go = (i: number, j: number): Rational[] => {
    const key = `${i},${j}`;
    if (memo.has(key)) return memo.get(key)!;
    if (i === j) return [t.nums[i]!];
    const out: Rational[] = [];
    for (let k = i; k < j; k += 1) {
      for (const a of go(i, k)) for (const b of go(k + 1, j)) {
        const v = applyOp(a, t.ops[k]!, b);
        if (v) out.push(v);
      }
    }
    memo.set(key, out);
    return out;
  };
  let ltr: Rational | undefined = t.nums[0]!;
  for (let k = 0; k < t.ops.length && ltr; k += 1) ltr = applyOp(ltr, t.ops[k]!, t.nums[k + 1]!);
  return [...(ltr ? [ltr] : []), ...go(0, t.nums.length - 1)];
}

function cp001Expression(n: number, stem: string): string | undefined {
  const first = stem.split("\n")[0]!.trim();
  if (n === 16) {
    const e = /(?:Evaluate|simplification of|[Ii]n) (.+?), (?:given|using|use|what)/u.exec(first)?.[1];
    if (!e) return undefined;
    const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));
    return e.replace(/(\d+)\^2/gu, (_, a) => String(Number(a) ** 2)).replace(/(\d+)!/gu, (_, a) => (Number(a) <= 8 ? String(fact(Number(a))) : `${a}!`));
  }
  return /^(?:Simplify|Evaluate):\s*(.+)$/u.exec(first)?.[1]
    ?? /^(?:What is the exact value of|Find the value of) (.+?)[.?]$/u.exec(first)?.[1];
}

const showValue = (v: Rational) => (v.denominator === 1n ? v.numerator.toString() : `${v.numerator}/${v.denominator}`);

function cp001Options(n: number, stem: string, options: readonly string[], correctIndex: number, answer: string): string[] | undefined {
  const expr = cp001Expression(n, stem);
  const ans = parseRationalText(answer);
  if (!expr || !ans || /[!^√]/u.test(expr)) return undefined;
  const toks = flatTokens(expr);
  if (!toks) return undefined;
  const vals = options.map((o) => parseRationalText(o));
  if (vals.some((v) => !v)) return undefined;
  const isPattern = (v: Rational) => {
    if (ans.numerator !== 0n && eq(v, R(-ans.numerator, ans.denominator))) return true;
    const d = subtractRational(v, ans);
    return d.denominator === 1n && (d.numerator === 1n || d.numerator === -1n);
  };
  // tier 1: wrong order of operations; tier 2: one operator slipped (× read as +, ÷ as ×, …)
  const slip: Record<string, string[]> = { "×": ["+", "÷"], "+": ["-", "×"], "-": ["+"], "÷": ["×", "-"] };
  const slipped = toks.ops.flatMap((op, k) => slip[op]!.flatMap((to) => {
    const ops = [...toks.ops];
    ops[k] = to;
    return wrongOrderValues({ nums: toks.nums, ops }).slice(0, 2);
  }));
  // keep wrong values in a believable size range, nearest first within each tier
  const absNum = (v: Rational) => Math.abs(Number(v.numerator) / Number(v.denominator));
  const limit = 4 * (absNum(ans) + 10);
  const sameKind = (v: Rational) => (v.denominator === 1n) === (ans.denominator === 1n);
  const near = (list: Rational[]) => list.filter((v) => absNum(v) <= limit)
    .sort((a, b) => Number(sameKind(b)) - Number(sameKind(a)) || absNum(subtractRational(a, ans)) - absNum(subtractRational(b, ans)));
  const candidates = [...near(wrongOrderValues(toks)), ...near(slipped)].filter((v, i, all) => !eq(v, ans) && all.findIndex((x) => eq(x, v)) === i);
  const out = [...options];
  for (let i = 0; i < out.length; i += 1) {
    if (i === correctIndex || !isPattern(vals[i]!)) continue;
    const pick = candidates.find((c) => !out.some((o) => { const v = parseRationalText(o); return v && eq(v, c); }) && !isPattern(c));
    if (!pick) continue;
    out[i] = showValue(pick);
  }
  if (new Set(out).size !== out.length || out[correctIndex] !== options[correctIndex]) return undefined;
  return out;
}

/** put slip values into the wrong slots (in order), keeping unused originals as fill */
function withSlips(options: readonly string[], correctIndex: number, answer: string, slips: readonly string[]): string[] | undefined {
  const ans = parseRationalText(answer);
  if (!ans) return undefined;
  const picked: string[] = [];
  for (const t of slips) {
    const v = parseRationalText(t);
    if (!v || eq(v, ans) || v.numerator <= 0n) continue;
    if (picked.some((p) => eq(parseRationalText(p)!, v))) continue;
    picked.push(t);
  }
  if (!picked.length) return undefined;
  const out = [...options];
  const wrongSlots = out.map((_, i) => i).filter((i) => i !== correctIndex);
  const keep = options.filter((o, i) => i !== correctIndex && !picked.includes(o));
  const fill = [...picked, ...keep];
  wrongSlots.forEach((slot, j) => { out[slot] = fill[j]!; });
  if (new Set(out).size !== out.length || out[correctIndex] !== options[correctIndex]) return undefined;
  return out;
}

const positive = (v: Rational) => v.numerator > 0n;

/** Returns the options with misconception distractors, or the original options. */
export function applySapDistractorsV1(qlId: string, stem: string, options: readonly string[], correctIndex: number, answer: string): string[] {
  const original = [...options];
  const n = Number(qlId.slice(-3));
  if ((n >= 1 && n <= 8) || n === 16) {
    if (correctIndex < 0 || correctIndex >= options.length || options[correctIndex]!.trim() !== answer.trim()) return original;
    try {
      return cp001Options(n, stem, options, correctIndex, answer) ?? original;
    } catch {
      return original;
    }
  }
  if ([129, 130, 131, 132, 133, 134, 136, 138, 147, 148].includes(n)) {
    if (correctIndex < 0 || options[correctIndex]!.trim() !== answer.trim()) return original;
    try {
      return withSlips(options, correctIndex, answer, n >= 147 ? sapCp009SlipValues(qlId, stem) : sapCp008SlipValues(qlId, stem)) ?? original;
    } catch {
      return original;
    }
  }
  if (n < 72 || n > 89) return original;
  let p: Plan | undefined;
  try {
    p = plan(n, stem);
  } catch {
    return original;
  }
  const target = parseRationalText(answer);
  if (!p || !target || !eq(p.value, target)) return original;
  if (correctIndex < 0 || correctIndex >= options.length || options[correctIndex]!.trim() !== answer.trim()) return original;
  const picked: Rational[] = [];
  for (const w of p.wrongs) {
    if (picked.length === options.length - 1) break;
    if (!positive(w) || eq(w, p.value) || picked.some((x) => eq(x, w))) continue;
    picked.push(w);
  }
  // fall back to the existing wrong options when a misconception collides
  for (const o of options) {
    if (picked.length === options.length - 1) break;
    const v = parseRationalText(o);
    if (!v || !positive(v) || eq(v, p.value) || picked.some((x) => eq(x, v))) continue;
    picked.push(v);
  }
  if (picked.length !== options.length - 1) return original;
  const out: string[] = [];
  let w = 0;
  for (let i = 0; i < options.length; i += 1) out.push(i === correctIndex ? options[i]! : fmt(picked[w++]!));
  if (new Set(out).size !== out.length) return original;
  return out;
}
