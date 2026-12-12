import { T, ar, f, g, ln, sq, isInt, type ModeFn } from "./native-steps-core";

const PI = 22 / 7;
const P7 = "\\frac{22}{7}";
const piNote = T("Take π = 22/7.", "π = 22/7 लीजिए।", "π = 22/7 ਲਓ।");
const why = (en: string, hi: string, pa: string) => T(`${en} ${piNote.en}`, `${hi} ${piNote.hi}`, `${pa} ${piNote.pa}`);
const rq = (v: number, label = "r") => `${label} = ${f(v)}`;

export const CP003_MODES: Record<string, ModeFn> = {
  findCircleCircumferenceFromRadius: ([r], u) => ({
    given: [g("r", r, u.len)],
    asked: T("circumference", "परिधि", "ਘੇਰਾ"),
    why: why("Circumference = 2πr.", "परिधि = 2πr।", "ਘੇਰਾ = 2πr।"),
    lines: [`C = 2\\pi r = 2 \\times ${P7} \\times ${f(r)} = ${f(2 * PI * r)}\\,${ln(u.len)}`],
    value: 2 * PI * r,
  }),
  findCircleCircumferenceFromDiameter: ([d], u) => ({
    given: [g("d", d, u.len)],
    asked: T("circumference", "परिधि", "ਘੇਰਾ"),
    why: why("Circumference = πd, since the diameter is given directly.", "व्यास दिया है, इसलिए परिधि = πd।", "ਵਿਆਸ ਦਿੱਤਾ ਹੈ, ਇਸ ਲਈ ਘੇਰਾ = πd।"),
    lines: [`C = \\pi d = ${P7} \\times ${f(d)} = ${f(PI * d)}\\,${ln(u.len)}`],
    value: PI * d,
  }),
  findCircleAreaFromRadius: ([r], u) => ({
    given: [g("r", r, u.len)],
    asked: T("area of the circle", "वृत्त का क्षेत्रफल", "ਚੱਕਰ ਦਾ ਖੇਤਰਫਲ"),
    why: why("Area of a circle = πr².", "वृत्त का क्षेत्रफल = πr²।", "ਚੱਕਰ ਦਾ ਖੇਤਰਫਲ = πr²।"),
    lines: [`A = \\pi r^{2} = ${P7} \\times ${f(r)}^{2} = ${f(PI * sq(r))}\\,${ar(u.len)}`],
    value: PI * sq(r),
  }),
  findCircleRadiusFromCircumference: ([C], u) => ({
    given: [g("C", C, u.len)],
    asked: T("radius", "त्रिज्या", "ਅਰਧ-ਵਿਆਸ"),
    why: why("From C = 2πr, radius = C ÷ 2π.", "C = 2πr से त्रिज्या = C ÷ 2π।", "C = 2πr ਤੋਂ ਅਰਧ-ਵਿਆਸ = C ÷ 2π।"),
    lines: [`r = \\frac{C}{2\\pi} = \\frac{${f(C)} \\times 7}{2 \\times 22} = ${f((C * 7) / 44)}\\,${ln(u.len)}`],
    value: (C * 7) / 44,
  }),
  findCircleRadiusFromArea: ([A], u) => {
    const r2 = (A * 7) / 22;
    const r = Math.sqrt(r2);
    if (!isInt(r)) return null;
    return {
      given: [g("A", A, `${u.len}²`)],
      asked: T("radius", "त्रिज्या", "ਅਰਧ-ਵਿਆਸ"),
      why: why("From A = πr², first find r² = A ÷ π, then take the square root.", "A = πr² से पहले r² = A ÷ π निकालिए, फिर वर्गमूल लीजिए।", "A = πr² ਤੋਂ ਪਹਿਲਾਂ r² = A ÷ π ਕੱਢੋ, ਫਿਰ ਵਰਗਮੂਲ ਲਓ।"),
      lines: [`r^{2} = \\frac{A}{\\pi} = \\frac{${f(A)} \\times 7}{22} = ${f(r2)}`, `r = \\sqrt{${f(r2)}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    };
  },
  findCircleAreaFromCircumference: ([C], u) => {
    const r = (C * 7) / 44;
    return {
      given: [g("C", C, u.len)],
      asked: T("area of the circle", "वृत्त का क्षेत्रफल", "ਚੱਕਰ ਦਾ ਖੇਤਰਫਲ"),
      why: why("The area needs the radius, so first get r from C = 2πr, then use πr².", "क्षेत्रफल के लिए त्रिज्या चाहिए, इसलिए पहले C = 2πr से r निकालिए, फिर πr²।", "ਖੇਤਰਫਲ ਲਈ ਅਰਧ-ਵਿਆਸ ਚਾਹੀਦਾ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ C = 2πr ਤੋਂ r ਕੱਢੋ, ਫਿਰ πr²।"),
      lines: [`r = \\frac{C}{2\\pi} = \\frac{${f(C)} \\times 7}{44} = ${f(r)}\\,${ln(u.len)}`, `A = \\pi r^{2} = ${P7} \\times ${f(r)}^{2} = ${f(PI * sq(r))}\\,${ar(u.len)}`],
      value: PI * sq(r),
    };
  },
  findSemicircleArea: ([r], u) => ({
    given: [g("r", r, u.len)],
    asked: T("area of the semicircle", "अर्धवृत्त का क्षेत्रफल", "ਅਰਧ-ਚੱਕਰ ਦਾ ਖੇਤਰਫਲ"),
    why: why("A semicircle is half a circle, so area = ½ × πr².", "अर्धवृत्त आधा वृत्त है, इसलिए क्षेत्रफल = ½ × πr²।", "ਅਰਧ-ਚੱਕਰ ਅੱਧਾ ਚੱਕਰ ਹੈ, ਇਸ ਲਈ ਖੇਤਰਫਲ = ½ × πr²।"),
    lines: [`A = \\frac{1}{2} \\pi r^{2} = \\frac{1}{2} \\times ${P7} \\times ${f(r)}^{2} = ${f((PI * sq(r)) / 2)}\\,${ar(u.len)}`],
    value: (PI * sq(r)) / 2,
  }),
  findSemicirclePerimeter: ([r], u) => ({
    given: [g("r", r, u.len)],
    asked: T("total perimeter including the diameter", "व्यास सहित कुल परिमाप", "ਵਿਆਸ ਸਮੇਤ ਕੁੱਲ ਪਰਿਮਾਪ"),
    why: why("Perimeter = curved part (πr) + straight diameter (2r). Do not forget the diameter.", "परिमाप = वक्र भाग (πr) + सीधा व्यास (2r)। व्यास जोड़ना न भूलिए।", "ਪਰਿਮਾਪ = ਵਕਰ ਹਿੱਸਾ (πr) + ਸਿੱਧਾ ਵਿਆਸ (2r)। ਵਿਆਸ ਜੋੜਨਾ ਨਾ ਭੁੱਲੋ।"),
    lines: [`P = \\pi r + 2r = ${P7} \\times ${f(r)} + 2 \\times ${f(r)} = ${f(PI * r)} + ${f(2 * r)} = ${f(PI * r + 2 * r)}\\,${ln(u.len)}`],
    value: PI * r + 2 * r,
  }),
  findQuadrantArea: ([r], u) => ({
    given: [g("r", r, u.len)],
    asked: T("area of the quadrant", "चतुर्थांश का क्षेत्रफल", "ਚੌਥਾਈ ਦਾ ਖੇਤਰਫਲ"),
    why: why("A quadrant is one-fourth of a circle, so area = ¼ × πr².", "चतुर्थांश वृत्त का चौथा भाग है, इसलिए क्षेत्रफल = ¼ × πr²।", "ਚੌਥਾਈ ਚੱਕਰ ਦਾ ਚੌਥਾ ਹਿੱਸਾ ਹੈ, ਇਸ ਲਈ ਖੇਤਰਫਲ = ¼ × πr²।"),
    lines: [`A = \\frac{1}{4} \\pi r^{2} = \\frac{1}{4} \\times ${P7} \\times ${f(r)}^{2} = ${f((PI * sq(r)) / 4)}\\,${ar(u.len)}`],
    value: (PI * sq(r)) / 4,
  }),
  findQuadrantPerimeter: ([r], u) => ({
    given: [g("r", r, u.len)],
    asked: T("perimeter including both radii", "दोनों त्रिज्याओं सहित परिमाप", "ਦੋਵੇਂ ਅਰਧ-ਵਿਆਸਾਂ ਸਮੇਤ ਪਰਿਮਾਪ"),
    why: why("Perimeter = arc (¼ of 2πr = πr/2) + two radii (2r).", "परिमाप = चाप (2πr का ¼ = πr/2) + दो त्रिज्याएँ (2r)।", "ਪਰਿਮਾਪ = ਚਾਪ (2πr ਦਾ ¼ = πr/2) + ਦੋ ਅਰਧ-ਵਿਆਸ (2r)।"),
    lines: [`P = \\frac{\\pi r}{2} + 2r = \\frac{1}{2} \\times ${P7} \\times ${f(r)} + 2 \\times ${f(r)} = ${f((PI * r) / 2)} + ${f(2 * r)} = ${f((PI * r) / 2 + 2 * r)}\\,${ln(u.len)}`],
    value: (PI * r) / 2 + 2 * r,
  }),
  findArcLength: ([r, th], u) => ({
    given: [g("r", r, u.len), `\\theta = ${f(th)}^{\\circ}`],
    asked: T("length of the arc", "चाप की लंबाई", "ਚਾਪ ਦੀ ਲੰਬਾਈ"),
    why: why("Arc = (angle ÷ 360°) × circumference.", "चाप = (कोण ÷ 360°) × परिधि।", "ਚਾਪ = (ਕੋਣ ÷ 360°) × ਘੇਰਾ।"),
    lines: [`l = \\frac{\\theta}{360} \\times 2\\pi r = \\frac{${f(th)}}{360} \\times 2 \\times ${P7} \\times ${f(r)} = ${f((th / 360) * 2 * PI * r)}\\,${ln(u.len)}`],
    value: (th / 360) * 2 * PI * r,
  }),
  findSectorArea: ([r, th], u) => ({
    given: [g("r", r, u.len), `\\theta = ${f(th)}^{\\circ}`],
    asked: T("area of the sector", "त्रिज्यखंड का क्षेत्रफल", "ਸੈਕਟਰ ਦਾ ਖੇਤਰਫਲ"),
    why: why("Sector area = (angle ÷ 360°) × πr².", "त्रिज्यखंड का क्षेत्रफल = (कोण ÷ 360°) × πr²।", "ਸੈਕਟਰ ਦਾ ਖੇਤਰਫਲ = (ਕੋਣ ÷ 360°) × πr²।"),
    lines: [`A = \\frac{\\theta}{360} \\times \\pi r^{2} = \\frac{${f(th)}}{360} \\times ${P7} \\times ${f(r)}^{2} = ${f((th / 360) * PI * sq(r))}\\,${ar(u.len)}`],
    value: (th / 360) * PI * sq(r),
  }),
  findSectorPerimeter: ([r, th], u) => {
    const arc = (th / 360) * 2 * PI * r;
    return {
      given: [g("r", r, u.len), `\\theta = ${f(th)}^{\\circ}`],
      asked: T("perimeter of the sector", "त्रिज्यखंड का परिमाप", "ਸੈਕਟਰ ਦਾ ਪਰਿਮਾਪ"),
      why: why("Perimeter = arc length + two radii.", "परिमाप = चाप की लंबाई + दो त्रिज्याएँ।", "ਪਰਿਮਾਪ = ਚਾਪ ਦੀ ਲੰਬਾਈ + ਦੋ ਅਰਧ-ਵਿਆਸ।"),
      lines: [`\\text{arc} = \\frac{${f(th)}}{360} \\times 2 \\times ${P7} \\times ${f(r)} = ${f(arc)}`.replace("\\text{arc}", "l"), `P = l + 2r = ${f(arc)} + ${f(2 * r)} = ${f(arc + 2 * r)}\\,${ln(u.len)}`],
      value: arc + 2 * r,
    };
  },
  findCentralAngleFromArcLength: ([l, r]) => {
    const th = (l * 360) / (2 * PI * r);
    return {
      given: [`l = ${f(l)}`, `r = ${f(r)}`],
      asked: T("central angle", "केंद्रीय कोण", "ਕੇਂਦਰੀ ਕੋਣ"),
      why: why("From l = (θ ÷ 360) × 2πr, the angle is θ = l × 360 ÷ 2πr.", "l = (θ ÷ 360) × 2πr से θ = l × 360 ÷ 2πr।", "l = (θ ÷ 360) × 2πr ਤੋਂ θ = l × 360 ÷ 2πr।"),
      lines: [`\\theta = \\frac{l \\times 360}{2\\pi r} = \\frac{${f(l)} \\times 360}{2 \\times ${P7} \\times ${f(r)}} = ${f(th)}^{\\circ}`],
      value: th,
    };
  },
  findCentralAngleFromSectorArea: ([A, r]) => {
    const th = (A * 360) / (PI * sq(r));
    return {
      given: [`A = ${f(A)}`, `r = ${f(r)}`],
      asked: T("central angle", "केंद्रीय कोण", "ਕੇਂਦਰੀ ਕੋਣ"),
      why: why("From A = (θ ÷ 360) × πr², the angle is θ = A × 360 ÷ πr².", "A = (θ ÷ 360) × πr² से θ = A × 360 ÷ πr²।", "A = (θ ÷ 360) × πr² ਤੋਂ θ = A × 360 ÷ πr²।"),
      lines: [`\\theta = \\frac{A \\times 360}{\\pi r^{2}} = \\frac{${f(A)} \\times 360}{${P7} \\times ${f(r)}^{2}} = ${f(th)}^{\\circ}`],
      value: th,
    };
  },
  findAnnulusArea: ([R, r], u) => ({
    given: [g("R", R, u.len), g("r", r, u.len)],
    asked: T("area of the ring", "छल्ले (वलय) का क्षेत्रफल", "ਛੱਲੇ (ਵਲਯ) ਦਾ ਖੇਤਰਫਲ"),
    why: why("Ring area = big circle − small circle = π(R² − r²).", "छल्ले का क्षेत्रफल = बड़ा वृत्त − छोटा वृत्त = π(R² − r²)।", "ਛੱਲੇ ਦਾ ਖੇਤਰਫਲ = ਵੱਡਾ ਚੱਕਰ − ਛੋਟਾ ਚੱਕਰ = π(R² − r²)।"),
    lines: [`A = \\pi (R^{2} - r^{2}) = ${P7} \\times (${f(R)}^{2} - ${f(r)}^{2}) = ${P7} \\times ${f(sq(R) - sq(r))} = ${f(PI * (sq(R) - sq(r)))}\\,${ar(u.len)}`],
    value: PI * (sq(R) - sq(r)),
  }),
  findOuterRadiusFromAnnulusArea: ([A, r], u) => {
    const R2 = (A * 7) / 22 + sq(r);
    const R = Math.sqrt(R2);
    if (!isInt(R)) return null;
    return {
      given: [g("A", A, `${u.len}²`), g("r", r, u.len)],
      asked: T("outer radius", "बाहरी त्रिज्या", "ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ"),
      why: why("From A = π(R² − r²): R² = A ÷ π + r².", "A = π(R² − r²) से R² = A ÷ π + r²।", "A = π(R² − r²) ਤੋਂ R² = A ÷ π + r²।"),
      lines: [`R^{2} = \\frac{${f(A)} \\times 7}{22} + ${f(r)}^{2} = ${f((A * 7) / 22)} + ${f(sq(r))} = ${f(R2)}`, `R = \\sqrt{${f(R2)}} = ${f(R)}\\,${ln(u.len)}`],
      value: R,
    };
  },
  findWheelDistanceFromRevolutions: ([r, n], u) => ({
    given: [g("r", r, u.len), `n = ${f(n)}`],
    asked: T("distance travelled", "तय की गई दूरी", "ਤੈਅ ਕੀਤੀ ਦੂਰੀ"),
    why: why("In one revolution the wheel covers its circumference. So distance = n × 2πr.", "एक चक्कर में पहिया अपनी परिधि जितनी दूरी तय करता है। इसलिए दूरी = n × 2πr।", "ਇੱਕ ਚੱਕਰ ਵਿੱਚ ਪਹੀਆ ਆਪਣੇ ਘੇਰੇ ਜਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕਰਦਾ ਹੈ। ਇਸ ਲਈ ਦੂਰੀ = n × 2πr।"),
    lines: [`\\text{§dist§} = n \\times 2\\pi r = ${f(n)} \\times 2 \\times ${P7} \\times ${f(r)} = ${f(n * 2 * PI * r)}\\,${ln(u.len)}`],
    value: n * 2 * PI * r,
  }),
  findCircleDiameterFromCircumference: ([C], u) => ({
    given: [g("C", C, u.len)],
    asked: T("diameter", "व्यास", "ਵਿਆਸ"),
    why: why("From C = πd, diameter = C ÷ π.", "C = πd से व्यास = C ÷ π।", "C = πd ਤੋਂ ਵਿਆਸ = C ÷ π।"),
    lines: [`d = \\frac{C}{\\pi} = \\frac{${f(C)} \\times 7}{22} = ${f((C * 7) / 22)}\\,${ln(u.len)}`],
    value: (C * 7) / 22,
  }),
  findCircleDiameterFromArea: ([A], u) => {
    const r2 = (A * 7) / 22;
    const r = Math.sqrt(r2);
    if (!isInt(r)) return null;
    return {
      given: [g("A", A, `${u.len}²`)],
      asked: T("diameter", "व्यास", "ਵਿਆਸ"),
      why: why("Find r from A = πr², then diameter = 2r.", "A = πr² से r निकालिए, फिर व्यास = 2r।", "A = πr² ਤੋਂ r ਕੱਢੋ, ਫਿਰ ਵਿਆਸ = 2r।"),
      lines: [`r^{2} = \\frac{${f(A)} \\times 7}{22} = ${f(r2)} \\Rightarrow r = ${f(r)}`, `d = 2r = ${f(2 * r)}\\,${ln(u.len)}`],
      value: 2 * r,
    };
  },
  findRadiusFromArcLengthAndAngle: ([l, th], u) => {
    const r = (l * 360) / (2 * PI * th);
    return {
      given: [g("l", l, u.len), `\\theta = ${f(th)}^{\\circ}`],
      asked: T("radius", "त्रिज्या", "ਅਰਧ-ਵਿਆਸ"),
      why: why("From l = (θ ÷ 360) × 2πr, the radius is r = l × 360 ÷ (2π × θ).", "l = (θ ÷ 360) × 2πr से r = l × 360 ÷ (2π × θ)।", "l = (θ ÷ 360) × 2πr ਤੋਂ r = l × 360 ÷ (2π × θ)।"),
      lines: [`r = \\frac{l \\times 360}{2\\pi \\times \\theta} = \\frac{${f(l)} \\times 360}{2 \\times ${P7} \\times ${f(th)}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    };
  },
  findRadiusFromSectorAreaAndAngle: ([A, th], u) => {
    const r2 = (A * 360 * 7) / (22 * th);
    const r = Math.sqrt(r2);
    if (!isInt(r)) return null;
    return {
      given: [g("A", A, `${u.len}²`), `\\theta = ${f(th)}^{\\circ}`],
      asked: T("radius", "त्रिज्या", "ਅਰਧ-ਵਿਆਸ"),
      why: why("From A = (θ ÷ 360) × πr², first find r², then take the square root.", "A = (θ ÷ 360) × πr² से पहले r² निकालिए, फिर वर्गमूल लीजिए।", "A = (θ ÷ 360) × πr² ਤੋਂ ਪਹਿਲਾਂ r² ਕੱਢੋ, ਫਿਰ ਵਰਗਮੂਲ ਲਓ।"),
      lines: [`r^{2} = \\frac{A \\times 360}{\\pi \\times \\theta} = \\frac{${f(A)} \\times 360 \\times 7}{22 \\times ${f(th)}} = ${f(r2)}`, `r = \\sqrt{${f(r2)}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    };
  },
  findInnerRadiusFromAnnulusArea: ([A, R], u) => {
    const r2 = sq(R) - (A * 7) / 22;
    if (r2 <= 0) return null;
    const r = Math.sqrt(r2);
    if (!isInt(r)) return null;
    return {
      given: [g("A", A, `${u.len}²`), g("R", R, u.len)],
      asked: T("inner radius", "भीतरी त्रिज्या", "ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ"),
      why: why("From A = π(R² − r²): r² = R² − A ÷ π.", "A = π(R² − r²) से r² = R² − A ÷ π।", "A = π(R² − r²) ਤੋਂ r² = R² − A ÷ π।"),
      lines: [`r^{2} = ${f(R)}^{2} - \\frac{${f(A)} \\times 7}{22} = ${f(sq(R))} - ${f((A * 7) / 22)} = ${f(r2)}`, `r = \\sqrt{${f(r2)}} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    };
  },
  findWheelRevolutionsFromDistance: ([r, D]) => {
    const c = 2 * PI * r;
    return {
      given: [`r = ${f(r)}`, `D = ${f(D)}`],
      asked: T("number of revolutions", "चक्करों की संख्या", "ਚੱਕਰਾਂ ਦੀ ਗਿਣਤੀ"),
      why: why("Revolutions = total distance ÷ circumference of the wheel.", "चक्कर = कुल दूरी ÷ पहिये की परिधि।", "ਚੱਕਰ = ਕੁੱਲ ਦੂਰੀ ÷ ਪਹੀਏ ਦਾ ਘੇਰਾ।"),
      lines: [`C = 2\\pi r = 2 \\times ${P7} \\times ${f(r)} = ${f(c)}`, `n = \\frac{D}{C} = \\frac{${f(D)}}{${f(c)}} = ${f(D / c)}`],
      value: D / c,
    };
  },
  findWheelRadiusFromDistanceAndRevolutions: ([D, n], u) => {
    const r = D / n / (2 * PI);
    return {
      given: [g("D", D, u.len), `n = ${f(n)}`],
      asked: T("radius of the wheel", "पहिये की त्रिज्या", "ਪਹੀਏ ਦਾ ਅਰਧ-ਵਿਆਸ"),
      why: why("Circumference = distance ÷ revolutions. Then radius = circumference ÷ 2π.", "परिधि = दूरी ÷ चक्कर। फिर त्रिज्या = परिधि ÷ 2π।", "ਘੇਰਾ = ਦੂਰੀ ÷ ਚੱਕਰ। ਫਿਰ ਅਰਧ-ਵਿਆਸ = ਘੇਰਾ ÷ 2π।"),
      lines: [`C = \\frac{D}{n} = \\frac{${f(D)}}{${f(n)}} = ${f(D / n)}\\,${ln(u.len)}`, `r = \\frac{C}{2\\pi} = \\frac{${f(D / n)} \\times 7}{44} = ${f(r)}\\,${ln(u.len)}`],
      value: r,
    };
  },
};
void rq;
