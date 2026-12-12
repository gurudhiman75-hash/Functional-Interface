import { T, ar, f, g, ln, sq, isInt, type ModeFn } from "./native-steps-core";

const PI = 22 / 7;
const P7 = "\\frac{22}{7}";
const piNote = T("Take π = 22/7.", "π = 22/7 लीजिए।", "π = 22/7 ਲਓ।");
const withPi = (x: ReturnType<typeof T>) => T(`${x.en} ${piNote.en}`, `${x.hi} ${piNote.hi}`, `${x.pa} ${piNote.pa}`);
const rs = (v: number, per: string) => `R = ₹${f(v)}/\\text{${per}}`;
const money = (v: number) => `₹${f(v)}`;

const askArea = T("area of the path", "रास्ते का क्षेत्रफल", "ਰਸਤੇ ਦਾ ਖੇਤਰਫਲ");
const askWidth = T("width of the path", "रास्ते की चौड़ाई", "ਰਸਤੇ ਦੀ ਚੌੜਾਈ");
const askCost = T("total cost", "कुल खर्च", "ਕੁੱਲ ਖਰਚ");
const askTiles = T("number of tiles", "टाइलों की संख्या", "ਟਾਈਲਾਂ ਦੀ ਗਿਣਤੀ");

function quadW(L: number, B: number, A: number, outer: boolean) {
  const s = L + B;
  const disc = outer ? sq(s) + 4 * A : sq(s) - 4 * A;
  if (disc < 0) return null;
  const root = Math.sqrt(disc);
  return { s, disc, root, w: outer ? (root - s) / 4 : (s - root) / 4 };
}

