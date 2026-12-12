import { T, g, type L3, type ModeFn, type Spec } from "./native-steps-core";
import { au, piOf, ptex, sh, val, vu, withPi } from "./modes-cp009";
import { lens } from "./modes-cp011b";

// MEN-CP-013: composite solids, inscribed solids, tanks and water level.
const sp = (x: Spec): Spec => x;
const NUMS = "(\\d+(?:\\.\\d+)?)";
const pt = (p: number | null) => ptex(p);
const first = (s: string, re: RegExp) => { const m = re.exec(s); return m ? Number(m[1]) : null; };
const LN = (s: string) => lens(s).map((x) => ({ ...x, v: x.v }));
const unitOf = (s: string) => /\d\s*(cm|m)\b/.exec(s)?.[1] ?? "cm";

const NOTE_PI = (p: number | null) => (p === null ? [] : [`\\pi = ${pt(p)}`]);

function composite(): ModeFn {
  return (_n, _u, s) => {
    const x = LN(s); if (x.length < 2) return null;
    const p = piOf(s); const un = x[0]!.u;
    const r = x[0]!.v;
    const ends = /attached at each end|hemispherical ends|hemisphere at each end/.test(s);
    const coneHemi = /cone/.test(s) && /hemisphere/.test(s);
    const total = /total height/.test(s);
    let k: number, lines: string[], given: string[], why: L3;
    if (ends) {
      const L = x[1]!.v;
      k = r * r * L + (4 / 3) * r ** 3;
      given = [g("r", r, un), g("L", L, un)];
      why = T("The capsule is a cylinder plus two hemispheres (together one full sphere): V = πr²L + (4/3)πr³.", "कैप्सूल एक बेलन और दो अर्धगोलों (मिलकर एक पूरा गोला) से बना है: V = πr²L + (4/3)πr³।", "ਕੈਪਸੂਲ ਇੱਕ ਬੇਲਣ ਅਤੇ ਦੋ ਅਰਧ-ਗੋਲਿਆਂ (ਮਿਲ ਕੇ ਇੱਕ ਪੂਰਾ ਗੋਲਾ) ਤੋਂ ਬਣਿਆ ਹੈ: V = πr²L + (4/3)πr³।");
      lines = [`V = \\pi r^{2} L + \\frac{4}{3}\\pi r^{3} = ${pt(p)} \\times (${sh(r * r * L)} + ${sh((4 / 3) * r ** 3)}) = ${withPi(k, p)}\\,${vu(un)}`];
    } else if (coneHemi) {
      const h = x[1]!.v;
      k = (r * r * h) / 3 + (2 / 3) * r ** 3;
      given = [g("r", r, un), g("h", h, un)];
      why = T("Volume of the toy = cone + hemisphere: V = (1/3)πr²h + (2/3)πr³.", "खिलौने का आयतन = शंकु + अर्धगोला: V = (1/3)πr²h + (2/3)πr³।", "ਖਿਡੌਣੇ ਦਾ ਆਇਤਨ = ਸ਼ੰਕੂ + ਅਰਧ-ਗੋਲਾ: V = (1/3)πr²h + (2/3)πr³।");
      lines = [`V = \\frac{1}{3}\\pi r^{2} h + \\frac{2}{3}\\pi r^{3} = ${pt(p)} \\times (${sh((r * r * h) / 3)} + ${sh((2 / 3) * r ** 3)}) = ${withPi(k, p)}\\,${vu(un)}`];
    } else {
      let h = x[1]!.v;
      lines = [];
      given = [g("r", r, un), g(total ? "H" : "h", h, un)];
      if (total) { lines.push(`h = H - r = ${sh(h)} - ${sh(r)} = ${sh(h - r)}`); h = h - r; }
      k = r * r * h + (2 / 3) * r ** 3;
      why = T(total ? "The hemisphere takes up r of the total height, so the cylinder's height is H − r. Volume = cylinder + hemisphere: πr²h + (2/3)πr³." : "Volume of the toy = cylinder + hemisphere: V = πr²h + (2/3)πr³.", total ? "अर्धगोला कुल ऊँचाई में r लेता है, इसलिए बेलन की ऊँचाई H − r है। आयतन = बेलन + अर्धगोला: πr²h + (2/3)πr³।" : "खिलौने का आयतन = बेलन + अर्धगोला: V = πr²h + (2/3)πr³।", total ? "ਅਰਧ-ਗੋਲਾ ਕੁੱਲ ਉਚਾਈ ਵਿੱਚੋਂ r ਲੈਂਦਾ ਹੈ, ਇਸ ਲਈ ਬੇਲਣ ਦੀ ਉਚਾਈ H − r ਹੈ। ਆਇਤਨ = ਬੇਲਣ + ਅਰਧ-ਗੋਲਾ: πr²h + (2/3)πr³।" : "ਖਿਡੌਣੇ ਦਾ ਆਇਤਨ = ਬੇਲਣ + ਅਰਧ-ਗੋਲਾ: V = πr²h + (2/3)πr³।");
      lines.push(`V = \\pi r^{2} h + \\frac{2}{3}\\pi r^{3} = ${pt(p)} \\times (${sh(r * r * h)} + ${sh((2 / 3) * r ** 3)}) = ${withPi(k, p)}\\,${vu(un)}`);
    }
    return sp({ given: [...given, ...NOTE_PI(p)], asked: T("volume", "आयतन", "ਆਇਤਨ"), why, lines, value: val(k, p) });
  };
}
const surface: ModeFn = (_n, _u, s) => {
  const x = LN(s); if (x.length < 2) return null;
  const p = piOf(s); const un = x[0]!.u; const r = x[0]!.v;
  if (/capsule|hemispherical ends/.test(s)) {
    const L = x[1]!.v; const k = 2 * r * L + 4 * r * r;
    return sp({ given: [g("r", r, un), g("L", L, un), ...NOTE_PI(p)], asked: T("external surface area", "बाहरी पृष्ठीय क्षेत्रफल", "ਬਾਹਰੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ"), why: T("Curved surface of the cylinder 2πrL plus the two hemispherical ends, which together make 4πr².", "बेलन का वक्र पृष्ठ 2πrL और दो अर्धगोलीय सिरे, जो मिलकर 4πr² बनाते हैं।", "ਬੇਲਣ ਦੀ ਵਕਰ ਸਤ੍ਹਾ 2πrL ਅਤੇ ਦੋ ਅਰਧ-ਗੋਲਾਕਾਰ ਸਿਰੇ, ਜੋ ਮਿਲ ਕੇ 4πr² ਬਣਾਉਂਦੇ ਹਨ।"), lines: [`S = 2\\pi r L + 4\\pi r^{2} = ${pt(p)} \\times (${sh(2 * r * L)} + ${sh(4 * r * r)}) = ${withPi(k, p)}\\,${au(un)}`], value: val(k, p) });
  }
  const h = x[1]!.v; const l = Math.sqrt(r * r + h * h); const k = r * l + 2 * r * r;
  return sp({ given: [g("r", r, un), g("h", h, un), ...NOTE_PI(p)], asked: T("exposed surface area", "बाहर दिखने वाला पृष्ठीय क्षेत्रफल", "ਬਾਹਰ ਦਿਸਣ ਵਾਲੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ"), why: T("The joined circular face is hidden. Exposed area = cone's curved area πrl + hemisphere's curved area 2πr², where l = √(r² + h²).", "जुड़ा हुआ गोल फलक छिप जाता है। बाहरी क्षेत्रफल = शंकु का वक्र क्षेत्रफल πrl + अर्धगोले का वक्र क्षेत्रफल 2πr², जहाँ l = √(r² + h²)।", "ਜੁੜਿਆ ਹੋਇਆ ਗੋਲ ਫਲਕ ਲੁਕ ਜਾਂਦਾ ਹੈ। ਬਾਹਰੀ ਖੇਤਰਫਲ = ਸ਼ੰਕੂ ਦਾ ਵਕਰ ਖੇਤਰਫਲ πrl + ਅਰਧ-ਗੋਲੇ ਦਾ ਵਕਰ ਖੇਤਰਫਲ 2πr², ਜਿੱਥੇ l = √(r² + h²)।"), lines: [`l = \\sqrt{r^{2} + h^{2}} = \\sqrt{${sh(r * r)} + ${sh(h * h)}} = ${sh(l)}`, `S = \\pi r l + 2\\pi r^{2} = ${pt(p)} \\times (${sh(r * l)} + ${sh(2 * r * r)}) = ${withPi(k, p)}\\,${au(un)}`], value: val(k, p) });
};
const remaining: ModeFn = (_n, _u, s) => {
  const p = piOf(s);
  const x = LN(s); const un = x[0]?.u ?? "cm";
  if (/sphere/.test(s) && /cube/.test(s)) {
    const a = x[0]!.v; if (p === null) return null;
    const sph = (p / 6) * a ** 3;
    return sp({ given: [g("a", a, un), ...NOTE_PI(p)], asked: T("volume of material remaining", "बचे हुए पदार्थ का आयतन", "ਬਚੇ ਹੋਏ ਪਦਾਰਥ ਦਾ ਆਇਤਨ"), why: T("The largest sphere inside a cube has diameter = edge, so radius a/2. Remaining = cube − sphere.", "घन के अंदर सबसे बड़े गोले का व्यास घन की भुजा के बराबर होता है, यानी त्रिज्या a/2। बचा हुआ = घन − गोला।", "ਘਣ ਦੇ ਅੰਦਰ ਸਭ ਤੋਂ ਵੱਡੇ ਗੋਲੇ ਦਾ ਵਿਆਸ ਘਣ ਦੀ ਭੁਜਾ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ, ਯਾਨੀ ਅਰਧ-ਵਿਆਸ a/2। ਬਚਿਆ ਹੋਇਆ = ਘਣ − ਗੋਲਾ।"), lines: [`r = \\frac{a}{2} = ${sh(a / 2)}`, `V = a^{3} - \\frac{4}{3}\\pi r^{3} = ${sh(a ** 3)} - \\frac{4}{3} \\times ${pt(p)} \\times ${sh((a / 2) ** 3)} = ${sh(a ** 3 - sph)}\\,${vu(un)}`], value: a ** 3 - sph });
  }
  if (/cuboid/.test(s)) {
    if (x.length < 5 || p === null) return null;
    const [l, b, h, r] = [x[0]!.v, x[1]!.v, x[2]!.v, x[3]!.v];
    const v = l * b * h - p * r * r * h;
    return sp({ given: [g("l", l, un), g("b", b, un), g("h", h, un), g("r", r, un), ...NOTE_PI(p)], asked: T("volume of material left", "बचे हुए पदार्थ का आयतन", "ਬਚੇ ਹੋਏ ਪਦਾਰਥ ਦਾ ਆਇਤਨ"), why: T("Material left = cuboid − cylindrical hole (the hole goes through the full height).", "बचा हुआ पदार्थ = घनाभ − बेलनाकार छेद (छेद पूरी ऊँचाई तक जाता है)।", "ਬਚਿਆ ਹੋਇਆ ਪਦਾਰਥ = ਘਣਾਭ − ਬੇਲਣਾਕਾਰ ਛੇਕ (ਛੇਕ ਪੂਰੀ ਉਚਾਈ ਤੱਕ ਜਾਂਦਾ ਹੈ)।"), lines: [`V = lbh - \\pi r^{2} h = ${sh(l * b * h)} - ${pt(p)} \\times ${sh(r * r)} \\times ${sh(h)} = ${sh(v)}\\,${vu(un)}`.replace("lbh", "l \\times b \\times h")], value: v });
  }
  if (/cylindrical/.test(s) && x.length >= 3) {
    const [R, h, r] = [x[0]!.v, x[1]!.v, x[2]!.v]; const k = (R * R - r * r) * h;
    return sp({ given: [g("R", R, un), g("h", h, un), g("r", r, un), ...NOTE_PI(p)], asked: T("volume of material left", "बचे हुए पदार्थ का आयतन", "ਬਚੇ ਹੋਏ ਪਦਾਰਥ ਦਾ ਆਇਤਨ"), why: T("Material left = whole block − hole = π(R² − r²)h.", "बचा हुआ पदार्थ = पूरा ब्लॉक − छेद = π(R² − r²)h।", "ਬਚਿਆ ਹੋਇਆ ਪਦਾਰਥ = ਪੂਰਾ ਬਲਾਕ − ਛੇਕ = π(R² − r²)h।"), lines: [`V = \\pi (R^{2} - r^{2}) h = ${pt(p)} \\times (${sh(R * R)} - ${sh(r * r)}) \\times ${sh(h)} = ${withPi(k, p)}\\,${vu(un)}`], value: val(k, p) });
  }
  return null;
};
const largest: ModeFn = (_n, _u, s) => {
  const x = LN(s); if (!x.length) return null;
  const un = x[0]!.u; const a = x[0]!.v;
  if (/ratio of the cone/.test(s)) {
    const r = x[0]!.v, h = x[1]!.v;
    return sp({ given: [g("r", r, un), g("h", h, un)], asked: T("ratio of the volumes", "आयतनों का अनुपात", "ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ"), why: T("Cone = (1/3)πr²h and cylinder = πr²h on the same base and height, so the ratio is always 1 : 3.", "समान आधार और ऊँचाई पर शंकु = (1/3)πr²h और बेलन = πr²h, इसलिए अनुपात सदा 1 : 3 होता है।", "ਉਸੇ ਅਧਾਰ ਅਤੇ ਉਚਾਈ ਉੱਤੇ ਸ਼ੰਕੂ = (1/3)πr²h ਅਤੇ ਬੇਲਣ = πr²h, ਇਸ ਲਈ ਅਨੁਪਾਤ ਸਦਾ 1 : 3 ਹੁੰਦਾ ਹੈ।"), lines: [`V_{\\text{c}} : V_{\\text{cyl}} = \\frac{1}{3}\\pi r^{2} h : \\pi r^{2} h = 1 : 3`.replace("\\text{c}", "1").replace("\\text{cyl}", "2")], value: 1, alt: 1 / 3 });
  }
  if (/cone/.test(s)) {
    const k = a ** 3 / 12;
    return sp({ given: [g("a", a, un)], asked: T("volume of the cone", "शंकु का आयतन", "ਸ਼ੰਕੂ ਦਾ ਆਇਤਨ"), why: T("The biggest cone has base radius a/2 and height a (the edge).", "सबसे बड़े शंकु की आधार त्रिज्या a/2 और ऊँचाई a (घन की भुजा) होती है।", "ਸਭ ਤੋਂ ਵੱਡੇ ਸ਼ੰਕੂ ਦਾ ਅਧਾਰ ਅਰਧ-ਵਿਆਸ a/2 ਅਤੇ ਉਚਾਈ a (ਘਣ ਦੀ ਭੁਜਾ) ਹੁੰਦੀ ਹੈ।"), lines: [`r = \\frac{a}{2} = ${sh(a / 2)},\\ h = a = ${sh(a)}`, `V = \\frac{1}{3}\\pi r^{2} h = \\frac{1}{3} \\times \\pi \\times ${sh((a / 2) ** 2)} \\times ${sh(a)} = ${withPi(k, null)}\\,${vu(un)}`], value: val(k, null) });
  }
  const k = a ** 3 / 6;
  return sp({ given: [g("a", a, un)], asked: T("volume of the sphere", "गोले का आयतन", "ਗੋਲੇ ਦਾ ਆਇਤਨ"), why: T("The largest sphere has diameter = edge of the cube, so r = a/2.", "सबसे बड़े गोले का व्यास घन की भुजा के बराबर होता है, इसलिए r = a/2।", "ਸਭ ਤੋਂ ਵੱਡੇ ਗੋਲੇ ਦਾ ਵਿਆਸ ਘਣ ਦੀ ਭੁਜਾ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ r = a/2।"), lines: [`r = \\frac{a}{2} = ${sh(a / 2)}`, `V = \\frac{4}{3}\\pi r^{3} = \\frac{4}{3} \\times \\pi \\times ${sh((a / 2) ** 3)} = ${withPi(k, null)}\\,${vu(un)}`], value: val(k, null) });
};
const inscribedCube: ModeFn = (_n, _u, s) => {
  const x = LN(s); if (!x.length) return null;
  const a = x[0]!.v; const un = x[0]!.u;
  return sp({ given: [g("a", a, un)], asked: T("diameter of the sphere", "गोले का व्यास", "ਗੋਲੇ ਦਾ ਵਿਆਸ"), why: T("The diameter of the sphere is the space diagonal of the cube: d = a√3.", "गोले का व्यास घन का विकर्ण (कोने से सामने वाले कोने तक) होता है: d = a√3।", "ਗੋਲੇ ਦਾ ਵਿਆਸ ਘਣ ਦਾ ਵਿਕਰਣ (ਕੋਨੇ ਤੋਂ ਸਾਹਮਣੇ ਵਾਲੇ ਕੋਨੇ ਤੱਕ) ਹੁੰਦਾ ਹੈ: d = a√3।"), lines: [`d = a\\sqrt{3} = ${sh(a)}\\sqrt{3}\\,\\text{${un}}`], value: a * Math.sqrt(3) });
};
const vacant: ModeFn = (_n, _u, s) => {
  const x = LN(s); if (!x.length) return null;
  const r = x[0]!.v; const un = x[0]!.u; const k = (2 / 3) * r ** 3;
  return sp({ given: [g("r", r, un)], asked: T("empty space in the cylinder", "बेलन के अंदर खाली जगह", "ਬੇਲਣ ਦੇ ਅੰਦਰ ਖਾਲੀ ਥਾਂ"), why: T("The cylinder has radius r and height 2r. Empty space = cylinder − sphere.", "बेलन की त्रिज्या r और ऊँचाई 2r है। खाली जगह = बेलन − गोला।", "ਬੇਲਣ ਦਾ ਅਰਧ-ਵਿਆਸ r ਅਤੇ ਉਚਾਈ 2r ਹੈ। ਖਾਲੀ ਥਾਂ = ਬੇਲਣ − ਗੋਲਾ।"), lines: [`V = \\pi r^{2}(2r) - \\frac{4}{3}\\pi r^{3} = 2\\pi r^{3} - \\frac{4}{3}\\pi r^{3} = \\frac{2}{3}\\pi r^{3}`, `V = \\frac{2}{3} \\times \\pi \\times ${sh(r ** 3)} = ${withPi(k, null)}\\,${vu(un)}`], value: val(k, null) });
};
const litres: ModeFn = (_n, _u, s) => {
  const x = LN(s); const p = piOf(s);
  if (/radius/.test(s)) {
    if (x.length < 2) return null; const [r, h] = [x[0]!.v, x[1]!.v]; const m3 = (p ?? Math.PI) * r * r * h;
    return sp({ given: [g("r", r, "m"), g("h", h, "m"), ...NOTE_PI(p)], asked: T("capacity in litres", "लीटर में धारिता", "ਲੀਟਰਾਂ ਵਿੱਚ ਸਮਰੱਥਾ"), why: T("Capacity = volume. For a cylinder V = πr²h in m³, and 1 m³ = 1000 litres.", "धारिता = आयतन। बेलन के लिए V = πr²h (m³ में), और 1 m³ = 1000 लीटर।", "ਸਮਰੱਥਾ = ਆਇਤਨ। ਬੇਲਣ ਲਈ V = πr²h (m³ ਵਿੱਚ), ਅਤੇ 1 m³ = 1000 ਲੀਟਰ।"), lines: [`V = \\pi r^{2} h = ${pt(p)} \\times ${sh(r * r)} \\times ${sh(h)} = ${sh(m3)}\\,\\text{m}^{3}`, `${sh(m3)} \\times 1000 = ${sh(m3 * 1000)}\\ \\text{§litres§}`], value: m3 * 1000 });
  }
  if (x.length < 3) return null; const [l, b, h] = [x[0]!.v, x[1]!.v, x[2]!.v]; const m3 = l * b * h;
  return sp({ given: [g("l", l, "m"), g("b", b, "m"), g("h", h, "m")], asked: T("capacity in litres", "लीटर में धारिता", "ਲੀਟਰਾਂ ਵਿੱਚ ਸਮਰੱਥਾ"), why: T("Capacity = volume = l × b × h in m³, and 1 m³ = 1000 litres.", "धारिता = आयतन = l × b × h (m³ में), और 1 m³ = 1000 लीटर।", "ਸਮਰੱਥਾ = ਆਇਤਨ = l × b × h (m³ ਵਿੱਚ), ਅਤੇ 1 m³ = 1000 ਲੀਟਰ।"), lines: [`V = l \\times b \\times h = ${sh(l)} \\times ${sh(b)} \\times ${sh(h)} = ${sh(m3)}\\,\\text{m}^{3}`, `${sh(m3)} \\times 1000 = ${sh(m3 * 1000)}\\ \\text{§litres§}`], value: m3 * 1000 });
};
const level: ModeFn = (_n, _u, s) => {
  const x = LN(s); const p = piOf(s);
  const lit = first(s, new RegExp(`${NUMS}\\s*litres`));
  const W_RISE = T("Water rises (or falls) by the volume ÷ the base area of the tank.", "पानी का स्तर = आयतन ÷ टंकी के आधार का क्षेत्रफल से बढ़ता (या घटता) है।", "ਪਾਣੀ ਦਾ ਪੱਧਰ = ਆਇਤਨ ÷ ਟੈਂਕੀ ਦੇ ਅਧਾਰ ਦੇ ਖੇਤਰਫਲ ਨਾਲ ਵਧਦਾ (ਜਾਂ ਘਟਦਾ) ਹੈ।");
  if (lit !== null && p !== null) {
    const r = x[0]!.v; const un = x[0]!.u; const v = lit * 1000; const area = p * r * r; const h = v / area;
    return sp({ given: [g("r", r, un), `V = ${sh(lit)}\\ \\text{§litres§}`, ...NOTE_PI(p)], asked: T("fall in water level", "जल-स्तर में कमी", "ਪਾਣੀ ਦੇ ਪੱਧਰ ਵਿੱਚ ਕਮੀ"), why: add(W_RISE, T(" 1 litre = 1000 cm³.", " 1 लीटर = 1000 cm³।", " 1 ਲੀਟਰ = 1000 cm³।")), lines: [`V = ${sh(lit)} \\times 1000 = ${sh(v)}\\,\\text{cm}^{3}`, `h = \\frac{V}{\\pi r^{2}} = \\frac{${sh(v)}}{${pt(p)} \\times ${sh(r * r)}} = \\frac{${sh(v)}}{${sh(area)}} = ${sh(h)}\\,\\text{${un}}`], value: h });
  }
  if (/cube/.test(s)) {
    if (x.length < 3) return null; const [a, l, b] = [x[0]!.v, x[1]!.v, x[2]!.v]; const un = x[0]!.u; const rise = a ** 3 / (l * b);
    return sp({ given: [g("a", a, un), g("l", l, un), g("b", b, un)], asked: T("rise in water level", "जल-स्तर में वृद्धि", "ਪਾਣੀ ਦੇ ਪੱਧਰ ਵਿੱਚ ਵਾਧਾ"), why: add(T("The cube pushes aside its own volume of water.", "घन अपने आयतन के बराबर पानी हटाता है।", "ਘਣ ਆਪਣੇ ਆਇਤਨ ਦੇ ਬਰਾਬਰ ਪਾਣੀ ਹਟਾਉਂਦਾ ਹੈ।"), W_RISE), lines: [`V = a^{3} = ${sh(a ** 3)}\\,${vu(un)}`, `h = \\frac{V}{l \\times b} = \\frac{${sh(a ** 3)}}{${sh(l)} \\times ${sh(b)}} = ${sh(rise)}\\,\\text{${un}}`], value: rise });
  }
  const n = first(s, /^(\d+) identical/);
  if (n !== null && p !== null) {
    if (x.length < 3) return null; const [r, l, b] = [x[0]!.v, x[1]!.v, x[2]!.v]; const un = x[0]!.u; const v = n * (4 / 3) * p * r ** 3; const rise = v / (l * b);
    return sp({ given: [`n = ${n}`, g("r", r, un), g("l", l, un), g("b", b, un), ...NOTE_PI(p)], asked: T("rise in water level", "जल-स्तर में वृद्धि", "ਪਾਣੀ ਦੇ ਪੱਧਰ ਵਿੱਚ ਵਾਧਾ"), why: add(T("The spheres push aside their total volume of water.", "गोले अपने कुल आयतन के बराबर पानी हटाते हैं।", "ਗੋਲੇ ਆਪਣੇ ਕੁੱਲ ਆਇਤਨ ਦੇ ਬਰਾਬਰ ਪਾਣੀ ਹਟਾਉਂਦੇ ਹਨ।"), W_RISE), lines: [`V = n \\times \\frac{4}{3}\\pi r^{3} = ${n} \\times \\frac{4}{3} \\times ${pt(p)} \\times ${sh(r ** 3)} = ${sh(v)}\\,${vu(un)}`, `h = \\frac{V}{l \\times b} = \\frac{${sh(v)}}{${sh(l * b)}} = ${sh(rise)}\\,\\text{${un}}`], value: rise });
  }
  if (/sphere/.test(s)) {
    if (x.length < 2) return null; const [R, r] = [x[0]!.v, x[1]!.v]; const un = x[0]!.u; const rise = ((4 / 3) * r ** 3) / (R * R);
    return sp({ given: [g("R", R, un), g("r", r, un)], asked: T("rise in water level", "जल-स्तर में वृद्धि", "ਪਾਣੀ ਦੇ ਪੱਧਰ ਵਿੱਚ ਵਾਧਾ"), why: add(T("The sphere pushes aside its own volume of water, and the vessel's base is a circle of radius R. π cancels.", "गोला अपने आयतन के बराबर पानी हटाता है, और बर्तन का आधार त्रिज्या R का वृत्त है। π कट जाता है।", "ਗੋਲਾ ਆਪਣੇ ਆਇਤਨ ਦੇ ਬਰਾਬਰ ਪਾਣੀ ਹਟਾਉਂਦਾ ਹੈ, ਅਤੇ ਬਰਤਨ ਦਾ ਅਧਾਰ ਅਰਧ-ਵਿਆਸ R ਦਾ ਚੱਕਰ ਹੈ। π ਕੱਟ ਜਾਂਦਾ ਹੈ।"), W_RISE), lines: [`h = \\frac{\\frac{4}{3}\\pi r^{3}}{\\pi R^{2}} = \\frac{4 r^{3}}{3 R^{2}} = \\frac{4 \\times ${sh(r ** 3)}}{3 \\times ${sh(R * R)}} = ${sh(rise)}\\,\\text{${un}}`], value: rise });
  }
  return null;
};
const add = (a: L3, b: L3): L3 => T(a.en + " " + b.en, a.hi + " " + b.hi, a.pa + " " + b.pa);
const countSpheres: ModeFn = (_n, _u, s) => {
  const x = LN(s); if (x.length < 3) return null;
  const [R, h, r] = [x[0]!.v, x[1]!.v, x[2]!.v]; const un = x[0]!.u;
  const n = (R * R * h) / ((4 / 3) * r ** 3);
  return sp({ given: [g("R", R, un), g("h", h, un), g("r", r, un)], asked: T("number of spheres", "गोलों की संख्या", "ਗੋਲਿਆਂ ਦੀ ਗਿਣਤੀ"), why: T("The raised water has the volume of all the spheres together: π R² h = n × (4/3)πr³.", "बढ़े हुए पानी का आयतन सभी गोलों के कुल आयतन के बराबर है: π R² h = n × (4/3)πr³।", "ਵਧੇ ਹੋਏ ਪਾਣੀ ਦਾ ਆਇਤਨ ਸਾਰੇ ਗੋਲਿਆਂ ਦੇ ਕੁੱਲ ਆਇਤਨ ਦੇ ਬਰਾਬਰ ਹੈ: π R² h = n × (4/3)πr³।"), lines: [`n = \\frac{\\pi R^{2} h}{\\frac{4}{3}\\pi r^{3}} = \\frac{3 R^{2} h}{4 r^{3}} = \\frac{3 \\times ${sh(R * R)} \\times ${sh(h)}}{4 \\times ${sh(r ** 3)}} = ${sh(n)}`], value: n });
};
const cubeFromRise: ModeFn = (_n, _u, s) => {
  const base = new RegExp(`base (?:of )?${NUMS}\\s*cm\\s*×\\s*${NUMS}\\s*cm`).exec(s);
  const rm = new RegExp(`(?:level by|rise of|raising the water level by)\\s*${NUMS}(?:/(\\d+))?\\s*cm`).exec(s);
  if (!base || !rm) return null;
  const [l, b] = [Number(base[1]), Number(base[2])]; const rise = Number(rm[1]) / (rm[2] ? Number(rm[2]) : 1);
  const v = l * b * rise; const a = Math.cbrt(v);
  return sp({ given: [g("l", l, "cm"), g("b", b, "cm"), `h = ${rm[2] ? `\\frac{${rm[1]}}{${rm[2]}}` : sh(rise)}\\,\\text{cm}`], asked: T("side of the cube", "घन की भुजा", "ਘਣ ਦੀ ਭੁਜਾ"), why: T("The cube's volume equals the volume of the water that rose: a³ = l × b × h.", "घन का आयतन ऊपर उठे पानी के आयतन के बराबर है: a³ = l × b × h।", "ਘਣ ਦਾ ਆਇਤਨ ਉੱਪਰ ਉੱਠੇ ਪਾਣੀ ਦੇ ਆਇਤਨ ਦੇ ਬਰਾਬਰ ਹੈ: a³ = l × b × h।"), lines: [`a^{3} = l \\times b \\times h = ${sh(l)} \\times ${sh(b)} \\times ${sh(rise)} = ${sh(v)}`, `a = \\sqrt[3]{${sh(v)}} = ${sh(a)}\\,\\text{cm}`], value: a });
};
const baseArea: ModeFn = (_n, _u, s) => {
  const v = first(s, new RegExp(`${NUMS}\\s*cm³`)); const h = first(s, new RegExp(`${NUMS}\\s*cm(?!²|³)`));
  if (v === null || h === null) return null;
  return sp({ given: [`V = ${sh(v)}\\,\\text{cm}^{3}`, g("h", h, "cm")], asked: T("area of the base of the tank", "टंकी के आधार का क्षेत्रफल", "ਟੈਂਕੀ ਦੇ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ"), why: T("Rise in level = volume ÷ base area, so base area = volume ÷ rise.", "जल-स्तर में वृद्धि = आयतन ÷ आधार का क्षेत्रफल, इसलिए आधार का क्षेत्रफल = आयतन ÷ वृद्धि।", "ਪਾਣੀ ਦੇ ਪੱਧਰ ਵਿੱਚ ਵਾਧਾ = ਆਇਤਨ ÷ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ, ਇਸ ਲਈ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ = ਆਇਤਨ ÷ ਵਾਧਾ।"), lines: [`A = \\frac{V}{h} = \\frac{${sh(v)}}{${sh(h)}} = ${sh(v / h)}\\,\\text{cm}^{2}`], value: v / h });
};
const newDepth: ModeFn = (_n, _u, s) => {
  const base = new RegExp(`base (?:of )?${NUMS}\\s*cm\\s*×\\s*${NUMS}\\s*cm`).exec(s);
  const d = first(s, new RegExp(`depth of ${NUMS}\\s*cm`));
  const v = first(s, new RegExp(`${NUMS}\\s*cm³`));
  if (!base || d === null || v === null) return null;
  const [l, b] = [Number(base[1]), Number(base[2])]; const up = v / (l * b);
  return sp({ given: [g("l", l, "cm"), g("b", b, "cm"), g("d", d, "cm"), `V = ${sh(v)}\\,\\text{cm}^{3}`], asked: T("new depth of water", "पानी की नई गहराई", "ਪਾਣੀ ਦੀ ਨਵੀਂ ਡੂੰਘਾਈ"), why: T("Added water raises the level by volume ÷ base area. New depth = old depth + rise.", "डाला गया पानी स्तर को आयतन ÷ आधार का क्षेत्रफल जितना बढ़ाता है। नई गहराई = पुरानी गहराई + वृद्धि।", "ਪਾਇਆ ਗਿਆ ਪਾਣੀ ਪੱਧਰ ਨੂੰ ਆਇਤਨ ÷ ਅਧਾਰ ਦੇ ਖੇਤਰਫਲ ਜਿੰਨਾ ਵਧਾਉਂਦਾ ਹੈ। ਨਵੀਂ ਡੂੰਘਾਈ = ਪੁਰਾਣੀ ਡੂੰਘਾਈ + ਵਾਧਾ।"), lines: [`\\text{§rise§} = \\frac{V}{l \\times b} = \\frac{${sh(v)}}{${sh(l * b)}} = ${sh(up)}`, `d' = ${sh(d)} + ${sh(up)} = ${sh(d + up)}\\,\\text{cm}`], value: d + up });
};
const overflow: ModeFn = (_n, _u, s) => {
  const base = new RegExp(`base (?:of )?${NUMS}\\s*cm\\s*×\\s*${NUMS}\\s*cm`).exec(s);
  if (!base) return null; const [l, b] = [Number(base[1]), Number(base[2])]; const area = l * b;
  const cube = first(s, new RegExp(`cube of side ${NUMS}\\s*cm`)); const gap = first(s, new RegExp(`${NUMS}\\s*cm below the brim`));
  if (cube !== null && gap !== null) {
    const v = cube ** 3; const room = gap * area; const o = v - room;
    return sp({ given: [g("l", l, "cm"), g("b", b, "cm"), g("a", cube, "cm"), g("g", gap, "cm")], asked: T("volume of water that overflows", "बहकर निकले पानी का आयतन", "ਡੁੱਲ੍ਹੇ ਪਾਣੀ ਦਾ ਆਇਤਨ"), why: T("The tank can still take (gap × base area) of water. The cube's volume beyond that spills out.", "टंकी में अभी (खाली ऊँचाई × आधार का क्षेत्रफल) जितना पानी और आ सकता है। घन का उससे अधिक आयतन बाहर बह जाता है।", "ਟੈਂਕੀ ਵਿੱਚ ਹਾਲੇ (ਖਾਲੀ ਉਚਾਈ × ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ) ਜਿੰਨਾ ਪਾਣੀ ਹੋਰ ਆ ਸਕਦਾ ਹੈ। ਘਣ ਦਾ ਉਸ ਤੋਂ ਵੱਧ ਆਇਤਨ ਬਾਹਰ ਡੁੱਲ੍ਹ ਜਾਂਦਾ ਹੈ।"), lines: [`V_{\\text{cube}} = a^{3} = ${sh(v)}`.replace("\\text{cube}", "1"), `\\text{§room§} = g \\times l \\times b = ${sh(gap)} \\times ${sh(area)} = ${sh(room)}`, `\\text{§over§} = ${sh(v)} - ${sh(room)} = ${sh(o)}\\,\\text{cm}^{3}`], value: o });
  }
  const H = first(s, new RegExp(`height ${NUMS}\\s*cm`)); const d = first(s, new RegExp(`depth ${NUMS}\\s*cm`)); const v = first(s, new RegExp(`${NUMS}\\s*cm³`));
  if (H === null || d === null || v === null) return null;
  const room = (H - d) * area; const o = v - room;
  return sp({ given: [g("l", l, "cm"), g("b", b, "cm"), g("H", H, "cm"), g("d", d, "cm"), `V = ${sh(v)}\\,\\text{cm}^{3}`], asked: T("volume of water that overflows", "बहकर निकले पानी का आयतन", "ਡੁੱਲ੍ਹੇ ਪਾਣੀ ਦਾ ਆਇਤਨ"), why: T("First find how much more water the tank can hold: (H − d) × base area. The rest of the added water overflows.", "पहले देखिए कि टंकी में और कितना पानी आ सकता है: (H − d) × आधार का क्षेत्रफल। डाले गए पानी का बाकी भाग बह जाता है।", "ਪਹਿਲਾਂ ਵੇਖੋ ਕਿ ਟੈਂਕੀ ਵਿੱਚ ਹੋਰ ਕਿੰਨਾ ਪਾਣੀ ਆ ਸਕਦਾ ਹੈ: (H − d) × ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ। ਪਾਏ ਗਏ ਪਾਣੀ ਦਾ ਬਾਕੀ ਹਿੱਸਾ ਡੁੱਲ੍ਹ ਜਾਂਦਾ ਹੈ।"), lines: [`\\text{§room§} = (H - d) \\times l \\times b = ${sh(H - d)} \\times ${sh(area)} = ${sh(room)}`, `\\text{§over§} = ${sh(v)} - ${sh(room)} = ${sh(o)}\\,\\text{cm}^{3}`], value: o });
};
const sphereInCube: ModeFn = (_n, _u, s) => {
  const x = LN(s); if (!x.length) return null; const a = x[0]!.v; const un = x[0]!.u;
  return sp({ given: [g("a", a, un)], asked: T("total surface area of the sphere", "गोले का कुल पृष्ठीय क्षेत्रफल", "ਗੋਲੇ ਦਾ ਕੁੱਲ ਸਤ੍ਹਾ ਖੇਤਰਫਲ"), why: T("The sphere touches all faces, so its diameter = a and r = a/2. Surface area = 4πr² = πa².", "गोला घन के सभी फलकों को छूता है, इसलिए उसका व्यास = a और r = a/2। पृष्ठीय क्षेत्रफल = 4πr² = πa²।", "ਗੋਲਾ ਘਣ ਦੇ ਸਾਰੇ ਫਲਕਾਂ ਨੂੰ ਛੂੰਹਦਾ ਹੈ, ਇਸ ਲਈ ਉਸ ਦਾ ਵਿਆਸ = a ਅਤੇ r = a/2। ਸਤ੍ਹਾ ਖੇਤਰਫਲ = 4πr² = πa²।"), lines: [`r = \\frac{a}{2} = ${sh(a / 2)}`, `S = 4\\pi r^{2} = 4 \\times \\pi \\times ${sh((a / 2) ** 2)} = ${withPi(a * a, null)}\\,${au(un)}`], value: val(a * a, null) });
};
void unitOf;

export const CP013_MODES: Record<string, ModeFn> = {
  "MEN-CP013-SM-001": composite(),
  "MEN-CP013-SM-002": composite(),
  "MEN-CP013-SM-003": surface,
  "MEN-CP013-SM-004": remaining,
  "MEN-CP013-SM-005": largest,
  "MEN-CP013-SM-006": inscribedCube,
  "MEN-CP013-SM-007": vacant,
  "MEN-CP013-SM-008": litres,
  "MEN-CP013-SM-009": level,
  "MEN-CP013-SM-010": countSpheres,
  "MEN-CP013-SM-011": cubeFromRise,
  "MEN-CP013-SM-012": baseArea,
  "MEN-CP013-SM-013": newDepth,
  "MEN-CP013-SM-014": overflow,
  "MEN-CP013-SM-015": sphereInCube,
};
