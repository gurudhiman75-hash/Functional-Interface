import { T, f, g, type ModeFn, type Spec } from "./native-steps-core";
import { au, piOf, ptex, rt, sh, val, vu, withPi } from "./modes-cp009";

// MEN-CP-011 (hollow cylinders, pipes, shells). The questions deliberately mix m and cm, so every
// length is converted to the unit of the answer first and that step is shown.
const NUM = "(\\d+(?:\\.\\d+)?)";
const sp = (x: Spec): Spec => x;
const has = (s: string, re: RegExp) => re.test(s);
const F: Record<string, number> = { cm: 1, m: 100 };

export interface Tok { v: number; u: string; role: "LEN" | "THK" | "RAD" }
export function tokens(s: string): Tok[] {
  const out: Tok[] = [];
  const re = new RegExp(`${NUM}\\s*(cm|m)\\b(?![²³])`, "g");
  let prev = 0;
  const hits = [...s.matchAll(re)];
  hits.forEach((m, i) => {
    const pre = s.slice(prev, m.index);
    const end = m.index! + m[0].length;
    const post = s.slice(end, i + 1 < hits.length ? hits[i + 1]!.index! : end + 30);
    prev = end;
    let role: Tok["role"] = "RAD";
    if (/(?:length|height|long)(?: of| is| are)?\s*$/i.test(pre) || /^[\s-]*(?:long|in length)/i.test(post) || /(?:\blength|\bheight)\s*(?:is\s*)?$/i.test(pre)) role = "LEN";
    else if (/thick(?:ness)?(?: of| is| are)?\s*$/i.test(pre) || /^[\s-]*thick/i.test(post)) role = "THK";
    out.push({ v: Number(m[1]), u: m[2]!, role });
  });
  return out;
}
const answerUnit = (s: string): string => {
  const m = /(?:in\s+)(cm|m)\b/.exec(s);
  return m?.[1] ?? "";
};
// target unit: the unit the answer is asked in (taken from the model's units object)
const conv = (t: Tok, to: string) => t.v * (F[t.u]! / F[to]!);
const convLines = (toks: Tok[], names: string[], to: string): string[] =>
  toks.flatMap((t, i) => (t.u !== to ? [`${names[i]} = ${sh(t.v)}\\,\\text{${t.u}} = ${sh(conv(t, to))}\\,\\text{${to}}`] : []));

interface Hollow { R: number; r: number; L: number; lines: string[]; given: string[]; unit: string }
function hollow(s: string, unit: string, mode: "radii" | "diam" | "thick"): Hollow | null {
  const ts = tokens(s);
  const len = ts.find((t) => t.role === "LEN");
  if (!len) return null;
  const rest = ts.filter((t) => t !== len);
  let R: Tok, r: Tok | null = null, th: Tok | null = null;
  if (mode === "thick") {
    th = rest.find((t) => t.role === "THK") ?? null;
    if (!th && rest.length === 2 && has(s, /radius and (?:radial )?thickness/)) th = rest[1]!;
    if (!th) return null;
    R = rest.find((t) => t !== th)!;
  } else {
    if (rest.length < 2) return null;
    const sorted = [...rest].sort((a, b) => conv(b, "cm") - conv(a, "cm"));
    R = sorted[0]!; r = sorted[1]!;
  }
  const k = mode === "diam" ? 0.5 : 1;
  const Rv = conv(R, unit) * k;
  const rv = r ? conv(r, unit) * k : Rv - conv(th!, unit);
  const names = mode === "diam" ? ["D", "d"] : ["R", "r"];
  const used = mode === "thick" ? [R, th!, len] : [R, r!, len];
  const nm = mode === "thick" ? ["R", "t", "L"] : [...names, "L"];
  const lines = convLines(used, nm, unit);
  const given = used.map((t, i) => g(nm[i]!, t.v, t.u));
  return { R: Rv, r: rv, L: conv(len, unit), lines, given, unit };
}
const WHY_CONV = T("The lengths are in different units, so first change them all to the unit of the answer.", "लंबाइयाँ अलग-अलग इकाइयों में हैं, इसलिए पहले सबको उत्तर वाली इकाई में बदलिए।", "ਲੰਬਾਈਆਂ ਵੱਖ-ਵੱਖ ਇਕਾਈਆਂ ਵਿੱਚ ਹਨ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਸਭ ਨੂੰ ਉੱਤਰ ਵਾਲੀ ਇਕਾਈ ਵਿੱਚ ਬਦਲੋ।");
const whyFor = (main: ReturnType<typeof T>, h: Hollow, s: string) => {
  const mixed = h.lines.length > 0;
  void s;
  return mixed ? T(`${main.en} ${WHY_CONV.en}`, `${main.hi} ${WHY_CONV.hi}`, `${main.pa} ${WHY_CONV.pa}`) : main;
};
const askV = T("volume of material", "पदार्थ का आयतन", "ਪਦਾਰਥ ਦਾ ਆਇਤਨ");
const askA = (en: string, hi: string, pa: string) => T(en, hi, pa);

