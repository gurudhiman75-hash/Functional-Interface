// Reads a "melt and recast" stem into solids on a source side and a target side (all lengths in cm).
export type Shape = "cube" | "cuboid" | "sphere" | "cyl" | "cone" | "hcyl" | "shell" | "coin";
export interface Solid { shape: Shape; n: number | null; nw?: boolean; d: Record<string, number | null>; word: string; src: Record<string, { v: number; u: string }> }
export interface Recast {
  src: Solid[]; tgt: Solid[]; loss: number; pi: number | null;
  q: { kind: "count" | "dim" | "pct" | "ratio" | "area"; side: "src" | "tgt"; key?: string; lost?: boolean; dp?: number };
}
const UF: Record<string, number> = { mm: 0.1, cm: 1, m: 100 };
const NUM = "(\\d+(?:\\.\\d+)?)";
const WORDN: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, a: 1, an: 1, single: 1 };

const KW = /(hollow (?:\w+ )?cylind\w*(?: (?:shell|tube))?|(?:hollow )?(?:\w+ )?spherical shell|hollow (?:\w+ )?(?:sphere)|cubes?\b|cuboids?\b|spheres?\b|cylinders?\b|cones?\b|rods?\b|wires?\b|slabs?\b|plates?\b|coins?\b)/g;
function shapeOf(w: string): Shape {
  if (/hollow.*cylind|cylind.*(?:shell|tube)/.test(w)) return "hcyl";
  if (/spherical shell|hollow/.test(w)) return "shell";
  if (/cube/.test(w)) return "cube";
  if (/cuboid|slab|plate/.test(w)) return "cuboid";
  if (/sphere/.test(w)) return "sphere";
  if (/cone/.test(w)) return "cone";
  if (/coin/.test(w)) return "coin";
  return "cyl";
}
interface Lab { label: string; v: number; u: string }
function labelled(text: string): Lab[] {
  const out: Lab[] = [];
  for (const m of text.matchAll(new RegExp(`${NUM}\\s*(mm|cm|m)\\b(?![²³])`, "g"))) {
    const after = text.slice(m.index! + m[0].length, m.index! + m[0].length + 16);
    const before = text.slice(Math.max(0, m.index! - 34), m.index!);
    let label = "";
    const am = /^[,\s]*(?:in )?(diameter|long|wide|thick|high|tall)/.exec(after);
    if (am) label = am[1]!;
    else {
      const bm = [...before.matchAll(/(circumference|diameter|radii|radius|side|height|length|thickness|width|thick|inner|outer|external)/g)];
      if (bm.length) label = bm[bm.length - 1]![1]!;
      if (/(?:inner|outer|external)\s+(?:radius|radii)\s*(?:of|is|are)?\s*$/.test(before)) label = /inner/.test(before.slice(-30)) ? "inner" : "outer";
    }
    out.push({ label, v: Number(m[1]), u: m[2]! });
  }
  return out;
}
const cm = (l: Lab) => l.v * UF[l.u]!;

function parseSide(text: string, prev?: Solid[]): Solid[] {
  const hits = [...text.matchAll(KW)];
  const solids: Solid[] = [];
  hits.forEach((h, i) => {
    const word = h[1]!;
    if (/such\s+$/.test(text.slice(Math.max(0, h.index! - 8), h.index!))) return;
    const shape = shapeOf(word);
    const start = h.index! + word.length;
    const end = i + 1 < hits.length ? hits[i + 1]!.index! : text.length;
    const phrase = text.slice(start, end);
    const pre = text.slice(Math.max(0, h.index! - 45), h.index!);
    const plural = /s$/.test(word) && !/shell$/.test(word);
    const cn = /(\d+|one|two|three|four|five|six|seven|eight|nine|ten|a|an|single)\s+(?:identical\s+)?(?:solid\s+)?(?:metal(?:lic)?\s+)?(?:silver\s+)?(?:small(?:er)?\s+)?(?:larger\s+)?(?:hollow\s+)?(?:spherical\s+)?$/i.exec(pre);
    const each = /each\s+(?:\w+\s+)?$/i.test(pre);
    let n: number | null = each ? null : cn ? (/^\d+$/.test(cn[1]!) ? Number(cn[1]) : WORDN[cn[1]!.toLowerCase()]!) : plural ? null : 1;
    const labs = labelled(phrase);
    const d: Record<string, number | null> = {};
    const src: Solid["src"] = {};
    const put = (k: string, l: Lab) => { d[k] = cm(l); src[k] = { v: l.v, u: l.u }; };
    const sameR = /same radius/.test(phrase);
    for (const l of labs) {
      switch (l.label) {
        case "side": put("a", l); break;
        case "radius": case "radii": if (shape === "hcyl" || shape === "shell") put(d.R === undefined ? "R" : "r", l); else if (d.r === undefined) put("r", l); break;
        case "outer": case "external": put("R", l); break;
        case "inner": put("r", l); break;
        case "diameter": { const v = cm(l) / 2; d.r = v; src.r = { v: l.v / 2, u: l.u }; src._D = { v: l.v, u: l.u }; break; }
        case "circumference": d.c = cm(l); src.c = { v: l.v, u: l.u }; break;
        case "thickness": case "thick": if (shape === "hcyl") { d.t = cm(l); src.t = { v: l.v, u: l.u }; } else put("t", l); break;
        case "wide": case "width": put("w", l); break;
        case "long": case "length": if (shape === "cuboid") put("l", l); else put("h", l); break;
        case "height": case "high": case "tall": put(shape === "cuboid" ? "l" : "h", l); break;
        default: break;
      }
    }
    if (shape === "cuboid" && labs.length >= 3 && !labs.some((l) => l.label)) { put("l", labs[0]!); put("w", labs[1]!); put("t", labs[2]!); }
    if (sameR) {
      const pr = [...solids, ...(prev ?? [])].reverse().find((s) => s.d.r !== undefined && s.d.r !== null);
      if (pr) { d.r = pr.d.r!; src.r = pr.src.r!; }
    }
    // spheres listed by their radii: "spheres of radii 3 cm, 4 cm and 5 cm"
    if (shape === "sphere" && /radii/.test(phrase) && labs.length >= 2) {
      for (const l of labs) solids.push({ shape, n: 1, d: { r: cm(l) }, word, src: { r: { v: l.v, u: l.u } } });
      return;
    }
    solids.push({ shape, n, nw: !!cn && !/^\d+$/.test(cn[1]!) && !/^(a|an|single|one)$/i.test(cn[1]!), d, word, src });
  });
  // a later bare mention of a solid already described ("... How many coins ...") is the same solid
  return solids.filter((x, i) => !(Object.keys(x.d).length === 0 && solids.some((y, j) => j < i && y.shape === x.shape && Object.keys(y.d).length > 0)));
}

