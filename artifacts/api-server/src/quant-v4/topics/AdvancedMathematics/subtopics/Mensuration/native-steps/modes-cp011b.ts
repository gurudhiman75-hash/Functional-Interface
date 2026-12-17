import { T, g, type ModeFn, type Spec } from "./native-steps-core";
import { au, piOf, ptex, sh, val, vu, withPi } from "./modes-cp009";

// MEN-CP-011, second half: inverse pipe problems, boxes, shells, costs, ratios and hollow cones.
const NUM = "(\\d+(?:\\.\\d+)?)";
const F: Record<string, number> = { cm: 1, m: 100 };
const nn = (m: RegExpExecArray | null, i = 1) => (m ? Number(m[i]) : null);
const first = (s: string, re: RegExp) => nn(re.exec(s));
export const lens = (s: string) => [...s.matchAll(new RegExp(`${NUM}\\s*(cm|m)\\b(?![²³])`, "g"))].map((m) => ({ v: Number(m[1]), u: m[2]!, idx: m.index! }));
const nums = (s: string) => lens(s).map((x) => x.v);
const pt = (p: number | null) => ptex(p);
export const rupee = (s: string) => first(s.replace(/(\d),(\d)/g, "$1$2"), /₹\s*(\d+(?:\.\d+)?)/);
const tex = (x: string) => x;
const sub = (line: string, p: number | null, res: string) => line.replace(/§P§/g, pt(p)).replace("§RES§", res);

// ---------- inverse pipe problems ----------
const WHY_CONV = T("The values are in different units, so first change them all to one unit.", "मान अलग-अलग इकाइयों में हैं, इसलिए पहले सबको एक ही इकाई में बदलिए।", "ਮੁੱਲ ਵੱਖ-ਵੱਖ ਇਕਾਈਆਂ ਵਿੱਚ ਹਨ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਸਭ ਨੂੰ ਇੱਕ ਇਕਾਈ ਵਿੱਚ ਬਦਲੋ।");
interface Inv { R?: number; r?: number; L?: number; V: number; W: string; lines: string[]; given: string[]; mixed: boolean; p: number | null }
function inv(s: string, ans: string, want: "r" | "t" | "L"): Inv | null {
  const p = piOf(s);
  const vm = new RegExp(`${NUM}\\s*(π)?\\s*(cm|m)³`).exec(s);
  if (!vm) return null;
  const ts = lens(s);
  let Rt, Lt, rt2;
  if (want === "L") {
    if (ts.length !== 2) return null;
    [Rt, rt2] = [...ts].sort((a, b) => b.v * F[b.u]! - a.v * F[a.u]!);
  } else {
    if (ts.length !== 2) return null;
    const lenFirst = /length (?:and|of)[^.]*radius|(?:height|length)[^.]*?\d[^.]*?(?:outer|outside|external) radius/i.test(s) && !/radius and (?:length|height)/.test(s);
    if (/radius and (?:length|height)/.test(s)) [Rt, Lt] = ts;
    else if (/(?:length|height|long)/.test(s) && lenFirst) [Lt, Rt] = ts;
    else {
      // find which token follows the word "length/height" (or precedes "long")
      const idx = (re: RegExp) => { const m = re.exec(s); return m ? m.index : -1; };
      const iL = Math.max(idx(/(?:length|height)(?: of| is)?\s*\d/), -1);
      const first0 = ts[0]!.idx;
      const iLong = idx(/\d+(?:\.\d+)?\s*(?:cm|m)\s+long/);
      const lenIsFirst = iLong >= 0 ? iLong === first0 : iL >= 0 && iL < first0 + 40 && /(?:length|height)(?: of| is)?\s*$/.test(s.slice(0, first0));
      if (lenIsFirst) [Lt, Rt] = ts; else [Rt, Lt] = ts;
    }
  }
  const au0 = /(cm|m)\b/.exec(ans)?.[1] ?? vm[3]!;
  const all = [...ts.map((t) => t.u), vm[3]!];
  const same = all.every((u) => u === all[0]);
  const W = same ? all[0]! : "cm";
  const c = (v: number, u: string) => v * (F[u]! / F[W]!);
  const cv = (v: number, u: string) => v * (F[u]! / F[W]!) ** 3;
  const lines: string[] = [];
  const given: string[] = [];
  const addConv = (nm: string, t: { v: number; u: string } | undefined) => {
    if (!t) return null;
    given.push(g(nm, t.v, t.u));
    const x = c(t.v, t.u);
    if (t.u !== W) lines.push(`${nm} = ${sh(t.v)}\\,\\text{${t.u}} = ${sh(x)}\\,\\text{${W}}`);
    return x;
  };
  const R = addConv("R", Rt); const r = addConv("r", rt2); const L = addConv("L", Lt);
  const Vraw = Number(vm[1]);
  given.push(`V = ${vm[2] ? sh(Vraw) + "\\pi" : sh(Vraw)}\\,\\text{${vm[3]}}^{3}`);
  const V = cv(Vraw, vm[3]!);
  if (vm[3] !== W) lines.push(`V = ${sh(Vraw)}\\,\\text{${vm[3]}}^{3} = ${sh(V)}\\,\\text{${W}}^{3}`);
  void au0;
  return { R: R ?? undefined, r: r ?? undefined, L: L ?? undefined, V, W, lines, given, mixed: lines.length > 0, p };
}
const plainLen = (s: string, ans: string) => /(cm|m)\b/.exec(ans.replace(/\\text\{\s*|\}/g, " "))?.[1] ?? "";
void plainLen;
const outU = (x: number, W: string, to: string) => (W === to ? { line: null as string | null, v: x } : { line: `= ${sh(x)}\\,\\text{${W}} = ${sh((x * F[W]!) / F[to]!)}\\,\\text{${to}}`, v: (x * F[W]!) / F[to]! });

