import { f } from "./native-steps-core";

// The English stems group thousands with a comma (1,120); the native stems do the same.
export const fc = (v: number) => (Math.abs(v) >= 1000 && Number.isInteger(v) ? v.toLocaleString("en-US") : f(v));

// LaTeX quantities in the same style as the English solid-figure stems: $5\text{ cm}$.
export const Q = (v: number, u: string) => `$${fc(v)}\\text{ ${u}}$`;
export const Q2 = (v: number, u: string) => `$${fc(v)}\\text{ ${u}}^{2}$`;
export const Q3 = (v: number, u: string) => `$${fc(v)}\\text{ ${u}}^{3}$`;
export const RUP = (v: number) => `$\\text{₹}${fc(v)}$`;
export const D3 = (a: number, b: number, c: number, u: string) => `$${fc(a)}\\text{ ${u}} \\times ${fc(b)}\\text{ ${u}} \\times ${fc(c)}\\text{ ${u}}$`;
export const PCT = (v: number) => `$${f(v)}\\%$`;
export const RATIO = (p: number, q: number) => `$${f(p)}:${f(q)}$`;

// "6 m × 4 m × 2 m" -> [{v:6,u:"m"}, ...] in reading order (lengths only).
export function lengthsWithUnits(stem: string): Array<{ v: number; u: string }> {
  return [...stem.matchAll(/(\d+(?:\.\d+)?)\s*(km|cm|mm|m)\b(?!²|³)/g)].map((m) => ({ v: Number(m[1]), u: m[2]! }));
}
export const has = (stem: string, re: RegExp) => re.test(stem);
