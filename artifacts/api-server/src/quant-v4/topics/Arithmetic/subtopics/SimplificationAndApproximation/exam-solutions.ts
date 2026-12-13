// Retain the exact rational stepper's calculations. Replace boilerplate with
// instructions for the actual operation and show omitted intermediate values.
export function workedSteps(id: number, source: string, lang: string, answer: string, steps: readonly string[]) {
  const say = (en: string, hi: string, pa: string) => (lang === "hi" ? hi : lang === "pa" ? pa : en);
  const end = lang === "en" ? "." : "।";
  const result = say("Answer", "उत्तर", "ਉੱਤਰ") + " " + answer + end;
  const nums = source.match(/-?\d+(?:\.\d+)?/g) ?? [];
  const [a, b, c, d, e, f, g] = nums.map(Number) as [number, number, number, number, number, number, number];
  const diff = (x: number, y: number) => Number(Math.abs(x - y).toFixed(8));
  const lines = steps
    .filter(
      (t) =>
        !(
          /^(Check|जाँच|जांच|ਜਾਂਚ):/.test(t) &&
          ([138, 150, 151, 157, 158, 160, 173, 181].includes(id) || !/\d/.test(t))
        ),
    )
    .map((t) =>
      t
        .replace(/^("of" means ×|"का" का अर्थ × है|"ਦਾ" ਦਾ ਅਰਥ × ਹੈ): /, say("Multiply", "गुणा करें", "ਗੁਣਾ ਕਰੋ") + " → ")
        .replace(/^BODMAS: do the multiplication /, "First multiply ")
        .replace(/^Shortcut: /, "")
        .replace(/^Therefore, the required answer is /, "The answer is ")

        .replace(/5, 5 ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਹੈ/g, "ਅੰਕ 5 ਹੈ")
        .replace(/5, 5 या उससे बड़ा है/g, "अंक 5 है"),
    );
  const start = (en: string, hi: string, pa: string) => {
    lines[0] = say(en, hi, pa) + end;
  };
  if (id === 1)
    return [
      say(
        `We multiply before we add or subtract, so ${b} × ${c} comes first.`,
        `जोड़ने या घटाने से पहले गुणा करते हैं। इसलिए पहले ${b} × ${c} निकालते हैं।`,
        `ਜੋੜਨ ਜਾਂ ਘਟਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਗੁਣਾ ਕਰਦੇ ਹਾਂ। ਇਸ ਲਈ ਪਹਿਲਾਂ ${b} × ${c} ਕੱਢਦੇ ਹਾਂ।`,
      ),
      `${b} × ${c} = ${b * c}`,
      `${a} + ${b * c} − ${d} = ${a + b * c} − ${d} = ${answer}`,
    ];
  if (id === 2 || id === 3)
    return [
      id === 2
        ? say(
            "Multiplication and division have equal priority. Here division comes first as we read from left to right.",
            "गुणा और भाग में जो बाईं ओर पहले आए, उसे पहले करते हैं। यहाँ पहले भाग देंगे।",
            "ਗੁਣਾ ਤੇ ਭਾਗ ਵਿੱਚੋਂ ਜੋ ਖੱਬੇ ਪਾਸੇ ਪਹਿਲਾਂ ਆਵੇ, ਉਹ ਪਹਿਲਾਂ ਕਰਦੇ ਹਾਂ। ਇੱਥੇ ਪਹਿਲਾਂ ਭਾਗ ਦੇਵਾਂਗੇ।",
          )
        : say(
            "Addition and subtraction go from left to right. Here we subtract first.",
            "जोड़ और घटाव बाएँ से दाएँ करते हैं। यहाँ पहले घटाएँगे।",
            "ਜੋੜ ਤੇ ਘਟਾਓ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਕਰਦੇ ਹਾਂ। ਇੱਥੇ ਪਹਿਲਾਂ ਘਟਾਵਾਂਗੇ।",
          ),
      id === 2
        ? `${a} ÷ ${b} × ${c} = ${a / b} × ${c} = ${answer}`
        : `${a} − ${b} + ${c} = ${a - b} + ${c} = ${answer}`,
    ];
  if (id === 51) {
    const left = Math.round(a / d),
      right = Math.round(b / e),
      scale = left * right;
    const changes = [
      left === 1 ? "" : `${a} ÷ ${left} = ${nums[3]}`,
      right === 1 ? "" : `${b} ÷ ${right} = ${nums[4]}`,
    ].filter(Boolean);
    if (scale > 1)
      return [
        changes.join(",  "),
        say(
          `So we divide the given product by ${left > 1 && right > 1 ? `${left} × ${right} = ` : ""}${scale}.`,
          `इसलिए दिए गए गुणनफल को ${left > 1 && right > 1 ? `${left} × ${right} = ` : ""}${scale} से भाग देंगे।`,
          `ਇਸ ਲਈ ਦਿੱਤੇ ਗੁਣਨਫਲ ਨੂੰ ${left > 1 && right > 1 ? `${left} × ${right} = ` : ""}${scale} ਨਾਲ ਭਾਗ ਦੇਵਾਂਗੇ।`,
        ),
        `${nums[3]} × ${nums[4]} = ${c} ÷ ${scale} = ${answer}`,
      ];
  }
  if (id === 79)
    return [
      say(
        "The same two numbers are added in one bracket and subtracted in the other. We can simply subtract their squares.",
        "एक ही जोड़ी को एक कोष्ठक में जोड़ा और दूसरे में घटाया गया है। ऐसे में दोनों संख्याओं के वर्गों का अंतर ले सकते हैं।",
        "ਇੱਕ ਬਰੈਕਟ ਵਿੱਚ ਦੋ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ ਹੈ ਤੇ ਦੂਜੀ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦਾ ਫ਼ਰਕ। ਇਸ ਲਈ ਅਸੀਂ ਉਨ੍ਹਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਫ਼ਰਕ ਲੈ ਸਕਦੇ ਹਾਂ।",
      ),
      `(${a} + ${b})(${a} − ${b}) = ${a}² − ${b}²`,
      `${a * a} − ${b * b} = ${answer}`,
    ];
  if (id === 104 || id === 105) {
    const part = (a * c) / b,
      percent = (d * e) / 100;
    if (id === 105)
      return [
        `${a}/${b} × ${c} = ${part},  ${d}% × ${e} = ${percent}`,
        say(
          `The two parts add up to ${part + percent}. How much do we take away to get ${f}?`,
          `दोनों को जोड़कर ${part + percent} मिले। इसमें से कितना घटाएँ कि ${f} बचे?`,
          `ਦੋਵਾਂ ਨੂੰ ਜੋੜ ਕੇ ${part + percent} ਮਿਲੇ। ਇਸ ਵਿੱਚੋਂ ਕਿੰਨਾ ਘਟਾਈਏ ਕਿ ${f} ਬਚੇ?`,
        ),
        `? = ${part + percent} − ${f} = ${answer}`,
      ];
    return [
      say(
        `${a}/${b} of ${c} is ${part}, and ${d}% of ${e} is ${percent}.`,
        `${c} का ${a}/${b} हिस्सा ${part} है और ${e} का ${d}% हिस्सा ${percent} है।`,
        `${c} ਦਾ ${a}/${b} ਹਿੱਸਾ ${part} ਹੈ ਤੇ ${e} ਦਾ ${d}% ਹਿੱਸਾ ${percent} ਹੈ।`,
      ),
      `? − ${part} − ${percent} = ${f}`,
      say(
        `We took away ${part + percent} in all. Add it back to ${f} to get the original number.`,
        `कुल ${part + percent} घटाने पर ${f} बचा था। मूल संख्या के लिए इतना ही वापस जोड़ते हैं।`,
        `ਕੁੱਲ ${part + percent} ਘਟਾ ਕੇ ${f} ਬਚਿਆ ਸੀ। ਪਹਿਲੀ ਸੰਖਿਆ ਲੱਭਣ ਲਈ ਇੰਨਾ ਹੀ ਵਾਪਸ ਜੋੜਦੇ ਹਾਂ।`,
      ),
      `? = ${f} + ${part + percent} = ${answer}`,
    ];
  }
  if (id === 136 || id === 138) {
    const ten = (v: number) => Math.round(v / 10) * 10;
    const x = ten(a),
      y = ten(b),
      z = ten(id === 136 ? c : d);
    return [
      say(
        "Here are the nearest tens.",
        "इन संख्याओं के सबसे करीब की दहाइयाँ ये हैं।",
        "ਇਨ੍ਹਾਂ ਸੰਖਿਆਵਾਂ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਦੀਆਂ ਦਹਾਈਆਂ ਇਹ ਹਨ।",
      ),
      (id === 136 ? [a, c] : [a, b, d]).map((v) => `${v} → ${ten(v)}`).join(",  "),
      id === 136
        ? `${x} + 2 × ${z} = ${x} + ${2 * z} = ${answer}`
        : `(${x} − ${y}) + 2 × ${z} = ${x - y} + ${2 * z} = ${answer}`,
    ];
  }
  if (id === 155) {
    const x = Math.round(a / 10) * 10,
      y = Math.round(c / 10) * 10;
    return [
      say(
        `Since ${b} ÷ ${d} = ${b / d}, we only need to multiply ${a} by ${b / d} and divide by ${c}.`,
        `${b} ÷ ${d} = ${b / d} है। इसलिए अब ${a} को ${b / d} से गुणा करके ${c} से भाग देना है।`,
        `${b} ÷ ${d} = ${b / d} ਹੈ। ਇਸ ਲਈ ਹੁਣ ${a} ਨੂੰ ${b / d} ਨਾਲ ਗੁਣਾ ਕਰ ਕੇ ${c} ਨਾਲ ਭਾਗ ਦੇਣਾ ਹੈ।`,
      ),
      `${a} ≈ ${x},  ${c} ≈ ${y}`,
      `(${x} × ${b / d}) ÷ ${y} = ${(x * b) / d} ÷ ${y} ≈ ${answer}`,
    ];
  }
  if (id === 224)
    return [
      say(
        "These percentages are close to three familiar fractions.",
        "इन प्रतिशतों को आसान भिन्नों में लिखकर हिसाब जल्दी कर सकते हैं।",
        "ਇਨ੍ਹਾਂ ਪ੍ਰਤੀਸ਼ਤਾਂ ਨੂੰ ਸੌਖੀਆਂ ਭਿੰਨਾਂ ਵਿੱਚ ਲਿਖ ਕੇ ਹਿਸਾਬ ਜਲਦੀ ਕਰ ਸਕਦੇ ਹਾਂ।",
      ),
      "9.09% ≈ 1/11,  16.67% ≈ 1/6,  11.11% ≈ 1/9",
      `${b} ÷ 11 + ${d} ÷ 6 − ${f} ÷ 9`,
      `= ${b / 11} + ${d / 6} − ${f / 9} = ${answer}`,
    ];

  if (id === 17 && nums.length === 4) {
    let x = b,
      y = d;
    while (y) [x, y] = [y, x % y];
    const common = (b * d) / x,
      op = source.includes("−") ? "−" : "+";
    return [
      b === d
        ? say(
            `Both fractions already have ${b} at the bottom, so we only change the top numbers.`,
            `दोनों भिन्नों के नीचे ${b} है, इसलिए सिर्फ़ ऊपर की संख्याओं का हिसाब करना है।`,
            `ਦੋਵਾਂ ਭਿੰਨਾਂ ਦੇ ਹੇਠਾਂ ${b} ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਉੱਪਰਲੇ ਅੰਕਾਂ ਦਾ ਹਿਸਾਬ ਕਰਨਾ ਹੈ।`,
          )
        : say(
            `We need the same number at the bottom of both fractions. Both ${b} and ${d} divide ${common} exactly, so we can use ${common}.`,
            `दोनों भिन्नों के नीचे एक ही संख्या चाहिए। ${common} को ${b} और ${d} दोनों से पूरा भाग जाता है, इसलिए हम ${common} लेंगे।`,
            `ਦੋਵਾਂ ਭਿੰਨਾਂ ਦੇ ਹੇਠਾਂ ਇੱਕੋ ਸੰਖਿਆ ਚਾਹੀਦੀ ਹੈ। ${common} ਨੂੰ ${b} ਤੇ ${d} ਦੋਵਾਂ ਨਾਲ ਪੂਰਾ ਭਾਗ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਅਸੀਂ ${common} ਲਵਾਂਗੇ।`,
          ),
      `${a}/${b} ${op} ${c}/${d}` +
        (b === d ? "" : ` = ${(a * common) / b}/${common} ${op} ${(c * common) / d}/${common}`) +
        ` = ${answer}`,
    ];
  }
  if (id === 90) {
    let x = a,
      y = b;
    while (y) [x, y] = [y, x % y];
    if (x > 1)
      return [
        say(
          `Both ${a} and ${b} divide evenly by ${x}. Doing this first gives us smaller numbers to multiply.`,
          `${a} और ${b} दोनों को ${x} से पूरा भाग जाता है। पहले भाग देंगे तो छोटी संख्याओं का गुणा करना पड़ेगा।`,
          `${a} ਤੇ ${b} ਦੋਵਾਂ ਨੂੰ ${x} ਨਾਲ ਪੂਰਾ ਭਾਗ ਜਾਂਦਾ ਹੈ। ਪਹਿਲਾਂ ਭਾਗ ਦੇ ਕੇ ਗੁਣਾ ਕਰਨਾ ਸੌਖਾ ਹੋ ਜਾਵੇਗਾ।`,
        ),
        `${a}/${b} = (${a} ÷ ${x}) ÷ (${b} ÷ ${x}) = ${a / x}/${b / x}`,
      ];
  }
  if (id === 210) {
    const n = (c - b) / a;
    return [
      say(
        "First find the number we got after rounding.",
        "पहले देखते हैं कि राउंड करने पर कौन-सी संख्या मिली थी।",
        "ਪਹਿਲਾਂ ਵੇਖੀਏ ਕਿ ਰਾਊਂਡ ਕਰਨ ’ਤੇ ਕਿਹੜੀ ਸੰਖਿਆ ਮਿਲੀ ਸੀ।",
      ),
      `n = (${c} − ${b}) ÷ ${a} = ${n}`,
      say(
        `${n - 0.5} rounds up to ${n}, so we include it. But ${n + 0.5} rounds up to ${n + 1}, so we leave it out.`,
        `${n - 0.5} को राउंड करने पर ${n} मिलता है, इसलिए इसे शामिल करेंगे। ${n + 0.5} से ${n + 1} मिलता है, इसलिए इसे छोड़ देंगे।`,
        `${n - 0.5} ਨੂੰ ਰਾਊਂਡ ਕਰ ਕੇ ${n} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ ਇਸ ਨੂੰ ਗਿਣਾਂਗੇ। ${n + 0.5} ਨੂੰ ਰਾਊਂਡ ਕਰ ਕੇ ${n + 1} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ ਇਸ ਨੂੰ ਛੱਡ ਦਿਆਂਗੇ।`,
      ),
      answer,
    ];
  }

  if (id === 7)
    start(
      "Add the numbers in brackets, then multiply",
      "पहले कोष्ठक में जोड़ें, फिर गुणा करें",
      "ਪਹਿਲਾਂ ਬਰੈਕਟ ਵਿੱਚ ਜੋੜੋ, ਫਿਰ ਗੁਣਾ ਕਰੋ",
    );
  if (id === 15 || id === 33)
    start(
      "Calculate the original value and check where it first changes",
      "मूल मान निकालकर देखें कि वह पहली बार कहाँ बदलता है",
      "ਮੂਲ ਮੁੱਲ ਕੱਢ ਕੇ ਵੇਖੋ ਕਿ ਇਹ ਪਹਿਲੀ ਵਾਰ ਕਿੱਥੇ ਬਦਲਦਾ ਹੈ",
    );
  if (id === 18)
    start(
      "If a number on top and one on the bottom share a factor, divide both by it first",
      "अगर ऊपर और नीचे की कोई दो संख्याएँ एक ही संख्या से पूरी कटती हैं, तो पहले उन्हें काट लें",
      "ਜੇ ਉੱਪਰ ਤੇ ਹੇਠਾਂ ਦੀਆਂ ਦੋ ਸੰਖਿਆਵਾਂ ਇੱਕੋ ਸੰਖਿਆ ਨਾਲ ਕੱਟੀਆਂ ਜਾਂਦੀਆਂ ਹਨ ਤਾਂ ਪਹਿਲਾਂ ਕੱਟ ਲਓ",
    );
  if (id === 23)
    start(
      "The long line means division. Work out the top and bottom separately first",
      "लंबी रेखा का मतलब है भाग देना। पहले ऊपर और नीचे का हिसाब अलग-अलग कर लेते हैं",
      "ਲੰਮੀ ਲਕੀਰ ਦਾ ਮਤਲਬ ਹੈ ਭਾਗ ਦੇਣਾ। ਪਹਿਲਾਂ ਉੱਪਰ ਤੇ ਹੇਠਾਂ ਦਾ ਹਿਸਾਬ ਵੱਖੋ-ਵੱਖਰਾ ਕਰ ਲੈਂਦੇ ਹਾਂ",
    );
  if (id === 28)
    start(
      "Start with the innermost fraction and work outwards",
      "सबसे अंदर वाली भिन्न से शुरू करें और फिर बाहर की ओर बढ़ें",
      "ਸਭ ਤੋਂ ਅੰਦਰਲੀ ਭਿੰਨ ਤੋਂ ਸ਼ੁਰੂ ਕਰ ਕੇ ਬਾਹਰ ਵੱਲ ਆਓ",
    );
  if (id === 35 && source.includes(" of "))
    start(
      "First work out the products. Then we can add or subtract",
      "पहले गुणा कर लेते हैं। उसके बाद जोड़ेंगे या घटाएँगे",
      "ਪਹਿਲਾਂ ਗੁਣਾ ਕਰ ਲੈਂਦੇ ਹਾਂ। ਫਿਰ ਜੋੜਾਂਗੇ ਜਾਂ ਘਟਾਵਾਂਗੇ",
    );
  if (id === 34 && source.includes("("))
    start(
      "Work out the brackets first, then multiply or divide",
      "पहले कोष्ठक हल करें, फिर गुणा या भाग करें",
      "ਪਹਿਲਾਂ ਬਰੈਕਟ ਹੱਲ ਕਰੋ, ਫਿਰ ਗੁਣਾ ਜਾਂ ਭਾਗ ਕਰੋ",
    );
  if (id === 45)
    start(
      "The bar marks the digits that repeat. Write each recurring decimal as a fraction",
      "रेखा के नीचे के अंक बार-बार आते हैं। पहले आवर्ती दशमलव को भिन्न में बदलें",
      "ਰੇਖਾ ਹੇਠਲੇ ਅੰਕ ਵਾਰ-ਵਾਰ ਆਉਂਦੇ ਹਨ। ਪਹਿਲਾਂ ਦੁਹਰਾਏ ਜਾਂਦੇ ਦਸ਼ਮਲਵ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਬਦਲੋ",
    );
  if (id === 52 || id === 70 || id === 71)
    start("Check each step in order", "हर चरण को क्रम से जाँचें", "ਹਰ ਕਦਮ ਨੂੰ ਵਾਰੀ-ਵਾਰੀ ਜਾਂਚੋ");
  if (id === 61 || id === 66)
    start(
      "Evaluate the individual terms before adding or subtracting",
      "जोड़ने या घटाने से पहले अलग-अलग पदों के मान निकालें",
      "ਜੋੜਨ ਜਾਂ ਘਟਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਵੱਖੋ-ਵੱਖਰੇ ਪਦਾਂ ਦੇ ਮੁੱਲ ਕੱਢੋ",
    );
  if (id === 69) start("Evaluate A and B separately", "A और B के मान अलग-अलग निकालें", "A ਅਤੇ B ਦੇ ਮੁੱਲ ਵੱਖੋ-ਵੱਖਰੇ ਕੱਢੋ");
  if (id === 85)
    return [
      say(
        `The denominator ${a} divides both terms in the numerator.`,
        `हर ${a} से अंश के दोनों पदों को भाग देना होगा।`,
        `ਹਰ ${a} ਨਾਲ ਅੰਸ਼ ਦੇ ਦੋਵੇਂ ਪਦਾਂ ਨੂੰ ਭਾਗ ਦੇਣਾ ਪਵੇਗਾ।`,
      ),
      `(${a} + ${b})/${a} = ${a}/${a} + ${b}/${a} = 1 + ${b}/${a}` + end,
    ];
  if (id >= 104 && id <= 111) {
    if (id === 108)
      start(
        "First find the square root. Squaring it gives us the missing number",
        "पहले वर्गमूल को अकेला करें, फिर दोनों पक्षों का वर्ग करें",
        "ਪਹਿਲਾਂ ਵਰਗਮੂਲ ਵੱਖ ਕਰੋ, ਫਿਰ ਦੋਵੇਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗ ਕਰੋ",
      );
    else if (id === 109)
      start(
        "Find the value of the factorial, then identify the number",
        "पहले फैक्टोरियल का मान निकालें, फिर संख्या पहचानें",
        "ਪਹਿਲਾਂ ਫੈਕਟੋਰੀਅਲ ਦਾ ਮੁੱਲ ਕੱਢੋ, ਫਿਰ ਸੰਖਿਆ ਪਛਾਣੋ",
      );
    else
      start(
        "Calculate the fraction and percentage terms first",
        "पहले भिन्न और प्रतिशत वाले पदों के मान निकालें",
        "ਪਹਿਲਾਂ ਭਿੰਨ ਤੇ ਪ੍ਰਤੀਸ਼ਤ ਵਾਲੇ ਪਦਾਂ ਦੇ ਮੁੱਲ ਕੱਢੋ",
      );
  }
  if (id === 116) {
    const unit = b === 1 ? 0.1 : 1;
    const other = Number((2 * a - Number(answer)).toFixed(2));
    if (diff(a, other) === unit / 2)
      return [
        say(
          `${a} is halfway between ${answer} and ${other}.`,
          `${a}, ${answer} और ${other} के ठीक बीच में है।`,
          `${a} ਬਿਲਕੁਲ ${answer} ਅਤੇ ${other} ਦੇ ਵਿਚਕਾਰ ਹੈ।`,
        ),
        say(
          `${answer} is farther from zero, so choose ${answer}.`,
          `${answer} शून्य से अधिक दूर है, इसलिए यही उत्तर है।`,
          `${answer} ਸਿਫ਼ਰ ਤੋਂ ਵੱਧ ਦੂਰ ਹੈ, ਇਸ ਲਈ ਇਹੀ ਉੱਤਰ ਹੈ।`,
        ),
      ];
  }
  if (id === 150 || id === 151)
    return [
      id === 150 ? `${a}% × ${c} ≈ ${b}% × ${d}` + end : `${a}/${c} ≈ ${b}/${d}` + end,
      id === 150 ? `${b}/100 × ${d} = ${answer}` + end : `${b}/${d} × 100% = ${answer}` + end,
    ];
  if (id === 157 || id === 158)
    return [
      id === 157
        ? say(
            "Divide the product by the known factor.",
            "गुणनफल को दिए गए गुणक से भाग दें।",
            "ਗੁਣਨਫਲ ਨੂੰ ਦਿੱਤੇ ਗੁਣਕ ਨਾਲ ਭਾਗ ਦਿਓ।",
          )
        : say(
            "Divide the dividend by the quotient to find the divisor.",
            "भाजक निकालने के लिए भाज्य को भागफल से भाग दें।",
            "ਭਾਜਕ ਕੱਢਣ ਲਈ ਭਾਜ ਨੂੰ ਭਾਗਫਲ ਨਾਲ ਭਾਗ ਦਿਓ।",
          ),
      `□ ≈ ${id === 157 ? b : a} ÷ ${id === 157 ? a : b} = ${answer}` + end,
    ];
  if (id === 160)
    start(
      "Round all four numbers to the nearest hundred, then compare the fractions",
      "चारों संख्याओं को निकटतम सैकड़े तक पूर्णांकित करके भिन्नों की तुलना करें",
      "ਚਾਰੇ ਸੰਖਿਆਵਾਂ ਨੂੰ ਨੇੜਲੇ ਸੈਂਕੜੇ ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ਭਿੰਨਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ",
    );
  if (id === 173)
    start(
      "Round the percentage, convert it to a decimal, then apply the power",
      "पहले प्रतिशत को पूर्णांकित करके दशमलव में लिखें, फिर घात लगाएँ",
      "ਪਹਿਲਾਂ ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ ਰਾਊਂਡ ਕਰ ਕੇ ਦਸ਼ਮਲਵ ਵਿੱਚ ਲਿਖੋ, ਫਿਰ ਘਾਤ ਲਾਓ",
    );
  if (id === 181)
    start(
      "Round the base of B before squaring it",
      "B का वर्ग निकालने से पहले उसके आधार को पूर्णांकित करें",
      "B ਵਿੱਚ ਪਹਿਲਾਂ ਆਧਾਰ ਨੂੰ ਰਾਊਂਡ ਕਰੋ, ਫਿਰ ਵਰਗ ਕੱਢੋ",
    );
  if (id === 208)
    return [
      say(
        "Count the integers from the first possible value to the last, including both.",
        "पहले से अंतिम संभव पूर्णांक तक दोनों को शामिल करके गिनें।",
        "ਪਹਿਲੇ ਤੋਂ ਆਖ਼ਰੀ ਸੰਭਵ ਪੂਰਨ ਅੰਕ ਤੱਕ ਦੋਵਾਂ ਨੂੰ ਗਿਣਤੀ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ।",
      ),
      Math.ceil(a) + " ≤ x ≤ " + Math.floor(b),
      Math.floor(b) + " − " + Math.ceil(a) + " + 1 = " + answer + end,
    ];
  if (id === 191 || id === 192) {
    const error = diff(a, b);
    return [
      say("Absolute error", "निरपेक्ष त्रुटि", "ਦੋਵਾਂ ਦਾ ਫ਼ਰਕ") +
        ` = ${Math.max(a, b)} − ${Math.min(a, b)} = ${error}` +
        end,
      id === 191
        ? result
        : say("Percentage error", "प्रतिशत त्रुटि", "ਪ੍ਰਤੀਸ਼ਤ ਗ਼ਲਤੀ") + ` = (${error} ÷ ${a}) × 100% = ${answer}` + end,
    ];
  }
  if (id === 194)
    return [
      say(
        "Compare the distances from the exact value.",
        "दोनों अनुमानों का वास्तविक मान से अंतर निकालें।",
        "ਦੋਵਾਂ ਅੰਦਾਜ਼ਿਆਂ ਦਾ ਅਸਲ ਮੁੱਲ ਤੋਂ ਫ਼ਰਕ ਕੱਢੋ।",
      ),
      `|${a} − ${b}| = ${diff(a, b)},  |${a} − ${c}| = ${diff(a, c)}` + end,
      result,
    ];
  if (id === 195)
    return [
      `${a - 0.5} ≤ x < ${a + 0.5},  ${b - 0.5} ≤ y < ${b + 0.5}` + end,
      say(
        "Add the lower bounds and the upper bounds separately.",
        "दोनों निचली सीमाएँ और दोनों ऊपरी सीमाएँ अलग-अलग जोड़ें।",
        "ਦੋਵੇਂ ਹੇਠਲੀਆਂ ਹੱਦਾਂ ਅਤੇ ਦੋਵੇਂ ਉੱਪਰਲੀਆਂ ਹੱਦਾਂ ਵੱਖੋ-ਵੱਖਰੀਆਂ ਜੋੜੋ।",
      ),
      answer + end,
    ];
  if (id >= 199 && id <= 206) {
    const [u, v, w, t, m, n, p] = [a, b, c, d, e, f, g].map(Math.round) as [
      number,
      number,
      number,
      number,
      number,
      number,
      number,
    ];
    const round = say(
      "With the numbers rounded, the equation becomes",
      "राउंड करने पर समीकरण बनता है",
      "ਰਾਊਂਡ ਕਰਨ ’ਤੇ ਸਮੀਕਰਨ ਬਣਦਾ ਹੈ",
    );
    switch (id) {
      case 199:
        return [
          round,
          `${u} × ${v} + ${w} ≈ ? + ${t}`,
          say(
            `The left side comes to ${u * v + w}. Take away ${t} to find the missing number.`,
            `बाईं ओर ${u * v + w} मिलता है। इसमें से ${t} घटाने पर जवाब मिल जाएगा।`,
            `ਖੱਬੇ ਪਾਸੇ ${u * v + w} ਮਿਲਦਾ ਹੈ। ਇਸ ਵਿੱਚੋਂ ${t} ਘਟਾ ਕੇ ਜਵਾਬ ਮਿਲ ਜਾਵੇਗਾ।`,
          ),
          `? ≈ ${u * v + w} − ${t} = ${answer}` + end,
        ];
      case 200:
        return [
          round,
          `${u} × ? + ${v} ≈ ${w}`,
          say(
            `We added ${v} after multiplying by ${u}. To work backwards, subtract ${v} and then divide by ${u}.`,
            `पहले ${u} से गुणा किया और फिर ${v} जोड़ा था। अब उलटे क्रम में ${v} घटाकर ${u} से भाग देंगे।`,
            `ਪਹਿਲਾਂ ${u} ਨਾਲ ਗੁਣਾ ਕੀਤਾ ਤੇ ਫਿਰ ${v} ਜੋੜਿਆ ਸੀ। ਹੁਣ ਉਲਟੇ ਕ੍ਰਮ ਵਿੱਚ ${v} ਘਟਾ ਕੇ ${u} ਨਾਲ ਭਾਗ ਦੇਵਾਂਗੇ।`,
          ),
          `? ≈ (${w} − ${v}) ÷ ${u} = ${answer}` + end,
        ];
      case 201:
        return [
          round,
          `${u} ÷ ? × ${v} + ${w} ≈ ${t}`,
          say(
            `Subtract ${w} from both sides. We can also multiply ${u} by ${v} before dividing.`,
            `दोनों तरफ़ से ${w} घटाते हैं। भाग देने से पहले ${u} और ${v} को गुणा कर सकते हैं।`,
            `ਦੋਵੇਂ ਪਾਸਿਆਂ ਤੋਂ ${w} ਘਟਾਉਂਦੇ ਹਾਂ। ਭਾਗ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ${u} ਤੇ ${v} ਨੂੰ ਗੁਣਾ ਕਰ ਸਕਦੇ ਹਾਂ।`,
          ),
          `${u * v} ÷ ? ≈ ${t} − ${w} = ${t - w}`,
          say(
            `What must we divide ${u * v} by to get ${t - w}?`,
            `${u * v} को किस संख्या से भाग देने पर ${t - w} मिलेगा?`,
            `${u * v} ਨੂੰ ਕਿਸ ਸੰਖਿਆ ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ${t - w} ਮਿਲੇਗਾ?`,
          ),
          `? ≈ ${u * v} ÷ ${t - w} = ${answer}` + end,
        ];
      case 202:
        return [
          `${u} × ${v} ÷ ${w} = ${(u * v) / w},  ${t} × ${m} ÷ ${n} = ${(t * m) / n}`,
          `${(u * v) / w} + ${(t * m) / n} + ${p} = ${Number(answer) ** 2}`,
          say("Take the positive square root.", "धनात्मक वर्गमूल लें।", "ਧਨਾਤਮਕ ਵਰਗਮੂਲ ਲਓ।") +
            ` √${Number(answer) ** 2} = ${answer}`,
        ];
      case 203:
        return [
          `√${v} = ${Math.sqrt(v)},  ${t}³ = ${t ** 3}`,
          `${u} ÷ ${Math.sqrt(v)} × (${w}% × ${t ** 3}) = ${Number(answer) ** 3}`,
          say("Take the cube root.", "घनमूल लें।", "ਘਣਮੂਲ ਲਓ।") + ` ∛${Number(answer) ** 3} = ${answer}`,
        ];
      case 204:
        return [
          `√${v} = ${Math.sqrt(v)},  √${w} = ${Math.sqrt(w)}`,
          `${u} × ${Math.sqrt(v)} ≈ ? × ${Math.sqrt(w)}`,
          say(
            `The missing number is multiplied by ${Math.sqrt(w)}, so we divide both sides by ${Math.sqrt(w)}.`,
            `जिस संख्या को ढूँढ़ना है उसे ${Math.sqrt(w)} से गुणा किया गया है। इसलिए दोनों तरफ़ ${Math.sqrt(w)} से भाग देंगे।`,
            `ਜਿਹੜੀ ਸੰਖਿਆ ਲੱਭਣੀ ਹੈ ਉਸ ਨੂੰ ${Math.sqrt(w)} ਨਾਲ ਗੁਣਾ ਕੀਤਾ ਹੈ। ਇਸ ਲਈ ਦੋਵੇਂ ਪਾਸੇ ${Math.sqrt(w)} ਨਾਲ ਭਾਗ ਦੇਵਾਂਗੇ।`,
          ),
          `? ≈ ${u * Math.sqrt(v)} ÷ ${Math.sqrt(w)} = ${answer}` + end,
        ];
      case 205: {
        const left = (v * w) / 100,
          right = t * t - (n * p) / 100;
        return [
          `${v}% × ${w} = ${left}`,
          `${t}² − ${n}% × ${p} = ${right}`,
          say("The missing part", "अज्ञात हिस्सा", "ਅਣਜਾਣ ਹਿੱਸਾ") + ` ≈ ${right} − ${left} = ${right - left}`,
          say(
            `What percentage of ${u} is ${right - left}?`,
            `${right - left}, ${u} का कितना प्रतिशत है?`,
            `${right - left}, ${u} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
          ),
          `(${right - left} ÷ ${u}) × 100% = ${answer}` + end,
        ];
      }
      case 206: {
        const left = (u / v) * w + t,
          right = (m / n) * p;
        return [
          `${u} ÷ ${v} × ${w} + ${t} = ${left}`,
          `${m} ÷ ${n} × ${p} = ${right}`,
          say(
            `Adding ${right} gives us ${left}, so we subtract ${right} to get back to the missing number.`,
            `${right} जोड़ने पर ${left} मिला था। इसलिए अब ${right} घटाते हैं।`,
            `${right} ਜੋੜ ਕੇ ${left} ਮਿਲਿਆ ਸੀ। ਇਸ ਲਈ ਹੁਣ ${right} ਘਟਾਉਂਦੇ ਹਾਂ।`,
          ),
          `? ≈ ${left} − ${right} = ${answer}` + end,
        ];
      }
    }
  }
  return lines;
}

// Keep worked equations, drop operation captions and repeated answer lines.
export function classroomLines(lines: string[], answer: string) {
  const simple = (s: string) => s.trim().replace(/[।.]$/, "").replaceAll("−", "-");
  const out: string[] = [];
  for (const raw of lines) {
    const line = raw
      .replace(
        /^(?:Power first|पहले घात|ਪਹਿਲਾਂ ਘਾਤ|Write the percentage as a fraction|प्रतिशत को भिन्न में लिखिए|ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ|Now divide the top by the bottom|Divide by turning ÷ into × with the reciprocal of [\d/]+): /u,
        "",
      )
      .replace(/\?!/g, "(?)!")
      .replace(
        /^(?:(?:In the bracket, )?(?:[Aa]dd|[Ss]ubtract|[Mm]ultiply|[Dd]ivide)|(?:कोष्ठक में )?(?:जोड़िए|घटाइए|गुणा कीजिए|भाग दीजिए)|(?:ਬਰੈਕਟ ਵਿੱਚ )?(?:ਜੋੜੋ|ਘਟਾਓ|ਗੁਣਾ ਕਰੋ|ਭਾਗ ਕਰੋ)):\s*/u,
        "",
      )
      .replace(/^(?:Multiply|गुणा करें|ਗੁਣਾ ਕਰੋ) → /u, "")
      .replace(
        /^(?:(?:Add|Subtract) using the LCM \d+|ल\.स\.प\. \d+ लेकर (?:जोड़िए|घटाइए)|ਲ\.ਸ\.ਵ\. \d+ ਲੈ ਕੇ (?:ਜੋੜੋ|ਘਟਾਓ)): /u,
        "",
      )
      .replace(/^Round (?:each term|first): /, "Rounding gives us ")
      .replace(/^हर पद को पूर्णांकित कीजिए: |^पहले पूर्णांकित कीजिए: /, "राउंड करने पर हमें मिलता है ")
      .replace(/^(?:ਹਰ ਪਦ ਨੂੰ|ਪਹਿਲਾਂ) ਰਾਊਂਡ ਕਰੋ: /, "ਰਾਊਂਡ ਕਰਨ ’ਤੇ ਸਾਨੂੰ ਮਿਲਦਾ ਹੈ ")
      .replace(/^Half-way check: /, "To see which number is closer, check the halfway point. ")
      .replace(/^(?:Therefore, the required answer is|The answer is|Answer:)\s*/, "The answer is ")
      .replace(/^अतः (?:सही )?उत्तर[: ]+/, "इसलिए उत्तर ")
      .replace(/^ਇਸ ਲਈ ਸਹੀ ਉੱਤਰ[: ]+/, "ਇਸ ਲਈ ਉੱਤਰ ");
    const prev = simple(out.at(-1) ?? "");
    const key = simple(answer);
    if (out.length && simple(line) === prev) continue;
    if (
      out.length >= 2 &&
      /^(?:The answer is|Answer |इसलिए उत्तर|उत्तर |ਇਸ ਲਈ ਉੱਤਰ|ਉੱਤਰ )/.test(line) &&
      (prev.endsWith("= " + key) || prev.endsWith("≈ " + key) || prev === key)
    )
      continue;
    out.push(line);
  }
  return out;
}
