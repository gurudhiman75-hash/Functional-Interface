import { T, g, type L3, type ModeFn, type Spec } from "./native-steps-core";
import { sh } from "./modes-cp009";
import { parseRecast, type Recast, type Solid } from "./recast-parse";

// MEN-CP-012 (melting and recasting): one volume-balance solver for every variant.
export const NOUN: Record<string, { one: L3; many: L3 }> = {
  cube: { one: T("cube", "घन", "ਘਣ"), many: T("cubes", "घन", "ਘਣ") },
  cuboid: { one: T("cuboid", "घनाभ", "ਘਣਾਭ"), many: T("cuboids", "घनाभ", "ਘਣਾਭ") },
  sphere: { one: T("sphere", "गोला", "ਗੋਲਾ"), many: T("spheres", "गोले", "ਗੋਲੇ") },
  cyl: { one: T("cylinder", "बेलन", "ਬੇਲਣ"), many: T("cylinders", "बेलन", "ਬੇਲਣ") },
  cone: { one: T("cone", "शंकु", "ਸ਼ੰਕੂ"), many: T("cones", "शंकु", "ਸ਼ੰਕੂ") },
  hcyl: { one: T("hollow cylinder", "खोखला बेलन", "ਖੋਖਲਾ ਬੇਲਣ"), many: T("hollow cylinders", "खोखले बेलन", "ਖੋਖਲੇ ਬੇਲਣ") },
  shell: { one: T("spherical shell", "गोलीय खोल", "ਗੋਲਾਕਾਰ ਖੋਲ"), many: T("spherical shells", "गोलीय खोल", "ਗੋਲਾਕਾਰ ਖੋਲ") },
  coin: { one: T("coin", "सिक्का", "ਸਿੱਕਾ"), many: T("coins", "सिक्के", "ਸਿੱਕੇ") },
};
const DIM: Record<string, { w: L3; fem: boolean; paM: boolean }> = {
  h: { w: T("height", "ऊँचाई", "ਉਚਾਈ"), fem: true, paM: false },
  l: { w: T("length", "लंबाई", "ਲੰਬਾਈ"), fem: true, paM: false },
  r: { w: T("radius", "त्रिज्या", "ਅਰਧ-ਵਿਆਸ"), fem: true, paM: true },
  a: { w: T("side", "भुजा", "ਭੁਜਾ"), fem: true, paM: false },
  t: { w: T("thickness", "मोटाई", "ਮੋਟਾਈ"), fem: true, paM: false },
};

interface V { k: number; pi: boolean; expr: string; m: number }
// volume coefficient of one piece with the unknown dimension set to 1 (symbol shown in expr)
function volOf(s: Solid, unk: string | null, wDef: number | null, p: number | null): V | null {
  const d = s.d;
  const x = (key: string): { v: number; t: string } | null => {
    if (key === unk) return { v: 1, t: key };
    const v = d[key];
    return v === undefined || v === null ? null : { v, t: sh(v) };
  };
  const need = (...ks: string[]) => { const o = ks.map(x); return o.every((z) => z) ? (o as { v: number; t: string }[]) : null; };
  const pw = (key: string, e: number) => (key === unk ? `${key}^{${e}}` : `${sh(d[key]!)}^{${e}}`);
  switch (s.shape) {
    case "cube": { const a = need("a"); if (!a) return null; return { k: a[0]!.v ** 3, pi: false, expr: a[0]!.t === "a" ? "a^{3}" : `${a[0]!.t}^{3}`, m: unk === "a" ? 3 : 0 }; }
    case "cuboid": {
      const l = x("l"), t = x("t"); if (!l || !t) return null;
      const w = x("w") ?? (wDef !== null ? { v: wDef, t: sh(wDef) } : { v: 1, t: "" });
      return { k: l.v * w.v * t.v, pi: false, expr: [l.t, w.t, t.t].filter(Boolean).join(" \\times "), m: unk ? 1 : 0 };
    }
    case "sphere": { const r = need("r"); if (!r) return null; return { k: (4 / 3) * r[0]!.v ** 3, pi: true, expr: `\\frac{4}{3}\\pi \\times ${pw("r", 3)}`, m: unk === "r" ? 3 : 0 }; }
    case "cyl": case "cone": {
      const r = x("r"), h = x("h"); if (!r || !h) return null;
      const c = s.shape === "cone" ? 1 / 3 : 1;
      return { k: c * r.v * r.v * h.v, pi: true, expr: `${s.shape === "cone" ? "\\frac{1}{3}" : ""}\\pi \\times ${pw("r", 2)} \\times ${h.t}`, m: unk === "r" ? 2 : unk === "h" ? 1 : 0 };
    }
    case "hcyl": { const R = need("R", "r", "h"); if (!R) return null; return { k: (R[0]!.v ** 2 - R[1]!.v ** 2) * R[2]!.v, pi: true, expr: `\\pi \\times (${sh(R[0]!.v ** 2)} - ${sh(R[1]!.v ** 2)}) \\times ${R[2]!.t}`, m: unk === "h" ? 1 : 0 }; }
    case "shell": { const R = need("R", "r"); if (!R) return null; return { k: (4 / 3) * (R[0]!.v ** 3 - R[1]!.v ** 3), pi: true, expr: `\\frac{4}{3}\\pi \\times (${sh(R[0]!.v ** 3)} - ${sh(R[1]!.v ** 3)})`, m: 0 }; }
    case "coin": {
      const t = need("t"); if (!t) return null;
      let r = d.r ?? null;
      if (r === null && d.c !== undefined && d.c !== null && p !== null) r = d.c / (2 * p);
      if (r === null) return null;
      return { k: r * r * t[0]!.v, pi: true, expr: `\\pi \\times ${sh(r)}^{2} \\times ${t[0]!.t}`, m: 0 };
    }
  }
}
const totalTex = (k: number, pi: boolean) => `${sh(k)}${pi ? "\\pi" : ""}`;

