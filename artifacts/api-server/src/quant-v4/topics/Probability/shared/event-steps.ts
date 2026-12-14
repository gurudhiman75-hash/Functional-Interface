import { rational, rationalText } from "./rational";

const fraction = (a: number, b: number) => rationalText(rational(a, b));
const reduce = (a: number, b: number) => {
  const raw = a + "/" + b,
    reduced = fraction(a, b);
  return raw === reduced ? raw : raw + " = " + reduced;
};

export function eventLesson(
  ql: string,
  mode: string,
  p: Readonly<Record<string, unknown>>,
  lang: "en" | "hi" | "pa",
) {
  const id = Number(ql.slice(-3)),
    t = (en: string, hi: string, pa: string) => ({ en, hi, pa })[lang];
  const finish = (stem: string, event: string, ...lines: string[]) => ({
    stem,
    event,
    lines: lines.map((x) => x + t(".", "।", "।")),
  });
  const probability = t("Probability", "प्रायिकता", "ਸੰਭਾਵਨਾ");
  if (p.independent || p.mutuallyExclusive) {
    const x = Number(p.aNumerator),
      y = Number(p.bNumerator),
      d = Number(p.aDenominator),
      e = Number(p.bDenominator),
      a = fraction(x, d),
      b = fraction(y, e);
    if (p.mutuallyExclusive) {
      const [stem, one, two, event]: [string, string, string, string] =
        id === 805
          ? [
              t(
                `A customer can choose Plan A, Plan B or neither, but cannot choose both. The probability of choosing Plan A is ${a} and that of choosing Plan B is ${b}. What is the probability of choosing either plan?`,
                `एक ग्राहक योजना क या योजना ख चुन सकता है या दोनों में से कोई भी नहीं चुन सकता। वह दोनों योजनाएँ एक साथ नहीं ले सकता। योजना क चुनने की प्रायिकता ${a} और योजना ख चुनने की ${b} है। किसी एक योजना को चुनने की प्रायिकता क्या है?`,
                `ਗਾਹਕ ਯੋਜਨਾ ਕ ਜਾਂ ਯੋਜਨਾ ਖ ਚੁਣ ਸਕਦਾ ਹੈ ਜਾਂ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਨਹੀਂ ਚੁਣ ਸਕਦਾ। ਉਹ ਦੋਵੇਂ ਯੋਜਨਾਵਾਂ ਇਕੱਠੀਆਂ ਨਹੀਂ ਲੈ ਸਕਦਾ। ਯੋਜਨਾ ਕ ਚੁਣਨ ਦੀ ਸੰਭਾਵਨਾ ${a} ਅਤੇ ਯੋਜਨਾ ਖ ਚੁਣਨ ਦੀ ${b} ਹੈ। ਕੋਈ ਇੱਕ ਯੋਜਨਾ ਚੁਣਨ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
              ),
              t("Plan A", "योजना क", "ਯੋਜਨਾ ਕ"),
              t("Plan B", "योजना ख", "ਯੋਜਨਾ ਖ"),
              t("Either plan", "कोई एक योजना", "ਕੋਈ ਇੱਕ ਯੋਜਨਾ"),
            ]
          : id === 813
            ? [
                t(
                  `A student can win at most one of two awards. The probability of winning the first award is ${a} and the probability of winning the second is ${b}. What is the probability of winning an award?`,
                  `एक विद्यार्थी दो पुरस्कारों में से अधिकतम एक जीत सकता है। पहला पुरस्कार जीतने की प्रायिकता ${a} और दूसरा जीतने की ${b} है। कोई एक पुरस्कार जीतने की प्रायिकता क्या है?`,
                  `ਇੱਕ ਵਿਦਿਆਰਥੀ ਦੋ ਇਨਾਮਾਂ ਵਿੱਚੋਂ ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕ ਜਿੱਤ ਸਕਦਾ ਹੈ। ਪਹਿਲਾ ਇਨਾਮ ਜਿੱਤਣ ਦੀ ਸੰਭਾਵਨਾ ${a} ਅਤੇ ਦੂਜਾ ਜਿੱਤਣ ਦੀ ${b} ਹੈ। ਕੋਈ ਇੱਕ ਇਨਾਮ ਜਿੱਤਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
                ),
                t(
                  "Student wins the first award",
                  "विद्यार्थी को पहला पुरस्कार",
                  "ਵਿਦਿਆਰਥੀ ਨੂੰ ਪਹਿਲਾ ਇਨਾਮ",
                ),
                t(
                  "Student wins the second award",
                  "विद्यार्थी को दूसरा पुरस्कार",
                  "ਵਿਦਿਆਰਥੀ ਨੂੰ ਦੂਜਾ ਇਨਾਮ",
                ),
                t("Either award", "कोई एक पुरस्कार", "ਕੋਈ ਇੱਕ ਇਨਾਮ"),
              ]
            : [
                t(
                  `The probability that an applicant receives Scholarship A is ${a}. For Scholarship B, it is ${b}. No applicant can receive both. What is the probability of receiving either scholarship?`,
                  `एक आवेदक को छात्रवृत्ति क मिलने की प्रायिकता ${a} और छात्रवृत्ति ख मिलने की ${b} है। एक ही आवेदक को दोनों नहीं मिल सकतीं। उसे कोई एक छात्रवृत्ति मिलने की प्रायिकता क्या है?`,
                  `ਇੱਕ ਬਿਨੈਕਾਰ ਨੂੰ ਵਜ਼ੀਫ਼ਾ ਕ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ${a} ਅਤੇ ਵਜ਼ੀਫ਼ਾ ਖ ਮਿਲਣ ਦੀ ${b} ਹੈ। ਇੱਕੋ ਬਿਨੈਕਾਰ ਨੂੰ ਦੋਵੇਂ ਨਹੀਂ ਮਿਲ ਸਕਦੇ। ਉਸ ਨੂੰ ਕੋਈ ਇੱਕ ਵਜ਼ੀਫ਼ਾ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
                ),
                t("Scholarship A", "छात्रवृत्ति क", "ਵਜ਼ੀਫ਼ਾ ਕ"),
                t("Scholarship B", "छात्रवृत्ति ख", "ਵਜ਼ੀਫ਼ਾ ਖ"),
                t("Either scholarship", "कोई एक छात्रवृत्ति", "ਕੋਈ ਇੱਕ ਵਜ਼ੀਫ਼ਾ"),
              ];
      const term = (label: string, value: string, num: number) =>
        label +
        " = " +
        value +
        (value === num + "/" + d ? "" : " = " + num + "/" + d);
      return finish(
        stem,
        event,
        t(
          "The same person cannot get both. Add the two probabilities because no one is counted twice",
          "एक ही व्यक्ति को दोनों नहीं मिल सकते। दोनों प्रायिकताएँ जोड़ें क्योंकि किसी की गिनती दो बार नहीं होती",
          "ਇੱਕੋ ਵਿਅਕਤੀ ਨੂੰ ਦੋਵੇਂ ਨਹੀਂ ਮਿਲ ਸਕਦੇ। ਦੋਵੇਂ ਸੰਭਾਵਨਾਵਾਂ ਜੋੜੋ ਕਿਉਂਕਿ ਕਿਸੇ ਦੀ ਗਿਣਤੀ ਦੋ ਵਾਰ ਨਹੀਂ ਹੁੰਦੀ",
        ),
        t(
          `Write both fractions with ${d} as the denominator so the parts are the same size`,
          `दोनों भिन्नों के हिस्से बराबर करने के लिए दोनों का हर ${d} रखें`,
          `ਦੋਵਾਂ ਭਿੰਨਾਂ ਦੇ ਹਿੱਸੇ ਬਰਾਬਰ ਕਰਨ ਲਈ ਦੋਵਾਂ ਦਾ ਹਰ ${d} ਰੱਖੋ`,
        ),
        term(one, a, x),
        term(two, b, y),
        event + ` = ${x}/${d} + ${y}/${d} = ` + reduce(x + y, d),
      );
    }
    const [stem, one, two, event]: [string, string, string, string] =
      id === 806
        ? [
            t(
              `The probability that a candidate passes Section A is ${a}. For Section B, it is ${b}. The results are independent. What is the probability of passing both sections?`,
              `एक अभ्यर्थी के खंड क में पास होने की प्रायिकता ${a} और खंड ख में पास होने की ${b} है। दोनों परिणाम स्वतंत्र हैं। दोनों खंडों में पास होने की प्रायिकता क्या है?`,
              `ਇੱਕ ਉਮੀਦਵਾਰ ਦੇ ਭਾਗ ਪਹਿਲਾ ਪਾਸ ਕਰਨ ਦੀ ਸੰਭਾਵਨਾ ${a} ਅਤੇ ਭਾਗ ਦੂਜਾ ਪਾਸ ਕਰਨ ਦੀ ${b} ਹੈ। ਦੋਵੇਂ ਪਰਿਣਾਮ ਸੁਤੰਤਰ ਹਨ। ਦੋਵੇਂ ਭਾਗ ਪਾਸ ਕਰਨ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
            ),
            t(
              "Passing Section A",
              "अभ्यर्थी का खंड क में पास होना",
              "ਉਮੀਦਵਾਰ ਦਾ ਭਾਗ ਪਹਿਲਾ ਪਾਸ ਕਰਨਾ",
            ),
            t("Passing Section B", "खंड ख में पास होना", "ਭਾਗ ਦੂਜਾ ਪਾਸ ਕਰਨਾ"),
            t(
              "Passing both sections",
              "दोनों खंडों में पास होना",
              "ਦੋਵੇਂ ਭਾਗ ਪਾਸ ਕਰਨਾ",
            ),
          ]
        : id === 814
          ? [
              t(
                `Aman and Simran each try to solve a puzzle. Their results are independent. The probability that Aman solves it is ${a} and the probability that Simran solves it is ${b}. What is the probability that both solve it?`,
                `अमन और सिमरन अलग-अलग एक पहेली हल करने की कोशिश करते हैं। दोनों के परिणाम स्वतंत्र हैं। अमन के सफल होने की प्रायिकता ${a} और सिमरन के सफल होने की ${b} है। दोनों के सफल होने की प्रायिकता क्या है?`,
                `ਅਮਨ ਤੇ ਸਿਮਰਨ ਇੱਕ ਬੁਝਾਰਤ ਸੁਤੰਤਰ ਤੌਰ ’ਤੇ ਹੱਲ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰਦੇ ਹਨ। ਅਮਨ ਦੇ ਸਫਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${a} ਤੇ ਸਿਮਰਨ ਦੇ ਸਫਲ ਹੋਣ ਦੀ ${b} ਹੈ। ਦੋਵਾਂ ਦੇ ਸਫਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
              ),
              t("Aman solves it", "अमन सफल", "ਅਮਨ ਸਫਲ"),
              t("Simran solves it", "सिमरन सफल", "ਸਿਮਰਨ ਸਫਲ"),
              t("Both solve it", "दोनों सफल", "ਦੋਵੇਂ ਸਫਲ"),
            ]
          : [
              t(
                `A machine undergoes two independent tests. It passes the mechanical test with probability ${a} and the electrical test with probability ${b}. What is the probability that it passes both tests?`,
                `एक मशीन की दो स्वतंत्र जाँच होती हैं। यांत्रिक जाँच में पास होने की प्रायिकता ${a} और बिजली की जाँच में पास होने की ${b} है। दोनों जाँचों में पास होने की प्रायिकता क्या है?`,
                `ਇੱਕ ਮਸ਼ੀਨ ਦੇ ਦੋ ਸੁਤੰਤਰ ਟੈਸਟ ਹੁੰਦੇ ਹਨ। ਮਕੈਨੀਕਲ ਟੈਸਟ ਪਾਸ ਕਰਨ ਦੀ ਸੰਭਾਵਨਾ ${a} ਅਤੇ ਬਿਜਲੀ ਦਾ ਟੈਸਟ ਪਾਸ ਕਰਨ ਦੀ ${b} ਹੈ। ਦੋਵੇਂ ਟੈਸਟ ਪਾਸ ਕਰਨ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
              ),
              t("Mechanical test", "यांत्रिक जाँच", "ਮਕੈਨੀਕਲ ਟੈਸਟ"),
              t("Electrical test", "बिजली की जाँच", "ਬਿਜਲੀ ਦਾ ਟੈਸਟ"),
              t(
                "Passing both tests",
                "दोनों जाँचों में पास होना",
                "ਦੋਵੇਂ ਟੈਸਟ ਪਾਸ ਕਰਨਾ",
              ),
            ];
    const left = rational(x, d),
      right = rational(y, e);
    return finish(
      stem,
      event,
      t(
        "The results are independent, so one result does not change the chance of the other. Multiply the two probabilities to find the chance of both",
        "दोनों परिणाम स्वतंत्र हैं, इसलिए एक परिणाम से दूसरे की प्रायिकता नहीं बदलती। दोनों के एक साथ होने की प्रायिकता निकालने के लिए दोनों प्रायिकताएँ गुणा करें",
        "ਦੋਵੇਂ ਪਰਿਣਾਮ ਸੁਤੰਤਰ ਹਨ, ਇਸ ਲਈ ਇੱਕ ਪਰਿਣਾਮ ਨਾਲ ਦੂਜੇ ਦੀ ਸੰਭਾਵਨਾ ਨਹੀਂ ਬਦਲਦੀ। ਦੋਵਾਂ ਦੇ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੱਢਣ ਲਈ ਦੋਵੇਂ ਸੰਭਾਵਨਾਵਾਂ ਗੁਣਾ ਕਰੋ",
      ),
      one + " = " + a,
      two + " = " + b,
      t(
        "Multiply the top numbers together and the bottom numbers together",
        "ऊपर की संख्याओं को आपस में और नीचे की संख्याओं को आपस में गुणा करें",
        "ਉੱਪਰਲੀਆਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ਆਪਸ ਵਿੱਚ ਅਤੇ ਹੇਠਲੀਆਂ ਨੂੰ ਆਪਸ ਵਿੱਚ ਗੁਣਾ ਕਰੋ",
      ) +
        t(". ", "। ", "। ") +
        `${a} × ${b} = (${left.numerator} × ${right.numerator})/(${left.denominator} × ${right.denominator})`,
      event +
        " = " +
        reduce(
          Number(left.numerator * right.numerator),
          Number(left.denominator * right.denominator),
        ),
    );
  }
  const n = Number(p.total),
    a = Number(p.aCount),
    b = Number(p.bCount),
    both = Number(p.overlap),
    either = a + b - both,
    none = n - either;
  const sport = [816, 817, 818, 819, 820, 823].includes(id),
    exam = id === 808 || (id >= 809 && id <= 812) || id === 815 || id === 824;
  const people = exam
    ? t("candidates", "अभ्यर्थी", "ਉਮੀਦਵਾਰ")
    : t("students", "विद्यार्थी", "ਵਿਦਿਆਰਥੀ");
  const first = sport
    ? t("cricket", "क्रिकेट", "ਕ੍ਰਿਕਟ")
    : id === 824
      ? t("Section A", "खंड क", "ਭਾਗ ਪਹਿਲਾ")
      : exam
        ? t("Quantitative Aptitude", "गणितीय योग्यता", "ਗਣਿਤਕ ਯੋਗਤਾ")
        : t("Mathematics", "गणित", "ਗਣਿਤ");
  const second = sport
    ? t("football", "फुटबॉल", "ਫੁੱਟਬਾਲ")
    : id === 824
      ? t("Section B", "खंड ख", "ਭਾਗ ਦੂਜਾ")
      : exam
        ? t("Reasoning", "तर्कशक्ति", "ਤਰਕ ਸ਼ਕਤੀ")
        : t("English", "अंग्रेज़ी", "ਅੰਗਰੇਜ਼ੀ");
  const noun = sport
    ? t("games", "खेल", "ਖੇਡਾਂ")
    : exam
      ? t("sections", "खंड", "ਭਾਗ")
      : t("subjects", "विषय", "ਵਿਸ਼ੇ");
  const union = mode === "findUnionProbability",
    neither = mode === "findNeitherEventProbability",
    intersection = mode === "findIntersectionProbability",
    missing = mode === "findMissingIntersectionOrUnionProbability",
    mixed = mode === "findMixedEventExpressionProbability";
  const target = union
    ? t("at least one", "कम से कम एक", "ਘੱਟੋ-ਘੱਟ ਇੱਕ")
    : neither
      ? t("neither", "किसी में भी नहीं", "ਕਿਸੇ ਵਿੱਚ ਵੀ ਨਹੀਂ")
      : intersection || missing
        ? t("both", "दोनों", "ਦੋਵੇਂ")
        : t("exactly one", "केवल एक", "ਸਿਰਫ਼ ਇੱਕ");
  const verb = sport ? "play" : "passed",
    past = sport ? "plays" : "passed";
  const ask = t(
    `What is the probability that a randomly chosen ${exam ? "candidate" : "student"} ${past} ${neither ? "neither " + (sport ? "game" : exam ? "section" : "subject") : intersection || missing ? "both " + noun : target + " of the two " + noun}?`,
    `एक ${people} को बिना देखे चुनते हैं। उसके ${sport ? (neither ? "दोनों में से कोई भी खेल न खेलने" : target + " खेल खेलने") : neither ? "दोनों में से किसी में भी पास न होने" : (intersection || missing ? "दोनों" : target) + " में पास होने"} की प्रायिकता क्या है?`,
    `ਇੱਕ ${people} ਨੂੰ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣਦੇ ਹਾਂ। ਉਸ ਦੇ ${sport ? (neither ? "ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਖੇਡ ਨਾ ਖੇਡਣ" : intersection || missing ? "ਦੋਵੇਂ ਖੇਡਾਂ ਖੇਡਣ" : target + " ਖੇਡ ਖੇਡਣ") : neither ? "ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਪਾਸ ਨਾ ਕਰਨ" : intersection || missing ? "ਦੋਵੇਂ " + noun + " ਪਾਸ ਕਰਨ" : target + " " + (exam ? "ਭਾਗ" : "ਵਿਸ਼ਾ") + " ਪਾਸ ਕਰਨ"} ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
  );
  const subject = t(
    `A group of ${n} candidates`,
    `${n} अभ्यर्थियों`,
    `${n} ਉਮੀਦਵਾਰਾਂ`,
  );
  const intro = sport
    ? t(
        `A survey asked ${n} students whether they play cricket or football.`,
        `${n} विद्यार्थियों से पूछा गया कि वे क्रिकेट या फुटबॉल खेलते हैं या नहीं।`,
        `${n} ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਪੁੱਛਿਆ ਗਿਆ ਕਿ ਉਹ ਕ੍ਰਿਕਟ ਜਾਂ ਫੁੱਟਬਾਲ ਖੇਡਦੇ ਹਨ ਜਾਂ ਨਹੀਂ।`,
      )
    : t(
        `${subject} took tests in ${first} and ${second}.`,
        `${subject} ने ${first} और ${second} की परीक्षा दी।`,
        `${subject} ਨੇ ${first} ਅਤੇ ${second} ਦੀ ਪ੍ਰੀਖਿਆ ਦਿੱਤੀ।`,
      );
  const bothLabel = t("Both " + noun, "दोनों " + noun, "ਦੋਵੇਂ " + noun);
  const describe = (amount: number, what: string) =>
    t(
      `${amount} ${verb} ${what}`,
      sport ? `${amount} ${what} खेलते हैं` : `${amount} ${what} में पास हुए`,
      sport ? `${amount} ${what} ਖੇਡਦੇ ਹਨ` : `${amount} ${what} ਵਿੱਚੋਂ ਪਾਸ ਹੋਏ`,
    );
  const group = t(
    `Of ${n} ${people}, `,
    `${n} ${people === "अभ्यर्थी" ? "अभ्यर्थियों" : "विद्यार्थियों"} में से `,
    `${n} ${exam ? "ਉਮੀਦਵਾਰਾਂ" : "ਵਿਦਿਆਰਥੀਆਂ"} ਵਿੱਚੋਂ `,
  );
  const conjunction = t(" and ", " और ", " ਅਤੇ "),
    stop = t(". ", "। ", "। ");
  const all = t("Total " + people, "कुल " + people, "ਕੁੱਲ " + people) + " = " + n;
  const prob = (k: number) => probability + " = " + reduce(k, n);
  const facts =
    group +
    describe(a, first) +
    ", " +
    describe(b, second) +
    conjunction +
    t(
      `${both} ${verb} both ${noun}`,
      sport ? `${both} दोनों खेल खेलते हैं` : `${both} दोनों में पास हुए`,
      sport ? `${both} ਦੋਵੇਂ ਖੇਡਾਂ ਖੇਡਦੇ ਹਨ` : `${both} ਦੋਵੇਂ ${noun} ਪਾਸ ਕਰ ਗਏ`,
    ) +
    stop;
  const event = t("At least one of the two " + noun, "कम से कम एक", "ਘੱਟੋ-ਘੱਟ ਇੱਕ");
  if (intersection)
    return finish(
      group + describe(both, first + conjunction + second) + stop + ask,
      bothLabel,
      t(
        `We need the ${people} who ${verb} both ${noun}. Divide their number by the total because anyone in the group can be chosen`,
        `हमें दोनों ${noun} ${sport ? "खेलने" : "में पास होने"} वाले ${people} गिनने हैं। समूह में से कोई भी चुना जा सकता है, इसलिए इस गिनती को कुल संख्या से भाग दें`,
        `ਸਾਨੂੰ ਦੋਵੇਂ ${noun} ${sport ? "ਖੇਡਣ" : "ਪਾਸ ਕਰਨ"} ਵਾਲੇ ${people} ਗਿਣਨੇ ਹਨ। ਗਰੁੱਪ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਚੁਣਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਇਸ ਗਿਣਤੀ ਨੂੰ ਕੁੱਲ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ`,
      ),
      all,
      t(
        `The question already gives the number who ${verb} both ${first} and ${second}`,
        `${first} और ${second} दोनों के लिए गिनती प्रश्न में दी गई है`,
        `${first} ਅਤੇ ${second} ਦੋਵਾਂ ਲਈ ਗਿਣਤੀ ਸਵਾਲ ਵਿੱਚ ਦਿੱਤੀ ਹੈ`,
      ) +
        " = " +
        both,
      prob(both),
    );
  const atleast = t("At least one", "कम से कम एक", "ਘੱਟੋ-ਘੱਟ ਇੱਕ"),
    only = t("Exactly one", "केवल एक", "ਸਿਰਫ਼ ਇੱਕ");
  const combined =
    t("Adding the two counts", "दोनों गिनतियों का जोड़", "ਦੋਵਾਂ ਗਿਣਤੀਆਂ ਦਾ ਜੋੜ") +
    ` = ${a} + ${b} = ${a + b}`;
  const once = atleast + ` = ${a + b} - ${both} = ${either}`;
  if (union || neither)
    return finish(
      facts + ask,
      neither ? t("Neither", "कोई भी नहीं", "ਕੋਈ ਵੀ ਨਹੀਂ") : event,
      neither
        ? t(
            `First count the ${people} who ${verb} at least one of the two ${noun}. Subtract this count from the total to find how many ${verb} neither`,
            `पहले कम से कम एक ${sport ? "खेल खेलने" : "में पास होने"} वाले ${people} गिनें। फिर यह गिनती कुल संख्या से घटाएँ`,
            `ਪਹਿਲਾਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ${sport ? "ਖੇਡ ਖੇਡਣ" : "ਪਾਸ ਕਰਨ"} ਵਾਲੇ ${people} ਗਿਣੋ। ਫਿਰ ਇਹ ਗਿਣਤੀ ਕੁੱਲ ਗਿਣਤੀ ਵਿੱਚੋਂ ਘਟਾਓ`,
          )
        : t(
            `Add the counts for ${first} and ${second}. Subtract the ${both} ${people} who ${verb} both because they were counted twice`,
            `${first} और ${second} की गिनतियाँ जोड़ें। दोनों में शामिल ${both} ${people} दो बार गिने गए हैं, इसलिए उन्हें एक बार घटाएँ`,
            `${first} ਅਤੇ ${second} ਦੀਆਂ ਗਿਣਤੀਆਂ ਜੋੜੋ। ਦੋਵਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ${both} ${people} ਦੋ ਵਾਰ ਗਿਣੇ ਗਏ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਵਾਰ ਘਟਾਓ`,
          ),
      combined,
      t(
        `The ${both} ${people} who ${verb} both are counted twice in this sum`,
        `इस जोड़ में ${both} ${people} दो बार गिने गए हैं`,
        `ਇਸ ਜੋੜ ਵਿੱਚ ${both} ${people} ਦੋ ਵਾਰ ਗਿਣੇ ਗਏ ਹਨ`,
      ) +
        stop +
        once,
      ...(neither
        ? [
            t("Neither", "कोई भी नहीं", "ਕੋਈ ਵੀ ਨਹੀਂ") +
              ` = ${n} - ${either} = ${none}`,
          ]
        : [all]),
      prob(neither ? none : either),
    );
  if (missing)
    return finish(
      group +
        describe(a, first) +
        conjunction +
        describe(b, second) +
        stop +
        t(
          `In all, ${either} ${verb} at least one of the two ${noun}. `,
          `कुल ${either} ${sport ? "कम से कम एक खेल खेलते हैं" : "कम से कम एक में पास हुए"}। `,
          `ਕੁੱਲ ${either} ${sport ? "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਖੇਡ ਖੇਡਦੇ ਹਨ" : "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਿੱਚੋਂ ਪਾਸ ਹੋਏ"}। `,
        ) +
        ask,
      bothLabel,
      t(
        `Add the counts for ${first} and ${second}. Subtract the number who ${verb} at least one to find how many were counted twice`,
        `${first} और ${second} की गिनतियाँ जोड़ें। इसमें से कम से कम एक में शामिल लोगों की गिनती घटाएँ ताकि दो बार गिने गए ${people} मिलें`,
        `${first} ਅਤੇ ${second} ਦੀਆਂ ਗਿਣਤੀਆਂ ਜੋੜੋ। ਇਸ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਿੱਚ ਸ਼ਾਮਲ ਲੋਕਾਂ ਦੀ ਗਿਣਤੀ ਘਟਾਓ ਤਾਂ ਜੋ ਦੋ ਵਾਰ ਗਿਣੇ ਗਏ ${people} ਮਿਲਣ`,
      ),
      combined,
      t(
        `The question gives the number of ${people} who ${verb} at least one of the two ${noun}`,
        `हर व्यक्ति को एक बार गिनने पर कम से कम एक में शामिल लोगों की संख्या`,
        `ਹਰ ਵਿਅਕਤੀ ਨੂੰ ਇੱਕ ਵਾਰ ਗਿਣਨ ’ਤੇ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਿੱਚ ਸ਼ਾਮਲ ਲੋਕਾਂ ਦੀ ਗਿਣਤੀ`,
      ) +
        " = " +
        either,
      bothLabel + ` = ${a + b} - ${either} = ${both}`,
      prob(both),
    );
  if (mixed)
    return finish(
      intro +
        " " +
        t(
          `Of these, ${none} ${verb} neither ${sport ? "game" : exam ? "section" : "subject"} and ${both} ${verb} both. `,
          `इनमें से ${none} ${sport ? "कोई भी खेल नहीं खेलते" : "किसी भी खंड में पास नहीं हुए"} और ${both} ${sport ? "दोनों खेल खेलते हैं" : "दोनों में पास हुए"}। `,
          `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${none} ${sport ? "ਕੋਈ ਵੀ ਖੇਡ ਨਹੀਂ ਖੇਡਦੇ" : "ਕੋਈ ਵੀ ਭਾਗ ਪਾਸ ਨਹੀਂ ਕਰ ਸਕੇ"} ਅਤੇ ${both} ${sport ? "ਦੋਵੇਂ ਖੇਡਾਂ ਖੇਡਦੇ ਹਨ" : "ਦੋਵੇਂ ਭਾਗ ਪਾਸ ਕਰ ਗਏ"}। `,
        ) +
        ask,
      only,
      t(
        `Leave out the ${people} who ${verb} neither and those who ${verb} both. Everyone left ${sport ? "plays" : "passed"} exactly one of the two ${noun}`,
        `जो दोनों में शामिल हैं या किसी में भी नहीं हैं, उन्हें हटा दें। बचे हुए ${people} केवल एक में शामिल हैं`,
        `ਜੋ ਦੋਵਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ ਜਾਂ ਕਿਸੇ ਵਿੱਚ ਵੀ ਨਹੀਂ ਹਨ, ਉਨ੍ਹਾਂ ਨੂੰ ਹਟਾ ਦਿਓ। ਬਾਕੀ ${people} ਸਿਰਫ਼ ਇੱਕ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ`,
      ),
      t(
        `We can add these groups because the ${both} who ${verb} both are separate from the ${none} who ${verb} neither`,
        `दोनों में शामिल ${both} और किसी में भी शामिल न होने वाले ${none} अलग-अलग लोग हैं`,
        `ਦੋਵਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ${both} ਅਤੇ ਕਿਸੇ ਵਿੱਚ ਵੀ ਸ਼ਾਮਲ ਨਾ ਹੋਣ ਵਾਲੇ ${none} ਵੱਖ-ਵੱਖ ਲੋਕ ਹਨ`,
      ),
      t("Number to leave out", "हटाने हैं", "ਹਟਾਉਣੇ ਹਨ") +
        ` = ${none} + ${both} = ${none + both}`,
      only + ` = ${n} - ${none + both} = ${either - both}`,
      prob(either - both),
    );
  return finish(
    facts + ask,
    only,
    t(
      `Remove the ${both} ${people} who ${verb} both from each count. Add the two remaining counts because we want exactly one of the two ${noun}`,
      `दोनों में शामिल ${both} ${people} हर गिनती से घटाएँ। फिर दोनों बची हुई गिनतियाँ जोड़ें क्योंकि हमें केवल एक में शामिल ${people} चाहिए`,
      `ਦੋਵਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ${both} ${people} ਹਰ ਗਿਣਤੀ ਵਿੱਚੋਂ ਘਟਾਓ। ਫਿਰ ਦੋਵੇਂ ਬਚੀਆਂ ਗਿਣਤੀਆਂ ਜੋੜੋ ਕਿਉਂਕਿ ਸਾਨੂੰ ਸਿਰਫ਼ ਇੱਕ ਵਿੱਚ ਸ਼ਾਮਲ ${people} ਚਾਹੀਦੇ ਹਨ`,
    ),
    t("Only ", "केवल ", "ਸਿਰਫ਼ ") + first + ` = ${a} - ${both} = ${a - both}`,
    t("Only ", "केवल ", "ਸਿਰਫ਼ ") + second + ` = ${b} - ${both} = ${b - both}`,
    only + ` = ${a - both} + ${b - both} = ${either - both}`,
    prob(either - both),
  );
}

// Model each person or equally likely pair of outcomes directly, without
// using the solver's sum, product or inclusion-exclusion formulas.
export function enumerateTwoEvents(
  mode: string,
  p: Readonly<Record<string, unknown>>,
) {
  let hits = 0,
    total = 0;
  if (p.independent) {
    for (let i = 0; i < Number(p.aDenominator); i++)
      for (let j = 0; j < Number(p.bDenominator); j++) {
        total++;
        if (i < Number(p.aNumerator) && j < Number(p.bNumerator)) hits++;
      }
  } else if (p.mutuallyExclusive) {
    total = Number(p.aDenominator);
    if (
      total !== p.bDenominator ||
      Number(p.aNumerator) + Number(p.bNumerator) > total
    )
      throw new Error("Invalid exclusive probabilities");
    for (let i = 0; i < total; i++)
      if (i < Number(p.aNumerator) || i >= total - Number(p.bNumerator)) hits++;
  } else {
    total = Number(p.total);
    const start = Number(p.aCount) - Number(p.overlap),
      end = start + Number(p.bCount);
    if (start < 0 || end > total || end < Number(p.aCount))
      throw new Error("Invalid event counts");
    for (let i = 0; i < total; i++) {
      const first = i < Number(p.aCount),
        second = i >= start && i < end;
      switch (mode) {
        case "findUnionProbability":
          if (first || second) hits++;
          break;
        case "findIntersectionProbability":
        case "findMissingIntersectionOrUnionProbability":
          if (first && second) hits++;
          break;
        case "findNeitherEventProbability":
          if (!first && !second) hits++;
          break;
        case "findExactlyOneOfTwoEvents":
        case "findMixedEventExpressionProbability":
          if (first !== second) hits++;
          break;
        default:
          throw new Error("Unknown event mode " + mode);
      }
    }
  }
  return { total, hits };
}
