import { trigMath } from "./trig-math";

type Language = "en" | "hi" | "pa";
const translator =
  (language: Language) => (en: string, hi: string, pa: string) =>
    language === "hi" ? hi : language === "pa" ? pa : en;

type Lesson = { stem?: string; rule: string; lines: string[] };

// The problem comes from the same seeded generator as the choices and diagram.
// Use the selected answer only for the final display, never to choose a variant.
function lesson(
  id: string,
  source: string,
  answer: string,
  language: Language,
): Lesson | undefined {
  const t = translator(language);
  const n = Number(id.slice(-3));
  if (id.startsWith("TRG-002")) {
    const values = Array.from(
      source.matchAll(/(\d+(?:\.\d+)?) m\b/g),
      (m) => m[1]!,
    );
    const [x, y] = values;
    const angle = source.match(/(\d+)°/)?.[1];
    if (!x || !angle) return;
    if (
      [49, 52, 55, 56, 57, 58, 61, 65, 79, 80, 81, 82].includes(n) &&
      !y &&
      source.includes("30°") &&
      source.includes("60°")
    ) {
      const opposite = n >= 79;
      const d = Number(x),
        near = d / (opposite ? 4 : 2);
      const expected = [52, 56, 80].includes(n)
        ? `${near} m`
        : [55, 57, 65, 82].includes(n)
          ? `${3 * near} m`
          : `${near}√3 m`;
      if (answer !== expected) return;
      const rule = t(
        "The larger angle is at the nearer point. Call the shorter distance x and the height h.",
        "बड़ा कोण पास वाले बिंदु पर बनता है। छोटी दूरी x और ऊँचाई h मान लें।",
        "ਵੱਡਾ ਕੋਣ ਨੇੜੇ ਵਾਲੇ ਬਿੰਦੂ ’ਤੇ ਬਣਦਾ ਹੈ। ਛੋਟੀ ਦੂਰੀ x ਅਤੇ ਉਚਾਈ h ਮੰਨ ਲਓ।",
      );
      const lines = [
        "h = x × tan 60° = x√3",
        t(
          "At 30°, the distance is h / tan 30° = x√3 × √3 = 3x.",
          "30° पर दूरी h / tan 30° = x√3 × √3 = 3x है।",
          "30° ’ਤੇ ਦੂਰੀ h / tan 30° = x√3 × √3 = 3x ਹੈ।",
        ),
        opposite
          ? t(
              "The two distances together give the full width.",
              "दोनों दूरियाँ जोड़ने पर कुल दूरी मिलेगी।",
              "ਦੋਵੇਂ ਦੂਰੀਆਂ ਜੋੜ ਕੇ ਕੁੱਲ ਦੂਰੀ ਮਿਲਦੀ ਹੈ।",
            )
          : t(
              "The difference between the two distances is the distance between the points.",
              "दोनों दूरियों का अंतर ही दोनों बिंदुओं के बीच की दूरी है।",
              "ਦੋਵੇਂ ਦੂਰੀਆਂ ਦਾ ਫ਼ਰਕ ਹੀ ਦੋਵੇਂ ਬਿੰਦੂਆਂ ਵਿਚਲੀ ਦੂਰੀ ਹੈ।",
            ),
        `3x ${opposite ? "+" : "−"} x = ${x} m`,
        `x = ${near} m`,
      ];
      if (expected.includes("√")) lines.push(`h = ${answer}`);
      else if (expected !== `${near} m`) lines.push(`3x = ${answer}`);
      return { rule, lines };
    }
    if ([1, 3, 4].includes(n) && !y) {
      const tangent: Record<string, string> = {
        "30": "1/√3",
        "45": "1",
        "60": "√3",
      };
      if (!tangent[angle]) return;
      return {
        rule: t(
          "The height is opposite the given angle. The ground distance is next to it, so use tangent.",
          "ऊँचाई दिए गए कोण के सामने है और जमीन पर दूरी उससे सटी भुजा है। इसलिए tan लें।",
          "ਉਚਾਈ ਦਿੱਤੇ ਕੋਣ ਦੇ ਸਾਹਮਣੇ ਹੈ ਅਤੇ ਜ਼ਮੀਨ ਉੱਤੇ ਦੂਰੀ ਨਾਲ ਲੱਗਦੀ ਭੁਜਾ ਹੈ। ਇਸ ਲਈ tan ਵਰਤੋ।",
        ),
        lines: [
          t("Let the height be h.", "ऊँचाई h मान लें।", "ਉਚਾਈ h ਮੰਨ ਲਓ।"),
          `h/${x} = tan ${angle}° = ${tangent[angle]}`,
          `h = ${x} × ${tangent[angle]} = ${answer}`,
        ],
      };
    }
    if (n === 21 && angle === "45") {
      return {
        stem: t(
          `From a balcony ${x} m above a level road, the angle of depression of a car is 45°. How far is the car from the point directly below the balcony?`,
          `समतल सड़क से ${x} m ऊँची बालकनी से एक कार का अवनमन कोण 45° है। बालकनी के ठीक नीचे वाले बिंदु से कार कितनी दूर है?`,
          `ਸਿੱਧੀ ਪੱਧਰੀ ਸੜਕ ਤੋਂ ${x} m ਉੱਚੀ ਬਾਲਕੋਨੀ ਤੋਂ ਇੱਕ ਕਾਰ ਦਾ ਨਿਵਾਣ ਕੋਣ 45° ਹੈ। ਬਾਲਕੋਨੀ ਦੇ ਠੀਕ ਹੇਠਲੇ ਬਿੰਦੂ ਤੋਂ ਕਾਰ ਕਿੰਨੀ ਦੂਰ ਹੈ?`,
        ),
        rule: t(
          "The angle of elevation from the car is also 45°.",
          "कार से बालकनी का उन्नयन कोण भी 45° है।",
          "ਕਾਰ ਤੋਂ ਬਾਲਕੋਨੀ ਦਾ ਉਚਾਣ ਕੋਣ ਵੀ 45° ਹੈ।",
        ),
        lines: [
          t(
            "Let the distance along the road be d.",
            "सड़क पर दूरी d मान लें।",
            "ਸੜਕ ਉੱਤੇ ਦੂਰੀ d ਮੰਨ ਲਓ।",
          ),
          `tan 45° = ${x}/d = 1`,
          `d = ${x} m`,
        ],
      };
    }
    if (n === 18 && angle === "45" && y) {
      return {
        rule: t(
          "At 45°, the drop from the roof to the top of the pole equals the horizontal distance.",
          "45° पर छत और खंभे के शीर्ष की ऊँचाइयों का अंतर क्षैतिज दूरी के बराबर है।",
          "45° ’ਤੇ ਛੱਤ ਅਤੇ ਖੰਭੇ ਦੀ ਚੋਟੀ ਦੀ ਉਚਾਈ ਦਾ ਫ਼ਰਕ ਲੇਟਵੀਂ ਦੂਰੀ ਦੇ ਬਰਾਬਰ ਹੈ।",
        ),
        lines: [
          `${y} × tan 45° = ${y} m`,
          t(
            `The pole is ${y} m shorter than the building.`,
            `खंभा इमारत से ${y} m छोटा है।`,
            `ਖੰਭਾ ਇਮਾਰਤ ਤੋਂ ${y} m ਛੋਟਾ ਹੈ।`,
          ),
          `${x} − ${y} = ${answer}`,
        ],
      };
    }
    if (n === 37 && angle === "30") {
      return {
        rule: t(
          "The 30° angle is at the wall. The height is next to this angle, and the ladder is the hypotenuse.",
          "30° का कोण दीवार के साथ है। ऊँचाई इस कोण से सटी भुजा है और सीढ़ी कर्ण है।",
          "30° ਦਾ ਕੋਣ ਕੰਧ ਨਾਲ ਬਣਦਾ ਹੈ। ਉਚਾਈ ਇਸ ਕੋਣ ਦੇ ਨਾਲ ਵਾਲੀ ਭੁਜਾ ਹੈ ਅਤੇ ਪੌੜੀ ਕਰਣ ਹੈ।",
        ),
        lines: [
          t("Let the height reached be h.", "ऊँचाई h मान लें।", "ਉਚਾਈ h ਮੰਨ ਲਓ।"),
          `cos 30° = h/${x} = √3/2`,
          `h = ${x} × √3/2 = ${answer}`,
        ],
      };
    }
    return;
  }
  if (n >= 25 && n <= 32 && n !== 28) {
    const match = source.match(/(cosec|sec|cot|sin|cos|tan)\s*(30|45|60)°/);
    if (!match) return;
    const [, fn, deg] = match;
    const value = `${fn} ${deg}°`;
    const reciprocal: Record<string, string> = {
      sec: "cos",
      cosec: "sin",
      cot: "tan",
    };
    const base = reciprocal[fn!];
    const lookup: Record<string, Record<string, string>> = {
      sin: { 30: "1/2", 45: "√2/2", 60: "√3/2" },
      cos: { 30: "√3/2", 45: "√2/2", 60: "1/2" },
      tan: { 30: "√3/3", 45: "1", 60: "√3" },
    };
    if (base) {
      const known = `${base} ${deg}°`;
      return {
        rule: t(
          `Start with ${known}. Its reciprocal gives ${value}.`,
          `पहले ${known} का मान लिखें। इसका उलटा लेने पर ${value} मिलेगा।`,
          `ਪਹਿਲਾਂ ${known} ਦਾ ਮੁੱਲ ਲਿਖੋ। ਇਸ ਦਾ ਉਲਟਾ ਲੈਣ ’ਤੇ ${value} ਮਿਲੇਗਾ।`,
        ),
        lines: [
          `${known} = ${lookup[base]![deg!]}`,
          `${value} = 1/(${known}) = ${answer}`,
        ],
      };
    }
    const rule =
      deg === "45"
        ? t(
            "The two shorter sides of a 45° right triangle are equal.",
            "45° वाले समकोण त्रिभुज में दोनों छोटी भुजाएँ बराबर होती हैं।",
            "45° ਵਾਲੇ ਸਮਕੋਣ ਤਿਕੋਣ ਦੀਆਂ ਦੋਵੇਂ ਛੋਟੀਆਂ ਭੁਜਾਵਾਂ ਬਰਾਬਰ ਹੁੰਦੀਆਂ ਹਨ।",
          )
        : t(
            "In a 30°–60°–90° triangle, the sides opposite these angles are in the ratio 1 : √3 : 2.",
            "30°, 60° और 90° के सामने की भुजाओं का अनुपात क्रमशः 1 : √3 : 2 है।",
            "30°, 60° ਅਤੇ 90° ਦੇ ਸਾਹਮਣੇ ਵਾਲੀਆਂ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਕ੍ਰਮਵਾਰ 1 : √3 : 2 ਹੈ।",
          );
    const ratio =
      fn === "sin"
        ? t("opposite side / hypotenuse", "लंब / कर्ण", "ਲੰਬ / ਕਰਣ")
        : fn === "cos"
          ? t("adjacent side / hypotenuse", "आधार / कर्ण", "ਆਧਾਰ / ਕਰਣ")
          : t("opposite side / adjacent side", "लंब / आधार", "ਲੰਬ / ਆਧਾਰ");
    return { rule, lines: [`${value} = ${ratio} = ${answer}`] };
  }
  if (n >= 49 && n <= 52) {
    const value = source.match(/(?:\d+°|\d*π\/\d+)/)?.[0];
    if (!value) return;
    const deg = value.endsWith("°");
    return {
      rule: t(
        "A half turn measures 180° or π radians.",
        "आधा चक्कर 180° या π रेडियन का होता है।",
        "ਅੱਧਾ ਚੱਕਰ 180° ਜਾਂ π ਰੇਡੀਅਨ ਦਾ ਹੁੰਦਾ ਹੈ।",
      ),
      lines: [
        deg
          ? t(
              "To convert degrees to radians, multiply by π/180.",
              "डिग्री से रेडियन में बदलने के लिए π/180 से गुणा करें।",
              "ਡਿਗਰੀ ਤੋਂ ਰੇਡੀਅਨ ਵਿੱਚ ਬਦਲਣ ਲਈ π/180 ਨਾਲ ਗੁਣਾ ਕਰੋ।",
            )
          : t(
              "To convert radians to degrees, multiply by 180°/π.",
              "रेडियन से डिग्री में बदलने के लिए 180°/π से गुणा करें।",
              "ਰੇਡੀਅਨ ਤੋਂ ਡਿਗਰੀ ਵਿੱਚ ਬਦਲਣ ਲਈ 180°/π ਨਾਲ ਗੁਣਾ ਕਰੋ।",
            ),
        `${value.replace("°", "")} × ${deg ? "π/180" : "180°/π"} = ${answer}`,
      ],
    };
  }
  if (n === 95) {
    const m = source.match(/sin\s*θ\s*=\s*(\d+)\/(\d+)/);
    if (!m) return;
    const a = Number(m[1]),
      c = Number(m[2]),
      b = Math.sqrt(c * c - a * a);
    if (!Number.isInteger(b)) return;
    return {
      rule: t(
        `Take a right triangle with opposite side ${a} and hypotenuse ${c}. Find the third side first.`,
        `समकोण त्रिभुज में लंब ${a} और कर्ण ${c} मान लें। पहले आधार निकालें।`,
        `ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ ਲੰਬ ${a} ਅਤੇ ਕਰਣ ${c} ਮੰਨ ਲਓ। ਪਹਿਲਾਂ ਆਧਾਰ ਕੱਢੋ।`,
      ),
      lines: [
        `√(${c}² − ${a}²) = ${b}`,
        `tan θ = ${a}/${b}, cot θ = ${b}/${a}`,
        `tan θ + cot θ = ${a}/${b} + ${b}/${a} = ${answer}`,
      ],
    };
  }
  if (n === 109 || n === 111) {
    const given = source.match(/=\s*([+\-−√\d /]+?)(?=[,।.])/u)?.[1]?.trim();
    if (!given) return;
    const plus = n === 109;
    const pair = "sin θ cos θ";
    const square = `(${given})²`;
    const frac = given.match(/^(\d+)\/(\d+)$/);
    const squared = frac
      ? `${Number(frac[1]) ** 2}/${Number(frac[2]) ** 2}`
      : given === "√2"
        ? "2"
        : square;
    return {
      rule: t(
        "Square both sides. The two squared terms add up to 1.",
        "दोनों पक्षों का वर्ग करें। sin²θ और cos²θ का योग 1 है।",
        "ਦੋਵੇਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗ ਕਰੋ। sin²θ ਅਤੇ cos²θ ਦਾ ਜੋੜ 1 ਹੈ।",
      ),
      lines: [
        `1 ${plus ? "+" : "−"} 2 ${pair} = ${square}${squared === square ? "" : " = " + squared}`,
        `2 ${pair} = ${plus ? squared + " − 1" : "1 − " + squared}`,
        t("Divide by 2.", "अब 2 से भाग दें।", "ਹੁਣ 2 ਨਾਲ ਭਾਗ ਦਿਓ।"),
        `${pair} = ${answer}`,
      ],
    };
  }
  if (n >= 101 && n <= 108) {
    const [a, b] = n < 105 ? ["sec θ", "tan θ"] : ["cosec θ", "cot θ"];
    const sum = `(${a} + ${b})`,
      diff = `(${a} − ${b})`;
    const lines = [`${sum}${diff} = 1`];
    const rule = t(
      "Multiply the sum by the difference. The middle terms cancel, leaving a difference of squares equal to 1.",
      "जोड़ और अंतर को गुणा करें। बीच के पद कट जाते हैं और दोनों वर्गों का अंतर 1 होता है।",
      "ਜੋੜ ਨੂੰ ਫ਼ਰਕ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਵਿਚਕਾਰਲੇ ਪਦ ਕੱਟ ਜਾਂਦੇ ਹਨ ਅਤੇ ਦੋਵੇਂ ਵਰਗਾਂ ਦਾ ਫ਼ਰਕ 1 ਹੁੰਦਾ ਹੈ।",
    );
    const mode = (n - 101) % 4;
    const given = source.match(/=\s*([+\-−√\d /]+?)(?=[,।.])/u)?.[1]?.trim();
    if (!given) return;
    if (mode < 2) {
      lines.push(
        t(
          "So the missing value is the reciprocal of the given value.",
          "इसलिए दिए गए मान का उलटा लें।",
          "ਇਸ ਲਈ ਦਿੱਤੇ ਮੁੱਲ ਦਾ ਉਲਟਾ ਲਓ।",
        ),
        `${mode === 0 ? diff : sum} = 1/(${given}) = ${answer}`,
      );
    } else {
      if (!/^\d+$/.test(given)) return;
      lines.push(
        `${diff} = 1/${given}`,
        mode === 2
          ? t(
              `Add the two equations to cancel ${b}.`,
              `दोनों समीकरण जोड़ें, जिससे ${b} कट जाए।`,
              `ਦੋਵੇਂ ਸਮੀਕਰਨ ਜੋੜੋ ਤਾਂ ਜੋ ${b} ਕੱਟ ਜਾਵੇ।`,
            )
          : t(
              `Subtract the second equation from the first to cancel ${a}.`,
              `पहले समीकरण में से दूसरा घटाएँ। इससे ${a} कट जाता है।`,
              `ਪਹਿਲੇ ਸਮੀਕਰਨ ਵਿੱਚੋਂ ਦੂਜਾ ਘਟਾਓ। ਇਸ ਨਾਲ ${a} ਕੱਟ ਜਾਂਦਾ ਹੈ।`,
            ),
        `2 ${mode === 2 ? a : b} = ${given} ${mode === 2 ? "+" : "−"} 1/${given}`,
        `${mode === 2 ? a : b} = ${answer}`,
      );
    }
    return { rule, lines };
  }
  if (n === 138 || n === 139) {
    const m = source.match(/(\d+)\s*sin\s*θ\s*\+\s*(\d+)\s*cos\s*θ/);
    if (!m) return;
    const [, a, b] = m,
      limit = Math.hypot(Number(a), Number(b));
    if (!Number.isInteger(limit)) return;
    return {
      rule: t(
        "For a sin θ + b cos θ, square the two coefficients, add them and take the square root. This gives the largest value.",
        "sin θ और cos θ के आगे की दोनों संख्याओं के वर्ग जोड़ें। योग का वर्गमूल सबसे बड़ा मान देता है।",
        "sin θ ਅਤੇ cos θ ਦੇ ਅੱਗੇ ਲਿਖੀਆਂ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਦੇ ਵਰਗ ਜੋੜੋ। ਜੋੜ ਦਾ ਵਰਗਮੂਲ ਸਭ ਤੋਂ ਵੱਡਾ ਮੁੱਲ ਦਿੰਦਾ ਹੈ।",
      ),
      lines: [
        `√(${a}² + ${b}²) = √${limit * limit} = ${limit}`,
        n === 138
          ? t(
              `The maximum is ${limit}.`,
              `अधिकतम मान ${limit} है।`,
              `ਵੱਧ ਤੋਂ ਵੱਧ ਮੁੱਲ ${limit} ਹੈ।`,
            )
          : t(
              `Adding 180° to θ reverses both signs, so the minimum is −${limit}.`,
              `θ में 180° जोड़ने पर दोनों चिह्न बदल जाते हैं। इसलिए न्यूनतम मान −${limit} है।`,
              `θ ਵਿੱਚ 180° ਜੋੜਨ ’ਤੇ ਦੋਵੇਂ ਚਿੰਨ੍ਹ ਬਦਲ ਜਾਂਦੇ ਹਨ। ਇਸ ਲਈ ਘੱਟੋ-ਘੱਟ ਮੁੱਲ −${limit} ਹੈ।`,
            ),
      ],
    };
  }
}

