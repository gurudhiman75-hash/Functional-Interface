type Language = "en" | "hi" | "pa";
type Item = {
  questionLanguageId: string;
  stem: string;
  answer: string;
  stateKey?: string;
  mathematicalFingerprint?: string;
  sourceVariantId?: string | null;
  explanation: {
    lines?: readonly string[];
    visibleLines?: readonly string[];
    answerLine?: string;
  };
};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const frac = (a: number, b: number) => {
  const g = gcd(a, b);
  return b === g ? String(a / g) : `\\frac{${a / g}}{${b / g}}`;
};
const math = (s: string) =>
  `\\(${s.replaceAll("×", "\\times ").replaceAll("÷", "\\div ")}\\)`;
const decimal = (x: number) => Number(x.toFixed(6));
const cleanStem = (stem: string) =>
  stem
    .replace(
      /^(?:During an equal-replacement process, |For a repeated-replacement calculation, |In a competitive-exam vessel problem, |A student records the following operation: |Consider this repeated remove-and-refill process: |A storekeeper records this process: |During a solution-(?:strength|concentration) check, )/u,
      "",
    )
    .replace(/^[a-z]/u, (x) => x.toUpperCase())
    .replace(
      "of a well-mixed vessel is removed",
      "of the liquid in a well-mixed vessel is removed",
    )
    .replace(/(litres of the original [^.]+?) remains\./u, "$1 remain.")
    .replace(
      /(litres) milk is added to B/u,
      "$1 of milk are transferred from A to B",
    )
    .replace(
      /A quantity of (\d+x litres) are transferred/u,
      "$1 are transferred",
    )
    .replace(
      "What is the return quantity?",
      "How much of the mixture is poured back into A?",
    )
    .replace("of an unknown-valued ", "of ")
    .replace(
      "What one-item operation is needed",
      "What single change is needed",
    )
    .replace("the adulterated mixture", "the mixture")
    .replace("an adulterated milk mixture", "a mixture of milk and water")
    .replace("What is the final average price", "What is the average price")
    .replace("A first-stage mixture contains", "A mixture contains")
    .replace("A vessel has a total quantity of", "A vessel holds")
    .replace("In each operation,", "Each time,");