export function parseRecast(stem: string): Recast | null {
  const s = stem.replace(/\s+/g, " ");
  const pi = /π\s*=\s*22\/7/.test(s) ? 22 / 7 : /π\s*=\s*3\.14/.test(s) ? 3.14 : null;
  const verb = /\b(?:must be |are |is |being )?(?:melted|drawn|rolled|recast)\b/.exec(s);
  if (!verb) return null;
  // the question sentence(s) come last
  const sentences = s.split(/(?<=[.?])\s+/);
  const qi = sentences.findIndex((x) => /(how many|find|what percentage)/i.test(x));
  if (qi < 0) return null;
  const qs = sentences.slice(qi).join(" ");
  const body = sentences.slice(0, qi).join(" ") + (/how many|find/i.test(sentences[qi]!) && /melted|recast|drawn|rolled/.test(sentences[qi]!) ? " " + sentences[qi]! : "");
  const full = /melted|recast|drawn|rolled/.test(sentences[qi]!) ? s : body;
  const v2 = /\b(?:must be |are |is |being )?(?:melted|drawn|rolled|recast)\b/.exec(full);
  if (!v2) return null;
  const into = /\b(?:into|to form|to make|as|recast into|drawn into|rolled into)\b/;
  const rest = full.slice(v2.index! + v2[0].length);
  const im = into.exec(rest);
  if (!im) return null;
  // the target is what follows "into/to form"; the "How many ..." tail belongs to the question
  let tgtText = rest.slice(im.index! + im[0].length);
  tgtText = tgtText.split(/(?<=[.?])\s+/)[0]!.replace(/[,.?]\s*(?:if|assuming|during|with|how|what|find).*$/i, "");
  let srcText = full.slice(0, v2.index!);
  // "How many X of radius r must be melted to form ..." — source text is what precedes the verb in the same sentence
  srcText = srcText.replace(/how many\s+/i, "");
  // later sentences carrying dims of the same solid (e.g. "of the same width ...") stay in the target text
  const lm = /(\d+(?:\.\d+)?)\s*%[^.]*lost/.exec(s);
  const loss = lm ? Number(lm[1]) / 100 : 0;
  const src = parseSide(srcText);
  const tgt = parseSide(tgtText, src);
  if (!src.length || !tgt.length) return null;
  const dpm = /correct to (one|two|three) decimal/.exec(s);
  const dp = dpm ? { one: 1, two: 2, three: 3 }[dpm[1] as "one"] : undefined;
  const base = { src, tgt, loss, pi };
  if (/what percentage/i.test(qs)) return { ...base, q: { kind: "pct", side: "tgt", lost: /lost/.test(qs), dp } };
  if (/surface area/.test(qs)) return { ...base, q: { kind: "area", side: "tgt", dp } };
  if (/ratio of/.test(qs) && /diameter/.test(qs)) return { ...base, q: { kind: "ratio", side: "tgt", key: "r", dp } };
  if (/how many/i.test(qs)) {
    const mm = /how many ([a-z ]+?) (?:must|are|can|do|will|is)/i.exec(qs);
    const sideSrc = src.some((x) => x.n === null) && !tgt.some((x) => x.n === null);
    void mm;
    return { ...base, q: { kind: "count", side: sideSrc ? "src" : "tgt", dp } };
  }
  const fm = /find (?:the )?(?:(original|new|source)\s+)?(?:[a-z]+(?:'s)?\s+)?(?:of (?:the |each )?(?:[a-z ]+?\s)?)?/i.exec(qs);
  void fm;
  const km = /(height|radius|length|side|thickness)/i.exec(qs.replace(/^.*?find\s/i, ""));
  if (!km) return null;
  const key = ({ height: "h", length: "h", radius: "r", side: "a", thickness: "t" } as Record<string, string>)[km[1]!.toLowerCase()]!;
  const side = /original|source/i.test(qs) ? "src" : "tgt";
  return { ...base, q: { kind: "dim", side, key, dp } };
}
