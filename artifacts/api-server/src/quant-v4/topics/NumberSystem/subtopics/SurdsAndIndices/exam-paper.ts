import type { SriDiscoveryQuestion } from "./discovery-types";
import { sriPick } from "../../../../shared/surds-indices";

// Keep mathematical expressions whole. The same expression is used in all locales.
type Atom = string | number | boolean;
const math = (x: Atom) => `\\(${x}\\)`;
const frac = (a: Atom, b: Atom): string => (Number(a) < 0 ? "-" + frac(-Number(a), b) : `\\frac{${a}}{${b}}`);
const root = (a: Atom, k: Atom = 2) => `\\sqrt${Number(k) === 2 ? "" : `[${k}]`}{${a}}`;
const pow = (a: Atom, b: Atom) => `${a}^{${b}}`;
const signed = (n: number) => (n > 0 ? "+" + n : n === 0 ? "" : String(n));
const coef = (n: Atom) => (Number(n) === 1 ? "" : Number(n) === -1 ? "-" : String(n));
const basePower = (a: Atom, b: Atom) => Math.round(Math.log(Number(a)) / Math.log(Number(b)));
const laws: Record<string, string> = {
  ZERO_POWER: "a^0=1",
  ZERO_POWER_ZERO: "a^0=0",
  POWER_ADD_EXP: "(a^m)^n=a^{m+n}",
  POWER_OF_POWER: "(a^m)^n=a^{mn}",
  MUL_SAME_BASE: "a^m\\times a^n=a^{m+n}",
  DIV_SAME_BASE: frac("a^m", "a^n") + "=a^{m-n}",
  DIV_ADD_EXP: frac("a^m", "a^n") + "=a^{m+n}",
  ADD_EXPONENTS_ON_SUM: "a^m+a^n=a^{m+n}",
  BINOMIAL_POWER: "(a+b)^2=a^2+b^2",
  COMMON_EXP_PRODUCT: "a^n b^n=(ab)^n",
};
function formula(text: string) {
  return text
    .replace(/^(-?)(\d+)\/(\d+)$/, "$1\\frac{$2}{$3}")
    .replace(/\\frac\{-(\d+)\}/g, "-\\frac{$1}")
    .replace(/\^(-?\d+)(?![\d}])/g, "^{$1}");
}
export function examPaper(q: SriDiscoveryQuestion, language: "en" | "hi" | "pa") {
  const id = q.candidateId,
    s = q.state;
  const t = (en: string, hi: string, pa: string) => (language === "en" ? en : language === "hi" ? hi : pa);
  const pick = (...variants: string[]) => sriPick(q.seed + ":exam", variants);
  const value = (x: string) =>
    t(`Find the value of ${math(x)}.`, `${math(x)} का मान ज्ञात कीजिए।`, `${math(x)} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`);
  const simplify = (x: string) =>
    t(`Simplify ${math(x)}.`, `${math(x)} को सरल कीजिए।`, `${math(x)} ਨੂੰ ਸਰਲ ਕਰੋ।`);
  const given = (eq: string, x: string) =>
    t(
      `If ${math(eq)}, find ${math(x)}.`,
      `यदि ${math(eq)} है, तो ${math(x)} का मान ज्ञात कीजिए।`,
      `ਜੇਕਰ ${math(eq)} ਹੈ ਤਾਂ ${math(x)} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
    );
  const choose = t(
    "Which of the following is correct?",
    "निम्नलिखित में से कौन-सा विकल्प सही है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?",
  );
  const labels: Record<string, string> = {
    FIRST_GREATER: math("A>B"),
    SECOND_GREATER: math("A<B"),
    EQUAL: math("A=B"),
    CANNOT_DETERMINE: t("Cannot be determined", "निर्धारित नहीं किया जा सकता", "ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ"),
    UNKNOWN: t("Insufficient information", "अपर्याप्त जानकारी", "ਅਧੂਰੀ ਜਾਣਕਾਰੀ"),
    NEGATIVE: t("A negative number", "ऋणात्मक संख्या", "ਰਿਣਾਤਮਕ ਸੰਖਿਆ"),
    UNDEFINED: t("Undefined", "अपरिभाषित", "ਅਪਰਿਭਾਸ਼ਿਤ"),
    NOT_REAL: t("No real value", "कोई वास्तविक मान नहीं", "ਕੋਈ ਵਾਸਤਵਿਕ ਮੁੱਲ ਨਹੀਂ"),
    RATIONAL: t("Rational", "परिमेय", "ਪਰਿਮੇਯ"),
    IRRATIONAL: t("Irrational", "अपरिमेय", "ਅਪਰਿਮੇਯ"),
    SURD: t("Surd", "करणी", "ਕਰਣੀ"),
    ONLY_I: t("Only I", "केवल I", "ਕੇਵਲ I"),
    ONLY_II: t("Only II", "केवल II", "ਕੇਵਲ II"),
    BOTH: t("Both I and II", "I और II दोनों", "I ਅਤੇ II ਦੋਵੇਂ"),
    NEITHER: t("Neither", "कोई भी नहीं", "ਕੋਈ ਵੀ ਨਹੀਂ"),
  };
  labels.BOTH_FALSE = labels.NEITHER!;
  labels.BOTH_TRUE = labels.BOTH!;
  const classify = (x: string) =>
    t(
      `Which statement about ${math(x)} is true?`,
      `${math(x)} के बारे में कौन-सा कथन सही है?`,
      `${math(x)} ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
    );
  const classification = ["C007-D", "C007-E", "C008-H"].includes(id);
  // A surd is irrational. Use disjoint predicates instead of offering both terms.
  if (classification) {
    const irrationalKey = id === "C007-D" ? "SURD" : "IRRATIONAL";
    labels[irrationalKey] = t("It is irrational.", "यह अपरिमेय है।", "ਇਹ ਅਪਰਿਮੇਯ ਹੈ।");
    labels[id === "C007-D" ? "IRRATIONAL" : "SURD"] = t(
      "It has no defined value.",
      "यह अपरिभाषित है।",
      "ਇਹ ਅਪਰਿਭਾਸ਼ਿਤ ਹੈ।",
    );
    labels.RATIONAL = t("It is rational.", "यह परिमेय है।", "ਇਹ ਪਰਿਮੇਯ ਹੈ।");
    labels.NOT_REAL = t(
      "It is a non-real complex number.",
      "यह अवास्तविक सम्मिश्र संख्या है।",
      "ਇਹ ਗੈਰ-ਵਾਸਤਵਿਕ ਕੰਪਲੈਕਸ ਸੰਖਿਆ ਹੈ।",
    );
  }
  const choice = (o: SriDiscoveryQuestion["answer"]) => {
    const key = o.canonicalKey.replace(/^T:/, "");
    if (key.startsWith("LAW:")) return math(laws[key.slice(4)]!);
    if (key.startsWith("ORDER:")) return math(key.slice(6));
    if (labels[key]) return labels[key]!;
    if (/^C003-[ABCDF]$/.test(id)) {
      const [p, d] = o.canonicalKey.slice(2).split("/").map(Number);
      const exp = basePower(p!, s.commonBase!) - basePower(d!, s.commonBase!);
      if (Number(s.commonBase) ** exp === p! / d!) return math(pow(s.commonBase!, exp));
    }
    return math(formula(o.text));
  };
  const done = (stem: string, method: string, ...steps: string[]) => ({
    stem,
    method,
    working: steps.map(math),
    options: q.options.map(choice),
    answer: choice(q.answer),
  });
  if (s.variant) {
    const work = q.explanation.working[0]!;
    const square = t("Use the square of a sum.", "योग के वर्ग का सूत्र लगाते हैं।", "ਜੋੜ ਦੇ ਵਰਗ ਦਾ ਸੂਤਰ ਵਰਤੋ।");
    const identity = "(a+b)^2=a^2+2ab+b^2";
    switch (s.variant) {
      case "order-roots":
        return done(
          t(
            `Arrange ${math(q.stem)} in ascending order.`,
            `${math(q.stem)} को आरोही क्रम में लिखिए।`,
            `${math(q.stem)} ਨੂੰ ਵਧਦੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।`,
          ),
          t(
            "Raise all three positive numbers to the twelfth power. This removes the roots without changing their order.",
            "तीनों संख्याएँ धनात्मक हैं। बारहवीं घात लेने पर मूल हट जाएँगे और क्रम वही रहेगा।",
            "ਤਿੰਨੇ ਸੰਖਿਆਵਾਂ ਧਨਾਤਮਕ ਹਨ। ਬਾਰ੍ਹਵੀਂ ਘਾਤ ਲਾਉਣ ਨਾਲ ਮੂਲ ਹਟ ਜਾਣਗੇ ਅਤੇ ਕ੍ਰਮ ਉਹੀ ਰਹੇਗਾ।",
          ),
          work,
        );
      case "negative-tail":
        return done(
          value(q.stem),
          t(
            "The same root repeats inside. Call its value x, square both sides and take the positive root.",
            "अंदर भी यही मूल दोहराया गया है। इसका मान x मानकर दोनों पक्षों का वर्ग करें और धनात्मक हल लें।",
            "ਅੰਦਰ ਵੀ ਇਹੀ ਮੂਲ ਦੁਹਰਾਇਆ ਗਿਆ ਹੈ। ਇਸ ਦਾ ਮੁੱਲ x ਮੰਨ ਕੇ ਦੋਵੇਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗ ਕਰੋ ਅਤੇ ਧਨਾਤਮਕ ਹੱਲ ਲਓ।",
          ).replace("x", math("x")),
          "x=" + root(s.k + "-" + coef(s.j!) + "x"),
          work,
        );
      case "reciprocal-sum":
        return done(
          value(q.stem),
          t(
            "Take the square root and cube it. The second term is its reciprocal.",
            "पहले वर्गमूल लेकर उसका घन करें। दूसरा पद पहले का व्युत्क्रम है।",
            "ਪਹਿਲਾਂ ਵਰਗ ਮੂਲ ਕੱਢ ਕੇ ਉਸ ਦਾ ਘਣ ਕਰੋ। ਦੂਜਾ ਪਦ ਪਹਿਲੇ ਦੀ ਉਲਟ ਸੰਖਿਆ ਹੈ।",
          ),
          root(Number(s.n) ** 2) + "=" + s.n,
          work,
        );
      case "like-square":
        return done(
          given("x=" + q.stem, "x^2"),
          t(
            "Take out the square factors, add the like terms and square the result.",
            "पूर्ण वर्गों को मूल से बाहर निकालें। समान पद जोड़कर योग का वर्ग करें।",
            "ਪੂਰਨ ਵਰਗਾਂ ਦੇ ਮੂਲ ਕੱਢੋ। ਇੱਕੋ ਜਿਹੇ ਪਦ ਜੋੜ ਕੇ ਜੋੜ ਦਾ ਵਰਗ ਕਰੋ।",
          ),
          work,
        );
      case "square-roots":
        return done(simplify(q.stem), square, identity, work);
      case "remove-cross-term":
        return done(given("x=" + q.stem, "x^2-2" + root(+s.d! * +s.h!)), square, identity, work);
      case "square-difference":
        return done(
          simplify(q.stem),
          t(
            "Subtract the expansions. The square terms cancel.",
            "दोनों वर्ग खोलकर घटाते हैं। वर्ग वाले पद कट जाते हैं।",
            "ਦੋਵੇਂ ਵਰਗ ਖੋਲ੍ਹ ਕੇ ਘਟਾਓ। ਵਰਗ ਵਾਲੇ ਪਦ ਕੱਟੇ ਜਾਂਦੇ ਹਨ।",
          ),
          "(a+b)^2-(a-b)^2=4ab",
          work,
        );
      case "divide-roots":
        return done(
          simplify(q.stem),
          t(
            "Divide each term in the numerator by the common denominator.",
            "अंश के दोनों पदों को हर से अलग-अलग भाग देते हैं।",
            "ਅੰਸ਼ ਦੇ ਦੋਵਾਂ ਪਦਾਂ ਨੂੰ ਹਰ ਨਾਲ ਵੱਖੋ-ਵੱਖ ਭਾਗ ਦਿਓ।",
          ),
          work,
        );
      default:
        throw new Error("Unknown SRI variant " + s.variant);
    }
  }
  const pair = (a: string, b: string) =>
    t(
      `Let ${math("A=" + a)} and ${math("B=" + b)}.`,
      `मान लीजिए ${math("A=" + a)} और ${math("B=" + b)} हैं।`,
      `ਮੰਨ ਲਓ ਕਿ ${math("A=" + a)} ਅਤੇ ${math("B=" + b)} ਹਨ।`,
    ) +
    " " +
    choose;
  const b = (s.base ?? s.b)!,
    c = s.commonBase!,
    r = s.radicand!,
    m = s.m!,
    n = s.n!,
    e = s.exponent!;
  const product = t(
    "When multiplying powers of the same base, add the exponents.",
    "समान आधार वाली घातों को गुणा करते समय घातांक जोड़ते हैं।",
    "ਇੱਕੋ ਆਧਾਰ ਵਾਲੀਆਂ ਘਾਤਾਂ ਦਾ ਗੁਣਾ ਕਰਨ ਲਈ ਘਾਤ ਅੰਕ ਜੋੜਦੇ ਹਾਂ।",
  );
  const division = t(
    "When dividing powers of the same base, subtract the second exponent from the first.",
    "समान आधार होने पर पहले घातांक में से दूसरा घटाते हैं।",
    "ਜਦੋਂ ਆਧਾਰ ਇੱਕੋ ਹੋਵੇ ਤਾਂ ਪਹਿਲੇ ਘਾਤ ਅੰਕ ਵਿੱਚੋਂ ਦੂਜਾ ਘਟਾਉਂਦੇ ਹਾਂ।",
  );
  const same = t(
    "Write both sides with the same base. Their exponents must then be equal.",
    "दोनों पक्षों का आधार समान करने पर घातांक बराबर होंगे।",
    "ਦੋਵੇਂ ਪਾਸੇ ਆਧਾਰ ਇੱਕੋ ਕਰਨ ਨਾਲ ਘਾਤ ਅੰਕ ਬਰਾਬਰ ਹੋਣਗੇ।",
  );
  const reciprocal = t(
    "A negative exponent gives the reciprocal of the corresponding positive power.",
    "ऋणात्मक घातांक को धनात्मक करने के लिए आधार को उलट देते हैं।",
    "ਰਿਣਾਤਮਕ ਘਾਤ ਅੰਕ ਨੂੰ ਧਨਾਤਮਕ ਕਰਨ ਲਈ ਆਧਾਰ ਨੂੰ ਉਲਟ ਦਿੰਦੇ ਹਾਂ।",
  );
  const powerRule = t(
    "To raise a power to another power, multiply the exponents.",
    "घात पर घात लगाने के लिए दोनों घातांकों को गुणा करते हैं।",
    "ਘਾਤ ਉੱਤੇ ਹੋਰ ਘਾਤ ਲਾਉਣ ਲਈ ਦੋਵੇਂ ਘਾਤ ਅੰਕਾਂ ਦਾ ਗੁਣਾ ਕਰਦੇ ਹਾਂ।",
  );
  const fractional = t(
    "Take the root indicated by the denominator. Then raise it to the power given by the numerator.",
    "हर से पता चलता है कि कौन-सा मूल लेना है। फिर अंश के बराबर घात लगाते हैं।",
    "ਹਰ ਦੱਸਦਾ ਹੈ ਕਿ ਕਿਹੜਾ ਮੂਲ ਕੱਢਣਾ ਹੈ। ਫਿਰ ਅੰਸ਼ ਦੇ ਬਰਾਬਰ ਘਾਤ ਲਾਉਂਦੇ ਹਾਂ।",
  );
  const common = t(
    `Write each term as a power of ${math(c)}.`,
    `हर पद को ${math(c)} की घात के रूप में लिखते हैं।`,
    `ਹਰੇਕ ਪਦ ਨੂੰ ${math(c)} ਦੀ ਘਾਤ ਵਜੋਂ ਲਿਖਦੇ ਹਾਂ।`,
  );
  const v = s.visible1!,
    w = s.visible2!,
    a = s.a!,
    k = s.knownValue!;
  switch (id) {
    case "C001-A":
      return done(simplify(`${pow(b, m)}\\times ${pow(b, n)}`), product, pow(b, `${m}+${n}`));
    case "C001-B":
      return done(simplify(frac(pow(b, s.top!), pow(b, n))), division, pow(b, `${s.top}-${n}`));
    case "C001-C":
      if ((+m * +n) % 2 === 0 && pick("direct", "nested") === "nested")
        return done(
          simplify(pow("(" + pow("(-" + b + ")", -Number(m)) + ")", -Number(n))),
          powerRule,
          pow("(-" + b + ")", +m * +n),
        );
      return done(simplify(pow(`(${pow(b, m)})`, n)), powerRule, pow(b, `${m}\\times ${n}`));
    case "C001-D":
    case "C001-H":
      return done(
        simplify(frac(`${pow(b, m)}\\times ${pow(b, n)}`, pow(b, s.p!))),
        product + " " + division,
        pow(b, `${m}+${n}-${s.p}`),
      );
    case "C001-E":
      return done(
        value(pow(b, 0)),
        t(
          "Any non-zero number divided by itself equals one.",
          "किसी शून्येतर संख्या को उसी से भाग देने पर एक मिलता है।",
          "ਸਿਫ਼ਰ ਤੋਂ ਵੱਖਰੀ ਕਿਸੇ ਵੀ ਸੰਖਿਆ ਨੂੰ ਉਸੇ ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਇੱਕ ਮਿਲਦਾ ਹੈ।",
        ),
        `${pow(b, 0)}=${pow(b, "1-1")}=${frac(b, b)}=1`,
      );
    case "C001-F":
    case "C001-G":
    case "C003-D": {
      const div = id === "C001-G",
        l = div ? s.numeratorBase! : (b ?? v),
        h = div ? s.denominatorBase! : (s.secondBase ?? w);
      const op = div ? "\\div " : "\\times ";
      return done(
        simplify(pow(l, e) + op + pow(h, e)),
        t(
          "Both exponents are equal, so combine the bases first.",
          "दोनों घातांक समान हैं, इसलिए पहले आधारों पर दी गई क्रिया करते हैं।",
          "ਦੋਵੇਂ ਘਾਤ ਅੰਕ ਇੱਕੋ ਹਨ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਆਧਾਰਾਂ ਉੱਤੇ ਦਿੱਤੀ ਕਿਰਿਆ ਕਰਦੇ ਹਾਂ।",
        ),
        pow(`(${l}${op}${h})`, e) + "=" + pow(div ? +l / +h : +l * +h, e),
        ...(id === "C003-D"
          ? [pow(`(${pow(c, basePower(+l * +h, c))})`, e) + "=" + pow(c, basePower(+l * +h, c) * +e)]
          : []),
      );
    }

    case "C002-A":
      return done(value(pow(b, e)), reciprocal, frac(1, pow(b, -Number(e))));
    case "C002-B":
      return done(
        value(pow(b, s.positive!) + "\\times " + pow(b, s.negativeExponent!)),
        product,
        pow(b, `${s.positive}${s.negativeExponent}`) + "=" + pow(b, +s.positive! + +s.negativeExponent!),
      );
    case "C002-C":
    case "C002-D":
    case "C002-E":
    case "C002-F":
    case "C002-G":
    case "C002-H":
    case "C002-J":
    case "C002-K": {
      const d = s.denominator ?? s.rootIndex ?? 2,
        p = Number(s.numerator ?? (id === "C002-H" ? -3 : 1)),
        base = formula(String(s.surfaceBase ?? b));
      const expr = pow(+b > 0 ? base : `(${base})`, s.decimalExponent ?? frac(p, d));
      if (id === "C002-K")
        return done(
          value(expr),
          t(
            "An even power of a real number cannot be negative.",
            "किसी वास्तविक संख्या की सम घात ऋणात्मक नहीं हो सकती।",
            "ਕਿਸੇ ਵਾਸਤਵਿਕ ਸੰਖਿਆ ਦੀ ਜਿਸਤ ਘਾਤ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੋ ਸਕਦੀ।",
          ),
          `x^{${d}}\\ge 0>${b}`,
        );
      const u =
        s.rootNumerator != null
          ? frac(s.rootNumerator, s.rootDenominator!)
          : id === "C002-H"
            ? frac(1, Math.sqrt(+String(b).split("/")[1]!))
            : Math.round(Math.sign(+b) * Math.pow(Math.abs(+b), 1 / +d));
      const raised = pow(`(${u})`, Math.abs(p));
      return done(
        value(expr),
        fractional + (p < 0 ? " " + reciprocal : ""),
        ...(s.decimalExponent ? [`${s.decimalExponent}=${frac(p, d)}`] : []),
        `${root(base, d)}=${u}`,
        ...(p === 1 ? [] : [p < 0 ? frac(1, Math.abs(p) === 1 ? u : raised) : raised]),
      );
    }
    case "C002-I":
      return done(
        value(pow(0, e)),
        +e === 0
          ? t(
              "In elementary arithmetic the zero exponent rule requires a non-zero base.",
              "शून्य घातांक का नियम तभी लागू होता है जब आधार शून्य न हो।",
              "ਸਿਫ਼ਰ ਘਾਤ ਅੰਕ ਦਾ ਨਿਯਮ ਤਾਂ ਹੀ ਲਾਗੂ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਆਧਾਰ ਸਿਫ਼ਰ ਨਾ ਹੋਵੇ।",
            )
          : reciprocal +
              " " +
              t("Division by zero is undefined.", "शून्य से भाग अपरिभाषित है।", "ਸਿਫ਼ਰ ਨਾਲ ਭਾਗ ਪਰਿਭਾਸ਼ਿਤ ਨਹੀਂ ਹੈ।"),
        +e === 0 ? "a^0=1\\quad(a\\ne0)" : frac(1, pow(0, -Number(e))) + "=" + frac(1, 0),
      );
    case "C003-A":
    case "C003-F":
    case "C003-B": {
      const div = id === "C003-B",
        l = s.numeratorExponent ?? m,
        h = s.denominatorExponent ?? n,
        p = basePower(v, c),
        j = basePower(w, c);
      return done(
        simplify(div ? frac(pow(v, l), pow(w, h)) : pow(v, l) + "\\times " + pow(w, h)),
        common,
        `${v}=${pow(c, p)},\\quad ${w}=${pow(c, j)}`,
        pow(c, `${p}\\times ${l}${div ? "-" : "+"}${j}\\times ${h}`),
      );
    }
    case "C003-C": {
      const rec = s.reciprocalBase!,
        j = basePower(String(rec).split("/")[1]!, c);
      return done(
        simplify(
          pow(`(${formula(String(rec))})`, s.reciprocalExponent!) + "\\times " + pow(c, s.positivePower!),
        ),
        reciprocal,
        `${formula(String(rec))}=${pow(c, -j)}`,
        pow(c, `${-j * Number(s.reciprocalExponent)}+${s.positivePower}`),
      );
    }
    case "C003-E":
      return done(
        value(
          `${pow(c, s.positive!)}\\times ${pow(s.cubeBase!, s.negativeExponent!)}\\times ${pow(s.rootBase!, formula(String(s.fractionalExponent)))}`,
        ),
        common,
        `${s.cubeBase}=${pow(c, 3)},\\quad ${s.rootBase}=${pow(c, 2)}`,
        pow(
          c,
          `${s.positive}${signed(3 * Number(s.negativeExponent))}+${String(s.fractionalExponent).split("/")[0]}`,
        ),
      );
    case "C004-A":
    case "C004-B":
    case "C004-C": {
      const j = s.increment ?? s.decrement ?? s.multiplier!,
        x = pow(b, "x"),
        target = pow(b, id === "C004-C" ? j + "x" : `x${s.increment ? "+" : "-"}${j}`);
      return done(
        given(x + "=" + k, target),
        s.increment ? product : s.decrement ? division : powerRule,
        `${target}=${s.increment ? k + "\\times " + pow(b, j) : s.decrement ? frac(k, pow(b, j)) : pow(k, j)}`,
      );
    }
    case "C004-D": {
      const plus = s.mode === "sum";
      return done(
        given(`${b}^p=${s.pValue},\\;${b}^q=${s.qValue}`, pow(b, plus ? "p+q" : "p-q")),
        plus ? product : division,
        plus ? `${s.pValue}\\times ${s.qValue}` : frac(s.pValue!, s.qValue!),
      );
    }
    case "C004-E":
      return done(given(`(${pow(b, s.p!)})^n=${pow(b, s.q!)}`, "n"), powerRule, `${coef(s.p!)}n=${s.q}`);
    case "C004-F":
    case "C004-G": {
      const ratio = +s.transformedValue! / +k;
      return done(
        given(`${b}^x=${k},\\;${b}^{x+k}=${s.transformedValue}`, id === "C004-F" ? "k" : pow(b, "x+2k")),
        division,
        `${b}^k=${frac(s.transformedValue!, k)}=${ratio}`,
        id === "C004-F"
          ? `${ratio}=${pow(b, basePower(ratio, b))}`
          : `${b}^{x+2k}=${s.transformedValue}\\times ${ratio}`,
      );
    }
    case "C005-A":
    case "C005-B":
    case "C005-H": {
      const left = coef(s.coefficient ?? 1) + "x" + signed(Number(s.shift ?? 0)),
        right = s.targetExponent!,
        target = s.derivedShift ? pow(b, "x+" + s.derivedShift) : "x",
        x = (+right - Number(s.shift ?? 0)) / Number(s.coefficient ?? 1);
      if (id === "C005-A")
        return done(
          given(pow(b, left) + "=" + Number(b) ** Number(right), target),
          same,
          Number(b) ** Number(right) + "=" + pow(b, right),
        );
      return done(
        given(pow(b, left) + "=" + pow(b, right), target),
        same,
        `${left}=${right}`,
        ...(s.derivedShift ? [`x=${x},\\quad ${target}=${pow(b, x + Number(s.derivedShift))}`] : []),
      );
    }
    case "C005-C":
      return done(
        given(pow(v, "x") + "=" + pow(w, s.rightExponent!), "x"),
        same,
        `${v}=${pow(c, basePower(v, c))},\\quad ${w}=${pow(c, basePower(w, c))}`,
        `${coef(basePower(v, c))}x=${basePower(w, c)}\\times ${s.rightExponent}`,
      );
    case "C005-I":
      return done(
        given(pow(b, "x" + signed(+s.shift!)) + "=" + pow(`(${frac(1, b)})`, s.reciprocalExponent!), "x"),
        reciprocal,
        `x${signed(+s.shift!)}=-${s.reciprocalExponent}`,
      );
    case "C005-D":
    case "C005-E": {
      const op = id === "C005-D" ? "+" : "-",
        f = Number(b) ** Number(s.offset) + (op === "+" ? 1 : -1);
      return done(
        given(`${b}^{x+${s.offset}}${op}${b}^x=${s.target}`, "x"),
        t(
          `Factor out ${math(b + "^x")}.`,
          `${math(b + "^x")} को उभयनिष्ठ लेते हैं।`,
          `${math(b + "^x")} ਨੂੰ ਸਾਂਝਾ ਕੱਢਦੇ ਹਾਂ।`,
        ),
        `${b}^x(${pow(b, s.offset!)}${op}1)=${s.target}`,
        `${b}^x=${frac(s.target!, f)}=${+s.target! / f}`,
      );
    }
    case "C005-F": {
      const h = s.companionRoot!,
        p = +s.sum! - +h,
        eq = math(`${b}^{2x}-${s.sum}\\cdot ${b}^x+${s.product}=0`);
      return done(
        t(
          `Find the integer ${math("x")} satisfying ${eq}.`,
          `${eq} में ${math("x")} का पूर्णांक मान ज्ञात कीजिए।`,
          `${eq} ਵਿੱਚ ${math("x")} ਦਾ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
        ),
        t(
          `Set ${math("y=" + b + "^x")}. Of the two roots, only ${math(p)} is an integer power of ${math(b)}.`,
          `${math("y=" + b + "^x")} मानते हैं। दोनों मूलों में केवल ${math(p)} ही ${math(b)} की पूर्णांक घात है।`,
          `${math("y=" + b + "^x")} ਮੰਨੋ। ਦੋਵਾਂ ਮੂਲਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ${math(p)} ਹੀ ${math(b)} ਦੀ ਪੂਰਨ ਅੰਕ ਘਾਤ ਹੈ।`,
        ),
        `(y-${p})(y-${h})=0`,
        `${b}^x=${p}=${pow(b, basePower(p, b))}`,
      );
    }
    case "C005-G": {
      const l = +s.commonExponent!,
        p = basePower(a, c),
        j = basePower(b, c);
      return done(
        given(`${a}^x=${b}^y=${+a * +b}^{-z}=${pow(c, l)}`, "x+y+z"),
        same,
        `${coef(p)}x=${coef(j)}y=-${p + j}z=${l}`,
        `x+y+z=${l / p}+${l / j}-${l / (p + j)}`,
      );
    }

    case "C006-A":
    case "C006-D":
    case "C006-G":
    case "C006-B": {
      const list =
        id === "C006-B"
          ? [s.A, s.B, s.C]
          : id === "C006-G"
            ? [s.quantityA, s.quantityB]
            : [v + "^" + (s.firstExponent ?? m), w + "^" + (s.secondExponent ?? n)];
      const terms = list.map((x) => formula(String(x)));
      const eq = terms.map((x, i) => "ABC"[i] + "=" + x).join(",\\;");
      return done(
        list.length === 3
          ? t(
              `Arrange ${math(eq)} in ascending order.`,
              `${math(eq)} को बढ़ते क्रम में लिखिए।`,
              `${math(eq)} ਨੂੰ ਵਧਦੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।`,
            )
          : pair(terms[0]!, terms[1]!),
        common,
        ...list.map((x, i) => {
          const [base, p] = String(x).split("^");
          return "ABC"[i] + "=" + terms[i] + "=" + pow(c, basePower(base!, c) * Number(p));
        }),
      );
    }
    case "C006-C": {
      const x = s.firstBase!,
        y = s.secondBase!;
      return done(
        pair(pow(x, e), pow(y, e)),
        +e < 0
          ? reciprocal
          : t(
              "For a positive integer exponent, the larger positive base gives the larger power.",
              "धनात्मक पूर्णांक घातांक के लिए बड़े धनात्मक आधार का मान अधिक होगा।",
              "ਜੇ ਘਾਤ ਅੰਕ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਹੋਵੇ ਤਾਂ ਵੱਡੇ ਧਨਾਤਮਕ ਆਧਾਰ ਵਾਲੀ ਘਾਤ ਦਾ ਮੁੱਲ ਵੱਧ ਹੁੰਦਾ ਹੈ।",
            ),
        ...[x, y].map(
          (u, i) => "AB"[i] + "=" + (+e < 0 ? frac(1, pow(u, -Number(e))) : String(Number(u) ** Number(e))),
        ),
      );
    }
    case "C006-E":
    case "C006-F": {
      const domain = math("a,b>0,\\;m,n\\in\\mathbb{Z}");
      const intro = t(`For ${domain},`, `यदि ${domain} हैं, तो`, `ਜੇ ${domain} ਹਨ ਤਾਂ`);
      const verify = (key: string) =>
        (
          ({
            ZERO_POWER_ZERO: "a^0=1",
            POWER_ADD_EXP: laws.POWER_OF_POWER,
            DIV_ADD_EXP: laws.DIV_SAME_BASE,
            BINOMIAL_POWER: "(a+b)^2=a^2+2ab+b^2",
            ADD_EXPONENTS_ON_SUM: "2^2+2^3=12\\ne 2^5",
          }) as Record<string, string>
        )[key] ?? laws[key]!;
      if (id === "C006-E") {
        const ask = pick(
          "which identity always holds?",
          "which equation is true for all such values?",
          "which of these is an identity?",
        );
        return done(
          intro + " " + t(ask, "कौन-सी सर्वसमिका सही है?", "ਕਿਹੜੀ ਸਮੀਕਰਨ ਹਰ ਵਾਰ ਸਹੀ ਹੈ?"),
          t(
            "Check each option against the corresponding rule.",
            "हर विकल्प की जाँच उसके सही नियम से करें।",
            "ਹਰੇਕ ਵਿਕਲਪ ਨੂੰ ਉਸ ਦੇ ਸਹੀ ਨਿਯਮ ਨਾਲ ਮਿਲਾਓ।",
          ),
          ...new Set(q.options.map((o) => verify(o.canonicalKey.slice(6)))),
        );
      }
      return done(
        intro +
          " " +
          t("which statements are true?", "कौन-से कथन सही हैं?", "ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?") +
          "\n\nI. " +
          math(laws[String(s.statementI)]!) +
          "\n\nII. " +
          math(laws[String(s.statementII)]!),
        t(
          "Compare I and II with these identities and examples.",
          "दोनों कथनों को इन सही संबंधों से मिलाइए।",
          "ਦੋਵੇਂ ਕਥਨਾਂ ਨੂੰ ਇਨ੍ਹਾਂ ਸਹੀ ਸੰਬੰਧਾਂ ਨਾਲ ਮਿਲਾਓ।",
        ),
        verify(String(s.statementI)),
        verify(String(s.statementII)),
      );
    }
    case "C007-A":
    case "C007-B":
    case "C007-C":
    case "C012-A": {
      const d = +s.index!;
      let factor = 1;
      for (let i = 2; i ** d <= +r; i++) if (+r % i ** d === 0) factor = i;
      const rest = +r / factor ** d;
      return done(
        simplify(root(r, d)),
        t(
          `Take out the factor ${math(pow(factor, d))} as ${math(factor)}.`,
          `${math(pow(factor, d))} का मूल लेकर ${math(factor)} को बाहर निकालते हैं।`,
          `${math(pow(factor, d))} ਦਾ ਮੂਲ ਕੱਢ ਕੇ ${math(factor)} ਨੂੰ ਬਾਹਰ ਲਿਆਉਂਦੇ ਹਾਂ।`,
        ),
        `${r}=${pow(factor, d)}\\times ${rest}`,
        `${root(r, d)}=${factor}${root(rest, d)}`,
      );
    }
    case "C007-D": {
      const d = +s.index!,
        j = Math.floor((+r) ** (1 / d) + 1e-9);
      return done(
        classify(root(r, d)),
        t(
          "An integer has a rational root of this order only if it is a perfect power of that order.",
          "पूर्णांक का मूल तभी परिमेय होगा जब वह इसी घात का पूर्ण मान हो।",
          "ਪੂਰਨ ਅੰਕ ਦਾ ਮੂਲ ਪਰਿਮੇਯ ਤਾਂ ਹੀ ਹੋਵੇਗਾ ਜੇ ਉਹ ਇਸੇ ਦਰਜੇ ਦੀ ਪੂਰੀ ਘਾਤ ਹੋਵੇ।",
        ),
        s.rationalMode ? `${r}=${pow(j, d)}` : `${pow(j, d)}<${r}<${pow(j + 1, d)}`,
      );
    }
    case "C007-F": {
      const x = root(pow("a", s.numerator!), s.index!),
        y = pow("a", frac(s.numerator!, s.index!)),
        toPower = s.direction === "RADICAL_TO_INDEX";
      const term = math(toPower ? x : y);
      return done(
        t(
          `For ${math("a>0")}, write ${term} ${toPower ? "as a power" : "in radical form"}.`,
          `यदि ${math("a>0")} है, तो ${term} को ${toPower ? "घात" : "मूल"} के रूप में लिखिए।`,
          `ਜੇ ${math("a>0")} ਹੈ ਤਾਂ ${term} ਨੂੰ ${toPower ? "ਘਾਤ" : "ਮੂਲ"} ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।`,
        ),
        fractional,
        x + "=" + y,
      );
    }
    case "C007-E":
    case "C008-A":
    case "C008-B": {
      const residual = s.residual ?? r,
        l = s.factor ?? s.coefficient ?? a,
        h = s.second ?? s.coefficient ?? b,
        rad = root(residual),
        op = s.operation!;
      const x = (id === "C008-A" ? coef(l) + rad : root(s.composite ?? r)) + op + coef(h) + rad;
      return done(
        classification ? classify(x) : simplify(x),
        t(
          "Once the roots match, combine their coefficients.",
          "मूल समान होने पर उनके गुणांकों को जोड़ते या घटाते हैं।",
          "ਮੂਲ ਇੱਕੋ ਜਿਹੇ ਹੋਣ ’ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਗੁਣਾਂਕ ਜੋੜਦੇ ਜਾਂ ਘਟਾਉਂਦੇ ਹਾਂ।",
        ),
        ...(id === "C008-A" ? [] : [`${root(s.composite ?? r)}=${l}${rad}`]),
        `(${l}${op}${h})${rad}=${+l + (op === "+" ? +h : -Number(h)) === 0 ? 0 : coef(+l + (op === "+" ? +h : -Number(h))) + rad}`,
      );
    }
    case "C008-C":
    case "C008-D": {
      const div = id === "C008-D",
        l = s.leftCoefficient ?? s.numeratorCoefficient!,
        h = s.rightCoefficient ?? s.denominatorCoefficient!,
        p = s.leftRadicand ?? Number(s.commonRadicand) * Number(s.targetRadicand),
        j = s.rightRadicand ?? s.commonRadicand!;
      const left = coef(l) + root(p),
        right = coef(h) + root(j);
      return done(
        simplify(div ? frac(left, right) : `(${left})(${right})`),
        t(
          "Deal with the coefficients and the square roots separately.",
          "गुणांकों और वर्गमूलों की गणना अलग-अलग करते हैं।",
          "ਗੁਣਾਂਕਾਂ ਅਤੇ ਵਰਗ ਮੂਲਾਂ ਦਾ ਹਿਸਾਬ ਵੱਖੋ-ਵੱਖ ਕਰੋ।",
        ),
        div ? frac(l, h) + root(frac(p, j)) : `(${l}\\times ${h})${root(+p * +j)}`,
      );
    }
    case "C008-E":
    case "C008-G": {
      const l = s.leftInteger ?? s.integerPart!,
        h = s.rightInteger ?? l,
        x = `(${l}+${root(r)})`,
        y = `(${h}+${root(r)})`;
      return done(
        simplify(id === "C008-E" ? x + "^2" : x + y),
        t(
          "Expand the brackets and combine the terms with the same square root.",
          "कोष्ठक खोलकर समान वर्गमूल वाले पद जोड़ते हैं।",
          "ਬਰੈਕਟਾਂ ਖੋਲ੍ਹ ਕੇ ਇੱਕੋ ਵਰਗ ਮੂਲ ਵਾਲੇ ਪਦ ਜੋੜੋ।",
        ),
        `${+l * +h}+(${l}+${h})${root(r)}+${r}`,
      );
    }
    case "C008-F":
    case "C008-H": {
      const j = s.integerPart!,
        rad = root(r);
      if (classification && !s.rationalMode)
        return done(
          classify(`${j}${rad}+${rad}`),
          t(
            "A non-zero integer times an irrational number is irrational.",
            "अपरिमेय संख्या को शून्येतर पूर्णांक से गुणा करने पर परिणाम अपरिमेय होता है।",
            "ਅਪਰਿਮੇਯ ਸੰਖਿਆ ਨੂੰ ਸਿਫ਼ਰ ਤੋਂ ਵੱਖਰੇ ਪੂਰਨ ਅੰਕ ਨਾਲ ਗੁਣਾ ਕਰਨ ’ਤੇ ਨਤੀਜਾ ਅਪਰਿਮੇਯ ਹੁੰਦਾ ਹੈ।",
          ),
          `(${j}+1)${rad}=${+j + 1}${rad}`,
        );
      const x = `(${j}+${rad})(${j}-${rad})`;
      return done(
        classification ? classify(x) : value(x),
        t(
          "The middle terms cancel when we multiply.",
          "गुणा करने पर बीच के दोनों पद कट जाते हैं।",
          "ਗੁਣਾ ਕਰਨ ’ਤੇ ਵਿਚਕਾਰਲੇ ਦੋਵੇਂ ਪਦ ਕੱਟੇ ਜਾਂਦੇ ਹਨ।",
        ),
        "(a+b)(a-b)=a^2-b^2",
        `${j}^2-${r}=${+j * +j - Number(r)}`,
      );
    }

    case "C009-A":
    case "C009-B":
    case "C009-C":
    case "C009-D":
    case "C009-E":
    case "C009-F":
    case "C009-G":
    case "C009-H": {
      const binomial = s.a != null || s.left != null,
        op = Number(s.sign ?? 1) > 0 ? "+" : "-",
        flip = op === "+" ? "-" : "+";
      const l = s.left != null ? coef(s.p ?? 1) + root(s.left) : String(a),
        h = s.right != null ? coef(s.q ?? 1) + root(s.right) : root(r);
      const den = binomial ? l + op + h : root(r, s.index),
        mult = binomial ? l + flip + h : root((+r) ** (Number(s.index ?? 2) - 1), s.index);
      const x = frac(s.numerator ?? s.k1!, den);
      const method = t(
        `Multiply the numerator and denominator by ${math(mult)}.`,
        `अंश और हर दोनों को ${math(mult)} से गुणा करते हैं।`,
        `ਅੰਸ਼ ਅਤੇ ਹਰ ਦੋਵਾਂ ਨੂੰ ${math(mult)} ਨਾਲ ਗੁਣਾ ਕਰਦੇ ਹਾਂ।`,
      );
      const norm =
        s.left != null
          ? Number(s.p ?? 1) ** 2 * Number(s.left) - Number(s.q ?? 1) ** 2 * Number(s.right)
          : binomial
            ? Number(a) ** 2 - Number(r)
            : +r;
      if (id === "C009-F") {
        const both = x + "+" + frac(s.k2!, mult);
        return done(
          simplify(both),
          t(
            "Use the product of the two denominators as the common denominator.",
            "दोनों हरों के गुणनफल को साझा हर लेते हैं।",
            "ਦੋਵਾਂ ਹਰਾਂ ਦੇ ਗੁਣਨਫਲ ਨੂੰ ਸਾਂਝਾ ਹਰ ਲਓ।",
          ),
          `(${den})(${mult})=${norm}`,
          frac(`${s.k1}(${mult})+${s.k2}(${den})`, norm),
        );
      }
      const steps = [`(${den})(${mult})=${norm}`, frac(`${s.numerator}(${mult})`, norm)];
      if (id === "C009-G" || id === "C009-H") {
        const eq = math(x + "=A+B" + root(r)),
          target = math(id === "C009-G" ? "(A,B)" : "A-B");
        return done(
          t(
            `If ${eq}, where ${math("A,B")} are rational, find ${target}.`,
            `यदि ${eq} और ${math("A,B")} परिमेय संख्याएँ हैं, तो ${target} ज्ञात कीजिए।`,
            `ਜੇ ${eq} ਅਤੇ ${math("A,B")} ਪਰਿਮੇਯ ਸੰਖਿਆਵਾਂ ਹਨ ਤਾਂ ${target} ਪਤਾ ਕਰੋ।`,
          ),
          method,
          ...steps,
          `A=${frac(+s.numerator! * +a, norm)},\\quad B=-${frac(s.numerator!, norm)}`,
          ...(id === "C009-H" ? [`A-B=${frac(+s.numerator! * +a + "+" + s.numerator, norm)}`] : []),
        );
      }
      return done(
        t(
          `Rationalise the denominator of ${math(x)}.`,
          `${math(x)} के हर का परिमेयकरण कीजिए।`,
          `${math(x)} ਦੇ ਹਰ ਨੂੰ ਪਰਿਮੇਯ ਬਣਾਓ।`,
        ),
        method,
        ...steps,
      );
    }
    case "C010-A":
    case "C010-B":
    case "C010-D":
    case "C010-E":
    case "C010-C": {
      const op = Number(s.sign ?? 1) > 0 ? "+" : "-",
        nested = root(`${s.A}${op}2${root(s.B!)}`);
      const rule = t(
        "Square each term, then add or subtract twice their product.",
        "दोनों पदों के वर्ग जोड़ें। फिर उनके गुणनफल का दोगुना चिह्न के अनुसार जोड़ें या घटाएँ।",
        "ਦੋਵੇਂ ਪਦਾਂ ਦੇ ਵਰਗ ਜੋੜੋ। ਫਿਰ ਚਿੰਨ੍ਹ ਅਨੁਸਾਰ ਉਨ੍ਹਾਂ ਦੇ ਗੁਣਨਫਲ ਦਾ ਦੁੱਗਣਾ ਜੋੜੋ ਜਾਂ ਘਟਾਓ।",
      );
      const identity = `(${root("m")}${op}${root("n")})^2=m+n${op}2${root("mn")}`;
      if (id === "C010-D")
        return done(
          given(`(${root(m)}${op}${root(n)})^2=A${op}2${root("B")},\\;A,B\\in\\mathbb{N}`, "(A,B)"),
          rule,
          identity,
          `A=${m}+${n},\\quad B=${m}\\times ${n}`,
        );
      if (id === "C010-E")
        return done(
          given(`${nested}=${root(s.known!)}+${root("x")}`, "x"),
          rule,
          identity,
          `${s.known}+x=${s.A},\\quad ${s.known}x=${s.B}`,
        );
      if (id === "C010-C") {
        const d = Number(s.discriminant),
          j = Math.floor(Math.sqrt(d)),
          yes = Number.isInteger(Math.sqrt(d));
        labels.DENESTABLE = t("Yes, in exactly one way", "हाँ, केवल एक तरह से", "ਹਾਂ, ਸਿਰਫ਼ ਇੱਕ ਤਰੀਕੇ ਨਾਲ");
        labels.NOT_DENESTABLE = t("No", "नहीं", "ਨਹੀਂ");
        labels.ALWAYS = t("Yes, in more than one way", "हाँ, एक से अधिक तरह से", "ਹਾਂ, ਇੱਕ ਤੋਂ ਵੱਧ ਤਰੀਕਿਆਂ ਨਾਲ");
        const eq = math(nested + "=" + root("m") + "+" + root("n")),
          cond = math("m\\ge n\\ge0");
        return done(
          t(
            `Can ${eq} hold for integers ${cond}?`,
            `क्या पूर्णांकों ${cond} के लिए ${eq} संभव है?`,
            `ਕੀ ਪੂਰਨ ਅੰਕਾਂ ${cond} ਲਈ ${eq} ਸੰਭਵ ਹੈ?`,
          ),
          t(
            "Check whether the sum squared minus four times the product is a perfect square. Its square root gives the difference.",
            "योग के वर्ग से गुणनफल का चार गुना घटाएँ। यदि पूर्ण वर्ग मिले, तो उसका वर्गमूल दोनों संख्याओं का अंतर होगा।",
            "ਜੋੜ ਦੇ ਵਰਗ ਵਿੱਚੋਂ ਗੁਣਨਫਲ ਦਾ ਚਾਰ ਗੁਣਾ ਘਟਾਓ। ਜੇ ਪੂਰਨ ਵਰਗ ਮਿਲੇ ਤਾਂ ਉਸ ਦਾ ਵਰਗ ਮੂਲ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਫ਼ਰਕ ਹੋਵੇਗਾ।",
          ),
          `m+n=${s.A},\\quad mn=${s.B}`,
          `(m-n)^2=${s.A}^2-4\\times ${s.B}=${d}`,
          yes ? `m=${(+s.A! + j) / 2},\\quad n=${(+s.A! - j) / 2}` : `${j}^2<${d}<${j + 1}^2`,
        );
      }
      return done(
        simplify(nested),
        t(
          `Look for two numbers whose sum is ${math(s.A!)} and product is ${math(s.B!)}.`,
          `ऐसी दो संख्याएँ चाहिए जिनका योग ${math(s.A!)} और गुणनफल ${math(s.B!)} हो।`,
          `ਅਜਿਹੀਆਂ ਦੋ ਸੰਖਿਆਵਾਂ ਲੱਭੋ ਜਿਨ੍ਹਾਂ ਦਾ ਜੋੜ ${math(s.A!)} ਅਤੇ ਗੁਣਨਫਲ ${math(s.B!)} ਹੋਵੇ।`,
        ),
        `${m}+${n}=${s.A},\\quad ${m}\\times ${n}=${s.B}`,
        `${nested}=${root(`(${root(m)}${op}${root(n)})^2`)}`,
      );
    }
    case "C010-F": {
      const p = +s.positiveRoot!,
        term = root(s.k! + "+" + root(s.k! + "+" + root(s.k! + "+\\cdots")));
      return done(
        value(term),
        t(
          `Call the value ${math("x")}. The part under the first root repeats, so we use the positive solution.`,
          `मान ${math("x")} मान लें। पहले मूल के अंदर यही व्यंजक दोबारा आता है। इसलिए धनात्मक हल लेंगे।`,
          `ਮੁੱਲ ${math("x")} ਮੰਨੋ। ਪਹਿਲੇ ਮੂਲ ਅੰਦਰ ਇਹੀ ਹਿੱਸਾ ਦੁਹਰਾਇਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਲਈ ਧਨਾਤਮਕ ਹੱਲ ਲਵਾਂਗੇ।`,
        ),
        `x=${root(s.k! + "+x")}`,
        `x^2-x-${s.k}=(x-${p})(x+${p - 1})=0`,
      );
    }
    case "C011-A":
    case "C011-B":
    case "C011-C":
    case "C011-J": {
      const d = Number(s.commonPower ?? 2),
        i = s.firstIndex ?? 2,
        j = s.secondIndex ?? 2;
      const why = t(
        `Both numbers are positive, so raising them to the power ${math(d)} keeps them in the same order.`,
        `दोनों संख्याएँ धनात्मक हैं, इसलिए घात ${math(d)} लगाने पर क्रम नहीं बदलेगा।`,
        `ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਧਨਾਤਮਕ ਹਨ, ਇਸ ਲਈ ਘਾਤ ${math(d)} ਲਾਉਣ ਨਾਲ ਕ੍ਰਮ ਨਹੀਂ ਬਦਲੇਗਾ।`,
      );
      if (id === "C011-J")
        return done(
          pair(root(a) + "+" + root(b), root(s.c!) + "+" + root(s.d!)),
          why,
          `A^2=${s.commonRadicandSum}+2${root(s.firstProduct!)}`,
          `B^2=${s.commonRadicandSum}+2${root(s.secondProduct!)}`,
        );
      return done(
        pair(coef(a ?? 1) + root(s.r!, i), coef(b ?? 1) + root(s.s!, j)),
        why,
        `A^{${d}}=${Number(a ?? 1) ** d * Number(s.r) ** (d / +i)},\\quad B^{${d}}=${Number(b ?? 1) ** d * Number(s.s) ** (d / +j)}`,
      );
    }
    case "C011-D":
    case "C011-E":
    case "C011-I": {
      const x = coef(s.scale ?? 1) + root(n),
        z = Number(s.scaledRadicand ?? n),
        j = Math.floor(Math.sqrt(z));
      const stem =
        id === "C011-I"
          ? t("Which statements are true?", "कौन-से कथन सही हैं?", "ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?") +
            "\n\nI. " +
            math(s.firstTrue ? `${j}<${x}<${j + 1}` : `${x}<${j}`) +
            "\n\nII. " +
            math(x + (s.secondTrue ? "<" : ">") + (j + 1))
          : t(
              `Between which two consecutive integers does ${math(x)} lie?`,
              `${math(x)} किन दो क्रमागत पूर्णांकों के बीच है?`,
              `${math(x)} ਕਿਹੜੇ ਦੋ ਲਗਾਤਾਰ ਪੂਰਨ ਅੰਕਾਂ ਵਿਚਕਾਰ ਹੈ?`,
            );
      return done(
        stem,
        t(
          "Find the consecutive perfect squares on either side of the number.",
          "संख्या के ठीक पहले और बाद के पूर्ण वर्ग ढूँढ़ते हैं।",
          "ਸੰਖਿਆ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਵਾਲੇ ਪੂਰਨ ਵਰਗ ਲੱਭੋ।",
        ),
        ...(s.scale ? [`(${x})^2=${z}`] : []),
        `${j}^2<${z}<${j + 1}^2`,
        `${j}<${x}<${j + 1}`,
      );
    }
    case "C009-I":
    case "C011-F": {
      const h = root(s.b ?? r),
        square = id === "C011-F";
      const op = pick("+", "-"),
        flip = op === "+" ? "-" : "+";
      return done(
        given(`x=${a}${op}${h}`, square ? "x^2+" + frac(1, "x^2") : "x+" + frac(1, "x")),
        t(
          "Changing the sign before the root gives the reciprocal because the product is one.",
          "मूल के पहले का चिह्न बदलने पर गुणनफल एक आता है, इसलिए हमें व्युत्क्रम मिल जाता है।",
          "ਮੂਲ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਚਿੰਨ੍ਹ ਬਦਲਣ ਨਾਲ ਗੁਣਨਫਲ ਇੱਕ ਆਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਉਲਟ ਸੰਖਿਆ ਮਿਲ ਜਾਂਦੀ ਹੈ।",
        ),
        `(${a}+${h})(${a}-${h})=1`,
        `${frac(1, "x")}=${a}${flip}${h},\\quad x+${frac(1, "x")}=${2 * +a}`,
        ...(square ? [`x^2+${frac(1, "x^2")}=(x+${frac(1, "x")})^2-2=${2 * +a}^2-2`] : []),
      );
    }
    case "C011-G":
    case "C011-H": {
      const left = root("x" + signed(+s.c!)),
        d = +s.d!;
      if (id === "C011-G")
        return done(
          given(`${left}=${d},\\;${s.lower}\\le x\\le ${s.upper}`, "x"),
          t(
            "Square both sides, then check the value in the original equation.",
            "दोनों पक्षों का वर्ग करके मूल समीकरण में उत्तर जाँचते हैं।",
            "ਦੋਵੇਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗ ਕਰ ਕੇ ਮੂਲ ਸਮੀਕਰਨ ਵਿੱਚ ਜਵਾਬ ਦੀ ਜਾਂਚ ਕਰੋ।",
          ),
          `x${signed(+s.c!)}=${d * d}`,
          `x=${s.x},\\quad ${root(String(s.x) + signed(+s.c!))}=${d}`,
        );
      const eq = math(left + "=x-" + d),
        xs = math(`${s.extraneous},\\;${s.valid}`);
      return done(
        t(
          `Squaring both sides of ${eq} gives two possible values ${xs}. Which must be rejected?`,
          `${eq} के दोनों पक्षों का वर्ग करने पर दो मान ${xs} मिलते हैं। इनमें से कौन-सा अमान्य है?`,
          `${eq} ਦੇ ਦੋਵੇਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗ ਕਰਨ ’ਤੇ ਦੋ ਮੁੱਲ ${xs} ਮਿਲਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਰੱਦ ਕਰਨਾ ਪਵੇਗਾ?`,
        ),
        t(
          "The square root is never negative, so the right side must also be non-negative.",
          "वर्गमूल ऋणात्मक नहीं होता, इसलिए दायाँ पक्ष भी ऋणात्मक नहीं हो सकता।",
          "ਵਰਗ ਮੂਲ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੁੰਦਾ, ਇਸ ਲਈ ਸੱਜਾ ਪਾਸਾ ਵੀ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੋ ਸਕਦਾ।",
        ),
        `x-${d}\\ge0`,
        `${s.extraneous}-${d}=${+s.extraneous! - d}<0`,
      );
    }
    case "C012-B":
      return done(
        value(pow(s.visibleBase!, frac(s.numerator!, s.denominator!))),
        fractional,
        `${root(s.visibleBase!, s.denominator!)}=${s.root}`,
        pow(s.root!, s.numerator!),
      );
    case "C012-C": {
      const x = root(pow(b, s.numerator!), s.denominator!),
        y = pow(b, frac(s.numerator!, s.denominator!));
      return done(pair(x, y), fractional, `${x}=${y}`);
    }
    case "C012-D":
      return done(
        given(root(pow(b, "x" + signed(+s.shift!))) + "=" + s.target, "x"),
        t(
          "Square both sides and compare the exponents.",
          "दोनों पक्षों का वर्ग करके घातांक बराबर रखते हैं।",
          "ਦੋਵੇਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗ ਕਰ ਕੇ ਘਾਤ ਅੰਕ ਬਰਾਬਰ ਰੱਖੋ।",
        ),
        `${s.target}=${pow(b, s.targetExponent!)}`,
        `x${signed(+s.shift!)}=2\\times ${s.targetExponent}`,
      );
    case "C012-E":
      return done(
        value(`${s.r}\\times (${root(r)})^{-2}`),
        reciprocal,
        `${frac(s.r!, `(${root(r)})^2`)}=${frac(s.r!, r)}`,
      );
    default:
      throw new Error("Missing Surds and Indices wording for " + id);
  }
}
