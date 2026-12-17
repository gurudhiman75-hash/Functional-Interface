import { T, f, g, type ModeFn, type Spec } from "./native-steps-core";
import { au, piOf, ptex, rt, sh, simp, val, vu, withPi } from "./modes-cp009";

// MEN-CP-010 (pyramids, frustums, similar solids). One solve mode per pattern; each mode
// reads the stem variant (square / triangular / rectangular base, cone or pyramid frustum, ...).
const NUM = "(\\d+(?:\\.\\d+)?)";
const m1 = (s: string, re: RegExp): number | null => {
  const m = re.exec(s);
  return m ? Number(m[1]) : null;
};
const has = (s: string, re: RegExp) => re.test(s);
const sp = (x: Spec): Spec => x;
const len = (u: string) => `\\text{${u}}`;
const vol = (s: string): number | null => {
  const m = new RegExp(`volume ${NUM}(?:/(\\d+))?`).exec(s);
  return m ? Number(m[1]) / (m[2] ? Number(m[2]) : 1) : null;
};
const qty = (s: string, kw: string): { k: number; hasPi: boolean } | null => {
  const m = new RegExp(`${kw} ${NUM}(?:/(\\d+))?\\s*(π)?`).exec(s);
  return m ? { k: Number(m[1]) / (m[2] ? Number(m[2]) : 1), hasPi: m[3] !== undefined } : null;
};
// k√n with the largest square taken out
function surd(x: number): { tex: string; value: number; exact: boolean } {
  const n = Math.round(x);
  if (Math.abs(x - n) > 1e-9) return { tex: sh(Math.sqrt(x)), value: Math.sqrt(x), exact: false };
  const r = Math.round(Math.sqrt(n));
  if (r * r === n) return { tex: String(r), value: r, exact: true };
  let c = 1, rad = n;
  for (let d = Math.floor(Math.sqrt(n)); d > 1; d--) if (n % (d * d) === 0) { c = d; rad = n / (d * d); break; }
  return { tex: c === 1 ? `\\sqrt{${rad}}` : `${c}\\sqrt{${rad}}`, value: Math.sqrt(n), exact: false };
}
const ratioLine = (a: number, b: number) => {
  const [x, y] = simp(a, b);
  return `${sh(a)} : ${sh(b)} = ${sh(x)} : ${sh(y)}`;
};

const askV = T("volume", "आयतन", "ਆਇਤਨ");
const askH = T("vertical height", "ऊर्ध्वाधर ऊँचाई", "ਖੜ੍ਹਵੀਂ ਉਚਾਈ");
const askL = T("slant height", "तिर्यक ऊँचाई", "ਤਿਰਛੀ ਉਚਾਈ");
const askRatio = T("the required ratio", "माँगा गया अनुपात", "ਮੰਗਿਆ ਗਿਆ ਅਨੁਪਾਤ");
const WHY_PYR = T("Volume of a pyramid = ⅓ × base area × height.", "पिरामिड का आयतन = ⅓ × आधार का क्षेत्रफल × ऊँचाई।", "ਪਿਰਾਮਿਡ ਦਾ ਆਇਤਨ = ⅓ × ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ × ਉਚਾਈ।");
const WHY_FR = T("A frustum is a cone (or pyramid) with its top cut off: V = (h/3)(R² + Rr + r²) for a cone-frustum with π, or with base areas for a pyramid-frustum.", "छिन्नक वह शंकु (या पिरामिड) है जिसका ऊपरी भाग कटा हो: शंकु-छिन्नक में V = (πh/3)(R² + Rr + r²)।", "ਛਿੰਨਕ ਉਹ ਸ਼ੰਕੂ (ਜਾਂ ਪਿਰਾਮਿਡ) ਹੈ ਜਿਸ ਦਾ ਉੱਪਰਲਾ ਹਿੱਸਾ ਕੱਟਿਆ ਹੋਵੇ: ਸ਼ੰਕੂ-ਛਿੰਨਕ ਵਿੱਚ V = (πh/3)(R² + Rr + r²)।");
const WHY_PYTH = T("Draw the slant height as the hypotenuse of a right triangle (height and horizontal run): l² = h² + run².", "तिर्यक ऊँचाई को समकोण त्रिभुज का कर्ण मानिए (ऊँचाई और क्षैतिज दूरी): l² = h² + दूरी²।", "ਤਿਰਛੀ ਉਚਾਈ ਨੂੰ ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਕਰਣ ਮੰਨੋ (ਉਚਾਈ ਅਤੇ ਖਿਤਿਜੀ ਦੂਰੀ): l² = h² + ਦੂਰੀ²।");

