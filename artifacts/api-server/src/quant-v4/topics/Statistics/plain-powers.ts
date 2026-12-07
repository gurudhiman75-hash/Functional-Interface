/**
 * Student-facing text must not show raw "^" notation. These formulas are plain text (not LaTeX), so
 * small integer powers become Unicode superscripts and the two non-integer cases are written out.
 */
const SUPER: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };

export function prettifyPlainPowers(text: string): string {
  if (!text.includes("^")) return text;
  return text
    // mu3 / mu2^(3/2)  ->  mu3 / √(mu2³)
    .replace(/\(([^()]+)\)\^\(3\/2\)/g, "√($1³)")
    .replace(/([^\s()^]+)\^\(3\/2\)/g, "√($1³)")
    // e^(-lambda t)  ->  exp(-lambda t)
    .replace(/\be\^\(([^)]+)\)/g, "exp($1)")
    // (x)^2, a^3, 1.5^2 ... -> superscript digits
    .replace(/\^(\d{1,2})(?!\d)/g, (_m, d: string) => [...d].map((c) => SUPER[c] ?? c).join(""));
}

export function prettifyPlainPowersDeep<T>(value: T): T {
  if (typeof value === "string") return prettifyPlainPowers(value) as unknown as T;
  if (Array.isArray(value)) return value.map(prettifyPlainPowersDeep) as unknown as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = prettifyPlainPowersDeep(v);
    return out as T;
  }
  return value;
}
