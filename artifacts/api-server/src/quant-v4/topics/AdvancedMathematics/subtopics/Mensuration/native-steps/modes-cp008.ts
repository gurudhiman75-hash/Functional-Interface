import { T, f, g, ln, sq, type ModeFn, type Spec } from "./native-steps-core";
import { csaTsa, factors, factorTexts, gcd, grab, hgt, owners, piNums, rad, ratioNums, rootTex, rupees, simplify, slantOf } from "./solid-parse";

const P = Math.PI;
const vu = (u: string) => `\\text{${u}}^{3}`;
const au = (u: string) => `\\text{${u}}^{2}`;
const has = (s: string, re: RegExp) => re.test(s);
const isInt = (x: number) => Math.abs(x - Math.round(x)) < 1e-9;
const piOf = (stem: string) => (has(stem, /π\s*=\s*3\.14/) ? 3.14 : has(stem, /π\s*=\s*22\/7/) ? 22 / 7 : null);
const piTex = (p: number) => (p === 3.14 ? "3.14" : "\\frac{22}{7}");

const askV = T("volume", "आयतन", "ਆਇਤਨ");
const askR = T("radius", "त्रिज्या", "ਅਰਧ-ਵਿਆਸ");
const askH = T("height", "ऊँचाई", "ਉਚਾਈ");
const askL = T("slant height", "तिर्यक ऊँचाई", "ਤਿਰਛੀ ਉਚਾਈ");
const askCSA = T("curved surface area", "वक्र पृष्ठीय क्षेत्रफल", "ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ");
const askTSA = T("total surface area", "कुल पृष्ठीय क्षेत्रफल", "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ");
const askRatio = T("the required ratio", "माँगा गया अनुपात", "ਮੰਗਿਆ ਗਿਆ ਅਨੁਪਾਤ");

// k\pi as TeX
const kpi = (k: number) => `${f(k)}\\pi`;
const ratioLine = (a: number, b: number) => {
  const [x, y] = simplify(a, b);
  return { x, y, tex: `${f(a)} : ${f(b)} = ${f(x)} : ${f(y)}` };
};
const WHY_VOL_CYL = T(
  "Volume of a cylinder = base area × height = πr²h.",
  "बेलन का आयतन = आधार का क्षेत्रफल × ऊँचाई = πr²h।",
  "ਬੇਲਣ ਦਾ ਆਇਤਨ = ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ × ਉਚਾਈ = πr²h।",
);
const WHY_VOL_CONE = T(
  "A cone holds one third of the cylinder with the same base and height: V = ⅓πr²h.",
  "शंकु में उसी आधार और ऊँचाई वाले बेलन का एक-तिहाई समाता है: V = ⅓πr²h।",
  "ਸ਼ੰਕੂ ਵਿੱਚ ਉਸੇ ਅਧਾਰ ਅਤੇ ਉਚਾਈ ਵਾਲੇ ਬੇਲਣ ਦਾ ਇੱਕ-ਤਿਹਾਈ ਸਮਾਉਂਦਾ ਹੈ: V = ⅓πr²h।",
);
const WHY_SLANT = T(
  "Radius, height and slant height form a right triangle, so l² = r² + h².",
  "त्रिज्या, ऊँचाई और तिर्यक ऊँचाई एक समकोण त्रिभुज बनाती हैं, इसलिए l² = r² + h²।",
  "ਅਰਧ-ਵਿਆਸ, ਉਚਾਈ ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਬਣਾਉਂਦੀਆਂ ਹਨ, ਇਸ ਲਈ l² = r² + h²।",
);

type Dim = { r: number; h: number };
function rh(stem: string): Dim | null {
  const r = rad(stem), h = hgt(stem);
  return r === null || h === null ? null : { r, h };
}
function rl(stem: string): { r: number; l: number } | null {
  const r = rad(stem), l = slantOf(stem);
  return r === null || l === null ? null : { r, l };
}
const sp = (s: Spec): Spec => s;

const capacity = (pi: number): ModeFn => (_n, u, stem) => {
  const d = rh(stem);
  if (!d || u.len !== "cm" || piOf(stem) !== pi) return null;
  const V = pi * d.r * d.r * d.h;
  return sp({
    given: [g("r", d.r, "cm"), g("h", d.h, "cm"), `\\pi = ${piTex(pi)}`],
    asked: T("capacity in litres", "लीटर में धारिता", "ਲੀਟਰ ਵਿੱਚ ਸਮਰੱਥਾ"),
    why: T(
      "Find the volume πr²h in cm³, then convert: 1000 cm³ = 1 litre.",
      "पहले आयतन πr²h cm³ में निकालिए, फिर बदलिए: 1000 cm³ = 1 लीटर।",
      "ਪਹਿਲਾਂ ਆਇਤਨ πr²h cm³ ਵਿੱਚ ਕੱਢੋ, ਫਿਰ ਬਦਲੋ: 1000 cm³ = 1 ਲੀਟਰ।",
    ),
    lines: [`V = \\pi r^{2} h = ${piTex(pi)} \\times ${f(d.r)}^{2} \\times ${f(d.h)} = ${f(Math.round(V * 1e4) / 1e4)}\\,${vu("cm")}`, `\\frac{${f(Math.round(V * 1e4) / 1e4)}}{1000} = ${f(Math.round((V / 1000) * 1e4) / 1e4)}\\,\\text{§litre§}`],
    value: V / 1000,
  });
};