function invMode(want: "r" | "t" | "L", ask: ReturnType<typeof T>, why: ReturnType<typeof T>): ModeFn {
  return (_n, u, s) => {
    const to = u.ansLen ?? "m";
    const h = inv(s, "", want);
    if (!h) return null;
    const p = h.p;
    const piS = p === null ? "" : `${pt(p)} \\times `;
    const lines = [...h.lines];
    const W = h.W;
    let resV = 0, outLine = "";
    if (want === "L") {
      const a = h.R!, b = h.r!;
      const ring = a * a - b * b;
      const Vk = h.V;
      const L = Vk / ((p ?? 1) * ring);
      lines.push(`L = \\frac{V}{\\pi (R^{2} - r^{2})} = \\frac{${sh(Vk)}}{${piS}(${sh(a * a)} - ${sh(b * b)})} = \\frac{${sh(Vk)}}{${p === null ? sh(ring) : sh(p * ring)}} = ${sh(L)}\\,\\text{${W}}`);
      const o = outU(L, W, to);
      if (o.line) lines.push(`L ${o.line}`);
      resV = o.v; outLine = "";
      void outLine;
      return sp2(h, ask, why, lines, resV);
    }
    const Lw = h.L!, Rw = h.R!;
    const q = h.V / ((p ?? 1) * Lw);
    lines.push(`\\frac{V}{\\pi L} = \\frac{${sh(h.V)}}{${piS}${sh(Lw)}} = ${sh(q)}`);
    const r2 = Rw * Rw - q;
    lines.push(`r^{2} = R^{2} - \\frac{V}{\\pi L} = ${sh(Rw * Rw)} - ${sh(q)} = ${sh(r2)}`);
    const r = Math.sqrt(r2);
    lines.push(`r = ${sh(r)}\\,\\text{${W}}`);
    if (want === "r") { const o = outU(r, W, to); if (o.line) lines.push(`r ${o.line}`); resV = o.v; }
    else {
      lines.push(`t = R - r = ${sh(Rw)} - ${sh(r)} = ${sh(Rw - r)}\\,\\text{${W}}`);
      const o = outU(Rw - r, W, to); if (o.line) lines.push(`t ${o.line}`); resV = o.v;
    }
    return sp2(h, ask, why, lines, resV);
  };
}
function sp2(h: Inv, ask: ReturnType<typeof T>, why: ReturnType<typeof T>, lines: string[], value: number): Spec {
  return { given: [...h.given, ...(h.p === null ? [] : [`\\pi = ${pt(h.p)}`])], asked: ask, why: h.mixed ? T(`${why.en} ${WHY_CONV.en}`, `${why.hi} ${WHY_CONV.hi}`, `${why.pa} ${WHY_CONV.pa}`) : why, lines, value };
}
const sp = (x: Spec): Spec => x;

