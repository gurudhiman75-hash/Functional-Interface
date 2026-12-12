// Keyword-based number extraction for the solid-figure stems, whose wording and
// number order vary ("radius 5 cm and height 8 cm" / "is 8 cm high and has radius 5").
const N = "(\\d+(?:\\.\\d+)?)";

export function grab(stem: string, kw: string): number | null {
  const before = new RegExp(`(?:${kw})\\s*(?:of\\s+(?:a|the)\\s+\\w+\\s+(?:is|are)\\s+|of\\s+|is\\s+|=\\s*|:\\s*)?${N}`, "i").exec(stem);
  const after = new RegExp(`${N}\\s*(?:cm|m|km)?\\s*(?:in\\s+)?(?:${kw})`, "i").exec(stem);
  const hits = [before, after].filter((m): m is RegExpExecArray => m !== null);
  if (!hits.length) return null;
  hits.sort((a, b) => a.index - b.index);
  return Number(hits[0]![1]);
}
const pair = (s: string) => /radius and (?:vertical )?height[^\d]*?(\d+(?:\.\d+)?)\D+?(\d+(?:\.\d+)?)/i.exec(s);
export const rad = (s: string) => { const p = pair(s); return p ? Number(p[1]) : grab(s, "radius|radii"); };
export const hgt = (s: string) => { const p = pair(s); return p ? Number(p[2]) : grab(s, "(?<!slant )(?:height|high|tall)"); };
export const slantOf = (s: string) => grab(s, "slant height|slant");

// Numbers written directly before π, in reading order: "98π" -> 98.
export function piNums(stem: string): number[] {
  return [...stem.matchAll(/(\d+(?:\.\d+)?)\s*π/g)].map((m) => Number(m[1]));
}
// [CSA, TSA] when the stem names both, in whichever order they are mentioned.
export function csaTsa(stem: string): [number, number] | null {
  const p = piNums(stem);
  if (p.length < 2) return null;
  const c = stem.search(/CSA|curved/i);
  const t = stem.search(/TSA|total/i);
  if (c < 0 || t < 0) return null;
  return c < t ? [p[0]!, p[1]!] : [p[1]!, p[0]!];
}
export const rupees = (stem: string) => {
  const m = /₹\s*(\d+(?:\.\d+)?)/.exec(stem);
  return m ? Number(m[1]) : null;
};
// All a:b ratios in the stem, flattened: "2:3 and 3:2" -> [2,3,3,2].
export const ratioNums = (stem: string) => [...stem.matchAll(/(\d+):(\d+)/g)].flatMap((m) => [Number(m[1]), Number(m[2])]);
// "2 times", "1/2 times"
export function factors(stem: string): number[] {
  return [...stem.matchAll(/(\d+\/\d+|\d+(?:\.\d+)?)\s*times/g)].map((m) => {
    const t = m[1]!;
    if (t.includes("/")) {
      const [a, b] = t.split("/");
      return Number(a) / Number(b);
    }
    return Number(t);
  });
}
export const factorTexts = (stem: string) => [...stem.matchAll(/(\d+\/\d+|\d+(?:\.\d+)?)\s*times/g)].map((m) => m[1]!);
// Numbers after the most recent "cone"/"cylinder" word, so "cone of radius 14 and height 15" belongs to the cone.
export function owners(stem: string): { cone: number[]; cyl: number[] } {
  const out = { cone: [] as number[], cyl: [] as number[] };
  let cur: "cone" | "cyl" | null = null;
  for (const tok of stem.matchAll(/cone|cylinder|(\d+(?:\.\d+)?)/gi)) {
    const w = tok[0].toLowerCase();
    if (w === "cone") cur = "cone";
    else if (w === "cylinder") cur = "cyl";
    else if (cur) out[cur].push(Number(w));
  }
  return out;
}
export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
export function simplify(a: number, b: number): [number, number] {
  const d = gcd(Math.round(a), Math.round(b)) || 1;
  return [a / d, b / d];
}
export const rootTex = (x: number) => {
  const r = Math.round(Math.sqrt(x));
  return r * r === Math.round(x) && Math.abs(x - Math.round(x)) < 1e-9 ? String(r) : `\\sqrt{${Math.round(x * 1e6) / 1e6}}`;
};
