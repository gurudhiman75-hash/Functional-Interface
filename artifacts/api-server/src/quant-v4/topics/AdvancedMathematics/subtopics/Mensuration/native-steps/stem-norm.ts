// Turns the LaTeX-style English stems of the solid-figure chapters into the plain form
// the mode functions read: "$1,120\text{ cm}^{3}$" -> "1120 cm³".
const SUP: Record<string, string> = { "2": "²", "3": "³" };

export function normalizeStem(stem: string): string {
  return stem
    .replace(/\\text\{\s*([^}]*)\}\^\{(\d)\}/g, (_m, u: string, p: string) => ` ${u}${SUP[p] ?? `^${p}`}`)
    .replace(/\\text\{\s*([^}]*)\}/g, " $1")
    .replace(/\^\{(\d)\}|\^(\d)/g, (_m, a: string | undefined, b: string | undefined) => SUP[a ?? b ?? ""] ?? "")
    .replace(/\\pi/g, "π")
    .replace(/_\{?[A-Za-z0-9]+\}?/g, "")
    .replace(/\\sqrt\{(\d+)\}/g, "√$1")
    .replace(/\\frac\{(\d+)\}\{(\d+)\}/g, "$1/$2")
    .replace(/\\times/g, "×")
    .replace(/\\%/g, "%")
    .replace(/\$/g, "")
    .replace(/(\d),(?=(?:\d{2},)*\d{3}(?!\d))/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

const CM: Record<string, number> = { mm: 0.1, cm: 1, m: 100, km: 100000 };

// "6 m × 4 m × 2 m" -> lengths in cm, in reading order.
export function lengthsInCm(stem: string): number[] {
  return [...stem.matchAll(/(\d+(?:\.\d+)?)\s*(km|cm|mm|m)\b(?!²|³)/g)].map((m) => Number(m[1]) * CM[m[2]!]!);
}