export const CP004_MODES: Record<string, ModeFn> = {
  findOuterRectangularPathArea: ([L, B, w], u) => ({
    given: [g("l", L, u.len), g("b", B, u.len), g("w", w, u.len)],
    asked: askArea,
    why: T(
      "Path outside = (whole figure including the path) − (inner rectangle). The whole figure is 2w longer and 2w broader.",
      "बाहर का रास्ता = (रास्ते सहित पूरी आकृति) − (भीतरी आयत)। पूरी आकृति की लंबाई और चौड़ाई 2w बढ़ जाती है।",
      "ਬਾਹਰ ਦਾ ਰਸਤਾ = (ਰਸਤੇ ਸਮੇਤ ਪੂਰੀ ਆਕ੍ਰਿਤੀ) − (ਅੰਦਰਲਾ ਆਇਤ)। ਪੂਰੀ ਆਕ੍ਰਿਤੀ ਦੀ ਲੰਬਾਈ ਤੇ ਚੌੜਾਈ 2w ਵੱਧ ਜਾਂਦੀ ਹੈ।",
    ),
    lines: [`A = (l + 2w)(b + 2w) - lb = ${f(L + 2 * w)} \\times ${f(B + 2 * w)} - ${f(L * B)} = ${f((L + 2 * w) * (B + 2 * w))} - ${f(L * B)} = ${f((L + 2 * w) * (B + 2 * w) - L * B)}\\,${ar(u.len)}`],
    value: (L + 2 * w) * (B + 2 * w) - L * B,
  }),
  findInnerRectangularPathArea: ([L, B, w], u) => ({
    given: [g("l", L, u.len), g("b", B, u.len), g("w", w, u.len)],
    asked: askArea,
    why: T(
      "Path inside = (whole rectangle) − (inner rectangle). The inner rectangle is 2w shorter and 2w narrower.",
      "भीतर का रास्ता = (पूरा आयत) − (भीतरी आयत)। भीतरी आयत की लंबाई और चौड़ाई 2w घट जाती है।",
      "ਅੰਦਰ ਦਾ ਰਸਤਾ = (ਪੂਰਾ ਆਇਤ) − (ਅੰਦਰਲਾ ਆਇਤ)। ਅੰਦਰਲੇ ਆਇਤ ਦੀ ਲੰਬਾਈ ਤੇ ਚੌੜਾਈ 2w ਘੱਟ ਜਾਂਦੀ ਹੈ।",
    ),
    lines: [`A = lb - (l - 2w)(b - 2w) = ${f(L * B)} - ${f(L - 2 * w)} \\times ${f(B - 2 * w)} = ${f(L * B)} - ${f((L - 2 * w) * (B - 2 * w))} = ${f(L * B - (L - 2 * w) * (B - 2 * w))}\\,${ar(u.len)}`],
    value: L * B - (L - 2 * w) * (B - 2 * w),
  }),
  findOuterSquarePathArea: ([a, w], u) => ({
    given: [g("a", a, u.len), g("w", w, u.len)],
    asked: askArea,
    why: T(
      "Outer square has side a + 2w. Path = outer square − inner square.",
      "बाहरी वर्ग की भुजा a + 2w होती है। रास्ता = बाहरी वर्ग − भीतरी वर्ग।",
      "ਬਾਹਰੀ ਵਰਗ ਦੀ ਭੁਜਾ a + 2w ਹੁੰਦੀ ਹੈ। ਰਸਤਾ = ਬਾਹਰੀ ਵਰਗ − ਅੰਦਰਲਾ ਵਰਗ।",
    ),
    lines: [`A = (a + 2w)^{2} - a^{2} = ${f(a + 2 * w)}^{2} - ${f(a)}^{2} = ${f(sq(a + 2 * w))} - ${f(sq(a))} = ${f(sq(a + 2 * w) - sq(a))}\\,${ar(u.len)}`],
    value: sq(a + 2 * w) - sq(a),
  }),
  findInnerSquarePathArea: ([a, w], u) => ({
    given: [g("a", a, u.len), g("w", w, u.len)],
    asked: askArea,
    why: T(
      "Inner square has side a − 2w. Path = whole square − inner square.",
      "भीतरी वर्ग की भुजा a − 2w होती है। रास्ता = पूरा वर्ग − भीतरी वर्ग।",
      "ਅੰਦਰਲੇ ਵਰਗ ਦੀ ਭੁਜਾ a − 2w ਹੁੰਦੀ ਹੈ। ਰਸਤਾ = ਪੂਰਾ ਵਰਗ − ਅੰਦਰਲਾ ਵਰਗ।",
    ),
    lines: [`A = a^{2} - (a - 2w)^{2} = ${f(sq(a))} - ${f(a - 2 * w)}^{2} = ${f(sq(a))} - ${f(sq(a - 2 * w))} = ${f(sq(a) - sq(a - 2 * w))}\\,${ar(u.len)}`],
    value: sq(a) - sq(a - 2 * w),
  }),
  findOuterCircularPathArea: ([r, w], u) => ({
    given: [g("r", r, u.len), g("w", w, u.len)],
    asked: askArea,
    why: withPi(T(
      "Outer radius = r + w. Path = π(R² − r²).",
      "बाहरी त्रिज्या = r + w। रास्ता = π(R² − r²)।",
      "ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ = r + w। ਰਸਤਾ = π(R² − r²)।",
    )),
    lines: [`R = r + w = ${f(r + w)}`, `A = \\pi (R^{2} - r^{2}) = ${P7} \\times (${f(r + w)}^{2} - ${f(r)}^{2}) = ${P7} \\times ${f(sq(r + w) - sq(r))} = ${f(PI * (sq(r + w) - sq(r)))}\\,${ar(u.len)}`],
    value: PI * (sq(r + w) - sq(r)),
  }),
  findInnerCircularPathArea: ([R, w], u) => ({
    given: [g("R", R, u.len), g("w", w, u.len)],
    asked: askArea,
    why: withPi(T(
      "Inner radius = R − w. Path = π(R² − r²).",
      "भीतरी त्रिज्या = R − w। रास्ता = π(R² − r²)।",
      "ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ = R − w। ਰਸਤਾ = π(R² − r²)।",
    )),
    lines: [`r = R - w = ${f(R - w)}`, `A = \\pi (R^{2} - r^{2}) = ${P7} \\times (${f(R)}^{2} - ${f(R - w)}^{2}) = ${P7} \\times ${f(sq(R) - sq(R - w))} = ${f(PI * (sq(R) - sq(R - w)))}\\,${ar(u.len)}`],
    value: PI * (sq(R) - sq(R - w)),
  }),
  findRectangularPathCost: ([L, B, w, rate]) => {
    const A = (L + 2 * w) * (B + 2 * w) - L * B;
    return {
      given: [g("l", L, "m"), g("b", B, "m"), g("w", w, "m"), rs(rate, "m²")],
      asked: askCost,
      why: T(
        "First find the area of the outside path, then multiply by the rate per m².",
        "पहले बाहर के रास्ते का क्षेत्रफल निकालिए, फिर प्रति m² दर से गुणा कीजिए।",
        "ਪਹਿਲਾਂ ਬਾਹਰ ਦੇ ਰਸਤੇ ਦਾ ਖੇਤਰਫਲ ਕੱਢੋ, ਫਿਰ ਪ੍ਰਤੀ m² ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      ),
      lines: [`A = (l + 2w)(b + 2w) - lb = ${f(L + 2 * w)} \\times ${f(B + 2 * w)} - ${f(L * B)} = ${f(A)}\\,\\text{m}^{2}`, `\\text{§cost§} = ${f(A)} \\times ${f(rate)} = ${money(A * rate)}`],
      value: A * rate,
    };
  },
  findCircularPathCost: ([r, w, rate]) => {
    const A = PI * (sq(r + w) - sq(r));
    return {
      given: [g("r", r, "m"), g("w", w, "m"), rs(rate, "m²")],
      asked: askCost,
      why: withPi(T(
        "Find the area of the circular path π(R² − r²), then multiply by the rate.",
        "वृत्ताकार रास्ते का क्षेत्रफल π(R² − r²) निकालिए, फिर दर से गुणा कीजिए।",
        "ਗੋਲ ਰਸਤੇ ਦਾ ਖੇਤਰਫਲ π(R² − r²) ਕੱਢੋ, ਫਿਰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      )),
      lines: [`A = ${P7} \\times (${f(r + w)}^{2} - ${f(r)}^{2}) = ${f(A)}\\,\\text{m}^{2}`, `\\text{§cost§} = ${f(A)} \\times ${f(rate)} = ${money(A * rate)}`],
      value: A * rate,
    };
  },
  findOuterSquarePathWidthFromArea: ([a, A], u) => {
    const R2 = sq(a) + A;
    const side = Math.sqrt(R2);
    if (!isInt(side)) return null;
    const w = (side - a) / 2;
    return {
      given: [g("a", a, u.len), g("A", A, `${u.len}²`)],
      asked: askWidth,
      why: T(
        "Outer square area = inner square + path. Take the square root to get the outer side, then the extra length is shared on both sides (2w).",
        "बाहरी वर्ग का क्षेत्रफल = भीतरी वर्ग + रास्ता। वर्गमूल लेकर बाहरी भुजा निकालिए; बढ़ी हुई लंबाई दोनों ओर (2w) बँटती है।",
        "ਬਾਹਰੀ ਵਰਗ ਦਾ ਖੇਤਰਫਲ = ਅੰਦਰਲਾ ਵਰਗ + ਰਸਤਾ। ਵਰਗਮੂਲ ਲੈ ਕੇ ਬਾਹਰੀ ਭੁਜਾ ਕੱਢੋ; ਵਧੀ ਹੋਈ ਲੰਬਾਈ ਦੋਵੇਂ ਪਾਸੇ (2w) ਵੰਡੀ ਜਾਂਦੀ ਹੈ।",
      ),
      lines: [`(a + 2w)^{2} = a^{2} + A = ${f(sq(a))} + ${f(A)} = ${f(R2)}`, `a + 2w = \\sqrt{${f(R2)}} = ${f(side)} \\Rightarrow 2w = ${f(side)} - ${f(a)} = ${f(side - a)}`, `w = ${f(w)}\\,${ln(u.len)}`],
      value: w,
    };
  },
  findRectangularTilesRequiredForFloor: ([L, B, tl, tb], u) => ({
    given: [g("l", L, u.len), g("b", B, u.len), `\\text{§tile§} = ${f(tl)} \\times ${f(tb)}\\,${ln(u.len)}`],
    asked: askTiles,
    why: T(
      "Number of tiles = floor area ÷ area of one tile. Keep both areas in the same unit.",
      "टाइलों की संख्या = फर्श का क्षेत्रफल ÷ एक टाइल का क्षेत्रफल। दोनों क्षेत्रफल एक ही इकाई में रखिए।",
      "ਟਾਈਲਾਂ ਦੀ ਗਿਣਤੀ = ਫਰਸ਼ ਦਾ ਖੇਤਰਫਲ ÷ ਇੱਕ ਟਾਈਲ ਦਾ ਖੇਤਰਫਲ। ਦੋਵੇਂ ਖੇਤਰਫਲ ਇੱਕੋ ਇਕਾਈ ਵਿੱਚ ਰੱਖੋ।",
    ),
    lines: [`n = \\frac{${f(L)} \\times ${f(B)}}{${f(tl)} \\times ${f(tb)}} = \\frac{${f(L * B)}}{${f(tl * tb)}} = ${f((L * B) / (tl * tb))}`],
    value: (L * B) / (tl * tb),
  }),
  findSquareTilesRequiredForFloor: ([L, B, s], u) => ({
    given: [g("l", L, u.len), g("b", B, u.len), g("s", s, u.len)],
    asked: askTiles,
    why: T(
      "Number of tiles = floor area ÷ area of one square tile (s²).",
      "टाइलों की संख्या = फर्श का क्षेत्रफल ÷ एक वर्गाकार टाइल का क्षेत्रफल (s²)।",
      "ਟਾਈਲਾਂ ਦੀ ਗਿਣਤੀ = ਫਰਸ਼ ਦਾ ਖੇਤਰਫਲ ÷ ਇੱਕ ਵਰਗ ਟਾਈਲ ਦਾ ਖੇਤਰਫਲ (s²)।",
    ),
    lines: [`n = \\frac{${f(L)} \\times ${f(B)}}{${f(s)}^{2}} = \\frac{${f(L * B)}}{${f(sq(s))}} = ${f((L * B) / sq(s))}`],
    value: (L * B) / sq(s),
  }),
  findTilePurchaseCostForFloor: ([L, B, tl, tb, price]) => {
    const n = (L * B) / (tl * tb);
    return {
      given: [g("l", L, "cm"), g("b", B, "cm"), `\\text{§tile§} = ${f(tl)} \\times ${f(tb)}\\,\\text{cm}`, `₹${f(price)}`],
      asked: askCost,
      why: T(
        "First count the tiles (floor area ÷ tile area), then multiply by the price of one tile.",
        "पहले टाइलें गिनिए (फर्श का क्षेत्रफल ÷ टाइल का क्षेत्रफल), फिर एक टाइल की कीमत से गुणा कीजिए।",
        "ਪਹਿਲਾਂ ਟਾਈਲਾਂ ਗਿਣੋ (ਫਰਸ਼ ਦਾ ਖੇਤਰਫਲ ÷ ਟਾਈਲ ਦਾ ਖੇਤਰਫਲ), ਫਿਰ ਇੱਕ ਟਾਈਲ ਦੀ ਕੀਮਤ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      ),
      lines: [`n = \\frac{${f(L)} \\times ${f(B)}}{${f(tl)} \\times ${f(tb)}} = ${f(n)}`, `\\text{§cost§} = ${f(n)} \\times ${f(price)} = ${money(n * price)}`],
      value: n * price,
    };
  },
  findFlooringCostByAreaRate: ([L, B, rate]) => ({
    given: [g("l", L, "m"), g("b", B, "m"), rs(rate, "m²")],
    asked: askCost,
    why: T("Cost = area × rate per m².", "खर्च = क्षेत्रफल × प्रति m² दर।", "ਖਰਚ = ਖੇਤਰਫਲ × ਪ੍ਰਤੀ m² ਦਰ।"),
    lines: [`A = ${f(L)} \\times ${f(B)} = ${f(L * B)}\\,\\text{m}^{2}`, `\\text{§cost§} = ${f(L * B)} \\times ${f(rate)} = ${money(L * B * rate)}`],
    value: L * B * rate,
  }),
  findRectangularFencingCost: ([L, B, rate]) => ({
    given: [g("l", L, "m"), g("b", B, "m"), rs(rate, "m")],
    asked: askCost,
    why: T("Fencing goes along the boundary, so use the perimeter, not the area.", "बाड़ सीमा के साथ लगती है, इसलिए क्षेत्रफल नहीं, परिमाप लीजिए।", "ਵਾੜ ਹੱਦ ਦੇ ਨਾਲ ਲੱਗਦੀ ਹੈ, ਇਸ ਲਈ ਖੇਤਰਫਲ ਨਹੀਂ, ਪਰਿਮਾਪ ਲਓ।"),
    lines: [`P = 2(l + b) = 2 \\times (${f(L)} + ${f(B)}) = ${f(2 * (L + B))}\\,\\text{m}`, `\\text{§cost§} = ${f(2 * (L + B))} \\times ${f(rate)} = ${money(2 * (L + B) * rate)}`],
    value: 2 * (L + B) * rate,
  }),
  findRectangularFencingCostWithGate: ([L, B, gate, rate]) => ({
    given: [g("l", L, "m"), g("b", B, "m"), g("\\text{g}", gate, "m"), rs(rate, "m")],
    asked: askCost,
    why: T("The gate is not fenced, so subtract its width from the perimeter first.", "फाटक पर बाड़ नहीं लगती, इसलिए परिमाप में से उसकी चौड़ाई पहले घटाइए।", "ਫਾਟਕ ਉੱਤੇ ਵਾੜ ਨਹੀਂ ਲੱਗਦੀ, ਇਸ ਲਈ ਪਰਿਮਾਪ ਵਿੱਚੋਂ ਉਸ ਦੀ ਚੌੜਾਈ ਪਹਿਲਾਂ ਘਟਾਓ।"),
    lines: [`\\text{fence} = 2(l + b) - \\text{g} = ${f(2 * (L + B))} - ${f(gate)} = ${f(2 * (L + B) - gate)}\\,\\text{m}`.replace(/\\text\{fence\}/, "F").replace(/\\text\{g\}/g, "g"), `\\text{§cost§} = ${f(2 * (L + B) - gate)} \\times ${f(rate)} = ${money((2 * (L + B) - gate) * rate)}`],
    value: (2 * (L + B) - gate) * rate,
  }),
  findWireLengthForMultipleRounds: ([L, B, n]) => ({
    given: [g("l", L, "m"), g("b", B, "m"), `n = ${f(n)}`],
    asked: T("total length of wire", "तार की कुल लंबाई", "ਤਾਰ ਦੀ ਕੁੱਲ ਲੰਬਾਈ"),
    why: T("One round = perimeter. So wire = rounds × perimeter.", "एक चक्कर = परिमाप। इसलिए तार = चक्कर × परिमाप।", "ਇੱਕ ਚੱਕਰ = ਪਰਿਮਾਪ। ਇਸ ਲਈ ਤਾਰ = ਚੱਕਰ × ਪਰਿਮਾਪ।"),
    lines: [`P = 2(l + b) = ${f(2 * (L + B))}\\,\\text{m}`, `\\text{§wire§} = n \\times P = ${f(n)} \\times ${f(2 * (L + B))} = ${f(n * 2 * (L + B))}\\,\\text{m}`],
    value: n * 2 * (L + B),
  }),
  findCircularFencingCost: ([r, rate]) => ({
    given: [g("r", r, "m"), rs(rate, "m")],
    asked: askCost,
    why: withPi(T("Fencing goes round the circle, so use the circumference 2πr.", "बाड़ वृत्त के चारों ओर लगती है, इसलिए परिधि 2πr लीजिए।", "ਵਾੜ ਚੱਕਰ ਦੇ ਚਾਰੇ ਪਾਸੇ ਲੱਗਦੀ ਹੈ, ਇਸ ਲਈ ਘੇਰਾ 2πr ਲਓ।")),
    lines: [`C = 2\\pi r = 2 \\times ${P7} \\times ${f(r)} = ${f(2 * PI * r)}\\,\\text{m}`, `\\text{§cost§} = ${f(2 * PI * r)} \\times ${f(rate)} = ${money(2 * PI * r * rate)}`],
    value: 2 * PI * r * rate,
  }),
  findGateWidthFromUsedWire: ([L, B, wire]) => ({
    given: [g("l", L, "m"), g("b", B, "m"), g("\\text{W}", wire, "m")],
    asked: T("width of the gate", "फाटक की चौड़ाई", "ਫਾਟਕ ਦੀ ਚੌੜਾਈ"),
    why: T("Gate width = full perimeter − wire used.", "फाटक की चौड़ाई = पूरा परिमाप − लगा हुआ तार।", "ਫਾਟਕ ਦੀ ਚੌੜਾਈ = ਪੂਰਾ ਪਰਿਮਾਪ − ਲੱਗਿਆ ਤਾਰ।"),
    lines: [`P = 2(l + b) = ${f(2 * (L + B))}\\,\\text{m}`, `g = P - W = ${f(2 * (L + B))} - ${f(wire)} = ${f(2 * (L + B) - wire)}\\,\\text{m}`],
    value: 2 * (L + B) - wire,
  }),
  findRectangularBorderTilesRequired: ([L, B, w, tl, tb]) => {
    const A = L * B - (L - 2 * w) * (B - 2 * w);
    return {
      given: [g("l", L, "cm"), g("b", B, "cm"), g("w", w, "cm"), `\\text{§tile§} = ${f(tl)} \\times ${f(tb)}\\,\\text{cm}`],
      asked: askTiles,
      why: T(
        "Border area = whole floor − inner floor (2w smaller each way). Then divide by the area of one tile.",
        "किनारे का क्षेत्रफल = पूरा फर्श − भीतरी फर्श (हर ओर 2w छोटा)। फिर एक टाइल के क्षेत्रफल से भाग दीजिए।",
        "ਕਿਨਾਰੇ ਦਾ ਖੇਤਰਫਲ = ਪੂਰਾ ਫਰਸ਼ − ਅੰਦਰਲਾ ਫਰਸ਼ (ਹਰ ਪਾਸੇ 2w ਛੋਟਾ)। ਫਿਰ ਇੱਕ ਟਾਈਲ ਦੇ ਖੇਤਰਫਲ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      lines: [`A = lb - (l - 2w)(b - 2w) = ${f(L * B)} - ${f(L - 2 * w)} \\times ${f(B - 2 * w)} = ${f(A)}\\,\\text{cm}^{2}`, `n = \\frac{${f(A)}}{${f(tl)} \\times ${f(tb)}} = ${f(A / (tl * tb))}`],
      value: A / (tl * tb),
    };
  },
  findUncoveredFloorAreaAfterRectangularMat: ([L, B, ml, mb], u) => ({
    given: [g("l", L, u.len), g("b", B, u.len), `\\text{§mat§} = ${f(ml)} \\times ${f(mb)}\\,${ln(u.len)}`],
    asked: T("uncovered floor area", "ढका न गया फर्श का क्षेत्रफल", "ਨਾ ਢਕੇ ਫਰਸ਼ ਦਾ ਖੇਤਰਫਲ"),
    why: T("Uncovered area = floor area − mat area.", "बिना ढका क्षेत्रफल = फर्श का क्षेत्रफल − चटाई का क्षेत्रफल।", "ਨਾ ਢਕਿਆ ਖੇਤਰਫਲ = ਫਰਸ਼ ਦਾ ਖੇਤਰਫਲ − ਮੈਟ ਦਾ ਖੇਤਰਫਲ।"),
    lines: [`A = ${f(L)} \\times ${f(B)} - ${f(ml)} \\times ${f(mb)} = ${f(L * B)} - ${f(ml * mb)} = ${f(L * B - ml * mb)}\\,${ar(u.len)}`],
    value: L * B - ml * mb,
  }),
  findPaintingCostExcludingRectangularDoor: ([L, H, dl, dh, rate]) => ({
    given: [g("l", L, "m"), g("h", H, "m"), `\\text{§door§} = ${f(dl)} \\times ${f(dh)}\\,\\text{m}`, rs(rate, "m²")],
    asked: askCost,
    why: T("Paint only the wall without the door: (wall area − door area) × rate.", "केवल दरवाज़े के बिना दीवार पर रंग होगा: (दीवार का क्षेत्रफल − दरवाज़े का क्षेत्रफल) × दर।", "ਸਿਰਫ਼ ਦਰਵਾਜ਼ੇ ਤੋਂ ਬਿਨਾਂ ਕੰਧ ਉੱਤੇ ਰੰਗ ਹੋਵੇਗਾ: (ਕੰਧ ਦਾ ਖੇਤਰਫਲ − ਦਰਵਾਜ਼ੇ ਦਾ ਖੇਤਰਫਲ) × ਦਰ।"),
    lines: [`A = ${f(L)} \\times ${f(H)} - ${f(dl)} \\times ${f(dh)} = ${f(L * H - dl * dh)}\\,\\text{m}^{2}`, `\\text{§cost§} = ${f(L * H - dl * dh)} \\times ${f(rate)} = ${money((L * H - dl * dh) * rate)}`],
    value: (L * H - dl * dh) * rate,
  }),
  findOuterRectangularPathTilesRequired: ([L, B, w, tl, tb]) => {
    const A = (L + 2 * w) * (B + 2 * w) - L * B;
    return {
      given: [g("l", L, "m"), g("b", B, "m"), g("w", w, "m"), `\\text{§tile§} = ${f(tl)} \\times ${f(tb)}\\,\\text{m}`],
      asked: askTiles,
      why: T(
        "Find the area of the outside path, then divide by the area of one tile.",
        "बाहर के रास्ते का क्षेत्रफल निकालिए, फिर एक टाइल के क्षेत्रफल से भाग दीजिए।",
        "ਬਾਹਰ ਦੇ ਰਸਤੇ ਦਾ ਖੇਤਰਫਲ ਕੱਢੋ, ਫਿਰ ਇੱਕ ਟਾਈਲ ਦੇ ਖੇਤਰਫਲ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      lines: [`A = (l + 2w)(b + 2w) - lb = ${f(L + 2 * w)} \\times ${f(B + 2 * w)} - ${f(L * B)} = ${f(A)}\\,\\text{m}^{2}`, `n = \\frac{${f(A)}}{${f(tl)} \\times ${f(tb)}} = ${f(A / (tl * tb))}`],
      value: A / (tl * tb),
    };
  },
  findMultipleRoundRectangularFencingCost: ([L, B, n, rate]) => ({
    given: [g("l", L, "m"), g("b", B, "m"), `n = ${f(n)}`, rs(rate, "m")],
    asked: askCost,
    why: T("Fencing length = rounds × perimeter. Then multiply by the rate per metre.", "बाड़ की लंबाई = चक्कर × परिमाप। फिर प्रति मीटर दर से गुणा कीजिए।", "ਵਾੜ ਦੀ ਲੰਬਾਈ = ਚੱਕਰ × ਪਰਿਮਾਪ। ਫਿਰ ਪ੍ਰਤੀ ਮੀਟਰ ਦਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
    lines: [`\\text{§length§} = n \\times 2(l + b) = ${f(n)} \\times ${f(2 * (L + B))} = ${f(n * 2 * (L + B))}\\,\\text{m}`, `\\text{§cost§} = ${f(n * 2 * (L + B))} \\times ${f(rate)} = ${money(n * 2 * (L + B) * rate)}`],
    value: n * 2 * (L + B) * rate,
  }),
  findOuterRectangularPathWidthFromArea: ([L, B, A], u) => {
    const q = quadW(L, B, A, true);
    if (!q || !isInt(q.root)) return null;
    return {
      given: [g("l", L, u.len), g("b", B, u.len), g("A", A, `${u.len}²`)],
      asked: askWidth,
      why: T(
        "Outer area = lb + A. Put (l + 2w)(b + 2w) equal to it and solve for w.",
        "बाहरी क्षेत्रफल = lb + A। (l + 2w)(b + 2w) को इसके बराबर रखकर w निकालिए।",
        "ਬਾਹਰੀ ਖੇਤਰਫਲ = lb + A। (l + 2w)(b + 2w) ਨੂੰ ਇਸ ਦੇ ਬਰਾਬਰ ਰੱਖ ਕੇ w ਕੱਢੋ।",
      ),
      tip: T("Or try the options: put each w in (l + 2w)(b + 2w) − lb and match A.", "या विकल्प आज़माइए: हर w को (l + 2w)(b + 2w) − lb में रखकर A से मिलाइए।", "ਜਾਂ ਵਿਕਲਪ ਅਜ਼ਮਾਓ: ਹਰ w ਨੂੰ (l + 2w)(b + 2w) − lb ਵਿੱਚ ਰੱਖ ਕੇ A ਨਾਲ ਮਿਲਾਓ।"),
      lines: [`4w^{2} + 2(l + b)w - A = 0 \\Rightarrow 4w^{2} + ${f(2 * q.s)}w - ${f(A)} = 0`, `w = \\frac{-${f(q.s)} + \\sqrt{${f(q.s)}^{2} + 4 \\times ${f(A)}}}{4} = \\frac{-${f(q.s)} + ${f(q.root)}}{4} = ${f(q.w)}\\,${ln(u.len)}`],
      value: q.w,
    };
  },
  findInnerRectangularPathWidthFromArea: ([L, B, A], u) => {
    const q = quadW(L, B, A, false);
    if (!q || !isInt(q.root)) return null;
    return {
      given: [g("l", L, u.len), g("b", B, u.len), g("A", A, `${u.len}²`)],
      asked: askWidth,
      why: T(
        "Inner area = lb − A. Put (l − 2w)(b − 2w) equal to it and solve for w.",
        "भीतरी क्षेत्रफल = lb − A। (l − 2w)(b − 2w) को इसके बराबर रखकर w निकालिए।",
        "ਅੰਦਰਲਾ ਖੇਤਰਫਲ = lb − A। (l − 2w)(b − 2w) ਨੂੰ ਇਸ ਦੇ ਬਰਾਬਰ ਰੱਖ ਕੇ w ਕੱਢੋ।",
      ),
      tip: T("Or try the options: put each w in lb − (l − 2w)(b − 2w) and match A.", "या विकल्प आज़माइए: हर w को lb − (l − 2w)(b − 2w) में रखकर A से मिलाइए।", "ਜਾਂ ਵਿਕਲਪ ਅਜ਼ਮਾਓ: ਹਰ w ਨੂੰ lb − (l − 2w)(b − 2w) ਵਿੱਚ ਰੱਖ ਕੇ A ਨਾਲ ਮਿਲਾਓ।"),
      lines: [`4w^{2} - 2(l + b)w + A = 0 \\Rightarrow 4w^{2} - ${f(2 * q.s)}w + ${f(A)} = 0`, `w = \\frac{${f(q.s)} - \\sqrt{${f(q.s)}^{2} - 4 \\times ${f(A)}}}{4} = \\frac{${f(q.s)} - ${f(q.root)}}{4} = ${f(q.w)}\\,${ln(u.len)}`],
      value: q.w,
    };
  },
  findOuterCircularPathWidthFromArea: ([r, A], u) => {
    const R2 = sq(r) + (A * 7) / 22;
    const R = Math.sqrt(R2);
    if (!isInt(R)) return null;
    return {
      given: [g("r", r, u.len), g("A", A, `${u.len}²`)],
      asked: askWidth,
      why: withPi(T("From A = π(R² − r²): R² = r² + A ÷ π. Then w = R − r.", "A = π(R² − r²) से R² = r² + A ÷ π। फिर w = R − r।", "A = π(R² − r²) ਤੋਂ R² = r² + A ÷ π। ਫਿਰ w = R − r।")),
      lines: [`R^{2} = ${f(r)}^{2} + \\frac{${f(A)} \\times 7}{22} = ${f(sq(r))} + ${f((A * 7) / 22)} = ${f(R2)} \\Rightarrow R = ${f(R)}`, `w = R - r = ${f(R)} - ${f(r)} = ${f(R - r)}\\,${ln(u.len)}`],
      value: R - r,
    };
  },
  findInnerCircularPathWidthFromArea: ([R, A], u) => {
    const r2 = sq(R) - (A * 7) / 22;
    if (r2 < 0) return null;
    const r = Math.sqrt(r2);
    if (!isInt(r)) return null;
    return {
      given: [g("R", R, u.len), g("A", A, `${u.len}²`)],
      asked: askWidth,
      why: withPi(T("From A = π(R² − r²): r² = R² − A ÷ π. Then w = R − r.", "A = π(R² − r²) से r² = R² − A ÷ π। फिर w = R − r।", "A = π(R² − r²) ਤੋਂ r² = R² − A ÷ π। ਫਿਰ w = R − r।")),
      lines: [`r^{2} = ${f(R)}^{2} - \\frac{${f(A)} \\times 7}{22} = ${f(sq(R))} - ${f((A * 7) / 22)} = ${f(r2)} \\Rightarrow r = ${f(r)}`, `w = R - r = ${f(R)} - ${f(r)} = ${f(R - r)}\\,${ln(u.len)}`],
      value: R - r,
    };
  },
  findCrossRoadArea: ([w1, w2, L, B], u) => ({
    given: [g("l", L, u.len), g("b", B, u.len), g("w_{1}", w1, u.len), g("w_{2}", w2, u.len)],
    asked: T("total area of the two roads", "दोनों सड़कों का कुल क्षेत्रफल", "ਦੋਵੇਂ ਸੜਕਾਂ ਦਾ ਕੁੱਲ ਖੇਤਰਫਲ"),
    why: T(
      "Add the two road areas, then subtract the crossing square once, because it was counted twice.",
      "दोनों सड़कों के क्षेत्रफल जोड़िए, फिर आपस में कटने वाला वर्ग एक बार घटाइए, क्योंकि वह दो बार गिना गया।",
      "ਦੋਵੇਂ ਸੜਕਾਂ ਦੇ ਖੇਤਰਫਲ ਜੋੜੋ, ਫਿਰ ਆਪਸ ਵਿੱਚ ਕੱਟਣ ਵਾਲਾ ਵਰਗ ਇੱਕ ਵਾਰ ਘਟਾਓ, ਕਿਉਂਕਿ ਉਹ ਦੋ ਵਾਰ ਗਿਣਿਆ ਗਿਆ।",
    ),
    lines: [`A = w_{1} l + w_{2} b - w_{1} w_{2} = ${f(w1)} \\times ${f(L)} + ${f(w2)} \\times ${f(B)} - ${f(w1)} \\times ${f(w2)} = ${f(w1 * L + w2 * B - w1 * w2)}\\,${ar(u.len)}`],
    value: w1 * L + w2 * B - w1 * w2,
  }),
  findRemainingFieldAreaAfterCrossRoads: ([w1, w2, L, B], u) => {
    const road = w1 * L + w2 * B - w1 * w2;
    return {
      given: [g("l", L, u.len), g("b", B, u.len), g("w_{1}", w1, u.len), g("w_{2}", w2, u.len)],
      asked: T("area left after the roads", "सड़कें बनाने के बाद बचा क्षेत्रफल", "ਸੜਕਾਂ ਬਣਾਉਣ ਤੋਂ ਬਾਅਦ ਬਚਿਆ ਖੇਤਰਫਲ"),
      why: T(
        "Road area = w₁l + w₂b − w₁w₂ (crossing counted once). Left = total area − road area.",
        "सड़क का क्षेत्रफल = w₁l + w₂b − w₁w₂ (कटाव एक बार गिना)। बचा = कुल क्षेत्रफल − सड़क का क्षेत्रफल।",
        "ਸੜਕ ਦਾ ਖੇਤਰਫਲ = w₁l + w₂b − w₁w₂ (ਕਟਾਵ ਇੱਕ ਵਾਰ ਗਿਣਿਆ)। ਬਚਿਆ = ਕੁੱਲ ਖੇਤਰਫਲ − ਸੜਕ ਦਾ ਖੇਤਰਫਲ।",
      ),
      lines: [`\\text{§road§} = ${f(w1)} \\times ${f(L)} + ${f(w2)} \\times ${f(B)} - ${f(w1)} \\times ${f(w2)} = ${f(road)}\\,${ar(u.len)}`, `\\text{§left§} = ${f(L)} \\times ${f(B)} - ${f(road)} = ${f(L * B - road)}\\,${ar(u.len)}`],
      value: L * B - road,
    };
  },
  findUncoveredFloorAreaAfterTiles: ([L, B, n, tl, tb], u) => ({
    given: [g("l", L, u.len), g("b", B, u.len), `n = ${f(n)}`, `\\text{§tile§} = ${f(tl)} \\times ${f(tb)}\\,${ln(u.len)}`],
    asked: T("uncovered area", "ढका न गया क्षेत्रफल", "ਨਾ ਢਕਿਆ ਖੇਤਰਫਲ"),
    why: T("Uncovered area = floor area − (number of tiles × area of one tile).", "बिना ढका क्षेत्रफल = फर्श का क्षेत्रफल − (टाइलों की संख्या × एक टाइल का क्षेत्रफल)।", "ਨਾ ਢਕਿਆ ਖੇਤਰਫਲ = ਫਰਸ਼ ਦਾ ਖੇਤਰਫਲ − (ਟਾਈਲਾਂ ਦੀ ਗਿਣਤੀ × ਇੱਕ ਟਾਈਲ ਦਾ ਖੇਤਰਫਲ)।"),
    lines: [`A = ${f(L)} \\times ${f(B)} - ${f(n)} \\times ${f(tl * tb)} = ${f(L * B)} - ${f(n * tl * tb)} = ${f(L * B - n * tl * tb)}\\,${ar(u.len)}`],
    value: L * B - n * tl * tb,
  }),
  findAreaRateFromTotalCost: ([A, cost]) => ({
    given: [g("A", A, "m²"), `₹${f(cost)}`],
    asked: T("rate per square metre", "प्रति वर्ग मीटर दर", "ਪ੍ਰਤੀ ਵਰਗ ਮੀਟਰ ਦਰ"),
    why: T("Rate = total cost ÷ area.", "दर = कुल खर्च ÷ क्षेत्रफल।", "ਦਰ = ਕੁੱਲ ਖਰਚ ÷ ਖੇਤਰਫਲ।"),
    lines: [`R = \\frac{${f(cost)}}{${f(A)}} = ₹${f(cost / A)}/\\text{m}^{2}`],
    value: cost / A,
  }),
  findFencingRateFromTotalCost: ([L, B, cost]) => ({
    given: [g("l", L, "m"), g("b", B, "m"), `₹${f(cost)}`],
    asked: T("rate per metre", "प्रति मीटर दर", "ਪ੍ਰਤੀ ਮੀਟਰ ਦਰ"),
    why: T("Find the perimeter first. Rate = total cost ÷ perimeter.", "पहले परिमाप निकालिए। दर = कुल खर्च ÷ परिमाप।", "ਪਹਿਲਾਂ ਪਰਿਮਾਪ ਕੱਢੋ। ਦਰ = ਕੁੱਲ ਖਰਚ ÷ ਪਰਿਮਾਪ।"),
    lines: [`P = 2(l + b) = ${f(2 * (L + B))}\\,\\text{m}`, `R = \\frac{${f(cost)}}{${f(2 * (L + B))}} = ₹${f(cost / (2 * (L + B)))}/\\text{m}`],
    value: cost / (2 * (L + B)),
  }),
  findInnerRectangularPathTilesRequired: ([L, B, w, tl, tb]) => {
    const A = L * B - (L - 2 * w) * (B - 2 * w);
    return {
      given: [g("l", L, "m"), g("b", B, "m"), g("w", w, "m"), `\\text{§tile§} = ${f(tl)} \\times ${f(tb)}\\,\\text{m}`],
      asked: askTiles,
      why: T(
        "Path area = whole rectangle − inner rectangle (2w smaller each way). Divide by one tile's area.",
        "रास्ते का क्षेत्रफल = पूरा आयत − भीतरी आयत (हर ओर 2w छोटा)। एक टाइल के क्षेत्रफल से भाग दीजिए।",
        "ਰਸਤੇ ਦਾ ਖੇਤਰਫਲ = ਪੂਰਾ ਆਇਤ − ਅੰਦਰਲਾ ਆਇਤ (ਹਰ ਪਾਸੇ 2w ਛੋਟਾ)। ਇੱਕ ਟਾਈਲ ਦੇ ਖੇਤਰਫਲ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      lines: [`A = lb - (l - 2w)(b - 2w) = ${f(L * B)} - ${f(L - 2 * w)} \\times ${f(B - 2 * w)} = ${f(A)}\\,\\text{m}^{2}`, `n = \\frac{${f(A)}}{${f(tl)} \\times ${f(tb)}} = ${f(A / (tl * tb))}`],
      value: A / (tl * tb),
    };
  },
};