// ---------- simple closed forms ----------
export const pairRH = (s: string) => {
  const r = first(s, new RegExp(`radius(?: of| is)?\\s*${NUM}`));
  const h = first(s, new RegExp(`(?:height|length|depth)(?: of| is)?\\s*${NUM}`));
  return r === null || h === null ? null : { r, h };
};
const unitOfStem = (s: string) => /\d\s*(cm|m)\b/.exec(s)?.[1] ?? "m";
function cyl(kind: "one" | "both", cost: boolean): ModeFn {
  return (_n, _u, s) => {
    const d = pairRH(s); if (!d) return null;
    const p = piOf(s); const un = unitOfStem(s); const { r, h } = d;
    const k = kind === "one" ? r * (2 * h + r) : 2 * r * h;
    const rate = cost ? rupee(s) : 0;
    if (cost && !rate) return null;
    const lines = kind === "one"
      ? [`S = 2\\pi r h + \\pi r^{2} = \\pi r (2h + r) = ${pt(p)} \\times ${sh(r)} \\times (${sh(2 * h)} + ${sh(r)}) = ${withPi(k, p)}\\,${au(un)}`]
      : [`S = 2\\pi r h = 2 \\times ${pt(p)} \\times ${sh(r)} \\times ${sh(h)} = ${withPi(k, p)}\\,${au(un)}`];
    if (cost) lines.push(`\\text{${"§cost§"}} = ${sh(k * (p ?? 1))} \\times ${sh(rate!)} = \\text{₹}${sh(k * (p ?? 1) * rate!)}`);
    const whyOne = T("Curved wall 2πrh plus the one circular base πr² (open end has no sheet).", "वक्र दीवार 2πrh और एक गोल आधार πr² (खुले मुँह पर चादर नहीं)।", "ਵਕਰ ਕੰਧ 2πrh ਅਤੇ ਇੱਕ ਗੋਲ ਅਧਾਰ πr² (ਖੁੱਲ੍ਹੇ ਮੂੰਹ ਉੱਤੇ ਚਾਦਰ ਨਹੀਂ)।");
    const whyBoth = T("With both ends open only the curved wall is there: area = 2πrh.", "दोनों सिरे खुले हैं, इसलिए सिर्फ़ वक्र दीवार है: क्षेत्रफल = 2πrh।", "ਦੋਵੇਂ ਸਿਰੇ ਖੁੱਲ੍ਹੇ ਹਨ, ਇਸ ਲਈ ਸਿਰਫ਼ ਵਕਰ ਕੰਧ ਹੈ: ਖੇਤਰਫਲ = 2πrh।");
    const base = kind === "one" ? whyOne : whyBoth;
    return sp({
      given: [g("r", r, un), g("h", h, un), ...(cost ? [`\\text{§rate§} = \\text{₹}${sh(rate!)}/\\text{${un}}^{2}`] : []), ...(p === null ? [] : [`\\pi = ${pt(p)}`])],
      asked: cost ? T("cost of the sheet", "चादर की लागत", "ਚਾਦਰ ਦੀ ਲਾਗਤ") : T("area of sheet", "चादर का क्षेत्रफल", "ਚਾਦਰ ਦਾ ਖੇਤਰਫਲ"),
      why: cost ? T(`${base.en} Then cost = area × rate.`, `${base.hi} फिर लागत = क्षेत्रफल × दर।`, `${base.pa} ਫਿਰ ਲਾਗਤ = ਖੇਤਰਫਲ × ਦਰ।`) : base,
      lines, value: cost ? k * (p ?? Math.PI) * rate! : val(k, p),
    });
  };
}

