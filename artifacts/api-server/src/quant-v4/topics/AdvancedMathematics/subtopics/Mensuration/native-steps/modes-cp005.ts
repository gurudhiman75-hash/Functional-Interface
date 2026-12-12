import { T, ar, f, g, ln, sq, isInt, type ModeFn } from "./native-steps-core";

const PI = 22 / 7;
const P7 = "\\frac{22}{7}";
const S3 = "\\sqrt{3}";
const piNote = T("Take π = 22/7.", "π = 22/7 लीजिए।", "π = 22/7 ਲਓ।");
const wp = (x: ReturnType<typeof T>) => T(`${x.en} ${piNote.en}`, `${x.hi} ${piNote.hi}`, `${x.pa} ${piNote.pa}`);
// Variants list the cut corner and the sheet in either order; the sheet is the bigger rectangle.
function bigLast(n: number[]): [number, number, number, number] {
  const [a, b, c, d] = n as [number, number, number, number];
  return a * b > c * d ? [c, d, a, b] : [a, b, c, d];
}
const askArea = T("total area", "कुल क्षेत्रफल", "ਕੁੱਲ ਖੇਤਰਫਲ");
const askShaded = T("the shaded (remaining) area", "छायांकित (बचा हुआ) क्षेत्रफल", "ਛਾਇਆ ਵਾਲਾ (ਬਚਿਆ) ਖੇਤਰਫਲ");
const askPerim = T("perimeter", "परिमाप", "ਪਰਿਮਾਪ");