const unitOf = (s: string, ans: { len: string }) => ans.len;

// builds a mode over the (R, r, L) triple
function triple(mode: "radii" | "diam" | "thick", ask: ReturnType<typeof T>, why: ReturnType<typeof T>, pow: 2 | 3, kfun: (h: Hollow) => { k: number; lines: string[] }): ModeFn {
  return (_n, u, s) => {
    const un = u.ansLen ?? u.len;
    const h = hollow(s, un, mode);
    if (!h) return null;
    const p = piOf(s);
    const { k, lines } = kfun(h);
    const unit = pow === 3 ? vu(un) : au(un);
    return sp({
      given: [...h.given, ...(p === null ? [] : [`\\pi = ${ptex(p)}`])],
      asked: ask, why: whyFor(why, h, s),
      lines: [...h.lines, ...lines.map((x) => x.replace("§P§", ptex(p)).replace("§RES§", `${withPi(k, p)}\\,${unit}`))],
      value: val(k, p),
    });
  };
}
const WV = T("Material volume = π(R² − r²) × length: the area of the ring (annulus) times the length.", "पदार्थ का आयतन = π(R² − r²) × लंबाई: वलय (छल्ले) का क्षेत्रफल × लंबाई।", "ਪਦਾਰਥ ਦਾ ਆਇਤਨ = π(R² − r²) × ਲੰਬਾਈ: ਛੱਲੇ ਦਾ ਖੇਤਰਫਲ × ਲੰਬਾਈ।");
const vol = (h: Hollow) => ({ k: (h.R * h.R - h.r * h.r) * h.L, lines: [`V = \\pi (R^{2} - r^{2}) L = §P§ \\times (${sh(h.R * h.R)} - ${sh(h.r * h.r)}) \\times ${sh(h.L)} = §RES§`] });