export const CP010_MODES: Record<string, ModeFn> = {
  // 124: pyramid volume
  "MEN-CP010-SM-001": (_n, u, s) => {
    let B: number, line: string, giv: string[];
    const h = m1(s, new RegExp(`height ${NUM}`));
    if (h === null) return null;
    if (has(s, /square pyramid/)) {
      const a = m1(s, new RegExp(`base side ${NUM}`));
      if (a === null) return null;
      B = a * a; line = `B = ${sh(a)}^{2} = ${sh(B)}\\,${au(u.len)}`; giv = [g("a", a, u.len)];
    } else if (has(s, /rectangular base/)) {
      const m = new RegExp(`base ${NUM} \\w+ by ${NUM}`).exec(s);
      if (!m) return null;
      B = Number(m[1]) * Number(m[2]); line = `B = ${m[1]} \\times ${m[2]} = ${sh(B)}\\,${au(u.len)}`; giv = [g("l", Number(m[1]), u.len), g("b", Number(m[2]), u.len)];
    } else {
      const b = m1(s, new RegExp(`base area ${NUM}`));
      if (b === null) return null;
      B = b; line = `B = ${sh(b)}\\,${au(u.len)}`; giv = [`B = ${sh(b)}\\,${au(u.len)}`];
    }
    return sp({ given: [...giv, g("h", h, u.len)], asked: askV, why: WHY_PYR, lines: [line, `V = \\frac{1}{3} B h = \\frac{1}{3} \\times ${sh(B)} \\times ${sh(h)} = ${sh((B * h) / 3)}\\,${vu(u.len)}`], value: (B * h) / 3 });
  },
  // 125: height from volume, square base
  "MEN-CP010-SM-002": (_n, u, s) => {
    const a = m1(s, new RegExp(`base side ${NUM}`)), V = vol(s);
    if (a === null || V === null) return null;
    const h = (3 * V) / (a * a);
    return sp({ given: [g("a", a, u.len), `V = ${sh(V)}\\,${vu(u.len)}`], asked: askH, why: T("Put the values in V = ⅓ × a² × h and solve for h.", "V = ⅓ × a² × h में मान रखकर h निकालिए।", "V = ⅓ × a² × h ਵਿੱਚ ਮੁੱਲ ਰੱਖ ਕੇ h ਕੱਢੋ।"), lines: [`h = \\frac{3V}{a^{2}} = \\frac{3 \\times ${sh(V)}}{${sh(a * a)}} = ${sh(h)}\\,${len(u.len)}`], value: h });
  },
  // 126: slant height
  "MEN-CP010-SM-003": (_n, u, s) => {
    const finish = (run: number, h: number, pre: string | null, giv: string[]): Spec => {
      const l2 = h * h + run * run;
      const sd = surd(l2);
      return sp({
        given: giv, asked: askL, why: WHY_PYTH,
        lines: [...(pre ? [pre] : []), `l = \\sqrt{h^{2} + ${sh(run)}^{2}} = \\sqrt{${sh(h * h)} + ${sh(run * run)}} = \\sqrt{${sh(l2)}} = ${sd.tex}\\,${len(u.len)}`],
        value: sd.value,
      });
    };
    if (has(s, /half-base side/)) {
      const h = m1(s, new RegExp(`height ${NUM}`)), b = m1(s, new RegExp(`half-base side ${NUM}`));
      if (h === null || b === null) return null;
      return finish(b, h, null, [g("h", h, u.len), g("\\tfrac{a}{2}", b, u.len)]);
    }
    if (has(s, /conical frustum/)) {
      const m = new RegExp(`radii ${NUM} \\w+ and ${NUM} \\w+, and vertical height ${NUM}`).exec(s);
      if (!m) return null;
      const [R, r, h] = [Number(m[1]), Number(m[2]), Number(m[3])];
      return finish(R - r, h, `R - r = ${sh(R)} - ${sh(r)} = ${sh(R - r)}`, [g("R", R, u.len), g("r", r, u.len), g("h", h, u.len)]);
    }
    if (has(s, /frustum/)) {
      const m = new RegExp(`lower side ${NUM} \\w+, upper side ${NUM} \\w+, and vertical height ${NUM}`).exec(s);
      if (!m) return null;
      const [A, a, h] = [Number(m[1]), Number(m[2]), Number(m[3])];
      return finish((A - a) / 2, h, `\\frac{A - a}{2} = \\frac{${sh(A)} - ${sh(a)}}{2} = ${sh((A - a) / 2)}`, [g("A", A, u.len), g("a", a, u.len), g("h", h, u.len)]);
    }
    const a = m1(s, new RegExp(`base side ${NUM}`)), h = m1(s, new RegExp(`height ${NUM}`));
    if (a === null || h === null) return null;
    return finish(a / 2, h, `\\frac{a}{2} = ${sh(a / 2)}`, [g("a", a, u.len), g("h", h, u.len)]);
  },
  // 127: vertical height / larger radius / lower side from slant height
  "MEN-CP010-SM-004": (_n, u, s) => {
    const l = m1(s, new RegExp(`slant height ${NUM}`));
    if (l === null) return null;
    const why = T("The same right triangle: l² = h² + run². Rearrange for the missing side.", "वही समकोण त्रिभुज: l² = h² + दूरी²। छूटी हुई भुजा के लिए सूत्र उलटिए।", "ਉਹੀ ਸਮਕੋਣ ਤਿਕੋਣ: l² = h² + ਦੂਰੀ²। ਗੁੰਮ ਹੋਈ ਭੁਜਾ ਲਈ ਸੂਤਰ ਪਲਟੋ।");
    if (has(s, /larger radius/)) {
      const r = m1(s, new RegExp(`smaller radius ${NUM}`)), h = m1(s, new RegExp(`vertical height ${NUM}`));
      if (r === null || h === null) return null;
      const run = rt(l * l - h * h);
      return sp({ given: [g("r", r, u.len), g("h", h, u.len), g("l", l, u.len)], asked: T("larger radius", "बड़ी त्रिज्या", "ਵੱਡਾ ਅਰਧ-ਵਿਆਸ"), why, lines: [`R - r = \\sqrt{l^{2} - h^{2}} = \\sqrt{${sh(l * l)} - ${sh(h * h)}} = ${sh(run)}`, `R = r + ${sh(run)} = ${sh(r + run)}\\,${len(u.len)}`], value: r + run });
    }
    if (has(s, /lower-base side/)) {
      const a = m1(s, new RegExp(`upper-base side ${NUM}`)), h = m1(s, new RegExp(`vertical height ${NUM}`));
      if (a === null || h === null) return null;
      const run = rt(l * l - h * h);
      return sp({ given: [g("a", a, u.len), g("h", h, u.len), g("l", l, u.len)], asked: T("lower-base side", "निचले आधार की भुजा", "ਹੇਠਲੇ ਅਧਾਰ ਦੀ ਭੁਜਾ"), why, lines: [`\\frac{A - a}{2} = \\sqrt{l^{2} - h^{2}} = \\sqrt{${sh(l * l)} - ${sh(h * h)}} = ${sh(run)}`, `A = a + 2 \\times ${sh(run)} = ${sh(a + 2 * run)}\\,${len(u.len)}`], value: a + 2 * run });
    }
    const a = m1(s, new RegExp(`base side ${NUM}`));
    if (a === null) return null;
    const h = rt(l * l - (a / 2) ** 2);
    return sp({ given: [g("a", a, u.len), g("l", l, u.len)], asked: askH, why, lines: [`h = \\sqrt{l^{2} - (\\tfrac{a}{2})^{2}} = \\sqrt{${sh(l * l)} - ${sh((a / 2) ** 2)}} = ${sh(h)}\\,${len(u.len)}`], value: h });
  },
  // 128: lateral / total surface area of a pyramid
  "MEN-CP010-SM-005": (_n, u, s) => {
    const l = m1(s, new RegExp(`slant height ${NUM}`));
    if (l === null) return null;
    const lateral = has(s, /lateral/);
    const why = T("Each triangular face is ½ × base edge × slant height, so the lateral area is ½ × perimeter × slant height. Total area also adds the base.", "हर त्रिभुजाकार फलक का क्षेत्रफल ½ × आधार-किनारा × तिर्यक ऊँचाई है, इसलिए पार्श्व क्षेत्रफल = ½ × परिमाप × तिर्यक ऊँचाई। कुल क्षेत्रफल में आधार भी जुड़ता है।", "ਹਰ ਤਿਕੋਣੇ ਫਲਕ ਦਾ ਖੇਤਰਫਲ ½ × ਅਧਾਰ-ਕਿਨਾਰਾ × ਤਿਰਛੀ ਉਚਾਈ ਹੈ, ਇਸ ਲਈ ਪਾਸੇ ਦਾ ਖੇਤਰਫਲ = ½ × ਘੇਰਾ × ਤਿਰਛੀ ਉਚਾਈ। ਕੁੱਲ ਖੇਤਰਫਲ ਵਿੱਚ ਅਧਾਰ ਵੀ ਜੁੜਦਾ ਹੈ।");
    const ask = lateral ? T("lateral surface area", "पार्श्व पृष्ठीय क्षेत्रफल", "ਪਾਸੇ ਦੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ") : T("total surface area", "कुल पृष्ठीय क्षेत्रफल", "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ");
    const P0 = m1(s, new RegExp(`perimeter ${NUM}`));
    const B0 = m1(s, new RegExp(`base area ${NUM}`));
    const a0 = m1(s, new RegExp(`base side ${NUM}`));
    const P = P0 ?? (a0 !== null ? 4 * a0 : null);
    const B = B0 ?? (a0 !== null ? a0 * a0 : null);
    if (P === null || (B === null && !lateral)) return null;
    const L = 0.5 * P * l;
    const total = L + (B ?? 0);
    return sp({
      given: [P0 !== null ? `P = ${sh(P)}\\,${len(u.len)}` : g("a", a0!, u.len), g("l", l, u.len), ...(B0 !== null ? [`B = ${sh(B0)}\\,${au(u.len)}`] : [])],
      asked: ask, why,
      lines: [
        ...(P0 === null ? [`P = 4a = ${sh(P)}\\,${len(u.len)}`] : []),
        `S_{L} = \\frac{1}{2} P l = \\frac{1}{2} \\times ${sh(P)} \\times ${sh(l)} = ${sh(L)}\\,${au(u.len)}`,
        ...(lateral ? [] : [`B = ${sh(B!)}\\,${au(u.len)}`, `S_{T} = S_{L} + B = ${sh(L)} + ${sh(B!)} = ${sh(total)}\\,${au(u.len)}`]),
      ],
      value: lateral ? L : total,
    });
  },
  // 129: frustum volume (cone)
  "MEN-CP010-SM-006": (_n, u, s) => {
    const m = new RegExp(`radii ${NUM} \\w+ and ${NUM} \\w+, and vertical height ${NUM}`).exec(s);
    if (!m) return null;
    const [R, r, h] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const p = piOf(s);
    const k = (h / 3) * (R * R + R * r + r * r);
    return sp({
      given: [g("R", R, u.len), g("r", r, u.len), g("h", h, u.len), ...(p === null ? [] : [`\\pi = ${ptex(p)}`])],
      asked: askV, why: WHY_FR,
      lines: [`R^{2} + Rr + r^{2} = ${sh(R * R)} + ${sh(R * r)} + ${sh(r * r)} = ${sh(R * R + R * r + r * r)}`, `V = \\frac{\\pi h}{3}(R^{2} + Rr + r^{2}) = \\frac{${ptex(p)} \\times ${sh(h)}}{3} \\times ${sh(R * R + R * r + r * r)} = ${withPi(k, p)}\\,${vu(u.len)}`],
      value: val(k, p),
    });
  },
  // 130: frustum curved / total surface area (cone)
  "MEN-CP010-SM-007": (_n, u, s) => {
    const m = new RegExp(`radii ${NUM} \\w+ and ${NUM} \\w+, and slant height ${NUM}`).exec(s);
    if (!m) return null;
    const [R, r, l] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const p = piOf(s);
    const curved = has(s, /curved surface area/);
    const c = (R + r) * l, t = c + R * R + r * r;
    return sp({
      given: [g("R", R, u.len), g("r", r, u.len), g("l", l, u.len), ...(p === null ? [] : [`\\pi = ${ptex(p)}`])],
      asked: curved ? T("curved surface area", "वक्र पृष्ठीय क्षेत्रफल", "ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ") : T("total surface area", "कुल पृष्ठीय क्षेत्रफल", "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ"),
      why: curved ? T("The curved surface of a frustum is π(R + r)l.", "छिन्नक की वक्र सतह π(R + r)l होती है।", "ਛਿੰਨਕ ਦੀ ਵਕਰ ਸਤ੍ਹਾ π(R + r)l ਹੁੰਦੀ ਹੈ।") : T("Total = curved π(R + r)l plus the two circular ends πR² and πr².", "कुल = वक्र भाग π(R + r)l + दोनों गोल सिरे πR² और πr²।", "ਕੁੱਲ = ਵਕਰ ਹਿੱਸਾ π(R + r)l + ਦੋਵੇਂ ਗੋਲ ਸਿਰੇ πR² ਅਤੇ πr²।"),
      lines: curved
        ? [`S_{c} = \\pi (R + r) l = ${ptex(p)} \\times ${sh(R + r)} \\times ${sh(l)} = ${withPi(c, p)}\\,${au(u.len)}`]
        : [`S_{c} = \\pi (R + r) l = ${ptex(p)} \\times ${sh(R + r)} \\times ${sh(l)} = ${withPi(c, p)}\\,${au(u.len)}`, `\\text{§ends§} = \\pi (R^{2} + r^{2}) = ${ptex(p)} \\times ${sh(R * R + r * r)} = ${withPi(R * R + r * r, p)}\\,${au(u.len)}`, `S_{t} = ${withPi(c, p)} + ${withPi(R * R + r * r, p)} = ${withPi(t, p)}\\,${au(u.len)}`],
      value: val(curved ? c : t, p),
    });
  },
  // 131: frustum volume (similar bases / square pyramid frustum)
  "MEN-CP010-SM-008": (_n, u, s) => {
    const h = m1(s, new RegExp(`vertical height ${NUM}`));
    if (h === null) return null;
    const why = T("Frustum volume = (h/3)(A₁ + A₂ + √(A₁A₂)), where A₁ and A₂ are the two parallel base areas.", "छिन्नक का आयतन = (h/3)(A₁ + A₂ + √(A₁A₂)), जहाँ A₁ और A₂ दोनों समांतर आधारों के क्षेत्रफल हैं।", "ਛਿੰਨਕ ਦਾ ਆਇਤਨ = (h/3)(A₁ + A₂ + √(A₁A₂)), ਜਿੱਥੇ A₁ ਅਤੇ A₂ ਦੋਵੇਂ ਸਮਾਨਾਂਤਰ ਅਧਾਰਾਂ ਦੇ ਖੇਤਰਫਲ ਹਨ।");
    let A1: number, A2: number, giv: string[];
    if (has(s, /parallel-base areas/)) {
      const m = new RegExp(`areas ${NUM} (?:cm|m)² and ${NUM}`).exec(s);
      if (!m) return null;
      A1 = Number(m[1]); A2 = Number(m[2]); giv = [`A_{1} = ${sh(A1)}\\,${au(u.len)}`, `A_{2} = ${sh(A2)}\\,${au(u.len)}`];
    } else {
      const m = new RegExp(`lower side ${NUM} \\w+, upper side ${NUM}`).exec(s);
      if (!m) return null;
      A1 = Number(m[1]) ** 2; A2 = Number(m[2]) ** 2; giv = [g("A", Number(m[1]), u.len), g("a", Number(m[2]), u.len)];
    }
    const mid = rt(A1 * A2);
    const V = (h / 3) * (A1 + A2 + mid);
    return sp({ given: [...giv, g("h", h, u.len)], asked: askV, why, lines: [`A_{1} = ${sh(A1)},\\ A_{2} = ${sh(A2)},\\ \\sqrt{A_{1}A_{2}} = ${sh(mid)}`, `V = \\frac{h}{3}(A_{1} + A_{2} + \\sqrt{A_{1}A_{2}}) = \\frac{${sh(h)}}{3} \\times ${sh(A1 + A2 + mid)} = ${sh(V)}\\,${vu(u.len)}`], value: V });
  },
  // 132: lateral / total surface area of a pyramid-frustum
  "MEN-CP010-SM-009": (_n, u, s) => {
    const l = m1(s, new RegExp(`slant height ${NUM}`));
    if (l === null) return null;
    const lateral = has(s, /lateral/);
    let P1: number, P2: number, B1: number, B2: number, giv: string[];
    if (has(s, /perimeters/)) {
      const m = new RegExp(`perimeters ${NUM} \\w+ and ${NUM}`).exec(s);
      if (!m) return null;
      P1 = Number(m[1]); P2 = Number(m[2]); B1 = 0; B2 = 0; giv = [`P_{1} = ${sh(P1)}\\,${len(u.len)}`, `P_{2} = ${sh(P2)}\\,${len(u.len)}`];
    } else {
      const m = new RegExp(`lower side ${NUM} \\w+, upper side ${NUM}`).exec(s);
      if (!m) return null;
      const [A, a] = [Number(m[1]), Number(m[2])];
      P1 = 4 * A; P2 = 4 * a; B1 = A * A; B2 = a * a; giv = [g("A", A, u.len), g("a", a, u.len)];
    }
    const L = 0.5 * (P1 + P2) * l;
    return sp({
      given: [...giv, g("l", l, u.len)],
      asked: lateral ? T("lateral surface area", "पार्श्व पृष्ठीय क्षेत्रफल", "ਪਾਸੇ ਦੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ") : T("total surface area", "कुल पृष्ठीय क्षेत्रफल", "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ"),
      why: T("The side faces are trapeziums: lateral area = ½ × (sum of the two base perimeters) × slant height. Total area also adds both bases.", "पार्श्व फलक समलंब हैं: पार्श्व क्षेत्रफल = ½ × (दोनों आधारों के परिमापों का योग) × तिर्यक ऊँचाई। कुल क्षेत्रफल में दोनों आधार भी जुड़ते हैं।", "ਪਾਸੇ ਦੇ ਫਲਕ ਸਮਲੰਬ ਹਨ: ਪਾਸੇ ਦਾ ਖੇਤਰਫਲ = ½ × (ਦੋਵਾਂ ਅਧਾਰਾਂ ਦੇ ਘੇਰਿਆਂ ਦਾ ਜੋੜ) × ਤਿਰਛੀ ਉਚਾਈ। ਕੁੱਲ ਖੇਤਰਫਲ ਵਿੱਚ ਦੋਵੇਂ ਅਧਾਰ ਵੀ ਜੁੜਦੇ ਹਨ।"),
      lines: [
        ...(has(s, /perimeters/) ? [] : [`P_{1} = 4A = ${sh(P1)},\\ P_{2} = 4a = ${sh(P2)}`]),
        `S_{L} = \\frac{1}{2}(P_{1} + P_{2}) l = \\frac{1}{2} \\times ${sh(P1 + P2)} \\times ${sh(l)} = ${sh(L)}\\,${au(u.len)}`,
        ...(lateral ? [] : [`S_{T} = S_{L} + A^{2} + a^{2} = ${sh(L)} + ${sh(B1)} + ${sh(B2)} = ${sh(L + B1 + B2)}\\,${au(u.len)}`]),
      ],
      value: lateral ? L : L + B1 + B2,
    });
  },
  // 133: base side / base length from volume
  "MEN-CP010-SM-010": (_n, u, s) => {
    const V = m1(s, new RegExp(`volume ${NUM}`)), h = m1(s, new RegExp(`vertical height ${NUM}`));
    if (V === null || h === null) return null;
    if (has(s, /rectangular-base breadth/)) {
      const b = m1(s, new RegExp(`breadth ${NUM}`));
      if (b === null) return null;
      const l = (3 * V) / (b * h);
      return sp({ given: [`V = ${sh(V)}\\,${vu(u.len)}`, g("b", b, u.len), g("h", h, u.len)], asked: T("the other base length", "आधार की दूसरी लंबाई", "ਅਧਾਰ ਦੀ ਦੂਜੀ ਲੰਬਾਈ"), why: T("V = ⅓ × l × b × h, so l = 3V ÷ (b × h).", "V = ⅓ × l × b × h, इसलिए l = 3V ÷ (b × h)।", "V = ⅓ × l × b × h, ਇਸ ਲਈ l = 3V ÷ (b × h)।"), lines: [`l = \\frac{3V}{bh} = \\frac{3 \\times ${sh(V)}}{${sh(b)} \\times ${sh(h)}} = ${sh(l)}\\,${len(u.len)}`], value: l });
    }
    const a = rt((3 * V) / h);
    return sp({ given: [`V = ${sh(V)}\\,${vu(u.len)}`, g("h", h, u.len)], asked: T("side of the square base", "वर्गाकार आधार की भुजा", "ਵਰਗ ਅਧਾਰ ਦੀ ਭੁਜਾ"), why: T("V = ⅓ × a² × h, so a² = 3V ÷ h.", "V = ⅓ × a² × h, इसलिए a² = 3V ÷ h।", "V = ⅓ × a² × h, ਇਸ ਲਈ a² = 3V ÷ h।"), lines: [`a^{2} = \\frac{3V}{h} = \\frac{3 \\times ${sh(V)}}{${sh(h)}} = ${sh(a * a)} \\Rightarrow a = ${sh(a)}\\,${len(u.len)}`], value: a });
  },
  // 134: frustum height from volume (cone)
  "MEN-CP010-SM-011": (_n, u, s) => {
    const q = qty(s, "volume"), R = m1(s, new RegExp(`larger radius ${NUM}`)), r = m1(s, new RegExp(`smaller radius ${NUM}`));
    if (!q || !q.hasPi || R === null || r === null) return null;
    const c = R * R + R * r + r * r;
    const h = (3 * q.k) / c;
    return sp({ given: [`V = ${sh(q.k)}\\pi\\,${vu(u.len)}`, g("R", R, u.len), g("r", r, u.len)], asked: askH, why: T("V = (πh/3)(R² + Rr + r²). π cancels, so h = 3 × (V ÷ π) ÷ (R² + Rr + r²).", "V = (πh/3)(R² + Rr + r²)। π कट जाता है, इसलिए h = 3 × (V ÷ π) ÷ (R² + Rr + r²)।", "V = (πh/3)(R² + Rr + r²)। π ਕੱਟ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ h = 3 × (V ÷ π) ÷ (R² + Rr + r²)।"), lines: [`R^{2} + Rr + r^{2} = ${sh(c)}`, `h = \\frac{3 \\times ${sh(q.k)}}{${sh(c)}} = ${sh(h)}\\,${len(u.len)}`], value: h });
  },
  // 135: frustum height from volume (square pyramid)
  "MEN-CP010-SM-012": (_n, u, s) => {
    const V = m1(s, new RegExp(`volume ${NUM}`)), A = m1(s, new RegExp(`lower-base side ${NUM}`)), a = m1(s, new RegExp(`upper-base side ${NUM}`));
    if (V === null || A === null || a === null) return null;
    const c = A * A + A * a + a * a;
    const h = (3 * V) / c;
    return sp({ given: [`V = ${sh(V)}\\,${vu(u.len)}`, g("A", A, u.len), g("a", a, u.len)], asked: askH, why: T("V = (h/3)(A² + Aa + a²), so h = 3V ÷ (A² + Aa + a²).", "V = (h/3)(A² + Aa + a²), इसलिए h = 3V ÷ (A² + Aa + a²)।", "V = (h/3)(A² + Aa + a²), ਇਸ ਲਈ h = 3V ÷ (A² + Aa + a²)।"), lines: [`A^{2} + Aa + a^{2} = ${sh(A * A)} + ${sh(A * a)} + ${sh(a * a)} = ${sh(c)}`, `h = \\frac{3 \\times ${sh(V)}}{${sh(c)}} = ${sh(h)}\\,${len(u.len)}`], value: h });
  },
  // 136-139: similar solids
  "MEN-CP010-SM-013": (_n, _u, s) => simRatio(s, 3),
  "MEN-CP010-SM-014": (_n, _u, s) => simRatio(s, 2),
  "MEN-CP010-SM-015": (_n, _u, s) => simInverse(s, 3),
  "MEN-CP010-SM-016": (_n, _u, s) => simInverse(s, 2),
  // 140: pyramid : prism, same base and height
  "MEN-CP010-SM-017": (_n, u, s) => {
    const B = m1(s, new RegExp(`base area, ${NUM}`)), h = m1(s, new RegExp(`height, ${NUM}`));
    if (B === null || h === null) return null;
    return sp({ given: [`B = ${sh(B)}\\,${au(u.len)}`, g("h", h, u.len)], asked: askRatio, why: T("Pyramid = ⅓Bh, prism = Bh. Same base and height, so the ratio is ⅓ : 1.", "पिरामिड = ⅓Bh, प्रिज़्म = Bh। आधार और ऊँचाई समान हैं, इसलिए अनुपात ⅓ : 1 है।", "ਪਿਰਾਮਿਡ = ⅓Bh, ਪ੍ਰਿਜ਼ਮ = Bh। ਅਧਾਰ ਅਤੇ ਉਚਾਈ ਇੱਕੋ ਹਨ, ਇਸ ਲਈ ਅਨੁਪਾਤ ⅓ : 1 ਹੈ।"), lines: [`V_{\\text{§pyr§}} : V_{\\text{§prism§}} = \\frac{1}{3}Bh : Bh = 1 : 3`], value: 1, alt: 1 / 3 });
  },
  // 141: removed top / parent solid height
  "MEN-CP010-SM-018": (_n, u, s) => {
    const m = new RegExp(`dimensions ${NUM} cm and ${NUM} cm, and frustum height ${NUM}`).exec(s);
    if (!m) return null;
    const [L, l, H] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const top = (H * l) / (L - l);
    const parent = top + H;
    const wantParent = has(s, /complete parent/);
    return sp({
      given: [g("L", L, u.len), g("l", l, u.len), g("H", H, u.len)],
      asked: wantParent ? T("height of the complete solid", "पूरे ठोस की ऊँचाई", "ਪੂਰੇ ਠੋਸ ਦੀ ਉਚਾਈ") : T("height of the removed top", "कटे हुए ऊपरी भाग की ऊँचाई", "ਕੱਟੇ ਹੋਏ ਉੱਪਰਲੇ ਹਿੱਸੇ ਦੀ ਉਚਾਈ"),
      why: T("The small top solid is similar to the whole solid, so heights are in the same ratio as the linear sizes: x : (x + H) = l : L.", "ऊपरी छोटा ठोस पूरे ठोस के समरूप है, इसलिए ऊँचाइयों का अनुपात रैखिक मापों के अनुपात के बराबर है: x : (x + H) = l : L।", "ਉੱਪਰਲਾ ਛੋਟਾ ਠੋਸ ਪੂਰੇ ਠੋਸ ਦੇ ਸਮਰੂਪ ਹੈ, ਇਸ ਲਈ ਉਚਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਰੇਖਿਕ ਮਾਪਾਂ ਦੇ ਅਨੁਪਾਤ ਦੇ ਬਰਾਬਰ ਹੈ: x : (x + H) = l : L।"),
      lines: [`\\frac{x}{x + H} = \\frac{l}{L} \\Rightarrow x = \\frac{H \\times l}{L - l} = \\frac{${sh(H)} \\times ${sh(l)}}{${sh(L)} - ${sh(l)}} = ${sh(top)}\\,${len(u.len)}`, ...(wantParent ? [`x + H = ${sh(top)} + ${sh(H)} = ${sh(parent)}\\,${len(u.len)}`] : [])],
      value: wantParent ? parent : top,
    });
  },
  // 142: cross-section parallel to the base
  "MEN-CP010-SM-019": (_n, u, s) => {
    const a = m1(s, new RegExp(`base side ${NUM}`)), h = m1(s, new RegExp(`and height ${NUM}`)), d = m1(s, new RegExp(`is ${NUM} cm from the apex`));
    if (a === null || h === null || d === null) return null;
    const x = (a * d) / h;
    return sp({ given: [g("a", a, u.len), g("h", h, u.len), g("d", d, u.len)], asked: T("side of the cross-section", "अनुप्रस्थ काट की भुजा", "ਕਰਾਸ-ਸੈਕਸ਼ਨ ਦੀ ਭੁਜਾ"), why: T("The cut section is similar to the base, so its side is in the same ratio as its distance from the apex.", "कटा हुआ भाग आधार के समरूप है, इसलिए उसकी भुजा शीर्ष से दूरी के अनुपात में है।", "ਕੱਟਿਆ ਹੋਇਆ ਹਿੱਸਾ ਅਧਾਰ ਦੇ ਸਮਰੂਪ ਹੈ, ਇਸ ਲਈ ਉਸ ਦੀ ਭੁਜਾ ਸਿਖਰ ਤੋਂ ਦੂਰੀ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ।"), lines: [`\\frac{x}{a} = \\frac{d}{h} \\Rightarrow x = ${sh(a)} \\times \\frac{${sh(d)}}{${sh(h)}} = ${sh(x)}\\,${len(u.len)}`], value: x });
  },
  // 143: frustum capacity in litres
  "MEN-CP010-SM-020": (_n, _u, s) => {
    const R = m1(s, new RegExp(`larger radius is ${NUM}`)), r = m1(s, new RegExp(`smaller radius is ${NUM}`)), h = m1(s, new RegExp(`vertical height is ${NUM}`)), p = piOf(s);
    if (R === null || r === null || h === null || p === null) return null;
    const c = R * R + R * r + r * r;
    const V = (p * h * c) / 3;
    return sp({ given: [g("R", R, "cm"), g("r", r, "cm"), g("h", h, "cm"), `\\pi = ${ptex(p)}`], asked: T("capacity in litres", "लीटर में धारिता", "ਲਿਟਰ ਵਿੱਚ ਸਮਰੱਥਾ"), why: T("Find the frustum volume in cm³, then 1000 cm³ = 1 litre.", "छिन्नक का आयतन cm³ में निकालिए, फिर 1000 cm³ = 1 लीटर।", "ਛਿੰਨਕ ਦਾ ਆਇਤਨ cm³ ਵਿੱਚ ਕੱਢੋ, ਫਿਰ 1000 cm³ = 1 ਲਿਟਰ।"), lines: [`R^{2} + Rr + r^{2} = ${sh(R * R)} + ${sh(R * r)} + ${sh(r * r)} = ${sh(c)}`, `V = \\frac{\\pi h}{3}(R^{2} + Rr + r^{2}) = \\frac{${ptex(p)} \\times ${sh(h)}}{3} \\times ${sh(c)} = ${sh(V)}\\,\\text{cm}^{3}`, `\\frac{${sh(V)}}{1000} = ${sh(V / 1000)}\\,\\text{§litre§}`], value: V / 1000 });
  },
  // 144: covering cost of the four triangular faces
  "MEN-CP010-SM-021": (_n, u, s) => {
    const a = m1(s, new RegExp(`base side ${NUM}`)), l = m1(s, new RegExp(`slant height ${NUM}`)), rate = m1(s, new RegExp(`₹${NUM}`));
    if (a === null || l === null || rate === null) return null;
    const area = 2 * a * l;
    return sp({ given: [g("a", a, u.len), g("l", l, u.len), `₹${sh(rate)}\\ /\\ ${au(u.len)}`], asked: T("total covering cost", "कुल ढकने का खर्च", "ਕੁੱਲ ਢਕਣ ਦਾ ਖਰਚ"), why: T("Four triangles, each ½ × a × l, so lateral area = 2al. Then multiply by the rate.", "चार त्रिभुज, हर एक ½ × a × l, इसलिए पार्श्व क्षेत्रफल = 2al। फिर दर से गुणा कीजिए।", "ਚਾਰ ਤਿਕੋਣ, ਹਰ ਇੱਕ ½ × a × l, ਇਸ ਲਈ ਪਾਸੇ ਦਾ ਖੇਤਰਫਲ = 2al। ਫਿਰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।"), lines: [`S_{L} = 4 \\times \\frac{1}{2} a l = 2 \\times ${sh(a)} \\times ${sh(l)} = ${sh(area)}\\,${au(u.len)}`, `\\text{§cost§} = ${sh(area)} \\times ${sh(rate)} = ₹${sh(area * rate)}`], value: area * rate });
  },
  "MEN-CP010-SM-022": (_n, _u, s) => scaleChange(s, 3),
  "MEN-CP010-SM-023": (_n, _u, s) => scaleChange(s, 2),
  // 147: face slant height from lateral / total surface area
  "MEN-CP010-SM-024": (_n, u, s) => {
    const a = m1(s, new RegExp(`base side ${NUM}`)), S = m1(s, new RegExp(`surface area ${NUM}`));
    if (a === null || S === null) return null;
    const lateral = has(s, /lateral/);
    const l = lateral ? S / (2 * a) : (S - a * a) / (2 * a);
    return sp({ given: [g("a", a, u.len), `${lateral ? "S_{L}" : "S_{T}"} = ${sh(S)}\\,${au(u.len)}`], asked: askL, why: T(lateral ? "Lateral area of a square pyramid = 2al, so l = S ÷ 2a." : "Total area = a² + 2al, so l = (S − a²) ÷ 2a.", lateral ? "वर्गाकार पिरामिड का पार्श्व क्षेत्रफल = 2al, इसलिए l = S ÷ 2a।" : "कुल क्षेत्रफल = a² + 2al, इसलिए l = (S − a²) ÷ 2a।", lateral ? "ਵਰਗ ਪਿਰਾਮਿਡ ਦਾ ਪਾਸੇ ਦਾ ਖੇਤਰਫਲ = 2al, ਇਸ ਲਈ l = S ÷ 2a।" : "ਕੁੱਲ ਖੇਤਰਫਲ = a² + 2al, ਇਸ ਲਈ l = (S − a²) ÷ 2a।"), lines: [lateral ? `l = \\frac{S_{L}}{2a} = \\frac{${sh(S)}}{2 \\times ${sh(a)}} = ${sh(l)}\\,${len(u.len)}` : `l = \\frac{S_{T} - a^{2}}{2a} = \\frac{${sh(S)} - ${sh(a * a)}}{2 \\times ${sh(a)}} = ${sh(l)}\\,${len(u.len)}`], value: l });
  },
  // 148: frustum slant height from curved / total surface area (cone)
  "MEN-CP010-SM-025": (_n, u, s) => {
    const R = m1(s, new RegExp(`larger radius ${NUM}`)), r = m1(s, new RegExp(`smaller radius ${NUM}`));
    const q = qty(s, "surface area");
    if (R === null || r === null || !q || !q.hasPi) return null;
    const curved = has(s, /curved surface area/);
    const c = curved ? q.k : q.k - (R * R + r * r);
    const l = c / (R + r);
    return sp({ given: [g("R", R, u.len), g("r", r, u.len), `${curved ? "S_{c}" : "S_{t}"} = ${sh(q.k)}\\pi\\,${au(u.len)}`], asked: askL, why: T(curved ? "Curved area = π(R + r)l, so l = (S ÷ π) ÷ (R + r)." : "Total = π(R + r)l + π(R² + r²). Remove the two ends first, then divide by π(R + r).", curved ? "वक्र क्षेत्रफल = π(R + r)l, इसलिए l = (S ÷ π) ÷ (R + r)।" : "कुल = π(R + r)l + π(R² + r²)। पहले दोनों सिरे घटाइए, फिर π(R + r) से भाग दीजिए।", curved ? "ਵਕਰ ਖੇਤਰਫਲ = π(R + r)l, ਇਸ ਲਈ l = (S ÷ π) ÷ (R + r)।" : "ਕੁੱਲ = π(R + r)l + π(R² + r²)। ਪਹਿਲਾਂ ਦੋਵੇਂ ਸਿਰੇ ਘਟਾਓ, ਫਿਰ π(R + r) ਨਾਲ ਭਾਗ ਕਰੋ।"), lines: [...(curved ? [] : [`\\text{§curved§} = ${sh(q.k)} - (${sh(R * R)} + ${sh(r * r)}) = ${sh(c)}`]), `l = \\frac{${sh(c)}}{R + r} = \\frac{${sh(c)}}{${sh(R + r)}} = ${sh(l)}\\,${len(u.len)}`], value: l });
  },
  // 149: regular-polygon frustum slant height from lateral / total surface area
  "MEN-CP010-SM-026": (_n, u, s) => {
    const mp = new RegExp(`perimeters ${NUM} \\w+ and ${NUM}`).exec(s);
    if (!mp) return null;
    const [P1, P2] = [Number(mp[1]), Number(mp[2])];
    const S = m1(s, new RegExp(`(?:lateral|total) surface area ${NUM}`));
    if (S === null) return null;
    const lateral = has(s, /lateral/);
    let base = 0;
    if (!lateral) {
      const mb = new RegExp(`base areas ${NUM} \\S+ and ${NUM}`).exec(s);
      if (!mb) return null;
      base = Number(mb[1]) + Number(mb[2]);
    }
    const L = S - base;
    const l = (2 * L) / (P1 + P2);
    return sp({ given: [`P_{1} = ${sh(P1)}\\,${len(u.len)}`, `P_{2} = ${sh(P2)}\\,${len(u.len)}`, `${lateral ? "S_{L}" : "S_{T}"} = ${sh(S)}\\,${au(u.len)}`], asked: askL, why: T("Lateral area = ½(P₁ + P₂)l, so l = 2 × lateral ÷ (P₁ + P₂). If the total area is given, subtract the two bases first.", "पार्श्व क्षेत्रफल = ½(P₁ + P₂)l, इसलिए l = 2 × पार्श्व ÷ (P₁ + P₂)। कुल क्षेत्रफल दिया हो तो पहले दोनों आधार घटाइए।", "ਪਾਸੇ ਦਾ ਖੇਤਰਫਲ = ½(P₁ + P₂)l, ਇਸ ਲਈ l = 2 × ਪਾਸੇ ਦਾ ÷ (P₁ + P₂)। ਕੁੱਲ ਖੇਤਰਫਲ ਦਿੱਤਾ ਹੋਵੇ ਤਾਂ ਪਹਿਲਾਂ ਦੋਵੇਂ ਅਧਾਰ ਘਟਾਓ।"), lines: [...(lateral ? [] : [`S_{L} = ${sh(S)} - ${sh(base)} = ${sh(L)}`]), `l = \\frac{2 S_{L}}{P_{1} + P_{2}} = \\frac{2 \\times ${sh(L)}}{${sh(P1 + P2)}} = ${sh(l)}\\,${len(u.len)}`], value: l });
  },
};

