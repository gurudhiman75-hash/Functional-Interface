/**
 * Display-only formatter: repeating decimals such as 33.333333 or 16.666667 are
 * shown as proper mixed fractions (33 1/3) rendered with KaTeX.
 * Values and frozen answers are never recomputed: a token is rewritten only when
 * it is exactly the rounded decimal expansion of a small-denominator fraction.
 */

const MAX_DEN = 30;

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function isRepeatingDen(q: number): boolean {
  let n = q;
  while (n % 2 === 0) n /= 2;
  while (n % 5 === 0) n /= 5;
  return n > 1;
}

/** Returns "33\frac{1}{3}" style LaTeX when `token` is a rounded repeating decimal, else null. */
export function repeatingDecimalToMixedLatex(token: string): string | null {
  const m = /^(\d+)\.(\d{4,})$/.exec(token);
  if (!m) return null;
  const decimals = m[2].length;
  const value = Number(token);
  for (let q = 3; q <= MAX_DEN; q++) {
    if (!isRepeatingDen(q)) continue;
    const p = Math.round(value * q);
    if (p % q === 0 || gcd(p, q) !== 1) continue;
    const rebuilt = (p / q).toFixed(decimals);
    if (rebuilt !== token) continue;
    const whole = Math.floor(p / q);
    const num = p - whole * q;
    return `${whole > 0 ? String(whole) : ""}\\frac{${num}}{${q}}`;
  }
  return null;
}

const TOKEN = /(?<![\d.])([+-]?\d+\.\d{4,})(?![\d])(\s*\\?%)?/g;
const MATH = /(?<!\\)(?:\$\$[\s\S]*?(?<!\\)\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$(?!\$)[^\n$]*?(?<!\\)\$)/g;

export function beautifyRepeatingDecimals(text: string): string {
  if (typeof text !== "string" || !/\d\.\d{4,}/.test(text)) return text;
  const rewrite = (part: string, inMath: boolean) =>
    part.replace(TOKEN, (full, num: string, pct?: string) => {
      const sign = /^[+-]/.test(num) ? num[0] : "";
      const latex = repeatingDecimalToMixedLatex(sign ? num.slice(1) : num);
      if (!latex) return full;
      const expression = sign + latex + (pct ? "\\%" : "");
      return inMath ? expression : "$" + expression + "$";
    });
  let result = "";
  let cursor = 0;
  for (const match of text.matchAll(MATH)) {
    const start = match.index!;
    result += rewrite(text.slice(cursor, start), false);
    result += rewrite(match[0], true);
    cursor = start + match[0].length;
  }
  return result + rewrite(text.slice(cursor), false);
}

function mapDeep<T>(value: T): T {
  if (typeof value === "string") return beautifyRepeatingDecimals(value) as unknown as T;
  if (Array.isArray(value)) return value.map(mapDeep) as unknown as T;
  return value;
}

/** Applies the display rewrite to student-visible fields of a generated PNL package. */
export function beautifyPnlPackageFractions<T extends Record<string, any>>(pkg: T): T {
  if (!pkg || typeof pkg !== "object") return pkg;
  const next: Record<string, any> = { ...pkg };
  if (typeof next.stem === "string") next.stem = beautifyRepeatingDecimals(next.stem);
  if (Array.isArray(next.options)) next.options = mapDeep(next.options);
  if (typeof next.answer === "string") next.answer = beautifyRepeatingDecimals(next.answer);
  if (next.solver && typeof next.solver.answer === "string") {
    next.solver = { ...next.solver, answer: beautifyRepeatingDecimals(next.solver.answer) };
  }
  if (next.explanation && Array.isArray(next.explanation.lines)) {
    next.explanation = { ...next.explanation, lines: mapDeep(next.explanation.lines) };
  }
  if (next.reasoningGraph && Array.isArray(next.reasoningGraph.nodes)) {
    next.reasoningGraph = {
      ...next.reasoningGraph,
      nodes: next.reasoningGraph.nodes.map((n: any) =>
        n && typeof n.value === "string" ? { ...n, value: beautifyRepeatingDecimals(n.value) } : n,
      ),
    };
  }
  return next as T;
}