const cube: ModeFn = (_n, _u, s) => {
  const [a, t] = nums(s); if (a === undefined || t === undefined) return null;
  const un = unitOfStem(s); const inner = a - 2 * t;
  return sp({
    given: [g("a", a, un), g("t", t, un)],
    asked: T("volume of material", "पदार्थ का आयतन", "ਪਦਾਰਥ ਦਾ ਆਇਤਨ"),
    why: T("The wall is on both sides, so inner side = outer side − 2 × thickness. Material = outer cube − empty inner cube.", "दीवार दोनों तरफ़ है, इसलिए भीतरी भुजा = बाहरी भुजा − 2 × मोटाई। पदार्थ = बाहरी घन − खाली भीतरी घन।", "ਕੰਧ ਦੋਵੇਂ ਪਾਸੇ ਹੈ, ਇਸ ਲਈ ਅੰਦਰਲੀ ਭੁਜਾ = ਬਾਹਰੀ ਭੁਜਾ − 2 × ਮੋਟਾਈ। ਪਦਾਰਥ = ਬਾਹਰੀ ਘਣ − ਖਾਲੀ ਅੰਦਰਲਾ ਘਣ।"),
    lines: [`a' = a - 2t = ${sh(a)} - ${sh(2 * t)} = ${sh(inner)}`, `V = a^{3} - a'^{3} = ${sh(a ** 3)} - ${sh(inner ** 3)} = ${sh(a ** 3 - inner ** 3)}\\,${vu(un)}`],
    value: a ** 3 - inner ** 3,
  });
};
const cuboid: ModeFn = (_n, _u, s) => {
  const x = nums(s); if (x.length < 4) return null;
  const [l, b, h, t] = x as [number, number, number, number];
  const un = unitOfStem(s); const [l2, b2, h2] = [l - 2 * t, b - 2 * t, h - 2 * t];
  return sp({
    given: [g("l", l, un), g("b", b, un), g("h", h, un), g("t", t, un)],
    asked: T("volume of material", "पदार्थ का आयतन", "ਪਦਾਰਥ ਦਾ ਆਇਤਨ"),
    why: T("Every inside measure is 2 × thickness smaller. Material = outer volume − inner (empty) volume.", "हर भीतरी माप 2 × मोटाई छोटा होता है। पदार्थ = बाहरी आयतन − भीतरी (खाली) आयतन।", "ਹਰ ਅੰਦਰਲਾ ਮਾਪ 2 × ਮੋਟਾਈ ਛੋਟਾ ਹੁੰਦਾ ਹੈ। ਪਦਾਰਥ = ਬਾਹਰੀ ਆਇਤਨ − ਅੰਦਰਲਾ (ਖਾਲੀ) ਆਇਤਨ।"),
    lines: [`\\text{inner}: ${sh(l2)},\\ ${sh(b2)},\\ ${sh(h2)}`.replace("\\text{inner}", "l',b',h'"), `V = l \\times b \\times h - l' \\times b' \\times h' = ${sh(l * b * h)} - ${sh(l2 * b2 * h2)} = ${sh(l * b * h - l2 * b2 * h2)}\\,${vu(un)}`],
    value: l * b * h - l2 * b2 * h2,
  });
};
function shell(coef: number, hemi: boolean): ModeFn {
  return (_n, _u, s) => {
    const x = nums(s); if (x.length < 2) return null;
    const R = Math.max(x[0]!, x[1]!), r = Math.min(x[0]!, x[1]!);
    const p = piOf(s); const un = unitOfStem(s);
    const k = coef * (R ** 3 - r ** 3);
    const cs = hemi ? "\\frac{2}{3}" : "\\frac{4}{3}";
    return sp({
      given: [g("R", R, un), g("r", r, un), ...(p === null ? [] : [`\\pi = ${pt(p)}`])],
      asked: T("volume of material", "पदार्थ का आयतन", "ਪਦਾਰਥ ਦਾ ਆਇਤਨ"),
      why: hemi ? T("A hemisphere is half a sphere: (2/3)πr³. Material = outer − inner.", "अर्धगोला आधा गोला है: (2/3)πr³। पदार्थ = बाहरी − भीतरी।", "ਅਰਧ-ਗੋਲਾ ਅੱਧਾ ਗੋਲਾ ਹੈ: (2/3)πr³। ਪਦਾਰਥ = ਬਾਹਰੀ − ਅੰਦਰਲਾ।") : T("Sphere volume is (4/3)πr³. Material = outer sphere − inner (empty) sphere.", "गोले का आयतन (4/3)πr³ है। पदार्थ = बाहरी गोला − भीतरी (खाली) गोला।", "ਗੋਲੇ ਦਾ ਆਇਤਨ (4/3)πr³ ਹੈ। ਪਦਾਰਥ = ਬਾਹਰੀ ਗੋਲਾ − ਅੰਦਰਲਾ (ਖਾਲੀ) ਗੋਲਾ।"),
      lines: [`V = ${cs}\\pi (R^{3} - r^{3}) = ${cs} \\times ${pt(p)} \\times (${sh(R ** 3)} - ${sh(r ** 3)}) = ${withPi(k, p)}\\,${vu(un)}`],
      value: val(k, p),
    });
  };
}
const joined: ModeFn = (_n, _u, s) => {
  const a = nums(s)[0]; if (a === undefined) return null;
  const m3 = /in (\d+), (\d+) and (\d+) cubes/.exec(s) ?? /arranged as (\d+) × (\d+) × (\d+)/.exec(s); const m2 = /(\d+) by (\d+)(?: by (\d+))?/.exec(s); const m1 = /row of (\d+) cubes/.exec(s);
  const d = m3 ? [Number(m3[1]), Number(m3[2]), Number(m3[3])] : m2 ? [Number(m2[1]), Number(m2[2]), Number(m2[3] ?? 1)] : m1 ? [Number(m1[1]), 1, 1] : null;
  if (!d) return null;
  const [l, w, h] = d as [number, number, number]; const un = unitOfStem(s);
  const area = 2 * (l * w + w * h + h * l) * a * a;
  return sp({
    given: [g("a", a, un), `\\text{§arr§} = ${l} \\times ${w} \\times ${h}`],
    asked: T("outside surface area", "बाहरी सतह का क्षेत्रफल", "ਬਾਹਰੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ"),
    why: T("Joined cubes form one cuboid; the touching faces are hidden. So find the outside area of that cuboid: 2(lw + wh + hl) with l, w, h in edge-lengths.", "जुड़े हुए घन एक घनाभ बनाते हैं; जुड़ने वाले फलक छिप जाते हैं। इसलिए उस घनाभ का बाहरी क्षेत्रफल 2(lw + wh + hl) निकालिए, जहाँ l, w, h भुजाओं की संख्या में हैं।", "ਜੁੜੇ ਘਣ ਇੱਕ ਘਣਾਭ ਬਣਾਉਂਦੇ ਹਨ; ਜੁੜਨ ਵਾਲੇ ਫਲਕ ਲੁਕ ਜਾਂਦੇ ਹਨ। ਇਸ ਲਈ ਉਸ ਘਣਾਭ ਦਾ ਬਾਹਰੀ ਖੇਤਰਫਲ 2(lw + wh + hl) ਕੱਢੋ, ਜਿੱਥੇ l, w, h ਭੁਜਾਵਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਹਨ।"),
    lines: [`\\text{§n§}: ${l},\\ ${w},\\ ${h}`.replace("\\text{§n§}", "l,w,h"), `S = 2(lw + wh + hl) \\times a^{2} = 2(${l * w} + ${w * h} + ${h * l}) \\times ${sh(a * a)} = ${sh(area)}\\,${au(un)}`],
    value: area,
  });
};
const paintedFive: ModeFn = (_n, _u, s) => {
  const x = nums(s); if (x.length < 3) return null;
  const [l, b, h] = x as [number, number, number]; const un = unitOfStem(s);
  return sp({
    given: [g("l", l, un), g("b", b, un), g("h", h, un)],
    asked: T("area of the five visible faces", "पाँच दिखने वाले फलकों का क्षेत्रफल", "ਪੰਜ ਦਿਖਣ ਵਾਲੇ ਫਲਕਾਂ ਦਾ ਖੇਤਰਫਲ"),
    why: T("The bottom face is on the floor. Add the top face lb and the four side faces 2h(l + b).", "नीचे का फलक फर्श पर है। ऊपर का फलक lb और चारों बगल के फलक 2h(l + b) जोड़िए।", "ਹੇਠਲਾ ਫਲਕ ਫ਼ਰਸ਼ ਉੱਤੇ ਹੈ। ਉੱਪਰਲਾ ਫਲਕ lb ਅਤੇ ਚਾਰੇ ਪਾਸਿਆਂ ਦੇ ਫਲਕ 2h(l + b) ਜੋੜੋ।"),
    lines: [`S = lb + 2h(l + b) = ${sh(l * b)} + 2 \\times ${sh(h)} \\times ${sh(l + b)} = ${sh(l * b + 2 * h * (l + b))}\\,${au(un)}`],
    value: l * b + 2 * h * (l + b),
  });
};
const ratioMode: ModeFn = (_n, _u, s) => {
  const x = nums(s); if (x.length < 6) return null;
  const lf = /long with radii/.test(s);
  const g1 = lf ? { L: x[0]!, R: x[1]!, r: x[2]! } : { R: x[0]!, r: x[1]!, L: x[2]! };
  const g2 = lf ? { L: x[3]!, R: x[4]!, r: x[5]! } : { R: x[3]!, r: x[4]!, L: x[5]! };
  const v1 = (g1.R ** 2 - g1.r ** 2) * g1.L, v2 = (g2.R ** 2 - g2.r ** 2) * g2.L;
  const gc = (a: number, b: number): number => (b ? gc(b, a % b) : a);
  const d = gc(v1, v2);
  const un = unitOfStem(s);
  void un;
  return sp({
    given: [`R_1, r_1, L_1 = ${g1.R},\\ ${g1.r},\\ ${g1.L}`, `R_2, r_2, L_2 = ${g2.R},\\ ${g2.r},\\ ${g2.L}`],
    asked: T("ratio of the material volumes", "पदार्थ के आयतनों का अनुपात", "ਪਦਾਰਥ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ"),
    why: T("Both pipes use π(R² − r²) × L, so π cancels in the ratio. Find (R² − r²) × L for each and simplify.", "दोनों पाइपों का आयतन π(R² − r²) × L है, इसलिए अनुपात में π कट जाता है। हर पाइप का (R² − r²) × L निकालकर सरल कीजिए।", "ਦੋਵੇਂ ਪਾਈਪਾਂ ਦਾ ਆਇਤਨ π(R² − r²) × L ਹੈ, ਇਸ ਲਈ ਅਨੁਪਾਤ ਵਿੱਚ π ਕੱਟ ਜਾਂਦਾ ਹੈ। ਹਰ ਪਾਈਪ ਦਾ (R² − r²) × L ਕੱਢ ਕੇ ਸਰਲ ਕਰੋ।"),
    lines: [`V_1 \\propto (${g1.R ** 2} - ${g1.r ** 2}) \\times ${g1.L} = ${v1}`, `V_2 \\propto (${g2.R ** 2} - ${g2.r ** 2}) \\times ${g2.L} = ${v2}`, `V_1 : V_2 = ${v1} : ${v2} = ${v1 / d} : ${v2 / d}`],
    value: v1 / d, alt: v1 / v2,
  });
};
export function pctParse(s: string): { R: number; L: number; r1: number; r2: number } | null {
  const pair = new RegExp(`radii\\s*${NUM}\\s*(?:cm|m)?\\s*and\\s*${NUM}`).exec(s);
  const R = pair ? Number(pair[1]) : first(s, new RegExp(`(?:outer|outside|external)(?: boundary)? radius(?: of| is)?\\s*${NUM}`));
  const L = first(s, new RegExp(`length(?: of| is)?\\s*${NUM}`)) ?? first(s, new RegExp(`${NUM}\\s*(?:cm|m) long`));
  let r1: number | null = null, r2: number | null = null;
  const fm = new RegExp(`from(?: radius)?\\s*${NUM}\\s*(?:cm|m)?\\s*to\\s*${NUM}`).exec(s);
  if (fm) { r1 = Number(fm[1]); r2 = Number(fm[2]); }
  else if (pair) { r1 = Number(pair[2]); r2 = first(s, new RegExp(`inner radius(?: of| is)?\\s*${NUM}`)); }
  else { r1 = first(s, new RegExp(`inner radius(?: of| is)?\\s*${NUM}`)); r2 = first(s, new RegExp(`becomes\\s*${NUM}`)); }
  if (R === null || L === null || r1 === null || r2 === null) return null;
  return { R, L, r1, r2 };
}
const pctDec: ModeFn = (_n, _u, s) => {
  const d = pctParse(s); if (!d) return null;
  const { R, L, r1, r2 } = d;
  const un = unitOfStem(s);
  const v1 = R * R - r1 * r1, v2 = R * R - r2 * r2;
  const dec = ((v1 - v2) / v1) * 100;
  return sp({
    given: [g("R", R, un), g("L", L, un), g("r_{1}", r1, un), g("r_{2}", r2, un)],
    asked: T("percentage decrease in material", "पदार्थ में प्रतिशत कमी", "ਪਦਾਰਥ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਕਮੀ"),
    why: T("R and L stay the same, so the volume is proportional to R² − r². Compare before and after; π and L cancel.", "R और L वही रहते हैं, इसलिए आयतन R² − r² के समानुपाती है। पहले और बाद की तुलना कीजिए; π और L कट जाते हैं।", "R ਅਤੇ L ਉਹੀ ਰਹਿੰਦੇ ਹਨ, ਇਸ ਲਈ ਆਇਤਨ R² − r² ਦੇ ਅਨੁਪਾਤੀ ਹੈ। ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦੀ ਤੁਲਨਾ ਕਰੋ; π ਅਤੇ L ਕੱਟ ਜਾਂਦੇ ਹਨ।"),
    lines: [`\\text{§before§}: R^{2} - r_{1}^{2} = ${sh(R * R)} - ${sh(r1 * r1)} = ${sh(v1)}`.replace("\\text{§before§}", "V_{1}"), `V_{2}: R^{2} - r_{2}^{2} = ${sh(R * R)} - ${sh(r2 * r2)} = ${sh(v2)}`, `\\frac{V_{1} - V_{2}}{V_{1}} \\times 100 = \\frac{${sh(v1 - v2)}}{${sh(v1)}} \\times 100 = ${sh(dec)}\\%`],
    value: dec,
  });
};

