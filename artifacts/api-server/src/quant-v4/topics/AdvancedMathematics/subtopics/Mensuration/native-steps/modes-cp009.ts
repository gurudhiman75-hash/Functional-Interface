import { T, f, g, type ModeFn, type Spec, type Units } from "./native-steps-core";
import { gcd } from "./solid-parse";

// MEN-CP-009 (sphere and hemisphere). All 28 patterns share one solve mode, so the
// registry keys them by pattern id. English stems here are plain text ("radius of 8 m").
const NUM = "(\\d+(?:\\.\\d+)?)";
export const pick = (s: string, re: RegExp): number | null => {
  const m = re.exec(s);
  return m ? Number(m[1]) : null;
};
export const piOf = (s: string): number | null => (/π\s*=\s*3\.14/.test(s) ? 3.14 : /π\s*=\s*22\/7/.test(s) ? 22 / 7 : null);
export const ptex = (p: number | null) => (p === null ? "\\pi" : p === 3.14 ? "3.14" : "\\frac{22}{7}");
export const au = (u: string) => `\\text{${u}}^{2}`;
export const vu = (u: string) => `\\text{${u}}^{3}`;

// Shows a number as an integer, a short decimal, or a reduced fraction.
export function sh(x: number): string {
  if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x));
  if (Math.abs(x * 100 - Math.round(x * 100)) < 1e-6) return String(Math.round(x * 100) / 100);
  for (let d = 2; d <= 3000; d++) {
    const n = x * d;
    if (Math.abs(n - Math.round(n)) < 1e-7) {
      const k = gcd(Math.round(Math.abs(n)), d);
      return `\\frac{${Math.round(n) / k}}{${d / k}}`;
    }
  }
  return String(Math.round(x * 1e4) / 1e4);
}
export const withPi = (k: number, p: number | null) => (p === null ? `${sh(k)}\\pi` : sh(k * p));
export const val = (k: number, p: number | null) => k * (p ?? Math.PI);

// radius or diameter named in the stem
export function radDia(s: string): { r: number; d: number; viaD: boolean } | null {
  const d = pick(s, new RegExp(`diameter (?:of )?${NUM}`));
  if (d !== null) return { r: d / 2, d, viaD: true };
  const r = pick(s, new RegExp(`radius (?:of )?${NUM}`));
  return r === null ? null : { r, d: 2 * r, viaD: false };
}
// "surface area 64π", "volume 45056/21": coefficient of π (or plain value) in the stem
function given(s: string, kw: string): { k: number; hasPi: boolean } | null {
  const m = new RegExp(`(?:${kw})\\s*(?:is\\s+|of\\s+)?${NUM}(?:/(\\d+))?\\s*(π)?`, "i").exec(s);
  if (!m) return null;
  return { k: Number(m[1]) / (m[2] ? Number(m[2]) : 1), hasPi: m[3] !== undefined };
}
export const ratioOf = (s: string) => {
  const m = /(\d+):(\d+)/.exec(s);
  return m ? ([Number(m[1]), Number(m[2])] as const) : null;
};
export const simp = (a: number, b: number): [number, number] => {
  const d = gcd(Math.round(a), Math.round(b)) || 1;
  return [a / d, b / d];
};
export const rt = (x: number) => Math.round(Math.sqrt(x) * 1e6) / 1e6;
const cbrt = (x: number) => Math.round(Math.cbrt(x) * 1e6) / 1e6;

const askS = T("surface area", "पृष्ठीय क्षेत्रफल", "ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ");
const askV = T("volume", "आयतन", "ਆਇਤਨ");
const askR = T("radius", "त्रिज्या", "ਅਰਧ-ਵਿਆਸ");
const askD = T("diameter", "व्यास", "ਵਿਆਸ");
const askCSA = T("curved surface area", "वक्र पृष्ठीय क्षेत्रफल", "ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ");
const askTSA = T("total surface area", "कुल पृष्ठीय क्षेत्रफल", "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ");
const askRatio = T("the required ratio", "माँगा गया अनुपात", "ਮੰਗਿਆ ਗਿਆ ਅਨੁਪਾਤ");
const askPct = T("percentage change", "प्रतिशत परिवर्तन", "ਪ੍ਰਤੀਸ਼ਤ ਬਦਲਾਅ");
const sp = (x: Spec): Spec => x;

