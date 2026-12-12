import { T, ar, f, g, ln, sq, isInt, type ModeFn } from "./native-steps-core";

const S2 = "\\sqrt{2}";
const dim = (l: string, a: string) => `${l} = ${a}`;

export const CP002_MODES: Record<string, ModeFn> = {
  findRectangleArea: ([l, b], u) => ({
    given: [g("l", l, u.len), g("b", b, u.len)],
    asked: T("area of the rectangle", "आयत का क्षेत्रफल", "ਆਇਤ ਦਾ ਖੇਤਰਫਲ"),
    why: T("Area of a rectangle = length × breadth.", "आयत का क्षेत्रफल = लंबाई × चौड़ाई।", "ਆਇਤ ਦਾ ਖੇਤਰਫਲ = ਲੰਬਾਈ × ਚੌੜਾਈ।"),
    lines: [`A = l \\times b = ${f(l)} \\times ${f(b)} = ${f(l * b)}\\,${ar(u.len)}`],
    value: l * b,
  }),
  findRectanglePerimeter: ([l, b], u) => ({
    given: [g("l", l, u.len), g("b", b, u.len)],
    asked: T("perimeter (length of the boundary)", "परिमाप (सीमा की लंबाई)", "ਪਰਿਮਾਪ (ਹੱਦ ਦੀ ਲੰਬਾਈ)"),
    why: T("Perimeter of a rectangle = 2 × (length + breadth).", "आयत का परिमाप = 2 × (लंबाई + चौड़ाई)।", "ਆਇਤ ਦਾ ਪਰਿਮਾਪ = 2 × (ਲੰਬਾਈ + ਚੌੜਾਈ)।"),
    lines: [`P = 2(l + b) = 2 \\times (${f(l)} + ${f(b)}) = ${f(2 * (l + b))}\\,${ln(u.len)}`],
    value: 2 * (l + b),
  }),
  findRectangleLengthFromArea: ([A, b], u) => ({
    given: [g("A", A, `${u.len}²`), g("b", b, u.len)],
    asked: T("length of the rectangle", "आयत की लंबाई", "ਆਇਤ ਦੀ ਲੰਬਾਈ"),
    why: T("From A = l × b, length = area ÷ breadth.", "A = l × b से लंबाई = क्षेत्रफल ÷ चौड़ाई।", "A = l × b ਤੋਂ ਲੰਬਾਈ = ਖੇਤਰਫਲ ÷ ਚੌੜਾਈ।"),
    lines: [`l = \\frac{A}{b} = \\frac{${f(A)}}{${f(b)}} = ${f(A / b)}\\,${ln(u.len)}`],
    value: A / b,
  }),
  findRectangleBreadthFromPerimeter: ([P, l], u) => ({
    given: [g("P", P, u.len), g("l", l, u.len)],
    asked: T("breadth of the rectangle", "आयत की चौड़ाई", "ਆਇਤ ਦੀ ਚੌੜਾਈ"),
    why: T(
      "Half the perimeter is length + breadth. Subtract the length from it.",
      "आधा परिमाप = लंबाई + चौड़ाई। इसमें से लंबाई घटाइए।",
      "ਅੱਧਾ ਪਰਿਮਾਪ = ਲੰਬਾਈ + ਚੌੜਾਈ। ਇਸ ਵਿੱਚੋਂ ਲੰਬਾਈ ਘਟਾਓ।",
    ),
    lines: [`l + b = \\frac{P}{2} = \\frac{${f(P)}}{2} = ${f(P / 2)}`, `b = ${f(P / 2)} - ${f(l)} = ${f(P / 2 - l)}\\,${ln(u.len)}`],
    value: P / 2 - l,
  }),
  findRectangleAreaFromPerimeterAndLength: ([P, l], u) => {
    const b = P / 2 - l;
    return {
      given: [g("P", P, u.len), g("l", l, u.len)],
      asked: T("area of the rectangle", "आयत का क्षेत्रफल", "ਆਇਤ ਦਾ ਖੇਤਰਫਲ"),
      why: T(
        "The area needs the breadth, so first get it from half the perimeter, then multiply l × b.",
        "क्षेत्रफल के लिए चौड़ाई चाहिए, इसलिए पहले आधे परिमाप से चौड़ाई निकालिए, फिर l × b कीजिए।",
        "ਖੇਤਰਫਲ ਲਈ ਚੌੜਾਈ ਚਾਹੀਦੀ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਅੱਧੇ ਪਰਿਮਾਪ ਤੋਂ ਚੌੜਾਈ ਕੱਢੋ, ਫਿਰ l × b ਕਰੋ।",
      ),
      lines: [`b = \\frac{P}{2} - l = ${f(P / 2)} - ${f(l)} = ${f(b)}\\,${ln(u.len)}`, `A = l \\times b = ${f(l)} \\times ${f(b)} = ${f(l * b)}\\,${ar(u.len)}`],
      value: l * b,
    };
  },
  findRectangleOtherSideFromDiagonal: ([d, a], u) => {
    const b2 = sq(d) - sq(a);
    if (b2 <= 0) return null;
    const b = Math.sqrt(b2);
    return {
      given: [g("d", d, u.len), g("a", a, u.len)],
      asked: T("the other side", "दूसरी भुजा", "ਦੂਜੀ ਭੁਜਾ"),
      why: T(
        "The diagonal cuts the rectangle into a right triangle, with the diagonal as hypotenuse.",
        "विकर्ण आयत को समकोण त्रिभुज में बाँटता है, जिसमें विकर्ण ही कर्ण है।",
        "ਵਿਕਰਣ ਆਇਤ ਨੂੰ ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ ਵੰਡਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਵਿਕਰਣ ਹੀ ਕਰਨ ਹੈ।",
      ),
      lines: [`b = \\sqrt{d^{2} - a^{2}} = \\sqrt{${f(d)}^{2} - ${f(a)}^{2}} = \\sqrt{${f(b2)}} = ${f(b)}\\,${ln(u.len)}`],
      value: b,
    };
  },
  findSquareAreaFromSide: ([a], u) => ({
    given: [g("a", a, u.len)],
    asked: T("area of the square", "वर्ग का क्षेत्रफल", "ਵਰਗ ਦਾ ਖੇਤਰਫਲ"),
    why: T("Area of a square = side × side.", "वर्ग का क्षेत्रफल = भुजा × भुजा।", "ਵਰਗ ਦਾ ਖੇਤਰਫਲ = ਭੁਜਾ × ਭੁਜਾ।"),
    lines: [`A = a^{2} = ${f(a)}^{2} = ${f(sq(a))}\\,${ar(u.len)}`],
    value: sq(a),
  }),
  findSquarePerimeterFromSide: ([a], u) => ({
    given: [g("a", a, u.len)],
    asked: T("perimeter of the square", "वर्ग का परिमाप", "ਵਰਗ ਦਾ ਪਰਿਮਾਪ"),
    why: T("A square has four equal sides, so perimeter = 4 × side.", "वर्ग की चारों भुजाएँ बराबर हैं, इसलिए परिमाप = 4 × भुजा।", "ਵਰਗ ਦੀਆਂ ਚਾਰੇ ਭੁਜਾਵਾਂ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ ਪਰਿਮਾਪ = 4 × ਭੁਜਾ।"),
    lines: [`P = 4a = 4 \\times ${f(a)} = ${f(4 * a)}\\,${ln(u.len)}`],
    value: 4 * a,
  }),
  findSquareSideFromArea: ([A], u) => {
    const a = Math.sqrt(A);
    if (!isInt(a)) return null;
    return {
      given: [g("A", A, `${u.len}²`)],
      asked: T("side of the square", "वर्ग की भुजा", "ਵਰਗ ਦੀ ਭੁਜਾ"),
      why: T("Side is the square root of the area.", "भुजा = क्षेत्रफल का वर्गमूल।", "ਭੁਜਾ = ਖੇਤਰਫਲ ਦਾ ਵਰਗਮੂਲ।"),
      lines: [`a = \\sqrt{A} = \\sqrt{${f(A)}} = ${f(a)}\\,${ln(u.len)}`],
      value: a,
    };
  },
  findSquareAreaFromDiagonal: ([k], u) => ({
    given: [`d = ${f(k)}${S2}\\,${ln(u.len)}`],
    asked: T("area of the square", "वर्ग का क्षेत्रफल", "ਵਰਗ ਦਾ ਖੇਤਰਫਲ"),
    why: T(
      "Area of a square = d² ÷ 2, because the diagonal d = a√2.",
      "वर्ग का क्षेत्रफल = d² ÷ 2, क्योंकि विकर्ण d = a√2।",
      "ਵਰਗ ਦਾ ਖੇਤਰਫਲ = d² ÷ 2, ਕਿਉਂਕਿ ਵਿਕਰਣ d = a√2।",
    ),
    lines: [`A = \\frac{d^{2}}{2} = \\frac{(${f(k)}${S2})^{2}}{2} = \\frac{${f(2 * sq(k))}}{2} = ${f(sq(k))}\\,${ar(u.len)}`],
    value: sq(k),
  }),
  findSquarePerimeterFromDiagonal: ([k], u) => ({
    given: [`d = ${f(k)}${S2}\\,${ln(u.len)}`],
    asked: T("perimeter of the square", "वर्ग का परिमाप", "ਵਰਗ ਦਾ ਪਰਿਮਾਪ"),
    why: T(
      "Diagonal d = a√2, so side a = d ÷ √2. Then perimeter = 4a.",
      "विकर्ण d = a√2, इसलिए भुजा a = d ÷ √2। फिर परिमाप = 4a।",
      "ਵਿਕਰਣ d = a√2, ਇਸ ਲਈ ਭੁਜਾ a = d ÷ √2। ਫਿਰ ਪਰਿਮਾਪ = 4a।",
    ),
    lines: [`a = \\frac{${f(k)}${S2}}{${S2}} = ${f(k)}\\,${ln(u.len)}`, `P = 4a = 4 \\times ${f(k)} = ${f(4 * k)}\\,${ln(u.len)}`],
    value: 4 * k,
  }),
  findParallelogramArea: ([b, h], u) => ({
    given: [g("b", b, u.len), g("h", h, u.len)],
    asked: T("area of the parallelogram", "समांतर चतुर्भुज का क्षेत्रफल", "ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਦਾ ਖੇਤਰਫਲ"),
    why: T(
      "Area = base × perpendicular height (not the slanting side).",
      "क्षेत्रफल = आधार × लंब ऊँचाई (तिरछी भुजा नहीं)।",
      "ਖੇਤਰਫਲ = ਆਧਾਰ × ਲੰਬ ਉਚਾਈ (ਤਿਰਛੀ ਭੁਜਾ ਨਹੀਂ)।",
    ),
    lines: [`A = b \\times h = ${f(b)} \\times ${f(h)} = ${f(b * h)}\\,${ar(u.len)}`],
    value: b * h,
  }),
  findParallelogramHeightFromArea: ([A, b], u) => ({
    given: [g("A", A, `${u.len}²`), g("b", b, u.len)],
    asked: T("perpendicular height", "लंब ऊँचाई", "ਲੰਬ ਉਚਾਈ"),
    why: T("From A = b × h, height = area ÷ base.", "A = b × h से ऊँचाई = क्षेत्रफल ÷ आधार।", "A = b × h ਤੋਂ ਉਚਾਈ = ਖੇਤਰਫਲ ÷ ਆਧਾਰ।"),
    lines: [`h = \\frac{A}{b} = \\frac{${f(A)}}{${f(b)}} = ${f(A / b)}\\,${ln(u.len)}`],
    value: A / b,
  }),
  findParallelogramBaseFromArea: ([A, h], u) => ({
    given: [g("A", A, `${u.len}²`), g("h", h, u.len)],
    asked: T("base of the parallelogram", "समांतर चतुर्भुज का आधार", "ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਦਾ ਆਧਾਰ"),
    why: T("From A = b × h, base = area ÷ height.", "A = b × h से आधार = क्षेत्रफल ÷ ऊँचाई।", "A = b × h ਤੋਂ ਆਧਾਰ = ਖੇਤਰਫਲ ÷ ਉਚਾਈ।"),
    lines: [`b = \\frac{A}{h} = \\frac{${f(A)}}{${f(h)}} = ${f(A / h)}\\,${ln(u.len)}`],
    value: A / h,
  }),
  findParallelogramPerimeter: ([a, b], u) => ({
    given: [g("a", a, u.len), g("b", b, u.len)],
    asked: T("perimeter of the parallelogram", "समांतर चतुर्भुज का परिमाप", "ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਦਾ ਪਰਿਮਾਪ"),
    why: T("Opposite sides are equal, so perimeter = 2 × (sum of two adjacent sides).", "सम्मुख भुजाएँ बराबर होती हैं, इसलिए परिमाप = 2 × (दो आसन्न भुजाओं का योग)।", "ਆਮ੍ਹਣੇ-ਸਾਹਮਣੇ ਦੀਆਂ ਭੁਜਾਵਾਂ ਬਰਾਬਰ ਹੁੰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਪਰਿਮਾਪ = 2 × (ਦੋ ਨਾਲ ਲੱਗਦੀਆਂ ਭੁਜਾਵਾਂ ਦਾ ਜੋੜ)।"),
    lines: [`P = 2(a + b) = 2 \\times (${f(a)} + ${f(b)}) = ${f(2 * (a + b))}\\,${ln(u.len)}`],
    value: 2 * (a + b),
  }),
  findRhombusAreaFromDiagonals: ([d1, d2], u) => ({
    given: [g("d_{1}", d1, u.len), g("d_{2}", d2, u.len)],
    asked: T("area of the rhombus", "समचतुर्भुज का क्षेत्रफल", "ਸਮਚਤੁਰਭੁਜ ਦਾ ਖੇਤਰਫਲ"),
    why: T("Area of a rhombus = ½ × (product of the diagonals).", "समचतुर्भुज का क्षेत्रफल = ½ × (विकर्णों का गुणनफल)।", "ਸਮਚਤੁਰਭੁਜ ਦਾ ਖੇਤਰਫਲ = ½ × (ਵਿਕਰਣਾਂ ਦਾ ਗੁਣਨਫਲ)।"),
    lines: [`A = \\frac{1}{2} d_{1} d_{2} = \\frac{1}{2} \\times ${f(d1)} \\times ${f(d2)} = ${f((d1 * d2) / 2)}\\,${ar(u.len)}`],
    value: (d1 * d2) / 2,
  }),
  findRhombusMissingDiagonal: ([A, d1], u) => ({
    given: [g("A", A, `${u.len}²`), g("d_{1}", d1, u.len)],
    asked: T("the other diagonal", "दूसरा विकर्ण", "ਦੂਜਾ ਵਿਕਰਣ"),
    why: T("From A = ½ × d₁ × d₂, the other diagonal is d₂ = 2A ÷ d₁.", "A = ½ × d₁ × d₂ से दूसरा विकर्ण d₂ = 2A ÷ d₁।", "A = ½ × d₁ × d₂ ਤੋਂ ਦੂਜਾ ਵਿਕਰਣ d₂ = 2A ÷ d₁।"),
    lines: [`d_{2} = \\frac{2A}{d_{1}} = \\frac{2 \\times ${f(A)}}{${f(d1)}} = ${f((2 * A) / d1)}\\,${ln(u.len)}`],
    value: (2 * A) / d1,
  }),
  findRhombusSideFromDiagonals: ([d1, d2], u) => {
    const s = Math.sqrt(sq(d1 / 2) + sq(d2 / 2));
    return {
      given: [g("d_{1}", d1, u.len), g("d_{2}", d2, u.len)],
      asked: T("side of the rhombus", "समचतुर्भुज की भुजा", "ਸਮਚਤੁਰਭੁਜ ਦੀ ਭੁਜਾ"),
      why: T(
        "The diagonals cross at right angles and bisect each other. So each side is the hypotenuse of a right triangle with legs d₁/2 and d₂/2.",
        "विकर्ण एक-दूसरे को समकोण पर आधा-आधा काटते हैं। इसलिए हर भुजा उस समकोण त्रिभुज का कर्ण है जिसकी भुजाएँ d₁/2 और d₂/2 हैं।",
        "ਵਿਕਰਣ ਇੱਕ-ਦੂਜੇ ਨੂੰ ਸਮਕੋਣ ਤੇ ਅੱਧਾ-ਅੱਧਾ ਕੱਟਦੇ ਹਨ। ਇਸ ਲਈ ਹਰ ਭੁਜਾ ਉਸ ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਕਰਨ ਹੈ ਜਿਸ ਦੀਆਂ ਭੁਜਾਵਾਂ d₁/2 ਤੇ d₂/2 ਹਨ।",
      ),
      lines: [`a = \\sqrt{(\\frac{d_{1}}{2})^{2} + (\\frac{d_{2}}{2})^{2}} = \\sqrt{${f(d1 / 2)}^{2} + ${f(d2 / 2)}^{2}} = \\sqrt{${f(sq(s))}} = ${f(s)}\\,${ln(u.len)}`],
      value: s,
    };
  },
  findRhombusPerimeterFromDiagonals: ([d1, d2], u) => {
    const s = Math.sqrt(sq(d1 / 2) + sq(d2 / 2));
    return {
      given: [g("d_{1}", d1, u.len), g("d_{2}", d2, u.len)],
      asked: T("perimeter of the rhombus", "समचतुर्भुज का परिमाप", "ਸਮਚਤੁਰਭੁਜ ਦਾ ਪਰਿਮਾਪ"),
      why: T(
        "First find one side from the half-diagonals by Pythagoras, then perimeter = 4 × side.",
        "पहले आधे विकर्णों से पाइथागोरस द्वारा एक भुजा निकालिए, फिर परिमाप = 4 × भुजा।",
        "ਪਹਿਲਾਂ ਅੱਧੇ ਵਿਕਰਣਾਂ ਤੋਂ ਪਾਇਥਾਗੋਰਸ ਨਾਲ ਇੱਕ ਭੁਜਾ ਕੱਢੋ, ਫਿਰ ਪਰਿਮਾਪ = 4 × ਭੁਜਾ।",
      ),
      lines: [`a = \\sqrt{${f(d1 / 2)}^{2} + ${f(d2 / 2)}^{2}} = ${f(s)}\\,${ln(u.len)}`, `P = 4a = 4 \\times ${f(s)} = ${f(4 * s)}\\,${ln(u.len)}`],
      value: 4 * s,
    };
  },
  findTrapeziumArea: ([a, b, h], u) => ({
    given: [g("a", a, u.len), g("b", b, u.len), g("h", h, u.len)],
    asked: T("area of the trapezium", "समलंब चतुर्भुज का क्षेत्रफल", "ਸਮਲੰਬ ਚਤੁਰਭੁਜ ਦਾ ਖੇਤਰਫਲ"),
    why: T(
      "Area = ½ × (sum of the parallel sides) × distance between them.",
      "क्षेत्रफल = ½ × (समांतर भुजाओं का योग) × उनके बीच की दूरी।",
      "ਖੇਤਰਫਲ = ½ × (ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ ਦਾ ਜੋੜ) × ਉਨ੍ਹਾਂ ਵਿਚਕਾਰ ਦੂਰੀ।",
    ),
    lines: [`A = \\frac{1}{2}(a + b) h = \\frac{1}{2} \\times (${f(a)} + ${f(b)}) \\times ${f(h)} = ${f(((a + b) * h) / 2)}\\,${ar(u.len)}`],
    value: ((a + b) * h) / 2,
  }),
  findTrapeziumHeight: ([A, a, b], u) => ({
    given: [g("A", A, `${u.len}²`), g("a", a, u.len), g("b", b, u.len)],
    asked: T("perpendicular height", "लंब ऊँचाई", "ਲੰਬ ਉਚਾਈ"),
    why: T("From A = ½(a + b)h, height h = 2A ÷ (a + b).", "A = ½(a + b)h से ऊँचाई h = 2A ÷ (a + b)।", "A = ½(a + b)h ਤੋਂ ਉਚਾਈ h = 2A ÷ (a + b)।"),
    lines: [`h = \\frac{2A}{a + b} = \\frac{2 \\times ${f(A)}}{${f(a)} + ${f(b)}} = ${f((2 * A) / (a + b))}\\,${ln(u.len)}`],
    value: (2 * A) / (a + b),
  }),
  findTrapeziumMissingParallelSide: ([A, h, a], u) => ({
    given: [g("A", A, `${u.len}²`), g("h", h, u.len), g("a", a, u.len)],
    asked: T("the other parallel side", "दूसरी समांतर भुजा", "ਦੂਜੀ ਸਮਾਂਤਰ ਭੁਜਾ"),
    why: T(
      "First find the sum of parallel sides: a + b = 2A ÷ h. Then subtract the known side.",
      "पहले समांतर भुजाओं का योग निकालिए: a + b = 2A ÷ h। फिर ज्ञात भुजा घटाइए।",
      "ਪਹਿਲਾਂ ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ ਦਾ ਜੋੜ ਕੱਢੋ: a + b = 2A ÷ h। ਫਿਰ ਜਾਣੀ ਹੋਈ ਭੁਜਾ ਘਟਾਓ।",
    ),
    lines: [`a + b = \\frac{2A}{h} = \\frac{2 \\times ${f(A)}}{${f(h)}} = ${f((2 * A) / h)}`, `b = ${f((2 * A) / h)} - ${f(a)} = ${f((2 * A) / h - a)}\\,${ln(u.len)}`],
    value: (2 * A) / h - a,
  }),
  findKiteAreaFromDiagonals: ([d1, d2], u) => ({
    given: [g("d_{1}", d1, u.len), g("d_{2}", d2, u.len)],
    asked: T("area of the kite", "पतंग (काइट) का क्षेत्रफल", "ਪਤੰਗ (ਕਾਈਟ) ਦਾ ਖੇਤਰਫਲ"),
    why: T("Area of a kite = ½ × (product of the diagonals).", "पतंग का क्षेत्रफल = ½ × (विकर्णों का गुणनफल)।", "ਪਤੰਗ ਦਾ ਖੇਤਰਫਲ = ½ × (ਵਿਕਰਣਾਂ ਦਾ ਗੁਣਨਫਲ)।"),
    lines: [`A = \\frac{1}{2} d_{1} d_{2} = \\frac{1}{2} \\times ${f(d1)} \\times ${f(d2)} = ${f((d1 * d2) / 2)}\\,${ar(u.len)}`],
    value: (d1 * d2) / 2,
  }),
  findKiteMissingDiagonal: ([A, d1], u) => ({
    given: [g("A", A, `${u.len}²`), g("d_{1}", d1, u.len)],
    asked: T("the other diagonal", "दूसरा विकर्ण", "ਦੂਜਾ ਵਿਕਰਣ"),
    why: T("From A = ½ × d₁ × d₂, the other diagonal is d₂ = 2A ÷ d₁.", "A = ½ × d₁ × d₂ से दूसरा विकर्ण d₂ = 2A ÷ d₁।", "A = ½ × d₁ × d₂ ਤੋਂ ਦੂਜਾ ਵਿਕਰਣ d₂ = 2A ÷ d₁।"),
    lines: [`d_{2} = \\frac{2A}{d_{1}} = \\frac{2 \\times ${f(A)}}{${f(d1)}} = ${f((2 * A) / d1)}\\,${ln(u.len)}`],
    value: (2 * A) / d1,
  }),
  findQuadrilateralAreaFromDiagonalPerpendiculars: ([d, h1, h2], u) => ({
    given: [g("d", d, u.len), g("h_{1}", h1, u.len), g("h_{2}", h2, u.len)],
    asked: T("area of the quadrilateral", "चतुर्भुज का क्षेत्रफल", "ਚਤੁਰਭੁਜ ਦਾ ਖੇਤਰਫਲ"),
    why: T(
      "The diagonal splits it into two triangles on the same base d. Add their areas: ½ × d × (h₁ + h₂).",
      "विकर्ण इसे उसी आधार d पर दो त्रिभुजों में बाँटता है। दोनों के क्षेत्रफल जोड़िए: ½ × d × (h₁ + h₂)।",
      "ਵਿਕਰਣ ਇਸ ਨੂੰ ਉਸੇ ਆਧਾਰ d ਉੱਤੇ ਦੋ ਤਿਕੋਣਾਂ ਵਿੱਚ ਵੰਡਦਾ ਹੈ। ਦੋਵਾਂ ਦੇ ਖੇਤਰਫਲ ਜੋੜੋ: ½ × d × (h₁ + h₂)।",
    ),
    lines: [`A = \\frac{1}{2} d (h_{1} + h_{2}) = \\frac{1}{2} \\times ${f(d)} \\times (${f(h1)} + ${f(h2)}) = ${f((d * (h1 + h2)) / 2)}\\,${ar(u.len)}`],
    value: (d * (h1 + h2)) / 2,
  }),
  findSquareSideFromPerimeter: ([P], u) => ({
    given: [g("P", P, u.len)],
    asked: T("side of the square", "वर्ग की भुजा", "ਵਰਗ ਦੀ ਭੁਜਾ"),
    why: T("Perimeter = 4 × side, so side = perimeter ÷ 4.", "परिमाप = 4 × भुजा, इसलिए भुजा = परिमाप ÷ 4।", "ਪਰਿਮਾਪ = 4 × ਭੁਜਾ, ਇਸ ਲਈ ਭੁਜਾ = ਪਰਿਮਾਪ ÷ 4।"),
    lines: [`a = \\frac{P}{4} = \\frac{${f(P)}}{4} = ${f(P / 4)}\\,${ln(u.len)}`],
    value: P / 4,
  }),
  findRhombusAreaFromBaseHeight: ([b, h], u) => ({
    given: [g("b", b, u.len), g("h", h, u.len)],
    asked: T("area of the rhombus", "समचतुर्भुज का क्षेत्रफल", "ਸਮਚਤੁਰਭੁਜ ਦਾ ਖੇਤਰਫਲ"),
    why: T("A rhombus is a parallelogram, so area = base × perpendicular height.", "समचतुर्भुज भी समांतर चतुर्भुज है, इसलिए क्षेत्रफल = आधार × लंब ऊँचाई।", "ਸਮਚਤੁਰਭੁਜ ਵੀ ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਹੈ, ਇਸ ਲਈ ਖੇਤਰਫਲ = ਆਧਾਰ × ਲੰਬ ਉਚਾਈ।"),
    lines: [`A = b \\times h = ${f(b)} \\times ${f(h)} = ${f(b * h)}\\,${ar(u.len)}`],
    value: b * h,
  }),
  findKitePerimeterFromAdjacentPairs: ([a, b], u) => ({
    given: [g("a", a, u.len), g("b", b, u.len)],
    asked: T("perimeter of the kite", "पतंग का परिमाप", "ਪਤੰਗ ਦਾ ਪਰਿਮਾਪ"),
    why: T("A kite has two pairs of equal sides, so perimeter = 2a + 2b.", "पतंग में बराबर भुजाओं के दो जोड़े होते हैं, इसलिए परिमाप = 2a + 2b।", "ਪਤੰਗ ਵਿੱਚ ਬਰਾਬਰ ਭੁਜਾਵਾਂ ਦੇ ਦੋ ਜੋੜੇ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਪਰਿਮਾਪ = 2a + 2b।"),
    lines: [`P = 2a + 2b = 2 \\times ${f(a)} + 2 \\times ${f(b)} = ${f(2 * a + 2 * b)}\\,${ln(u.len)}`],
    value: 2 * a + 2 * b,
  }),
  findTrapeziumPerimeterFromSides: ([a, b, c, d], u) => ({
    given: [g("a", a, u.len), g("b", b, u.len), g("c", c, u.len), g("d", d, u.len)],
    asked: T("perimeter of the trapezium", "समलंब चतुर्भुज का परिमाप", "ਸਮਲੰਬ ਚਤੁਰਭੁਜ ਦਾ ਪਰਿਮਾਪ"),
    why: T("Perimeter is the sum of all four sides.", "परिमाप चारों भुजाओं का योग है।", "ਪਰਿਮਾਪ ਚਾਰੇ ਭੁਜਾਵਾਂ ਦਾ ਜੋੜ ਹੈ।"),
    lines: [`P = ${f(a)} + ${f(b)} + ${f(c)} + ${f(d)} = ${f(a + b + c + d)}\\,${ln(u.len)}`],
    value: a + b + c + d,
  }),
};
void dim;