function paperStem(id: string, text: string, lang: Language) {
  if (lang !== "en") return text;
  const t = text
    .replace(/^Evaluate exactly: /, "Evaluate ")
    .replace(/^Simplify exactly: /, "Simplify ")
    .replace(/^Evaluate: /, "Evaluate ")
    .replace(/^Simplify: /, "Simplify ")
    .replace(/^For acute θ, /, "For an acute angle θ, ")
    .replace(
      /^Among the following standard-angle expressions, identify the one having a real finite value\.$/,
      "Which of the following is defined?",
    )
    .replace(/(?: in exact form| exactly)\.$/, ".")
    .replace(/the exact (height|distance|length|width)/g, "the $1")
    .replace("a 11.5 m", "an 11.5 m");
  if (id.startsWith("TRG-002")) return t;
  return t
    .replace(
      /^In right triangle (\w+), ∠(\w) = 90°. Relative to angle (\w), which side is opposite\?$/,
      "In triangle $1, ∠$2 = 90°. Which side is opposite ∠$3?",
    )
    .replace(
      /^(?:For an acute angle θ, )?(opposite|adjacent):(opposite|adjacent|hypotenuse)\s*=\s*(\d+:\d+)\. (?:Evaluate |What is )(\w+\s*θ)[.?]$/,
      (_, a, b, ratio, fn) =>
        `In a right triangle, the ratio of the side ${a} to θ to the ${b === "hypotenuse" ? b : "side " + b + " to θ"} is ${ratio}. Find ${fn}.`,
    )
    .replace(
      /A similar right triangle has hypotenuse (\d+) units; find its adjacent leg\./,
      "In a right triangle with hypotenuse $1 units, find the length of the side adjacent to θ.",
    );
}