export const CP005_MODES: Record<string, ModeFn> = {
  findRectangleSemicircleCompositeArea: ([L, W], u) => {
    const sc = (PI * sq(W / 2)) / 2;
    return {
      given: [g("l", L, u.len), g("w", W, u.len)],
      asked: askArea,
      why: wp(T(
        "Split the figure into a rectangle and a semicircle. The semicircle's diameter is w, so its radius is w/2. Add the two areas.",
        "आकृति को आयत और अर्धवृत्त में बाँटिए। अर्धवृत्त का व्यास w है, इसलिए त्रिज्या w/2 है। दोनों क्षेत्रफल जोड़िए।",
        "ਆਕ੍ਰਿਤੀ ਨੂੰ ਆਇਤ ਤੇ ਅਰਧ-ਚੱਕਰ ਵਿੱਚ ਵੰਡੋ। ਅਰਧ-ਚੱਕਰ ਦਾ ਵਿਆਸ w ਹੈ, ਇਸ ਲਈ ਅਰਧ-ਵਿਆਸ w/2 ਹੈ। ਦੋਵੇਂ ਖੇਤਰਫਲ ਜੋੜੋ।",
      )),
      lines: [`\\text{§rect§} = ${f(L)} \\times ${f(W)} = ${f(L * W)}`, `\\text{§semi§} = \\frac{1}{2} \\times ${P7} \\times ${f(W / 2)}^{2} = ${f(sc)}`, `A = ${f(L * W)} + ${f(sc)} = ${f(L * W + sc)}\\,${ar(u.len)}`],
      value: L * W + sc,
    };
  },
  findStadiumCompositeArea: ([L, W], u) => {
    const c = PI * sq(W / 2);
    return {
      given: [g("l", L, u.len), g("w", W, u.len)],
      asked: askArea,
      why: wp(T(
        "A stadium is a rectangle plus two semicircles. The two semicircles join to make one full circle of radius w/2.",
        "स्टेडियम = आयत + दो अर्धवृत्त। दोनों अर्धवृत्त मिलकर त्रिज्या w/2 का एक पूरा वृत्त बनाते हैं।",
        "ਸਟੇਡੀਅਮ = ਆਇਤ + ਦੋ ਅਰਧ-ਚੱਕਰ। ਦੋਵੇਂ ਅਰਧ-ਚੱਕਰ ਮਿਲ ਕੇ ਅਰਧ-ਵਿਆਸ w/2 ਦਾ ਇੱਕ ਪੂਰਾ ਚੱਕਰ ਬਣਾਉਂਦੇ ਹਨ।",
      )),
      lines: [`\\text{§rect§} = ${f(L)} \\times ${f(W)} = ${f(L * W)}`, `\\text{§circle§} = ${P7} \\times ${f(W / 2)}^{2} = ${f(c)}`, `A = ${f(L * W)} + ${f(c)} = ${f(L * W + c)}\\,${ar(u.len)}`],
      value: L * W + c,
    };
  },
  findRectangleTriangleCompositeArea: (n, u, stem) => {
    const triFirst = stem.search(/triang/i) < stem.search(/rectang/i);
    const [tb, th, L, W] = triFirst ? [n[0]!, n[1]!, n[2]!, n[3]!] : [n[2]!, n[3]!, n[0]!, n[1]!];
    return {
    given: [g("b", tb, u.len), g("h", th, u.len), g("l", L, u.len), g("w", W, u.len)],
    asked: askArea,
    why: T(
      "Find the triangle and the rectangle separately, then add them.",
      "त्रिभुज और आयत का क्षेत्रफल अलग-अलग निकालिए, फिर जोड़िए।",
      "ਤਿਕੋਣ ਅਤੇ ਆਇਤ ਦਾ ਖੇਤਰਫਲ ਵੱਖ-ਵੱਖ ਕੱਢੋ, ਫਿਰ ਜੋੜੋ।",
    ),
    lines: [`\\text{§tri§} = \\frac{1}{2} \\times ${f(tb)} \\times ${f(th)} = ${f((tb * th) / 2)}`, `\\text{§rect§} = ${f(L)} \\times ${f(W)} = ${f(L * W)}`, `A = ${f((tb * th) / 2)} + ${f(L * W)} = ${f((tb * th) / 2 + L * W)}\\,${ar(u.len)}`],
    value: (tb * th) / 2 + L * W,
    };
  },
  findTwoRectangleCompositeArea: ([a, b, c, d], u) => ({
    given: [`${f(a)} \\times ${f(b)}\\,${ln(u.len)}`, `${f(c)} \\times ${f(d)}\\,${ln(u.len)}`],
    asked: T("total floor area", "कुल फर्श का क्षेत्रफल", "ਕੁੱਲ ਫਰਸ਼ ਦਾ ਖੇਤਰਫਲ"),
    why: T("The rectangles do not overlap, so just add their areas.", "आयत एक-दूसरे पर नहीं चढ़ते, इसलिए उनके क्षेत्रफल सीधे जोड़िए।", "ਆਇਤ ਇੱਕ-ਦੂਜੇ ਉੱਤੇ ਨਹੀਂ ਚੜ੍ਹਦੇ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੇ ਖੇਤਰਫਲ ਸਿੱਧੇ ਜੋੜੋ।"),
    lines: [`A = ${f(a)} \\times ${f(b)} + ${f(c)} \\times ${f(d)} = ${f(a * b)} + ${f(c * d)} = ${f(a * b + c * d)}\\,${ar(u.len)}`],
    value: a * b + c * d,
  }),
  findLShapeAreaBySubtraction: (n, u) => {
    const [rl, rw, L, W] = bigLast(n);
    return {
    given: [`${f(L)} \\times ${f(W)}\\,${ln(u.len)}`, `\\text{§cut§} = ${f(rl)} \\times ${f(rw)}\\,${ln(u.len)}`],
    asked: T("area of the L-shaped floor", "L-आकार के फर्श का क्षेत्रफल", "L-ਆਕਾਰ ਦੇ ਫਰਸ਼ ਦਾ ਖੇਤਰਫਲ"),
    why: T("Area of the big rectangle minus the corner that is cut out.", "बड़े आयत का क्षेत्रफल − कटा हुआ कोना।", "ਵੱਡੇ ਆਇਤ ਦਾ ਖੇਤਰਫਲ − ਕੱਟਿਆ ਹੋਇਆ ਕੋਨਾ।"),
    lines: [`A = ${f(L)} \\times ${f(W)} - ${f(rl)} \\times ${f(rw)} = ${f(L * W)} - ${f(rl * rw)} = ${f(L * W - rl * rw)}\\,${ar(u.len)}`],
    value: L * W - rl * rw,
    };
  },
  findSquareMinusCircleShadedArea: ([s], u) => ({
    given: [g("s", s, u.len)],
    asked: askShaded,
    why: wp(T(
      "The inscribed circle touches all four sides, so its diameter = side and radius = s/2. Shaded = square − circle.",
      "अंतर्गत वृत्त चारों भुजाओं को छूता है, इसलिए उसका व्यास = भुजा और त्रिज्या = s/2। छायांकित = वर्ग − वृत्त।",
      "ਅੰਦਰ ਬਣਿਆ ਚੱਕਰ ਚਾਰੇ ਭੁਜਾਵਾਂ ਨੂੰ ਛੂੰਹਦਾ ਹੈ, ਇਸ ਲਈ ਉਸ ਦਾ ਵਿਆਸ = ਭੁਜਾ ਤੇ ਅਰਧ-ਵਿਆਸ = s/2। ਛਾਇਆ ਵਾਲਾ = ਵਰਗ − ਚੱਕਰ।",
    )),
    lines: [`A = s^{2} - \\pi (\\frac{s}{2})^{2} = ${f(sq(s))} - ${P7} \\times ${f(s / 2)}^{2} = ${f(sq(s))} - ${f(PI * sq(s / 2))} = ${f(sq(s) - PI * sq(s / 2))}\\,${ar(u.len)}`],
    value: sq(s) - PI * sq(s / 2),
  }),
  findCircleMinusSquareShadedArea: ([r], u) => ({
    given: [g("r", r, u.len)],
    asked: askShaded,
    why: wp(T(
      "The diagonal of the inscribed square is the diameter 2r. A square with diagonal d has area d²/2 = 2r². Shaded = circle − square.",
      "अंतर्गत वर्ग का विकर्ण वृत्त का व्यास 2r है। विकर्ण d वाले वर्ग का क्षेत्रफल d²/2 = 2r²। छायांकित = वृत्त − वर्ग।",
      "ਅੰਦਰ ਬਣੇ ਵਰਗ ਦਾ ਵਿਕਰਣ ਚੱਕਰ ਦਾ ਵਿਆਸ 2r ਹੈ। ਵਿਕਰਣ d ਵਾਲੇ ਵਰਗ ਦਾ ਖੇਤਰਫਲ d²/2 = 2r²। ਛਾਇਆ ਵਾਲਾ = ਚੱਕਰ − ਵਰਗ।",
    )),
    lines: [`A = \\pi r^{2} - 2r^{2} = ${P7} \\times ${f(r)}^{2} - 2 \\times ${f(r)}^{2} = ${f(PI * sq(r))} - ${f(2 * sq(r))} = ${f(PI * sq(r) - 2 * sq(r))}\\,${ar(u.len)}`],
    value: PI * sq(r) - 2 * sq(r),
  }),
  findRectangleMinusTwoSemicirclesArea: ([d, L, W], u) => ({
    given: [g("d", d, u.len), `${f(L)} \\times ${f(W)}\\,${ln(u.len)}`],
    asked: T("the remaining area", "बचा हुआ क्षेत्रफल", "ਬਚਿਆ ਹੋਇਆ ਖੇਤਰਫਲ"),
    why: wp(T(
      "Two equal semicircles make one full circle of radius d/2. Remaining = rectangle − that circle.",
      "दो बराबर अर्धवृत्त मिलकर त्रिज्या d/2 का एक पूरा वृत्त बनाते हैं। बचा = आयत − वह वृत्त।",
      "ਦੋ ਬਰਾਬਰ ਅਰਧ-ਚੱਕਰ ਮਿਲ ਕੇ ਅਰਧ-ਵਿਆਸ d/2 ਦਾ ਇੱਕ ਪੂਰਾ ਚੱਕਰ ਬਣਾਉਂਦੇ ਹਨ। ਬਚਿਆ = ਆਇਤ − ਉਹ ਚੱਕਰ।",
    )),
    lines: [`A = ${f(L)} \\times ${f(W)} - ${P7} \\times ${f(d / 2)}^{2} = ${f(L * W)} - ${f(PI * sq(d / 2))} = ${f(L * W - PI * sq(d / 2))}\\,${ar(u.len)}`],
    value: L * W - PI * sq(d / 2),
  }),
  findFourCornerQuadrantsShadedArea: ([s], u) => ({
    given: [g("s", s, u.len)],
    asked: T("the remaining central area", "बचा हुआ केंद्रीय क्षेत्रफल", "ਬਚਿਆ ਹੋਇਆ ਕੇਂਦਰੀ ਖੇਤਰਫਲ"),
    why: wp(T(
      "Four quadrants of radius s/2 together make one full circle. Remaining = square − circle.",
      "त्रिज्या s/2 के चार चतुर्थांश मिलकर एक पूरा वृत्त बनाते हैं। बचा = वर्ग − वृत्त।",
      "ਅਰਧ-ਵਿਆਸ s/2 ਦੀਆਂ ਚਾਰ ਚੌਥਾਈਆਂ ਮਿਲ ਕੇ ਇੱਕ ਪੂਰਾ ਚੱਕਰ ਬਣਾਉਂਦੀਆਂ ਹਨ। ਬਚਿਆ = ਵਰਗ − ਚੱਕਰ।",
    )),
    lines: [`A = s^{2} - \\pi (\\frac{s}{2})^{2} = ${f(sq(s))} - ${f(PI * sq(s / 2))} = ${f(sq(s) - PI * sq(s / 2))}\\,${ar(u.len)}`],
    value: sq(s) - PI * sq(s / 2),
  }),
  findInscribedCircleAreaInSquare: ([s], u) => ({
    given: [g("s", s, u.len)],
    asked: T("area of the largest circle", "सबसे बड़े वृत्त का क्षेत्रफल", "ਸਭ ਤੋਂ ਵੱਡੇ ਚੱਕਰ ਦਾ ਖੇਤਰਫਲ"),
    why: wp(T("The largest circle has diameter = side of the square, so r = s/2.", "सबसे बड़े वृत्त का व्यास = वर्ग की भुजा, इसलिए r = s/2।", "ਸਭ ਤੋਂ ਵੱਡੇ ਚੱਕਰ ਦਾ ਵਿਆਸ = ਵਰਗ ਦੀ ਭੁਜਾ, ਇਸ ਲਈ r = s/2।")),
    lines: [`r = \\frac{s}{2} = ${f(s / 2)}\\,${ln(u.len)}`, `A = \\pi r^{2} = ${P7} \\times ${f(s / 2)}^{2} = ${f(PI * sq(s / 2))}\\,${ar(u.len)}`],
    value: PI * sq(s / 2),
  }),
  findInscribedSquareAreaInCircle: ([r], u) => ({
    given: [g("r", r, u.len)],
    asked: T("area of the square", "वर्ग का क्षेत्रफल", "ਵਰਗ ਦਾ ਖੇਤਰਫਲ"),
    why: T(
      "The diagonal of the square is the diameter 2r. Area of a square = d² ÷ 2 = 2r².",
      "वर्ग का विकर्ण वृत्त का व्यास 2r है। वर्ग का क्षेत्रफल = d² ÷ 2 = 2r²।",
      "ਵਰਗ ਦਾ ਵਿਕਰਣ ਚੱਕਰ ਦਾ ਵਿਆਸ 2r ਹੈ। ਵਰਗ ਦਾ ਖੇਤਰਫਲ = d² ÷ 2 = 2r²।",
    ),
    lines: [`d = 2r = ${f(2 * r)}`, `A = \\frac{d^{2}}{2} = \\frac{${f(sq(2 * r))}}{2} = ${f(2 * sq(r))}\\,${ar(u.len)}`],
    value: 2 * sq(r),
  }),
  findLargestCircleRadiusInRectangle: ([L, W], u) => ({
    given: [g("l", L, u.len), g("w", W, u.len)],
    asked: T("radius of the largest circle", "सबसे बड़े वृत्त की त्रिज्या", "ਸਭ ਤੋਂ ਵੱਡੇ ਚੱਕਰ ਦਾ ਅਰਧ-ਵਿਆਸ"),
    why: T("The circle must fit in the shorter side, so diameter = shorter side and radius = half of it.", "वृत्त को छोटी भुजा में समाना है, इसलिए व्यास = छोटी भुजा और त्रिज्या उसकी आधी।", "ਚੱਕਰ ਨੂੰ ਛੋਟੀ ਭੁਜਾ ਵਿੱਚ ਸਮਾਉਣਾ ਹੈ, ਇਸ ਲਈ ਵਿਆਸ = ਛੋਟੀ ਭੁਜਾ ਤੇ ਅਰਧ-ਵਿਆਸ ਉਸ ਦਾ ਅੱਧਾ।"),
    lines: [`r = \\frac{\\min(l, w)}{2} = \\frac{${f(Math.min(L, W))}}{2} = ${f(Math.min(L, W) / 2)}\\,${ln(u.len)}`],
    value: Math.min(L, W) / 2,
  }),
  findRegularHexagonAreaFromSide: ([a], u) => ({
    given: [g("a", a, u.len)],
    asked: T("exact area of the hexagon", "षट्भुज का यथार्थ क्षेत्रफल", "ਛੇ-ਭੁਜਾ ਦਾ ਸਹੀ ਖੇਤਰਫਲ"),
    why: T(
      "A regular hexagon is made of 6 equilateral triangles, so area = 6 × (√3/4)a² = (3√3/2)a².",
      "सम षट्भुज 6 समबाहु त्रिभुजों से बना है, इसलिए क्षेत्रफल = 6 × (√3/4)a² = (3√3/2)a²।",
      "ਸਮ ਛੇ-ਭੁਜਾ 6 ਸਮਭੁਜ ਤਿਕੋਣਾਂ ਤੋਂ ਬਣਿਆ ਹੈ, ਇਸ ਲਈ ਖੇਤਰਫਲ = 6 × (√3/4)a² = (3√3/2)a²।",
    ),
    lines: [`A = \\frac{3${S3}}{2} a^{2} = \\frac{3${S3}}{2} \\times ${f(a)}^{2} = ${f((3 * sq(a)) / 2)}${S3}\\,${ar(u.len)}`],
    value: ((3 * sq(a)) / 2) * Math.sqrt(3),
  }),
  findRegularHexagonPerimeterFromSide: ([a], u) => ({
    given: [g("a", a, u.len)],
    asked: askPerim,
    why: T("A regular hexagon has 6 equal sides.", "सम षट्भुज की 6 भुजाएँ बराबर होती हैं।", "ਸਮ ਛੇ-ਭੁਜਾ ਦੀਆਂ 6 ਭੁਜਾਵਾਂ ਬਰਾਬਰ ਹੁੰਦੀਆਂ ਹਨ।"),
    lines: [`P = 6a = 6 \\times ${f(a)} = ${f(6 * a)}\\,${ln(u.len)}`],
    value: 6 * a,
  }),
  findRectangleSemicircleCompositePerimeter: ([L, W], u) => ({
    given: [g("l", L, u.len), g("w", W, u.len)],
    asked: T("outside perimeter", "बाहरी परिमाप", "ਬਾਹਰੀ ਪਰਿਮਾਪ"),
    why: wp(T(
      "Count only the outside edges: two long sides, one short side, and the curved semicircle. The shared diameter is inside, so leave it out.",
      "केवल बाहरी किनारे गिनिए: दो लंबी भुजाएँ, एक छोटी भुजा और अर्धवृत्त का वक्र भाग। साझा व्यास भीतर है, उसे मत गिनिए।",
      "ਸਿਰਫ਼ ਬਾਹਰੀ ਕਿਨਾਰੇ ਗਿਣੋ: ਦੋ ਲੰਮੀਆਂ ਭੁਜਾਵਾਂ, ਇੱਕ ਛੋਟੀ ਭੁਜਾ ਅਤੇ ਅਰਧ-ਚੱਕਰ ਦਾ ਵਕਰ ਹਿੱਸਾ। ਸਾਂਝਾ ਵਿਆਸ ਅੰਦਰ ਹੈ, ਉਸ ਨੂੰ ਨਾ ਗਿਣੋ।",
    )),
    lines: [`P = 2l + w + \\frac{\\pi w}{2} = 2 \\times ${f(L)} + ${f(W)} + \\frac{1}{2} \\times ${P7} \\times ${f(W)} = ${f(2 * L)} + ${f(W)} + ${f((PI * W) / 2)} = ${f(2 * L + W + (PI * W) / 2)}\\,${ln(u.len)}`],
    value: 2 * L + W + (PI * W) / 2,
  }),
  findStadiumCompositePerimeter: ([L, d], u) => ({
    given: [g("l", L, u.len), g("d", d, u.len)],
    asked: askPerim,
    why: wp(T(
      "Perimeter = two straight sides + two semicircular ends. The two ends make one full circle of circumference πd.",
      "परिमाप = दो सीधी भुजाएँ + दो अर्धवृत्ताकार सिरे। दोनों सिरे मिलकर एक पूरा वृत्त बनाते हैं जिसकी परिधि πd है।",
      "ਪਰਿਮਾਪ = ਦੋ ਸਿੱਧੀਆਂ ਭੁਜਾਵਾਂ + ਦੋ ਅਰਧ-ਚੱਕਰੀ ਸਿਰੇ। ਦੋਵੇਂ ਸਿਰੇ ਮਿਲ ਕੇ ਇੱਕ ਪੂਰਾ ਚੱਕਰ ਬਣਾਉਂਦੇ ਹਨ ਜਿਸ ਦਾ ਘੇਰਾ πd ਹੈ।",
    )),
    lines: [`P = 2l + \\pi d = 2 \\times ${f(L)} + ${P7} \\times ${f(d)} = ${f(2 * L)} + ${f(PI * d)} = ${f(2 * L + PI * d)}\\,${ln(u.len)}`],
    value: 2 * L + PI * d,
  }),
  findLShapePerimeter: (n, u) => {
    const [rl, rw, L, W] = bigLast(n);
    return {
    given: [`${f(L)} \\times ${f(W)}\\,${ln(u.len)}`, `\\text{§cut§} = ${f(rl)} \\times ${f(rw)}\\,${ln(u.len)}`],
    asked: askPerim,
    why: T(
      "Cutting a corner does not change the perimeter: the new edges together equal the two sides removed. So the perimeter equals that of the big rectangle.",
      "कोना काटने से परिमाप नहीं बदलता: नए किनारे मिलकर हटाई गई दो भुजाओं के बराबर होते हैं। इसलिए परिमाप बड़े आयत के बराबर ही रहता है।",
      "ਕੋਨਾ ਕੱਟਣ ਨਾਲ ਪਰਿਮਾਪ ਨਹੀਂ ਬਦਲਦਾ: ਨਵੇਂ ਕਿਨਾਰੇ ਮਿਲ ਕੇ ਹਟਾਈਆਂ ਦੋ ਭੁਜਾਵਾਂ ਦੇ ਬਰਾਬਰ ਹੁੰਦੇ ਹਨ। ਇਸ ਲਈ ਪਰਿਮਾਪ ਵੱਡੇ ਆਇਤ ਦੇ ਬਰਾਬਰ ਹੀ ਰਹਿੰਦਾ ਹੈ।",
    ),
    lines: [`P = 2(l + w) = 2 \\times (${f(L)} + ${f(W)}) = ${f(2 * (L + W))}\\,${ln(u.len)}`],
    value: 2 * (L + W),
    };
  },
  findRectangleLengthFromCompositeArea: ([B, , A], u) => {
    const sc = (PI * sq(B / 2)) / 2;
    const L = (A - sc) / B;
    return {
      given: [g("b", B, u.len), g("A", A, `${u.len}²`)],
      asked: T("length of the rectangle", "आयत की लंबाई", "ਆਇਤ ਦੀ ਲੰਬਾਈ"),
      why: wp(T(
        "Find the semicircle's area first and subtract it from the total. What is left is the rectangle: length = its area ÷ breadth.",
        "पहले अर्धवृत्त का क्षेत्रफल निकालकर कुल में से घटाइए। जो बचे वह आयत है: लंबाई = उसका क्षेत्रफल ÷ चौड़ाई।",
        "ਪਹਿਲਾਂ ਅਰਧ-ਚੱਕਰ ਦਾ ਖੇਤਰਫਲ ਕੱਢ ਕੇ ਕੁੱਲ ਵਿੱਚੋਂ ਘਟਾਓ। ਜੋ ਬਚੇ ਉਹ ਆਇਤ ਹੈ: ਲੰਬਾਈ = ਉਸ ਦਾ ਖੇਤਰਫਲ ÷ ਚੌੜਾਈ।",
      )),
      lines: [`\\text{§semi§} = \\frac{1}{2} \\times ${P7} \\times ${f(B / 2)}^{2} = ${f(sc)}`, `\\text{§rect§} = ${f(A)} - ${f(sc)} = ${f(A - sc)}`, `l = \\frac{${f(A - sc)}}{${f(B)}} = ${f(L)}\\,${ln(u.len)}`],
      value: L,
    };
  },
  findSquareSideFromShadedArea: ([A], u) => {
    const s2 = (A * 14) / 3;
    const s = Math.sqrt(s2);
    if (!isInt(s)) return null;
    return {
      given: [g("A", A, `${u.len}²`)],
      asked: T("side of the square", "वर्ग की भुजा", "ਵਰਗ ਦੀ ਭੁਜਾ"),
      why: wp(T(
        "Shaded = s² − πs²/4 = s²(1 − 11/14) = (3/14)s². Put this equal to the given area.",
        "छायांकित = s² − πs²/4 = s²(1 − 11/14) = (3/14)s²। इसे दिए क्षेत्रफल के बराबर रखिए।",
        "ਛਾਇਆ ਵਾਲਾ = s² − πs²/4 = s²(1 − 11/14) = (3/14)s²। ਇਸ ਨੂੰ ਦਿੱਤੇ ਖੇਤਰਫਲ ਦੇ ਬਰਾਬਰ ਰੱਖੋ।",
      )),
      lines: [`\\frac{3}{14} s^{2} = ${f(A)} \\Rightarrow s^{2} = \\frac{${f(A)} \\times 14}{3} = ${f(s2)}`, `s = \\sqrt{${f(s2)}} = ${f(s)}\\,${ln(u.len)}`],
      value: s,
    };
  },
  findOverlappingRectanglesUnionArea: ([a, b, c, d, e, h], u) => ({
    given: [`${f(a)} \\times ${f(b)}`, `${f(c)} \\times ${f(d)}`, `\\text{§overlap§} = ${f(e)} \\times ${f(h)}\\,${ln(u.len)}`],
    asked: T("area covered by the union", "दोनों से मिलकर ढका कुल क्षेत्रफल", "ਦੋਵਾਂ ਨਾਲ ਮਿਲ ਕੇ ਢਕਿਆ ਕੁੱਲ ਖੇਤਰਫਲ"),
    why: T(
      "The overlap is counted in both rectangles, so subtract it once: union = A₁ + A₂ − overlap.",
      "साझा भाग दोनों आयतों में गिना जाता है, इसलिए उसे एक बार घटाइए: कुल = A₁ + A₂ − साझा भाग।",
      "ਸਾਂਝਾ ਹਿੱਸਾ ਦੋਵਾਂ ਆਇਤਾਂ ਵਿੱਚ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਉਸ ਨੂੰ ਇੱਕ ਵਾਰ ਘਟਾਓ: ਕੁੱਲ = A₁ + A₂ − ਸਾਂਝਾ ਹਿੱਸਾ।",
    ),
    lines: [`A = ${f(a)} \\times ${f(b)} + ${f(c)} \\times ${f(d)} - ${f(e)} \\times ${f(h)} = ${f(a * b)} + ${f(c * d)} - ${f(e * h)} = ${f(a * b + c * d - e * h)}\\,${ar(u.len)}`],
    value: a * b + c * d - e * h,
  }),
  findJoinedRectanglesCompositePerimeter: ([a, b, c, d, sh], u) => ({
    given: [`${f(a)} \\times ${f(b)}`, `${f(c)} \\times ${f(d)}`, g("\\text{§shared§}", sh, u.len)],
    asked: T("outside perimeter", "बाहरी परिमाप", "ਬਾਹਰੀ ਪਰਿਮਾਪ"),
    why: T(
      "Add the two perimeters, then subtract the shared edge twice (it is hidden on both shapes).",
      "दोनों के परिमाप जोड़िए, फिर साझा किनारा दो बार घटाइए (वह दोनों आकृतियों में छिप जाता है)।",
      "ਦੋਵਾਂ ਦੇ ਪਰਿਮਾਪ ਜੋੜੋ, ਫਿਰ ਸਾਂਝਾ ਕਿਨਾਰਾ ਦੋ ਵਾਰ ਘਟਾਓ (ਉਹ ਦੋਵਾਂ ਆਕ੍ਰਿਤੀਆਂ ਵਿੱਚ ਛੁਪ ਜਾਂਦਾ ਹੈ)।",
    ),
    lines: [`P = 2(${f(a)} + ${f(b)}) + 2(${f(c)} + ${f(d)}) - 2 \\times ${f(sh)} = ${f(2 * (a + b))} + ${f(2 * (c + d))} - ${f(2 * sh)} = ${f(2 * (a + b) + 2 * (c + d) - 2 * sh)}\\,${ln(u.len)}`],
    value: 2 * (a + b) + 2 * (c + d) - 2 * sh,
  }),
  findSquareWithCircularHoleBoundary: ([r, s], u) => ({
    given: [g("r", r, u.len), g("s", s, u.len)],
    asked: T("total boundary length", "कुल सीमा की लंबाई", "ਕੁੱਲ ਹੱਦ ਦੀ ਲੰਬਾਈ"),
    why: wp(T(
      "Add the square's perimeter 4s and the pond's circumference 2πr.",
      "वर्ग का परिमाप 4s और तालाब की परिधि 2πr जोड़िए।",
      "ਵਰਗ ਦਾ ਪਰਿਮਾਪ 4s ਅਤੇ ਛੱਪੜ ਦਾ ਘੇਰਾ 2πr ਜੋੜੋ।",
    )),
    lines: [`L = 4s + 2\\pi r = 4 \\times ${f(s)} + 2 \\times ${P7} \\times ${f(r)} = ${f(4 * s)} + ${f(2 * PI * r)} = ${f(4 * s + 2 * PI * r)}\\,${ln(u.len)}`],
    value: 4 * s + 2 * PI * r,
  }),
  findRegularHexagonSideFromPerimeter: ([P], u) => ({
    given: [g("P", P, u.len)],
    asked: T("length of each side", "प्रत्येक भुजा की लंबाई", "ਹਰ ਭੁਜਾ ਦੀ ਲੰਬਾਈ"),
    why: T("A regular hexagon has 6 equal sides, so side = perimeter ÷ 6.", "सम षट्भुज की 6 भुजाएँ बराबर हैं, इसलिए भुजा = परिमाप ÷ 6।", "ਸਮ ਛੇ-ਭੁਜਾ ਦੀਆਂ 6 ਭੁਜਾਵਾਂ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ ਭੁਜਾ = ਪਰਿਮਾਪ ÷ 6।"),
    lines: [`a = \\frac{P}{6} = \\frac{${f(P)}}{6} = ${f(P / 6)}\\,${ln(u.len)}`],
    value: P / 6,
  }),
  findRegularHexagonAreaFromPerimeter: ([P], u) => {
    const a = P / 6;
    return {
      given: [g("P", P, u.len)],
      asked: T("exact area of the hexagon", "षट्भुज का यथार्थ क्षेत्रफल", "ਛੇ-ਭੁਜਾ ਦਾ ਸਹੀ ਖੇਤਰਫਲ"),
      why: T(
        "Side = perimeter ÷ 6. Then area = (3√3/2)a².",
        "भुजा = परिमाप ÷ 6। फिर क्षेत्रफल = (3√3/2)a²।",
        "ਭੁਜਾ = ਪਰਿਮਾਪ ÷ 6। ਫਿਰ ਖੇਤਰਫਲ = (3√3/2)a²।",
      ),
      lines: [`a = \\frac{${f(P)}}{6} = ${f(a)}\\,${ln(u.len)}`, `A = \\frac{3${S3}}{2} a^{2} = \\frac{3${S3}}{2} \\times ${f(a)}^{2} = ${f((3 * sq(a)) / 2)}${S3}\\,${ar(u.len)}`],
      value: ((3 * sq(a)) / 2) * Math.sqrt(3),
    };
  },
  findStadiumStraightLengthFromPerimeter: ([d, P], u) => ({
    given: [g("d", d, u.len), g("P", P, u.len)],
    asked: T("length of each straight side", "प्रत्येक सीधी भुजा की लंबाई", "ਹਰ ਸਿੱਧੀ ਭੁਜਾ ਦੀ ਲੰਬਾਈ"),
    why: wp(T(
      "Perimeter = 2l + πd. The curved part πd is known, so subtract it and halve what is left.",
      "परिमाप = 2l + πd। वक्र भाग πd ज्ञात है, उसे घटाकर जो बचे उसका आधा लीजिए।",
      "ਪਰਿਮਾਪ = 2l + πd। ਵਕਰ ਹਿੱਸਾ πd ਪਤਾ ਹੈ, ਉਸ ਨੂੰ ਘਟਾ ਕੇ ਜੋ ਬਚੇ ਉਸ ਦਾ ਅੱਧਾ ਲਓ।",
    )),
    lines: [`l = \\frac{P - \\pi d}{2} = \\frac{${f(P)} - ${P7} \\times ${f(d)}}{2} = \\frac{${f(P)} - ${f(PI * d)}}{2} = ${f((P - PI * d) / 2)}\\,${ln(u.len)}`],
    value: (P - PI * d) / 2,
  }),
  findCircleRadiusFromCircleMinusSquareShadedArea: ([A], u) => {
    const r2 = (A * 7) / 8;
    const r = Math.sqrt(r2);
    if (!isInt(r)) return null;
    return {
      given: [g("A", A, `${u.len}²`)],
      asked: T("radius of the circle", "वृत्त की त्रिज्या", "ਚੱਕਰ ਦਾ ਅਰਧ-ਵਿਆਸ"),
      why: wp(T(
        "Shaded = πr² − 2r² = r²(22/7 − 2) = (8/7)r². Put this equal to the area and solve for r.",
        "छायांकित = πr² − 2r² = r²(22/7 − 2) = (8/7)r²। इसे क्षेत्रफल के बराबर रखकर r निकालिए।",
        "ਛਾਇਆ ਵਾਲਾ = πr² − 2r² = r²(22/7 − 2) = (8/7)r²। ਇਸ ਨੂੰ ਖੇਤਰਫਲ ਦੇ ਬਰਾਬਰ ਰੱਖ ਕੇ r ਕੱਢੋ।",
      )),
      lines: [`\\frac{8}{7} r^{2} = ${f(A)} \\Rightarrow r^{2} = \\frac{${f(A)} \\times 7}{8} = ${f(r2)}`, `r = \\sqrt{${f(r2)}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    };
  },
};