// ---------- hollow cones ----------
export const coneDims = (s: string) => lens(s.replace(/₹[^.]*?\/m²/g, "")).map((x) => x.v);
export const scaleOf = (s: string) => { const m = /(\d+)\/(\d+)/.exec(s.replace(/π\s*=\s*(?:22\/7|3\.14)/, "").replace(/₹\s*\d+\/m²/g, "")); return m ? Number(m[1]) / Number(m[2]) : null; };
const coneWhy = T("The material is the outer cone minus the inner (empty) cone: V = ⅓π(R²H − r²h).", "पदार्थ = बाहरी शंकु − भीतरी (खाली) शंकु: V = ⅓π(R²H − r²h)।", "ਪਦਾਰਥ = ਬਾਹਰੀ ਸ਼ੰਕੂ − ਅੰਦਰਲਾ (ਖਾਲੀ) ਸ਼ੰਕੂ: V = ⅓π(R²H − r²h)।");
const coneExplicit: ModeFn = (_n, _u, s) => {
  const x = coneDims(s); if (x.length < 4) return null;
  const [R, H, r, h] = x as [number, number, number, number]; const p = piOf(s); const un = unitOfStem(s);
  const k = (R * R * H - r * r * h) / 3;
  return sp({
    given: [g("R", R, un), g("H", H, un), g("r", r, un), g("h", h, un), ...(p === null ? [] : [`\\pi = ${pt(p)}`])],
    asked: T("volume of material", "पदार्थ का आयतन", "ਪਦਾਰਥ ਦਾ ਆਇਤਨ"), why: coneWhy,
    lines: [`V = \\frac{1}{3}\\pi (R^{2}H - r^{2}h) = \\frac{1}{3} \\times ${pt(p)} \\times (${sh(R * R * H)} - ${sh(r * r * h)}) = ${withPi(k, p)}\\,${vu(un)}`],
    value: val(k, p),
  });
};
const coneSimilar: ModeFn = (_n, _u, s) => {
  const x = coneDims(s); const c = scaleOf(s); if (x.length < 2 || c === null) return null;
  const [R, H] = x as [number, number]; const p = piOf(s); const un = unitOfStem(s);
  const r = R * c, h = H * c;
  const k = (R * R * H - r * r * h) / 3;
  return sp({
    given: [g("R", R, un), g("H", H, un), `\\text{§scale§} = ${sh(c)}`, ...(p === null ? [] : [`\\pi = ${pt(p)}`])],
    asked: T("volume of material", "पदार्थ का आयतन", "ਪਦਾਰਥ ਦਾ ਆਇਤਨ"),
    why: T(`The inner cone is similar, so its radius and height are the outer ones × the scale. ${coneWhy.en}`, `भीतरी शंकु समरूप है, इसलिए उसकी त्रिज्या और ऊँचाई बाहरी × पैमाना है। ${coneWhy.hi}`, `ਅੰਦਰਲਾ ਸ਼ੰਕੂ ਸਮਰੂਪ ਹੈ, ਇਸ ਲਈ ਉਸਦਾ ਅਰਧ-ਵਿਆਸ ਅਤੇ ਉਚਾਈ ਬਾਹਰੀ × ਪੈਮਾਨਾ ਹੈ। ${coneWhy.pa}`),
    lines: [`r = ${sh(c)} \\times ${sh(R)} = ${sh(r)},\\ h = ${sh(c)} \\times ${sh(H)} = ${sh(h)}`, `V = \\frac{1}{3}\\pi (R^{2}H - r^{2}h) = \\frac{1}{3} \\times ${pt(p)} \\times (${sh(R * R * H)} - ${sh(r * r * h)}) = ${withPi(k, p)}\\,${vu(un)}`],
    value: val(k, p),
  });
};
const coneBoth: ModeFn = (_n, _u, s) => {
  const x = coneDims(s); if (x.length < 4) return null;
  const [R, l, r, l2] = x as [number, number, number, number]; const p = piOf(s); const un = unitOfStem(s);
  const k = R * l + r * l2;
  return sp({
    given: [g("R", R, un), g("l", l, un), g("r", r, un), g("l'", l2, un), ...(p === null ? [] : [`\\pi = ${pt(p)}`])],
    asked: T("sum of the two curved areas", "दोनों वक्र क्षेत्रफलों का योग", "ਦੋਵੇਂ ਵਕਰ ਖੇਤਰਫਲਾਂ ਦਾ ਜੋੜ"),
    why: T("Curved area of a cone = π × radius × slant height. Add the outer and inner ones.", "शंकु का वक्र क्षेत्रफल = π × त्रिज्या × तिर्यक ऊँचाई। बाहरी और भीतरी जोड़िए।", "ਸ਼ੰਕੂ ਦਾ ਵਕਰ ਖੇਤਰਫਲ = π × ਅਰਧ-ਵਿਆਸ × ਤਿਰਛੀ ਉਚਾਈ। ਬਾਹਰੀ ਅਤੇ ਅੰਦਰਲਾ ਜੋੜੋ।"),
    lines: [`S = \\pi (Rl + rl') = ${pt(p)} \\times (${sh(R * l)} + ${sh(r * l2)}) = ${withPi(k, p)}\\,${au(un)}`],
    value: val(k, p),
  });
};
const coneLining: ModeFn = (_n, _u, s) => {
  const x = coneDims(s); const c = scaleOf(s); const rate = rupee(s); if (x.length < 2 || c === null || !rate) return null;
  const [R, l] = x as [number, number]; const p = piOf(s); const un = unitOfStem(s);
  const r = R * c, l2 = l * c; const area = r * l2 * (p ?? Math.PI);
  return sp({
    given: [g("R", R, un), g("l", l, un), `\\text{§scale§} = ${sh(c)}`, `\\text{§rate§} = \\text{₹}${sh(rate)}/\\text{${un}}^{2}`, ...(p === null ? [] : [`\\pi = ${pt(p)}`])],
    asked: T("cost of lining the inside", "भीतरी अस्तर की लागत", "ਅੰਦਰਲੀ ਪਰਤ ਦੀ ਲਾਗਤ"),
    why: T("The inner wall is similar: r and l are the outer ones × the scale. Cost = π r l × rate.", "भीतरी दीवार समरूप है: r और l बाहरी × पैमाना हैं। लागत = π r l × दर।", "ਅੰਦਰਲੀ ਕੰਧ ਸਮਰੂਪ ਹੈ: r ਅਤੇ l ਬਾਹਰੀ × ਪੈਮਾਨਾ ਹਨ। ਲਾਗਤ = π r l × ਦਰ।"),
    lines: [`r = ${sh(c)} \\times ${sh(R)} = ${sh(r)},\\ l' = ${sh(c)} \\times ${sh(l)} = ${sh(l2)}`, `S = \\pi r l' = ${pt(p)} \\times ${sh(r)} \\times ${sh(l2)} = ${sh(area)}\\,${au(un)}`, `\\text{§cost§} = ${sh(area)} \\times ${sh(rate)} = \\text{₹}${sh(area * rate)}`],
    value: area * rate,
  });
};