function simRatio(s: string, pow: 2 | 3): Spec | null {
  const m = /ratio (\d+):(\d+)/.exec(s);
  if (!m) return null;
  const [a, b] = [Number(m[1]), Number(m[2])];
  const [x, y] = simp(a ** pow, b ** pow);
  return sp({
    given: [`h_{1} : h_{2} = ${a} : ${b}`],
    asked: askRatio,
    why: pow === 3
      ? T("The pyramids are similar. Cube each number in the height ratio to get the volume ratio.", "दोनों पिरामिड समरूप हैं। आयतनों का अनुपात निकालने के लिए ऊँचाइयों के अनुपात की दोनों संख्याओं का घन लें।", "ਦੋਵੇਂ ਪਿਰਾਮਿਡ ਸਮਰੂਪ ਹਨ। ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰਨ ਲਈ ਉਚਾਈਆਂ ਦੇ ਅਨੁਪਾਤ ਦੀਆਂ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਦਾ ਘਣ ਕੱਢੋ।")
      : T("The pyramids are similar. Square each number in the height ratio to get the surface area ratio.", "दोनों पिरामिड समरूप हैं। पृष्ठीय क्षेत्रफलों का अनुपात निकालने के लिए ऊँचाइयों के अनुपात की दोनों संख्याओं का वर्ग लें।", "ਦੋਵੇਂ ਪਿਰਾਮਿਡ ਸਮਰੂਪ ਹਨ। ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰਨ ਲਈ ਉਚਾਈਆਂ ਦੇ ਅਨੁਪਾਤ ਦੀਆਂ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਦਾ ਵਰਗ ਕੱਢੋ।"),
    lines: [`${pow === 3 ? "V_{1} : V_{2}" : "S_{1} : S_{2}"} = ${a}^{${pow}} : ${b}^{${pow}} = ${sh(x)} : ${sh(y)}`],
    value: x,
  });
}
function simInverse(s: string, pow: 2 | 3): Spec | null {
  const m = /ratio (\d+):(\d+)/.exec(s);
  if (!m) return null;
  const [a, b] = [Number(m[1]), Number(m[2])];
  const root = (x: number) => (pow === 3 ? Math.round(Math.cbrt(x) * 1e6) / 1e6 : Math.round(Math.sqrt(x) * 1e6) / 1e6);
  const [x, y] = simp(root(a), root(b));
  return sp({
    given: [`${pow === 3 ? "V_{1} : V_{2}" : "S_{1} : S_{2}"} = ${a} : ${b}`],
    asked: askRatio,
    why: T(`${pow === 3 ? "Volumes" : "Areas"} go as the ${pow === 3 ? "cube" : "square"} of the linear ratio, so take the ${pow === 3 ? "cube" : "square"} root of each term.`, `${pow === 3 ? "आयतन" : "क्षेत्रफल"} रैखिक अनुपात के ${pow === 3 ? "घन" : "वर्ग"} के अनुपात में होते हैं, इसलिए हर पद का ${pow === 3 ? "घनमूल" : "वर्गमूल"} लीजिए।`, `${pow === 3 ? "ਆਇਤਨ" : "ਖੇਤਰਫਲ"} ਰੇਖਿਕ ਅਨੁਪਾਤ ਦੇ ${pow === 3 ? "ਘਣ" : "ਵਰਗ"} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਹਰ ਪਦ ਦਾ ${pow === 3 ? "ਘਣਮੂਲ" : "ਵਰਗਮੂਲ"} ਲਓ।`),
    lines: [`l_{1} : l_{2} = ${pow === 3 ? "\\sqrt[3]{" + a + "} : \\sqrt[3]{" + b + "}" : "\\sqrt{" + a + "} : \\sqrt{" + b + "}"} = ${sh(x)} : ${sh(y)}`],
    value: x,
  });
}
function scaleChange(s: string, pow: 2 | 3): Spec | null {
  const x = m1(s, new RegExp(`${NUM}% of its original`));
  if (x === null) return null;
  const k = x / 100;
  const out = (k ** pow - 1) * 100;
  const up = out >= 0;
  const kp = Math.round(k ** pow * 1e6) / 1e6;
  return sp({
    given: [`k = ${sh(k)}`],
    asked: T(`percentage change in ${pow === 3 ? "volume" : "surface area"}`, `${pow === 3 ? "आयतन" : "पृष्ठीय क्षेत्रफल"} में प्रतिशत परिवर्तन`, `${pow === 3 ? "ਆਇਤਨ" : "ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ"} ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਬਦਲਾਅ`),
    why: T(`When every length is multiplied by k, ${pow === 3 ? "volume" : "area"} is multiplied by k${pow === 3 ? "³" : "²"}.`, `हर लंबाई को k से गुणा करने पर ${pow === 3 ? "आयतन" : "क्षेत्रफल"} k${pow === 3 ? "³" : "²"} से गुणा होता है।`, `ਹਰ ਲੰਬਾਈ ਨੂੰ k ਨਾਲ ਗੁਣਾ ਕਰਨ ਤੇ ${pow === 3 ? "ਆਇਤਨ" : "ਖੇਤਰਫਲ"} k${pow === 3 ? "³" : "²"} ਨਾਲ ਗੁਣਾ ਹੁੰਦਾ ਹੈ।`),
    lines: [`k^{${pow}} = ${sh(k)}^{${pow}} = ${sh(kp)}`, `(${sh(kp)} - 1) \\times 100 = ${sh(Math.round(out * 1e4) / 1e4)}\\%\\ ${up ? "\\text{§inc§}" : "\\text{§dec§}"}`],
    value: Math.abs(out),
  });
}
