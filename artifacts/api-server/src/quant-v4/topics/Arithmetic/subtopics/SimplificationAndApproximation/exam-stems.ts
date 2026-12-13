// Source calculations are shared across languages. Keep prose out of the operands.
export function examStem(id: number, source: string, lang: string): string {
  const say = (en: string, hi: string, pa: string) => (lang === "hi" ? hi : lang === "pa" ? pa : en);
  const s = source
    .trim()
    .replace(/\\sqrt(\[3\])?\{(\d+)\/(\d+)\}/g, "\\sqrt$1{\\frac{$2}{$3}}")
    .replace(/\\\(.+?\\\)/g, (span) => span.replaceAll("×", "\\times "))
    .replace(/[.?]$/, "");
  const math = (v: string) =>
    lang === "en" ? v : v.replaceAll("\\text{ of }", "\\times ").replaceAll(" of ", " × ");
  const ask = (prompt: string, expr: string) => prompt + "\n" + math(expr);
  const simplify = (expr: string) => ask(say("Simplify.", "सरल कीजिए।", "ਸਰਲ ਕਰੋ।"), expr);
  const solve = (expr: string) =>
    ask(say("Find the missing number.", "खाली जगह पर कौन-सी संख्या आएगी?", "ਖਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਸੰਖਿਆ ਚੁਣੋ।"), expr);
  const compare = (expr: string) =>
    ask(
      say(
        "Which relation between A and B is correct?",
        "A और B में कौन-सा संबंध सही है?",
        "A ਅਤੇ B ਵਿਚਕਾਰ ਕਿਹੜਾ ਸਬੰਧ ਸਹੀ ਹੈ?",
      ),
      expr,
    );
  const numbers = s.match(/-?\d+(?:\.\d+)?/g) ?? [];
  const [a, b, c, d, f] = numbers;
  const roots = s.match(/\\\(.*?\\\)/g) ?? [];
  const root = roots[0]!;
  const expression = s
    .replace(
      /^(?:(?:Evaluate|Simplify):? |Find the (?:exact )?value of |What is (?:the (?:exact )?value of )?|Which of the following is equal to |Simplify the following expression and give the answer in lowest terms: |Find the simplified value of the following fraction expression: )/,
      "",
    )
    .replace(/^the following expression and give the answer in lowest terms: |^the reciprocal product /, "")
    .replace(
      /\? Give the answer in lowest terms$| using the correct fraction operations$|\. Give the answer as a (?:decimal|reduced fraction)$| by extracting the common factor before dividing$| without expanding both factorials completely$| using the structural shortcut$| without multiplying large numbers first$| by compressing the repeated block first$/,
      "",
    )
    .replace(/ \(\d+ recurring\)/g, "");
  if (
    id <= 11 ||
    (id >= 17 && id <= 28) ||
    (id >= 34 && id <= 47) ||
    (id >= 53 && id <= 66 && id !== 59 && id !== 64) ||
    (id >= 72 && id <= 83) ||
    (id >= 86 && id <= 89) ||
    id === 183 ||
    id === 184 ||
    (id >= 212 && id <= 219) ||
    (id >= 225 && id <= 227)
  ) {
    if (id === 43)
      return ask(say("Express the result as a decimal.", "उत्तर दशमलव में लिखिए।", "ਉੱਤਰ ਦਸ਼ਮਲਵ ਵਿੱਚ ਲਿਖੋ।"), expression);
    return simplify(expression);
  }
  if ([15, 33, 52, 70, 71].includes(id)) {
    const steps = s.split("\n");
    const heading = steps.shift()!;
    const initial =
      id === 33 || id === 52 ? "" : heading.replace(/^.*?(?=[\d([⟦−-])/, "").replace(/ as shown below:|:\s*$/, "");
    const work = steps
      .filter((line) => line.startsWith("Step "))
      .map((line) =>
        line
          .replace(/^Step /, say("Step ", "चरण ", "ਕਦਮ "))
          .replace("The value is ", "")
          .replace(
            "reduce the preceding fraction",
            say("Reduce the fraction.", "भिन्न को सरल कीजिए।", "ਭਿੰਨ ਨੂੰ ਸਰਲ ਕਰੋ।"),
          ),
      );
    return ask(
      say(
        "In which step, if any, does the first error occur?",
        "यदि हल में कोई गलती है, तो पहली गलती किस चरण में है?",
        "ਜੇ ਹੱਲ ਵਿੱਚ ਕੋਈ ਗ਼ਲਤੀ ਹੈ ਤਾਂ ਪਹਿਲੀ ਗ਼ਲਤੀ ਕਿਸ ਕਦਮ ’ਤੇ ਹੋਈ ਹੈ?",
      ),
      [initial, ...work].filter(Boolean).join("\n"),
    );
  }
  switch (id) {
    case 12: {
      const [left, right] = s
        .replace(/^.*?(?:Left = |compare (?=\d|\(|\[|\{))/, "")
        .split(/(?: and | with |; )(?:Right = )?/);
      return ask(
        say("Compare the two expressions.", "दोनों व्यंजकों की तुलना कीजिए।", "ਦੋਵਾਂ ਦੇ ਮੁੱਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।"),
        say("Left", "बायाँ पक्ष", "ਖੱਬਾ ਪਾਸਾ") +
          " = " +
          left +
          "\n" +
          say("Right", "दायाँ पक्ष", "ਸੱਜਾ ਪਾਸਾ") +
          " = " +
          right,
      );
    }
    case 13:
    case 14:
      return ask(
        id === 13
          ? say(
              "Which arrangement of brackets keeps the value unchanged?",
              "किस विकल्प में कोष्ठक लगाने से मान नहीं बदलता?",
              "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਬਰੈਕਟ ਲਾਉਣ ਨਾਲ ਮੁੱਲ ਨਹੀਂ ਬਦਲਦਾ?",
            )
          : say(
              "Which operation should be performed first?",
              "सबसे पहले कौन-सी क्रिया करनी चाहिए?",
              "ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੀ ਕਿਰਿਆ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?",
            ),
        s.slice(s.search(/[\d(⟦\[{−]/)),
      );
    case 16: {
      const expr = s.startsWith("After")
        ? s.split(" in ")[1]!
        : s.replace(/^(In |Evaluate |Complete the simplification of )/, "");
      const given = s.startsWith("After")
        ? s.split(" in ")[0]!.replace("After replacing ", "").replace(" by ", " = ")
        : s
            .split(", ")[1]!
            .replace(/^(use |given that |using )/, "")
            .split(". ")[0]!;
      return ask(
        say(
          "Use the given equality to simplify the expression.",
          "दी गई बराबरी की सहायता से व्यंजक सरल कीजिए।",
          "ਦਿੱਤੀ ਬਰਾਬਰੀ ਦੀ ਮਦਦ ਨਾਲ ਹੇਠਲਾ ਸਵਾਲ ਹੱਲ ਕਰੋ।",
        ),
        given + "\n" + expr.split(",")[0]!,
      );
    }
    case 29:
    case 30:
    case 48:
    case 49:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 97:
    case 84: {
      const eq = id === 84 || id === 95 ? s.slice(3).split(",")[0]! : s.split(/: |\? |missing value in /).at(-1)!;
      return id === 96
        ? ask(
            say(
              "Which decimal completes the equation?",
              "कौन-सी दशमलव संख्या समीकरण को सही बनाती है?",
              "ਕਿਹੜੀ ਦਸ਼ਮਲਵ ਸੰਖਿਆ ਨਾਲ ਸਮੀਕਰਨ ਸਹੀ ਬਣਦਾ ਹੈ?",
            ),
            eq,
          )
        : solve(eq);
    }
    case 31:
    case 50:
    case 98: {
      if (s.includes("positive numbers")) {
        const vars = s.split("where ")[1]!.split(" are")[0]!.split(" and ");
        return ask(
          say(
            `If ${vars[0]} and ${vars[1]} are positive, which relation must hold?`,
            `यदि ${vars[0]} और ${vars[1]} धनात्मक हैं, तो कौन-सा संबंध हमेशा सही है?`,
            `ਜੇ ${vars[0]} ਅਤੇ ${vars[1]} ਧਨਾਤਮਕ ਹਨ ਤਾਂ ਕਿਹੜਾ ਸਬੰਧ ਹਮੇਸ਼ਾ ਸਹੀ ਹੈ?`,
          ),
          s.split(", where")[0]!.replace(" and B", "\nB"),
        );
      }
      return compare(
        s
          .replace(/^Compare /, "")
          .split(". ")[0]!
          .replace(/; B| and B/, "\nB"),
      );
    }
    case 32:
      return ask(
        say(
          "Which fraction gives the result in lowest terms?",
          "उत्तर का सरलतम भिन्न रूप कौन-सा है?",
          "ਉੱਤਰ ਨੂੰ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਕਿਹੜੀ ਭਿੰਨ ਦਰਸਾਉਂਦੀ ਹੈ?",
        ),
        s.slice(s.search(/[\d(]/)).split(" and ")[0]!,
      );
    case 51:
      return say(
        `If ${a} × ${b} = ${c}, what is the value of ${d} × ${f}?`,
        `यदि ${a} × ${b} = ${c} है, तो ${d} × ${f} का मान क्या है?`,
        `ਜੇ ${a} × ${b} = ${c} ਹੈ ਤਾਂ ${d} × ${f} ਦਾ ਮੁੱਲ ਕੀ ਹੈ?`,
      );
    case 59:
      return simplify(
        `\\(\\sqrt[${s.includes("fourth") ? 4 : s.includes("fifth") ? 5 : a}]{${numbers.at(-1)}}\\)`,
      );
    case 64:
      return simplify(a + "!");
    case 67:
      return ask(
        say(
          "Find the non-negative integer x.",
          "ऋणेतर पूर्णांक x ज्ञात कीजिए।",
          "x ਦਾ ਉਹ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਕੱਢੋ ਜੋ ਸਿਫ਼ਰ ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਹੋਵੇ।",
        ),
        `${a}^x = ${b}`,
      );
    case 68:
      return solve(
        `\\(\\sqrt${s.includes("cube") ? "[3]" : s.includes("fourth") ? "[4]" : ""}{\\square} = ${a}\\)`,
      );
    case 69:
      return compare(`A = ${a}^${b}\nB = ${root}`);
    case 85:
      return ask(
        say(
          "A student writes the following equality. What is the error?",
          "एक विद्यार्थी ने नीचे दी गई बराबरी लिखी। इसमें क्या गलती है?",
          "ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ਹੇਠ ਲਿਖੀ ਬਰਾਬਰੀ ਲਿਖੀ। ਇਸ ਵਿੱਚ ਕੀ ਗ਼ਲਤੀ ਹੈ?",
        ),
        `(${a} + ${b})/${c} = 1 + ${b}`,
      );
    case 90:
      return ask(
        say(
          "Which of the following steps would simplify the fractions before multiplying?",
          "गुणा को आसान बनाने के लिए पहले क्या करना चाहिए?",
          "ਗੁਣਾ ਸੌਖਾ ਬਣਾਉਣ ਲਈ ਪਹਿਲਾਂ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?",
        ),
        s.split(",")[0]!.replace("Before evaluating ", ""),
      );
    case 91: {
      const [x, y, result, original, reduced] = s.match(/\d+\/\d+/g)!;
      return say(
        `To find ${x} × ${y}, method A multiplies first to get ${result}. Method B reduces ${original} to ${reduced} before multiplying. Which statement is correct?`,
        `${x} × ${y} के लिए विधि A में पहले गुणा करने पर ${result} मिलता है। विधि B में पहले ${original} को ${reduced} लिखा जाता है और फिर गुणा किया जाता है। कौन-सा कथन सही है?`,
        `${x} × ${y} ਲਈ ਵਿਧੀ A ਵਿੱਚ ਪਹਿਲਾਂ ਗੁਣਾ ਕਰ ਕੇ ${result} ਮਿਲਦਾ ਹੈ। ਵਿਧੀ B ਵਿੱਚ ਪਹਿਲਾਂ ${original} ਨੂੰ ${reduced} ਲਿਖ ਕੇ ਫਿਰ ਗੁਣਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
      );
    }
    case 99:
      return ask(
        say(
          "Arrange A, B, C and D in ascending order.",
          "A, B, C और D को बढ़ते क्रम में रखिए।",
          "A, B, C ਅਤੇ D ਨੂੰ ਵਧਦੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।",
        ),
        s.split(": ")[1]!,
      );
    case 100:
      return ask(
        say(
          "Which fraction is equal to the following expression?",
          "कौन-सी भिन्न दिए गए व्यंजक के बराबर है?",
          "ਕਿਹੜੀ ਭਿੰਨ ਹੇਠਾਂ ਦਿੱਤੇ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ?",
        ),
        s.split("equivalent to ")[1]!,
      );
    case 101:
      return say(
        "Which of the following equalities is correct?",
        "इनमें से कौन-सी बराबरी सही है?",
        "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਬਰਾਬਰੀ ਸਹੀ ਹੈ?",
      );
    case 102:
      return ask(
        say("Find the value of x.", "x का मान ज्ञात कीजिए।", "x ਦਾ ਮੁੱਲ ਕੱਢੋ।"),
        s.split("makes ")[1]!.split(" exactly")[0]!,
      );
    case 103:
      return ask(
        say(
          "Which of statements I and II are true?",
          "कथन I और II में से कौन-सा या कौन-से सही हैं?",
          "ਕਥਨ I ਅਤੇ II ਵਿੱਚੋਂ ਕਿਹੜੇ ਸਹੀ ਹਨ?",
        ),
        s.slice(4).split(". Which")[0]!.replace(", consider: ", "\n").replace(". II.", "\nII."),
      );
    case 112:
      return ask(
        say(
          "An integer x lies between 1 and 6, inclusive. Which statements are sufficient to determine x?",
          "पूर्णांक x का मान 1 से 6 तक है। x का मान तय करने के लिए कौन-से कथन पर्याप्त हैं?",
          "ਪੂਰਨ ਅੰਕ x ਦਾ ਮੁੱਲ 1 ਤੋਂ 6 ਤੱਕ ਹੈ। x ਦਾ ਮੁੱਲ ਪਤਾ ਕਰਨ ਲਈ ਕਿਹੜੇ ਕਥਨ ਕਾਫ਼ੀ ਹਨ?",
        ),
        s
          .split(", ")[1]!
          .replace(/\. Can.*?Statement I: /, "\nI. ")
          .replace(". Statement II: ", "\nII. "),
      );
  }
  if (id === 109)
    return ask(
      say(
        "Find the missing positive integer.",
        "लुप्त धनात्मक पूर्णांक ज्ञात कीजिए।",
        "ਖਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਚੁਣੋ।",
      ),
      s.split(": ")[1]!.replace("?!", "(?)!"),
    );
  if (id >= 104 && id <= 111)
    return ask(
      say(
        "What number should replace the question mark?",
        "प्रश्नचिह्न की जगह कौन-सी संख्या आएगी?",
        "ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ ਦੀ ਥਾਂ ਕਿਹੜੀ ਸੰਖਿਆ ਆਵੇਗੀ?",
      ),
      s.split(": ")[1]!.replaceAll(" of ", " × "),
    );

  const unit = s.includes("thousand") ? "1000" : s.includes("hundred") ? "100" : s.includes("ten") ? "10" : "1";
  const nearest =
    unit === "1"
      ? say("nearest integer", "निकटतम पूर्णांक", "ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ")
      : say(
          unit === "10" ? "nearest ten" : unit === "100" ? "nearest hundred" : "nearest thousand",
          unit === "10" ? "निकटतम दहाई" : unit === "100" ? "निकटतम सैकड़े" : "निकटतम हज़ार",
          unit === "10" ? "ਨੇੜਲੀ ਦਹਾਈ" : unit === "100" ? "ਨੇੜਲੇ ਸੈਂਕੜੇ" : "ਨੇੜਲੇ ਹਜ਼ਾਰ",
        );
  const decimals = (places: string) =>
    say(
      places === "1" ? "one decimal place" : `${places} decimal places`,
      `दशमलव के बाद ${places} अंक`,
      `ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ${places} ਅੰਕ`,
    );
  const rounded = (v: string) =>
    say(`Round ${v} to the ${nearest}.`, `${v} को ${nearest} तक पूर्णांकित कीजिए।`, `${v} ਨੂੰ ${nearest} ਤੱਕ ਰਾਊਂਡ ਕਰੋ।`);
  const estimate = (expr: string) =>
    ask(
      say(
        `Round each number to the ${nearest} and estimate the result.`,
        `प्रत्येक संख्या को ${nearest} तक पूर्णांकित करके मान का अनुमान लगाइए।`,
        `ਹਰੇਕ ਸੰਖਿਆ ਨੂੰ ${nearest} ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ਮੁੱਲ ਦਾ ਅੰਦਾਜ਼ਾ ਲਾਓ।`,
      ),
      expr,
    );
  if (id >= 129 && id <= 138 && ![135, 137].includes(id)) {
    const expr = s.split("Estimate ")[1]!;
    if (id === 136 || id === 138) {
      const pair = id === 136 ? a : `${a}, ${b}`;
      const last = id === 136 ? c : d;
      return ask(
        say(
          `Estimate the value by rounding ${pair} and ${last} to the nearest ten.`,
          `${pair} और ${last} को निकटतम दहाई तक राउंड करके मान का अनुमान लगाइए।`,
          `${pair} ਅਤੇ ${last} ਨੂੰ ਨੇੜਲੀ ਦਹਾਈ ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ਮੁੱਲ ਦਾ ਅੰਦਾਜ਼ਾ ਲਾਓ।`,
        ),
        expr,
      );
    }
    return estimate(expr);
  }
  switch (id) {
    case 113:
      return rounded(a!);
    case 114:
      return say(
        `Which integer is nearest to ${a}?`,
        `${a} के सबसे निकट कौन-सा पूर्णांक है?`,
        `${a} ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਕਿਹੜਾ ਪੂਰਨ ਅੰਕ ਹੈ?`,
      );
    case 115:
    case 116:
    case 118: {
      const task = b
        ? say(
            `Round ${a} to ${decimals(b)}.`,
            `${a} को ${decimals(b)} तक पूर्णांकित कीजिए।`,
            `${a} ਨੂੰ ${decimals(b)} ਤੱਕ ਰਾਊਂਡ ਕਰੋ।`,
          )
        : rounded(a!);
      return id === 116
        ? task +
            say(
              " If the two values are equally close, choose the one farther from zero.",
              " दोनों मान समान दूरी पर हों तो शून्य से अधिक दूर वाला मान चुनिए।",
              " ਜੇ ਦੋਵੇਂ ਮੁੱਲ ਬਰਾਬਰ ਦੂਰੀ ’ਤੇ ਹੋਣ ਤਾਂ ਸਿਫ਼ਰ ਤੋਂ ਵੱਧ ਦੂਰ ਵਾਲਾ ਮੁੱਲ ਚੁਣੋ।",
            )
        : task;
    }
    case 117:
      return say(
        `When rounding ${a} to the ${nearest}, which digit determines whether to round up?`,
        `${a} को ${nearest} तक पूर्णांकित करते समय किस अंक से तय होता है कि मान बढ़ाना है या नहीं?`,
        `${a} ਨੂੰ ${nearest} ਤੱਕ ਰਾਊਂਡ ਕਰਨ ਵੇਲੇ ਕਿਹੜਾ ਅੰਕ ਵੇਖ ਕੇ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਮੁੱਲ ਵਧਾਉਣਾ ਹੈ ਜਾਂ ਨਹੀਂ?`,
      );
    case 119:
    case 121:
    case 122: {
      const what =
        id === 119
          ? say("Which range of integers", "किस सीमा के सभी पूर्णांकों", "ਕਿਸ ਹੱਦ ਵਿਚਲੇ ਸਾਰੇ ਪੂਰਨ ਅੰਕਾਂ")
          : id === 121
            ? say("Which is the smallest integer that", "किस सबसे छोटे पूर्णांक", "ਕਿਹੜੇ ਸਭ ਤੋਂ ਛੋਟੇ ਪੂਰਨ ਅੰਕ")
            : say("Which is the largest integer that", "किस सबसे बड़े पूर्णांक", "ਕਿਹੜੇ ਸਭ ਤੋਂ ਵੱਡੇ ਪੂਰਨ ਅੰਕ");
      return say(
        `${what} rounds to ${a} when rounded to the ${nearest}?`,
        `${what} को ${nearest} तक पूर्णांकित करने पर ${a} मिलता है?`,
        `${what} ਨੂੰ ${nearest} ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ ${a} ਮਿਲਦਾ ਹੈ?`,
      );
    }
    case 120:
      return say(
        `A positive number rounded to one decimal place is ${a}. What is the range of possible values?`,
        `एक धनात्मक संख्या को दशमलव के एक स्थान तक पूर्णांकित करने पर ${a} मिलता है। मूल संख्या किस सीमा में है?`,
        `ਇੱਕ ਧਨਾਤਮਕ ਸੰਖਿਆ ਨੂੰ ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ਇੱਕ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ ${a} ਮਿਲਦਾ ਹੈ। ਮੂਲ ਸੰਖਿਆ ਕਿਹੜੀ ਹੱਦ ਵਿੱਚ ਹੈ?`,
      );
    case 123: {
      const num = s.split(" ")[2]!,
        target = numbers.at(-1);
      return say(
        `${num} rounds to ${target} to the nearest hundred. Which digit can replace the box?`,
        `${num} को निकटतम सैकड़े तक पूर्णांकित करने पर ${target} मिलता है। खाने में कौन-सा अंक आ सकता है?`,
        `${num} ਨੂੰ ਨੇੜਲੇ ਸੈਂਕੜੇ ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ ${target} ਮਿਲਦਾ ਹੈ। ਖਾਲੀ ਥਾਂ ’ਤੇ ਕਿਹੜਾ ਅੰਕ ਆ ਸਕਦਾ ਹੈ?`,
      );
    }
    case 124:
    case 127:
      return id === 124
        ? say(
            `${a} is rounded to ${c}. What is the absolute error?`,
            `${a} को पूर्णांकित करने पर ${c} मिलता है। निरपेक्ष त्रुटि कितनी है?`,
            `${a} ਨੂੰ ਰਾਊਂਡ ਕਰ ਕੇ ${c} ਲਿਖਿਆ ਗਿਆ ਹੈ। ਅਸਲ ਮੁੱਲ ਨਾਲੋਂ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?`,
          )
        : say(
            `Rounding ${a} to the nearest multiple of ${b} gives ${c}. Express the absolute error as a fraction of ${a}.`,
            `${a} को ${b} के निकटतम गुणज तक पूर्णांकित करने पर ${c} मिलता है। निरपेक्ष त्रुटि मूल मान की कौन-सी भिन्न है?`,
            `${a} ਨੂੰ ${b} ਦੇ ਨੇੜਲੇ ਗੁਣਜ ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ${c} ਲਿਖਿਆ ਹੈ। ਦੋਵਾਂ ਦਾ ਫ਼ਰਕ ਮੂਲ ਮੁੱਲ ਦਾ ਕਿੰਨਾ ਹਿੱਸਾ ਹੈ?`,
          );
    case 125:
      return say(
        `A and B are obtained by rounding ${a} to one and two decimal places, respectively. Compare A and B.`,
        `${a} को दशमलव के एक स्थान तक पूर्णांकित करने पर A और दो स्थानों तक पूर्णांकित करने पर B मिलता है। A और B की तुलना कीजिए।`,
        `${a} ਨੂੰ ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ਇੱਕ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ A ਅਤੇ ਦੋ ਅੰਕਾਂ ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ B ਮਿਲਦਾ ਹੈ। A ਅਤੇ B ਦੀ ਤੁਲਨਾ ਕਰੋ।`,
      );
    case 126:
      return say(
        `A number rounded to ${b ? decimals(b) : "the " + nearest} is ${a}. What is the maximum possible absolute error?`,
        `एक संख्या को ${b ? decimals(b) : nearest} तक पूर्णांकित करने पर ${a} मिलता है। अधिकतम संभव निरपेक्ष त्रुटि कितनी है?`,
        `ਇੱਕ ਸੰਖਿਆ ਨੂੰ ${b ? decimals(b) : nearest} ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ ${a} ਮਿਲਦਾ ਹੈ। ਮੂਲ ਅਤੇ ਰਾਊਂਡ ਕੀਤੇ ਮੁੱਲ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨਾ ਫ਼ਰਕ ਹੋ ਸਕਦਾ ਹੈ?`,
      );
    case 128:
      return say(
        `The sum of ${a} and ${b} is to be rounded to the nearest integer. A student writes ${c} + ${d} = ${f}. Which statement is correct?`,
        `${a} और ${b} के योग को निकटतम पूर्णांक तक पूर्णांकित करना है। एक विद्यार्थी ${c} + ${d} = ${f} लिखता है। कौन-सा कथन सही है?`,
        `${a} ਅਤੇ ${b} ਦੇ ਜੋੜ ਨੂੰ ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰਨਾ ਹੈ। ਇੱਕ ਵਿਦਿਆਰਥੀ ${c} + ${d} = ${f} ਲਿਖਦਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
      );
    case 135:
      return say(
        `Which pair is obtained by rounding ${a} and ${b} to the ${nearest}?`,
        `${a} और ${b} को ${nearest} तक पूर्णांकित करने पर कौन-सा युग्म मिलता है?`,
        `${a} ਅਤੇ ${b} ਨੂੰ ${nearest} ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ ਕਿਹੜੀ ਜੋੜੀ ਮਿਲਦੀ ਹੈ?`,
      );
    case 137:
      return ask(
        say(
          `Round ${a} to the nearest multiple of ${b} and ${c} to the nearest ten. Estimate the result.`,
          `${a} को ${b} के निकटतम गुणज तक और ${c} को निकटतम दहाई तक पूर्णांकित करके अनुमान लगाइए।`,
          `${a} ਨੂੰ ${b} ਦੇ ਨੇੜਲੇ ਗੁਣਜ ਤੱਕ ਅਤੇ ${c} ਨੂੰ ਨੇੜਲੀ ਦਹਾਈ ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ਅੰਦਾਜ਼ਾ ਲਾਓ।`,
        ),
        s.split("Then estimate ")[1]!,
      );
    case 139:
    case 140:
      return ask(
        say(
          `Both numbers are rounded to the ${nearest}. What is the rounded value of the missing number?`,
          `दोनों संख्याओं को ${nearest} तक पूर्णांकित किया गया है। लुप्त संख्या का पूर्णांकित मान क्या है?`,
          `ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ${nearest} ਤੱਕ ਰਾਊਂਡ ਕੀਤਾ ਗਿਆ ਹੈ। ਖਾਲੀ ਥਾਂ ਵਾਲੀ ਸੰਖਿਆ ਦਾ ਰਾਊਂਡ ਕੀਤਾ ਮੁੱਲ ਕੀ ਹੈ?`,
        ),
        `${a} ${id === 139 ? "+" : "−"} □ ≈ ${b}`,
      );
    case 141:
      return ask(
        say(
          `After rounding each number to the ${nearest}, which option is closest to the result?`,
          `हर संख्या को ${nearest} तक पूर्णांकित करने के बाद प्राप्त मान के सबसे निकट कौन-सा विकल्प है?`,
          `ਹਰ ਸੰਖਿਆ ਨੂੰ ${nearest} ਤੱਕ ਰਾਊਂਡ ਕਰਨ ਮਗਰੋਂ ਮਿਲੇ ਮੁੱਲ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਕਿਹੜਾ ਵਿਕਲਪ ਹੈ?`,
        ),
        `${a} + ${b} − ${c}`,
      );
    case 142:
    case 143:
    case 161:
    case 162:
    case 195: {
      const op = ({ 142: "+", 143: "−", 161: "×", 162: "÷", 195: "+" } as Record<number, string>)[id];
      return say(
        `Positive numbers x and y round to ${a} and ${b}, respectively, to the ${nearest}. What is the exact range of x ${op} y?`,
        `धनात्मक संख्याओं x और y को ${nearest} तक पूर्णांकित करने पर क्रमशः ${a} और ${b} मिलते हैं। x ${op} y के सभी संभव मान किस सीमा में हैं?`,
        `ਧਨਾਤਮਕ ਸੰਖਿਆਵਾਂ x ਅਤੇ y ਨੂੰ ${nearest} ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ ਕ੍ਰਮਵਾਰ ${a} ਅਤੇ ${b} ਮਿਲਦੇ ਹਨ। x ${op} y ਦੇ ਸਾਰੇ ਸੰਭਵ ਮੁੱਲ ਕਿਹੜੀ ਹੱਦ ਵਿੱਚ ਹਨ?`,
      );
    }
    case 144:
    case 165: {
      const expr = `${a} ${id === 144 ? "+" : "×"} ${b}`;
      return say(
        `Round both numbers in ${expr} to the nearest ten. How does the estimate compare with the exact value?`,
        `${expr} में दोनों संख्याओं को निकटतम दहाई तक पूर्णांकित कीजिए। अनुमानित मान वास्तविक मान की तुलना में कैसा है?`,
        `${expr} ਵਿੱਚ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ਨੇੜਲੀ ਦਹਾਈ ਤੱਕ ਰਾਊਂਡ ਕਰੋ। ਅੰਦਾਜ਼ਨ ਮੁੱਲ ਅਸਲ ਮੁੱਲ ਤੋਂ ਵੱਧ ਹੈ ਜਾਂ ਘੱਟ?`,
      );
    }
    case 145:
    case 160:
      return ask(
        say(
          `Round each number to the ${nearest}, then compare A and B.`,
          `हर संख्या को ${nearest} तक पूर्णांकित करके A और B की तुलना कीजिए।`,
          `ਹਰ ਸੰਖਿਆ ਨੂੰ ${nearest} ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ A ਅਤੇ B ਦੀ ਤੁਲਨਾ ਕਰੋ।`,
        ),
        id === 145 ? `A = ${a} + ${b}\nB = ${c} + ${d}` : `A = ${a}/${b}\nB = ${c}/${d}`,
      );
    case 146:
      return say(
        `A student rounds each term of ${a} + ${b} to the nearest ten and writes ${c} + ${d} = ${f}. What is the error?`,
        `एक विद्यार्थी ${a} + ${b} के दोनों पदों को निकटतम दहाई तक पूर्णांकित करके ${c} + ${d} = ${f} लिखता है। गलती कहाँ है?`,
        `ਇੱਕ ਵਿਦਿਆਰਥੀ ${a} + ${b} ਦੇ ਦੋਵੇਂ ਪਦ ਨੇੜਲੀ ਦਹਾਈ ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ${c} + ${d} = ${f} ਲਿਖਦਾ ਹੈ। ਗ਼ਲਤੀ ਕਿੱਥੇ ਹੈ?`,
      );
    case 147:
    case 148:
    case 149:
    case 153:
      return estimate(id === 153 ? `(${a} × ${b}) ÷ ${c}` : `${a} ${id === 149 ? "÷" : "×"} ${b}`);
    case 150:
    case 151:
    case 156:
    case 159: {
      if (id === 159 && s.startsWith("Round")) return estimate(`${a} × ${b}`);
      const hint =
        id === 150
          ? `${a}% ≈ ${b}%, ${c} ≈ ${d}`
          : id === 151
            ? `${a} ≈ ${b}, ${c} ≈ ${d}`
            : `${b} ≈ ${a}, ${d} ≈ ${c}`;
      if (id === 151)
        return ask(
          say(
            `Approximately what percentage of ${c} is ${a}? Use the estimates below.`,
            `${a}, ${c} का लगभग कितना प्रतिशत है? दिए गए अनुमान लें।`,
            `${a} ਲਗਭਗ ${c} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ? ਦਿੱਤੇ ਅੰਦਾਜ਼ੇ ਵਰਤੋ।`,
          ),
          hint,
        );
      return ask(
        say(
          `Use ${hint} to estimate the following.`,
          `${hint} लेकर मान का अनुमान लगाइए।`,
          `${hint} ਲੈ ਕੇ ਮੁੱਲ ਦਾ ਅੰਦਾਜ਼ਾ ਲਾਓ।`,
        ),
        id === 150 ? `${a}% of ${c}` : id === 156 ? `${b} × 1/${d}` : `${b} ÷ ${d}`,
      );
    }
    case 152:
      return say(
        `Round ${a} to the nearest integer, then find ${b}% of the rounded value.`,
        `${a} को निकटतम पूर्णांक तक पूर्णांकित करके उसका ${b}% ज्ञात कीजिए।`,
        `${a} ਨੂੰ ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ਉਸ ਦਾ ${b}% ਕੱਢੋ।`,
      );
    case 154:
      return say(
        `Round both terms of ${a}:${b} to the nearest hundred. Express the new ratio in lowest terms.`,
        `${a}:${b} के दोनों पदों को निकटतम सैकड़े तक पूर्णांकित करके नया अनुपात सरलतम रूप में लिखिए।`,
        `${a}:${b} ਦੇ ਦੋਵੇਂ ਪਦ ਨੇੜਲੇ ਸੈਂਕੜੇ ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ਨਵਾਂ ਅਨੁਪਾਤ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।`,
      );
    case 155:
      return ask(
        say(
          `Round only ${a} and ${c} to the nearest ten. Give the result to one decimal place.`,
          `केवल ${a} और ${c} को निकटतम दहाई तक पूर्णांकित कीजिए। उत्तर दशमलव के एक स्थान तक दीजिए।`,
          `ਸਿਰਫ਼ ${a} ਅਤੇ ${c} ਨੂੰ ਨੇੜਲੀ ਦਹਾਈ ਤੱਕ ਰਾਊਂਡ ਕਰੋ। ਉੱਤਰ ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ਇੱਕ ਅੰਕ ਤੱਕ ਦਿਓ।`,
        ),
        `(${a} × ${b}) ÷ (${c} × ${d})`,
      );
    case 157:
    case 158:
      return ask(
        say(
          "Which rounded value completes this calculation?",
          "कौन-सा पूर्णांकित मान इस गणना को पूरा करता है?",
          "ਕਿਹੜਾ ਰਾਊਂਡ ਕੀਤਾ ਮੁੱਲ ਇਸ ਗਣਨਾ ਨੂੰ ਪੂਰਾ ਕਰਦਾ ਹੈ?",
        ),
        `${a} ${id === 157 ? "×" : "÷"} □ ≈ ${b}`,
      );
    case 163:
      return say(
        `A student estimates ${a} × ${c} as ${b} × ${d} = ${f}. What went wrong?`,
        `एक विद्यार्थी ${a} × ${c} का अनुमान ${b} × ${d} = ${f} लगाता है। गलती कहाँ है?`,
        `ਇੱਕ ਵਿਦਿਆਰਥੀ ${a} × ${c} ਦਾ ਅੰਦਾਜ਼ਾ ${b} × ${d} = ${f} ਲਾਉਂਦਾ ਹੈ। ਗ਼ਲਤੀ ਕਿੱਥੇ ਹੈ?`,
      );
    case 164:
      return say(
        `A student uses ${c}:${d} for ${a}:${b}. Which ratio follows the rule of rounding both terms to the nearest hundred?`,
        `एक विद्यार्थी ${a}:${b} की जगह ${c}:${d} लिखता है। दोनों पदों को निकटतम सैकड़े तक पूर्णांकित करने पर कौन-सा अनुपात मिलेगा?`,
        `ਇੱਕ ਵਿਦਿਆਰਥੀ ${a}:${b} ਦੀ ਥਾਂ ${c}:${d} ਲਿਖਦਾ ਹੈ। ਦੋਵੇਂ ਪਦ ਨੇੜਲੇ ਸੈਂਕੜੇ ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ ਕਿਹੜਾ ਅਨੁਪਾਤ ਮਿਲੇਗਾ?`,
      );
  }

  switch (id) {
    case 166:
    case 167:
    case 168:
      return say(
        `Which two consecutive integers lie on either side of ${root}?`,
        `वे दो लगातार पूर्णांक चुनिए जिनके बीच ${root} स्थित है।`,
        `ਉਹ ਦੋ ਲਗਾਤਾਰ ਪੂਰਨ ਅੰਕ ਚੁਣੋ ਜਿਨ੍ਹਾਂ ਵਿਚਕਾਰ ${root} ਦਾ ਮੁੱਲ ਆਉਂਦਾ ਹੈ।`,
      );
    case 169:
    case 170:
      return say(
        `Which integer is closest to ${root}?`,
        `${root} के सबसे निकट कौन-सा पूर्णांक है?`,
        `${root} ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਕਿਹੜਾ ਪੂਰਨ ਅੰਕ ਹੈ?`,
      );
    case 171:
      return s.includes("greatest")
        ? say(
            `Find the largest integer strictly below ${root}.`,
            `${root} से कम सभी पूर्णांकों में सबसे बड़ा कौन-सा है?`,
            `${root} ਤੋਂ ਘੱਟ ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਵੱਡਾ ਚੁਣੋ।`,
          )
        : say(
            `Find the smallest integer strictly above ${root}.`,
            `${root} से अधिक सभी पूर्णांकों में सबसे छोटा कौन-सा है?`,
            `${root} ਤੋਂ ਵੱਧ ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਛੋਟਾ ਚੁਣੋ।`,
          );
    case 172:
    case 180:
    case 174:
      return ask(
        say(
          `Round ${a} to the nearest integer before estimating the following.`,
          `पहले ${a} को निकटतम पूर्णांक तक पूर्णांकित करें। फिर दिए गए मान का अनुमान लगाएँ।`,
          `ਪਹਿਲਾਂ ${a} ਨੂੰ ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰੋ। ਫਿਰ ਹੇਠਾਂ ਦਿੱਤੇ ਮੁੱਲ ਦਾ ਅੰਦਾਜ਼ਾ ਲਾਓ।`,
        ),
        id === 174 ? `\\(\\frac{1}{${a}}\\)` : `(${a})${s.endsWith("³") ? "³" : "²"}`,
      );
    case 173:
      return ask(
        say(
          `Round ${a}% to the nearest multiple of 10% before estimating the following.`,
          `पहले ${a}% को 10% के निकटतम गुणज तक पूर्णांकित करके अनुमान लगाइए।`,
          `ਪਹਿਲਾਂ ${a}% ਨੂੰ 10% ਦੇ ਨੇੜਲੇ ਗੁਣਜ ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ਅੰਦਾਜ਼ਾ ਲਾਓ।`,
        ),
        `(${a}/100)${s.endsWith("³") ? "³" : "²"}`,
      );
    case 175:
    case 176:
      return ask(
        say(
          "Round each square root to the nearest integer and estimate the result.",
          "दोनों वर्गमूलों को निकटतम पूर्णांक तक पूर्णांकित करके मान का अनुमान लगाइए।",
          "ਦੋਵੇਂ ਵਰਗਮੂਲ ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰ ਕੇ ਅੰਦਾਜ਼ਾ ਲਾਓ।",
        ),
        root,
      );
    case 177:
    case 181:
      return ask(
        say(
          `Round ${root} and ${b} to the nearest integers. `,
          `${root} और ${b} को निकटतम पूर्णांक तक पूर्णांकित कीजिए। `,
          `${root} ਅਤੇ ${b} ਨੂੰ ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰੋ। `,
        ) +
          (id === 177
            ? say("Estimate the sum.", "योग का अनुमान लगाइए।", "ਜੋੜ ਦਾ ਅੰਦਾਜ਼ਾ ਲਾਓ।")
            : say("Compare A and B.", "A और B की तुलना कीजिए।", "A ਅਤੇ B ਦੀ ਤੁਲਨਾ ਕਰੋ।")),
        id === 177 ? `${root} + (${b})²` : `A = ${root}\nB = (${b})²`,
      );
    case 178:
      return say(
        `Which number ${s.includes("above") ? "greater" : "less"} than ${a} has its square root closest to ${b}?`,
        `${a} से ${s.includes("above") ? "बड़ी" : "छोटी"} किस संख्या का वर्गमूल ${b} के सबसे निकट है?`,
        `${a} ਤੋਂ ${s.includes("above") ? "ਵੱਡੀ" : "ਛੋਟੀ"} ਕਿਹੜੀ ਸੰਖਿਆ ਦਾ ਵਰਗਮੂਲ ${b} ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਹੈ?`,
      );
    case 179: {
      const expr = `x = n ${s.includes("less than") ? "−" : "+"} ${a}, n${s.includes("cubing") ? "³" : "²"} = ${b}`;
      return ask(
        say(
          "Rounding x to the nearest integer gives n. Which value of x is possible?",
          "x को निकटतम पूर्णांक तक पूर्णांकित करने पर n मिलता है। x का कौन-सा मान संभव है?",
          "x ਨੂੰ ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ n ਮਿਲਦਾ ਹੈ। x ਦਾ ਕਿਹੜਾ ਮੁੱਲ ਸੰਭਵ ਹੈ?",
        ),
        expr,
      );
    }
    case 182:
      return say(
        `A student rounds ${root} to ${b}. What is the correct nearest integer?`,
        `एक विद्यार्थी ने ${root} को पूर्णांकित करके ${b} लिखा। सही निकटतम पूर्णांक क्या है?`,
        `ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ${root} ਨੂੰ ਰਾਊਂਡ ਕਰ ਕੇ ${b} ਲਿਖਿਆ। ਸਹੀ ਨੇੜਲਾ ਪੂਰਨ ਅੰਕ ਕਿਹੜਾ ਹੈ?`,
      );
    case 185:
      return say(
        `What is ${a} rounded to ${b} significant figures?`,
        `${a} को ${b} सार्थक अंकों तक लिखने पर क्या मान मिलेगा?`,
        `${a} ਨੂੰ ${b} ਸਾਰਥਕ ਅੰਕਾਂ ਤੱਕ ਲਿਖਣ ’ਤੇ ਕੀ ਮੁੱਲ ਮਿਲੇਗਾ?`,
      );
    case 186:
      return say(
        `Using ${root}, estimate ${roots[1]} to two decimal places.`,
        `${root} का प्रयोग करके ${roots[1]} का मान दशमलव के दो स्थानों तक ज्ञात कीजिए।`,
        `${root} ਦੀ ਵਰਤੋਂ ਕਰ ਕੇ ${roots[1]} ਦਾ ਅੰਦਾਜ਼ਨ ਮੁੱਲ ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ਦੋ ਅੰਕਾਂ ਤੱਕ ਕੱਢੋ।`,
      );
    case 187:
    case 188:
    case 190:
      return ask(
        say(
          "Which option is closest to the value of this expression?",
          "इस व्यंजक के मान के सबसे निकट कौन-सा विकल्प है?",
          "ਹੇਠਾਂ ਦਿੱਤੇ ਮੁੱਲ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਕਿਹੜਾ ਵਿਕਲਪ ਹੈ?",
        ),
        root,
      );
    case 189:
      return say(
        `Which multiple of ${numbers.at(-1)} is closest to ${root}?`,
        `${numbers.at(-1)} का कौन-सा गुणज ${root} के सबसे निकट है?`,
        `${numbers.at(-1)} ਦਾ ਕਿਹੜਾ ਗੁਣਜ ${root} ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਹੈ?`,
      );
    case 191:
    case 192:
      return say(
        `The exact value is ${a} and the estimate is ${b}. What is the ${id === 191 ? "absolute" : "percentage"} error?`,
        `वास्तविक मान ${a} है और अनुमानित मान ${b} है। ${id === 191 ? "निरपेक्ष" : "प्रतिशत"} त्रुटि कितनी है?`,
        `ਅਸਲ ਮੁੱਲ ${a} ਹੈ ਤੇ ਅੰਦਾਜ਼ਨ ਮੁੱਲ ${b} ਹੈ। ${id === 191 ? "ਦੋਵਾਂ ਦਾ ਫ਼ਰਕ ਕਿੰਨਾ ਹੈ" : "ਪ੍ਰਤੀਸ਼ਤ ਗ਼ਲਤੀ ਕਿੰਨੀ ਹੈ"}?`,
      );
    case 193:
      return say(
        `A student estimates ${root} as ${c} × ${d} = ${f}. How does the estimate compare with the exact product?`,
        `${root} का अनुमान ${c} × ${d} = ${f} लगाया गया है। यह वास्तविक गुणनफल की तुलना में कैसा है?`,
        `${root} ਦਾ ਅੰਦਾਜ਼ਾ ${c} × ${d} = ${f} ਲਾਇਆ ਗਿਆ ਹੈ। ਇਹ ਅਸਲ ਗੁਣਨਫਲ ਤੋਂ ਵੱਧ ਹੈ, ਘੱਟ ਹੈ ਜਾਂ ਬਰਾਬਰ ਹੈ?`,
      );
    case 194:
      return say(
        `Two estimates of ${a} are ${b} and ${c}. Which is more accurate?`,
        `${a} के दो अनुमान ${b} और ${c} हैं। कौन-सा अनुमान अधिक सटीक है?`,
        `${a} ਦੇ ਦੋ ਅੰਦਾਜ਼ੇ ${b} ਅਤੇ ${c} ਹਨ। ਕਿਹੜਾ ਅੰਦਾਜ਼ਾ ਵੱਧ ਸਹੀ ਹੈ?`,
      );
    case 196:
      return say(
        `Which value differs from ${a} by at most ${b}?`,
        `किस विकल्प का ${a} से अंतर अधिकतम ${b} है?`,
        `ਕਿਹੜੇ ਵਿਕਲਪ ਦਾ ${a} ਤੋਂ ਫ਼ਰਕ ${b} ਜਾਂ ਇਸ ਤੋਂ ਘੱਟ ਹੈ?`,
      );
    case 197:
      return say(
        `A number lies between ${a} and ${b}. Which option is always closest to it?`,
        `एक संख्या ${a} और ${b} के बीच है। कौन-सा विकल्प हमेशा उसके सबसे निकट होगा?`,
        `ਇੱਕ ਸੰਖਿਆ ${a} ਅਤੇ ${b} ਦੇ ਵਿਚਕਾਰ ਹੈ। ਕਿਹੜਾ ਵਿਕਲਪ ਹਮੇਸ਼ਾ ਉਸ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਹੋਵੇਗਾ?`,
      );
    case 198:
      return say(
        `A number lies between ${a} and ${b}. Can we tell whether ${c} or ${d} is closer to it?`,
        `एक संख्या ${a} और ${b} के बीच है। क्या तय किया जा सकता है कि ${c} और ${d} में से कौन उसके अधिक निकट है?`,
        `ਇੱਕ ਸੰਖਿਆ ${a} ਅਤੇ ${b} ਵਿਚਕਾਰ ਹੈ। ਕੀ ਪਤਾ ਲੱਗ ਸਕਦਾ ਹੈ ਕਿ ${c} ਅਤੇ ${d} ਵਿੱਚੋਂ ਕਿਹੜੀ ਸੰਖਿਆ ਉਸ ਦੇ ਵੱਧ ਨੇੜੇ ਹੈ?`,
      );
    case 207:
      return say(
        `Which integer can replace ? so that ${root} differs from ${c} by at most ${b}?`,
        `प्रश्नचिह्न की जगह कौन-सा पूर्णांक रखने पर ${root} और ${c} का अंतर ${b} से अधिक नहीं होगा?`,
        `ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ ਦੀ ਥਾਂ ਕਿਹੜਾ ਪੂਰਨ ਅੰਕ ਰੱਖਣ ’ਤੇ ${root} ਅਤੇ ${c} ਦਾ ਫ਼ਰਕ ${b} ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋਵੇਗਾ?`,
      );
    case 208:
    case 209:
      return ask(
        id === 208
          ? say(
              "How many integers satisfy this inequality?",
              "कितने पूर्णांक इस असमिका को संतुष्ट करते हैं?",
              "ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ ਇਸ ਸ਼ਰਤ ਨੂੰ ਪੂਰਾ ਕਰਦੇ ਹਨ?",
            )
          : say(
              "Does this inequality have one integer solution, several or none?",
              "इस असमिका का एक पूर्णांक हल है, अनेक हैं या कोई नहीं है?",
              "ਕੀ ਇਸ ਸ਼ਰਤ ਨੂੰ ਇੱਕ ਪੂਰਨ ਅੰਕ ਪੂਰਾ ਕਰਦਾ ਹੈ, ਕਈ ਜਾਂ ਕੋਈ ਵੀ ਨਹੀਂ?",
            ),
        root.replace("?", "x"),
      );
    case 210:
      return say(
        `A positive number x is rounded to the nearest integer n. If ${a}n + ${b} = ${c}, what is the range of x?`,
        `धनात्मक संख्या x को निकटतम पूर्णांक तक पूर्णांकित करने पर n मिलता है। यदि ${a}n + ${b} = ${c} है, तो x किस सीमा में है?`,
        `ਧਨਾਤਮਕ ਸੰਖਿਆ x ਨੂੰ ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰਨ ’ਤੇ n ਮਿਲਦਾ ਹੈ। ਜੇ ${a}n + ${b} = ${c} ਹੈ ਤਾਂ x ਕਿਹੜੀ ਹੱਦ ਵਿੱਚ ਹੈ?`,
      );
    case 220:
      return s.includes("smallest")
        ? say("Which fraction is the smallest?", "सबसे छोटी भिन्न कौन-सी है?", "ਸਭ ਤੋਂ ਛੋਟੀ ਭਿੰਨ ਕਿਹੜੀ ਹੈ?")
        : say("Which fraction is the largest?", "सबसे बड़ी भिन्न कौन-सी है?", "ਸਭ ਤੋਂ ਵੱਡੀ ਭਿੰਨ ਕਿਹੜੀ ਹੈ?");
  }
  if ((id >= 199 && id <= 206) || id === 211 || (id >= 221 && id <= 224)) {
    const instruction =
      id < 221
        ? say(
            "Round each decimal to the nearest integer. ",
            "हर दशमलव संख्या को निकटतम पूर्णांक तक पूर्णांकित कीजिए। ",
            "ਹਰ ਦਸ਼ਮਲਵ ਸੰਖਿਆ ਨੂੰ ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ ਤੱਕ ਰਾਊਂਡ ਕਰੋ। ",
          )
        : "";
    const prompt =
      id === 202
        ? say(
            "Which positive number approximately replaces the question mark?",
            "प्रश्नचिह्न की जगह लगभग कौन-सी धनात्मक संख्या आएगी?",
            "ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ ਦੀ ਥਾਂ ਲਗਭਗ ਕਿਹੜੀ ਧਨਾਤਮਕ ਸੰਖਿਆ ਆਵੇਗੀ?",
          )
        : id === 205
          ? say(
              "Find the missing percentage, approximately.",
              "लुप्त प्रतिशत का अनुमान लगाइए।",
              "ਖਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਅੰਦਾਜ਼ਾ ਲਾਓ।",
            )
          : say(
              "Approximately what number should replace the question mark?",
              "प्रश्नचिह्न की जगह लगभग कौन-सी संख्या आएगी?",
              "ਖਾਲੀ ਥਾਂ ’ਤੇ ਲਗਭਗ ਕਿਹੜੀ ਸੰਖਿਆ ਆਵੇਗੀ?",
            );
    return ask(
      instruction + prompt,
      id >= 221 ? source.split("\n")[1]! : id === 205 ? root.replace("?\\%", "?") : root,
    );
  }
  throw new Error("Missing SAP stem for " + id);
}
