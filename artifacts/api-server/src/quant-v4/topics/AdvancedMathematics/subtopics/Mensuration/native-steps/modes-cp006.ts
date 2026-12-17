import { T, ar, f, g, ln, sq, isInt, type ModeFn } from "./native-steps-core";

const PI = 22 / 7;
const P7 = "\\frac{22}{7}";
const piNote = T("Take π = 22/7.", "π = 22/7 लीजिए।", "π = 22/7 ਲਓ।");
const wp = (x: ReturnType<typeof T>) => T(`${x.en} ${piNote.en}`, `${x.hi} ${piNote.hi}`, `${x.pa} ${piNote.pa}`);
const wireNote = T(
  "The same wire is only reshaped, so its length (the perimeter) stays the same.",
  "तार वही रहता है, केवल आकार बदलता है, इसलिए उसकी लंबाई (परिमाप) वही रहती है।",
  "ਤਾਰ ਉਹੀ ਰਹਿੰਦੀ ਹੈ, ਸਿਰਫ਼ ਆਕਾਰ ਬਦਲਦਾ ਹੈ, ਇਸ ਲਈ ਉਸ ਦੀ ਲੰਬਾਈ (ਪਰਿਮਾਪ) ਉਹੀ ਰਹਿੰਦੀ ਹੈ।",
);
const wire = (x: ReturnType<typeof T>) => T(`${wireNote.en} ${x.en}`, `${wireNote.hi} ${x.hi}`, `${wireNote.pa} ${x.pa}`);
const k2 = T("Areas scale by k², lengths and perimeters by k.", "क्षेत्रफल k² के अनुसार और लंबाई व परिमाप k के अनुसार बदलते हैं।", "ਖੇਤਰਫਲ k² ਅਨੁਸਾਰ ਅਤੇ ਲੰਬਾਈ ਤੇ ਪਰਿਮਾਪ k ਅਨੁਸਾਰ ਬਦਲਦੇ ਹਨ।");
const lenAsk = T("the length", "लंबाई", "ਲੰਬਾਈ");