function tidy(line: string) {
  return line
    .trim()
    .replace(/ratio-parts/g, "parts")
    .replace(
      "By the cofunction relation, the value is",
      "Using complementary angles, we get",
    )
    .replace(
      "Reconstruct sine and cosine from tangent before subtracting their squares.",
      "Use the given ratio to draw a right triangle. Find its hypotenuse, then work out sin θ and cos θ.",
    )
    .replace(
      "Use the conjugate product to recover the second equation.",
      "Multiply the sum by the difference to get 1.",
    )
    .replace("The target angle lies in quadrant", "The angle is in quadrant")
    .replace("The target angle is in quadrant", "The angle is in quadrant");
}

export function editTrig(
  id: string,
  q: Record<string, any>,
  language: Language,
  answer: string,
) {
  const custom = lesson(id, q.stem, answer, language);
  const original = q.explanation;
  const rule = tidy(custom?.rule ?? original.keyRule ?? "");
  const raw: string[] =
    custom?.lines ??
    original.steps.map((step: { body: string }) => tidy(step.body));
  const seen = new Set([rule]);
  const bodies = raw.filter((line) => {
    if (!line || seen.has(line)) return false;
    seen.add(line);
    return true;
  });
  const tip = tidy(original.shortcut ?? "");
  const t = translator(language);
  const keyRule = trigMath(rule);
  const steps = (bodies.length ? bodies : [answer]).map((line, i) => ({
    title: t(`Step ${i + 1}`, `चरण ${i + 1}`, `ਕਦਮ ${i + 1}`),
    body: trigMath(line),
  }));
  const explanation = {
    ...original,
    keyRule,
    steps,
    shortcut: custom || seen.has(tip) ? "" : trigMath(tip),
    traps: custom
      ? []
      : (original.traps ?? []).map((x: string) => trigMath(tidy(x))),
  };
  return {
    stem: trigMath(custom?.stem ?? paperStem(id, q.stem, language)),
    explanation,
    worked: [keyRule, ...steps.map((x) => x.body)].filter(Boolean).join("\n\n"),
    // SVG labels use plain text, not KaTeX.
    cueRule: rule,
    cueStep: bodies.find((line) => line.includes("=")) ?? bodies[0] ?? answer,
  };
}