export const CP008_MODES: Record<string, ModeFn> = {
  findCylinderCapacityWithThreePointFourteen: capacity(3.14),
  findCylinderCapacityWithTwentyTwoOverSeven: capacity(22 / 7),
  findCylinderVolume: (_n, u, stem) => {
    const d = rh(stem);
    if (!d) return null;
    return sp({
      given: [g("r", d.r, u.len), g("h", d.h, u.len)],
      asked: askV,
      why: WHY_VOL_CYL,
      lines: [`V = \\pi r^{2} h = \\pi \\times ${f(d.r)}^{2} \\times ${f(d.h)} = ${kpi(d.r * d.r * d.h)}\\,${vu(u.len)}`],
      value: d.r * d.r * d.h * P,
    });
  },
  findCylinderCurvedSurfaceArea: (_n, u, stem) => {
    const d = rh(stem);
    if (!d) return null;
    return sp({
      given: [g("r", d.r, u.len), g("h", d.h, u.len)],
      asked: askCSA,
      why: T(
        "The curved part unrolls into a rectangle of length 2πr (the base circumference) and height h.",
        "वक्र भाग खुलकर आयत बन जाता है, जिसकी लंबाई 2πr (आधार की परिधि) और चौड़ाई h है।",
        "ਵਕਰ ਹਿੱਸਾ ਖੁੱਲ੍ਹ ਕੇ ਆਇਤ ਬਣ ਜਾਂਦਾ ਹੈ, ਜਿਸ ਦੀ ਲੰਬਾਈ 2πr (ਅਧਾਰ ਦਾ ਘੇਰਾ) ਅਤੇ ਚੌੜਾਈ h ਹੈ।",
      ),
      lines: [`S_{c} = 2\\pi r h = 2\\pi \\times ${f(d.r)} \\times ${f(d.h)} = ${kpi(2 * d.r * d.h)}\\,${au(u.len)}`],
      value: 2 * d.r * d.h * P,
    });
  },
  findCylinderTotalSurfaceArea: (_n, u, stem) => {
    const d = rh(stem);
    if (!d) return null;
    return sp({
      given: [g("r", d.r, u.len), g("h", d.h, u.len)],
      asked: askTSA,
      why: T(
        "A closed cylinder = curved part 2πrh + two circular ends 2πr², so total = 2πr(r + h).",
        "बंद बेलन = वक्र भाग 2πrh + दो गोल सिरे 2πr², इसलिए कुल = 2πr(r + h)।",
        "ਬੰਦ ਬੇਲਣ = ਵਕਰ ਹਿੱਸਾ 2πrh + ਦੋ ਗੋਲ ਸਿਰੇ 2πr², ਇਸ ਲਈ ਕੁੱਲ = 2πr(r + h)।",
      ),
      lines: [`S_{t} = 2\\pi r(r + h) = 2\\pi \\times ${f(d.r)} \\times ${f(d.r + d.h)} = ${kpi(2 * d.r * (d.r + d.h))}\\,${au(u.len)}`],
      value: 2 * d.r * (d.r + d.h) * P,
    });
  },
  findCylinderRadiusFromVolume: (_n, u, stem) => cylRadiusFromVolume(stem, u.len),
  findCylinderSurdRadiusFromVolume: (_n, u, stem) => cylRadiusFromVolume(stem, u.len),
  findCylinderHeightFromVolume: (_n, u, stem) => {
    const V = piNums(stem)[0], r = rad(stem);
    if (V === undefined || r === null) return null;
    const h = V / (r * r);
    return sp({
      given: [`V = ${kpi(V)}\\,${vu(u.len)}`, g("r", r, u.len)],
      asked: askH,
      why: T("V = πr²h, so π cancels and h = V ÷ r².", "V = πr²h, इसलिए π कट जाता है और h = V ÷ r²।", "V = πr²h, ਇਸ ਲਈ π ਕੱਟ ਜਾਂਦਾ ਹੈ ਅਤੇ h = V ÷ r²।"),
      lines: [`h = \\frac{${f(V)}}{${f(r)}^{2}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findCylinderRadiusFromCurvedSurfaceArea: (_n, u, stem) => {
    const C = piNums(stem)[0], h = hgt(stem);
    if (C === undefined || h === null) return null;
    const r = C / (2 * h);
    return sp({
      given: [`S_{c} = ${kpi(C)}\\,${au(u.len)}`, g("h", h, u.len)],
      asked: askR,
      why: T("CSA = 2πrh, so π cancels and r = CSA ÷ 2h.", "वक्र क्षेत्रफल = 2πrh, इसलिए π कट जाता है और r = वक्र क्षेत्रफल ÷ 2h।", "ਵਕਰ ਖੇਤਰਫਲ = 2πrh, ਇਸ ਲਈ π ਕੱਟ ਜਾਂਦਾ ਹੈ ਅਤੇ r = ਵਕਰ ਖੇਤਰਫਲ ÷ 2h।"),
      lines: [`r = \\frac{${f(C)}}{2 \\times ${f(h)}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    });
  },
  findCylinderHeightFromCurvedSurfaceArea: (_n, u, stem) => {
    const C = piNums(stem)[0], r = rad(stem);
    if (C === undefined || r === null) return null;
    const h = C / (2 * r);
    return sp({
      given: [`S_{c} = ${kpi(C)}\\,${au(u.len)}`, g("r", r, u.len)],
      asked: askH,
      why: T("CSA = 2πrh, so π cancels and h = CSA ÷ 2r.", "वक्र क्षेत्रफल = 2πrh, इसलिए π कट जाता है और h = वक्र क्षेत्रफल ÷ 2r।", "ਵਕਰ ਖੇਤਰਫਲ = 2πrh, ਇਸ ਲਈ π ਕੱਟ ਜਾਂਦਾ ਹੈ ਅਤੇ h = ਵਕਰ ਖੇਤਰਫਲ ÷ 2r।"),
      lines: [`h = \\frac{${f(C)}}{2 \\times ${f(r)}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findCylinderRadiusFromTotalSurfaceArea: (_n, u, stem) => {
    const S = piNums(stem)[0], h = hgt(stem);
    if (S === undefined || h === null) return null;
    const half = S / 2;
    const r = (-h + Math.sqrt(h * h + 4 * half)) / 2;
    return sp({
      given: [`S_{t} = ${kpi(S)}\\,${au(u.len)}`, g("h", h, u.len)],
      asked: askR,
      why: T(
        "TSA = 2πr(r + h). Cancel 2π to get r(r + h), then find the number r that fits (try values near the answer).",
        "कुल क्षेत्रफल = 2πr(r + h)। 2π कटने पर r(r + h) बचता है; फिर वह r ढूँढिए जो इसे पूरा करे।",
        "ਕੁੱਲ ਖੇਤਰਫਲ = 2πr(r + h)। 2π ਕੱਟਣ ਤੋਂ ਬਾਅਦ r(r + h) ਬਚਦਾ ਹੈ; ਫਿਰ ਉਹ r ਲੱਭੋ ਜੋ ਇਸ ਨੂੰ ਪੂਰਾ ਕਰੇ।",
      ),
      lines: [`r(r + h) = \\frac{${f(S)}}{2} = ${f(half)}`, `r(r + ${f(h)}) = ${f(half)} \\Rightarrow r = ${f(r)}\\,${ln(u.len)}\\quad (${f(r)} \\times ${f(r + h)} = ${f(r * (r + h))})`],
      value: r,
    });
  },
  findCylinderHeightFromTotalSurfaceArea: (_n, u, stem) => {
    const S = piNums(stem)[0], r = rad(stem);
    if (S === undefined || r === null) return null;
    const h = S / (2 * r) - r;
    return sp({
      given: [`S_{t} = ${kpi(S)}\\,${au(u.len)}`, g("r", r, u.len)],
      asked: askH,
      why: T(
        "TSA = 2πr(r + h). Cancel 2πr to get r + h, then subtract r.",
        "कुल क्षेत्रफल = 2πr(r + h)। 2πr कटने पर r + h मिलता है; उसमें से r घटाइए।",
        "ਕੁੱਲ ਖੇਤਰਫਲ = 2πr(r + h)। 2πr ਕੱਟਣ ਤੋਂ ਬਾਅਦ r + h ਮਿਲਦਾ ਹੈ; ਉਸ ਵਿੱਚੋਂ r ਘਟਾਓ।",
      ),
      lines: [`r + h = \\frac{${f(S)}}{2 \\times ${f(r)}} = ${f(S / (2 * r))}`, `h = ${f(S / (2 * r))} - ${f(r)} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findConeVolume: (_n, u, stem) => {
    const d = rh(stem);
    if (!d) return null;
    const k = (d.r * d.r * d.h) / 3;
    return sp({
      given: [g("r", d.r, u.len), g("h", d.h, u.len)],
      asked: askV,
      why: WHY_VOL_CONE,
      lines: [`V = \\frac{1}{3}\\pi r^{2} h = \\frac{1}{3}\\pi \\times ${f(d.r)}^{2} \\times ${f(d.h)} = ${kpi(k)}\\,${vu(u.len)}`],
      value: k * P,
    });
  },
  findConeHeightFromSlantHeight: (_n, u, stem) => {
    const d = rl(stem);
    if (!d) return null;
    const h = Math.sqrt(d.l * d.l - d.r * d.r);
    return sp({
      given: [g("r", d.r, u.len), g("l", d.l, u.len)],
      asked: T("perpendicular height", "लंब ऊँचाई", "ਲੰਬ ਉਚਾਈ"),
      why: WHY_SLANT,
      lines: [`h = \\sqrt{l^{2} - r^{2}} = \\sqrt{${f(sq(d.l))} - ${f(sq(d.r))}} = \\sqrt{${f(sq(d.l) - sq(d.r))}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findConeRadiusFromSlantHeight: (_n, u, stem) => {
    const h = hgt(stem), l = slantOf(stem);
    if (h === null || l === null) return null;
    const r = Math.sqrt(l * l - h * h);
    return sp({
      given: [g("h", h, u.len), g("l", l, u.len)],
      asked: askR,
      why: WHY_SLANT,
      lines: [`r = \\sqrt{l^{2} - h^{2}} = \\sqrt{${f(sq(l))} - ${f(sq(h))}} = \\sqrt{${f(sq(l) - sq(h))}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    });
  },
  findConeHeightFromVolume: (_n, u, stem) => {
    const V = piNums(stem)[0], r = rad(stem);
    if (V === undefined || r === null) return null;
    const h = (3 * V) / (r * r);
    return sp({
      given: [`V = ${kpi(V)}\\,${vu(u.len)}`, g("r", r, u.len)],
      asked: T("perpendicular height", "लंब ऊँचाई", "ਲੰਬ ਉਚਾਈ"),
      why: T("V = ⅓πr²h, so π cancels and h = 3V ÷ r².", "V = ⅓πr²h, इसलिए π कट जाता है और h = 3V ÷ r²।", "V = ⅓πr²h, ਇਸ ਲਈ π ਕੱਟ ਜਾਂਦਾ ਹੈ ਅਤੇ h = 3V ÷ r²।"),
      lines: [`h = \\frac{3V}{r^{2}} = \\frac{3 \\times ${f(V)}}{${f(sq(r))}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findConeSlantHeight: (_n, u, stem) => coneSlant(stem, u.len),
  findConeSurdSlantHeight: (_n, u, stem) => coneSlant(stem, u.len),
  findConeCurvedSurfaceArea: (_n, u, stem) => coneCsaSurd(stem, u.len),
  findConePiSurdCurvedSurfaceArea: (_n, u, stem) => coneCsaSurd(stem, u.len),
  findConeTotalSurfaceArea: (_n, u, stem) => {
    const d = rl(stem);
    if (!d) return null;
    const k = d.r * (d.r + d.l);
    return sp({
      given: [g("r", d.r, u.len), g("l", d.l, u.len)],
      asked: askTSA,
      why: T(
        "Total = curved part πrl + circular base πr² = πr(l + r).",
        "कुल = वक्र भाग πrl + गोल आधार πr² = πr(l + r)।",
        "ਕੁੱਲ = ਵਕਰ ਹਿੱਸਾ πrl + ਗੋਲ ਅਧਾਰ πr² = πr(l + r)।",
      ),
      lines: [`S_{t} = \\pi r(l + r) = \\pi \\times ${f(d.r)} \\times ${f(d.l + d.r)} = ${kpi(k)}\\,${au(u.len)}`],
      value: k * P,
    });
  },
  findConeRadiusFromVolume: (_n, u, stem) => coneRadiusFromVolume(stem, u.len),
  findConeSurdRadiusFromVolume: (_n, u, stem) => coneRadiusFromVolume(stem, u.len),
  findConeVolumePercentageChange: (_n, _u, stem) => volumeScaling(stem),
  findCylinderVolumePercentageChange: (_n, _u, stem) => volumeScaling(stem),
  findConeVolumeRatioFromDimensionRatios: (_n, _u, stem) => volumeRatio(stem),
  findCylinderVolumeRatioFromDimensionRatios: (_n, _u, stem) => volumeRatio(stem),
  findConeCurvedToTotalSurfaceRatio: (_n, _u, stem) => {
    const d = rl(stem);
    if (!d) return null;
    const x = ratioLine(d.l, d.r + d.l);
    return sp({
      given: [`r = ${f(d.r)},\\ l = ${f(d.l)}`],
      asked: askRatio,
      why: T(
        "CSA = πrl and TSA = πr(r + l). The πr cancels, leaving l : (r + l).",
        "वक्र क्षेत्रफल = πrl और कुल क्षेत्रफल = πr(r + l)। πr कट जाता है, बचता है l : (r + l)।",
        "ਵਕਰ ਖੇਤਰਫਲ = πrl ਅਤੇ ਕੁੱਲ ਖੇਤਰਫਲ = πr(r + l)। πr ਕੱਟ ਜਾਂਦਾ ਹੈ, ਬਚਦਾ ਹੈ l : (r + l)।",
      ),
      lines: [`S_{c} : S_{t} = l : (r + l) = ${x.tex}`],
      value: x.x,
    });
  },
  findCylinderCurvedToTotalSurfaceRatio: (_n, _u, stem) => {
    const d = rh(stem);
    if (!d) return null;
    const x = ratioLine(d.h, d.r + d.h);
    return sp({
      given: [`r = ${f(d.r)},\\ h = ${f(d.h)}`],
      asked: askRatio,
      why: T(
        "CSA = 2πrh and TSA = 2πr(r + h). The 2πr cancels, leaving h : (r + h).",
        "वक्र क्षेत्रफल = 2πrh और कुल क्षेत्रफल = 2πr(r + h)। 2πr कट जाता है, बचता है h : (r + h)।",
        "ਵਕਰ ਖੇਤਰਫਲ = 2πrh ਅਤੇ ਕੁੱਲ ਖੇਤਰਫਲ = 2πr(r + h)। 2πr ਕੱਟ ਜਾਂਦਾ ਹੈ, ਬਚਦਾ ਹੈ h : (r + h)।",
      ),
      lines: [`S_{c} : S_{t} = h : (r + h) = ${x.tex}`],
      value: x.x,
    });
  },
  findCylinderSurfaceCost: (_n, u, stem) => {
    const d = rh(stem), rate = rupees(stem);
    if (!d || rate === null || piOf(stem) !== 22 / 7) return null;
    const curved = has(stem, /curved surface/i) && !has(stem, /complete|closed/i);
    const S = curved ? (44 / 7) * d.r * d.h : (44 / 7) * d.r * (d.r + d.h);
    return sp({
      given: [g("r", d.r, u.len), g("h", d.h, u.len), `₹${f(rate)}\\ /\\ ${au(u.len)}`],
      asked: T("total cost", "कुल खर्च", "ਕੁੱਲ ਖਰਚ"),
      why: curved
        ? T("Only the curved part is covered: area 2πrh, then multiply by the rate.", "सिर्फ़ वक्र भाग ढकना है: क्षेत्रफल 2πrh, फिर दर से गुणा कीजिए।", "ਸਿਰਫ਼ ਵਕਰ ਹਿੱਸਾ ਢਕਣਾ ਹੈ: ਖੇਤਰਫਲ 2πrh, ਫਿਰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।")
        : T("The whole closed surface is covered: area 2πr(r + h), then multiply by the rate.", "पूरी बंद सतह ढकनी है: क्षेत्रफल 2πr(r + h), फिर दर से गुणा कीजिए।", "ਪੂਰੀ ਬੰਦ ਸਤ੍ਹਾ ਢਕਣੀ ਹੈ: ਖੇਤਰਫਲ 2πr(r + h), ਫਿਰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
      lines: [
        curved ? `S = 2\\pi r h = 2 \\times \\frac{22}{7} \\times ${f(d.r)} \\times ${f(d.h)} = ${f(S)}\\,${au(u.len)}` : `S = 2\\pi r(r + h) = 2 \\times \\frac{22}{7} \\times ${f(d.r)} \\times ${f(d.r + d.h)} = ${f(S)}\\,${au(u.len)}`,
        `\\text{§cost§} = ${f(S)} \\times ${f(rate)} = ₹${f(S * rate)}`,
      ],
      value: S * rate,
    });
  },
  findConeCanvasCost: (_n, u, stem) => {
    const d = rl(stem), rate = rupees(stem);
    if (!d || rate === null || piOf(stem) !== 3.14) return null;
    const S = 3.14 * d.r * d.l;
    return sp({
      given: [g("r", d.r, u.len), g("l", d.l, u.len), `₹${f(rate)}\\ /\\ ${au(u.len)}`, "\\pi = 3.14"],
      asked: T("cost of the curved canvas", "वक्र कैनवास का खर्च", "ਵਕਰ ਕੈਨਵਸ ਦਾ ਖਰਚ"),
      why: T("The tent cloth is the curved surface πrl; multiply its area by the rate.", "तंबू का कपड़ा वक्र सतह πrl है; उसके क्षेत्रफल को दर से गुणा कीजिए।", "ਤੰਬੂ ਦਾ ਕੱਪੜਾ ਵਕਰ ਸਤ੍ਹਾ πrl ਹੈ; ਉਸ ਦੇ ਖੇਤਰਫਲ ਨੂੰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
      lines: [`S = \\pi r l = 3.14 \\times ${f(d.r)} \\times ${f(d.l)} = ${f(Math.round(S * 1e4) / 1e4)}\\,${au(u.len)}`, `\\text{§cost§} = ${f(Math.round(S * 1e4) / 1e4)} \\times ${f(rate)} = ₹${f(Math.round(S * rate * 1e3) / 1e3)}`],
      value: S * rate,
    });
  },
  findCylinderHeightForEqualConeVolume: (_n, u, stem) => {
    const o = owners(stem);
    if (o.cone.length < 2 || o.cyl.length < 1) return null;
    const [R, H] = o.cone as [number, number];
    const r = o.cyl[0]!;
    const h = (R * R * H) / (3 * r * r);
    return sp({
      given: [`\\text{§cone§}:\\ R = ${f(R)},\\ H = ${f(H)}`, `\\text{§cyl§}:\\ r = ${f(r)}`],
      asked: T("height of the cylinder", "बेलन की ऊँचाई", "ਬੇਲਣ ਦੀ ਉਚਾਈ"),
      why: T("Equal volumes: ⅓πR²H = πr²h. π cancels, so h = R²H ÷ 3r².", "आयतन बराबर: ⅓πR²H = πr²h। π कट जाता है, इसलिए h = R²H ÷ 3r²।", "ਆਇਤਨ ਬਰਾਬਰ: ⅓πR²H = πr²h। π ਕੱਟ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ h = R²H ÷ 3r²।"),
      lines: [`h = \\frac{R^{2}H}{3r^{2}} = \\frac{${f(R * R)} \\times ${f(H)}}{3 \\times ${f(r * r)}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findConeHeightForEqualCylinderVolume: (_n, u, stem) => {
    const o = owners(stem);
    if (o.cyl.length < 2 || o.cone.length < 1) return null;
    const [r, h] = o.cyl as [number, number];
    const R = o.cone[0]!;
    const H = (3 * r * r * h) / (R * R);
    return sp({
      given: [`\\text{§cyl§}:\\ r = ${f(r)},\\ h = ${f(h)}`, `\\text{§cone§}:\\ R = ${f(R)}`],
      asked: T("height of the cone", "शंकु की ऊँचाई", "ਸ਼ੰਕੂ ਦੀ ਉਚਾਈ"),
      why: T("Equal volumes: ⅓πR²H = πr²h. π cancels, so H = 3r²h ÷ R².", "आयतन बराबर: ⅓πR²H = πr²h। π कट जाता है, इसलिए H = 3r²h ÷ R²।", "ਆਇਤਨ ਬਰਾਬਰ: ⅓πR²H = πr²h। π ਕੱਟ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ H = 3r²h ÷ R²।"),
      lines: [`H = \\frac{3r^{2}h}{R^{2}} = \\frac{3 \\times ${f(r * r)} \\times ${f(h)}}{${f(R * R)}} = ${f(H)}\\,${ln(u.len)}`],
      value: H,
    });
  },
  findRollerSweptArea: (_n, u, stem) => {
    const r = rad(stem), L = grab(stem, "length|long"), n = rollN(stem);
    if (r === null || L === null || n === null || piOf(stem) !== 22 / 7) return null;
    const A = (44 / 7) * r * L * n;
    return sp({
      given: [g("r", r, u.len), g("L", L, u.len), `n = ${f(n)}`],
      asked: T("area covered", "ढका गया क्षेत्रफल", "ਢਕਿਆ ਗਿਆ ਖੇਤਰਫਲ"),
      why: rollWhy,
      lines: [`A = n \\times 2\\pi r L = ${f(n)} \\times 2 \\times \\frac{22}{7} \\times ${f(r)} \\times ${f(L)} = ${f(A)}\\,${au(u.len)}`],
      value: A,
    });
  },
  findRollerRadiusFromSweptArea: (_n, u, stem) => {
    const A = swept(stem), L = grab(stem, "length|long"), n = rollN(stem);
    if (A === null || L === null || n === null || piOf(stem) !== 22 / 7) return null;
    const r = A / ((44 / 7) * L * n);
    return sp({
      given: [g("A", A, `${u.len}²`), g("L", L, u.len), `n = ${f(n)}`],
      asked: askR,
      why: rollWhy,
      lines: [`A = n \\times 2\\pi r L \\Rightarrow r = \\frac{${f(A)}}{${f(n)} \\times 2 \\times \\frac{22}{7} \\times ${f(L)}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    });
  },
  findRollerLengthFromSweptArea: (_n, u, stem) => {
    const A = swept(stem), r = rad(stem), n = rollN(stem);
    if (A === null || r === null || n === null || piOf(stem) !== 22 / 7) return null;
    const L = A / ((44 / 7) * r * n);
    return sp({
      given: [g("A", A, `${u.len}²`), g("r", r, u.len), `n = ${f(n)}`],
      asked: T("length of the roller", "रोलर की लंबाई", "ਰੋਲਰ ਦੀ ਲੰਬਾਈ"),
      why: rollWhy,
      lines: [`A = n \\times 2\\pi r L \\Rightarrow L = \\frac{${f(A)}}{${f(n)} \\times 2 \\times \\frac{22}{7} \\times ${f(r)}} = ${f(L)}\\,${ln(u.len)}`],
      value: L,
    });
  },
  findRollerRevolutionsFromSweptArea: (_n, u, stem) => {
    const A = swept(stem), r = rad(stem), L = grab(stem, "length|long");
    if (A === null || r === null || L === null || piOf(stem) !== 22 / 7) return null;
    const n = A / ((44 / 7) * r * L);
    return sp({
      given: [g("A", A, `${u.len}²`), g("r", r, u.len), g("L", L, u.len)],
      asked: T("number of revolutions", "चक्करों की संख्या", "ਚੱਕਰਾਂ ਦੀ ਗਿਣਤੀ"),
      why: T("In one turn, the roller covers a strip as long as its circumference and as wide as its length. Divide the total area by the area of this strip, 2πrL.", "एक चक्कर में रोलर जितनी पट्टी ढकता है, उसकी लंबाई रोलर की परिधि और चौड़ाई रोलर की लंबाई के बराबर होती है। कुल क्षेत्रफल को इस पट्टी के क्षेत्रफल 2πrL से भाग दें।", "ਇੱਕ ਚੱਕਰ ਵਿੱਚ ਰੋਲਰ ਜਿੰਨੀ ਪੱਟੀ ਢੱਕਦਾ ਹੈ, ਉਸ ਦੀ ਲੰਬਾਈ ਰੋਲਰ ਦੇ ਘੇਰੇ ਦੇ ਬਰਾਬਰ ਅਤੇ ਚੌੜਾਈ ਰੋਲਰ ਦੀ ਲੰਬਾਈ ਦੇ ਬਰਾਬਰ ਹੁੰਦੀ ਹੈ। ਕੁੱਲ ਖੇਤਰਫਲ ਨੂੰ ਇਸ ਪੱਟੀ ਦੇ ਖੇਤਰਫਲ 2πrL ਨਾਲ ਭਾਗ ਦਿਓ।"),
      lines: [`n = \\frac{A}{2\\pi r L} = \\frac{${f(A)}}{2 \\times \\frac{22}{7} \\times ${f(r)} \\times ${f(L)}} = ${f(n)}`],
      value: n,
    });
  },
  findCylinderConeVolumeRatio: (_n, _u, stem) => {
    const o = owners(stem);
    if (o.cyl.length < 2 || o.cone.length < 2) return null;
    const [r1, h1] = o.cyl as [number, number];
    const [r2, h2] = o.cone as [number, number];
    const x = ratioLine(3 * r1 * r1 * h1, r2 * r2 * h2);
    return sp({
      given: [`\\text{§cyl§}:\\ ${f(r1)},\\ ${f(h1)}`, `\\text{§cone§}:\\ ${f(r2)},\\ ${f(h2)}`],
      asked: askRatio,
      why: T("Cylinder πr²h, cone ⅓πR²H. π cancels; multiply by 3 to avoid the fraction.", "बेलन πr²h, शंकु ⅓πR²H। π कट जाता है; भिन्न हटाने के लिए 3 से गुणा कीजिए।", "ਬੇਲਣ πr²h, ਸ਼ੰਕੂ ⅓πR²H। π ਕੱਟ ਜਾਂਦਾ ਹੈ; ਭਿੰਨ ਹਟਾਉਣ ਲਈ 3 ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
      lines: [`V_{1} : V_{2} = 3r^{2}h : R^{2}H = ${f(3 * r1 * r1 * h1)} : ${f(r2 * r2 * h2)}`, x.tex],
      value: x.x,
    });
  },
  findCylinderRadiusFromRadiusHeightRatioAndVolume: (_n, u, stem) => {
    const q = ratioNums(stem), V = piNums(stem)[0];
    if (q.length < 2 || V === undefined) return null;
    const [a, b] = q as [number, number];
    const t = Math.cbrt(V / (a * a * b));
    const r = a * t;
    return sp({
      given: [`r : h = ${f(a)} : ${f(b)}`, `V = ${kpi(V)}\\,${vu(u.len)}`],
      asked: askR,
      why: T("Write r = ${a}t and h = ${b}t, put them in V = πr²h and solve for t.".replace("${a}", f(a)).replace("${b}", f(b)), `r = ${f(a)}t और h = ${f(b)}t लिखिए, V = πr²h में रखिए और t निकालिए।`, `r = ${f(a)}t ਅਤੇ h = ${f(b)}t ਲਿਖੋ, V = πr²h ਵਿੱਚ ਰੱਖੋ ਅਤੇ t ਕੱਢੋ।`),
      lines: [`\\pi (${f(a)}t)^{2} (${f(b)}t) = ${kpi(V)} \\Rightarrow t^{3} = \\frac{${f(V)}}{${f(a * a * b)}} = ${f(V / (a * a * b))} \\Rightarrow t = ${f(t)}`, `r = ${f(a)} \\times ${f(t)} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    });
  },
  findCylinderRadiusFromVolumeToCurvedAreaRatio: (_n, u, stem) => {
    const q = ratioNums(stem);
    if (q.length < 2) return null;
    const [a, b] = q as [number, number];
    const r = (2 * a) / b;
    return sp({
      given: [`V : S_{c} = ${f(a)} : ${f(b)}`],
      asked: askR,
      why: T("V ÷ CSA = πr²h ÷ 2πrh = r/2. So r is twice the ratio value.", "V ÷ वक्र क्षेत्रफल = πr²h ÷ 2πrh = r/2। इसलिए r अनुपात-मान का दुगुना है।", "V ÷ ਵਕਰ ਖੇਤਰਫਲ = πr²h ÷ 2πrh = r/2। ਇਸ ਲਈ r ਅਨੁਪਾਤ-ਮੁੱਲ ਦਾ ਦੁੱਗਣਾ ਹੈ।"),
      lines: [`\\frac{V}{S_{c}} = \\frac{r}{2} = \\frac{${f(a)}}{${f(b)}}`, `r = \\frac{2 \\times ${f(a)}}{${f(b)}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    });
  },
  findCylinderRadiusFromSurfaceRatioAndHeight: (_n, u, stem) => {
    const q = ratioNums(stem), h = hgt(stem);
    if (q.length < 2 || h === null) return null;
    const [a, b] = q as [number, number];
    const r = (h * (b - a)) / a;
    return sp({
      given: [`S_{c} : S_{t} = ${f(a)} : ${f(b)}`, g("h", h, u.len)],
      asked: askR,
      why: T("CSA : TSA = h : (r + h). Set h/(r + h) = ratio and solve for r.", "वक्र क्षेत्रफल : कुल क्षेत्रफल = h : (r + h)। h/(r + h) को अनुपात के बराबर रखकर r निकालिए।", "ਵਕਰ ਖੇਤਰਫਲ : ਕੁੱਲ ਖੇਤਰਫਲ = h : (r + h)। h/(r + h) ਨੂੰ ਅਨੁਪਾਤ ਦੇ ਬਰਾਬਰ ਰੱਖ ਕੇ r ਕੱਢੋ।"),
      lines: [`\\frac{h}{r + h} = \\frac{${f(a)}}{${f(b)}} \\Rightarrow r + h = \\frac{${f(h)} \\times ${f(b)}}{${f(a)}} = ${f(r + h)}`, `r = ${f(r + h)} - ${f(h)} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    });
  },
  findCylinderHeightFromSurfaceRatioAndRadius: (_n, u, stem) => {
    const q = ratioNums(stem), r = rad(stem);
    if (q.length < 2 || r === null) return null;
    const [a, b] = q as [number, number];
    const h = (r * a) / (b - a);
    return sp({
      given: [`S_{c} : S_{t} = ${f(a)} : ${f(b)}`, g("r", r, u.len)],
      asked: askH,
      why: T("CSA : TSA = h : (r + h). Cross-multiply and solve for h.", "वक्र क्षेत्रफल : कुल क्षेत्रफल = h : (r + h)। आड़ा गुणा करके h निकालिए।", "ਵਕਰ ਖੇਤਰਫਲ : ਕੁੱਲ ਖੇਤਰਫਲ = h : (r + h)। ਤਿਰਛਾ ਗੁਣਾ ਕਰਕੇ h ਕੱਢੋ।"),
      lines: [`${f(b)}h = ${f(a)}(r + h) \\Rightarrow ${f(b - a)}h = ${f(a)} \\times ${f(r)}`, `h = \\frac{${f(a * r)}}{${f(b - a)}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findConeRadiusFromCurvedSurfaceArea: (_n, u, stem) => {
    const C = piNums(stem)[0], l = slantOf(stem);
    if (C === undefined || l === null) return null;
    const r = C / l;
    return sp({
      given: [`S_{c} = ${kpi(C)}\\,${au(u.len)}`, g("l", l, u.len)],
      asked: askR,
      why: T("CSA = πrl, so π cancels and r = CSA ÷ l.", "वक्र क्षेत्रफल = πrl, इसलिए π कट जाता है और r = वक्र क्षेत्रफल ÷ l।", "ਵਕਰ ਖੇਤਰਫਲ = πrl, ਇਸ ਲਈ π ਕੱਟ ਜਾਂਦਾ ਹੈ ਅਤੇ r = ਵਕਰ ਖੇਤਰਫਲ ÷ l।"),
      lines: [`r = \\frac{${f(C)}}{${f(l)}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    });
  },
  findConeSlantHeightFromCurvedSurfaceArea: (_n, u, stem) => {
    const C = piNums(stem)[0], r = rad(stem);
    if (C === undefined || r === null) return null;
    const l = C / r;
    return sp({
      given: [`S_{c} = ${kpi(C)}\\,${au(u.len)}`, g("r", r, u.len)],
      asked: askL,
      why: T("CSA = πrl, so π cancels and l = CSA ÷ r.", "वक्र क्षेत्रफल = πrl, इसलिए π कट जाता है और l = वक्र क्षेत्रफल ÷ r।", "ਵਕਰ ਖੇਤਰਫਲ = πrl, ਇਸ ਲਈ π ਕੱਟ ਜਾਂਦਾ ਹੈ ਅਤੇ l = ਵਕਰ ਖੇਤਰਫਲ ÷ r।"),
      lines: [`l = \\frac{${f(C)}}{${f(r)}} = ${f(l)}\\,${ln(u.len)}`],
      value: l,
    });
  },
  findConeSlantHeightFromTotalSurfaceArea: (_n, u, stem) => {
    const S = piNums(stem)[0], r = rad(stem);
    if (S === undefined || r === null) return null;
    const l = S / r - r;
    return sp({
      given: [`S_{t} = ${kpi(S)}\\,${au(u.len)}`, g("r", r, u.len)],
      asked: askL,
      why: T("TSA = πr(r + l). Cancel π, divide by r to get r + l, then subtract r.", "कुल क्षेत्रफल = πr(r + l)। π कटने पर r से भाग देकर r + l पाइए, फिर r घटाइए।", "ਕੁੱਲ ਖੇਤਰਫਲ = πr(r + l)। π ਕੱਟਣ ਤੋਂ ਬਾਅਦ r ਨਾਲ ਭਾਗ ਕਰਕੇ r + l ਪਾਓ, ਫਿਰ r ਘਟਾਓ।"),
      lines: [`r + l = \\frac{${f(S)}}{${f(r)}} = ${f(S / r)}`, `l = ${f(S / r)} - ${f(r)} = ${f(l)}\\,${ln(u.len)}`],
      value: l,
    });
  },
  findConeRadiusFromTotalSurfaceArea: (_n, u, stem) => {
    const S = piNums(stem)[0], l = slantOf(stem);
    if (S === undefined || l === null) return null;
    const r = (-l + Math.sqrt(l * l + 4 * S)) / 2;
    return sp({
      given: [`S_{t} = ${kpi(S)}\\,${au(u.len)}`, g("l", l, u.len)],
      asked: askR,
      why: T("TSA = πr(r + l). Cancel π to get r(r + l), then find the r that fits.", "कुल क्षेत्रफल = πr(r + l)। π कटने पर r(r + l) बचता है; वह r ढूँढिए जो इसे पूरा करे।", "ਕੁੱਲ ਖੇਤਰਫਲ = πr(r + l)। π ਕੱਟਣ ਤੋਂ ਬਾਅਦ r(r + l) ਬਚਦਾ ਹੈ; ਉਹ r ਲੱਭੋ ਜੋ ਇਸ ਨੂੰ ਪੂਰਾ ਕਰੇ।"),
      lines: [`r(r + ${f(l)}) = ${f(S)} \\Rightarrow r = ${f(r)}\\,${ln(u.len)}\\quad (${f(r)} \\times ${f(r + l)} = ${f(r * (r + l))})`],
      value: r,
    });
  },
  findConeSlantHeightFromVolumeAndHeight: (_n, u, stem) => {
    const V = piNums(stem)[0], h = hgt(stem);
    if (V === undefined || h === null) return null;
    const r2 = (3 * V) / h;
    const l = Math.sqrt(r2 + h * h);
    return sp({
      given: [`V = ${kpi(V)}\\,${vu(u.len)}`, g("h", h, u.len)],
      asked: askL,
      why: T("First find r² from V = ⅓πr²h, then l² = r² + h².", "पहले V = ⅓πr²h से r² निकालिए, फिर l² = r² + h²।", "ਪਹਿਲਾਂ V = ⅓πr²h ਤੋਂ r² ਕੱਢੋ, ਫਿਰ l² = r² + h²।"),
      lines: [`r^{2} = \\frac{3V}{h} = \\frac{3 \\times ${f(V)}}{${f(h)}} = ${f(r2)}`, `l = \\sqrt{${f(r2)} + ${f(h * h)}} = \\sqrt{${f(r2 + h * h)}} = ${f(l)}\\,${ln(u.len)}`],
      value: l,
    });
  },
  findConeCurvedSurfaceAreaFromVolumeAndHeight: (_n, u, stem) => {
    const V = piNums(stem)[0], h = hgt(stem);
    if (V === undefined || h === null) return null;
    const r2 = (3 * V) / h;
    const r = Math.sqrt(r2);
    const l = Math.sqrt(r2 + h * h);
    if (!isInt(r) || !isInt(l)) return null;
    return sp({
      given: [`V = ${kpi(V)}\\,${vu(u.len)}`, g("h", h, u.len)],
      asked: askCSA,
      why: T("Find r from the volume, then l from the right triangle, then CSA = πrl.", "आयतन से r निकालिए, समकोण त्रिभुज से l, फिर वक्र क्षेत्रफल = πrl।", "ਆਇਤਨ ਤੋਂ r ਕੱਢੋ, ਸਮਕੋਣ ਤਿਕੋਣ ਤੋਂ l, ਫਿਰ ਵਕਰ ਖੇਤਰਫਲ = πrl।"),
      lines: [`r^{2} = \\frac{3V}{h} = ${f(r2)} \\Rightarrow r = ${f(r)}`, `l = \\sqrt{r^{2} + h^{2}} = \\sqrt{${f(r2 + h * h)}} = ${f(l)}`, `S_{c} = \\pi r l = ${kpi(r * l)}\\,${au(u.len)}`],
      value: r * l * P,
    });
  },
  findConeVolumeFromRadiusAndSlantHeight: (_n, u, stem) => {
    const d = rl(stem);
    if (!d) return null;
    const h = Math.sqrt(d.l * d.l - d.r * d.r);
    const k = (d.r * d.r * h) / 3;
    return sp({
      given: [g("r", d.r, u.len), g("l", d.l, u.len)],
      asked: askV,
      why: T("Get the height from l² = r² + h², then use V = ⅓πr²h.", "l² = r² + h² से ऊँचाई निकालिए, फिर V = ⅓πr²h लगाइए।", "l² = r² + h² ਤੋਂ ਉਚਾਈ ਕੱਢੋ, ਫਿਰ V = ⅓πr²h ਲਾਓ।"),
      lines: [`h = \\sqrt{${f(sq(d.l))} - ${f(sq(d.r))}} = ${f(h)}`, `V = \\frac{1}{3}\\pi r^{2} h = \\frac{1}{3}\\pi \\times ${f(sq(d.r))} \\times ${f(h)} = ${kpi(k)}\\,${vu(u.len)}`],
      value: k * P,
    });
  },
  findConeVolumeFromHeightAndSlantHeight: (_n, u, stem) => {
    const h = hgt(stem), l = slantOf(stem);
    if (h === null || l === null) return null;
    const r = Math.sqrt(l * l - h * h);
    const k = (r * r * h) / 3;
    return sp({
      given: [g("h", h, u.len), g("l", l, u.len)],
      asked: askV,
      why: T("Get the radius from l² = r² + h², then use V = ⅓πr²h.", "l² = r² + h² से त्रिज्या निकालिए, फिर V = ⅓πr²h लगाइए।", "l² = r² + h² ਤੋਂ ਅਰਧ-ਵਿਆਸ ਕੱਢੋ, ਫਿਰ V = ⅓πr²h ਲਾਓ।"),
      lines: [`r = \\sqrt{${f(sq(l))} - ${f(sq(h))}} = ${f(r)}`, `V = \\frac{1}{3}\\pi r^{2} h = \\frac{1}{3}\\pi \\times ${f(sq(r))} \\times ${f(h)} = ${kpi(k)}\\,${vu(u.len)}`],
      value: k * P,
    });
  },
  findConeVolumeFromCurvedSurfaceAreaAndRadius: (_n, u, stem) => {
    const C = piNums(stem)[0], r = rad(stem);
    if (C === undefined || r === null) return null;
    const l = C / r;
    const h = Math.sqrt(l * l - r * r);
    const k = (r * r * h) / 3;
    return sp({
      given: [`S_{c} = ${kpi(C)}\\,${au(u.len)}`, g("r", r, u.len)],
      asked: askV,
      why: T("CSA = πrl gives l; then the right triangle gives h; then V = ⅓πr²h.", "वक्र क्षेत्रफल = πrl से l मिलता है; समकोण त्रिभुज से h; फिर V = ⅓πr²h।", "ਵਕਰ ਖੇਤਰਫਲ = πrl ਤੋਂ l ਮਿਲਦਾ ਹੈ; ਸਮਕੋਣ ਤਿਕੋਣ ਤੋਂ h; ਫਿਰ V = ⅓πr²h।"),
      lines: [`l = \\frac{${f(C)}}{${f(r)}} = ${f(l)},\\quad h = \\sqrt{${f(sq(l))} - ${f(sq(r))}} = ${f(h)}`, `V = \\frac{1}{3}\\pi \\times ${f(sq(r))} \\times ${f(h)} = ${kpi(k)}\\,${vu(u.len)}`],
      value: k * P,
    });
  },
  findConeVolumeFromTotalSurfaceAreaAndRadius: (_n, u, stem) => {
    const S = piNums(stem)[0], r = rad(stem);
    if (S === undefined || r === null) return null;
    const l = S / r - r;
    const h = Math.sqrt(l * l - r * r);
    const k = (r * r * h) / 3;
    return sp({
      given: [`S_{t} = ${kpi(S)}\\,${au(u.len)}`, g("r", r, u.len)],
      asked: askV,
      why: T("TSA = πr(r + l) gives l; then the right triangle gives h; then V = ⅓πr²h.", "कुल क्षेत्रफल = πr(r + l) से l मिलता है; समकोण त्रिभुज से h; फिर V = ⅓πr²h।", "ਕੁੱਲ ਖੇਤਰਫਲ = πr(r + l) ਤੋਂ l ਮਿਲਦਾ ਹੈ; ਸਮਕੋਣ ਤਿਕੋਣ ਤੋਂ h; ਫਿਰ V = ⅓πr²h।"),
      lines: [`l = \\frac{${f(S)}}{${f(r)}} - ${f(r)} = ${f(l)},\\quad h = \\sqrt{${f(sq(l))} - ${f(sq(r))}} = ${f(h)}`, `V = \\frac{1}{3}\\pi \\times ${f(sq(r))} \\times ${f(h)} = ${kpi(k)}\\,${vu(u.len)}`],
      value: k * P,
    });
  },
  findCylinderVolumeFromCurvedSurfaceAreaAndRadius: (_n, u, stem) => {
    const C = piNums(stem)[0], r = rad(stem);
    if (C === undefined || r === null) return null;
    const h = C / (2 * r);
    const k = r * r * h;
    return sp({
      given: [`S_{c} = ${kpi(C)}\\,${au(u.len)}`, g("r", r, u.len)],
      asked: askV,
      why: T("CSA = 2πrh gives h; then V = πr²h.", "वक्र क्षेत्रफल = 2πrh से h मिलता है; फिर V = πr²h।", "ਵਕਰ ਖੇਤਰਫਲ = 2πrh ਤੋਂ h ਮਿਲਦਾ ਹੈ; ਫਿਰ V = πr²h।"),
      lines: [`h = \\frac{${f(C)}}{2 \\times ${f(r)}} = ${f(h)}`, `V = \\pi r^{2} h = \\pi \\times ${f(sq(r))} \\times ${f(h)} = ${kpi(k)}\\,${vu(u.len)}`],
      value: k * P,
    });
  },
  findCylinderVolumeFromTotalSurfaceAreaAndRadius: (_n, u, stem) => {
    const S = piNums(stem)[0], r = rad(stem);
    if (S === undefined || r === null) return null;
    const h = S / (2 * r) - r;
    const k = r * r * h;
    return sp({
      given: [`S_{t} = ${kpi(S)}\\,${au(u.len)}`, g("r", r, u.len)],
      asked: askV,
      why: T("TSA = 2πr(r + h) gives h; then V = πr²h.", "कुल क्षेत्रफल = 2πr(r + h) से h मिलता है; फिर V = πr²h।", "ਕੁੱਲ ਖੇਤਰਫਲ = 2πr(r + h) ਤੋਂ h ਮਿਲਦਾ ਹੈ; ਫਿਰ V = πr²h।"),
      lines: [`h = \\frac{${f(S)}}{2 \\times ${f(r)}} - ${f(r)} = ${f(h)}`, `V = \\pi \\times ${f(sq(r))} \\times ${f(h)} = ${kpi(k)}\\,${vu(u.len)}`],
      value: k * P,
    });
  },
  findCylinderRadiusFromTotalMinusCurvedSurfaceArea: (_n, u, stem) => {
    const D = piNums(stem)[0];
    if (D === undefined) return null;
    const r = Math.sqrt(D / 2);
    return sp({
      given: [`S_{t} - S_{c} = ${kpi(D)}\\,${au(u.len)}`],
      asked: askR,
      why: T("TSA − CSA is just the two circular ends: 2πr².", "कुल क्षेत्रफल − वक्र क्षेत्रफल सिर्फ़ दोनों गोल सिरे हैं: 2πr²।", "ਕੁੱਲ ਖੇਤਰਫਲ − ਵਕਰ ਖੇਤਰਫਲ ਸਿਰਫ਼ ਦੋਵੇਂ ਗੋਲ ਸਿਰੇ ਹਨ: 2πr²।"),
      lines: [`2\\pi r^{2} = ${kpi(D)} \\Rightarrow r^{2} = ${f(D / 2)}`, `r = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    });
  },
  findCylinderVolumeFromCurvedAndTotalSurfaceAreas: (_n, u, stem) => {
    const p = csaTsa(stem);
    if (!p) return null;
    const [C, S] = p;
    const r = Math.sqrt((S - C) / 2);
    const h = C / (2 * r);
    const k = r * r * h;
    return sp({
      given: [`S_{c} = ${kpi(C)}`, `S_{t} = ${kpi(S)}`],
      asked: askV,
      why: T("TSA − CSA = 2πr² gives r; CSA = 2πrh then gives h; finally V = πr²h.", "कुल क्षेत्रफल − वक्र क्षेत्रफल = 2πr² से r मिलता है; फिर वक्र क्षेत्रफल = 2πrh से h; अंत में V = πr²h।", "ਕੁੱਲ ਖੇਤਰਫਲ − ਵਕਰ ਖੇਤਰਫਲ = 2πr² ਤੋਂ r ਮਿਲਦਾ ਹੈ; ਫਿਰ ਵਕਰ ਖੇਤਰਫਲ = 2πrh ਤੋਂ h; ਅਖ਼ੀਰ ਵਿੱਚ V = πr²h।"),
      lines: [`2\\pi r^{2} = ${kpi(S - C)} \\Rightarrow r = ${f(r)}`, `h = \\frac{${f(C)}}{2 \\times ${f(r)}} = ${f(h)}`, `V = \\pi r^{2} h = ${kpi(k)}\\,${vu(u.len)}`],
      value: k * P,
    });
  },
  findConeHeightFromCurvedAndTotalSurfaceAreas: (_n, u, stem) => {
    const p = csaTsa(stem);
    if (!p) return null;
    const [C, S] = p;
    const r = Math.sqrt(S - C);
    const l = C / r;
    const h = Math.sqrt(l * l - r * r);
    return sp({
      given: [`S_{c} = ${kpi(C)}`, `S_{t} = ${kpi(S)}`],
      asked: T("perpendicular height", "लंब ऊँचाई", "ਲੰਬ ਉਚਾਈ"),
      why: T("TSA − CSA is the base, πr². That gives r; CSA = πrl gives l; then h from the right triangle.", "कुल क्षेत्रफल − वक्र क्षेत्रफल आधार πr² है। इससे r मिलता है; वक्र क्षेत्रफल = πrl से l; फिर समकोण त्रिभुज से h।", "ਕੁੱਲ ਖੇਤਰਫਲ − ਵਕਰ ਖੇਤਰਫਲ ਅਧਾਰ πr² ਹੈ। ਇਸ ਤੋਂ r ਮਿਲਦਾ ਹੈ; ਵਕਰ ਖੇਤਰਫਲ = πrl ਤੋਂ l; ਫਿਰ ਸਮਕੋਣ ਤਿਕੋਣ ਤੋਂ h।"),
      lines: [`\\pi r^{2} = ${kpi(S - C)} \\Rightarrow r = ${f(r)}`, `l = \\frac{${f(C)}}{${f(r)}} = ${f(l)}`, `h = \\sqrt{${f(sq(l))} - ${f(sq(r))}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findMinimumSurfaceCylinderHeightFromVolume: (_n, u, stem) => {
    const V = piNums(stem)[0];
    if (V === undefined) return null;
    const r = Math.cbrt(V / 2);
    return sp({
      given: [`V = ${kpi(V)}\\,${vu(u.len)}`],
      asked: askH,
      why: T("For a fixed volume, a closed cylinder uses the least material when h = 2r. Put that in V = πr²h.", "तय आयतन में बंद बेलन कम से कम सामग्री तब लेता है जब h = 2r हो। इसे V = πr²h में रखिए।", "ਤੈਅ ਆਇਤਨ ਵਿੱਚ ਬੰਦ ਬੇਲਣ ਸਭ ਤੋਂ ਘੱਟ ਸਮੱਗਰੀ ਉਦੋਂ ਲੈਂਦਾ ਹੈ ਜਦੋਂ h = 2r ਹੋਵੇ। ਇਸ ਨੂੰ V = πr²h ਵਿੱਚ ਰੱਖੋ।"),
      lines: [`\\pi r^{2}(2r) = ${kpi(V)} \\Rightarrow r^{3} = ${f(V / 2)} \\Rightarrow r = ${f(r)}`, `h = 2r = ${f(2 * r)}\\,${ln(u.len)}`],
      value: 2 * r,
    });
  },
  findConicalTentClothLength: (_n, u, stem) => {
    const r = rad(stem), h = hgt(stem), w = grab(stem, "wide|width");
    if (r === null || h === null || w === null || piOf(stem) !== 22 / 7) return null;
    const l = Math.sqrt(r * r + h * h);
    const A = (22 / 7) * r * l;
    const len = A / w;
    return sp({
      given: [g("r", r, u.len), g("h", h, u.len), g("w", w, u.len)],
      asked: T("length of the cloth", "कपड़े की लंबाई", "ਕੱਪੜੇ ਦੀ ਲੰਬਾਈ"),
      why: T("Only the curved surface needs cloth. Find the slant height and use πrl to get the cloth area. Divide this area by the width of the roll to find its length.", "तंबू के लिए केवल वक्र सतह को ढकना है। पहले तिरछी ऊँचाई निकालें और फिर πrl से कपड़े का क्षेत्रफल निकालें। इस क्षेत्रफल को कपड़े की चौड़ाई से भाग देने पर उसकी लंबाई मिलेगी।", "ਤੰਬੂ ਦੀ ਸਿਰਫ਼ ਵਕਰ ਸਤ੍ਹਾ ਢੱਕਣੀ ਹੈ। ਪਹਿਲਾਂ ਤਿਰਛੀ ਉਚਾਈ ਕੱਢੋ ਤੇ ਫਿਰ πrl ਨਾਲ ਕੱਪੜੇ ਦਾ ਖੇਤਰਫਲ ਕੱਢੋ। ਇਸ ਖੇਤਰਫਲ ਨੂੰ ਕੱਪੜੇ ਦੀ ਚੌੜਾਈ ਨਾਲ ਭਾਗ ਦੇਣ ਤੋਂ ਲੰਬਾਈ ਮਿਲੇਗੀ।"),
      lines: [`l = \\sqrt{${f(sq(r))} + ${f(sq(h))}} = ${f(l)}`, `A = \\pi r l = \\frac{22}{7} \\times ${f(r)} \\times ${f(l)} = ${f(A)}\\,${au(u.len)}`, `\\text{§clothLength§} = \\frac{A}{w} = \\frac{${f(A)}}{${f(w)}} = ${f(len)}\\,${ln(u.len)}`],
      value: len,
    });
  },
  findConicalTentHeightFromFloorAreaAndAir: (_n, u, stem) => {
    const a = /(\d+(?:\.\d+)?)\s*m²/.exec(stem), v = /(\d+(?:\.\d+)?)\s*m³/.exec(stem);
    if (!a || !v) return null;
    const A = Number(a[1]), V = Number(v[1]);
    const h = (3 * V) / A;
    return sp({
      given: [`\\text{§floor§} = ${f(A)}\\,${au("m")}`, `\\text{§air§} = ${f(V)}\\,${vu("m")}`],
      asked: T("height of the tent", "तंबू की ऊँचाई", "ਤੰਬੂ ਦੀ ਉਚਾਈ"),
      why: T("The volume of a cone is one third of its base area times its height. Both the air volume and the floor area are given per person, so use those values directly. Multiply the air volume by 3 and divide by the floor area.", "शंकु का आयतन आधार के क्षेत्रफल और ऊँचाई के गुणनफल का एक तिहाई है। हवा और फर्श की जगह दोनों प्रति व्यक्ति दी गई हैं। इसलिए एक व्यक्ति के लिए हवा के आयतन को 3 से गुणा करके उसके हिस्से के फर्श के क्षेत्रफल से भाग दें।", "ਸ਼ੰਕੂ ਦਾ ਆਇਤਨ ਆਧਾਰ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਉਚਾਈ ਦੇ ਗੁਣਨਫਲ ਦਾ ਤੀਜਾ ਹਿੱਸਾ ਹੁੰਦਾ ਹੈ। ਹਵਾ ਅਤੇ ਫਰਸ਼ ਦੀ ਥਾਂ ਦੋਵੇਂ ਪ੍ਰਤੀ ਵਿਅਕਤੀ ਦਿੱਤੀਆਂ ਹਨ। ਇਸ ਲਈ ਇੱਕ ਵਿਅਕਤੀ ਲਈ ਹਵਾ ਦੇ ਆਇਤਨ ਨੂੰ 3 ਨਾਲ ਗੁਣਾ ਕਰ ਕੇ ਉਸ ਦੇ ਹਿੱਸੇ ਦੇ ਫਰਸ਼ ਦੇ ਖੇਤਰਫਲ ਨਾਲ ਭਾਗ ਦਿਓ।"),
      lines: [`\\frac{1}{3} \\times \\text{§base§} \\times h = \\text{§air§} \\Rightarrow h = \\frac{3 \\times ${f(V)}}{${f(A)}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findSimilarConeVolumeFractionFromHeightFraction: (_n, _u, stem) => {
    const fr = /(\d+)\/(\d+)/.exec(stem) ?? /(\d+):(\d+)/.exec(stem);
    if (!fr) return null;
    const p = Number(fr[1]), q = Number(fr[2]);
    return sp({
      given: [`h_{1} : h_{2} = ${f(p)} : ${f(q)}`],
      asked: T("ratio of volumes", "आयतनों का अनुपात", "ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ"),
      why: T("The smaller cone is similar to the big one, so volumes are in the ratio of the cubes of the heights.", "छोटा शंकु बड़े के समरूप है, इसलिए आयतन ऊँचाइयों के घनों के अनुपात में होते हैं।", "ਛੋਟਾ ਸ਼ੰਕੂ ਵੱਡੇ ਦੇ ਸਮਰੂਪ ਹੈ, ਇਸ ਲਈ ਆਇਤਨ ਉਚਾਈਆਂ ਦੇ ਘਣਾਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦੇ ਹਨ।"),
      lines: [`V_{1} : V_{2} = ${f(p)}^{3} : ${f(q)}^{3} = ${f(p ** 3)} : ${f(q ** 3)}`],
      value: p ** 3,
    });
  },
  findConeHeightFromSemicircularSector: (_n, u, stem) => {
    const R = rad(stem);
    if (R === null) return null;
    const h = (R / 2) * Math.sqrt(3);
    return sp({
      given: [g("R", R, u.len)],
      asked: T("height of the cone", "शंकु की ऊँचाई", "ਸ਼ੰਕੂ ਦੀ ਉਚਾਈ"),
      why: T("The semicircle's radius becomes the slant height l = R. Its curved edge πR becomes the base circumference 2πr, so r = R/2. Then use the right triangle.", "अर्धवृत्त की त्रिज्या तिर्यक ऊँचाई l = R बन जाती है। उसका वक्र किनारा πR आधार की परिधि 2πr बनता है, इसलिए r = R/2। फिर समकोण त्रिभुज लगाइए।", "ਅਰਧ-ਚੱਕਰ ਦਾ ਅਰਧ-ਵਿਆਸ ਤਿਰਛੀ ਉਚਾਈ l = R ਬਣ ਜਾਂਦਾ ਹੈ। ਉਸ ਦਾ ਵਕਰ ਕਿਨਾਰਾ πR ਅਧਾਰ ਦਾ ਘੇਰਾ 2πr ਬਣਦਾ ਹੈ, ਇਸ ਲਈ r = R/2। ਫਿਰ ਸਮਕੋਣ ਤਿਕੋਣ ਲਾਓ।"),
      lines: [`2\\pi r = \\pi R \\Rightarrow r = \\frac{R}{2} = ${f(R / 2)}`, `h = \\sqrt{l^{2} - r^{2}} = \\sqrt{${f(sq(R))} - ${f(sq(R / 2))}} = ${f(R / 2)}\\sqrt{3}\\,${ln(u.len)}`],
      value: h,
    });
  },
  findCylinderRollingOrientationVolumeRatio: (n, _u, stem) => {
    const nums = n.filter((x) => x > 0);
    if (nums.length < 2) return null;
    const [a, b] = nums.slice(0, 2) as [number, number];
    void stem;
    const x = ratioLine(a, b);
    return sp({
      given: [`${f(a)} \\times ${f(b)}`],
      asked: askRatio,
      why: T("The side that wraps around the base becomes its circumference. The other side becomes the height. Since the radius is the circumference divided by 2π, compare the square of each circumference multiplied by its height.", "कागज़ की एक भुजा आधार की परिधि बनती है और दूसरी बेलन की ऊँचाई। आयतन πr²h में त्रिज्या का वर्ग आता है। इसलिए दोनों आयतनों की तुलना करते समय परिधि का वर्ग लेकर उसे ऊँचाई से गुणा करें।", "ਕਾਗਜ਼ ਦੀ ਇੱਕ ਭੁਜਾ ਆਧਾਰ ਦਾ ਘੇਰਾ ਬਣਦੀ ਹੈ ਤੇ ਦੂਜੀ ਬੇਲਣ ਦੀ ਉਚਾਈ। ਆਇਤਨ πr²h ਵਿੱਚ ਅਰਧ-ਵਿਆਸ ਦਾ ਵਰਗ ਆਉਂਦਾ ਹੈ। ਇਸ ਲਈ ਦੋਵੇਂ ਆਇਤਨਾਂ ਦੀ ਤੁਲਨਾ ਕਰਨ ਲਈ ਘੇਰੇ ਦੇ ਵਰਗ ਨੂੰ ਉਚਾਈ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
      lines: [
        `r = \\frac{C}{2\\pi} \\Rightarrow V = \\frac{C^{2}h}{4\\pi}`,
        `V_{1} : V_{2} = ${f(a)}^{2} \\times ${f(b)} : ${f(b)}^{2} \\times ${f(a)} = ${x.tex}`,
      ],
      value: x.x,
    });
  },
  findCylinderConeTotalSurfaceAreaRatioForEqualBaseHeight: (_n, u, stem) => {
    const r = rad(stem), h = hgt(stem);
    if (r === null || h === null) return null;
    const l = Math.sqrt(r * r + h * h);
    const x = ratioLine(2 * (r + h), r + l);
    return sp({
      given: [g("r", r, u.len), g("h", h, u.len)],
      asked: askRatio,
      why: T("Cylinder: 2πr(r + h). Cone: πr(r + l), with l from the right triangle. Cancel πr.", "बेलन: 2πr(r + h)। शंकु: πr(r + l), जहाँ l समकोण त्रिभुज से। πr काट दीजिए।", "ਬੇਲਣ: 2πr(r + h)। ਸ਼ੰਕੂ: πr(r + l), ਜਿੱਥੇ l ਸਮਕੋਣ ਤਿਕੋਣ ਤੋਂ। πr ਕੱਟ ਦਿਓ।"),
      lines: [`l = \\sqrt{${f(sq(r))} + ${f(sq(h))}} = ${f(l)}`, `S_{t}_{1} : S_{t}_{2} = 2(r + h) : (r + l) = ${x.tex}`],
      value: x.x,
    });
  },
  findConeCurvedAreaRatioFromRadiusAndSlantRatios: (n, _u, stem) => {
    const q = ratioNums(stem);
    if (q.length < 4) return null;
    void n;
    const [r1, r2, l1, l2] = q as [number, number, number, number];
    const x = ratioLine(r1 * l1, r2 * l2);
    return sp({
      given: [`r_{1} : r_{2} = ${f(r1)} : ${f(r2)}`, `l_{1} : l_{2} = ${f(l1)} : ${f(l2)}`],
      asked: askRatio,
      why: T("CSA = πrl, so the ratio is the product of the radius ratio and slant ratio.", "वक्र क्षेत्रफल = πrl, इसलिए अनुपात त्रिज्या-अनुपात और तिर्यक-अनुपात का गुणनफल है।", "ਵਕਰ ਖੇਤਰਫਲ = πrl, ਇਸ ਲਈ ਅਨੁਪਾਤ ਅਰਧ-ਵਿਆਸ-ਅਨੁਪਾਤ ਅਤੇ ਤਿਰਛੀ-ਅਨੁਪਾਤ ਦਾ ਗੁਣਨਫਲ ਹੈ।"),
      lines: [`S_{c}_{1} : S_{c}_{2} = r_{1}l_{1} : r_{2}l_{2} = ${f(r1 * l1)} : ${f(r2 * l2)} = ${f(x.x)} : ${f(x.y)}`],
      value: x.x,
    });
  },
  findConeHeightRatioFromVolumeAndRadiusRatios: (_n, _u, stem) => {
    const q = ratioNums(stem);
    if (q.length < 4) return null;
    const [v1, v2, r1, r2] = q as [number, number, number, number];
    const x = ratioLine(v1 * r2 * r2, v2 * r1 * r1);
    return sp({
      given: [`V_{1} : V_{2} = ${f(v1)} : ${f(v2)}`, `r_{1} : r_{2} = ${f(r1)} : ${f(r2)}`],
      asked: T("ratio of heights", "ऊँचाइयों का अनुपात", "ਉਚਾਈਆਂ ਦਾ ਅਨੁਪਾਤ"),
      why: T("V = ⅓πr²h, so h ∝ V ÷ r². Divide the volume ratio by the square of the radius ratio.", "V = ⅓πr²h, इसलिए h ∝ V ÷ r²। आयतन-अनुपात को त्रिज्या-अनुपात के वर्ग से भाग दीजिए।", "V = ⅓πr²h, ਇਸ ਲਈ h ∝ V ÷ r²। ਆਇਤਨ-ਅਨੁਪਾਤ ਨੂੰ ਅਰਧ-ਵਿਆਸ-ਅਨੁਪਾਤ ਦੇ ਵਰਗ ਨਾਲ ਭਾਗ ਕਰੋ।"),
      lines: [`\\frac{h_{1}}{h_{2}} = \\frac{V_{1}}{V_{2}} \\times \\frac{r_{2}^{2}}{r_{1}^{2}} = \\frac{${f(v1)} \\times ${f(r2 * r2)}}{${f(v2)} \\times ${f(r1 * r1)}}`, `h_{1} : h_{2} = ${f(v1 * r2 * r2)} : ${f(v2 * r1 * r1)} = ${f(x.x)} : ${f(x.y)}`],
      value: x.x,
    });
  },
};

function cylRadiusFromVolume(stem: string, len: string): Spec | null {
  const V = piNums(stem)[0], h = hgt(stem);
  if (V === undefined || h === null) return null;
  const r2 = V / h;
  return sp({
    given: [`V = ${kpi(V)}\\,${vu(len)}`, g("h", h, len)],
    asked: askR,
    why: T("V = πr²h, so π cancels and r² = V ÷ h. Take the square root.", "V = πr²h, इसलिए π कट जाता है और r² = V ÷ h। वर्गमूल लीजिए।", "V = πr²h, ਇਸ ਲਈ π ਕੱਟ ਜਾਂਦਾ ਹੈ ਅਤੇ r² = V ÷ h। ਵਰਗਮੂਲ ਲਓ।"),
    lines: [`r^{2} = \\frac{${f(V)}}{${f(h)}} = ${f(r2)} \\Rightarrow r = ${rootTex(r2)}\\,${ln(len)}`],
    value: Math.sqrt(r2),
  });
}
function coneRadiusFromVolume(stem: string, len: string): Spec | null {
  const V = piNums(stem)[0], h = hgt(stem);
  if (V === undefined || h === null) return null;
  const r2 = (3 * V) / h;
  return sp({
    given: [`V = ${kpi(V)}\\,${vu(len)}`, g("h", h, len)],
    asked: askR,
    why: T("V = ⅓πr²h, so π cancels and r² = 3V ÷ h. Take the square root.", "V = ⅓πr²h, इसलिए π कट जाता है और r² = 3V ÷ h। वर्गमूल लीजिए।", "V = ⅓πr²h, ਇਸ ਲਈ π ਕੱਟ ਜਾਂਦਾ ਹੈ ਅਤੇ r² = 3V ÷ h। ਵਰਗਮੂਲ ਲਓ।"),
    lines: [`r^{2} = \\frac{3 \\times ${f(V)}}{${f(h)}} = ${f(r2)} \\Rightarrow r = ${rootTex(r2)}\\,${ln(len)}`],
    value: Math.sqrt(r2),
  });
}
function coneSlant(stem: string, len: string): Spec | null {
  const d = rh(stem);
  if (!d) return null;
  const s = d.r * d.r + d.h * d.h;
  return sp({
    given: [g("r", d.r, len), g("h", d.h, len)],
    asked: askL,
    why: WHY_SLANT,
    lines: [`l = \\sqrt{r^{2} + h^{2}} = \\sqrt{${f(sq(d.r))} + ${f(sq(d.h))}} = \\sqrt{${f(s)}} = ${rootTex(s)}\\,${ln(len)}`],
    value: Math.sqrt(s),
  });
}
function coneCsaSurd(stem: string, len: string): Spec | null {
  const d = rh(stem);
  if (!d) return null;
  const s = d.r * d.r + d.h * d.h;
  const l = Math.sqrt(s);
  return sp({
    given: [g("r", d.r, len), g("h", d.h, len)],
    asked: askCSA,
    why: T("Find l from the right triangle, then CSA = πrl. Leave π and the root as they are.", "समकोण त्रिभुज से l निकालिए, फिर वक्र क्षेत्रफल = πrl। π और मूल को वैसा ही रहने दीजिए।", "ਸਮਕੋਣ ਤਿਕੋਣ ਤੋਂ l ਕੱਢੋ, ਫਿਰ ਵਕਰ ਖੇਤਰਫਲ = πrl। π ਅਤੇ ਮੂਲ ਨੂੰ ਉਂਝ ਹੀ ਰਹਿਣ ਦਿਓ।"),
    lines: [`l = \\sqrt{${f(sq(d.r))} + ${f(sq(d.h))}} = ${rootTex(s)}`, `S_{c} = \\pi r l = ${isInt(l) ? kpi(d.r * l) : `${f(d.r)}\\pi${rootTex(s)}`}\\,${au(len)}`],
    value: d.r * l * P,
  });
}
function volumeScaling(stem: string): Spec | null {
  const fs = factors(stem), tx = factorTexts(stem);
  if (fs.length < 2) return null;
  const [p, q] = fs as [number, number];
  const ratio = p * p * q;
  const last = [...stem.matchAll(/increase|decrease/gi)].pop()?.[0]?.toLowerCase();
  if (!last) return null;
  const pct = (last === "increase" ? ratio - 1 : 1 - ratio) * 100;
  return sp({
    given: [`r \\to ${tx[0]} \\times r`, `h \\to ${tx[1]} \\times h`],
    asked: T("percentage change in volume", "आयतन में प्रतिशत परिवर्तन", "ਆਇਤਨ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਬਦਲਾਅ"),
    why: T("The base area changes with the square of the radius. Square the radius multiplier, then multiply by the height multiplier. Compare this result with 1 to find the percentage change.",
      "आधार का क्षेत्रफल त्रिज्या के वर्ग के अनुसार बदलता है। त्रिज्या जितनी गुना हुई है, उसका वर्ग लेकर ऊँचाई के गुणक से गुणा करें। अब 1 से अंतर निकालकर 100 से गुणा करें।",
      "ਆਧਾਰ ਦਾ ਖੇਤਰਫਲ ਅਰਧ-ਵਿਆਸ ਦੇ ਵਰਗ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ। ਅਰਧ-ਵਿਆਸ ਜਿੰਨੇ ਗੁਣਾ ਹੋਇਆ ਹੈ, ਉਸ ਦਾ ਵਰਗ ਕੱਢ ਕੇ ਉਚਾਈ ਦੇ ਗੁਣਕ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਫਿਰ 1 ਨਾਲੋਂ ਫ਼ਰਕ ਕੱਢ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
    lines: [`\\frac{V'}{V} = (${tx[0]})^{2} \\times ${tx[1]} = ${f(Math.round(ratio * 1e6) / 1e6)}`, `\\text{§change§} = |${f(Math.round(ratio * 1e6) / 1e6)} - 1| \\times 100 = ${f(Math.round(pct * 1e4) / 1e4)}\\%`],
    value: pct,
  });
}
function volumeRatio(stem: string): Spec | null {
  const q = ratioNums(stem);
  if (q.length < 4) return null;
  const [r1, r2, h1, h2] = q as [number, number, number, number];
  const x = ratioLine(r1 * r1 * h1, r2 * r2 * h2);
  return sp({
    given: [`r_{1} : r_{2} = ${f(r1)} : ${f(r2)}`, `h_{1} : h_{2} = ${f(h1)} : ${f(h2)}`],
    asked: T("ratio of volumes", "आयतनों का अनुपात", "ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ"),
    why: T("V is proportional to r²h (the ⅓ and π are common), so V₁ : V₂ = r₁²h₁ : r₂²h₂.", "V, r²h के समानुपाती है (⅓ और π दोनों में समान हैं), इसलिए V₁ : V₂ = r₁²h₁ : r₂²h₂।", "V, r²h ਦੇ ਸਮਾਨੁਪਾਤੀ ਹੈ (⅓ ਅਤੇ π ਦੋਵਾਂ ਵਿੱਚ ਇੱਕੋ ਹਨ), ਇਸ ਲਈ V₁ : V₂ = r₁²h₁ : r₂²h₂।"),
    lines: [`V_{1} : V_{2} = r_{1}^{2}h_{1} : r_{2}^{2}h_{2} = ${f(r1 * r1 * h1)} : ${f(r2 * r2 * h2)} = ${f(x.x)} : ${f(x.y)}`],
    value: x.x,
  });
}
const rollWhy = T(
  "Each revolution covers a strip as long as the roller's circumference 2πr and as wide as its length L. So area = n × 2πrL.",
  "हर चक्कर में रोलर की परिधि 2πr जितनी लंबी और लंबाई L जितनी चौड़ी पट्टी ढकती है। इसलिए क्षेत्रफल = n × 2πrL।",
  "ਹਰ ਚੱਕਰ ਵਿੱਚ ਰੋਲਰ ਦੇ ਘੇਰੇ 2πr ਜਿੰਨੀ ਲੰਬੀ ਅਤੇ ਲੰਬਾਈ L ਜਿੰਨੀ ਚੌੜੀ ਪੱਟੀ ਢਕਦੀ ਹੈ। ਇਸ ਲਈ ਖੇਤਰਫਲ = n × 2πrL।",
);
export function swept(stem: string): number | null {
  const m = /(\d+(?:\.\d+)?)\s*(?:cm|m)²/.exec(stem);
  return m ? Number(m[1]) : null;
}
export function rollN(stem: string): number | null {
  const m = /(\d+)\s*(?:complete\s+)?(?:turns|revolutions)/i.exec(stem);
  return m ? Number(m[1]) : null;
}
void gcd;
void has;
void ln;