export const CP006_MODES: Record<string, ModeFn> = {
  convertCentimetresToMetres: ([v]) => ({
    given: [`${f(v)}\\,\\text{cm}`],
    asked: T("the length in metres", "लंबाई मीटर में", "ਲੰਬਾਈ ਮੀਟਰ ਵਿੱਚ"),
    why: T("1 m = 100 cm, so divide by 100.", "1 m = 100 cm, इसलिए 100 से भाग दीजिए।", "1 m = 100 cm, ਇਸ ਲਈ 100 ਨਾਲ ਭਾਗ ਦਿਓ।"),
    lines: [`${f(v)}\\,\\text{cm} = \\frac{${f(v)}}{100}\\,\\text{m} = ${f(v / 100)}\\,\\text{m}`],
    value: v / 100,
  }),
  convertMetresToCentimetres: ([v]) => ({
    given: [`${f(v)}\\,\\text{m}`],
    asked: T("the length in centimetres", "लंबाई सेंटीमीटर में", "ਲੰਬਾਈ ਸੈਂਟੀਮੀਟਰ ਵਿੱਚ"),
    why: T("1 m = 100 cm, so multiply by 100.", "1 m = 100 cm, इसलिए 100 से गुणा कीजिए।", "1 m = 100 cm, ਇਸ ਲਈ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
    lines: [`${f(v)}\\,\\text{m} = ${f(v)} \\times 100\\,\\text{cm} = ${f(v * 100)}\\,\\text{cm}`],
    value: v * 100,
  }),
  convertSquareCentimetresToSquareMetres: ([v]) => ({
    given: [`${f(v)}\\,\\text{cm}^{2}`],
    asked: T("the area in square metres", "क्षेत्रफल वर्ग मीटर में", "ਖੇਤਰਫਲ ਵਰਗ ਮੀਟਰ ਵਿੱਚ"),
    why: T(
      "1 m = 100 cm, so 1 m² = 100 × 100 = 10000 cm². Divide by 10000 (not 100).",
      "1 m = 100 cm, इसलिए 1 m² = 100 × 100 = 10000 cm²। 10000 से भाग दीजिए (100 से नहीं)।",
      "1 m = 100 cm, ਇਸ ਲਈ 1 m² = 100 × 100 = 10000 cm²। 10000 ਨਾਲ ਭਾਗ ਦਿਓ (100 ਨਾਲ ਨਹੀਂ)।",
    ),
    lines: [`${f(v)}\\,\\text{cm}^{2} = \\frac{${f(v)}}{10000}\\,\\text{m}^{2} = ${f(v / 10000)}\\,\\text{m}^{2}`],
    value: v / 10000,
  }),
  convertSquareMetresToSquareCentimetres: ([v]) => ({
    given: [`${f(v)}\\,\\text{m}^{2}`],
    asked: T("the area in square centimetres", "क्षेत्रफल वर्ग सेंटीमीटर में", "ਖੇਤਰਫਲ ਵਰਗ ਸੈਂਟੀਮੀਟਰ ਵਿੱਚ"),
    why: T(
      "1 m² = 100 × 100 = 10000 cm². Multiply by 10000 (not 100).",
      "1 m² = 100 × 100 = 10000 cm²। 10000 से गुणा कीजिए (100 से नहीं)।",
      "1 m² = 100 × 100 = 10000 cm²। 10000 ਨਾਲ ਗੁਣਾ ਕਰੋ (100 ਨਾਲ ਨਹੀਂ)।",
    ),
    lines: [`${f(v)}\\,\\text{m}^{2} = ${f(v)} \\times 10000\\,\\text{cm}^{2} = ${f(v * 10000)}\\,\\text{cm}^{2}`],
    value: v * 10000,
  }),
  findRectangleAreaWithMixedLengthUnits: ([L, B]) => ({
    given: [g("l", L, "m"), g("b", B, "cm")],
    asked: T("area in square metres", "क्षेत्रफल वर्ग मीटर में", "ਖੇਤਰਫਲ ਵਰਗ ਮੀਟਰ ਵਿੱਚ"),
    why: T("Units differ. First change the breadth to metres, then multiply.", "इकाइयाँ अलग हैं। पहले चौड़ाई को मीटर में बदलिए, फिर गुणा कीजिए।", "ਇਕਾਈਆਂ ਵੱਖਰੀਆਂ ਹਨ। ਪਹਿਲਾਂ ਚੌੜਾਈ ਨੂੰ ਮੀਟਰ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ਗੁਣਾ ਕਰੋ।"),
    lines: [`b = ${f(B)}\\,\\text{cm} = ${f(B / 100)}\\,\\text{m}`, `A = ${f(L)} \\times ${f(B / 100)} = ${f((L * B) / 100)}\\,\\text{m}^{2}`],
    value: (L * B) / 100,
  }),
  findRectanglePerimeterWithMixedLengthUnits: ([L, B]) => ({
    given: [g("l", L, "m"), g("b", B, "cm")],
    asked: T("perimeter in metres", "परिमाप मीटर में", "ਪਰਿਮਾਪ ਮੀਟਰ ਵਿੱਚ"),
    why: T("Change the width to metres first, then P = 2(l + b).", "पहले चौड़ाई को मीटर में बदलिए, फिर P = 2(l + b)।", "ਪਹਿਲਾਂ ਚੌੜਾਈ ਨੂੰ ਮੀਟਰ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ P = 2(l + b)।"),
    lines: [`b = ${f(B)}\\,\\text{cm} = ${f(B / 100)}\\,\\text{m}`, `P = 2(${f(L)} + ${f(B / 100)}) = ${f(2 * (L + B / 100))}\\,\\text{m}`],
    value: 2 * (L + B / 100),
  }),
  findMissingRectangleLengthWithMixedUnits: ([A, B]) => ({
    given: [g("A", A, "m²"), g("b", B, "cm")],
    asked: T("length in metres", "लंबाई मीटर में", "ਲੰਬਾਈ ਮੀਟਰ ਵਿੱਚ"),
    why: T("Area is in m², so change the breadth to metres, then l = A ÷ b.", "क्षेत्रफल m² में है, इसलिए चौड़ाई को मीटर में बदलिए, फिर l = A ÷ b।", "ਖੇਤਰਫਲ m² ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਚੌੜਾਈ ਨੂੰ ਮੀਟਰ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ l = A ÷ b।"),
    lines: [`b = ${f(B)}\\,\\text{cm} = ${f(B / 100)}\\,\\text{m}`, `l = \\frac{A}{b} = \\frac{${f(A)}}{${f(B / 100)}} = ${f(A / (B / 100))}\\,\\text{m}`],
    value: A / (B / 100),
  }),
  findSquareAreaAfterSideUnitConversion: ([s]) => ({
    given: [g("s", s, "cm")],
    asked: T("area in square metres", "क्षेत्रफल वर्ग मीटर में", "ਖੇਤਰਫਲ ਵਰਗ ਮੀਟਰ ਵਿੱਚ"),
    why: T("Change the side to metres first, then square it.", "पहले भुजा को मीटर में बदलिए, फिर उसका वर्ग कीजिए।", "ਪਹਿਲਾਂ ਭੁਜਾ ਨੂੰ ਮੀਟਰ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ਉਸ ਦਾ ਵਰਗ ਕਰੋ।"),
    lines: [`s = ${f(s)}\\,\\text{cm} = ${f(s / 100)}\\,\\text{m}`, `A = ${f(s / 100)}^{2} = ${f(sq(s / 100))}\\,\\text{m}^{2}`],
    value: sq(s / 100),
  }),
  findPerimeterAfterLinearScaling: ([P, k]) => ({
    given: [g("P", P, "m"), `k = ${f(k)}`],
    asked: T("the new perimeter", "नया परिमाप", "ਨਵਾਂ ਪਰਿਮਾਪ"),
    why: k2,
    lines: [`P' = k \\times P = ${f(k)} \\times ${f(P)} = ${f(k * P)}\\,\\text{m}`],
    value: k * P,
  }),
  findAreaAfterLinearScaling: ([k, A]) => ({
    given: [`k = ${f(k)}`, g("A", A, "m²")],
    asked: T("the new area", "नया क्षेत्रफल", "ਨਵਾਂ ਖੇਤਰਫਲ"),
    why: k2,
    lines: [`A' = k^{2} \\times A = ${f(k)}^{2} \\times ${f(A)} = ${f(sq(k) * A)}\\,\\text{m}^{2}`],
    value: sq(k) * A,
  }),
  findLinearScaleFactorFromPerimeters: ([p1, p2]) => ({
    given: [g("P_{1}", p1, "m"), g("P_{2}", p2, "m")],
    asked: T("the linear scale factor", "रैखिक पैमाना गुणक", "ਰੇਖੀ ਪੈਮਾਨਾ ਗੁਣਕ"),
    why: T("Perimeters are lengths, so they follow the scale factor directly: k = P₂ ÷ P₁.", "परिमाप लंबाई है, इसलिए वह सीधे गुणक के अनुसार बदलता है: k = P₂ ÷ P₁।", "ਪਰਿਮਾਪ ਲੰਬਾਈ ਹੈ, ਇਸ ਲਈ ਉਹ ਸਿੱਧਾ ਗੁਣਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ: k = P₂ ÷ P₁।"),
    lines: [`k = \\frac{P_{2}}{P_{1}} = \\frac{${f(p2)}}{${f(p1)}} = ${f(p2 / p1)}`],
    value: p2 / p1,
  }),
  findLinearScaleFactorFromAreas: ([a1, a2]) => {
    const k = Math.sqrt(a2 / a1);
    if (!isInt(k)) return null;
    return {
      given: [g("A_{1}", a1, "m²"), g("A_{2}", a2, "m²")],
      asked: T("the linear scale factor", "रैखिक पैमाना गुणक", "ਰੇਖੀ ਪੈਮਾਨਾ ਗੁਣਕ"),
      why: T("Areas scale by k², so take the square root of the area ratio.", "क्षेत्रफल k² के अनुसार बदलते हैं, इसलिए क्षेत्रफलों के अनुपात का वर्गमूल लीजिए।", "ਖੇਤਰਫਲ k² ਅਨੁਸਾਰ ਬਦਲਦੇ ਹਨ, ਇਸ ਲਈ ਖੇਤਰਫਲਾਂ ਦੇ ਅਨੁਪਾਤ ਦਾ ਵਰਗਮੂਲ ਲਓ।"),
      lines: [`k^{2} = \\frac{A_{2}}{A_{1}} = \\frac{${f(a2)}}{${f(a1)}} = ${f(a2 / a1)}`, `k = \\sqrt{${f(a2 / a1)}} = ${f(k)}`],
      value: k,
    };
  },
  findOriginalAreaFromScaledArea: ([k, A]) => ({
    given: [`k = ${f(k)}`, g("A'", A, "m²")],
    asked: T("the original area", "मूल क्षेत्रफल", "ਮੂਲ ਖੇਤਰਫਲ"),
    why: T("New area = k² × original area, so original = new ÷ k².", "नया क्षेत्रफल = k² × मूल क्षेत्रफल, इसलिए मूल = नया ÷ k²।", "ਨਵਾਂ ਖੇਤਰਫਲ = k² × ਮੂਲ ਖੇਤਰਫਲ, ਇਸ ਲਈ ਮੂਲ = ਨਵਾਂ ÷ k²।"),
    lines: [`A = \\frac{A'}{k^{2}} = \\frac{${f(A)}}{${f(k)}^{2}} = ${f(A / sq(k))}\\,\\text{m}^{2}`],
    value: A / sq(k),
  }),
  findAreaPercentIncreaseAfterUniformScaling: ([p]) => ({
    given: [`p = ${f(p)}\\%`],
    asked: T("percentage increase in area", "क्षेत्रफल में प्रतिशत वृद्धि", "ਖੇਤਰਫਲ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ"),
    why: T("Each length becomes (1 + p/100) times, so area becomes (1 + p/100)² times.", "हर लंबाई (1 + p/100) गुना हो जाती है, इसलिए क्षेत्रफल (1 + p/100)² गुना हो जाता है।", "ਹਰ ਲੰਬਾਈ (1 + p/100) ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਖੇਤਰਫਲ (1 + p/100)² ਗੁਣਾ ਹੋ ਜਾਂਦਾ ਹੈ।"),
    tip: T("Shortcut: increase = 2p + p²/100.", "शॉर्टकट: वृद्धि = 2p + p²/100।", "ਸ਼ਾਰਟਕੱਟ: ਵਾਧਾ = 2p + p²/100।"),
    lines: [`(1 + \\frac{${f(p)}}{100})^{2} = ${f(sq(1 + p / 100))}`, `\\text{§rise§} = (${f(sq(1 + p / 100))} - 1) \\times 100 = ${f((sq(1 + p / 100) - 1) * 100)}\\%`],
    value: (sq(1 + p / 100) - 1) * 100,
  }),
  findAreaPercentDecreaseAfterUniformScaling: ([p]) => ({
    given: [`p = ${f(p)}\\%`],
    asked: T("percentage decrease in area", "क्षेत्रफल में प्रतिशत कमी", "ਖੇਤਰਫਲ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਕਮੀ"),
    why: T("Each length becomes (1 − p/100) times, so area becomes (1 − p/100)² times.", "हर लंबाई (1 − p/100) गुना हो जाती है, इसलिए क्षेत्रफल (1 − p/100)² गुना हो जाता है।", "ਹਰ ਲੰਬਾਈ (1 − p/100) ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਖੇਤਰਫਲ (1 − p/100)² ਗੁਣਾ ਹੋ ਜਾਂਦਾ ਹੈ।"),
    tip: T("Shortcut: decrease = 2p − p²/100.", "शॉर्टकट: कमी = 2p − p²/100।", "ਸ਼ਾਰਟਕੱਟ: ਕਮੀ = 2p − p²/100।"),
    lines: [`(1 - \\frac{${f(p)}}{100})^{2} = ${f(sq(1 - p / 100))}`, `\\text{§fall§} = (1 - ${f(sq(1 - p / 100))}) \\times 100 = ${f((1 - sq(1 - p / 100)) * 100)}\\%`],
    value: (1 - sq(1 - p / 100)) * 100,
  }),
  findAreaPercentIncreaseAfterIndependentDimensionChanges: ([a, b]) => ({
    given: [`a = ${f(a)}\\%`, `b = ${f(b)}\\%`],
    asked: T("percentage change in area", "क्षेत्रफल में प्रतिशत परिवर्तन", "ਖੇਤਰਫਲ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਤਬਦੀਲੀ"),
    why: T(
      "Length becomes (1 + a/100) times and breadth becomes (1 − b/100) times. Area is the product of the two factors.",
      "लंबाई (1 + a/100) गुना और चौड़ाई (1 − b/100) गुना हो जाती है। क्षेत्रफल इन दोनों गुणकों का गुणनफल है।",
      "ਲੰਬਾਈ (1 + a/100) ਗੁਣਾ ਅਤੇ ਚੌੜਾਈ (1 − b/100) ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ। ਖੇਤਰਫਲ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਗੁਣਕਾਂ ਦਾ ਗੁਣਨਫਲ ਹੈ।",
    ),
    tip: T("Shortcut: change = a − b − ab/100.", "शॉर्टकट: परिवर्तन = a − b − ab/100।", "ਸ਼ਾਰਟਕੱਟ: ਤਬਦੀਲੀ = a − b − ab/100।"),
    lines: [`(1 + ${f(a / 100)})(1 - ${f(b / 100)}) = ${f(1 + a / 100)} \\times ${f(1 - b / 100)} = ${f((1 + a / 100) * (1 - b / 100))}`, `\\text{§rise§} = (${f((1 + a / 100) * (1 - b / 100))} - 1) \\times 100 = ${f(((1 + a / 100) * (1 - b / 100) - 1) * 100)}\\%`],
    value: ((1 + a / 100) * (1 - b / 100) - 1) * 100,
  }),
  findNewAreaAfterPercentageDimensionChanges: ([A, a, b], u) => ({
    given: [g("A", A, "m²"), `a = ${f(a)}\\%`, `b = ${f(b)}\\%`],
    asked: T("the new area", "नया क्षेत्रफल", "ਨਵਾਂ ਖੇਤਰਫਲ"),
    why: T("Multiply the old area by the length factor and the breadth factor.", "पुराने क्षेत्रफल को लंबाई के गुणक और चौड़ाई के गुणक से गुणा कीजिए।", "ਪੁਰਾਣੇ ਖੇਤਰਫਲ ਨੂੰ ਲੰਬਾਈ ਦੇ ਗੁਣਕ ਅਤੇ ਚੌੜਾਈ ਦੇ ਗੁਣਕ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
    lines: [`A' = ${f(A)} \\times ${f(1 + a / 100)} \\times ${f(1 - b / 100)} = ${f(A * (1 + a / 100) * (1 - b / 100))}\\,${ar("m")}`],
    value: A * (1 + a / 100) * (1 - b / 100),
  }),
  findActualLengthFromMapScale: ([sc, d]) => ({
    given: [`1\\,\\text{cm} = ${f(sc)}\\,\\text{m}`, g("d", d, "cm")],
    asked: T("actual distance in metres", "वास्तविक दूरी मीटर में", "ਅਸਲ ਦੂਰੀ ਮੀਟਰ ਵਿੱਚ"),
    why: T("Each 1 cm on the map is the scale value in real life. Multiply.", "नक्शे का हर 1 cm वास्तविक जीवन में पैमाने के मान के बराबर है। गुणा कीजिए।", "ਨਕਸ਼ੇ ਦਾ ਹਰ 1 cm ਅਸਲ ਜ਼ਿੰਦਗੀ ਵਿੱਚ ਪੈਮਾਨੇ ਦੇ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ। ਗੁਣਾ ਕਰੋ।"),
    lines: [`D = ${f(d)} \\times ${f(sc)} = ${f(d * sc)}\\,\\text{m}`],
    value: d * sc,
  }),
  findMapLengthFromActualScale: ([sc, D]) => ({
    given: [`1\\,\\text{cm} = ${f(sc)}\\,\\text{m}`, g("D", D, "m")],
    asked: T("map length in centimetres", "नक्शे पर लंबाई सेंटीमीटर में", "ਨਕਸ਼ੇ ਉੱਤੇ ਲੰਬਾਈ ਸੈਂਟੀਮੀਟਰ ਵਿੱਚ"),
    why: T("Divide the real distance by the metres each cm stands for.", "वास्तविक दूरी को भाग दीजिए उस मान से जितने मीटर 1 cm दर्शाता है।", "ਅਸਲ ਦੂਰੀ ਨੂੰ ਉਸ ਮੁੱਲ ਨਾਲ ਭਾਗ ਦਿਓ ਜਿੰਨੇ ਮੀਟਰ 1 cm ਦਰਸਾਉਂਦਾ ਹੈ।"),
    lines: [`d = \\frac{${f(D)}}{${f(sc)}} = ${f(D / sc)}\\,\\text{cm}`],
    value: D / sc,
  }),
  findActualAreaFromMapAreaScale: ([a, sc]) => ({
    given: [g("a", a, "cm²"), `1\\,\\text{cm} = ${f(sc)}\\,\\text{m}`],
    asked: T("actual area in square metres", "वास्तविक क्षेत्रफल वर्ग मीटर में", "ਅਸਲ ਖੇਤਰਫਲ ਵਰਗ ਮੀਟਰ ਵਿੱਚ"),
    why: T(
      "Area follows the square of the scale: 1 cm² on the map = (scale)² m² in real life.",
      "क्षेत्रफल पैमाने के वर्ग के अनुसार बदलता है: नक्शे का 1 cm² = (पैमाना)² m²।",
      "ਖੇਤਰਫਲ ਪੈਮਾਨੇ ਦੇ ਵਰਗ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ: ਨਕਸ਼ੇ ਦਾ 1 cm² = (ਪੈਮਾਨਾ)² m²।",
    ),
    lines: [`1\\,\\text{cm}^{2} = ${f(sc)}^{2} = ${f(sq(sc))}\\,\\text{m}^{2}`, `A = ${f(a)} \\times ${f(sq(sc))} = ${f(a * sq(sc))}\\,\\text{m}^{2}`],
    value: a * sq(sc),
  }),
  findMapAreaFromActualAreaScale: ([sc, A]) => ({
    given: [`1\\,\\text{cm} = ${f(sc)}\\,\\text{m}`, g("A", A, "m²")],
    asked: T("map area in square centimetres", "नक्शे पर क्षेत्रफल वर्ग सेंटीमीटर में", "ਨਕਸ਼ੇ ਉੱਤੇ ਖੇਤਰਫਲ ਵਰਗ ਸੈਂਟੀਮੀਟਰ ਵਿੱਚ"),
    why: T("1 cm² on the map stands for (scale)² m², so divide by the square of the scale.", "नक्शे का 1 cm² = (पैमाना)² m², इसलिए पैमाने के वर्ग से भाग दीजिए।", "ਨਕਸ਼ੇ ਦਾ 1 cm² = (ਪੈਮਾਨਾ)² m², ਇਸ ਲਈ ਪੈਮਾਨੇ ਦੇ ਵਰਗ ਨਾਲ ਭਾਗ ਦਿਓ।"),
    lines: [`1\\,\\text{cm}^{2} = ${f(sq(sc))}\\,\\text{m}^{2}`, `a = \\frac{${f(A)}}{${f(sq(sc))}} = ${f(A / sq(sc))}\\,\\text{cm}^{2}`],
    value: A / sq(sc),
  }),
  findActualPlotAreaFromPlanDimensions: ([l, b, sc]) => ({
    given: [`${f(l)} \\times ${f(b)}\\,\\text{cm}`, `1\\,\\text{cm} = ${f(sc)}\\,\\text{m}`],
    asked: T("actual area of the plot", "भूखंड का वास्तविक क्षेत्रफल", "ਪਲਾਟ ਦਾ ਅਸਲ ਖੇਤਰਫਲ"),
    why: T("Convert each side to its real length first, then multiply.", "पहले हर भुजा को वास्तविक लंबाई में बदलिए, फिर गुणा कीजिए।", "ਪਹਿਲਾਂ ਹਰ ਭੁਜਾ ਨੂੰ ਅਸਲ ਲੰਬਾਈ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ਗੁਣਾ ਕਰੋ।"),
    lines: [`l = ${f(l)} \\times ${f(sc)} = ${f(l * sc)}\\,\\text{m}, \\quad b = ${f(b)} \\times ${f(sc)} = ${f(b * sc)}\\,\\text{m}`, `A = ${f(l * sc)} \\times ${f(b * sc)} = ${f(l * b * sq(sc))}\\,\\text{m}^{2}`],
    value: l * b * sq(sc),
  }),
  findRectangleLengthFromSquareWire: ([s, b]) => ({
    given: [g("s", s, "cm"), g("b", b, "cm")],
    asked: T("length of the rectangle", "आयत की लंबाई", "ਆਇਤ ਦੀ ਲੰਬਾਈ"),
    why: wire(T("Square perimeter 4s = 2(l + b).", "वर्ग का परिमाप 4s = 2(l + b)।", "ਵਰਗ ਦਾ ਪਰਿਮਾਪ 4s = 2(l + b)।")),
    lines: [`2(l + b) = 4s = ${f(4 * s)} \\Rightarrow l + b = ${f(2 * s)}`, `l = ${f(2 * s)} - ${f(b)} = ${f(2 * s - b)}\\,\\text{cm}`],
    value: 2 * s - b,
  }),
  findSquareSideFromRectangleWire: ([L, B]) => ({
    given: [g("l", L, "cm"), g("b", B, "cm")],
    asked: T("side of the square", "वर्ग की भुजा", "ਵਰਗ ਦੀ ਭੁਜਾ"),
    why: wire(T("Rectangle perimeter 2(l + b) = 4s.", "आयत का परिमाप 2(l + b) = 4s।", "ਆਇਤ ਦਾ ਪਰਿਮਾਪ 2(l + b) = 4s।")),
    lines: [`4s = 2(${f(L)} + ${f(B)}) = ${f(2 * (L + B))}`, `s = \\frac{${f(2 * (L + B))}}{4} = ${f((L + B) / 2)}\\,\\text{cm}`],
    value: (L + B) / 2,
  }),
  findCircleRadiusFromSquareWire: ([s]) => ({
    given: [g("s", s, "cm")],
    asked: T("radius of the circle", "वृत्त की त्रिज्या", "ਚੱਕਰ ਦਾ ਅਰਧ-ਵਿਆਸ"),
    why: wp(wire(T("Square perimeter 4s = circumference 2πr.", "वर्ग का परिमाप 4s = वृत्त की परिधि 2πr।", "ਵਰਗ ਦਾ ਪਰਿਮਾਪ 4s = ਚੱਕਰ ਦਾ ਘੇਰਾ 2πr।"))),
    lines: [`2\\pi r = 4s = ${f(4 * s)}`, `r = \\frac{${f(4 * s)} \\times 7}{2 \\times 22} = ${f((4 * s * 7) / 44)}\\,\\text{cm}`],
    value: (4 * s * 7) / 44,
  }),
  findSquareSideFromCircularWire: ([r]) => ({
    given: [g("r", r, "cm")],
    asked: T("side of the square", "वर्ग की भुजा", "ਵਰਗ ਦੀ ਭੁਜਾ"),
    why: wp(wire(T("Circumference 2πr = square perimeter 4s.", "वृत्त की परिधि 2πr = वर्ग का परिमाप 4s।", "ਚੱਕਰ ਦਾ ਘੇਰਾ 2πr = ਵਰਗ ਦਾ ਪਰਿਮਾਪ 4s।"))),
    lines: [`4s = 2\\pi r = 2 \\times ${P7} \\times ${f(r)} = ${f(2 * PI * r)}`, `s = \\frac{${f(2 * PI * r)}}{4} = ${f((2 * PI * r) / 4)}\\,\\text{cm}`],
    value: (2 * PI * r) / 4,
  }),
  findCircleRadiusFromRectangleWire: ([L, B]) => ({
    given: [g("l", L, "cm"), g("b", B, "cm")],
    asked: T("radius of the circle", "वृत्त की त्रिज्या", "ਚੱਕਰ ਦਾ ਅਰਧ-ਵਿਆਸ"),
    why: wp(wire(T("Rectangle perimeter 2(l + b) = circumference 2πr, so r = (l + b) ÷ π.", "आयत का परिमाप 2(l + b) = परिधि 2πr, इसलिए r = (l + b) ÷ π।", "ਆਇਤ ਦਾ ਪਰਿਮਾਪ 2(l + b) = ਘੇਰਾ 2πr, ਇਸ ਲਈ r = (l + b) ÷ π।"))),
    lines: [`2\\pi r = 2(${f(L)} + ${f(B)}) \\Rightarrow r = \\frac{(${f(L)} + ${f(B)}) \\times 7}{22} = ${f(((L + B) * 7) / 22)}\\,\\text{cm}`],
    value: ((L + B) * 7) / 22,
  }),
  findEquilateralTriangleSideFromSquareWire: ([s]) => ({
    given: [g("s", s, "cm")],
    asked: T("side of the triangle", "त्रिभुज की भुजा", "ਤਿਕੋਣ ਦੀ ਭੁਜਾ"),
    why: wire(T("Square perimeter 4s = triangle perimeter 3a.", "वर्ग का परिमाप 4s = त्रिभुज का परिमाप 3a।", "ਵਰਗ ਦਾ ਪਰਿਮਾਪ 4s = ਤਿਕੋਣ ਦਾ ਪਰਿਮਾਪ 3a।")),
    lines: [`3a = 4s = ${f(4 * s)}`, `a = \\frac{${f(4 * s)}}{3} = ${f((4 * s) / 3)}\\,\\text{cm}`],
    value: (4 * s) / 3,
  }),
  findRegularHexagonSideFromSquareWire: ([s]) => ({
    given: [g("s", s, "cm")],
    asked: T("side of the hexagon", "षट्भुज की भुजा", "ਛੇ-ਭੁਜਾ ਦੀ ਭੁਜਾ"),
    why: wire(T("Square perimeter 4s = hexagon perimeter 6a.", "वर्ग का परिमाप 4s = षट्भुज का परिमाप 6a।", "ਵਰਗ ਦਾ ਪਰਿਮਾਪ 4s = ਛੇ-ਭੁਜਾ ਦਾ ਪਰਿਮਾਪ 6a।")),
    lines: [`6a = 4s = ${f(4 * s)}`, `a = \\frac{${f(4 * s)}}{6} = ${f((4 * s) / 6)}\\,\\text{cm}`],
    value: (4 * s) / 6,
  }),
  findSquareAreaFromRectangleWire: ([L, B]) => ({
    given: [g("l", L, "cm"), g("b", B, "cm")],
    asked: T("area of the square", "वर्ग का क्षेत्रफल", "ਵਰਗ ਦਾ ਖੇਤਰਫਲ"),
    why: wire(T("Find the square's side from the rectangle's perimeter, then square it.", "आयत के परिमाप से वर्ग की भुजा निकालिए, फिर उसका वर्ग कीजिए।", "ਆਇਤ ਦੇ ਪਰਿਮਾਪ ਤੋਂ ਵਰਗ ਦੀ ਭੁਜਾ ਕੱਢੋ, ਫਿਰ ਉਸ ਦਾ ਵਰਗ ਕਰੋ।")),
    lines: [`s = \\frac{2(${f(L)} + ${f(B)})}{4} = ${f((L + B) / 2)}\\,\\text{cm}`, `A = s^{2} = ${f((L + B) / 2)}^{2} = ${f(sq((L + B) / 2))}\\,\\text{cm}^{2}`],
    value: sq((L + B) / 2),
  }),
  findAreaDifferenceSquareRectangleSamePerimeter: ([L, B]) => ({
    given: [g("l", L, "cm"), g("b", B, "cm")],
    asked: T("increase in the enclosed area", "घिरे क्षेत्रफल में वृद्धि", "ਘਿਰੇ ਖੇਤਰਫਲ ਵਿੱਚ ਵਾਧਾ"),
    why: wire(T("Find the rectangle's area, the square's area, and subtract.", "आयत का क्षेत्रफल और वर्ग का क्षेत्रफल निकालिए, फिर घटाइए।", "ਆਇਤ ਦਾ ਖੇਤਰਫਲ ਅਤੇ ਵਰਗ ਦਾ ਖੇਤਰਫਲ ਕੱਢੋ, ਫਿਰ ਘਟਾਓ।")),
    lines: [`s = \\frac{${f(L)} + ${f(B)}}{2} = ${f((L + B) / 2)} \\Rightarrow \\text{§sqarea§} = ${f(sq((L + B) / 2))}`, `\\text{§rect§} = ${f(L)} \\times ${f(B)} = ${f(L * B)}`, `\\Delta A = ${f(sq((L + B) / 2))} - ${f(L * B)} = ${f(sq((L + B) / 2) - L * B)}\\,\\text{cm}^{2}`],
    value: sq((L + B) / 2) - L * B,
  }),
  findMaximumRectangleAreaForFixedPerimeter: ([P]) => ({
    given: [g("P", P, "m")],
    asked: T("the greatest possible area", "अधिकतम संभव क्षेत्रफल", "ਵੱਧ ਤੋਂ ਵੱਧ ਸੰਭਵ ਖੇਤਰਫਲ"),
    why: T(
      "For a fixed perimeter, the rectangle with the greatest area is a square. Side = P ÷ 4.",
      "निश्चित परिमाप में सबसे अधिक क्षेत्रफल वर्ग का होता है। भुजा = P ÷ 4।",
      "ਨਿਸ਼ਚਿਤ ਪਰਿਮਾਪ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਖੇਤਰਫਲ ਵਰਗ ਦਾ ਹੁੰਦਾ ਹੈ। ਭੁਜਾ = P ÷ 4।",
    ),
    lines: [`s = \\frac{${f(P)}}{4} = ${f(P / 4)}\\,\\text{m}`, `A = s^{2} = ${f(sq(P / 4))}\\,\\text{m}^{2}`],
    value: sq(P / 4),
  }),
  findAreaDifferenceCircleSquareSamePerimeter: ([P]) => {
    const r = (P * 7) / 44;
    const s = P / 4;
    return {
      given: [g("P", P, "m")],
      asked: T("by how much the circle's area is greater", "वृत्त का क्षेत्रफल कितना अधिक है", "ਚੱਕਰ ਦਾ ਖੇਤਰਫਲ ਕਿੰਨਾ ਵੱਧ ਹੈ"),
      why: wp(T(
        "Find the circle's radius from 2πr = P, the square's side from 4s = P, then subtract the two areas.",
        "2πr = P से वृत्त की त्रिज्या और 4s = P से वर्ग की भुजा निकालिए, फिर दोनों क्षेत्रफल घटाइए।",
        "2πr = P ਤੋਂ ਚੱਕਰ ਦਾ ਅਰਧ-ਵਿਆਸ ਅਤੇ 4s = P ਤੋਂ ਵਰਗ ਦੀ ਭੁਜਾ ਕੱਢੋ, ਫਿਰ ਦੋਵੇਂ ਖੇਤਰਫਲ ਘਟਾਓ।",
      )),
      lines: [`r = \\frac{${f(P)} \\times 7}{44} = ${f(r)}, \\quad \\text{§circle§} = ${P7} \\times ${f(r)}^{2} = ${f(PI * sq(r))}`, `s = \\frac{${f(P)}}{4} = ${f(s)}, \\quad \\text{§sqarea§} = ${f(sq(s))}`, `\\Delta A = ${f(PI * sq(r))} - ${f(sq(s))} = ${f(PI * sq(r) - sq(s))}\\,\\text{m}^{2}`],
      value: PI * sq(r) - sq(s),
    };
  },
  findRectangleBreadthFromCircularWireAndLength: ([r, L]) => ({
    given: [g("r", r, "cm"), g("l", L, "cm")],
    asked: T("breadth of the rectangle", "आयत की चौड़ाई", "ਆਇਤ ਦੀ ਚੌੜਾਈ"),
    why: wp(wire(T("Circumference 2πr = 2(l + b), so l + b = πr.", "परिधि 2πr = 2(l + b), इसलिए l + b = πr।", "ਘੇਰਾ 2πr = 2(l + b), ਇਸ ਲਈ l + b = πr।"))),
    lines: [`l + b = \\pi r = ${P7} \\times ${f(r)} = ${f(PI * r)}`, `b = ${f(PI * r)} - ${f(L)} = ${f(PI * r - L)}\\,\\text{cm}`],
    value: PI * r - L,
  }),
  findCircleAreaFromSquareWire: ([s]) => {
    const r = (4 * s * 7) / 44;
    return {
      given: [g("s", s, "cm")],
      asked: T("area of the circle", "वृत्त का क्षेत्रफल", "ਚੱਕਰ ਦਾ ਖੇਤਰਫਲ"),
      why: wp(wire(T("Find r from 2πr = 4s, then area = πr².", "2πr = 4s से r निकालिए, फिर क्षेत्रफल = πr²।", "2πr = 4s ਤੋਂ r ਕੱਢੋ, ਫਿਰ ਖੇਤਰਫਲ = πr²।"))),
      lines: [`r = \\frac{4s \\times 7}{44} = \\frac{${f(4 * s)} \\times 7}{44} = ${f(r)}\\,\\text{cm}`, `A = \\pi r^{2} = ${P7} \\times ${f(r)}^{2} = ${f(PI * sq(r))}\\,\\text{cm}^{2}`],
      value: PI * sq(r),
    };
  },
  findSquareAreaFromCircularWire: ([r]) => ({
    given: [g("r", r, "cm")],
    asked: T("area of the square", "वर्ग का क्षेत्रफल", "ਵਰਗ ਦਾ ਖੇਤਰਫਲ"),
    why: wp(wire(T("Find the square's side from 4s = 2πr, then square it.", "4s = 2πr से वर्ग की भुजा निकालिए, फिर उसका वर्ग कीजिए।", "4s = 2πr ਤੋਂ ਵਰਗ ਦੀ ਭੁਜਾ ਕੱਢੋ, ਫਿਰ ਉਸ ਦਾ ਵਰਗ ਕਰੋ।"))),
    lines: [`s = \\frac{2\\pi r}{4} = \\frac{${f(2 * PI * r)}}{4} = ${f((2 * PI * r) / 4)}\\,\\text{cm}`, `A = s^{2} = ${f(sq((2 * PI * r) / 4))}\\,\\text{cm}^{2}`],
    value: sq((2 * PI * r) / 4),
  }),
};
void ln;
