export type Say = (en: string, hi: string, pa: string) => string;
export type Worked = { stem: string; rule: string; lines: string[] };
export function triangles(
  n: number,
  source: string,
  answer: string,
  t: Say,
): Worked {
  const [a = 0, b = 0, c = 0] = (source.match(/\d+/g) ?? []).map(Number);
  const result = (stem: string, rule: string, ...lines: string[]) => ({
    stem,
    rule,
    lines,
  });
  const intro = t(
    "In triangle ABC, ∠C = 90°.",
    "त्रिभुज ABC में ∠C = 90° है।",
    "ਤਿਕੋਣ ABC ਵਿੱਚ ∠C = 90° ਹੈ।",
  );
  if (n === 1)
    return result(
      intro +
        " " +
        t(
          "Which side is opposite ∠A?",
          "∠A के सामने कौन-सी भुजा है?",
          "∠A ਦੇ ਸਾਹਮਣੇ ਕਿਹੜੀ ਭੁਜਾ ਹੈ?",
        ),
      t(
        "Look for the side that does not meet A.",
        "वह भुजा देखें जो A से नहीं गुजरती।",
        "ਉਹ ਭੁਜਾ ਵੇਖੋ ਜੋ A ਤੋਂ ਨਹੀਂ ਲੰਘਦੀ।",
      ),
      t(
        "AB and AC meet at A. The opposite side is BC.",
        "AB और AC बिंदु A पर मिलती हैं। इसलिए सामने की भुजा BC है।",
        "AB ਅਤੇ AC ਬਿੰਦੂ A ’ਤੇ ਮਿਲਦੀਆਂ ਹਨ। ਇਸ ਲਈ ਸਾਹਮਣੇ ਵਾਲੀ ਭੁਜਾ BC ਹੈ।",
      ),
    );
  if (n === 2)
    return result(
      intro +
        " " +
        t(
          "Which side other than the hypotenuse is adjacent to ∠A?",
          "कर्ण के अलावा ∠A से सटी भुजा कौन-सी है?",
          "ਕਰਣ ਤੋਂ ਇਲਾਵਾ ∠A ਨਾਲ ਲੱਗਦੀ ਭੁਜਾ ਕਿਹੜੀ ਹੈ?",
        ),
      t(
        "AB and AC form ∠A.",
        "AB और AC मिलकर ∠A बनाती हैं।",
        "AB ਅਤੇ AC ਮਿਲ ਕੇ ∠A ਬਣਾਉਂਦੀਆਂ ਹਨ।",
      ),
      t(
        "AB is opposite the right angle, so it is the hypotenuse. That leaves AC.",
        "AB समकोण के सामने है, इसलिए यह कर्ण है। दूसरी भुजा AC है।",
        "AB ਸਮਕੋਣ ਦੇ ਸਾਹਮਣੇ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਰਣ ਹੈ। ਦੂਜੀ ਭੁਜਾ AC ਹੈ।",
      ),
    );
  if (n === 3)
    return result(
      t(
        "In triangle PQR, ∠PQR = 90°. Which side is the hypotenuse?",
        "त्रिभुज PQR में ∠PQR = 90° है। कर्ण कौन-सा है?",
        "ਤਿਕੋਣ PQR ਵਿੱਚ ∠PQR = 90° ਹੈ। ਕਰਣ ਕਿਹੜਾ ਹੈ?",
      ),
      t(
        "The hypotenuse lies opposite the right angle.",
        "कर्ण समकोण के सामने होता है।",
        "ਕਰਣ ਸਮਕੋਣ ਦੇ ਸਾਹਮਣੇ ਹੁੰਦਾ ਹੈ।",
      ),
      t(
        "The right angle is at Q. The side opposite Q is PR.",
        "समकोण Q पर है। इसके सामने PR है।",
        "ਸਮਕੋਣ Q ’ਤੇ ਹੈ। ਇਸ ਦੇ ਸਾਹਮਣੇ PR ਹੈ।",
      ),
    );
  if (n === 4)
    return result(
      intro +
        " " +
        t(
          "Which ratio equals sin A?",
          "कौन-सा अनुपात sin A के बराबर है?",
          "ਕਿਹੜਾ ਅਨੁਪਾਤ sin A ਦੇ ਬਰਾਬਰ ਹੈ?",
        ),
      t(
        "Divide the side opposite A by the hypotenuse.",
        "A के सामने की भुजा को कर्ण से भाग दें।",
        "A ਦੇ ਸਾਹਮਣੇ ਵਾਲੀ ਭੁਜਾ ਨੂੰ ਕਰਣ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      t(
        "BC is opposite A and AB is the hypotenuse.",
        "A के सामने BC है और कर्ण AB है।",
        "A ਦੇ ਸਾਹਮਣੇ BC ਹੈ ਅਤੇ ਕਰਣ AB ਹੈ।",
      ),
      "sin A = BC/AB",
    );
  const side = [
    t("opposite side", "लंब", "ਲੰਬ"),
    t("adjacent side", "आधार", "ਆਧਾਰ"),
    t("hypotenuse", "कर्ण", "ਕਰਣ"),
  ];

  const acute = (x: string) =>
    t(
      `If θ is acute and ${x},`,
      `यदि θ न्यून कोण है और ${x} है, तो`,
      `ਜੇ θ ਨਿਊਨ ਕੋਣ ਹੈ ਅਤੇ ${x} ਹੈ ਤਾਂ`,
    );
  const rhs = (x: string, y: string) =>
    t(
      `If θ is acute and ${x}, find ${y}.`,
      `यदि θ न्यून कोण है और ${x} है, तो ${y} ज्ञात कीजिए।`,
      `ਜੇ θ ਨਿਊਨ ਕੋਣ ਹੈ ਅਤੇ ${x} ਹੈ ਤਾਂ ${y} ਪਤਾ ਕਰੋ।`,
    );
  if (n <= 12) {
    const [p, q, fn, u, v] = (
      [
        [0, 2, "sin", 0, 2],
        [1, 2, "cos", 1, 2],
        [0, 1, "tan", 0, 1],
        [1, 0, "cot", 1, 0],
        [0, 1, "sin", 0, 2],
        [0, 1, "sec", 2, 1],
        [2, 0, "cos", 1, 2],
        [2, 1, "tan", 0, 1],
      ] as const
    )[n - 5]!;
    const len = [0, 0, 0];
    len[p] = a;
    len[q] = b;
    const label = ["BC", "AC", "AB"];
    const stem =
      intro +
      " " +
      t(
        `If ${label[p]} = ${a} cm and ${label[q]} = ${b} cm, find ${fn} A.`,
        `यदि ${label[p]} = ${a} cm और ${label[q]} = ${b} cm हैं, तो ${fn} A ज्ञात कीजिए।`,
        `ਜੇ ${label[p]} = ${a} cm ਅਤੇ ${label[q]} = ${b} cm ਹਨ ਤਾਂ ${fn} A ਪਤਾ ਕਰੋ।`,
      );
    const lines: string[] = [];
    if (n >= 9) {
      const missing = 3 - p - q;
      len[missing] = Math.round(Math.sqrt(a * a + (p === 2 ? -1 : 1) * b * b));
      lines.push(
        `${label[missing]} = √(${a}² ${p === 2 ? "−" : "+"} ${b}²) = ${len[missing]} cm`,
      );
    }
    lines.push(`${fn} A = ${label[u]}/${label[v]} = ${len[u]}/${len[v]}`);
    return result(stem, `${fn} A = ${side[u]} / ${side[v]}`, ...lines);
  }
  if (n <= 16) {
    const fn = ["sin", "cos", "tan", "cot"][n - 13],
      given = n <= 14 ? "AB" : "AC",
      target = ["BC", "AC", "AB", "BC"][n - 13];
    const stem =
      intro +
      " " +
      t(
        `If ${fn} A = ${a}/${b} and ${given} = ${c} cm, find ${target}.`,
        `यदि ${fn} A = ${a}/${b} और ${given} = ${c} cm है, तो ${target} ज्ञात कीजिए।`,
        `ਜੇ ${fn} A = ${a}/${b} ਅਤੇ ${given} = ${c} cm ਹੈ ਤਾਂ ${target} ਪਤਾ ਕਰੋ।`,
      );
    const parts = n === 16 ? a : b,
      scale = c / parts;
    const lines = [`${c}/${parts} = ${scale}`];
    if (n === 15)
      lines.push(
        `AB = √(${a}² + ${b}²) = ${Math.round(Math.hypot(a, b))}` +
          " " +
          t("parts", "भाग", "ਹਿੱਸੇ"),
      );
    const count = n === 15 ? Math.round(Math.hypot(a, b)) : n === 16 ? b : a;
    lines.push(`${target} = ${count} × ${scale} = ${count * scale}`);
    return result(
      stem.replaceAll(" cm", " " + t("units", "इकाई", "ਇਕਾਈ")),
      t(
        `${parts} equal parts measure ${c} units. Find the length of one part first.`,
        `${parts} बराबर भागों की लंबाई ${c} इकाई है। पहले एक भाग की लंबाई निकालें।`,
        `${parts} ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਦੀ ਲੰਬਾਈ ${c} ਇਕਾਈ ਹੈ। ਪਹਿਲਾਂ ਇੱਕ ਹਿੱਸੇ ਦੀ ਲੰਬਾਈ ਕੱਢੋ।`,
      ),
      ...lines,
    );
  }
  const given = ["sin", "cos", "sec", "cot", "tan", "cos", "tan", "sin"][
    n - 17
  ];
  const target = ["cos", "tan", "tan", "sin", "cos", "cosec", "", "cosec"][
    n - 17
  ];
  const eq = `${given} θ = ${a}/${b}`;
  if (n === 23)
    return result(
      t(
        `If θ is acute and ${eq}, which statement is true?`,
        `यदि θ न्यून कोण है और ${eq} है, तो कौन-सा कथन सही है?`,
        `ਜੇ θ ਨਿਊਨ ਕੋਣ ਹੈ ਅਤੇ ${eq} ਹੈ ਤਾਂ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
      ),
      t(
        "Compare tan θ with 1. Both sine and cosine are positive.",
        "tan θ की तुलना 1 से करें। sin θ और cos θ दोनों धनात्मक हैं।",
        "tan θ ਦੀ ਤੁਲਨਾ 1 ਨਾਲ ਕਰੋ। sin θ ਅਤੇ cos θ ਦੋਵੇਂ ਧਨਾਤਮਕ ਹਨ।",
      ),
      `sin θ / cos θ = ${a}/${b} ${a > b ? ">" : "<"} 1`,
      answer,
    );
  const stem = rhs(eq, `${target} θ`);
  if (n === 24)
    return result(
      stem,
      t(
        "Interchange the numerator and denominator.",
        "अंश और हर को आपस में बदलें।",
        "ਅੰਸ਼ ਅਤੇ ਹਰ ਦੀ ਥਾਂ ਆਪਸ ਵਿੱਚ ਬਦਲੋ।",
      ),
      `cosec θ = 1/(sin θ) = ${b}/${a}`,
    );
  const add = n === 20 || n === 21;
  const x = add || n === 19 ? a : b,
    y = add || n === 19 ? b : a;
  const third = Math.round(Math.sqrt(x * x + (add ? 1 : -1) * y * y));
  const [u, v] = [
    [third, b],
    [third, a],
    [third, b],
    [b, third],
    [b, third],
    [b, third],
  ][n - 17]!;
  const pair = (
    {
      sin: [0, 2],
      cos: [1, 2],
      sec: [2, 1],
      cot: [1, 0],
      tan: [0, 1],
    } as Record<string, number[]>
  )[given!]!;
  return result(
    stem,
    t(
      `Take the ${side[pair[0]!]} as ${a} and the ${side[pair[1]!]} as ${b}.`,
      `${side[pair[0]!]} ${a} और ${side[pair[1]!]} ${b} मान लें।`,
      `${side[pair[0]!]} ${a} ਅਤੇ ${side[pair[1]!]} ${b} ਮੰਨ ਲਓ।`,
    ),
    `${side[3 - pair[0]! - pair[1]!]} = √(${x}² ${add ? "+" : "−"} ${y}²) = ${third}`,
    `${target} θ = ${u}/${v}`,
  );
}

const standard: Record<string, Record<number, string>> = {
  sin: { 0: "0", 30: "1/2", 45: "√2/2", 60: "√3/2", 90: "1" },
  cos: { 0: "1", 30: "√3/2", 45: "√2/2", 60: "1/2", 90: "0" },
  tan: { 0: "0", 30: "√3/3", 45: "1", 60: "√3" },
  cot: { 30: "√3", 45: "1", 60: "√3/3", 90: "0" },
  sec: { 0: "1", 30: "2√3/3", 45: "√2", 60: "2" },
  cosec: { 30: "2", 45: "√2", 60: "2√3/3", 90: "1" },
};
export function ratios(
  n: number,
  source: string,
  answer: string,
  t: Say,
): Worked | undefined {
  if (n <= 24) return triangles(n, source, answer, t);
  const nums = (source.match(/\d+/g) ?? []).map(Number);
  const [a = 0, b = 0, c = 0, d = 0] = nums;
  const value = (x: string) =>
    t(`What is the value of ${x}?`, `${x} का मान क्या है?`, `${x} ਦਾ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?`);
  const given = (x: string, y: string) =>
    t(
      `If ${x}, find ${y}.`,
      `यदि ${x} है, तो ${y} ज्ञात कीजिए।`,
      `ਜੇ ${x} ਹੈ ਤਾਂ ${y} ਪਤਾ ਕਰੋ।`,
    );
  const acute = (x: string, y: string) =>
    t(
      `For an acute angle θ, ${x}. Find ${y}.`,
      `न्यून कोण θ के लिए ${x} है। ${y} ज्ञात कीजिए।`,
      `ਨਿਊਨ ਕੋਣ θ ਲਈ ${x} ਹੈ। ${y} ਪਤਾ ਕਰੋ।`,
    );
  const reduce = (x: string) =>
    t(
      `Simplify ${x}, assuming all terms are defined.`,
      `जहाँ सभी पद परिभाषित हैं, वहाँ ${x} को सरल कीजिए।`,
      `ਜਿੱਥੇ ਸਾਰੇ ਪਦ ਪਰਿਭਾਸ਼ਿਤ ਹਨ, ਉੱਥੇ ${x} ਨੂੰ ਸਰਲ ਕਰੋ।`,
    );
  const work = (stem: string, rule: string, ...lines: string[]) => ({
    stem,
    rule,
    lines,
  });
  const expression = source
    .replace(
      /^(?:Evaluate(?: exactly)?|Simplify(?: exactly)?|Find(?: the (?:exact )?(?:value of|product))?)[: ]+/i,
      "",
    )
    .replace(/(?: by reduction| exactly| in exact form)?[.?]$/, "")
    .trim();
  const fn = source.match(/cosec|sin|cos|tan|cot|sec/)?.[0] ?? "";
  const fraction = `${a}/${b}`;
  if (n === 28) {
    const deg = 180 / a;
    return work(
      value(`sin(π/${a})`),
      t(
        "Use π radians = 180°.",
        "π रेडियन का मान 180° है।",
        "π ਰੇਡੀਅਨ ਦਾ ਮੁੱਲ 180° ਹੈ।",
      ),
      `π/${a} = 180°/${a} = ${deg}°`,
      `sin ${deg}° = ${answer}`,
    );
  }
  if (
    (n >= 33 && n <= 46) ||
    n === 121 ||
    n === 124 ||
    (n >= 134 && n <= 137)
  ) {
    const facts: string[] = [];
    const substituted = expression.replace(
      /(cosec|sin|cos|tan|cot|sec)(²?)\s*(\d+)°/g,
      (_, f: string, sq: string, z: string) => {
        const v = standard[f]?.[Number(z)];
        if (!v) throw Error(`Unexpected standard angle in ${source}`);
        facts.push(`${f} ${z}° = ${v}`);
        return (v.includes("/") ? `(${v})` : v) + sq;
      },
    );
    const rule =
      n === 35
        ? t(
            "The quotient of sine and cosine at the same angle is tangent.",
            "एक ही कोण के sin को cos से भाग देने पर tan मिलता है।",
            "ਇੱਕੋ ਕੋਣ ਦੇ sin ਨੂੰ cos ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ tan ਮਿਲਦਾ ਹੈ।",
          )
        : n === 36 || n === 135
          ? t(
              "A ratio multiplied by its reciprocal gives 1.",
              "किसी अनुपात और उसके उलटे का गुणनफल 1 है।",
              "ਕਿਸੇ ਅਨੁਪਾਤ ਅਤੇ ਉਸ ਦੇ ਉਲਟੇ ਦਾ ਗੁਣਨਫਲ 1 ਹੈ।",
            )
          : n === 124
            ? t(
                "Add the two values before squaring.",
                "पहले दोनों मान जोड़ें, फिर योग का वर्ग करें।",
                "ਪਹਿਲਾਂ ਦੋਵੇਂ ਮੁੱਲ ਜੋੜੋ, ਫਿਰ ਜੋੜ ਦਾ ਵਰਗ ਕਰੋ।",
              )
            : t(
                "Substitute the standard values before doing the arithmetic.",
                "पहले कोणों के मान रखें, फिर गणना करें।",
                "ਪਹਿਲਾਂ ਕੋਣਾਂ ਦੇ ਮੁੱਲ ਰੱਖੋ, ਫਿਰ ਹਿਸਾਬ ਕਰੋ।",
              );
    return work(
      value(expression),
      rule,
      [...new Set(facts)].join(", "),
      `${substituted} = ${answer}`,
    );
  }
  if (n === 47)
    return work(
      value("tan 90°"),
      "tan θ = sin θ / cos θ",
      "sin 90° = 1, cos 90° = 0",
      t(
        "Division by zero is undefined, so tan 90° is undefined.",
        "शून्य से भाग नहीं दे सकते। इसलिए tan 90° परिभाषित नहीं है।",
        "ਸਿਫ਼ਰ ਨਾਲ ਭਾਗ ਨਹੀਂ ਦੇ ਸਕਦੇ। ਇਸ ਲਈ tan 90° ਪਰਿਭਾਸ਼ਿਤ ਨਹੀਂ ਹੈ।",
      ),
    );
  if (n === 48)
    return work(
      t(
        "Which of the following has a finite value?",
        "निम्नलिखित में से किसका मान परिमित है?",
        "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਦਾ ਮੁੱਲ ਸੀਮਤ ਹੈ?",
      ),
      t(
        "Check which denominator is non-zero.",
        "देखें किसका हर शून्य नहीं है।",
        "ਵੇਖੋ ਕਿਸ ਦਾ ਹਰ ਸਿਫ਼ਰ ਨਹੀਂ ਹੈ।",
      ),
      "cos 90° = 0, sin 0° = 0",
      "cosec 90° = 1 / sin 90° = 1",
    );
  if (n >= 53 && n <= 64) {
    const minus = n !== 60 && n !== 62 && n !== 63;
    const x = n === 53 ? a : b;
    const base = n === 53 ? 90 : a;
    const f = [
      "sin",
      "tan",
      "cosec",
      "sec",
      "cos",
      "cot",
      "cos",
      "sin",
      "tan",
      "sin",
      "cos",
      "cos",
    ][n - 53]!;
    const other = [
      "cos",
      "cot",
      "sec",
      "cosec",
      "sin",
      "tan",
      "−cos",
      "−sin",
      "−tan",
      "cos",
      "−sin",
      "cos",
    ][n - 53]!;
    const op = minus ? "−" : "+";
    const problem = `${f}(${base}° ${op} ${x}°)`;
    return work(
      n === 53 ? given(`θ = ${a}°`, "sin(90° − θ)") : value(problem),
      `${f}(${base}° ${op} θ) = ${other} θ`,
      `${problem} = ${other} ${x}° = ${answer}`,
    );
  }
  if (n >= 65 && n <= 72) {
    const angle = n === 71 ? (a * 180) / b : a + b;
    const turn = angle % 360;
    const ref =
      turn <= 90
        ? turn
        : turn <= 180
          ? 180 - turn
          : turn <= 270
            ? turn - 180
            : 360 - turn;
    const negative =
      fn === "cos" || fn === "sec"
        ? turn > 90 && turn < 270
        : fn === "sin"
          ? turn > 180
          : (turn > 90 && turn < 180) || turn > 270;
    const arg = n === 71 ? `(${a}π/${b})` : `${angle}°`;
    const rule =
      angle >= 360
        ? t(
            "Subtract a full turn. The value stays the same.",
            "360° घटाने पर मान नहीं बदलता।",
            "360° ਘਟਾਉਣ ਨਾਲ ਮੁੱਲ ਨਹੀਂ ਬਦਲਦਾ।",
          )
        : n === 71
          ? t(
              "Convert radians to degrees first.",
              "पहले रेडियन को डिग्री में बदलें।",
              "ਪਹਿਲਾਂ ਰੇਡੀਅਨ ਨੂੰ ਡਿਗਰੀ ਵਿੱਚ ਬਦਲੋ।",
            )
          : t(
              "Find the acute reference angle and check the sign in this quadrant.",
              "पहले संदर्भ कोण निकालें। फिर चतुर्थांश के अनुसार चिह्न लगाएँ।",
              "ਪਹਿਲਾਂ ਹਵਾਲਾ ਕੋਣ ਕੱਢੋ। ਫਿਰ ਚੌਥਾਈ ਅਨੁਸਾਰ ਚਿੰਨ੍ਹ ਲਾਓ।",
            );
    return work(
      value(`${fn} ${arg}`),
      rule,
      ...(n === 71 ? [`${arg} × 180°/π = ${angle}°`] : []),
      ...(angle >= 360 ? [`${angle}° − 360° = ${turn}°`] : []),
      `${fn} ${turn}° = ${negative ? "−" : ""}${fn} ${ref}° = ${answer}`,
    );
  }
  const squares: Record<number, [string, string, string]> = {
    73: ["sin", "cos", "1 −"],
    77: ["tan", "sec", "1 +"],
    79: ["sec", "tan", ""],
    80: ["cosec", "cot", ""],
    81: ["cot", "cosec", "1 +"],
    82: ["cosec", "cot", ""],
    92: ["cos", "sin", "1 −"],
  };
  if (squares[n]) {
    const [from, to, sign] = squares[n]!;
    const target = `${to}² θ`;
    const op = (x: string) => (sign ? `${sign} ${x}` : `${x} − 1`);
    return work(
      n === 80
        ? acute(`${from} θ = ${fraction}`, "cot θ")
        : given(`${from} θ = ${fraction}`, target),
      `${target} = ${op(from + "² θ")}`,
      `${target} = ${op("(" + fraction + ")²")}${n === 80 ? "" : " = " + answer}`,
      ...(n === 80
        ? [
            t(
              "Take the positive square root because θ is acute.",
              "θ न्यून कोण है, इसलिए धनात्मक वर्गमूल लें।",
              "θ ਨਿਊਨ ਕੋਣ ਹੈ, ਇਸ ਲਈ ਧਨਾਤਮਕ ਵਰਗਮੂਲ ਲਓ।",
            ),
            `cot θ = ${answer}`,
          ]
        : []),
    );
  }
  const x =
    source.match(/[θα]|\bx\b|(?:sin|cos|cot|tan|sec)²?x/)?.[0]?.slice(-1) ??
    "θ";
  const identities: Record<number, [string, string, string]> = {
    74: ["(1 − cos²@)/sin²@", "1 − cos²@ = sin²@", "sin²@/sin²@"],
    75: ["(1 − sin²@)/cos²@", "1 − sin²@ = cos²@", "cos²@/cos²@"],
    76: ["sin²@ + cos²@", "sin²θ + cos²θ = 1", "sin²@ + cos²@"],
    78: ["sec²@ − tan²@", "sec²@ = 1 + tan²@", "1 + tan²@ − tan²@"],
    83: ["sin @ × cosec @", "cosec @ = 1/sin @", "sin @ × (1/sin @)"],
    84: [
      "tan @ × cos @ / sin @",
      "tan @ = sin @ / cos @",
      "(sin @ / cos @) × (cos @ / sin @)",
    ],
    85: ["1/(1 + tan²@)", "1 + tan²@ = sec²@", "1/sec²@ = cos²@"],
    86: ["tan²@/sec²@", "tan @ / sec @ = sin @", "sin²@"],
    87: ["(1 − cos²@)/sin²@", "1 − cos²@ = sin²@", "sin²@/sin²@"],
    88: ["(sec²@ − 1)/tan²@", "sec²@ − 1 = tan²@", "tan²@/tan²@"],
    89: ["sec²@/(1 + tan²@)", "1 + tan²@ = sec²@", "sec²@/sec²@"],
    90: ["cosec²@/(1 + cot²@)", "1 + cot²@ = cosec²@", "cosec²@/cosec²@"],
    91: [
      "(sec @ − cos @)/tan @",
      "sec @ − cos @ = (1 − cos²@)/cos @",
      "(sin²@/cos @)/(sin @/cos @) = sin @",
    ],
    96: ["1/(1 + tan²@)", "1 + tan²@ = sec²@", "1/sec²@"],
    142: source.includes("cosec")
      ? [
          "[(cosec @ + cot @)(1 − cos @)]/sin @",
          "cosec @ + cot @ = (1 + cos @)/sin @",
          "(1 − cos²@)/sin²@",
        ]
      : [
          "[(sec @ + tan @)(1 − sin @)]/cos @",
          "sec @ + tan @ = (1 + sin @)/cos @",
          "(1 − sin²@)/cos²@",
        ],
    143: [
      "(tan @ + cot @)² − sec²@ − cosec²@",
      "tan @ × cot @ = 1",
      "tan²@ + 2 + cot²@ − (1 + tan²@) − (1 + cot²@)",
    ],
    144: [
      "(1 − cos 2@)/sin 2@",
      "1 − cos 2@ = 2sin²@, sin 2@ = 2sin @ cos @",
      "2sin²@/(2sin @ cos @)",
    ],
  };
  if (identities[n]) {
    const arg = source.match(/\d+°/)?.[0] ?? x;
    const [problem, rule, step] = identities[n]!.map((s) =>
      s.replaceAll("@", arg),
    ) as [string, string, string];
    const tip =
      n === 142
        ? t(
            "Write both ratios using sine and cosine. The two factors then give a difference of squares.",
            "दोनों अनुपात sin और cos में लिखें। फिर दोनों कोष्ठकों का गुणनफल वर्गों का अंतर होगा।",
            "ਦੋਵੇਂ ਅਨੁਪਾਤ sin ਤੇ cos ਵਿੱਚ ਲਿਖੋ। ਫਿਰ ਦੋਹਾਂ ਬਰੈਕਟਾਂ ਦਾ ਗੁਣਨਫਲ ਵਰਗਾਂ ਦਾ ਫ਼ਰਕ ਹੋਵੇਗਾ।",
          )
        : n === 143
          ? t(
              "Expand the square first. The middle term is 2.",
              "पहले वर्ग खोलें। बीच का पद 2 है।",
              "ਪਹਿਲਾਂ ਵਰਗ ਖੋਲ੍ਹੋ। ਵਿਚਕਾਰਲਾ ਪਦ 2 ਹੈ।",
            )
          : n === 144
            ? t(
                "Use the double-angle formulas, then cancel the common factor.",
                "दुगुने कोण के सूत्र लगाकर समान गुणनखंड काटें।",
                "ਦੁੱਗਣੇ ਕੋਣ ਦੇ ਫ਼ਾਰਮੂਲੇ ਲਗਾ ਕੇ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਕੱਟੋ।",
              )
            : [74, 75, 87, 88, 89, 90].includes(n)
              ? t(
                  "Make the numerator and denominator the same using the identity below.",
                  "नीचे दिए सूत्र से अंश और हर को एक जैसा लिखें।",
                  "ਹੇਠਲੇ ਫ਼ਾਰਮੂਲੇ ਨਾਲ ਅੰਸ਼ ਤੇ ਹਰ ਨੂੰ ਇੱਕੋ ਜਿਹਾ ਲਿਖੋ।",
                )
              : rule;
    return work(
      arg.includes("°") ? value(problem) : reduce(problem),
      tip,
      rule,
      `${step} = ${answer}`,
    );
  }
  if ([93, 94, 97, 98, 99, 100].includes(n)) {
    const f = n === 93 ? "sin" : "tan";
    const hyp = n === 93 ? b : Math.round(Math.hypot(a, b)),
      adj = n === 93 ? Math.round(Math.sqrt(b * b - a * a)) : b;
    const [target, sub] = (
      {
        93: ["(1 − cos θ)/(1 + cos θ)", `(${hyp} − ${adj})/(${hyp} + ${adj})`],
        94: ["sin θ cos θ", `${a}/${hyp} × ${b}/${hyp}`],
        97: ["(sin θ + cos θ)/(sin θ − cos θ)", `(${a} + ${b})/(${a} − ${b})`],
        98: ["sec θ + cos θ", `${hyp}/${b} + ${b}/${hyp}`],
        99: ["sin θ + cos θ", `(${a} + ${b})/${hyp}`],
        100: ["sin²θ − cos²θ", `(${a}² − ${b}²)/${hyp}²`],
      } as Record<number, [string, string]>
    )[n]!;
    return work(
      acute(`${f} θ = ${fraction}`, target),
      t(
        "Use the given ratio to draw a right triangle. Find the third side.",
        "दिए गए अनुपात से समकोण त्रिभुज बनाकर तीसरी भुजा निकालें।",
        "ਦਿੱਤੇ ਅਨੁਪਾਤ ਨਾਲ ਸਮਕੋਣ ਤਿਕੋਣ ਬਣਾ ਕੇ ਤੀਜੀ ਭੁਜਾ ਕੱਢੋ।",
      ),
      `√(${n === 93 ? b : a}² ${n === 93 ? "−" : "+"} ${n === 93 ? a : b}²) = ${n === 93 ? adj : hyp}`,
      `sin θ = ${a}/${hyp}, cos θ = ${adj}/${hyp}`,
      `${target} = ${sub} = ${answer}`,
    );
  }
  if (n === 110 || n === 112) {
    const p = "sin θ + cos θ",
      q = "sin θ − cos θ";
    return n === 110
      ? work(
          given(`${p} = ${fraction}`, `(${q})²`),
          t(
            "Add the two squares. The terms containing sin θ cos θ cancel.",
            "दोनों वर्ग जोड़ें। sin θ cos θ वाले पद कट जाएँगे।",
            "ਦੋਵੇਂ ਵਰਗ ਜੋੜੋ। sin θ cos θ ਵਾਲੇ ਪਦ ਕੱਟ ਜਾਣਗੇ।",
          ),
          `(${p})² + (${q})² = 2`,
          `(${q})² = 2 − (${fraction})² = ${answer}`,
        )
      : work(
          given(`sin ${x} cos ${x} = ${fraction}`, `(sin ${x} + cos ${x})²`),
          `sin²${x} + cos²${x} = 1`,
          `(sin ${x} + cos ${x})² = 1 + 2sin ${x} cos ${x}`,
          `1 + 2 × ${fraction} = ${answer}`,
        );
  }
  if (n >= 113 && n <= 116) {
    const targets = [
      "tan θ",
      "(sin θ + cos θ)/(sin θ − cos θ)",
      "cot θ",
      "sin²θ/cos²θ",
    ];
    const target = targets[n - 113]!;
    const steps = [`tan θ = sin θ / cos θ = ${b}/${a}`];
    if (n === 114) steps.push(`(${b} + ${a})/(${b} − ${a}) = ${answer}`);
    if (n === 115) steps.push(`cot θ = 1/tan θ = ${answer}`);
    if (n === 116) steps.push(`tan²θ = (${b}/${a})² = ${answer}`);
    return work(
      given(`${a} sin θ = ${b} cos θ`, target),
      t(
        `Divide both sides by ${a} cos θ.`,
        `दोनों पक्षों को ${a} cos θ से भाग दें।`,
        `ਦੋਵੇਂ ਪਾਸਿਆਂ ਨੂੰ ${a} cos θ ਨਾਲ ਭਾਗ ਦਿਓ।`,
      ),
      ...steps,
    );
  }
  if (n >= 117 && n <= 120) {
    const eq = ["2 sin²θ = 1", "tan θ = cot θ", "2 cos θ = 1", "tan θ = √3"][
      n - 117
    ]!;
    return work(
      acute(eq, "θ"),
      t(
        "All three basic ratios are positive for an acute angle.",
        "न्यून कोण के लिए sin, cos और tan धनात्मक हैं।",
        "ਨਿਊਨ ਕੋਣ ਲਈ sin, cos ਅਤੇ tan ਧਨਾਤਮਕ ਹਨ।",
      ),
      [
        "sin²θ = 1/2 ⇒ sin θ = √2/2",
        "tan²θ = 1 ⇒ tan θ = 1",
        "cos θ = 1/2",
        "tan 60° = √3",
      ][n - 117]!,
      `θ = ${answer}`,
    );
  }
  if ([122, 123, 125, 126].includes(n)) {
    const body = expression.replace(/,? wherever (?:it is )?defined$/i, "");
    const rev =
      n === 123
        ? body.startsWith("[(cosec")
        : body.indexOf("cot") >= 0 &&
          (body.indexOf("tan") < 0 ||
            body.indexOf("cot") < body.indexOf("tan"));
    const r = rev ? "cot" : "tan",
      s = rev ? "cosec" : "sec",
      other = rev ? "sec" : "cosec",
      p = rev ? "sin" : "cos",
      opp = rev ? "cos" : "sin";
    const rule =
      n === 126
        ? `sec²${x} − 1 = tan²${x}, cosec²${x} − 1 = cot²${x}`
        : `1 + tan²${x} = sec²${x}, 1 + cot²${x} = cosec²${x}`;
    const step =
      n === 122
        ? `${p}²${x} × ${s}²${x}`
        : n === 123
          ? `(${r}²${x} × ${p}²${x})/${opp}²${x}`
          : n === 125
            ? `${s}²${x}/${other}²${x}`
            : body.startsWith("(sec")
              ? `tan²${x}/cot²${x}`
              : `cot²${x}/tan²${x}`;
    return work(
      reduce(body),
      n === 123 ? `${s}²${x} − 1 = ${r}²${x}` : rule,
      `${step} = ${answer}`,
    );
  }
  if (n >= 127 && n <= 130) {
    const angle = n % 2 === 1 ? 75 : 15;
    const f = n === 127 ? "sin" : n === 128 ? "cos" : "tan";
    const rule = angle === 75 ? "75° = 45° + 30°" : "15° = 45° − 30°";
    const steps = [
      "sin 45° cos 30° + cos 45° sin 30°",
      "cos 45° cos 30° + sin 45° sin 30°",
      "(1 + tan 30°)/(1 − tan 30°)",
      "(1 − tan 30°)/(1 + tan 30°)",
    ];
    return work(
      value(`${f} ${angle}°`),
      rule,
      `${f} ${angle}° = ${steps[n - 127]}`,
      n <= 128
        ? `√2/2 × √3/2 + √2/2 × 1/2 = ${answer}`
        : `(√3 ${n === 129 ? "+" : "−"} 1)/(√3 ${n === 129 ? "−" : "+"} 1) = ${answer}`,
    );
  }
  if (n === 131)
    return work(
      acute(`sin θ = ${fraction}, cos θ = ${c}/${d}`, "sin 2θ"),
      "sin 2θ = 2 sin θ cos θ",
      `2 × ${fraction} × ${c}/${d} = ${answer}`,
    );
  if (n === 132)
    return work(
      acute(`tan θ = ${fraction}`, "cos 2θ"),
      "cos 2θ = (1 − tan²θ)/(1 + tan²θ)",
      `(${b}² − ${a}²)/(${b}² + ${a}²) = ${answer}`,
    );
  if (n === 133) {
    const v = source.match(/√3(?:\/3)?/)?.[0] ?? "";
    const deg = v === "√3" ? 60 : 30;
    return work(
      acute(`tan θ = ${v}`, "tan 2θ"),
      `tan ${deg}° = ${v}`,
      `θ = ${deg}°, 2θ = ${deg * 2}°`,
      `tan ${2 * deg}° = ${answer}`,
    );
  }
  if (n === 140 || n === 141) {
    const area = source.match(/(\d+(?:√3)?) square units/)?.[1];
    const stem =
      n === 140
        ? t(
            `Two sides of a triangle measure ${a} and ${b} units. The angle between them is ${c}°. Find the area.`,
            `एक त्रिभुज की दो भुजाएँ ${a} और ${b} इकाई हैं। उनके बीच का कोण ${c}° है। क्षेत्रफल ज्ञात कीजिए।`,
            `ਇੱਕ ਤਿਕੋਣ ਦੀਆਂ ਦੋ ਭੁਜਾਵਾਂ ${a} ਅਤੇ ${b} ਇਕਾਈ ਹਨ। ਇਨ੍ਹਾਂ ਵਿਚਲਾ ਕੋਣ ${c}° ਹੈ। ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`,
          )
        : t(
            `Two sides of a triangle measure ${a} and ${b} units. Its area is ${area} square units. Find the acute angle between these sides.`,
            `एक त्रिभुज की दो भुजाएँ ${a} और ${b} इकाई हैं और क्षेत्रफल ${area} वर्ग इकाई है। इन भुजाओं के बीच का न्यून कोण ज्ञात कीजिए।`,
            `ਇੱਕ ਤਿਕੋਣ ਦੀਆਂ ਦੋ ਭੁਜਾਵਾਂ ${a} ਅਤੇ ${b} ਇਕਾਈ ਹਨ ਅਤੇ ਖੇਤਰਫਲ ${area} ਵਰਗ ਇਕਾਈ ਹੈ। ਇਨ੍ਹਾਂ ਭੁਜਾਵਾਂ ਵਿਚਲਾ ਨਿਊਨ ਕੋਣ ਪਤਾ ਕਰੋ।`,
          );
    return work(
      stem,
      t(
        "Use the sine of the angle between the two given sides.",
        "दी गई भुजाओं के बीच के कोण का sin लें।",
        "ਦਿੱਤੀਆਂ ਭੁਜਾਵਾਂ ਵਿਚਲੇ ਕੋਣ ਦਾ sin ਲਓ।",
      ),
      `${t("Area", "क्षेत्रफल", "ਖੇਤਰਫਲ")} = 1/2 × ${a} × ${b} × sin θ`,
      n === 140
        ? `${(a * b) / 2} × sin ${c}° = ${answer}`
        : `sin θ = ${area}/${(a * b) / 2} ⇒ θ = ${answer}`,
    );
  }
  return undefined;
}