// forward: coefficient k of π·r^pow, shown with the formula text
function forward(opts: { sym: string; ask: ReturnType<typeof T>; why: ReturnType<typeof T>; coef: (r: number) => { k: number; expr: string }; unit: (u: string) => string; fromD?: boolean }): ModeFn {
  return (_n, u: Units, s) => {
    const rd = radDia(s);
    if (!rd) return null;
    const p = piOf(s);
    const { k, expr } = opts.coef(rd.r);
    const base = opts.fromD ? g("d", rd.d, u.len) : g("r", rd.r, u.len);
    return sp({
      given: [base, ...(p === null ? [] : [`\\pi = ${ptex(p)}`])],
      asked: opts.ask,
      why: opts.why,
      lines: [`${opts.sym} = ${expr.replace("§p§", ptex(p))} = ${withPi(k, p)}\\,${opts.unit(u.len)}`],
      value: val(k, p),
    });
  };
}
export const CP009_MODES: Record<string, ModeFn> = {
  "MEN-002-QL-096": forward({
    sym: "S", ask: askS, unit: au,
    why: T("The surface of a sphere is 4πr².", "गोले का पृष्ठीय क्षेत्रफल 4πr² होता है।", "ਗੋਲੇ ਦੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ 4πr² ਹੁੰਦਾ ਹੈ।"),
    coef: (r) => ({ k: 4 * r * r, expr: `4 \\times §p§ \\times ${sh(r)}^{2}` }),
  }),
  "MEN-002-QL-097": forward({
    sym: "S", ask: askS, unit: au, fromD: true,
    why: T("With the diameter given, S = 4πr² = πd² (since d = 2r).", "व्यास दिया हो तो S = 4πr² = πd² (क्योंकि d = 2r)।", "ਵਿਆਸ ਦਿੱਤਾ ਹੋਵੇ ਤਾਂ S = 4πr² = πd² (ਕਿਉਂਕਿ d = 2r)।"),
    coef: (r) => ({ k: 4 * r * r, expr: `§p§ \\times ${sh(2 * r)}^{2}` }),
  }),
  "MEN-002-QL-098": forward({
    sym: "V", ask: askV, unit: vu,
    why: T("The volume of a sphere is ⁴⁄₃πr³.", "गोले का आयतन ⁴⁄₃πr³ होता है।", "ਗੋਲੇ ਦਾ ਆਇਤਨ ⁴⁄₃πr³ ਹੁੰਦਾ ਹੈ।"),
    coef: (r) => ({ k: (4 / 3) * r ** 3, expr: `\\frac{4}{3} \\times §p§ \\times ${sh(r)}^{3}` }),
  }),
  "MEN-002-QL-099": forward({
    sym: "V", ask: askV, unit: vu, fromD: true,
    why: T("With the diameter given, V = ⁴⁄₃πr³ = πd³ ÷ 6.", "व्यास दिया हो तो V = ⁴⁄₃πr³ = πd³ ÷ 6।", "ਵਿਆਸ ਦਿੱਤਾ ਹੋਵੇ ਤਾਂ V = ⁴⁄₃πr³ = πd³ ÷ 6।"),
    coef: (r) => ({ k: (8 * r ** 3) / 6, expr: `\\frac{§p§ \\times ${sh(2 * r)}^{3}}{6}` }),
  }),
  "MEN-002-QL-104": forward({
    sym: "S_{c}", ask: askCSA, unit: au,
    why: T("A hemisphere's curved surface is half of a sphere's: 2πr².", "अर्धगोले की वक्र सतह गोले की आधी होती है: 2πr²।", "ਅਰਧ-ਗੋਲੇ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਗੋਲੇ ਦੀ ਅੱਧੀ ਹੁੰਦੀ ਹੈ: 2πr²।"),
    coef: (r) => ({ k: 2 * r * r, expr: `2 \\times §p§ \\times ${sh(r)}^{2}` }),
  }),
  "MEN-002-QL-105": forward({
    sym: "S_{t}", ask: askTSA, unit: au,
    why: T("A solid hemisphere has the curved part 2πr² plus the flat circle πr², so 3πr².", "ठोस अर्धगोले में वक्र भाग 2πr² और चपटा गोल भाग πr² होता है, इसलिए 3πr²।", "ਠੋਸ ਅਰਧ-ਗੋਲੇ ਵਿੱਚ ਵਕਰ ਹਿੱਸਾ 2πr² ਅਤੇ ਚਪਟਾ ਗੋਲ ਹਿੱਸਾ πr² ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ 3πr²।"),
    coef: (r) => ({ k: 3 * r * r, expr: `3 \\times §p§ \\times ${sh(r)}^{2}` }),
  }),
  "MEN-002-QL-106": forward({
    sym: "V", ask: askV, unit: vu,
    why: T("A hemisphere is half a sphere: V = ⅔πr³.", "अर्धगोला गोले का आधा है: V = ⅔πr³।", "ਅਰਧ-ਗੋਲਾ ਗੋਲੇ ਦਾ ਅੱਧਾ ਹੈ: V = ⅔πr³।"),
    coef: (r) => ({ k: (2 / 3) * r ** 3, expr: `\\frac{2}{3} \\times §p§ \\times ${sh(r)}^{3}` }),
  }),
  "MEN-002-QL-110": (_n, _u, s) => {
    const r = pick(s, new RegExp(`radius of ${NUM}`));
    if (r === null) return null;
    const p = piOf(s);
    const k = (2 / 3) * r ** 3;
    return sp({
      given: [g("r", r, "cm"), ...(p === null ? [] : [`\\pi = ${ptex(p)}`])],
      asked: T("capacity in litres", "लीटर में धारिता", "ਲਿਟਰ ਵਿੱਚ ਸਮਰੱਥਾ"),
      why: T("Volume of a hemisphere ⅔πr³ in cm³; then 1000 cm³ = 1 litre.", "अर्धगोले का आयतन ⅔πr³ cm³ में; फिर 1000 cm³ = 1 लीटर।", "ਅਰਧ-ਗੋਲੇ ਦਾ ਆਇਤਨ ⅔πr³ cm³ ਵਿੱਚ; ਫਿਰ 1000 cm³ = 1 ਲਿਟਰ।"),
      lines: [`V = \\frac{2}{3} \\times ${ptex(p)} \\times ${sh(r)}^{3} = ${withPi(k, p)}\\,\\text{cm}^{3}`, `\\frac{${withPi(k, p)}}{1000} = ${withPi(k / 1000, p)}\\,\\text{§litre§}`],
      value: val(k / 1000, p),
    });
  },
  "MEN-002-QL-111": (_n, _u, s) => {
    const r = pick(s, new RegExp(`radius of ${NUM}`)) ?? pick(s, new RegExp(`radius ${NUM}`)), rate = pick(s, new RegExp(`₹${NUM}`));
    if (r === null || rate === null) return null;
    const p = piOf(s);
    return sp({
      given: [g("r", r, "m"), `₹${sh(rate)}\\ /\\ \\text{m}^{2}`, ...(p === null ? [] : [`\\pi = ${ptex(p)}`])],
      asked: T("painting cost", "रंगाई का खर्च", "ਰੰਗਾਈ ਦਾ ਖਰਚ"),
      why: T("Paint the whole sphere: area 4πr², then multiply by the rate.", "पूरा गोला रंगना है: क्षेत्रफल 4πr², फिर दर से गुणा कीजिए।", "ਪੂਰਾ ਗੋਲਾ ਰੰਗਣਾ ਹੈ: ਖੇਤਰਫਲ 4πr², ਫਿਰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
      lines: [`S = 4\\pi r^{2} = 4 \\times ${ptex(p)} \\times ${sh(r)}^{2} = ${withPi(4 * r * r, p)}\\,\\text{m}^{2}`, `\\text{§cost§} = ${withPi(4 * r * r, p)} \\times ${sh(rate)} = ₹${rsAmt(4 * r * r * rate, p)}`],
      value: val(4 * r * r * rate, p),
    });
  },
  "MEN-002-QL-112": (_n, _u, s) => {
    const r = pick(s, new RegExp(`radius of ${NUM}`)) ?? pick(s, new RegExp(`radius ${NUM}`)), rate = pick(s, new RegExp(`₹${NUM}`));
    if (r === null || rate === null) return null;
    const p = piOf(s);
    return sp({
      given: [g("r", r, "m"), `₹${sh(rate)}\\ /\\ \\text{m}^{2}`, ...(p === null ? [] : [`\\pi = ${ptex(p)}`])],
      asked: T("polishing cost", "पॉलिश का खर्च", "ਪਾਲਿਸ਼ ਦਾ ਖਰਚ"),
      why: T("Only the inside curved surface of the bowl: 2πr², then multiply by the rate.", "सिर्फ़ कटोरे की भीतरी वक्र सतह: 2πr², फिर दर से गुणा कीजिए।", "ਸਿਰਫ਼ ਕਟੋਰੇ ਦੀ ਅੰਦਰਲੀ ਵਕਰ ਸਤ੍ਹਾ: 2πr², ਫਿਰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
      lines: [`S = 2\\pi r^{2} = 2 \\times ${ptex(p)} \\times ${sh(r)}^{2} = ${withPi(2 * r * r, p)}\\,\\text{m}^{2}`, `\\text{§cost§} = ${withPi(2 * r * r, p)} \\times ${sh(rate)} = ₹${rsAmt(2 * r * r * rate, p)}`],
      value: val(2 * r * r * rate, p),
    });
  },
};

// inverse problems: c·π·r^pow equals the given area / volume; find r (or d)
function inv(kw: string, c: number, pow: 2 | 3, ask: ReturnType<typeof T>, why: ReturnType<typeof T>, outD = false): ModeFn {
  return (_n, u, s) => {
    const q = given(s, kw);
    if (!q) return null;
    const p = piOf(s);
    if (!q.hasPi && p === null) return null;
    const k = q.k / (q.hasPi ? 1 : p!);
    const rp = k / c;
    const r = pow === 2 ? rt(rp) : cbrt(rp);
    const out = outD ? 2 * r : r;
    const unit = pow === 2 ? au(u.len) : vu(u.len);
    const sym = pow === 2 ? "S" : "V";
    const lhs = `${c === 1 ? "" : sh(c) + (p === null ? "" : " \\times ")}${p === null ? "\\pi" : ptex(p)}`;
    return sp({
      given: [`${sym} = ${q.hasPi ? `${sh(q.k)}\\pi` : sh(q.k)}\\,${unit}`, ...(p === null ? [] : [`\\pi = ${ptex(p)}`])],
      asked: ask,
      why,
      lines: [
        `${lhs}\\,r^{${pow}} = ${q.hasPi ? `${sh(q.k)}\\pi` : sh(q.k)} \\Rightarrow r^{${pow}} = ${sh(rp)} \\Rightarrow r = ${sh(r)}\\,\\text{${u.len}}`,
        ...(outD ? [`d = 2r = ${sh(out)}\\,\\text{${u.len}}`] : []),
      ],
      value: out,
    });
  };
}
const WHY_INV = (f1: string) =>
  T(`Write the formula ${f1}, put in the given value, and solve for r.`, `सूत्र ${f1} लिखिए, दिया हुआ मान रखिए और r निकालिए।`, `ਫਾਰਮੂਲਾ ${f1} ਲਿਖੋ, ਦਿੱਤਾ ਮੁੱਲ ਰੱਖੋ ਅਤੇ r ਕੱਢੋ।`);
Object.assign(CP009_MODES, {
  "MEN-002-QL-100": inv("surface area", 4, 2, askR, WHY_INV("S = 4πr²")),
  "MEN-002-QL-101": inv("surface area", 4, 2, askD, WHY_INV("S = 4πr²"), true),
  "MEN-002-QL-102": inv("volume", 4 / 3, 3, askR, WHY_INV("V = ⁴⁄₃πr³")),
  "MEN-002-QL-103": inv("volume", 4 / 3, 3, askD, WHY_INV("V = ⁴⁄₃πr³"), true),
  "MEN-002-QL-107": inv("curved area", 2, 2, askR, WHY_INV("S = 2πr²")),
  "MEN-002-QL-108": inv("total area", 3, 2, askR, WHY_INV("S = 3πr²")),
  "MEN-002-QL-109": inv("volume", 2 / 3, 3, askR, WHY_INV("V = ⅔πr³")),
});

// ratios
const ratioSpec = (given0: string[], why: ReturnType<typeof T>, lines: string[], a: number, b: number): Spec => {
  const [x, y] = simp(a, b);
  return sp({ given: given0, asked: askRatio, why, lines: [...lines, a === x && b === y ? `${sh(x)} : ${sh(y)}` : `${sh(a)} : ${sh(b)} = ${sh(x)} : ${sh(y)}${y === 1 || !Number.isFinite(x / y) ? "" : ` = ${sh(Math.round((x / y) * 1e6) / 1e6)}`}`], value: x, alt: x / y });
};
Object.assign(CP009_MODES, {
  "MEN-002-QL-113": (_n: number[], u: Units, s: string) => {
    const m = /radii (\d+(?:\.\d+)?) \w+ and (\d+(?:\.\d+)?)/.exec(s);
    if (!m) return null;
    const [a, b] = [Number(m[1]), Number(m[2])];
    return ratioSpec([g("r_{1}", a, u.len), g("r_{2}", b, u.len)],
      T("Surface area is 4πr², so the ratio of areas is the ratio of r² (4π cancels).", "पृष्ठीय क्षेत्रफल 4πr² है, इसलिए क्षेत्रफलों का अनुपात r² का अनुपात है (4π कट जाता है)।", "ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ 4πr² ਹੈ, ਇਸ ਲਈ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ r² ਦਾ ਅਨੁਪਾਤ ਹੈ (4π ਕੱਟ ਜਾਂਦਾ ਹੈ)।"),
      [`S_{1} : S_{2} = r_{1}^{2} : r_{2}^{2} = ${sh(a)}^{2} : ${sh(b)}^{2}`], a * a, b * b);
  },
  "MEN-002-QL-114": (_n: number[], u: Units, s: string) => {
    const m = /radii (\d+(?:\.\d+)?) \w+ and (\d+(?:\.\d+)?)/.exec(s);
    if (!m) return null;
    const [a, b] = [Number(m[1]), Number(m[2])];
    return ratioSpec([g("r_{1}", a, u.len), g("r_{2}", b, u.len)],
      T("Volume is ⁴⁄₃πr³, so the ratio of volumes is the ratio of r³.", "आयतन ⁴⁄₃πr³ है, इसलिए आयतनों का अनुपात r³ का अनुपात है।", "ਆਇਤਨ ⁴⁄₃πr³ ਹੈ, ਇਸ ਲਈ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ r³ ਦਾ ਅਨੁਪਾਤ ਹੈ।"),
      [`V_{1} : V_{2} = r_{1}^{3} : r_{2}^{3} = ${sh(a)}^{3} : ${sh(b)}^{3}`], a ** 3, b ** 3);
  },
  "MEN-002-QL-115": (_n: number[], _u: Units, s: string) => {
    const q = ratioOf(s);
    if (!q) return null;
    const [a, b] = [rt(q[0]), rt(q[1])];
    return ratioSpec([`S_{1} : S_{2} = ${q[0]} : ${q[1]}`],
      T("Areas go as r², so the radii are in the ratio of the square roots.", "क्षेत्रफल r² के अनुपात में होते हैं, इसलिए त्रिज्याएँ वर्गमूलों के अनुपात में होंगी।", "ਖੇਤਰਫਲ r² ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਅਰਧ-ਵਿਆਸ ਵਰਗਮੂਲਾਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੋਣਗੇ।"),
      [`r_{1} : r_{2} = \\sqrt{${q[0]}} : \\sqrt{${q[1]}}`], a, b);
  },
  "MEN-002-QL-116": (_n: number[], _u: Units, s: string) => {
    const q = ratioOf(s);
    if (!q) return null;
    const [a, b] = [cbrt(q[0]), cbrt(q[1])];
    return ratioSpec([`V_{1} : V_{2} = ${q[0]} : ${q[1]}`],
      T("Volumes go as r³, so take cube roots of both terms.", "आयतन r³ के अनुपात में होते हैं, इसलिए दोनों पदों का घनमूल लीजिए।", "ਆਇਤਨ r³ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਦੋਵਾਂ ਪਦਾਂ ਦਾ ਘਣਮੂਲ ਲਓ।"),
      [`r_{1} : r_{2} = \\sqrt[3]{${q[0]}} : \\sqrt[3]{${q[1]}}`], a, b);
  },
  "MEN-002-QL-117": (_n: number[], _u: Units, s: string) => {
    const x = pick(s, new RegExp(`by ${NUM}%`));
    if (x === null) return null;
    const m = 1 + x / 100;
    const out = (m * m - 1) * 100;
    return sp({
      given: [`\\text{§radius_up§} = ${sh(x)}\\%`],
      asked: T("percentage increase in surface area", "पृष्ठीय क्षेत्रफल में प्रतिशत वृद्धि", "ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ"),
      why: T("Area goes as r². Take the new radius as a multiple of the old one, then square it.", "क्षेत्रफल r² के अनुपात में बदलता है। नई त्रिज्या को पुरानी त्रिज्या का गुणज लेकर उसका वर्ग कीजिए।", "ਖੇਤਰਫਲ r² ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਬਦਲਦਾ ਹੈ। ਨਵੇਂ ਅਰਧ-ਵਿਆਸ ਨੂੰ ਪੁਰਾਣੇ ਦਾ ਗੁਣਜ ਲੈ ਕੇ ਉਸ ਦਾ ਵਰਗ ਕਰੋ।"),
      lines: [`r' = ${sh(m)}\\,r`, `S' = (${sh(m)})^{2} S = ${sh(m * m)}\\,S`, `\\text{§inc§} = (${sh(m * m)} - 1) \\times 100 = ${sh(out)}\\%`],
      value: out,
    });
  },
  "MEN-002-QL-118": (_n: number[], _u: Units, s: string) => {
    const x = pick(s, new RegExp(`by ${NUM}%`));
    if (x === null) return null;
    const m = 1 + x / 100;
    const out = (m ** 3 - 1) * 100;
    return sp({
      given: [`\\text{§radius_up§} = ${sh(x)}\\%`],
      asked: T("percentage increase in volume", "आयतन में प्रतिशत वृद्धि", "ਆਇਤਨ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ"),
      why: T("Volume goes as r³. Take the new radius as a multiple of the old one, then cube it.", "आयतन r³ के अनुपात में बदलता है। नई त्रिज्या को पुरानी त्रिज्या का गुणज लेकर उसका घन कीजिए।", "ਆਇਤਨ r³ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਬਦਲਦਾ ਹੈ। ਨਵੇਂ ਅਰਧ-ਵਿਆਸ ਨੂੰ ਪੁਰਾਣੇ ਦਾ ਗੁਣਜ ਲੈ ਕੇ ਉਸ ਦਾ ਘਣ ਕਰੋ।"),
      lines: [`r' = ${sh(m)}\\,r`, `V' = (${sh(m)})^{3} V = ${sh(Math.round(m ** 3 * 1e6) / 1e6)}\\,V`, `\\text{§inc§} = (${sh(Math.round(m ** 3 * 1e6) / 1e6)} - 1) \\times 100 = ${sh(Math.round(out * 1e4) / 1e4)}\\%`],
      value: out,
    });
  },
  "MEN-002-QL-119": (_n: number[], _u: Units, s: string) =>
    /volume : hemisphere volume/.test(s)
      ? ratioSpec(["\\text{§same_r§}"], T("Sphere ⁴⁄₃πr³; hemisphere ⅔πr³ (half a sphere). The πr³ cancels.", "गोला ⁴⁄₃πr³; अर्धगोला ⅔πr³ (गोले का आधा)। πr³ कट जाता है।", "ਗੋਲਾ ⁴⁄₃πr³; ਅਰਧ-ਗੋਲਾ ⅔πr³ (ਗੋਲੇ ਦਾ ਅੱਧਾ)। πr³ ਕੱਟ ਜਾਂਦਾ ਹੈ।"), [`V_{\\text{§sph§}} : V_{\\text{§hemi§}} = \\frac{4}{3}\\pi r^{3} : \\frac{2}{3}\\pi r^{3}`], 4, 2)
      : ratioSpec(["\\text{§same_r§}"], T("Sphere: 4πr². Solid hemisphere: 2πr² + πr² = 3πr². The πr² cancels.", "गोला: 4πr²। ठोस अर्धगोला: 2πr² + πr² = 3πr²। πr² कट जाता है।", "ਗੋਲਾ: 4πr²। ਠੋਸ ਅਰਧ-ਗੋਲਾ: 2πr² + πr² = 3πr²। πr² ਕੱਟ ਜਾਂਦਾ ਹੈ।"), [`S_{\\text{§sph§}} : S_{\\text{§hemi§}} = 4\\pi r^{2} : 3\\pi r^{2}`], 4, 3),
  "MEN-002-QL-120": (_n: number[], u: Units, s: string) => {
    const r = pick(s, new RegExp(`radius (?:of )?${NUM}`));
    if (r === null) return null;
    const hemi = /hemisphere/.test(s);
    return ratioSpec([g("r", r, u.len)], hemi ? T("Curved area 2πr² and volume ⅔πr³ give S : V = 3 : r.", "वक्र क्षेत्रफल 2πr² और आयतन ⅔πr³ से S : V = 3 : r मिलता है।", "ਵਕਰ ਖੇਤਰਫਲ 2πr² ਅਤੇ ਆਇਤਨ ⅔πr³ ਤੋਂ S : V = 3 : r ਮਿਲਦਾ ਹੈ।") : T("S = 4πr² and V = ⁴⁄₃πr³, so S : V = 3 : r.", "S = 4πr² और V = ⁴⁄₃πr³, इसलिए S : V = 3 : r।", "S = 4πr² ਅਤੇ V = ⁴⁄₃πr³, ਇਸ ਲਈ S : V = 3 : r।"),
      [hemi ? `\\frac{2\\pi r^{2}}{\\frac{2}{3}\\pi r^{3}} = \\frac{3}{r}` : `\\frac{4\\pi r^{2}}{\\frac{4}{3}\\pi r^{3}} = \\frac{3}{r}`, `3 : ${sh(r)}`], 3, r);
  },
  "MEN-002-QL-121": (_n: number[], u: Units, s: string) => {
    const q = ratioOf(s);
    if (!q) return null;
    const r = (3 * q[1]) / q[0];
    const hemi = /hemisphere/.test(s);
    return sp({
      given: [`S${hemi ? "_{c}" : ""} : V = ${q[0]} : ${q[1]}`],
      asked: askR,
      why: T("The area : volume ratio simplifies to 3 : r (for a sphere 4πr² : ⁴⁄₃πr³, for a hemisphere 2πr² : ⅔πr³). Match it with the given ratio.", "क्षेत्रफल : आयतन का अनुपात 3 : r बनता है (गोले में 4πr² : ⁴⁄₃πr³, अर्धगोले में 2πr² : ⅔πr³)। इसे दिए गए अनुपात से मिलाइए।", "ਖੇਤਰਫਲ : ਆਇਤਨ ਦਾ ਅਨੁਪਾਤ 3 : r ਬਣਦਾ ਹੈ (ਗੋਲੇ ਵਿੱਚ 4πr² : ⁴⁄₃πr³, ਅਰਧ-ਗੋਲੇ ਵਿੱਚ 2πr² : ⅔πr³)। ਇਸ ਨੂੰ ਦਿੱਤੇ ਅਨੁਪਾਤ ਨਾਲ ਮਿਲਾਓ।"),
      lines: [`\\frac{2\\pi r^{2}}{\\frac{2}{3}\\pi r^{3}} = \\frac{3}{r} = \\frac{${q[0]}}{${q[1]}}`, `r = \\frac{3 \\times ${q[1]}}{${q[0]}} = ${sh(r)}\\,\\text{${u.len}}`],
      value: r,
    });
  },
  "MEN-002-QL-122": (_n: number[], u: Units, s: string) => {
    const r = pick(s, new RegExp(`radius of ${NUM}`));
    if (r === null) return null;
    return ratioSpec([g("r", r, u.len)], T("Total area 3πr² and volume ⅔πr³ give S : V = 9 : 2r.", "कुल क्षेत्रफल 3πr² और आयतन ⅔πr³ से S : V = 9 : 2r मिलता है।", "ਕੁੱਲ ਖੇਤਰਫਲ 3πr² ਅਤੇ ਆਇਤਨ ⅔πr³ ਤੋਂ S : V = 9 : 2r ਮਿਲਦਾ ਹੈ।"),
      [`S : V = \\frac{3\\pi r^{2}}{\\frac{2}{3}\\pi r^{3}} = \\frac{9}{2r}`, `9 : ${sh(2 * r)}`], 9, 2 * r);
  },
  "MEN-002-QL-123": (_n: number[], u: Units, s: string) => {
    const q = ratioOf(s);
    if (!q) return null;
    const r = (9 * q[1]) / (2 * q[0]);
    return sp({
      given: [`S_{t} : V = ${q[0]} : ${q[1]}`],
      asked: askR,
      why: T("Total area 3πr² and volume ⅔πr³ give S : V = 9 : 2r. Match this with the given ratio.", "कुल क्षेत्रफल 3πr² और आयतन ⅔πr³ से S : V = 9 : 2r मिलता है। इसे दिए गए अनुपात से मिलाइए।", "ਕੁੱਲ ਖੇਤਰਫਲ 3πr² ਅਤੇ ਆਇਤਨ ⅔πr³ ਤੋਂ S : V = 9 : 2r ਮਿਲਦਾ ਹੈ। ਇਸ ਨੂੰ ਦਿੱਤੇ ਅਨੁਪਾਤ ਨਾਲ ਮਿਲਾਓ।"),
      lines: [`\\frac{9}{2r} = \\frac{${q[0]}}{${q[1]}}`, `r = \\frac{9 \\times ${q[1]}}{2 \\times ${q[0]}} = ${sh(r)}\\,\\text{${u.len}}`],
      value: r,
    });
  },
});

// Rupee amount in Indian grouping when π = 3.14 gives a plain decimal.
function rsAmt(k: number, p: number | null) {
  const t = withPi(k, p);
  if (p === null || !/^-?\d+(\.\d+)?$/.test(t)) return t;
  const n = Number(t);
  return n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}