export const CP011B_MODES: Record<string, ModeFn> = {
  findPipeInnerRadiusFromMaterialVolume: invMode("r", T("inner radius", "भीतरी त्रिज्या", "ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ"), T("Material volume = π(R² − r²) × L. Find R² − r² = V ÷ (πL), then r.", "पदार्थ का आयतन = π(R² − r²) × L। R² − r² = V ÷ (πL) निकालकर r ज्ञात कीजिए।", "ਪਦਾਰਥ ਦਾ ਆਇਤਨ = π(R² − r²) × L। R² − r² = V ÷ (πL) ਕੱਢ ਕੇ r ਲੱਭੋ।")),
  findPipeThicknessFromMaterialVolume: invMode("t", T("wall thickness", "दीवार की मोटाई", "ਕੰਧ ਦੀ ਮੋਟਾਈ"), T("Find the inner radius from V = π(R² − r²)L, then thickness = R − r.", "V = π(R² − r²)L से भीतरी त्रिज्या निकालिए, फिर मोटाई = R − r।", "V = π(R² − r²)L ਤੋਂ ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ਕੱਢੋ, ਫਿਰ ਮੋਟਾਈ = R − r।")),
  findPipeLengthFromMaterialVolume: invMode("L", T("length of the pipe", "पाइप की लंबाई", "ਪਾਈਪ ਦੀ ਲੰਬਾਈ"), T("Material volume = π(R² − r²) × L, so L = V ÷ [π(R² − r²)].", "पदार्थ का आयतन = π(R² − r²) × L, इसलिए L = V ÷ [π(R² − r²)]।", "ਪਦਾਰਥ ਦਾ ਆਇਤਨ = π(R² − r²) × L, ਇਸ ਲਈ L = V ÷ [π(R² − r²)]।")),
  findOpenCylinderOneEndArea: cyl("one", false),
  findOpenCylinderBothEndsArea: cyl("both", false),
  findHollowCubeMaterialVolume: cube,
  findHollowCuboidMaterialVolume: cuboid,
  findSphericalShellMaterialVolume: shell(4 / 3, false),
  findHemisphericalShellMaterialVolume: shell(2 / 3, true),
  findJoinedCubesExposedArea: joined,
  findCuboidPaintedAreaExcludingFloorBase: paintedFive,
  findOpenCylinderSheetCost: cyl("one", true),
  findInnerCylinderLiningCost: cyl("one", true),
  findHollowPipeMaterialVolumeRatio: ratioMode,
  findHollowPipeMaterialVolumePercentageDecrease: pctDec,
  findHollowConeMaterialVolumeFromExplicitInnerCone: coneExplicit,
  findHollowConeMaterialVolumeFromDeclaredSimilarWall: coneSimilar,
  findBothCurvedSurfacesOfHollowCone: coneBoth,
  findInnerConicalLiningCostFromDeclaredShell: coneLining,
};
void tex; void sub;