export function diagramHint(id: string, language: Language, stem: string) {
  const t = translator(language);
  const n = Number(id.slice(-3));
  if (n >= 25 && n <= 35)
    return t(
      "Draw the shadow along the ground. The object stands at right angles to it.",
      "छाया जमीन पर है और वस्तु उसके लंबवत है।",
      "ਪਰਛਾਵਾਂ ਜ਼ਮੀਨ ਉੱਤੇ ਹੈ ਅਤੇ ਵਸਤੂ ਉਸ ਦੇ ਲੰਬ ਹੈ।",
    );
  if (n >= 36 && n <= 48)
    return t(
      "The sloping side is the hypotenuse. Check where the angle is marked.",
      "तिरछी भुजा कर्ण है। देखें कि कोण कहाँ बना है।",
      "ਤਿਰਛੀ ਭੁਜਾ ਕਰਣ ਹੈ। ਵੇਖੋ ਕੋਣ ਕਿੱਥੇ ਬਣਦਾ ਹੈ।",
    );
  if (n >= 73 && n <= 77)
    return t(
      "Measure the rise from eye level.",
      "ऊँचाई आँख के स्तर से गिनें।",
      "ਉਚਾਈ ਅੱਖ ਦੇ ਪੱਧਰ ਤੋਂ ਮਾਪੋ।",
    );
  if (/opposite sides/i.test(stem))
    return t(
      "Add the two ground distances.",
      "जमीन पर दोनों दूरियाँ जोड़ें।",
      "ਜ਼ਮੀਨ ਉੱਤੇ ਦੋਵੇਂ ਦੂਰੀਆਂ ਜੋੜੋ।",
    );
  if (/same side/i.test(stem))
    return t(
      "Subtract the shorter ground distance from the longer one.",
      "बड़ी दूरी में से छोटी दूरी घटाएँ।",
      "ਵੱਡੀ ਦੂਰੀ ਵਿੱਚੋਂ ਛੋਟੀ ਦੂਰੀ ਘਟਾਓ।",
    );
  if (/depression/i.test(stem))
    return t(
      "Measure the angle down from the horizontal.",
      "अवनमन कोण क्षैतिज रेखा से नीचे की ओर मापें।",
      "ਨਿਵਾਣ ਕੋਣ ਲੇਟਵੀਂ ਰੇਖਾ ਤੋਂ ਹੇਠਾਂ ਵੱਲ ਮਾਪੋ।",
    );
  return t(
    "Mark the vertical height and the horizontal distance.",
    "ऊँचाई और क्षैतिज दूरी पहचानें।",
    "ਉਚਾਈ ਅਤੇ ਲੇਟਵੀਂ ਦੂਰੀ ਪਛਾਣੋ।",
  );
}
