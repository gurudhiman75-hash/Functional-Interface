type Condition = { modulus: number; residue: number };

// Use the canonical state for each language. A divisor and its remainder
// always travel together, even when the question contains three conditions.
export function remainderStem(
  qlId: string,
  seed: number,
  state: Readonly<Record<string, unknown>>,
  language = "en",
): string | undefined {
  const form = (Math.imul(seed ^ 0x61c88647, 0x9e3779b1) >>> 0) % 3;
  if (!form) return;
  const t = (en: string, hi: string, pa: string) =>
    language === "hi" ? hi : language === "pa" ? pa : en;
  const first = form === 1;
  const s = state as Record<string, any>;
  const n = Number(qlId.slice(-3));
  const math = (x: string) => `\\(${x}\\)`;
  const range = () => math(`${s.lower}\\le x\\le ${s.upper}`);
  const mod = s.modulus,
    r = s.residue;
  const ask = (expr: string, by: number) =>
    first
      ? t(
          `Find the remainder on dividing ${expr} by ${by}.`,
          `${expr} को ${by} से भाग देने पर कितना शेष बचेगा?`,
          `${expr} ਨੂੰ ${by} ਨਾਲ ਵੰਡਣ ’ਤੇ ਕਿੰਨਾ ਬਾਕੀ ਬਚੇਗਾ?`,
        )
      : t(
          `If ${expr} = ${by}q + r, where q and r are integers and 0 ≤ r < ${by}, find r.`,
          `यदि ${expr} = ${by}q + r है, q और r पूर्णांक हैं और 0 ≤ r < ${by} है, तो r ज्ञात कीजिए।`,
          `ਜੇ ${expr} = ${by}q + r ਹੈ, q ਅਤੇ r ਪੂਰਨ ਅੰਕ ਹਨ ਤੇ 0 ≤ r < ${by} ਹੈ ਤਾਂ r ਪਤਾ ਕਰੋ।`,
        );
  const condition = (x: string | number, c: Condition) =>
    t(
      `${x} leaves remainder ${c.residue} on division by ${c.modulus}.`,
      `${x} को ${c.modulus} से भाग देने पर शेषफल ${c.residue} है।`,
      `${x} ਨੂੰ ${c.modulus} ਨਾਲ ਵੰਡਣ ’ਤੇ ਬਾਕੀ ${c.residue} ਹੈ।`,
    );
  if (n === 167) return ask(math(`${s.base}^{${s.exponent}}`), mod);
  if (n === 177)
    return ask(
      math(
        `1+${s.base}+${s.base}^{2}+\\cdots+${s.base}^{${s.highestExponent}}`,
      ),
      mod,
    );
  if (n === 183) {
    if (first) return ask(String(s.digit).repeat(s.length), mod);
    return t(
      `A number has ${s.length} digits, all equal to ${s.digit}. Find the remainder on dividing this number by ${mod}.`,
      `${s.length} अंकों की एक संख्या का हर अंक ${s.digit} है। संख्या को ${mod} से भाग देने पर क्या शेष बचेगा?`,
      `${s.length} ਅੰਕਾਂ ਦੀ ਇੱਕ ਸੰਖਿਆ ਦਾ ਹਰ ਅੰਕ ${s.digit} ਹੈ। ਇਸ ਸੰਖਿਆ ਨੂੰ ${mod} ਨਾਲ ਵੰਡਣ ’ਤੇ ਕਿੰਨਾ ਬਾਕੀ ਬਚੇਗਾ?`,
    );
  }
  if (n === 168 || n === 169 || n === 175) {
    const product = n === 175 ? `${s.x}a` : `${s.a}x`;
    const info = first
      ? t(
          `For an integer q, ${product} = ${mod}q + ${s.b}.`,
          `किसी पूर्णांक q के लिए ${product} = ${mod}q + ${s.b} है।`,
          `ਕਿਸੇ ਪੂਰਨ ਅੰਕ q ਲਈ ${product} = ${mod}q + ${s.b} ਹੈ।`,
        )
      : t(
          `The remainder on dividing ${product} by ${mod} must be ${s.b}.`,
          `${product} को ${mod} से भाग देने पर शेषफल ${s.b} होना चाहिए।`,
          `${product} ਨੂੰ ${mod} ਨਾਲ ਵੰਡਣ ’ਤੇ ਬਾਕੀ ${s.b} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`,
        );
    const question =
      n === 175
        ? t(
            "Which of the given values of a satisfies this condition?",
            "a का कौन-सा मान यह शर्त पूरी करता है?",
            "a ਦਾ ਕਿਹੜਾ ਮੁੱਲ ਇਹ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦਾ ਹੈ?",
          )
        : n === 169
          ? t(
              "Which statement about the possible integer values of x is correct?",
              "x के संभावित पूर्णांक मानों के बारे में कौन-सा कथन सही है?",
              "x ਦੇ ਸੰਭਵ ਪੂਰਨ ਅੰਕ ਮੁੱਲਾਂ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
            )
          : s.mode === "LINEAR_CONGRUENCE_MULTIPLE_CLASSES"
            ? t(
                `How many integers x satisfy this condition for 0 ≤ x < ${mod}?`,
                `0 ≤ x < ${mod} में कितने पूर्णांक x यह शर्त पूरी करते हैं?`,
                `0 ≤ x < ${mod} ਵਿੱਚ ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ x ਇਹ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦੇ ਹਨ?`,
              )
            : t(
                "Find the smallest positive integer x.",
                "सबसे छोटा धनात्मक पूर्णांक x ज्ञात कीजिए।",
                "ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ x ਪਤਾ ਕਰੋ।",
              );
    return (n === 175 ? `x = ${s.x}. ` : "") + info + " " + question;
  }
  if (n === 176)
    return first
      ? t(
          `If ${s.value} = mq + ${r}, where q is an integer and m > ${r}, which of the given integers can be m?`,
          `यदि ${s.value} = mq + ${r} है, q पूर्णांक है और m > ${r} है, तो m का कौन-सा पूर्णांक मान संभव है?`,
          `ਜੇ ${s.value} = mq + ${r} ਹੈ, q ਪੂਰਨ ਅੰਕ ਹੈ ਤੇ m > ${r} ਹੈ ਤਾਂ m ਦਾ ਕਿਹੜਾ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਸੰਭਵ ਹੈ?`,
        )
      : t(
          `A shopkeeper packs ${s.value} pens into full boxes of equal capacity and has ${r} pens left, too few to fill another box. Which option could be the number of pens per box?`,
          `${s.value} पेन बराबर क्षमता के डिब्बों में भरने पर ${r} पेन बचे, जिनसे एक और डिब्बा नहीं भर सकता। एक डिब्बे में कितने पेन आ सकते हैं?`,
          `${s.value} ਪੈੱਨ ਬਰਾਬਰ ਸਮਰੱਥਾ ਦੇ ਡੱਬਿਆਂ ਵਿੱਚ ਭਰਨ ’ਤੇ ${r} ਪੈੱਨ ਬਚੇ ਜਿਨ੍ਹਾਂ ਨਾਲ ਇੱਕ ਹੋਰ ਡੱਬਾ ਨਹੀਂ ਭਰ ਸਕਦਾ। ਇੱਕ ਡੱਬੇ ਵਿੱਚ ਕਿੰਨੇ ਪੈੱਨ ਆ ਸਕਦੇ ਹਨ?`,
        );
  if (n === 178) {
    const base = condition(s.least, { modulus: s.m1, residue: s.r1 });
    return first
      ? base +
          " " +
          t(
            `The same number is now divided by ${s.m2}. What is the new remainder?`,
            `अब उसी संख्या को ${s.m2} से भाग देने पर कितना शेष बचेगा?`,
            `ਹੁਣ ਉਸੇ ਸੰਖਿਆ ਨੂੰ ${s.m2} ਨਾਲ ਵੰਡਣ ’ਤੇ ਕਿੰਨਾ ਬਾਕੀ ਬਚੇਗਾ?`,
          )
      : t(
          `A number leaves remainders ${s.r1} and r on division by ${s.m1} and ${s.m2}, respectively. The smallest positive number satisfying both conditions is ${s.least}. What is r?`,
          `एक संख्या को ${s.m1} और ${s.m2} से भाग देने पर क्रमशः ${s.r1} और r बचते हैं। दोनों शर्तें पूरी करने वाली सबसे छोटी धनात्मक संख्या ${s.least} है। r कितना है?`,
          `ਇੱਕ ਸੰਖਿਆ ਨੂੰ ${s.m1} ਅਤੇ ${s.m2} ਨਾਲ ਵੰਡਣ ’ਤੇ ਕ੍ਰਮਵਾਰ ${s.r1} ਅਤੇ r ਬਚਦੇ ਹਨ। ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਨ ਵਾਲੀ ਸਭ ਤੋਂ ਛੋਟੀ ਧਨਾਤਮਕ ਸੰਖਿਆ ${s.least} ਹੈ। r ਕਿੰਨਾ ਹੈ?`,
        );
  }
  if (n === 179) {
    const expr = math(`${s.baseValue}^{${s.exponent}}+${s.add}`);
    const setup = t(
      `Divide ${expr} by ${s.innerModulus} and call the remainder y.`,
      `${expr} को ${s.innerModulus} से भाग देने पर मिले शेषफल को y मानें।`,
      `${expr} ਨੂੰ ${s.innerModulus} ਨਾਲ ਵੰਡਣ ’ਤੇ ਮਿਲੇ ਬਾਕੀ ਨੂੰ y ਮੰਨੋ।`,
    );
    return setup + " " + ask(`(${s.multiplier}y + ${s.shift})`, s.outerModulus);
  }
  if (n === 181 || n === 182) {
    const checks = n === 181 ? s.statements : [s.statementI, s.statementII];
    const statements = checks.map(
      (c: Condition & { candidate?: number }, i: number) => {
        const x = c.candidate ?? "x";
        const text = first
          ? condition(x, c)
          : t(
              `Dividing ${x} by ${c.modulus} gives a remainder of ${c.residue}.`,
              `${x} के लिए भाजक ${c.modulus} और शेषफल ${c.residue} है।`,
              `${x} ਲਈ ਭਾਜਕ ${c.modulus} ਅਤੇ ਬਾਕੀ ${c.residue} ਹੈ।`,
            );
        return `${["I", "II", "III"][i]}. ${text}`;
      },
    );
    const intro =
      n === 181
        ? t(
            "Which of these division results are correct?",
            "भाग के इन परिणामों में से कौन-से सही हैं?",
            "ਭਾਗ ਦੇ ਇਨ੍ਹਾਂ ਨਤੀਜਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੇ ਸਹੀ ਹਨ?",
          )
        : t(
            `An integer x satisfies ${range()}. Which statements are sufficient to find its exact value?`,
            `पूर्णांक x के लिए ${range()} है। x का एक निश्चित मान ज्ञात करने के लिए कौन-से कथन पर्याप्त हैं?`,
            `ਪੂਰਨ ਅੰਕ x ਲਈ ${range()} ਹੈ। x ਦਾ ਇੱਕ ਨਿਸ਼ਚਿਤ ਮੁੱਲ ਪਤਾ ਕਰਨ ਲਈ ਕਿਹੜੇ ਕਥਨ ਕਾਫ਼ੀ ਹਨ?`,
          );
    return [intro, ...statements].join("\n");
  }
  if ([171, 172, 173, 174, 180, 184].includes(n)) {
    const conditions: Condition[] =
      s.constraints ??
      (n === 171
        ? [
            { modulus: s.m1, residue: s.r1 },
            { modulus: s.m2, residue: s.r2 },
          ]
        : [{ modulus: mod, residue: r }]);
    const bounded = n !== 171 && n !== 180;
    const domain = bounded
      ? t(
          `Let x be an integer with ${range()}.`,
          `मान लीजिए x एक पूर्णांक है और ${range()} है।`,
          `ਮੰਨੋ x ਇੱਕ ਪੂਰਨ ਅੰਕ ਹੈ ਅਤੇ ${range()} ਹੈ।`,
        )
      : "";
    const given = first
      ? conditions.map((c) => condition("x", c)).join(" ")
      : t(
          "For x, the required pairs (divisor, remainder) are",
          "पूर्णांक x के लिए भाजक और शेषफल के जोड़े इस प्रकार हैं",
          "ਪੂਰਨ ਅੰਕ x ਲਈ ਭਾਜਕ ਅਤੇ ਬਾਕੀ ਦੇ ਜੋੜੇ ਇਹ ਹਨ",
        ) +
        " " +
        conditions.map((c) => `(${c.modulus}, ${c.residue})`).join(", ") +
        ".";
    let ask: string;
    switch (n) {
      case 171:
        ask = t(
          "Can an integer x satisfy all these conditions? Choose the correct statement.",
          "इन सभी शर्तों को पूरा करने वाले पूर्णांक x के बारे में कौन-सा कथन सही है?",
          "ਇਨ੍ਹਾਂ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਨੂੰ ਪੂਰਾ ਕਰਨ ਵਾਲੇ ਪੂਰਨ ਅੰਕ x ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
        );
        break;
      case 172:
        ask =
          s.direction === "LEAST"
            ? t(
                "Find the smallest possible x.",
                "x का सबसे छोटा मान ज्ञात कीजिए।",
                "x ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
              )
            : t(
                "Find the largest possible x.",
                "x का सबसे बड़ा मान ज्ञात कीजिए।",
                "x ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।",
              );
        break;
      case 173:
        ask = t(
          "How many values of x are possible?",
          "x के कितने मान संभव हैं?",
          "x ਦੇ ਕਿੰਨੇ ਮੁੱਲ ਸੰਭਵ ਹਨ?",
        );
        break;
      case 174:
        ask = t(
          "Which option lists all possible values of x?",
          "किस विकल्प में x के सभी संभव मान हैं?",
          "ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ x ਦੇ ਸਾਰੇ ਸੰਭਵ ਮੁੱਲ ਹਨ?",
        );
        break;
      case 180:
        ask = t(
          "Which of the given integers can be x?",
          "दी गई संख्याओं में से x कौन-सी हो सकती है?",
          "ਦਿੱਤੀਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚੋਂ x ਕਿਹੜੀ ਹੋ ਸਕਦੀ ਹੈ?",
        );
        break;
      default:
        ask = t(
          "Which statement about the number of possible values of x is correct?",
          "x के संभावित मानों की संख्या के बारे में कौन-सा कथन सही है?",
          "x ਦੇ ਸੰਭਵ ਮੁੱਲਾਂ ਦੀ ਗਿਣਤੀ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
        );
    }
    return [domain, given, ask].filter(Boolean).join(" ");
  }
  return undefined;
}