const WHY = T(
  "Melting and recasting only changes the shape, not the amount of metal. So the volume before melting equals the volume after.",
  "पिघलाकर नया आकार देने से धातु की मात्रा नहीं बदलती, सिर्फ़ आकार बदलता है। इसलिए पिघलाने से पहले का आयतन बाद के आयतन के बराबर होता है।",
  "ਪਿਘਲਾ ਕੇ ਨਵਾਂ ਆਕਾਰ ਦੇਣ ਨਾਲ ਧਾਤ ਦੀ ਮਾਤਰਾ ਨਹੀਂ ਬਦਲਦੀ, ਸਿਰਫ਼ ਆਕਾਰ ਬਦਲਦਾ ਹੈ। ਇਸ ਲਈ ਪਿਘਲਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਆਇਤਨ ਬਾਅਦ ਦੇ ਆਇਤਨ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ।",
);
const LOSS = (pc: number) => T(` Only ${sh((1 - pc) * 100)}% of the metal is left after the loss.`, ` नुकसान के बाद धातु का केवल ${sh((1 - pc) * 100)}% बचता है।`, ` ਨੁਕਸਾਨ ਤੋਂ ਬਾਅਦ ਧਾਤ ਦਾ ਸਿਰਫ਼ ${sh((1 - pc) * 100)}% ਬਚਦਾ ਹੈ।`);
const CONV = T(" Change every length to cm first.", " पहले हर लंबाई को cm में बदल लीजिए।", " ਪਹਿਲਾਂ ਹਰ ਲੰਬਾਈ ਨੂੰ cm ਵਿੱਚ ਬਦਲ ਲਓ।");
const add = (a: L3, b: L3): L3 => T(a.en + b.en, a.hi + b.hi, a.pa + b.pa);

const symOf = (side: 1 | 2, idx: number, many: boolean, key: string) => `${key === "c" ? "C" : key}_{${side}${many ? `,${idx + 1}` : ""}}`;

function givens(r: Recast, pp: number | null): { given: string[]; conv: string[] } {
  const given: string[] = [], conv: string[] = [];
  ([["src", 1], ["tgt", 2]] as const).forEach(([side, n]) => {
    const list = side === "src" ? r.src : r.tgt;
    list.forEach((s, i) => {
      if (s.n !== null && s.n > 1) given.push(`n_{${n}${list.length > 1 ? `,${i + 1}` : ""}} = ${s.n}`);
      for (const [k, q] of Object.entries(s.src)) {
        if (k === "_D") { const sd = symOf(n, i, list.length > 1, "D"); given.push(g(sd, q.v, q.u)); conv.push(`${symOf(n, i, list.length > 1, "r")} = \\frac{${sd}}{2} = ${sh(q.v / 2)}\\,\\text{${q.u}}`); continue; }
        if (k === "r" && s.src._D) continue;
        if (k === "c") { const sc = symOf(n, i, list.length > 1, "C"); given.push(g(sc, q.v, q.u)); const pv = pp ?? 22 / 7; conv.push(`${symOf(n, i, list.length > 1, "r")} = \\frac{${sc}}{2\\pi} = \\frac{${sh(q.v)}}{2 \\times ${pp === 3.14 ? "3.14" : "\\frac{22}{7}"}} = ${sh(q.v / (2 * pv))}\\,\\text{cm}`); continue; }
        const sym = symOf(n, i, list.length > 1, k);
        const cmv = q.u === "mm" ? q.v / 10 : q.u === "m" ? q.v * 100 : q.v;
        given.push(g(sym, q.v, q.u));
        if (q.u !== "cm") conv.push(`${sym} = ${sh(q.v)}\\,\\text{${q.u}} = ${sh(cmv)}\\,\\text{cm}`);
      }
    });
  });
  if (r.loss > 0) given.push(`\\text{§loss§} = ${sh(r.loss * 100)}\\%`);
  return { given, conv };
}

