import { f, g, isInt, sq, unitTex, type ModeFn } from "./native-steps-core";

const ar = (u: string) => `\\text{${u}}^{2}`;
const ln = (u: string) => `\\text{${u}}`;
const S3 = "\\sqrt{3}";

export const CP001_MODES: Record<string, ModeFn> = {
  findTriangleAreaBaseHeight: ([b, h], u) => ({
    given: [g("b", b, u.len), g("h", h, u.len)],
    asked: { en: "area of the triangle", hi: "त्रिभुज का क्षेत्रफल", pa: "ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ" },
    why: {
      en: "Area of a triangle = ½ × base × perpendicular height.",
      hi: "त्रिभुज का क्षेत्रफल = ½ × आधार × लंब ऊँचाई।",
      pa: "ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ = ½ × ਆਧਾਰ × ਲੰਬ ਉਚਾਈ।",
    },
    lines: ["A = \\frac{1}{2} \\times b \\times h", `A = \\frac{1}{2} \\times ${f(b)} \\times ${f(h)} = ${f((b * h) / 2)}\\,${ar(u.len)}`],
    value: (b * h) / 2,
  }),
  findMissingHeightFromAreaAndBase: ([A, b], u) => ({
    given: [g("A", A, `${u.len}²`), g("b", b, u.len)],
    asked: { en: "perpendicular height", hi: "लंब ऊँचाई", pa: "ਲੰਬ ਉਚਾਈ" },
    why: {
      en: "From A = ½ × b × h, the height is h = 2A ÷ b.",
      hi: "A = ½ × b × h से ऊँचाई h = 2A ÷ b मिलती है।",
      pa: "A = ½ × b × h ਤੋਂ ਉਚਾਈ h = 2A ÷ b ਮਿਲਦੀ ਹੈ।",
    },
    lines: ["h = \\frac{2A}{b}", `h = \\frac{2 \\times ${f(A)}}{${f(b)}} = ${f((2 * A) / b)}\\,${ln(u.len)}`],
    value: (2 * A) / b,
  }),
  findMissingBaseFromAreaAndHeight: ([A, h], u) => ({
    given: [g("A", A, `${u.len}²`), g("h", h, u.len)],
    asked: { en: "base of the triangle", hi: "त्रिभुज का आधार", pa: "ਤਿਕੋਣ ਦਾ ਆਧਾਰ" },
    why: {
      en: "From A = ½ × b × h, the base is b = 2A ÷ h.",
      hi: "A = ½ × b × h से आधार b = 2A ÷ h मिलता है।",
      pa: "A = ½ × b × h ਤੋਂ ਆਧਾਰ b = 2A ÷ h ਮਿਲਦਾ ਹੈ।",
    },
    lines: ["b = \\frac{2A}{h}", `b = \\frac{2 \\times ${f(A)}}{${f(h)}} = ${f((2 * A) / h)}\\,${ln(u.len)}`],
    value: (2 * A) / h,
  }),
  findTriangleAreaHeron: ([a, b, c], u) => {
    const s = (a + b + c) / 2;
    const p = s * (s - a) * (s - b) * (s - c);
    if (p <= 0) return null;
    const A = Math.sqrt(p);
    return {
      given: [g("a", a, u.len), g("b", b, u.len), g("c", c, u.len)],
      asked: { en: "area of the triangle from its three sides", hi: "तीनों भुजाओं से त्रिभुज का क्षेत्रफल", pa: "ਤਿੰਨ ਭੁਜਾਵਾਂ ਤੋਂ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ" },
      why: {
        en: "All three sides are given and no height is, so use Heron's formula. First find the semi-perimeter s.",
        hi: "तीनों भुजाएँ दी हैं, ऊँचाई नहीं, इसलिए हीरोन का सूत्र लगाइए। पहले अर्ध-परिमाप s निकालिए।",
        pa: "ਤਿੰਨੋਂ ਭੁਜਾਵਾਂ ਦਿੱਤੀਆਂ ਹਨ, ਉਚਾਈ ਨਹੀਂ, ਇਸ ਲਈ ਹੀਰੋਨ ਦਾ ਸੂਤਰ ਵਰਤੋ। ਪਹਿਲਾਂ ਅਰਧ-ਪਰਿਮਾਪ s ਕੱਢੋ।",
      },
      tip: {
        en: "Check for a right triangle (3-4-5, 5-12-13, 8-15-17) first: then area = ½ × the two shorter sides.",
        hi: "पहले देखिए कि यह समकोण त्रिभुज (3-4-5, 5-12-13, 8-15-17) तो नहीं: तब क्षेत्रफल = ½ × दोनों छोटी भुजाएँ।",
        pa: "ਪਹਿਲਾਂ ਵੇਖੋ ਕਿ ਇਹ ਸਮਕੋਣ ਤਿਕੋਣ (3-4-5, 5-12-13, 8-15-17) ਤਾਂ ਨਹੀਂ: ਤਦ ਖੇਤਰਫਲ = ½ × ਦੋਵੇਂ ਛੋਟੀਆਂ ਭੁਜਾਵਾਂ।",
      },
      lines: [
        `s = \\frac{a + b + c}{2} = \\frac{${f(a)} + ${f(b)} + ${f(c)}}{2} = ${f(s)}`,
        `A = \\sqrt{s(s-a)(s-b)(s-c)} = \\sqrt{${f(s)} \\times ${f(s - a)} \\times ${f(s - b)} \\times ${f(s - c)}}`,
        `A = \\sqrt{${f(p)}} = ${f(A)}\\,${ar(u.len)}`,
      ],
      value: A,
    };
  },
  findRightTriangleAreaFromLegs: ([a, b], u) => ({
    given: [g("a", a, u.len), g("b", b, u.len)],
    asked: { en: "area of the right triangle", hi: "समकोण त्रिभुज का क्षेत्रफल", pa: "ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ" },
    why: {
      en: "In a right triangle the two perpendicular sides are base and height, so area = ½ × a × b.",
      hi: "समकोण त्रिभुज में दोनों लंब भुजाएँ ही आधार और ऊँचाई हैं, इसलिए क्षेत्रफल = ½ × a × b।",
      pa: "ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ ਦੋਵੇਂ ਲੰਬ ਭੁਜਾਵਾਂ ਹੀ ਆਧਾਰ ਤੇ ਉਚਾਈ ਹਨ, ਇਸ ਲਈ ਖੇਤਰਫਲ = ½ × a × b।",
    },
    lines: [`A = \\frac{1}{2} \\times ${f(a)} \\times ${f(b)} = ${f((a * b) / 2)}\\,${ar(u.len)}`],
    value: (a * b) / 2,
  }),
  findEquilateralTriangleArea: ([a], u) => ({
    given: [g("a", a, u.len)],
    asked: { en: "exact area of the equilateral triangle", hi: "समबाहु त्रिभुज का यथार्थ क्षेत्रफल", pa: "ਸਮਭੁਜ ਤਿਕੋਣ ਦਾ ਸਹੀ ਖੇਤਰਫਲ" },
    why: {
      en: "Area of an equilateral triangle = (√3 / 4) × side².",
      hi: "समबाहु त्रिभुज का क्षेत्रफल = (√3 / 4) × भुजा²।",
      pa: "ਸਮਭੁਜ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ = (√3 / 4) × ਭੁਜਾ²।",
    },
    lines: [`A = \\frac{${S3}}{4} a^{2} = \\frac{${S3}}{4} \\times ${f(a)}^{2} = ${f(sq(a) / 4)}${S3}\\,${ar(u.len)}`],
    value: (sq(a) / 4) * Math.sqrt(3),
  }),
  findEquilateralPerimeterFromArea: ([k], u) => {
    const a2 = 4 * k;
    const a = Math.sqrt(a2);
    if (!isInt(a)) return null;
    return {
      given: [`A = ${f(k)}${S3}\\,${ar(u.len)}`],
      asked: { en: "perimeter of the equilateral triangle", hi: "समबाहु त्रिभुज का परिमाप", pa: "ਸਮਭੁਜ ਤਿਕੋਣ ਦਾ ਪਰਿਮਾਪ" },
      why: {
        en: "Put the area equal to (√3/4)a², cancel √3 to get a, then perimeter = 3a.",
        hi: "क्षेत्रफल को (√3/4)a² के बराबर रखिए, √3 कटने पर a मिलता है, फिर परिमाप = 3a।",
        pa: "ਖੇਤਰਫਲ ਨੂੰ (√3/4)a² ਦੇ ਬਰਾਬਰ ਰੱਖੋ, √3 ਕੱਟਣ ਤੇ a ਮਿਲਦਾ ਹੈ, ਫਿਰ ਪਰਿਮਾਪ = 3a।",
      },
      lines: [
        `\\frac{${S3}}{4} a^{2} = ${f(k)}${S3} \\Rightarrow a^{2} = 4 \\times ${f(k)} = ${f(a2)} \\Rightarrow a = ${f(a)}\\,${ln(u.len)}`,
        `P = 3a = 3 \\times ${f(a)} = ${f(3 * a)}\\,${ln(u.len)}`,
      ],
      value: 3 * a,
    };
  },
  findEquilateralSideFromPerimeter: ([P], u) => ({
    given: [g("P", P, u.len)],
    asked: { en: "length of each side", hi: "प्रत्येक भुजा की लंबाई", pa: "ਹਰ ਭੁਜਾ ਦੀ ਲੰਬਾਈ" },
    why: {
      en: "All three sides are equal, so side = perimeter ÷ 3.",
      hi: "तीनों भुजाएँ बराबर हैं, इसलिए भुजा = परिमाप ÷ 3।",
      pa: "ਤਿੰਨੋਂ ਭੁਜਾਵਾਂ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ ਭੁਜਾ = ਪਰਿਮਾਪ ÷ 3।",
    },
    lines: [`a = \\frac{P}{3} = \\frac{${f(P)}}{3} = ${f(P / 3)}\\,${ln(u.len)}`],
    value: P / 3,
  }),
  findIsoscelesTriangleArea: ([e, b], u) => {
    const h2 = sq(e) - sq(b / 2);
    if (h2 <= 0) return null;
    const h = Math.sqrt(h2);
    return {
      given: [g("a", e, u.len), g("b", b, u.len)],
      asked: { en: "area of the isosceles triangle", hi: "समद्विबाहु त्रिभुज का क्षेत्रफल", pa: "ਸਮਦੋਭੁਜੀ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ" },
      why: {
        en: "The height drops on the middle of the base, so it splits the base into two halves. Find the height by Pythagoras, then use ½ × base × height.",
        hi: "ऊँचाई आधार के मध्य पर गिरती है और आधार को आधा-आधा बाँटती है। पहले पाइथागोरस से ऊँचाई निकालिए, फिर ½ × आधार × ऊँचाई।",
        pa: "ਉਚਾਈ ਆਧਾਰ ਦੇ ਵਿਚਕਾਰ ਡਿੱਗਦੀ ਹੈ ਤੇ ਆਧਾਰ ਨੂੰ ਅੱਧਾ-ਅੱਧਾ ਵੰਡਦੀ ਹੈ। ਪਹਿਲਾਂ ਪਾਇਥਾਗੋਰਸ ਨਾਲ ਉਚਾਈ ਕੱਢੋ, ਫਿਰ ½ × ਆਧਾਰ × ਉਚਾਈ।",
      },
      lines: [
        `h = \\sqrt{${f(e)}^{2} - ${f(b / 2)}^{2}} = \\sqrt{${f(h2)}} = ${f(h)}\\,${ln(u.len)}`,
        `A = \\frac{1}{2} \\times ${f(b)} \\times ${f(h)} = ${f((b * h) / 2)}\\,${ar(u.len)}`,
      ],
      value: (b * h) / 2,
    };
  },
  findIsoscelesHeight: ([e, b], u) => {
    const h2 = sq(e) - sq(b / 2);
    if (h2 <= 0) return null;
    const h = Math.sqrt(h2);
    return {
      given: [g("a", e, u.len), g("b", b, u.len)],
      asked: { en: "height on the base", hi: "आधार पर लंब ऊँचाई", pa: "ਆਧਾਰ ਉੱਤੇ ਲੰਬ ਉਚਾਈ" },
      why: {
        en: "The height meets the base at its middle point. This makes a right triangle with hypotenuse = equal side and one leg = half the base.",
        hi: "ऊँचाई आधार के मध्य बिंदु पर मिलती है। इससे एक समकोण त्रिभुज बनता है जिसका कर्ण = बराबर भुजा और एक भुजा = आधार का आधा है।",
        pa: "ਉਚਾਈ ਆਧਾਰ ਦੇ ਵਿਚਕਾਰਲੇ ਬਿੰਦੂ ਤੇ ਮਿਲਦੀ ਹੈ। ਇਸ ਨਾਲ ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਬਣਦਾ ਹੈ ਜਿਸ ਦਾ ਕਰਨ = ਬਰਾਬਰ ਭੁਜਾ ਤੇ ਇੱਕ ਭੁਜਾ = ਆਧਾਰ ਦਾ ਅੱਧਾ ਹੈ।",
      },
      lines: [`h = \\sqrt{${f(e)}^{2} - ${f(b / 2)}^{2}} = \\sqrt{${f(sq(e))} - ${f(sq(b / 2))}} = ${f(h)}\\,${ln(u.len)}`],
      value: h,
    };
  },
  findTriangleAreaFromSideRatioAndPerimeter: ([r1, r2, r3, P], u) => {
    const k = P / (r1 + r2 + r3);
    const [a, b, c] = [r1 * k, r2 * k, r3 * k];
    const s = P / 2;
    const p = s * (s - a) * (s - b) * (s - c);
    if (p <= 0) return null;
    const A = Math.sqrt(p);
    return {
      given: [`a:b:c = ${f(r1)}:${f(r2)}:${f(r3)}`, g("P", P, u.len)],
      asked: { en: "area of the triangle", hi: "त्रिभुज का क्षेत्रफल", pa: "ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ" },
      why: {
        en: "Share the perimeter in the given ratio to get the real sides, then use Heron's formula.",
        hi: "परिमाप को दिए अनुपात में बाँटकर असली भुजाएँ निकालिए, फिर हीरोन का सूत्र लगाइए।",
        pa: "ਪਰਿਮਾਪ ਨੂੰ ਦਿੱਤੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡ ਕੇ ਅਸਲ ਭੁਜਾਵਾਂ ਕੱਢੋ, ਫਿਰ ਹੀਰੋਨ ਦਾ ਸੂਤਰ ਵਰਤੋ।",
      },
      lines: [
        `\\text{§part§} = \\frac{${f(P)}}{${f(r1)} + ${f(r2)} + ${f(r3)}} = ${f(k)}`,
        `\\text{§sides§} = ${f(a)},\\ ${f(b)},\\ ${f(c)}\\ ${ln(u.len)}, \\quad s = ${f(s)}`,
        `A = \\sqrt{${f(s)} \\times ${f(s - a)} \\times ${f(s - b)} \\times ${f(s - c)}} = ${f(A)}\\,${ar(u.len)}`,
      ],
      value: A,
    };
  },
  findLargestTriangleSideFromRatioAndPerimeter: ([r1, r2, r3, P], u) => {
    const k = P / (r1 + r2 + r3);
    const m = Math.max(r1, r2, r3);
    return {
      given: [`a:b:c = ${f(r1)}:${f(r2)}:${f(r3)}`, g("P", P, u.len)],
      asked: { en: "the largest side", hi: "सबसे बड़ी भुजा", pa: "ਸਭ ਤੋਂ ਵੱਡੀ ਭੁਜਾ" },
      why: {
        en: "Find the value of 1 part, then multiply it by the largest ratio term.",
        hi: "पहले 1 भाग का मान निकालिए, फिर उसे सबसे बड़ी अनुपात-संख्या से गुणा कीजिए।",
        pa: "ਪਹਿਲਾਂ 1 ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢੋ, ਫਿਰ ਉਸ ਨੂੰ ਸਭ ਤੋਂ ਵੱਡੀ ਅਨੁਪਾਤ-ਸੰਖਿਆ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      },
      lines: [
        `\\text{§part§} = \\frac{${f(P)}}{${f(r1)} + ${f(r2)} + ${f(r3)}} = ${f(k)}`,
        `\\text{§largest§} = ${f(m)} \\times ${f(k)} = ${f(m * k)}\\,${ln(u.len)}`,
      ],
      value: m * k,
    };
  },
  findSmallestTriangleSideFromRatioAndPerimeter: ([r1, r2, r3, P], u) => {
    const k = P / (r1 + r2 + r3);
    const m = Math.min(r1, r2, r3);
    return {
      given: [`a:b:c = ${f(r1)}:${f(r2)}:${f(r3)}`, g("P", P, u.len)],
      asked: { en: "the smallest side", hi: "सबसे छोटी भुजा", pa: "ਸਭ ਤੋਂ ਛੋਟੀ ਭੁਜਾ" },
      why: {
        en: "Find the value of 1 part, then multiply it by the smallest ratio term.",
        hi: "पहले 1 भाग का मान निकालिए, फिर उसे सबसे छोटी अनुपात-संख्या से गुणा कीजिए।",
        pa: "ਪਹਿਲਾਂ 1 ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢੋ, ਫਿਰ ਉਸ ਨੂੰ ਸਭ ਤੋਂ ਛੋਟੀ ਅਨੁਪਾਤ-ਸੰਖਿਆ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      },
      lines: [
        `\\text{§part§} = \\frac{${f(P)}}{${f(r1)} + ${f(r2)} + ${f(r3)}} = ${f(k)}`,
        `\\text{§smallest§} = ${f(m)} \\times ${f(k)} = ${f(m * k)}\\,${ln(u.len)}`,
      ],
      value: m * k,
    };
  },
  findTriangularPlotCost: ([b, h, rate]) => {
    const A = (b * h) / 2;
    return {
      given: [g("b", b, "m"), g("h", h, "m"), `\\text{§rate§} = ₹${f(rate)}\\ \\text{§perm2§}^{2}`],
      asked: { en: "total levelling cost", hi: "समतल करने का कुल खर्च", pa: "ਪੱਧਰ ਕਰਨ ਦਾ ਕੁੱਲ ਖਰਚ" },
      why: {
        en: "Cost = area × rate per square metre. So first find the area of the triangle.",
        hi: "खर्च = क्षेत्रफल × प्रति वर्ग मीटर दर। इसलिए पहले त्रिभुज का क्षेत्रफल निकालिए।",
        pa: "ਖਰਚ = ਖੇਤਰਫਲ × ਪ੍ਰਤੀ ਵਰਗ ਮੀਟਰ ਦਰ। ਇਸ ਲਈ ਪਹਿਲਾਂ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ ਕੱਢੋ।",
      },
      lines: [
        `A = \\frac{1}{2} \\times ${f(b)} \\times ${f(h)} = ${f(A)}\\,\\text{m}^{2}`,
        `\\text{§cost§} = ${f(A)} \\times ${f(rate)} = ₹${f(A * rate)}`,
      ],
      value: A * rate,
    };
  },
  findTrianglePerimeterFromSides: ([a, b, c], u) => ({
    given: [g("a", a, u.len), g("b", b, u.len), g("c", c, u.len)],
    asked: { en: "perimeter of the triangle", hi: "त्रिभुज का परिमाप", pa: "ਤਿਕੋਣ ਦਾ ਪਰਿਮਾਪ" },
    why: {
      en: "Perimeter is the total length around, so add all three sides.",
      hi: "परिमाप चारों ओर की कुल लंबाई है, इसलिए तीनों भुजाएँ जोड़िए।",
      pa: "ਪਰਿਮਾਪ ਚਾਰੇ ਪਾਸੇ ਦੀ ਕੁੱਲ ਲੰਬਾਈ ਹੈ, ਇਸ ਲਈ ਤਿੰਨੋਂ ਭੁਜਾਵਾਂ ਜੋੜੋ।",
    },
    lines: [`P = ${f(a)} + ${f(b)} + ${f(c)} = ${f(a + b + c)}\\,${ln(u.len)}`],
    value: a + b + c,
  }),
  findRightTriangleHypotenuseFromLegs: ([a, b], u) => {
    const c = Math.sqrt(sq(a) + sq(b));
    return {
      given: [g("a", a, u.len), g("b", b, u.len)],
      asked: { en: "hypotenuse", hi: "कर्ण", pa: "ਕਰਨ" },
      why: {
        en: "In a right triangle, hypotenuse² = (one side)² + (other side)².",
        hi: "समकोण त्रिभुज में कर्ण² = (एक भुजा)² + (दूसरी भुजा)²।",
        pa: "ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ ਕਰਨ² = (ਇੱਕ ਭੁਜਾ)² + (ਦੂਜੀ ਭੁਜਾ)²।",
      },
      lines: [`c = \\sqrt{${f(a)}^{2} + ${f(b)}^{2}} = \\sqrt{${f(sq(a))} + ${f(sq(b))}} = \\sqrt{${f(sq(c))}} = ${f(c)}\\,${ln(u.len)}`],
      value: c,
    };
  },
  findRightTriangleMissingLeg: ([c, a], u) => {
    const b2 = sq(c) - sq(a);
    if (b2 <= 0) return null;
    const b = Math.sqrt(b2);
    return {
      given: [g("c", c, u.len), g("a", a, u.len)],
      asked: { en: "the other perpendicular side", hi: "दूसरी लंब भुजा", pa: "ਦੂਜੀ ਲੰਬ ਭੁਜਾ" },
      why: {
        en: "The hypotenuse is the longest side, so subtract the known square from the hypotenuse square.",
        hi: "कर्ण सबसे लंबी भुजा है, इसलिए कर्ण के वर्ग में से ज्ञात भुजा का वर्ग घटाइए।",
        pa: "ਕਰਨ ਸਭ ਤੋਂ ਲੰਮੀ ਭੁਜਾ ਹੈ, ਇਸ ਲਈ ਕਰਨ ਦੇ ਵਰਗ ਵਿੱਚੋਂ ਜਾਣੀ ਭੁਜਾ ਦਾ ਵਰਗ ਘਟਾਓ।",
      },
      lines: [`b = \\sqrt{${f(c)}^{2} - ${f(a)}^{2}} = \\sqrt{${f(sq(c))} - ${f(sq(a))}} = \\sqrt{${f(b2)}} = ${f(b)}\\,${ln(u.len)}`],
      value: b,
    };
  },
  findEquilateralHeightFromSide: ([a], u) => ({
    given: [g("a", a, u.len)],
    asked: { en: "exact height of the equilateral triangle", hi: "समबाहु त्रिभुज की यथार्थ ऊँचाई", pa: "ਸਮਭੁਜ ਤਿਕੋਣ ਦੀ ਸਹੀ ਉਚਾਈ" },
    why: {
      en: "Height of an equilateral triangle = (√3 / 2) × side.",
      hi: "समबाहु त्रिभुज की ऊँचाई = (√3 / 2) × भुजा।",
      pa: "ਸਮਭੁਜ ਤਿਕੋਣ ਦੀ ਉਚਾਈ = (√3 / 2) × ਭੁਜਾ।",
    },
    lines: [`h = \\frac{${S3}}{2} a = \\frac{${S3}}{2} \\times ${f(a)} = ${f(a / 2)}${S3}\\,${ln(u.len)}`],
    value: (a / 2) * Math.sqrt(3),
  }),
  findEquilateralSideFromArea: ([k], u) => {
    const a2 = 4 * k;
    const a = Math.sqrt(a2);
    if (!isInt(a)) return null;
    return {
      given: [`A = ${f(k)}${S3}\\,${ar(u.len)}`],
      asked: { en: "length of each side", hi: "प्रत्येक भुजा की लंबाई", pa: "ਹਰ ਭੁਜਾ ਦੀ ਲੰਬਾਈ" },
      why: {
        en: "Put (√3/4)a² equal to the area. The √3 cancels on both sides, so a² = 4 × the number before √3.",
        hi: "(√3/4)a² को क्षेत्रफल के बराबर रखिए। दोनों ओर √3 कट जाता है, इसलिए a² = 4 × √3 से पहले की संख्या।",
        pa: "(√3/4)a² ਨੂੰ ਖੇਤਰਫਲ ਦੇ ਬਰਾਬਰ ਰੱਖੋ। ਦੋਵੇਂ ਪਾਸੇ √3 ਕੱਟ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ a² = 4 × √3 ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਸੰਖਿਆ।",
      },
      lines: [`\\frac{${S3}}{4} a^{2} = ${f(k)}${S3} \\Rightarrow a^{2} = ${f(a2)} \\Rightarrow a = ${f(a)}\\,${ln(u.len)}`],
      value: a,
    };
  },
};
void unitTex;