export const CP011_MODES: Record<string, ModeFn> = {
  findHollowCylinderMaterialVolumeFromRadii: triple("radii", askV, WV, 3, vol),
  findHollowCylinderMaterialVolumeFromDiameters: triple("diam", askV, T("Halve each diameter to get the radii, then volume = π(R² − r²) × length.", "हर व्यास को आधा करके त्रिज्याएँ निकालिए, फिर आयतन = π(R² − r²) × लंबाई।", "ਹਰ ਵਿਆਸ ਨੂੰ ਅੱਧਾ ਕਰਕੇ ਅਰਧ-ਵਿਆਸ ਕੱਢੋ, ਫਿਰ ਆਇਤਨ = π(R² − r²) × ਲੰਬਾਈ।"), 3, (h) => ({ k: (h.R * h.R - h.r * h.r) * h.L, lines: [`R = \\frac{D}{2} = ${sh(h.R)},\\ r = \\frac{d}{2} = ${sh(h.r)}`, `V = \\pi (R^{2} - r^{2}) L = §P§ \\times (${sh(h.R * h.R)} - ${sh(h.r * h.r)}) \\times ${sh(h.L)} = §RES§`] })),
  findPipeMaterialVolumeFromOuterRadiusAndThickness: triple("thick", askV, T("Inner radius = outer radius − thickness. Then volume = π(R² − r²) × length.", "भीतरी त्रिज्या = बाहरी त्रिज्या − मोटाई। फिर आयतन = π(R² − r²) × लंबाई।", "ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ = ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ − ਮੋਟਾਈ। ਫਿਰ ਆਇਤਨ = π(R² − r²) × ਲੰਬਾਈ।"), 3, (h) => ({ k: (h.R * h.R - h.r * h.r) * h.L, lines: [`r = R - t = ${sh(h.R)} - ${sh(h.R - h.r)} = ${sh(h.r)}`, `V = \\pi (R^{2} - r^{2}) L = §P§ \\times (${sh(h.R * h.R)} - ${sh(h.r * h.r)}) \\times ${sh(h.L)} = §RES§`] })),
  findOuterCurvedSurfaceArea: triple("radii", T("area of the outer curved wall", "बाहरी वक्र दीवार का क्षेत्रफल", "ਬਾਹਰੀ ਵਕਰ ਕੰਧ ਦਾ ਖੇਤਰਫਲ"), T("The outer wall is a curved surface of radius R: area = 2πRL.", "बाहरी दीवार त्रिज्या R की वक्र सतह है: क्षेत्रफल = 2πRL।", "ਬਾਹਰੀ ਕੰਧ ਅਰਧ-ਵਿਆਸ R ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਹੈ: ਖੇਤਰਫਲ = 2πRL।"), 2, (h) => ({ k: 2 * h.R * h.L, lines: [`S = 2\\pi R L = 2 \\times §P§ \\times ${sh(h.R)} \\times ${sh(h.L)} = §RES§`] })),
  findInnerCurvedSurfaceArea: triple("radii", T("area of the inner curved wall", "भीतरी वक्र दीवार का क्षेत्रफल", "ਅੰਦਰਲੀ ਵਕਰ ਕੰਧ ਦਾ ਖੇਤਰਫਲ"), T("The inner wall is a curved surface of radius r: area = 2πrL.", "भीतरी दीवार त्रिज्या r की वक्र सतह है: क्षेत्रफल = 2πrL।", "ਅੰਦਰਲੀ ਕੰਧ ਅਰਧ-ਵਿਆਸ r ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਹੈ: ਖੇਤਰਫਲ = 2πrL।"), 2, (h) => ({ k: 2 * h.r * h.L, lines: [`S = 2\\pi r L = 2 \\times §P§ \\times ${sh(h.r)} \\times ${sh(h.L)} = §RES§`] })),
  findBothCurvedSurfacesArea: triple("radii", T("area of both curved walls", "दोनों वक्र दीवारों का क्षेत्रफल", "ਦੋਵੇਂ ਵਕਰ ਕੰਧਾਂ ਦਾ ਖੇਤਰਫਲ"), T("Outer wall 2πRL plus inner wall 2πrL = 2π(R + r)L.", "बाहरी दीवार 2πRL और भीतरी दीवार 2πrL, यानी कुल 2π(R + r)L।", "ਬਾਹਰੀ ਕੰਧ 2πRL ਅਤੇ ਅੰਦਰਲੀ ਕੰਧ 2πrL, ਯਾਨੀ ਕੁੱਲ 2π(R + r)L।"), 2, (h) => ({ k: 2 * (h.R + h.r) * h.L, lines: [`S = 2\\pi (R + r) L = 2 \\times §P§ \\times ${sh(h.R + h.r)} \\times ${sh(h.L)} = §RES§`] })),
  findOneAnnularEndArea: triple("radii", T("area of one ring-shaped end", "एक छल्लाकार सिरे का क्षेत्रफल", "ਇੱਕ ਛੱਲੇ ਵਾਲੇ ਸਿਰੇ ਦਾ ਖੇਤਰਫਲ"), T("One end is a ring: area = π(R² − r²). The length is not needed.", "एक सिरा छल्ला है: क्षेत्रफल = π(R² − r²)। लंबाई की ज़रूरत नहीं।", "ਇੱਕ ਸਿਰਾ ਛੱਲਾ ਹੈ: ਖੇਤਰਫਲ = π(R² − r²)। ਲੰਬਾਈ ਦੀ ਲੋੜ ਨਹੀਂ।"), 2, (h) => ({ k: h.R * h.R - h.r * h.r, lines: [`A = \\pi (R^{2} - r^{2}) = §P§ \\times (${sh(h.R * h.R)} - ${sh(h.r * h.r)}) = §RES§`] })),
  findBothAnnularEndsArea: triple("radii", T("area of the two ring-shaped ends", "दोनों छल्लाकार सिरों का क्षेत्रफल", "ਦੋਵੇਂ ਛੱਲੇ ਵਾਲੇ ਸਿਰਿਆਂ ਦਾ ਖੇਤਰਫਲ"), T("Each end is a ring π(R² − r²); there are two of them.", "हर सिरा छल्ला π(R² − r²) है; ऐसे दो सिरे हैं।", "ਹਰ ਸਿਰਾ ਛੱਲਾ π(R² − r²) ਹੈ; ਅਜਿਹੇ ਦੋ ਸਿਰੇ ਹਨ।"), 2, (h) => ({ k: 2 * (h.R * h.R - h.r * h.r), lines: [`A = 2\\pi (R^{2} - r^{2}) = 2 \\times §P§ \\times (${sh(h.R * h.R)} - ${sh(h.r * h.r)}) = §RES§`] })),
  findCompleteTubeSurfaceArea: triple("radii", T("complete exposed surface area", "पूरा खुला पृष्ठीय क्षेत्रफल", "ਪੂਰਾ ਖੁੱਲ੍ਹਾ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ"), T("Add the two curved walls 2π(R + r)L and the two ring ends 2π(R² − r²).", "दोनों वक्र दीवारें 2π(R + r)L और दोनों छल्लाकार सिरे 2π(R² − r²) जोड़िए।", "ਦੋਵੇਂ ਵਕਰ ਕੰਧਾਂ 2π(R + r)L ਅਤੇ ਦੋਵੇਂ ਛੱਲੇ ਵਾਲੇ ਸਿਰੇ 2π(R² − r²) ਜੋੜੋ।"), 2, (h) => ({ k: 2 * (h.R + h.r) * h.L + 2 * (h.R * h.R - h.r * h.r), lines: [`S = 2\\pi (R + r) L + 2\\pi (R^{2} - r^{2})`, `= §P§ \\times (${sh(2 * (h.R + h.r) * h.L)} + ${sh(2 * (h.R * h.R - h.r * h.r))}) = §RES§`] })),
};
void f; void rt; void unitOf; void answerUnit; void askA; void NUM;