interface Side { k: number; pi: boolean; line: string }
function sideTotal(list: Solid[], unk: { idx: number; key: string } | null, wDef: number | null, p: number | null, label: string): Side | null {
  let k = 0, pi = false; const parts: string[] = [];
  for (let i = 0; i < list.length; i++) {
    const s = list[i]!;
    const u = unk && unk.idx === i ? unk.key : null;
    const v = volOf(s, u, wDef, p);
    if (!v) return null;
    const n = s.n ?? 1;
    k += n * v.k; pi = pi || v.pi;
    parts.push(`${n > 1 ? `${n} \\times ` : ""}${list.length > 1 || n > 1 ? "(" : ""}${v.expr}${list.length > 1 || n > 1 ? ")" : ""}`);
  }
  return { k, pi, line: `${label} = ${parts.join(" + ")}` };
}

const unitTo = (to: string | undefined) => (to === "m" ? 100 : 1);

export function recastSpec(stem: string, ansLen: string | undefined, pOverride?: number | null): Spec | null {
  const r = parseRecast(stem);
  if (!r) return null;
  const p = r.pi ?? pOverride ?? null;
  const gv = givens(r, p);
  const wDef = [...r.src, ...r.tgt].map((s) => s.d.w).find((w) => w !== undefined && w !== null) ?? null;
  const lines: string[] = [...gv.conv];
  const loss = r.loss;
  const whyBase = add(add(WHY, loss > 0 ? LOSS(loss) : T("", "", "")), gv.conv.length ? CONV : T("", "", ""));
  const piNote = p === null ? [] : [`\\pi = ${p === 3.14 ? "3.14" : "\\frac{22}{7}"}`];
  const given = [...gv.given, ...piNote];
  const dp = r.q.dp;
  const rnd = (v: number) => (dp === undefined ? v : Math.round(v * 10 ** dp) / 10 ** dp);

  // ----- special: surface-area change of spheres merged into one -----
  if (r.q.kind === "area") {
    const rs = r.src.filter((s) => s.shape === "sphere").map((s) => s.d.r!);
    if (rs.length < 2) return null;
    const c3 = rs.reduce((a, b) => a + b ** 3, 0), c2 = rs.reduce((a, b) => a + b ** 2, 0);
    const R = Math.cbrt(c3);
    const a2 = R * R;
    const dec = ((c2 - a2) / c2) * 100;
    return {
      given, asked: T("percentage decrease in total surface area", "कुल पृष्ठीय क्षेत्रफल में प्रतिशत कमी", "ਕੁੱਲ ਸਤ੍ਹਾ ਖੇਤਰਫਲ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਕਮੀ"),
      why: add(WHY, T(" The new sphere's radius comes from R³ = sum of the old r³. Surface area is 4πr², so compare the sum of old r² with the new R².", " नए गोले की त्रिज्या R³ = पुराने r³ के योग से मिलती है। पृष्ठीय क्षेत्रफल 4πr² है, इसलिए पुराने r² के योग की तुलना नए R² से कीजिए।", " ਨਵੇਂ ਗੋਲੇ ਦਾ ਅਰਧ-ਵਿਆਸ R³ = ਪੁਰਾਣੇ r³ ਦੇ ਜੋੜ ਤੋਂ ਮਿਲਦਾ ਹੈ। ਸਤ੍ਹਾ ਖੇਤਰਫਲ 4πr² ਹੈ, ਇਸ ਲਈ ਪੁਰਾਣੇ r² ਦੇ ਜੋੜ ਦੀ ਤੁਲਨਾ ਨਵੇਂ R² ਨਾਲ ਕਰੋ।")),
      lines: [...lines, `R^{3} = ${rs.map((x) => `${sh(x)}^{3}`).join(" + ")} = ${sh(c3)} \\Rightarrow R = ${sh(R)}`, `\\text{§before§}: \\Sigma r^{2} = ${rs.map((x) => sh(x * x)).join(" + ")} = ${sh(c2)}`, `\\text{§after§}: R^{2} = ${sh(a2)}`, `\\frac{${sh(c2)} - ${sh(a2)}}{${sh(c2)}} \\times 100 = ${dp === undefined ? sh(dec) : `${sh(dec)} \\approx ${rnd(dec).toFixed(dp)}`}\\%`],
      value: rnd(dec),
    };
  }

  const wi = (list: Solid[]) => list.findIndex((s) => Object.values(s.d).some((v) => v === undefined || v === null) || s.n === null);
  void wi;

  // ----- which quantity is unknown -----
  type U = { side: "src" | "tgt"; idx: number; key: string | "N" };
  let unk: U | null = null;
  const keyFor = (s: Solid, key: string) => (key === "h" && s.shape === "cuboid" ? "l" : key);
  if (r.q.kind === "count") {
    const list = r.q.side === "src" ? r.src : r.tgt;
    const idx = list.findIndex((s) => s.n === null);
    if (idx < 0) return null;
    unk = { side: r.q.side, idx, key: "N" };
  } else if (r.q.kind === "dim" || r.q.kind === "ratio") {
    const list = r.q.side === "src" ? r.src : r.tgt;
    let key = r.q.key!;
    let idx = -1;
    for (let i = 0; i < list.length; i++) {
      const s = list[i]!;
      let kk = keyFor(s, key);
      if (kk === "t" && s.shape === "hcyl") kk = "r";
      if (s.d[kk] === undefined || s.d[kk] === null) { idx = i; key = kk; break; }
    }
    if (idx < 0) return null;
    unk = { side: r.q.side, idx, key };
  }
  const pi2 = (a: Side, b: Side): [number, number, boolean, boolean] | null => {
    if (a.pi === b.pi) return [a.k, b.k, a.pi, true];
    if (p === null) return null;
    return [a.pi ? a.k * p : a.k, b.pi ? b.k * p : b.k, false, false];
  };

  // ----- hollow cylinder, unknown inner radius (thickness asked) -----
  if (unk && unk.key === "r" && (r.tgt[unk.idx]?.shape === "hcyl" || r.src[unk.idx]?.shape === "hcyl") && r.q.kind === "dim" && r.q.key === "t") {
    const hc = r.tgt[unk.idx]!;
    const S = sideTotal(r.src, null, wDef, p, "V_{1}");
    if (!S || !hc.d.R || !hc.d.h) return null;
    const need = S.k * (1 - loss);
    const R = hc.d.R, h = hc.d.h;
    const r2 = R * R - need / (S.pi ? 1 : 1) / h;
    const rr = Math.sqrt(r2);
    const t = R - rr;
    return {
      given, asked: T("thickness of the tube", "नली की मोटाई", "ਨਲੀ ਦੀ ਮੋਟਾਈ"),
      why: add(whyBase, T(" Find the inner radius r from π(R² − r²)h = V, then thickness = R − r.", " π(R² − r²)h = V से भीतरी त्रिज्या r निकालिए, फिर मोटाई = R − r।", " π(R² − r²)h = V ਤੋਂ ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ r ਕੱਢੋ, ਫਿਰ ਮੋਟਾਈ = R − r।")),
      lines: [...lines, `${S.line} = ${totalTex(S.k, S.pi)}`, `\\pi (R^{2} - r^{2}) h = V_{1} \\Rightarrow ${sh(R * R)} - r^{2} = \\frac{${sh(S.k)}}{${sh(h)}} = ${sh(need / h)}`, `r^{2} = ${sh(r2)} \\Rightarrow r = ${sh(rr)}`, `t = R - r = ${sh(R)} - ${sh(rr)} = ${sh(t)}\\,\\text{cm}`],
      value: rnd(t),
    };
  }

  // ----- balance of volumes -----
  const srcU = unk && unk.side === "src" ? { idx: unk.idx, key: unk.key === "N" ? "" : unk.key } : null;
  const tgtU = unk && unk.side === "tgt" ? { idx: unk.idx, key: unk.key === "N" ? "" : unk.key } : null;
  const mk = (list: Solid[], u: { idx: number; key: string } | null, label: string) => {
    // a count that is unknown behaves like a dimension with power 1
    const lst = list.map((s, i) => (u && u.idx === i && u.key === "" ? { ...s, n: 1 } : s));
    return sideTotal(lst, u && u.key ? u : null, wDef, p, label);
  };
  const A = mk(r.src, srcU, "V_{1}");
  const B = mk(r.tgt, tgtU, "V_{2}");
  if (!A || !B) return null;
  const pp = pi2(A, B);
  if (!pp) return null;
  const [ka, kb, bothPi] = pp;
  const keep = 1 - loss;
  const unM = (side: "src" | "tgt") => {
    if (!unk || unk.side !== side) return 0;
    const sl = (side === "src" ? r.src : r.tgt)[unk.idx]!;
    return unk.key === "N" ? 1 : (volOf(sl, unk.key, wDef, p)?.m ?? 1);
  };
  const symU = unk ? (unk.key === "N" ? "N" : unk.key) : "";
  const tot = (S: Side, k: number, side: "src" | "tgt") => {
    const m = unM(side);
    const body = bothPi ? totalTex(k, S.pi) : sh(k);
    const sym2 = m > 1 ? `${symU}^{${m}}` : symU;
    return m ? (body === "1" ? sym2 : `${body}${S.pi && bothPi ? " " : ""}${sym2}`) : body;
  };
  lines.push(`${A.line} = ${tot(A, ka, "src")}`);
  lines.push(`${B.line} = ${tot(B, kb, "tgt")}`);

  // unknown (when any) is on side `unk.side`
  if (!unk) {
    const ratio = (kb / (ka * keep)) * 100;
    const pct = r.q.kind === "pct" ? (r.q.lost ? 100 - (kb / ka) * 100 : (kb / ka) * 100) : ratio;
    return {
      given, asked: r.q.lost ? T("percentage of metal lost", "नष्ट हुई धातु का प्रतिशत", "ਗੁਆਚੀ ਧਾਤ ਦਾ ਪ੍ਰਤੀਸ਼ਤ") : T("percentage of the metal that is used", "उपयोग हुई धातु का प्रतिशत", "ਵਰਤੀ ਗਈ ਧਾਤ ਦਾ ਪ੍ਰਤੀਸ਼ਤ"),
      why: add(WHY, T(" Here the new volume is smaller, so compare it with the old volume as a percentage.", " यहाँ नया आयतन कम है, इसलिए उसकी तुलना पुराने आयतन से प्रतिशत में कीजिए।", " ਇੱਥੇ ਨਵਾਂ ਆਇਤਨ ਘੱਟ ਹੈ, ਇਸ ਲਈ ਇਸ ਦੀ ਤੁਲਨਾ ਪੁਰਾਣੇ ਆਇਤਨ ਨਾਲ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਕਰੋ।")),
      lines: [...lines, `\\frac{V_{2}}{V_{1}} \\times 100 = \\frac{${totalTex(B.k, B.pi)}}{${totalTex(A.k, A.pi)}} \\times 100 = ${sh((kb / ka) * 100)}\\%`, ...(r.q.lost ? [`100 - ${sh((kb / ka) * 100)} = ${sh(pct)}\\%`] : [])],
      value: pct,
    };
  }

  const known = unk.side === "src" ? B : A;
  const unS = unk.side === "src" ? A : B;
  const knownK = unk.side === "src" ? kb : ka;
  const unK = unk.side === "src" ? ka : kb;
  // metal available on the target side = source × keep; if the unknown is on the source, source × keep = target
  const target = unk.side === "tgt" ? knownK * keep : knownK / keep;
  const eq = unk.side === "tgt" ? `V_{2} = ${loss > 0 ? `${sh(keep)} \\times ` : ""}V_{1}` : `${loss > 0 ? `${sh(keep)} \\times ` : ""}V_{1} = V_{2}`;
  lines.push(eq);
  void known; void unS;
  const list = unk.side === "src" ? r.src : r.tgt;
  const s0 = list[unk.idx]!;
  const mUnk = unk.key === "N" ? 1 : (volOf(s0, unk.key, wDef, p)?.m ?? 1);
  // per-unit coefficient: total of the unknown side with the unknown set to 1
  const coef = unK;
  const sym = unk.key === "N" ? "N" : unk.key;
  const xPow = mUnk > 1 ? `${sym}^{${mUnk}}` : sym;
  const piStay = bothPi && A.pi;
  const rhsTex = `${sh(target)}`;
  lines.push(`${coef === 1 ? "" : sh(coef)}${xPow} = ${sh(target)}`);
  const raw = (target / coef);
  const val = mUnk === 1 ? raw : raw ** (1 / mUnk);
  void rhsTex;
  // show the π cancelling when both sides have it
  if (piStay) lines.splice(lines.length - 1, 1, coef === 1 ? `${xPow}\\pi = ${sh(target)}\\pi \\Rightarrow ${xPow} = ${sh(target)}` : `${sh(coef)}\\pi ${xPow} = ${sh(target)}\\pi \\Rightarrow ${sh(coef)}${xPow} = ${sh(target)}`);
  if (coef !== 1) lines.push(`${xPow} = \\frac{${sh(target)}}{${sh(coef)}} = ${sh(raw)}`);
  let res = val;
  if (mUnk > 1) lines.push(`${sym} = ${mUnk === 2 ? "\\sqrt{" : "\\sqrt[3]{"}${sh(raw)}} = ${sh(val)}${dp === undefined ? "" : ` \\approx ${rnd(val).toFixed(dp)}`}`);
  else if (dp !== undefined) lines.push(`${sym} \\approx ${rnd(val).toFixed(dp)}`);
  if (unk.key === "N") res = Math.abs(val - Math.round(val)) < 1e-6 ? Math.round(val) : Math.floor(val);
  // ratio of base diameter to height for the cone
  if (r.q.kind === "ratio") {
    const h = r.tgt[unk.idx]!.d.h!;
    const d = 2 * val;
    const gcd = (a: number, b: number): number => (b < 1e-9 ? a : gcd(b, a % b));
    const gg = gcd(Math.round(d), Math.round(h));
    lines.push(`d : h = ${sh(d)} : ${sh(h)} = ${sh(d / gg)} : ${sh(h / gg)}`);
    return { given, asked: T("ratio of base diameter to height", "आधार के व्यास और ऊँचाई का अनुपात", "ਅਧਾਰ ਦੇ ਵਿਆਸ ਅਤੇ ਉਚਾਈ ਦਾ ਅਨੁਪਾਤ"), why: add(whyBase, T(" Find r first, then the diameter is 2r.", " पहले r निकालिए, फिर व्यास 2r होता है।", " ਪਹਿਲਾਂ r ਕੱਢੋ, ਫਿਰ ਵਿਆਸ 2r ਹੁੰਦਾ ਹੈ।")), lines, value: d / gg, alt: d / h };
  }
  const noun = NOUN[s0.shape]!;
  let asked: L3;
  let value = res;
  if (unk.key === "N") {
    asked = T(`number of ${noun.many.en}`, `${noun.many.hi} की संख्या`, `${noun.many.pa} ਦੀ ਗਿਣਤੀ`);
  } else {
    const dm = DIM[unk.key === "h" && (s0.shape === "hcyl" || s0.shape === "cuboid") ? "l" : unk.key] ?? DIM.h!;
    asked = T(`${dm.w.en} of the ${noun.one.en}`, `${noun.one.hi} की ${dm.w.hi}`, `${noun.one.pa} ${dm.paM ? "ਦਾ" : "ਦੀ"} ${dm.w.pa}`);
    value = rnd(val);
    const to = unitTo(ansLen);
    if (to !== 1) { lines.push(`${sym} = ${sh(val)}\\,\\text{cm} = ${sh(val / to)}\\,\\text{m}`); value = rnd(val / to); }
  }
  return { given, asked, why: add(whyBase, unk.key === "N" ? T(" The number of pieces = total volume ÷ volume of one piece.", " टुकड़ों की संख्या = कुल आयतन ÷ एक टुकड़े का आयतन।", " ਟੁਕੜਿਆਂ ਦੀ ਗਿਣਤੀ = ਕੁੱਲ ਆਇਤਨ ÷ ਇੱਕ ਟੁਕੜੇ ਦਾ ਆਇਤਨ।") : T("", "", "")), lines, value };
}

const RECAST: ModeFn = (_n, u, stem) => recastSpec(stem, u.ansLen, null);
export const CP012_MODES: Record<string, ModeFn> = Object.fromEntries(
  Array.from({ length: 13 }, (_, i) => [`MEN-CP012-SM-${String(i + 1).padStart(3, "0")}`, RECAST]),
);