export function refineMixture<T extends Item>(item: T, language: Language): T {
  const id = Number(item.questionLanguageId.slice(-3));
  const t = (en: string, hi: string, pa: string) =>
    language === "en" ? en : language === "hi" ? hi : pa;
  const e = item.explanation;
  const original = e.lines ?? e.visibleLines;
  if (!original?.length) return item;
  const title = t("Simple Method", "सरल विधि", "ਸੌਖਾ ਤਰੀਕਾ");
  const answer = t("Answer", "उत्तर", "ਉੱਤਰ") + ": " + item.answer;
  const row = (label: string, s: string) => label + " — " + math(s);
  const stem = language === "en" ? cleanStem(item.stem) : item.stem;
  function deliver(lines: string[], question = stem): T {
    lines = lines.map((line) =>
      line.startsWith("[[EXAMTREE_")
        ? line
        : line.replace(/(?<![\d.])1([xy])\b/g, "$1"),
    );
    const explanation = {
      ...e,
      ...(e.lines ? { lines } : {}),
      ...(e.visibleLines
        ? { visibleLines: lines.filter((l) => l !== e.answerLine) }
        : {}),
    };
    return { ...item, stem: question, explanation };
  }
  const worked = (steps: string[], question = stem) =>
    deliver([title, ...steps, answer], question);
  const introduce = (why: string) => {
    const lines = original.map((line) =>
      id === 37 && language === "en"
        ? line
            .replace(
              "Strict threshold for the original component:",
              "Half the starting amount is",
            )
            .replace(
              "Therefore the first strict crossing occurs at operation ",
              "So the first time less than half remains is after operation ",
            )
        : line,
    );
    const index =
      lines[0] === title || /^(Method 1|विधि 1|ਤਰੀਕਾ 1)/u.test(lines[0]!)
        ? 1
        : 0;
    lines.splice(index, 0, why);
    return deliver(lines);
  };
  const key = item.stateKey ?? "";
  const parts = (item.mathematicalFingerprint ?? "").split("|");
  if (id === 31 || id === 36) {
    // The release supplies exact ratios. Recover a one-round fraction from the
    // observed result, independently checking it against the selected answer.
    const [given, count, result] = parts.slice(-4);
    if (!given || !count || !result) return item;
    const n = Number(count),
      v = Number(given);
    const [a, b] = result.split(id === 31 ? "/" : ":").map(Number);
    if (!a || !b || !Number.isSafeInteger(v) || !Number.isSafeInteger(n))
      return item;
    const den = id === 31 ? b * v : a + b;
    const g = gcd(a, den),
      top = Math.round((a / g) ** (1 / n)),
      bottom = Math.round((den / g) ** (1 / n));
    if (top ** n !== a / g || bottom ** n !== den / g || bottom <= top)
      return item;
    const resultValue =
      id === 31 ? (v * (bottom - top)) / bottom : (v * bottom) / (bottom - top);
    if (!item.answer.startsWith(String(resultValue) + " ")) return item;
    const kept = frac(top, bottom),
      removed = frac(bottom - top, bottom);
    return worked([
      t(
        "Mixing spreads the original liquid evenly. Each time we draw out the same volume, we remove the same fraction of what is left of the original liquid.",
        "अच्छी तरह मिलाने पर हर बार उतनी ही मात्रा निकालने से बचे हुए मूल तरल का एक ही अंश निकलता है।",
        "ਚੰਗੀ ਤਰ੍ਹਾਂ ਰਲਾਉਣ ਮਗਰੋਂ ਹਰ ਵਾਰ ਇੱਕੋ ਮਾਤਰਾ ਕੱਢਣ ਨਾਲ ਬਚੇ ਹੋਏ ਪਹਿਲੇ ਤਰਲ ਦਾ ਇੱਕੋ ਹਿੱਸਾ ਨਿਕਲਦਾ ਹੈ।",
      ),
      row(
        t(
          "Fraction of the original liquid left at the end",
          "अंत में बचा मूल तरल का हिस्सा",
          "ਅਖ਼ੀਰ ਵਿੱਚ ਬਚੇ ਪਹਿਲੇ ਤਰਲ ਦਾ ਹਿੱਸਾ",
        ),
        id === 31
          ? `${frac(a, b)} ÷ ${v} = ${frac(a, den)}`
          : `\\frac{${a}}{${a}+${b}} = ${frac(a, den)}`,
      ),
      t(
        `The same fraction is multiplied ${n} times. Write the numerator and denominator as powers.`,
        `एक ही भिन्न से ${n} बार गुणा हुआ है। अंश और हर को घात के रूप में लिखें।`,
        `ਇੱਕੋ ਭਿੰਨ ਨਾਲ ${n} ਵਾਰ ਗੁਣਾ ਹੋਇਆ ਹੈ। ਅੰਸ਼ ਤੇ ਹਰ ਨੂੰ ਘਾਤ ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।`,
      ),
      math(
        `${frac(a, den)}=\\frac{${top}^{${n}}}{${bottom}^{${n}}}=\\left(${kept}\\right)^{${n}}`,
      ),
      row(
        t(
          "Fraction drawn out each time",
          "हर बार निकाला गया अंश",
          "ਹਰ ਵਾਰ ਕੱਢਿਆ ਹਿੱਸਾ",
        ),
        `1-${kept} = ${removed}`,
      ),
      id === 31
        ? row(
            t("Volume drawn out", "निकाली गई मात्रा", "ਕੱਢੀ ਮਾਤਰਾ"),
            `${v} × ${removed} = ${resultValue}`,
          )
        : row(
            t(
              `${v} litres is this fraction of the full vessel, so divide to find its capacity`,
              `${v} लीटर पूरी क्षमता का इतना हिस्सा है। पूरी क्षमता के लिए भाग दें`,
              `${v} ਲੀਟਰ ਪੂਰੀ ਸਮਰੱਥਾ ਦਾ ਇੰਨਾ ਹਿੱਸਾ ਹੈ। ਪੂਰੀ ਸਮਰੱਥਾ ਲਈ ਭਾਗ ਦਿਓ`,
            ),
            `${v} ÷ ${removed} = ${resultValue}`,
          ),
    ]);
  }
  if (id === 62) {
    const found = /^A:(\d+):(\d+)\|B:(\d+):(\d+)\|X:/.exec(key);
    if (!found) return item;
    const a = Number(found[1]),
      b = Number(found[3]);
    if (found[2] === found[4]) return item;
    return worked([
      t(
        "Let x litres move each way. Both vessels keep their original volumes.",
        "दोनों बर्तनों से x लीटर की अदला-बदली मानें। दोनों की कुल मात्रा पहले जितनी ही रहेगी।",
        "ਮੰਨੋ ਦੋਵਾਂ ਭਾਂਡਿਆਂ ਵਿੱਚੋਂ x ਲੀਟਰ ਦੀ ਅਦਲਾ-ਬਦਲੀ ਹੁੰਦੀ ਹੈ। ਦੋਵਾਂ ਦੀ ਕੁੱਲ ਮਾਤਰਾ ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੀ ਰਹੇਗੀ।",
      ),
      t(
        "The original mixtures have different strengths. For the final strengths to match, the share coming from B must be the same in both vessels.",
        "शुरू में दोनों मिश्रणों में प्रतिशत अलग हैं। अंत में प्रतिशत बराबर करने के लिए दोनों में B के मूल मिश्रण का हिस्सा बराबर होना चाहिए।",
        "ਸ਼ੁਰੂ ਵਿੱਚ ਦੋਵਾਂ ਮਿਸ਼ਰਣਾਂ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਖਰੇ ਹਨ। ਅਖ਼ੀਰ ਵਿੱਚ ਪ੍ਰਤੀਸ਼ਤ ਬਰਾਬਰ ਕਰਨ ਲਈ ਦੋਵਾਂ ਵਿੱਚ B ਦੇ ਪਹਿਲੇ ਮਿਸ਼ਰਣ ਦਾ ਹਿੱਸਾ ਬਰਾਬਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",
      ),
      t(
        `A receives x litres from B, while B keeps ${b} − x litres of its own mixture.`,
        `A में B से x लीटर आए और B में उसके अपने मिश्रण के ${b} − x लीटर बचे।`,
        `A ਵਿੱਚ B ਤੋਂ x ਲੀਟਰ ਆਏ ਤੇ B ਵਿੱਚ ਉਸ ਦੇ ਆਪਣੇ ਮਿਸ਼ਰਣ ਦੇ ${b} − x ਲੀਟਰ ਬਚੇ।`,
      ),
      math(`\\frac{x}{${a}}=\\frac{${b}-x}{${b}}`),
      math(`${b}x=${a * b}-${a}x`),
      math(
        `${a + b}x=${a * b}\\quad x=${a * b} ÷ ${a + b}=${frac(a * b, a + b)}`,
      ),
    ]);
  }
  if (id === 65) {
    const match =
      /^A:(\d+)\/1:\d+\/1\|B:(\d+)\/1:0\/1::T:A>B:(\d+)\/1\|T:B>A:(\d+)\/(\d+)$/.exec(
        key,
      );
    if (!match) return item;
    const a = +match[1]!,
      b = +match[2]!,
      x = +match[3]!,
      n = +match[4]!,
      d = +match[5]!,
      vol = x + b;
    const volume =
      d === 1
        ? String(n)
        : math(
            (n >= d ? Math.floor(n / d) + String.raw`\,` : "") + frac(n % d, d),
          );
    const question = t(
      `Vessel A contains ${a} litres of milk and vessel B contains ${b} litres of water. From A, ${x} litres of milk are poured into B. After thorough mixing, ${volume} litres of the mixture are poured back into A. What is the ratio of the milk left in A to the water left in B?`,
      `बर्तन A में ${a} लीटर दूध और बर्तन B में ${b} लीटर पानी है। A से ${x} लीटर दूध B में डालकर अच्छी तरह मिलाया जाता है। फिर B से ${volume} लीटर मिश्रण A में वापस डाला जाता है। अब A में दूध और B में पानी की मात्राओं का अनुपात क्या है?`,
      `ਭਾਂਡੇ A ਵਿੱਚ ${a} ਲੀਟਰ ਦੁੱਧ ਅਤੇ ਭਾਂਡੇ B ਵਿੱਚ ${b} ਲੀਟਰ ਪਾਣੀ ਹੈ। A ਵਿੱਚੋਂ ${x} ਲੀਟਰ ਦੁੱਧ B ਵਿੱਚ ਪਾ ਕੇ ਚੰਗੀ ਤਰ੍ਹਾਂ ਰਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਫਿਰ B ਵਿੱਚੋਂ ${volume} ਲੀਟਰ ਮਿਸ਼ਰਣ A ਵਿੱਚ ਵਾਪਸ ਪਾਇਆ ਜਾਂਦਾ ਹੈ। ਹੁਣ A ਵਿਚਲੇ ਦੁੱਧ ਤੇ B ਵਿਚਲੇ ਪਾਣੀ ਦੀਆਂ ਮਾਤਰਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    );
    const milk = n * x,
      water = n * b,
      den = d * vol;
    const leftA = (a - x) * den + milk,
      leftB = b * den - water;
    const required = item.answer.match(/\d+/g);
    if (
      !required ||
      leftA * Number(required[1]) !== leftB * Number(required[0])
    )
      return item;
    return worked(
      [
        t(
          `After the first transfer, A has ${a} − ${x} = ${a - x} litres of milk. B has ${x} litres of milk and ${b} litres of water.`,
          `पहली बार दूध डालने पर A में ${a} − ${x} = ${a - x} लीटर दूध बचा। B में ${x} लीटर दूध और ${b} लीटर पानी है।`,
          `ਪਹਿਲੀ ਵਾਰ ਦੁੱਧ ਪਾਉਣ ਮਗਰੋਂ A ਵਿੱਚ ${a} − ${x} = ${a - x} ਲੀਟਰ ਦੁੱਧ ਬਚਿਆ। B ਵਿੱਚ ${x} ਲੀਟਰ ਦੁੱਧ ਤੇ ${b} ਲੀਟਰ ਪਾਣੀ ਹੈ।`,
        ),
        t(
          `The mixture poured back has the same milk-to-water ratio as the ${vol} litres in B.`,
          `वापस डाले गए मिश्रण में दूध और पानी का अनुपात वही है जो B के ${vol} लीटर में है।`,
          `ਵਾਪਸ ਪਾਏ ਮਿਸ਼ਰਣ ਵਿੱਚ ਦੁੱਧ ਤੇ ਪਾਣੀ ਦਾ ਅਨੁਪਾਤ ਉਹੀ ਹੈ ਜੋ B ਦੇ ${vol} ਲੀਟਰ ਵਿੱਚ ਹੈ।`,
        ),
        row(
          t("Milk returned to A", "A में वापस आया दूध", "A ਵਿੱਚ ਵਾਪਸ ਆਇਆ ਦੁੱਧ"),
          `${frac(n, d)} × ${frac(x, vol)} = ${frac(milk, den)}`,
        ),
        row(
          t("Water returned to A", "A में वापस आया पानी", "A ਵਿੱਚ ਵਾਪਸ ਆਇਆ ਪਾਣੀ"),
          `${frac(n, d)} × ${frac(b, vol)} = ${frac(water, den)}`,
        ),
        row(
          t("Milk now in A", "अब A में दूध", "ਹੁਣ A ਵਿੱਚ ਦੁੱਧ"),
          `${a - x} + ${frac(milk, den)} = ${frac(leftA, den)}`,
        ),
        row(
          t("Water left in B", "B में बचा पानी", "B ਵਿੱਚ ਬਚਿਆ ਪਾਣੀ"),
          `${b} - ${frac(water, den)} = ${frac(leftB, den)}`,
        ),
        row(
          t(
            "Milk in A to water in B",
            "A के दूध और B के पानी का अनुपात",
            "A ਦੇ ਦੁੱਧ ਤੇ B ਦੇ ਪਾਣੀ ਦਾ ਅਨੁਪਾਤ",
          ),
          `${frac(leftA, den)}:${frac(leftB, den)}${leftA % den === 0 && leftB % den === 0 && gcd(leftA / den, leftB / den) === 1 ? "" : " = " + item.answer}`,
        ),
      ],
      question,
    );
  }
  if (id === 66 || id === 67) {
    // Read the ratio given in the question. The last field in stateKey is the
    // hidden solution, never a premise for a learner-facing calculation.
    const target = stem.match(/(\d+)\s*:\s*(\d+)/);
    if (!target) return item;
    const a = Number(target[1]),
      b = Number(target[2]),
      [v = 0, x = 0, y = 0] = key.split(":").map(Number);
    if (!a || !b || !v || !x) return item;
    if (id === 67) {
      const sent = (v * b) / a,
        unit = sent / x,
        transfer = y * unit,
        lost = (transfer * b) / (a + b);
      if (
        !Number.isInteger(unit) ||
        !item.answer.startsWith(String(decimal(sent - lost)) + " ")
      )
        return item;
      return worked([
        t(
          "C was empty. It received a well-mixed sample from B, so the ratio in C is also the ratio in B.",
          "C खाली था। उसमें B से अच्छी तरह मिला हुआ मिश्रण गया, इसलिए दोनों में अनुपात एक ही है।",
          "C ਖਾਲੀ ਸੀ। ਇਸ ਵਿੱਚ B ਤੋਂ ਚੰਗੀ ਤਰ੍ਹਾਂ ਰਲਿਆ ਮਿਸ਼ਰਣ ਪਾਇਆ ਗਿਆ, ਇਸ ਲਈ ਦੋਵਾਂ ਵਿੱਚ ਅਨੁਪਾਤ ਇੱਕੋ ਹੈ।",
        ),
        t(
          `In B, the original ${v} litres make up ${a} parts. The liquid added from A makes up ${b} parts.`,
          `B में पहले से मौजूद ${v} लीटर के ${a} हिस्से हैं। A से आए तरल के ${b} हिस्से हैं।`,
          `B ਵਿੱਚ ਪਹਿਲਾਂ ਤੋਂ ਮੌਜੂਦ ${v} ਲੀਟਰ ਦੇ ${a} ਹਿੱਸੇ ਹਨ। A ਤੋਂ ਆਏ ਤਰਲ ਦੇ ${b} ਹਿੱਸੇ ਹਨ।`,
        ),
        row(
          t("Amount added from A", "A से आई मात्रा", "A ਤੋਂ ਆਈ ਮਾਤਰਾ"),
          `${x}x = ${v} × ${frac(b, a)} = ${sent}`,
        ),
        math(`x = ${sent} ÷ ${x} = ${unit}`),
        row(
          t("Mixture poured into C", "C में डाला गया मिश्रण", "C ਵਿੱਚ ਪਾਇਆ ਮਿਸ਼ਰਣ"),
          `${y} × ${unit} = ${transfer}`,
        ),
        row(
          t(
            "Of this, the part originally from A",
            "इसमें A से आया तरल",
            "ਇਸ ਵਿੱਚ A ਤੋਂ ਆਇਆ ਤਰਲ",
          ),
          `${transfer} × ${frac(b, a + b)} = ${decimal(lost)}`,
        ),
        row(
          t(
            "Amount of that liquid left in B",
            "B में बचा उसी तरल का भाग",
            "B ਵਿੱਚ ਬਚਿਆ ਉਸੇ ਤਰਲ ਦਾ ਹਿੱਸਾ",
          ),
          `${sent} - ${decimal(lost)} = ${decimal(sent - lost)}`,
        ),
      ]);
    }
    if (item.sourceVariantId !== "ASYMMETRIC_INVERSE_RETURN") {
      if (v * b !== a * x) return item;
      return worked([
        t(
          `Let x litres go each way. A ends with ${v} litres because it gets back as much as it sends.`,
          `दोनों बार x लीटर मानें। जितना तरल A से गया उतना ही वापस आया, इसलिए अंत में A में ${v} लीटर हैं।`,
          `ਦੋਵੇਂ ਵਾਰ x ਲੀਟਰ ਮੰਨੋ। ਜਿੰਨਾ ਤਰਲ A ਤੋਂ ਗਿਆ ਓਨਾ ਹੀ ਵਾਪਸ ਆਇਆ, ਇਸ ਲਈ ਅਖ਼ੀਰ ਵਿੱਚ A ਵਿੱਚ ${v} ਲੀਟਰ ਹਨ।`,
        ),
        t(
          `Before the return, B has ${v} litres of its original liquid in ${v} + x litres. That liquid enters A only in the return transfer.`,
          `वापसी से पहले B के ${v} + x लीटर में से ${v} लीटर उसका अपना तरल है। A में यह तरल केवल वापसी के समय आता है।`,
          `ਵਾਪਸੀ ਤੋਂ ਪਹਿਲਾਂ B ਦੇ ${v} + x ਲੀਟਰ ਵਿੱਚੋਂ ${v} ਲੀਟਰ ਉਸ ਦਾ ਆਪਣਾ ਤਰਲ ਹੈ। A ਵਿੱਚ ਇਹ ਤਰਲ ਸਿਰਫ਼ ਵਾਪਸੀ ਵੇਲੇ ਆਉਂਦਾ ਹੈ।`,
        ),
        row(
          t(
            "Amount of B’s original liquid returned to A",
            "A में पहुँचा B का मूल तरल",
            "A ਵਿੱਚ ਪਹੁੰਚਿਆ B ਦਾ ਪਹਿਲਾ ਤਰਲ",
          ),
          `x × \\frac{${v}}{${v}+x}`,
        ),
        t(
          `Divide by ${v} to get its share in A. From the given ratio it occupies ${b} of the ${a + b} parts.`,
          `A में इसका हिस्सा निकालने के लिए ${v} से भाग दें। दिए अनुपात में इसके ${a + b} में से ${b} हिस्से हैं।`,
          `A ਵਿੱਚ ਇਸ ਦਾ ਹਿੱਸਾ ਕੱਢਣ ਲਈ ${v} ਨਾਲ ਭਾਗ ਦਿਓ। ਦਿੱਤੇ ਅਨੁਪਾਤ ਵਿੱਚ ਇਸ ਦੇ ${a + b} ਵਿੱਚੋਂ ${b} ਹਿੱਸੇ ਹਨ।`,
        ),
        math(`\\frac{x}{${v}+x} = ${frac(b, a + b)}`),
        math(`${a + b}x = ${b * v} + ${b}x`),
        math(`x = ${b * v} ÷ ${a} = ${x}`),
      ]);
    }
    const h = gcd(x, v),
      u = x / h,
      w = v / h,
      divisor = a * w - b * u;
    if ((v - x) * b * (u + w) !== divisor * y) return item;
    return worked([
      t(
        `A has ${v} − ${x} = ${v - x} litres left. In B the two liquids are now in the ratio ${x} : ${v}, or ${u} : ${w}.`,
        `A में ${v} − ${x} = ${v - x} लीटर बचे। अब B में दोनों तरल पदार्थों का अनुपात ${x} : ${v} यानी ${u} : ${w} है।`,
        `A ਵਿੱਚ ${v} − ${x} = ${v - x} ਲੀਟਰ ਬਚੇ। ਹੁਣ B ਵਿੱਚ ਦੋਵਾਂ ਤਰਲਾਂ ਦਾ ਅਨੁਪਾਤ ${x} : ${v} ਯਾਨੀ ${u} : ${w} ਹੈ।`,
      ),
      t(
        `The mixture poured back has this same ratio. Let each part be x litres. Then ${u}x litres of the first liquid and ${w}x litres of the second go back to A.`,
        `वापस गए मिश्रण का अनुपात भी यही है। एक हिस्सा x लीटर मानें। A में पहले तरल के ${u}x लीटर और दूसरे के ${w}x लीटर लौटे।`,
        `ਵਾਪਸ ਗਏ ਮਿਸ਼ਰਣ ਦਾ ਅਨੁਪਾਤ ਵੀ ਇਹੀ ਹੈ। ਇੱਕ ਹਿੱਸਾ x ਲੀਟਰ ਮੰਨੋ। A ਵਿੱਚ ਪਹਿਲੇ ਤਰਲ ਦੇ ${u}x ਲੀਟਰ ਤੇ ਦੂਜੇ ਦੇ ${w}x ਲੀਟਰ ਵਾਪਸ ਆਏ।`,
      ).replace(/\b1x\b/g, "x"),
      row(
        t("Final ratio in A", "A में अंतिम अनुपात", "A ਵਿੱਚ ਅੰਤਿਮ ਅਨੁਪਾਤ"),
        `\\frac{${v - x}+${u === 1 ? "" : u}x}{${w}x} = ${frac(a, b)}`,
      ),
      math(`${b * (v - x)}+${b * u}x=${a * w}x`),
      math(`${divisor}x=${b * (v - x)}\\quad x=${frac(b * (v - x), divisor)}`),
      row(
        t(
          "Total volume poured back",
          "वापस गए सभी हिस्सों की मात्रा",
          "ਵਾਪਸ ਗਏ ਸਾਰੇ ਹਿੱਸਿਆਂ ਦੀ ਮਾਤਰਾ",
        ),
        `(${u}+${w}) × ${frac(b * (v - x), divisor)} = ${y}`,
      ),
    ]);
  }

  if ([1, 7, 9, 10].includes(id))
    return introduce(
      t(
        "Each unit of the cheaper item costs less than the average. The total saving must cover the extra cost of the dearer item.",
        "सस्ती चीज़ पर औसत भाव से जितनी कुल बचत होती है, उतनी ही अतिरिक्त रकम महँगी चीज़ पर लगती है।",
        "ਸਸਤੀ ਚੀਜ਼ ਉੱਤੇ ਔਸਤ ਭਾਅ ਤੋਂ ਜਿੰਨੀ ਕੁੱਲ ਬਚਤ ਹੁੰਦੀ ਹੈ, ਓਨੀ ਹੀ ਵਾਧੂ ਰਕਮ ਮਹਿੰਗੀ ਚੀਜ਼ ਉੱਤੇ ਲੱਗਦੀ ਹੈ।",
      ),
    );
  if ([2, 3, 4, 11].includes(id))
    return introduce(
      t(
        "The larger quantity counts more towards the average. Add the costs first, then divide by the total quantity.",
        "जिस चीज़ की मात्रा अधिक है, उसका असर औसत भाव पर अधिक होगा। पहले कुल लागत निकालें, फिर कुल मात्रा से भाग दें।",
        "ਜਿਸ ਚੀਜ਼ ਦੀ ਮਾਤਰਾ ਵੱਧ ਹੈ, ਉਸ ਦਾ ਅਸਰ ਔਸਤ ਭਾਅ ਉੱਤੇ ਵੱਧ ਪਵੇਗਾ। ਪਹਿਲਾਂ ਕੁੱਲ ਲਾਗਤ ਕੱਢੋ, ਫਿਰ ਕੁੱਲ ਮਾਤਰਾ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
    );
  if ([5, 6].includes(id))
    return introduce(
      t(
        "Find the cost of the whole mixture. Subtract the costs you know to find how much was spent on the remaining ingredient.",
        "पूरे मिश्रण की लागत में से जिन चीज़ों का खर्च पता है, उसे घटाएँ। जो रकम बचेगी, वही आखिरी चीज़ की लागत है।",
        "ਸਾਰੇ ਮਿਸ਼ਰਣ ਦੀ ਲਾਗਤ ਵਿੱਚੋਂ ਜਿਨ੍ਹਾਂ ਚੀਜ਼ਾਂ ਦਾ ਖ਼ਰਚਾ ਪਤਾ ਹੈ, ਉਹ ਘਟਾਓ। ਬਚੀ ਰਕਮ ਆਖ਼ਰੀ ਚੀਜ਼ ਦੀ ਲਾਗਤ ਹੈ।",
      ),
    );
  if (id === 8)
    return introduce(
      t(
        "Compare the cost of the two known quantities with what they would cost at the average price. The third ingredient must make up the difference.",
        "पहली दो चीज़ों की असली लागत और औसत भाव पर उनकी लागत का अंतर निकालें। तीसरी चीज़ से यही अंतर पूरा होगा।",
        "ਪਹਿਲੀਆਂ ਦੋ ਚੀਜ਼ਾਂ ਦੀ ਅਸਲ ਲਾਗਤ ਤੇ ਔਸਤ ਭਾਅ ਮੁਤਾਬਕ ਉਨ੍ਹਾਂ ਦੀ ਲਾਗਤ ਦਾ ਫ਼ਰਕ ਕੱਢੋ। ਤੀਜੀ ਚੀਜ਼ ਨਾਲ ਇਹ ਫ਼ਰਕ ਪੂਰਾ ਹੋਵੇਗਾ।",
      ),
    );
  if ([12, 13, 20, 21, 23, 24, 27, 28].includes(id))
    return introduce(
      t(
        "Look for a quantity that stays the same. Use it to compare the old and new ratios.",
        "देखें कि किस चीज़ की मात्रा नहीं बदली। उसी के आधार पर पुराने और नए अनुपात की तुलना करें।",
        "ਵੇਖੋ ਕਿਹੜੀ ਚੀਜ਼ ਦੀ ਮਾਤਰਾ ਨਹੀਂ ਬਦਲੀ। ਉਸੇ ਦੀ ਮਦਦ ਨਾਲ ਪੁਰਾਣੇ ਤੇ ਨਵੇਂ ਅਨੁਪਾਤ ਦੀ ਤੁਲਨਾ ਕਰੋ।",
      ),
    );
  if (id === 14 || id === 15)
    return introduce(
      t(
        "First find the actual quantities. Apply the change to the quantity, then simplify the new ratio.",
        "पहले असली मात्राएँ निकालें। बताई गई मात्रा जोड़ने या घटाने के बाद नया अनुपात सरल करें।",
        "ਪਹਿਲਾਂ ਅਸਲ ਮਾਤਰਾਵਾਂ ਕੱਢੋ। ਦੱਸੀ ਮਾਤਰਾ ਜੋੜਨ ਜਾਂ ਘਟਾਉਣ ਮਗਰੋਂ ਨਵਾਂ ਅਨੁਪਾਤ ਸਰਲ ਕਰੋ।",
      ),
    );
  if (id === 16 || id === 17)
    return introduce(
      t(
        "Work backwards. Subtract what was added or put back what was removed to get the starting quantities.",
        "उलटे क्रम में चलें। जो जोड़ा था उसे घटाएँ या जो निकाला था उसे वापस जोड़ें। इससे शुरुआती मात्राएँ मिलेंगी।",
        "ਪੁੱਠੇ ਕ੍ਰਮ ਵਿੱਚ ਚੱਲੋ। ਜੋ ਪਾਇਆ ਸੀ ਉਹ ਘਟਾਓ ਜਾਂ ਜੋ ਕੱਢਿਆ ਸੀ ਉਹ ਵਾਪਸ ਜੋੜੋ। ਇਸ ਤਰ੍ਹਾਂ ਸ਼ੁਰੂ ਦੀਆਂ ਮਾਤਰਾਵਾਂ ਮਿਲ ਜਾਣਗੀਆਂ।",
      ),
    );
  if (id === 18 || id === 22)
    return introduce(
      t(
        "Each part in the ratio stands for the same quantity. Find the value of one part first.",
        "अनुपात में हर हिस्सा बराबर है। पहले पता करें कि एक हिस्से में कितनी मात्रा है।",
        "ਅਨੁਪਾਤ ਵਿੱਚ ਹਰ ਹਿੱਸਾ ਬਰਾਬਰ ਹੈ। ਪਹਿਲਾਂ ਪਤਾ ਕਰੋ ਕਿ ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ ਕਿੰਨੀ ਮਾਤਰਾ ਹੈ।",
      ),
    );
  if ([19, 25, 26].includes(id))
    return introduce(
      t(
        "Once the mixture is evenly mixed, the portion taken out and the portion left behind have the same ratio.",
        "अच्छी तरह मिलाने के बाद निकाले गए और बचे हुए मिश्रण में दोनों चीज़ों का अनुपात एक ही होता है।",
        "ਚੰਗੀ ਤਰ੍ਹਾਂ ਰਲਾਉਣ ਮਗਰੋਂ ਕੱਢੇ ਤੇ ਬਚੇ ਹੋਏ ਮਿਸ਼ਰਣ ਵਿੱਚ ਦੋਵਾਂ ਚੀਜ਼ਾਂ ਦਾ ਅਨੁਪਾਤ ਇੱਕੋ ਹੁੰਦਾ ਹੈ।",
      ),
    );
  if ([29, 30, 32, 33, 35, 37].includes(id))
    return introduce(
      t(
        "The refill restores the volume. It adds none of the original liquid, so each time we need to track only how much of that liquid stays behind.",
        "दोबारा भरने से कुल मात्रा पहले जितनी हो जाती है। इसमें मूल तरल नहीं मिलाया जाता, इसलिए हर बार बस यह देखें कि मूल तरल कितना बचा।",
        "ਦੁਬਾਰਾ ਭਰਨ ਨਾਲ ਕੁੱਲ ਮਾਤਰਾ ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੋ ਜਾਂਦੀ ਹੈ। ਇਸ ਵਿੱਚ ਪਹਿਲਾ ਤਰਲ ਨਹੀਂ ਪਾਇਆ ਜਾਂਦਾ, ਇਸ ਲਈ ਹਰ ਵਾਰ ਵੇਖੋ ਕਿ ਉਹ ਕਿੰਨਾ ਬਚਿਆ।",
      ),
    );
  if (id === 34)
    return introduce(
      t(
        "The second draw takes out both A and B in the ratio in which they are mixed. All the C added at the end stays in the vessel.",
        "दूसरी बार A और B उसी अनुपात में निकलते हैं जिसमें वे मिले हैं। अंत में डाला गया पूरा C बर्तन में रहता है।",
        "ਦੂਜੀ ਵਾਰ A ਤੇ B ਉਸੇ ਅਨੁਪਾਤ ਵਿੱਚ ਨਿਕਲਦੇ ਹਨ ਜਿਸ ਵਿੱਚ ਉਹ ਰਲੇ ਹਨ। ਅਖ਼ੀਰ ਵਿੱਚ ਪਾਇਆ ਸਾਰਾ C ਭਾਂਡੇ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ।",
      ),
    );
  if ([61, 63, 64].includes(id))
    return introduce(
      t(
        "After each transfer, update the amounts in the receiving vessel. The next portion taken from it has this new composition.",
        "हर बार जिस बर्तन में तरल डाला जाता है, उसमें दोनों चीज़ों की नई मात्रा निकालें। अब उस बर्तन से तरल इसी नए अनुपात में निकलेगा।",
        "ਹਰ ਵਾਰ ਜਿਸ ਭਾਂਡੇ ਵਿੱਚ ਤਰਲ ਪਾਇਆ ਜਾਂਦਾ ਹੈ, ਉਸ ਵਿੱਚ ਦੋਵਾਂ ਚੀਜ਼ਾਂ ਦੀ ਨਵੀਂ ਮਾਤਰਾ ਕੱਢੋ। ਹੁਣ ਉਸ ਭਾਂਡੇ ਵਿੱਚੋਂ ਤਰਲ ਇਸੇ ਨਵੇਂ ਅਨੁਪਾਤ ਵਿੱਚ ਨਿਕਲੇਗਾ।",
      ),
    );
  return deliver(original.slice());
}
