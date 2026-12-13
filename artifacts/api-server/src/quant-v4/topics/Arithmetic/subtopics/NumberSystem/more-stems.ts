// Use only the underlying problem to choose a form. Choice shuffling and
// translation must never change the question asked.
export type Language = "en" | "hi" | "pa";
export function variant(
  n: number,
  state: unknown,
  lang: Language,
  original: string,
): string | undefined {
  const s = state as Record<string, any>;
  if (!s) return;
  let hash = n;
  for (const char of JSON.stringify(s, (_, v) =>
    typeof v === "bigint" ? String(v) : v,
  )) {
    hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  }
  if (n === 138) hash = Number(s.n) + Number(s.mode);
  if (hash % 3 === 0) return;
  const first = hash % 3 === 1;
  const t = (en: string, hi: string, pa: string) =>
    lang === "hi" ? hi : lang === "pa" ? pa : en;
  const math = (x: string) => `\\(${x}\\)`;
  const range = (a: any, b: any, x = "n") => math(`${a}\\le ${x}\\le ${b}`);
  const f = (a: any, b: any) => math(`\\frac{${a}}{${b}}`);
  const number = (x: any) => Number(x).toLocaleString("en-IN");
  const smallest = t("smallest", "सबसे छोटी", "ਸਭ ਤੋਂ ਛੋਟੀ"),
    largest = t("largest", "सबसे बड़ी", "ਸਭ ਤੋਂ ਵੱਡੀ");
  const find = t("Find the number.", "संख्या ज्ञात कीजिए।", "ਸੰਖਿਆ ਪਤਾ ਕਰੋ।");
  const which = t(
    "Which statement is correct?",
    "कौन-सा कथन सही है?",
    "ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
  );
  const ways = t(
    "How many such numbers are there?",
    "ऐसी कितनी संख्याएँ हैं?",
    "ਅਜਿਹੀਆਂ ਕਿੰਨੀਆਂ ਸੰਖਿਆਵਾਂ ਹਨ?",
  );
  const hcf = t("HCF", "महत्तम समापवर्तक", "ਮਹੱਤਮ ਸਾਂਝਾ ਗੁਣਨਖੰਡ");

  if (n === 12) {
    const adj = s.direction === "GREATEST" ? largest : smallest;
    return first
      ? t(
          `Find the ${adj} multiple of ${s.divisor} with exactly ${s.digits} digits.`,
          `${s.divisor} की ${s.digits} अंकों वाली ${adj} गुणज संख्या ज्ञात कीजिए।`,
          `${s.divisor} ਦਾ ਗੁਣਜ ਹੋਣ ਵਾਲੀ ${s.digits} ਅੰਕਾਂ ਦੀ ${adj} ਸੰਖਿਆ ਪਤਾ ਕਰੋ।`,
        )
      : t(
          `A number has ${s.digits} digits and leaves no remainder when divided by ${s.divisor}. What is its ${adj} possible value?`,
          `${s.digits} अंकों की एक संख्या को ${s.divisor} से भाग देने पर शेषफल शून्य है। ऐसी ${adj} संख्या कौन-सी है?`,
          `${s.digits} ਅੰਕਾਂ ਦੀ ਇੱਕ ਸੰਖਿਆ ਨੂੰ ${s.divisor} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਬਾਕੀ ਸਿਫ਼ਰ ਹੈ। ਅਜਿਹੀ ${adj} ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ?`,
        );
  }
  if (n === 13)
    return first
      ? t(
          `How many integers in ${range(s.lower, s.upper)} are divisible by ${s.divisor}?`,
          `${range(s.lower, s.upper)} में कितने पूर्णांक ${s.divisor} से विभाज्य हैं?`,
          `${range(s.lower, s.upper)} ਵਿੱਚ ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ ${s.divisor} ਨਾਲ ਵੰਡੇ ਜਾਂਦੇ ਹਨ?`,
        )
      : t(
          `The integers from ${s.lower} to ${s.upper} are written in order. How many leave remainder zero on division by ${s.divisor}?`,
          `${s.lower} से ${s.upper} तक सभी पूर्णांक लिखे गए हैं। इनमें से कितनों को ${s.divisor} से भाग देने पर शेषफल शून्य होगा?`,
          `${s.lower} ਤੋਂ ${s.upper} ਤੱਕ ਸਾਰੇ ਪੂਰਨ ਅੰਕ ਲਿਖੇ ਹਨ। ਕਿੰਨਿਆਂ ਨੂੰ ${s.divisor} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਬਾਕੀ ਸਿਫ਼ਰ ਹੋਵੇਗਾ?`,
        );
  if (n === 14)
    return first
      ? t(
          `Write ${s.block} exactly ${s.repeats} times in a row without spaces. Which of the following is a factor of the resulting number?`,
          `${s.block} को बिना खाली जगह छोड़े लगातार ${s.repeats} बार लिखिए। बनी संख्या का एक गुणनखंड कौन-सा है?`,
          `${s.block} ਨੂੰ ਬਿਨਾਂ ਖਾਲੀ ਥਾਂ ਛੱਡੇ ਲਗਾਤਾਰ ${s.repeats} ਵਾਰ ਲਿਖੋ। ਬਣੀ ਸੰਖਿਆ ਦਾ ਇੱਕ ਗੁਣਨਖੰਡ ਕਿਹੜਾ ਹੈ?`,
        )
      : t(
          `Which of the following divides ${s.number} exactly?`,
          `${s.number} इनमें से किससे पूर्णतः विभाज्य है?`,
          `${s.number} ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਨਾਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਵੰਡੀ ਜਾਂਦੀ ਹੈ?`,
        );
  if (n === 18)
    return first
      ? t(
          `What type of number is ${s.value}?`,
          `${s.value} किस प्रकार की संख्या है?`,
          `${s.value} ਕਿਸ ਕਿਸਮ ਦੀ ਸੰਖਿਆ ਹੈ?`,
        )
      : t(
          `Which description of ${s.value} is correct?`,
          `${s.value} के बारे में कौन-सा विवरण सही है?`,
          `${s.value} ਬਾਰੇ ਕਿਹੜਾ ਵੇਰਵਾ ਸਹੀ ਹੈ?`,
        );
  if (n === 19 || n === 20 || n === 22 || n === 60) {
    const interval = first
      ? t(
          `Consider the integers from ${s.lower} to ${s.upper}, including both ends.`,
          `${s.lower} से ${s.upper} तक के सभी पूर्णांकों पर विचार कीजिए।`,
          `${s.lower} ਤੋਂ ${s.upper} ਤੱਕ ਦੇ ਸਾਰੇ ਪੂਰਨ ਅੰਕ ਲਓ।`,
        )
      : t(
          `Let n be an integer such that ${range(s.lower, s.upper)}.`,
          `मान लीजिए n एक पूर्णांक है और ${range(s.lower, s.upper)} है।`,
          `ਮੰਨੋ n ਇੱਕ ਪੂਰਨ ਅੰਕ ਹੈ ਅਤੇ ${range(s.lower, s.upper)} ਹੈ।`,
        );
    const ask =
      n === 19
        ? t(
            "Which option gives exactly the primes in this range?",
            "किस विकल्प में इस अंतराल की सभी अभाज्य संख्याएँ और केवल वही हैं?",
            "ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਇਸ ਹੱਦ ਵਿਚਲੀਆਂ ਸਾਰੀਆਂ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਤੇ ਸਿਰਫ਼ ਉਹੀ ਹਨ?",
          )
        : n === 20
          ? t(
              "How many of these integers are prime?",
              "इनमें से कितनी संख्याएँ अभाज्य हैं?",
              "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੀਆਂ ਸੰਖਿਆਵਾਂ ਅਭਾਜ ਹਨ?",
            )
          : n === 22
            ? t(
                `Which prime in this range has a digit sum of ${s.digitSum}?`,
                `इनमें किस अभाज्य संख्या के अंकों का योग ${s.digitSum} है?`,
                `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸ ਅਭਾਜ ਸੰਖਿਆ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ${s.digitSum} ਹੈ?`,
              )
            : t(
                `How many have exactly ${s.targetDivisorCount} positive factors?`,
                `इनमें से कितनों के ठीक ${s.targetDivisorCount} धनात्मक गुणनखंड हैं?`,
                `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨਿਆਂ ਦੇ ਠੀਕ ${s.targetDivisorCount} ਧਨਾਤਮਕ ਗੁਣਨਖੰਡ ਹਨ?`,
              );
    return interval + " " + ask;
  }
  if (n === 23 || n === 37) {
    const topic =
      n === 23
        ? t("prime numbers", "अभाज्य संख्याओं", "ਅਭਾਜ ਸੰਖਿਆਵਾਂ")
        : t("co-prime numbers", "सह-अभाज्य संख्याओं", "ਸਹਿ-ਅਭਾਜ ਸੰਖਿਆਵਾਂ");
    return first
      ? t(
          `Select the true statement about ${topic}.`,
          `${topic} के बारे में सही कथन चुनिए।`,
          `${topic} ਬਾਰੇ ਸਹੀ ਕਥਨ ਚੁਣੋ।`,
        )
      : which;
  }
  if (n >= 33 && n <= 35) {
    const list = s.candidates.join(", ");
    const ask =
      n === 33
        ? t(
            "Which option lists all such numbers?",
            "किस विकल्प में ऐसी सभी संख्याएँ हैं?",
            "ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਅਜਿਹੀਆਂ ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਹਨ?",
          )
        : n === 34
          ? ways
          : t("Which number is it?", "वह संख्या कौन-सी है?", "ਉਹ ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ?");
    return (
      (first
        ? t(
            `From the list ${list}, select the numbers that have no common factor other than 1 with ${s.fixed}.`,
            `${list} में से वे संख्याएँ चुनिए जिनका ${s.fixed} के साथ 1 के अलावा कोई उभयनिष्ठ गुणनखंड नहीं है।`,
            `${list} ਵਿੱਚੋਂ ਉਹ ਸੰਖਿਆਵਾਂ ਚੁਣੋ ਜਿਨ੍ਹਾਂ ਦਾ ${s.fixed} ਨਾਲ 1 ਤੋਂ ਬਿਨਾਂ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ।`,
          )
        : t(
            `An integer x is chosen from ${list} so that HCF(x, ${s.fixed}) = 1.`,
            `${list} में से पूर्णांक x इस प्रकार चुना जाता है कि ${hcf}(x, ${s.fixed}) = 1 हो।`,
            `${list} ਵਿੱਚੋਂ ਪੂਰਨ ਅੰਕ x ਇਸ ਤਰ੍ਹਾਂ ਚੁਣਿਆ ਜਾਂਦਾ ਹੈ ਕਿ ${hcf}(x, ${s.fixed}) = 1 ਹੋਵੇ।`,
          )) +
      " " +
      ask
    );
  }
  if (n === 36) {
    const list = s.values.join(", ");
    return first
      ? t(
          `Consider the numbers ${list}.`,
          `${list} पर विचार कीजिए।`,
          `${list} ਬਾਰੇ ਵਿਚਾਰ ਕਰੋ।`,
        ) +
          " " +
          which
      : t(
          `Compare the HCF of ${list} with the HCF of each pair. Which conclusion follows?`,
          `${list} के महत्तम समापवर्तक की तुलना प्रत्येक जोड़े के महत्तम समापवर्तक से कीजिए। कौन-सा निष्कर्ष सही है?`,
          `${list} ਦੇ ਮਹੱਤਮ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਦੀ ਤੁਲਨਾ ਹਰ ਜੋੜੇ ਦੇ ਮਹੱਤਮ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਨਾਲ ਕਰੋ। ਕਿਹੜਾ ਸਿੱਟਾ ਸਹੀ ਹੈ?`,
        );
  }
  if (n === 39)
    return first
      ? t(
          `Starting with ${s.first}, three consecutive primes add up to ${s.sum}. Find the three primes.`,
          `${s.first} से शुरू होने वाली तीन क्रमागत अभाज्य संख्याओं का योग ${s.sum} है। ये संख्याएँ कौन-सी हैं?`,
          `${s.first} ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੀਆਂ ਤਿੰਨ ਲਗਾਤਾਰ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ ${s.sum} ਹੈ। ਇਹ ਸੰਖਿਆਵਾਂ ਕਿਹੜੀਆਂ ਹਨ?`,
        )
      : t(
          `Which set of three consecutive primes has least member ${s.first} and sum ${s.sum}?`,
          `किन तीन क्रमागत अभाज्य संख्याओं में सबसे छोटी ${s.first} है और योग ${s.sum} है?`,
          `ਕਿਹੜੀਆਂ ਤਿੰਨ ਲਗਾਤਾਰ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਸਭ ਤੋਂ ਛੋਟੀ ${s.first} ਹੈ ਅਤੇ ਜੋੜ ${s.sum} ਹੈ?`,
        );
  if (n === 40)
    return first
      ? t(
          `What is the smallest factor of ${s.value} greater than 1?`,
          `${s.value} का 1 से बड़ा सबसे छोटा गुणनखंड क्या है?`,
          `${s.value} ਦਾ 1 ਤੋਂ ਵੱਡਾ ਸਭ ਤੋਂ ਛੋਟਾ ਗੁਣਨਖੰਡ ਕੀ ਹੈ?`,
        )
      : t(
          `Which prime occurs first when the prime factors of ${s.value} are arranged in ascending order?`,
          `${s.value} के अभाज्य गुणनखंडों को बढ़ते क्रम में लिखने पर पहला कौन-सा होगा?`,
          `${s.value} ਦੇ ਅਭਾਜ ਗੁਣਨਖੰਡ ਵਧਦੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖਣ ’ਤੇ ਪਹਿਲਾ ਕਿਹੜਾ ਹੋਵੇਗਾ?`,
        );
  if (n === 41)
    return first
      ? t(
          `Which of these primes is a factor of the sum of ${s.a} and ${s.b}?`,
          `${s.a} और ${s.b} के योग का गुणनखंड इनमें से कौन-सी अभाज्य संख्या है?`,
          `${s.a} ਅਤੇ ${s.b} ਦੇ ਜੋੜ ਦਾ ਗੁਣਨਖੰਡ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਅਭਾਜ ਸੰਖਿਆ ਹੈ?`,
        )
      : t(
          `On dividing ${s.a} + ${s.b} by which of the given primes is the remainder zero?`,
          `${s.a} + ${s.b} को किस दी गई अभाज्य संख्या से भाग देने पर शेषफल शून्य है?`,
          `${s.a} + ${s.b} ਨੂੰ ਕਿਹੜੀ ਦਿੱਤੀ ਅਭਾਜ ਸੰਖਿਆ ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਬਾਕੀ ਸਿਫ਼ਰ ਹੈ?`,
        );
  if (n === 42)
    return first
      ? t(
          `Given that ${s.prime} is prime, which of the following can be true?`,
          `यदि ${s.prime} अभाज्य है तो इनमें से क्या संभव है?`,
          `ਜੇ ${s.prime} ਅਭਾਜ ਹੈ ਤਾਂ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੀ ਸੰਭਵ ਹੈ?`,
        )
      : t(
          `Take the prime number ${s.prime}. Select the possible case.`,
          `अभाज्य संख्या ${s.prime} के लिए संभव स्थिति चुनिए।`,
          `ਅਭਾਜ ਸੰਖਿਆ ${s.prime} ਲਈ ਸੰਭਵ ਸਥਿਤੀ ਚੁਣੋ।`,
        );
  if (n === 43) {
    const eq = math(
      `${s.root}=m\\times ${s.right},\\quad m=${s.children.join("\\times ")}`,
    );
    return first
      ? t(
          `Find m in the factorisation ${eq}.`,
          `गुणनखंडन ${eq} में m ज्ञात कीजिए।`,
          `ਗੁਣਨਖੰਡਨ ${eq} ਵਿੱਚ m ਪਤਾ ਕਰੋ।`,
        )
      : t(
          `A factor tree for ${s.root} has branches m and ${s.right}. What is m?`,
          `${s.root} के गुणनखंड वृक्ष की दो शाखाएँ m और ${s.right} हैं। m कितना है?`,
          `${s.root} ਦੇ ਗੁਣਨਖੰਡ ਰੁੱਖ ਦੀਆਂ ਦੋ ਸ਼ਾਖਾਵਾਂ m ਅਤੇ ${s.right} ਹਨ। m ਕਿੰਨਾ ਹੈ?`,
        );
  }
  if (n === 45)
    return first
      ? t(
          `For which integers x is ${s.value} + x prime and |x| as small as possible? Give all values.`,
          `किन पूर्णांकों x के लिए ${s.value} + x अभाज्य है और |x| न्यूनतम है? सभी मान चुनिए।`,
          `ਕਿਹੜੇ ਪੂਰਨ ਅੰਕਾਂ x ਲਈ ${s.value} + x ਅਭਾਜ ਹੈ ਅਤੇ |x| ਸਭ ਤੋਂ ਘੱਟ ਹੈ? ਸਾਰੇ ਮੁੱਲ ਚੁਣੋ।`,
        )
      : t(
          `Find every signed change needed to get from ${s.value} to a nearest prime. Use + for addition and − for subtraction.`,
          `${s.value} से निकटतम अभाज्य संख्या तक पहुँचने के सभी न्यूनतम बदलाव चुनिए। जोड़ के लिए + और घटाव के लिए − लगाइए।`,
          `${s.value} ਤੋਂ ਸਭ ਤੋਂ ਨੇੜਲੀ ਅਭਾਜ ਸੰਖਿਆ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਸਾਰੇ ਘੱਟੋ-ਘੱਟ ਬਦਲਾਅ ਚੁਣੋ। ਜੋੜ ਲਈ + ਅਤੇ ਘਟਾਓ ਲਈ − ਲਾਓ।`,
        );

  if (n === 55)
    return first
      ? t(
          `A number has exactly ${s.targetDivisorCount} positive factors and its only prime factor is ${s.prime}. Which number is it?`,
          `एक संख्या के ठीक ${s.targetDivisorCount} धनात्मक गुणनखंड हैं। इसका एकमात्र अभाज्य गुणनखंड ${s.prime} है। संख्या कौन-सी है?`,
          `ਇੱਕ ਸੰਖਿਆ ਦੇ ਠੀਕ ${s.targetDivisorCount} ਧਨਾਤਮਕ ਗੁਣਨਖੰਡ ਹਨ। ਇਸ ਦਾ ਇਕਲੌਤਾ ਅਭਾਜ ਗੁਣਨਖੰਡ ${s.prime} ਹੈ। ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ?`,
        )
      : t(
          `If ${math(`${s.prime}^x`)} has ${s.targetDivisorCount} positive divisors, find ${math(`${s.prime}^x`)}.`,
          `यदि ${math(`${s.prime}^x`)} के ${s.targetDivisorCount} धनात्मक भाजक हैं तो ${math(`${s.prime}^x`)} ज्ञात कीजिए।`,
          `ਜੇ ${math(`${s.prime}^x`)} ਦੇ ${s.targetDivisorCount} ਧਨਾਤਮਕ ਭਾਜਕ ਹਨ ਤਾਂ ${math(`${s.prime}^x`)} ਪਤਾ ਕਰੋ।`,
        );
  if (n === 63)
    return first
      ? t(
          `The product of two positive integers is ${s.integerValue}. One of them is ${s.visiblePartner}. Find the other.`,
          `दो धनात्मक पूर्णांकों का गुणनफल ${s.integerValue} है। एक पूर्णांक ${s.visiblePartner} है। दूसरा ज्ञात कीजिए।`,
          `ਦੋ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਗੁਣਨਫਲ ${s.integerValue} ਹੈ। ਇੱਕ ਪੂਰਨ ਅੰਕ ${s.visiblePartner} ਹੈ। ਦੂਜਾ ਪਤਾ ਕਰੋ।`,
        )
      : t(
          `By what number must ${s.visiblePartner} be multiplied to obtain ${s.integerValue}?`,
          `${s.visiblePartner} को किस संख्या से गुणा करने पर ${s.integerValue} मिलेगा?`,
          `${s.visiblePartner} ਨੂੰ ਕਿਸ ਸੰਖਿਆ ਨਾਲ ਗੁਣਾ ਕਰਨ ’ਤੇ ${s.integerValue} ਮਿਲੇਗਾ?`,
        );
  if (n === 67) {
    const [a, b] = s.factorState.map((p: { prime: number }) => p.prime),
      x = math(`${a}^m\\times ${b}^n`);
    return first
      ? t(
          `A number has ${s.totalDivisors} positive factors, of which ${s.squareDivisors} are perfect squares. Which of the following could be its prime factorisation?`,
          `एक संख्या के ${s.totalDivisors} धनात्मक गुणनखंडों में से ${s.squareDivisors} पूर्ण वर्ग हैं। उसका अभाज्य गुणनखंडन क्या हो सकता है?`,
          `ਇੱਕ ਸੰਖਿਆ ਦੇ ${s.totalDivisors} ਧਨਾਤਮਕ ਗੁਣਨਖੰਡਾਂ ਵਿੱਚੋਂ ${s.squareDivisors} ਪੂਰਨ ਵਰਗ ਹਨ। ਉਸ ਦਾ ਅਭਾਜ ਗੁਣਨਖੰਡਨ ਕੀ ਹੋ ਸਕਦਾ ਹੈ?`,
        )
      : t(
          `Which number of the form ${x} has exactly ${s.squareDivisors} perfect squares among its ${s.totalDivisors} positive divisors?`,
          `${x} के रूप की किस संख्या के ${s.totalDivisors} धनात्मक भाजकों में ठीक ${s.squareDivisors} पूर्ण वर्ग हैं?`,
          `${x} ਦੇ ਰੂਪ ਦੀ ਕਿਸ ਸੰਖਿਆ ਦੇ ${s.totalDivisors} ਧਨਾਤਮਕ ਭਾਜਕਾਂ ਵਿੱਚ ਠੀਕ ${s.squareDivisors} ਪੂਰਨ ਵਰਗ ਹਨ?`,
        );
  }
  if (n === 125)
    return first
      ? t(
          "Take 1 as the first natural number. Which statement is true?",
          "1 को पहली प्राकृत संख्या मानिए। कौन-सा कथन सही है?",
          "1 ਨੂੰ ਪਹਿਲੀ ਕੁਦਰਤੀ ਸੰਖਿਆ ਮੰਨੋ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
        )
      : t(
          "Select the correct statement about natural numbers, whole numbers and integers. Natural numbers start at 1.",
          "प्राकृत संख्याओं, पूर्ण संख्याओं और पूर्णांकों के बारे में सही कथन चुनिए। प्राकृत संख्याएँ 1 से शुरू होती हैं।",
          "ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ, ਪੂਰਨ ਸੰਖਿਆਵਾਂ ਅਤੇ ਪੂਰਨ ਅੰਕਾਂ ਬਾਰੇ ਸਹੀ ਕਥਨ ਚੁਣੋ। ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ 1 ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ।",
        );
  if (n === 129) {
    if (original.includes("\\(") || lang !== "en") return;
    return first
      ? "Which of these expressions leaves a remainder of 1 when divided by 2?"
      : "Which of the following gives an odd integer on simplification?";
  }
  if (n === 136)
    return first
      ? t(
          `Two points are each ${s.dist} units from ${s.centre} on the number line. Which numbers do they represent?`,
          `संख्या रेखा पर दो बिंदु ${s.centre} से ${s.dist} इकाई दूर हैं। वे किन संख्याओं को दर्शाते हैं?`,
          `ਸੰਖਿਆ ਰੇਖਾ ਉੱਤੇ ਦੋ ਬਿੰਦੂ ${s.centre} ਤੋਂ ${s.dist} ਇਕਾਈ ਦੂਰ ਹਨ। ਉਹ ਕਿਹੜੀਆਂ ਸੰਖਿਆਵਾਂ ਦਰਸਾਉਂਦੇ ਹਨ?`,
        )
      : t(
          `Starting at ${s.centre}, move ${s.dist} units either left or right. Which pair gives both possible positions?`,
          `${s.centre} से ${s.dist} इकाई बाएँ या दाएँ जाने पर कौन-से दो स्थान मिल सकते हैं?`,
          `${s.centre} ਤੋਂ ${s.dist} ਇਕਾਈ ਖੱਬੇ ਜਾਂ ਸੱਜੇ ਜਾਣ ’ਤੇ ਕਿਹੜੀਆਂ ਦੋ ਥਾਵਾਂ ਮਿਲ ਸਕਦੀਆਂ ਹਨ?`,
        );
  if (n === 138)
    return first
      ? t(
          `Given that ${math(`\\sqrt{${s.n}}`)} is irrational, which expression has a rational value?`,
          `यदि ${math(`\\sqrt{${s.n}}`)} अपरिमेय है तो किस व्यंजक का मान परिमेय है?`,
          `ਜੇ ${math(`\\sqrt{${s.n}}`)} ਅਪਰਿਮੇਯ ਹੈ ਤਾਂ ਕਿਸ ਵਿਅੰਜਕ ਦਾ ਮੁੱਲ ਪਰਿਮੇਯ ਹੈ?`,
        )
      : t(
          "Which expression can be written as a ratio of two integers with a non-zero denominator?",
          "किस व्यंजक को दो पूर्णांकों के अनुपात के रूप में लिखा जा सकता है जिसका हर शून्य न हो?",
          "ਕਿਹੜੇ ਵਿਅੰਜਕ ਨੂੰ ਦੋ ਪੂਰਨ ਅੰਕਾਂ ਦੇ ਅਨੁਪਾਤ ਵਜੋਂ ਲਿਖਿਆ ਜਾ ਸਕਦਾ ਹੈ ਜਿਸ ਦਾ ਹਰ ਸਿਫ਼ਰ ਨਾ ਹੋਵੇ?",
        );
  if (n === 141)
    return first
      ? t(
          `Is it possible to obtain ${s.proposedSum} by adding ${s.len} successive integers?`,
          `क्या ${s.len} क्रमागत पूर्णांकों को जोड़कर ${s.proposedSum} मिल सकता है?`,
          `ਕੀ ${s.len} ਲਗਾਤਾਰ ਪੂਰਨ ਅੰਕ ਜੋੜ ਕੇ ${s.proposedSum} ਮਿਲ ਸਕਦਾ ਹੈ?`,
        )
      : t(
          `A student claims that ${s.proposedSum} is the sum of ${s.len} consecutive integers. Can the claim be true?`,
          `एक विद्यार्थी के अनुसार ${s.proposedSum} लगातार ${s.len} पूर्णांकों का योग है। क्या ऐसा संभव है?`,
          `ਇੱਕ ਵਿਦਿਆਰਥੀ ਅਨੁਸਾਰ ${s.proposedSum} ਲਗਾਤਾਰ ${s.len} ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਜੋੜ ਹੈ। ਕੀ ਇਹ ਸੰਭਵ ਹੈ?`,
        );
  if (n === 146) {
    const mixed = s.n !== undefined,
      x = mixed ? f(s.n, s.d) : math(`${s.q}\\frac{${s.r}}{${s.d}}`);
    const form = mixed
      ? t("mixed number", "मिश्र भिन्न", "ਮਿਸ਼ਰਤ ਭਿੰਨ")
      : t("improper fraction", "विषम भिन्न", "ਅਸ਼ੁੱਧ ਭਿੰਨ");
    return first
      ? t(
          `Which ${form} is equal to ${x}?`,
          `कौन-सी ${form} ${x} के बराबर है?`,
          `ਕਿਹੜੀ ${form} ${x} ਦੇ ਬਰਾਬਰ ਹੈ?`,
        )
      : t(
          `Write ${x} as ${mixed ? "a" : "an"} ${form}.`,
          `${x} को ${form} के रूप में लिखिए।`,
          `${x} ਨੂੰ ${form} ਵਜੋਂ ਲਿਖੋ।`,
        );
  }
  if (n === 155) {
    const x = f(s.n, s.d);
    return first
      ? t(
          `When ${x} is written as a decimal without trailing zeros, how many digits follow the decimal point?`,
          `${x} को दशमलव में लिखकर अंत के अनावश्यक शून्य हटाने पर दशमलव बिंदु के बाद कितने अंक बचेंगे?`,
          `${x} ਨੂੰ ਦਸ਼ਮਲਵ ਵਿੱਚ ਲਿਖ ਕੇ ਅੰਤ ਦੇ ਵਾਧੂ ਸਿਫ਼ਰ ਹਟਾਉਣ ’ਤੇ ਦਸ਼ਮਲਵ ਬਿੰਦੂ ਤੋਂ ਬਾਅਦ ਕਿੰਨੇ ਅੰਕ ਰਹਿਣਗੇ?`,
        )
      : t(
          `What is the smallest non-negative integer k for which ${x} can be written with denominator ${math("10^k")} and an integer numerator?`,
          `${x} को पूर्णांक अंश और हर ${math("10^k")} के रूप में लिखने के लिए k का न्यूनतम पूर्णांक मान क्या है?`,
          `${x} ਨੂੰ ਪੂਰਨ ਅੰਕ ਅੰਸ਼ ਅਤੇ ਹਰ ${math("10^k")} ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖਣ ਲਈ k ਦਾ ਘੱਟੋ-ਘੱਟ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਕੀ ਹੈ?`,
        );
  }
  if (n === 156) {
    const u = s.unknown,
      x = f(
        1,
        `2^{${u === "a" ? u : s.fixed}}\\times 5^{${u === "b" ? u : s.fixed}}`,
      );
    return first
      ? t(
          `For what integer value of ${u} does the decimal expansion of ${x} end after exactly ${s.places} decimal places?`,
          `${u} के किस पूर्णांक मान पर ${x} का दशमलव प्रसार ठीक ${s.places} दशमलव स्थानों पर समाप्त होगा?`,
          `${u} ਦੇ ਕਿਸ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਲਈ ${x} ਦਾ ਦਸ਼ਮਲਵ ਵਿਸਤਾਰ ਠੀਕ ${s.places} ਦਸ਼ਮਲਵ ਸਥਾਨਾਂ ’ਤੇ ਖ਼ਤਮ ਹੋਵੇਗਾ?`,
        )
      : t(
          `Exactly ${s.places} decimal places are needed to write ${x} without rounding. Find ${u}.`,
          `${x} को बिना सन्निकटन के लिखने के लिए ठीक ${s.places} दशमलव स्थान चाहिए। ${u} ज्ञात कीजिए।`,
          `${x} ਨੂੰ ਬਿਨਾਂ ਮੁੱਲ ਬਦਲੇ ਲਿਖਣ ਲਈ ਠੀਕ ${s.places} ਦਸ਼ਮਲਵ ਸਥਾਨ ਚਾਹੀਦੇ ਹਨ। ${u} ਪਤਾ ਕਰੋ।`,
        );
  }
  if (n === 157) {
    const x = f(s.n, s.d);
    return first
      ? t(
          `Which is the smallest positive integer k such that ${math(`k\\times\\frac{${s.n}}{${s.d}}`)} has a terminating decimal expansion?`,
          `वह सबसे छोटा धनात्मक पूर्णांक k क्या है जिससे ${x} को गुणा करने पर सांत दशमलव मिलता है?`,
          `ਉਹ ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ k ਕਿਹੜਾ ਹੈ ਜਿਸ ਨਾਲ ${x} ਨੂੰ ਗੁਣਾ ਕਰਨ ’ਤੇ ਸਮਾਪਤ ਦਸ਼ਮਲਵ ਮਿਲਦਾ ਹੈ?`,
        )
      : t(
          `A positive integer multiplies ${x} to give a terminating decimal. Find the least such integer.`,
          `${x} को एक धनात्मक पूर्णांक से गुणा करने पर सांत दशमलव मिलता है। ऐसा सबसे छोटा पूर्णांक ज्ञात कीजिए।`,
          `${x} ਨੂੰ ਇੱਕ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਨਾਲ ਗੁਣਾ ਕਰਨ ’ਤੇ ਸਮਾਪਤ ਦਸ਼ਮਲਵ ਮਿਲਦਾ ਹੈ। ਅਜਿਹਾ ਸਭ ਤੋਂ ਛੋਟਾ ਪੂਰਨ ਅੰਕ ਪਤਾ ਕਰੋ।`,
        );
  }
  if (n === 165) {
    const x = f("n", s.d);
    const ask = first
      ? t(
          `For a positive integer n, does ${x} terminate when written as a decimal?`,
          `धनात्मक पूर्णांक n के लिए क्या ${x} का दशमलव प्रसार सांत है?`,
          `ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ n ਲਈ ਕੀ ${x} ਦਾ ਦਸ਼ਮਲਵ ਵਿਸਤਾਰ ਸਮਾਪਤ ਹੁੰਦਾ ਹੈ?`,
        )
      : t(
          `Can you decide whether ${x} has a terminating decimal expansion, given that n is a positive integer?`,
          `यदि n धनात्मक पूर्णांक है तो क्या तय किया जा सकता है कि ${x} का दशमलव प्रसार सांत है या नहीं?`,
          `ਜੇ n ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਹੈ ਤਾਂ ਕੀ ਇਹ ਪਤਾ ਲੱਗ ਸਕਦਾ ਹੈ ਕਿ ${x} ਦਾ ਦਸ਼ਮਲਵ ਵਿਸਤਾਰ ਸਮਾਪਤ ਹੁੰਦਾ ਹੈ ਜਾਂ ਨਹੀਂ?`,
        );
    const statement = (k: number) =>
      t(
        `n is divisible by ${k}.`,
        `n, ${k} से विभाज्य है।`,
        `n, ${k} ਨਾਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ।`,
      );
    return [
      ask,
      "I. " + statement(s.k1),
      "II. " + statement(s.k2),
      t(
        "Which statements are sufficient to decide?",
        "निर्णय लेने के लिए कौन-से कथन पर्याप्त हैं?",
        "ਫ਼ੈਸਲਾ ਕਰਨ ਲਈ ਕਿਹੜੇ ਕਥਨ ਕਾਫ਼ੀ ਹਨ?",
      ),
    ].join("\n");
  }

  if (n === 203) {
    const five = s.c !== undefined,
      prefix = five ? `${s.a}${s.b}` : String(s.a);
    const pattern = five ? `${prefix}x${s.b}${s.a}` : `${prefix}xx${s.a}`;
    return first
      ? t(
          `The digits of the number ${pattern} add up to ${s.digitSum}. If x is a digit, what is the number?`,
          `संख्या ${pattern} के अंकों का योग ${s.digitSum} है। यदि x एक अंक है, तो संख्या क्या है?`,
          `ਸੰਖਿਆ ${pattern} ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ${s.digitSum} ਹੈ। ਜੇ x ਇੱਕ ਅੰਕ ਹੈ ਤਾਂ ਸੰਖਿਆ ਕੀ ਹੈ?`,
        )
      : t(
          `A ${five ? 5 : 4}-digit number reads the same in both directions. It starts with ${prefix} and its digits add up to ${s.digitSum}.`,
          `${five ? 5 : 4} अंकों की एक संख्या को उलटा लिखने पर वही संख्या मिलती है। यह ${prefix} से शुरू होती है और इसके अंकों का योग ${s.digitSum} है।`,
          `${five ? 5 : 4} ਅੰਕਾਂ ਦੀ ਇੱਕ ਸੰਖਿਆ ਨੂੰ ਉਲਟਾ ਲਿਖਣ ’ਤੇ ਉਹੀ ਸੰਖਿਆ ਮਿਲਦੀ ਹੈ। ਇਹ ${prefix} ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ ਤੇ ਇਸ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ${s.digitSum} ਹੈ।`,
        ) +
          " " +
          find;
  }
  if (n === 204) {
    const up = s.h < s.u;
    const desc = up
      ? t("increases", "बढ़ता", "ਵਧਦਾ")
      : t("decreases", "घटता", "ਘਟਦਾ");
    return first
      ? t(
          `In a three-digit number, each digit is one ${up ? "more" : "less"} than the digit to its left. Their sum is ${s.sum}.`,
          `तीन अंकों की संख्या में बाएँ से दाएँ हर अगला अंक 1 ${desc} है। अंकों का योग ${s.sum} है।`,
          `ਤਿੰਨ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ਵਿੱਚ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਹਰ ਅਗਲਾ ਅੰਕ 1 ${desc} ਹੈ। ਅੰਕਾਂ ਦਾ ਜੋੜ ${s.sum} ਹੈ।`,
        ) +
          " " +
          find
      : t(
          `Three consecutive digits add up to ${s.sum}. What number do they form in ${up ? "ascending" : "descending"} order?`,
          `तीन क्रमागत अंकों का योग ${s.sum} है। उन्हें ${up ? "बढ़ते" : "घटते"} क्रम में लिखने पर कौन-सी संख्या बनेगी?`,
          `ਤਿੰਨ ਲਗਾਤਾਰ ਅੰਕਾਂ ਦਾ ਜੋੜ ${s.sum} ਹੈ। ਇਨ੍ਹਾਂ ਨੂੰ ${up ? "ਵਧਦੇ" : "ਘਟਦੇ"} ਕ੍ਰਮ ਵਿੱਚ ਲਿਖਣ ’ਤੇ ਕਿਹੜੀ ਸੰਖਿਆ ਬਣੇਗੀ?`,
        );
  }
  if (n === 205) {
    const size = s.askGreatest ? largest : smallest;
    return first
      ? t(
          `The digits of a three-digit number add up to ${s.sum}. Its units digit is half its hundreds digit. What is the ${size} possible number?`,
          `तीन अंकों की संख्या के अंकों का योग ${s.sum} है। इकाई अंक सैकड़े के अंक का आधा है। ऐसी ${size} संख्या क्या है?`,
          `ਤਿੰਨ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ${s.sum} ਹੈ। ਇਕਾਈ ਦਾ ਅੰਕ ਸੈਂਕੜੇ ਦੇ ਅੰਕ ਦਾ ਅੱਧਾ ਹੈ। ਅਜਿਹੀ ${size} ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ?`,
        )
      : t(
          `In the three-digit number abc, a = 2c and a + b + c = ${s.sum}. Find the ${size} such number.`,
          `तीन अंकों की संख्या abc में a = 2c और a + b + c = ${s.sum} है। ऐसी ${size} संख्या ज्ञात कीजिए।`,
          `ਤਿੰਨ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ abc ਵਿੱਚ a = 2c ਅਤੇ a + b + c = ${s.sum} ਹੈ। ਅਜਿਹੀ ${size} ਸੰਖਿਆ ਪਤਾ ਕਰੋ।`,
        );
  }
  if (n === 207) {
    const d = s.digit ?? 0;
    return first
      ? t(
          `A book has pages numbered 1 to ${s.upper}. How many times is the digit ${d} printed in the page numbers?`,
          `एक पुस्तक के पृष्ठों पर 1 से ${s.upper} तक क्रमांक हैं। इन क्रमांकों में अंक ${d} कितनी बार छपा है?`,
          `ਇੱਕ ਕਿਤਾਬ ਦੇ ਸਫ਼ਿਆਂ ਉੱਤੇ 1 ਤੋਂ ${s.upper} ਤੱਕ ਨੰਬਰ ਹਨ। ਇਨ੍ਹਾਂ ਨੰਬਰਾਂ ਵਿੱਚ ਅੰਕ ${d} ਕਿੰਨੀ ਵਾਰ ਛਪਿਆ ਹੈ?`,
        )
      : t(
          `Labels are numbered from 1 to ${s.upper} without leading zeros. Count every occurrence of ${d} on the labels.`,
          `लेबलों पर 1 से ${s.upper} तक संख्याएँ लिखी गईं। शुरू में अतिरिक्त शून्य नहीं लगाए गए। अंक ${d} कुल कितनी बार लिखा गया?`,
          `ਲੇਬਲਾਂ ਉੱਤੇ 1 ਤੋਂ ${s.upper} ਤੱਕ ਸੰਖਿਆਵਾਂ ਲਿਖੀਆਂ ਗਈਆਂ। ਸ਼ੁਰੂ ਵਿੱਚ ਵਾਧੂ ਸਿਫ਼ਰ ਨਹੀਂ ਲਾਏ ਗਏ। ਅੰਕ ${d} ਕੁੱਲ ਕਿੰਨੀ ਵਾਰ ਲਿਖਿਆ ਗਿਆ?`,
        );
  }
  if (n === 208) {
    const expr = math(`${s.tail}+${s.coefficient}\\times 10^{${s.power}}`);
    return first
      ? t(
          `If N = ${expr}, how many digits are needed to write N in decimal form?`,
          `यदि N = ${expr} है, तो N को दशमलव पद्धति में लिखने के लिए कितने अंक चाहिए?`,
          `ਜੇ N = ${expr} ਹੈ ਤਾਂ N ਨੂੰ ਦਸ਼ਮਲਵ ਪ੍ਰਣਾਲੀ ਵਿੱਚ ਲਿਖਣ ਲਈ ਕਿੰਨੇ ਅੰਕ ਚਾਹੀਦੇ ਹਨ?`,
        )
      : t(
          `Add ${s.tail} to the product of ${s.coefficient} and ${math(`10^{${s.power}}`)}. How many digits does the sum have?`,
          `${s.coefficient} और ${math(`10^{${s.power}}`)} के गुणनफल में ${s.tail} जोड़ें। योग में कितने अंक हैं?`,
          `${s.coefficient} ਅਤੇ ${math(`10^{${s.power}}`)} ਦੇ ਗੁਣਨਫਲ ਵਿੱਚ ${s.tail} ਜੋੜੋ। ਜੋੜ ਵਿੱਚ ਕਿੰਨੇ ਅੰਕ ਹਨ?`,
        );
  }
  if (n === 209) {
    // The source may adjust the proposed sum to construct an impossible case.
    const [sum, diff] = String(s.conditionText).match(/\d+/g) ?? [];
    if (!sum) return;
    const rule = `a + b = ${sum}${diff ? `, a − b = ${diff}` : ""}`;
    if (first)
      return (
        t(
          `For a two-digit number with tens digit a and units digit b, ${rule}.`,
          `दो अंकों की संख्या में दहाई अंक a और इकाई अंक b है। ${rule} है।`,
          `ਦੋ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ਵਿੱਚ ਦਹਾਈ ਦਾ ਅੰਕ a ਤੇ ਇਕਾਈ ਦਾ ਅੰਕ b ਹੈ। ${rule} ਹੈ।`,
        ) +
        " " +
        ways
      );
    return t(
      `How many two-digit numbers have digit sum ${sum}${diff ? ` and a units digit ${diff} less than the tens digit` : ""}?`,
      `कितनी दो अंकों की संख्याओं में अंकों का योग ${sum} है${diff ? ` और इकाई अंक दहाई अंक से ${diff} कम है` : ""}?`,
      `ਕਿੰਨੀਆਂ ਦੋ ਅੰਕਾਂ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਅੰਕਾਂ ਦਾ ਜੋੜ ${sum} ਹੈ${diff ? ` ਤੇ ਇਕਾਈ ਦਾ ਅੰਕ ਦਹਾਈ ਦੇ ਅੰਕ ਤੋਂ ${diff} ਘੱਟ ਹੈ` : ""}?`,
    );
  }
  if (n === 210) {
    const expr = math(`${s.multiplier}\\times\\mathrm{${s.tens}x}=${s.result}`);
    return first
      ? t(
          `Which digit replaces x in ${expr}?`,
          `${expr} में x की जगह कौन-सा अंक आएगा?`,
          `${expr} ਵਿੱਚ x ਦੀ ਥਾਂ ਕਿਹੜਾ ਅੰਕ ਆਵੇਗਾ?`,
        )
      : t(
          `A two-digit number with tens digit ${s.tens} is multiplied by ${s.multiplier} to give ${s.result}. What is its units digit?`,
          `दहाई अंक ${s.tens} वाली दो अंकों की संख्या को ${s.multiplier} से गुणा करने पर ${s.result} मिलता है। उसका इकाई अंक क्या है?`,
          `ਦਹਾਈ ਦਾ ਅੰਕ ${s.tens} ਵਾਲੀ ਦੋ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ਨੂੰ ${s.multiplier} ਨਾਲ ਗੁਣਾ ਕਰਨ ’ਤੇ ${s.result} ਮਿਲਦਾ ਹੈ। ਉਸ ਦਾ ਇਕਾਈ ਅੰਕ ਕੀ ਹੈ?`,
        );
  }
  if (n === 211)
    return first
      ? t(
          `Writing a two-digit number twice in succession increases its value by ${s.difference}. What was the original number?`,
          `दो अंकों की संख्या को लगातार दो बार लिखने पर उसका मान ${s.difference} बढ़ जाता है। मूल संख्या क्या थी?`,
          `ਦੋ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ਨੂੰ ਲਗਾਤਾਰ ਦੋ ਵਾਰ ਲਿਖਣ ’ਤੇ ਇਸ ਦਾ ਮੁੱਲ ${s.difference} ਵਧ ਜਾਂਦਾ ਹੈ। ਮੂਲ ਸੰਖਿਆ ਕੀ ਸੀ?`,
        )
      : t(
          `The difference between the four-digit number abab and the two-digit number ab is ${s.difference}. Find ab.`,
          `चार अंकों की संख्या abab और दो अंकों की संख्या ab का अंतर ${s.difference} है। ab ज्ञात कीजिए।`,
          `ਚਾਰ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ abab ਅਤੇ ਦੋ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ab ਦਾ ਅੰਤਰ ${s.difference} ਹੈ। ab ਪਤਾ ਕਰੋ।`,
        );
  if (n === 212)
    return first
      ? t(
          `What is the digital root of ${number(s.number)}?`,
          `${number(s.number)} का अंकमूल क्या है?`,
          `${number(s.number)} ਦਾ ਅੰਕ ਮੂਲ ਕੀ ਹੈ?`,
        )
      : t(
          `Start with ${number(s.number)}. Replace each number by the sum of its digits. Which single digit is left at the end?`,
          `${number(s.number)} से शुरू करें। हर बार संख्या के स्थान पर उसके अंकों का योग लिखें। अंत में कौन-सा एक अंक बचेगा?`,
          `${number(s.number)} ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ। ਹਰ ਵਾਰ ਸੰਖਿਆ ਦੀ ਥਾਂ ਇਸ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ਲਿਖੋ। ਅੰਤ ਵਿੱਚ ਕਿਹੜਾ ਇੱਕ ਅੰਕ ਬਚੇਗਾ?`,
        );

  if (n >= 213 && n <= 224) {
    const base = s.prime ?? s.base,
      k = s.target;
    const factorial = math(`${s.n}!`);
    const quotient = () => f(`${s.n}!`, `${s.m}!`);
    const power = (b: number, e: string | number) => math(`${b}^{${e}}`);
    if (n <= 216) {
      const expr =
        n === 213
          ? math(s.terms.join("\\times "))
          : n === 215
            ? quotient()
            : factorial;
      const pk = power(base, "k");
      if (first)
        return t(
          `How many times can ${expr} be divided successively by ${base} while the result remains an integer?`,
          `${expr} को लगातार कितनी बार ${base} से पूरा भाग दिया जा सकता है?`,
          `${expr} ਨੂੰ ਲਗਾਤਾਰ ਕਿੰਨੀ ਵਾਰ ${base} ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾ ਸਕਦਾ ਹੈ?`,
        );
      return t(
        `If ${expr} = ${pk} × m, where m is an integer not divisible by ${base}, find k.`,
        `यदि ${expr} = ${pk} × m है और पूर्णांक m को ${base} से पूरा भाग नहीं दिया जा सकता, तो k ज्ञात कीजिए।`,
        `ਜੇ ${expr} = ${pk} × m ਹੈ ਅਤੇ ਪੂਰਨ ਅੰਕ m ਨੂੰ ${base} ਨਾਲ ਪੂਰਾ ਨਹੀਂ ਵੰਡਿਆ ਜਾ ਸਕਦਾ, ਤਾਂ k ਪਤਾ ਕਰੋ।`,
      );
    }
    if (n === 217 || n === 218 || n === 224) {
      const b = n === 217 ? 10 : s.base;
      const x = n === 224 ? quotient() : factorial;
      const expanded = math(
        `${n === 224 ? Number(s.m) + 1 : 1}\\times ${n === 224 ? Number(s.m) + 2 : 2}\\times\\cdots\\times ${s.n}`,
      );
      return first
        ? t(
            `Find the number of consecutive zeros at the right end of the product ${expanded} in base ${b}.`,
            `गुणनफल ${expanded} को आधार ${b} में लिखने पर अंत में लगातार कितने शून्य होंगे?`,
            `ਗੁਣਨਫਲ ${expanded} ਨੂੰ ਆਧਾਰ ${b} ਵਿੱਚ ਲਿਖਣ ’ਤੇ ਅੰਤ ਵਿੱਚ ਲਗਾਤਾਰ ਕਿੰਨੇ ਸਿਫ਼ਰ ਹੋਣਗੇ?`,
          )
        : t(
            `What is the largest integer k for which ${power(b, "k")} divides ${x} exactly?`,
            `k का सबसे बड़ा पूर्णांक मान क्या है जिसके लिए ${power(b, "k")} से ${x} को पूरा भाग दिया जा सके?`,
            `k ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਕੀ ਹੈ ਜਿਸ ਲਈ ${power(b, "k")} ਨਾਲ ${x} ਨੂੰ ਪੂਰਾ ਵੰਡਿਆ ਜਾ ਸਕੇ?`,
          );
    }
    if (n === 219 || n === 221 || n === 222) {
      const threshold = n === 222 ? number(s.integer) : power(base, k);
      return first
        ? t(
            `Starting with 1!, 2!, 3!, …, which is the first factorial divisible by ${threshold}? Give the value of n in n!.`,
            `1!, 2!, 3!, … में सबसे पहले किस n का फैक्टोरियल ${threshold} से पूरा विभाजित होता है? n का मान बताइए।`,
            `1!, 2!, 3!, … ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸ n ਦਾ ਫੈਕਟੋਰੀਅਲ ${threshold} ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ? n ਦਾ ਮੁੱਲ ਦੱਸੋ।`,
          )
        : t(
            `Find the smallest positive integer n for which the product 1 × 2 × … × n is a multiple of ${threshold}.`,
            `उस सबसे छोटे धनात्मक पूर्णांक n का मान बताइए जिसके लिए 1 × 2 × … × n, ${threshold} का गुणज हो।`,
            `ਉਹ ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ n ਪਤਾ ਕਰੋ ਜਿਸ ਲਈ 1 × 2 × … × n, ${threshold} ਦਾ ਗੁਣਜ ਹੋਵੇ।`,
          );
    }
    if (n === 220) {
      const b = s.decimalRepresentation ? 10 : base;
      const yes = power(b, k),
        no = power(b, Number(k) + 1);
      return first
        ? t(
            `For which positive integers n is n! divisible by ${yes} but not by ${no}? Select the complete set.`,
            `किन धनात्मक पूर्णांकों n के लिए n! को ${yes} से पूरा भाग दिया जा सकता है लेकिन ${no} से नहीं? पूरा समुच्चय चुनिए।`,
            `ਕਿਹੜੇ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕਾਂ n ਲਈ n! ਨੂੰ ${yes} ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾ ਸਕਦਾ ਹੈ ਪਰ ${no} ਨਾਲ ਨਹੀਂ? ਪੂਰਾ ਸਮੂਹ ਚੁਣੋ।`,
          )
        : t(
            `Find all positive integers n for which 1 × 2 × … × n has exactly ${k} trailing zeros in base ${b}.`,
            `वे सभी धनात्मक पूर्णांक n ज्ञात कीजिए जिनके लिए 1 × 2 × … × n को आधार ${b} में लिखने पर अंत में ठीक ${k} शून्य हों।`,
            `ਉਹ ਸਾਰੇ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ n ਪਤਾ ਕਰੋ ਜਿਨ੍ਹਾਂ ਲਈ 1 × 2 × … × n ਨੂੰ ਆਧਾਰ ${b} ਵਿੱਚ ਲਿਖਣ ’ਤੇ ਅੰਤ ਵਿੱਚ ਠੀਕ ${k} ਸਿਫ਼ਰ ਹੋਣ।`,
          );
    }
    const product = math(`${s.base}\\times ${s.multiplier}^{x}`);
    return first
      ? t(
          `${product} is divisible by ${power(base, k)} but not by ${power(base, k + 1)}. Find x.`,
          `${product} को ${power(base, k)} से पूरा भाग दिया जा सकता है लेकिन ${power(base, k + 1)} से नहीं। x ज्ञात कीजिए।`,
          `${product} ਨੂੰ ${power(base, k)} ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾ ਸਕਦਾ ਹੈ ਪਰ ${power(base, k + 1)} ਨਾਲ ਨਹੀਂ। x ਪਤਾ ਕਰੋ।`,
        )
      : t(
          `In the prime factorisation of ${product}, the prime ${base} occurs exactly ${k} times. What is x?`,
          `${product} के अभाज्य गुणनखंडों में ${base} ठीक ${k} बार आता है। x कितना है?`,
          `${product} ਦੇ ਅਭਾਜ ਗੁਣਨਖੰਡਾਂ ਵਿੱਚ ${base} ਠੀਕ ${k} ਵਾਰ ਆਉਂਦਾ ਹੈ। x ਕਿੰਨਾ ਹੈ?`,
        );
  }
  if (n === 231 || n === 232 || n === 236) {
    const p = math(`x^{${s.k}}`);
    const kind =
      s.k === 2
        ? t("square", "वर्ग", "ਵਰਗ")
        : s.k === 3
          ? t("cube", "घन", "ਘਣ")
          : t("fourth power", "चौथी घात", "ਚੌਥੀ ਘਾਤ");
    const v = number(s.value);
    if (n === 232)
      return first
        ? t(
            `How many positive integers x satisfy ${range(s.low, s.high, `x^{${s.k}}`)}?`,
            `कितने धनात्मक पूर्णांक x असमिका ${range(s.low, s.high, `x^{${s.k}}`)} को संतुष्ट करते हैं?`,
            `ਕਿੰਨੇ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ x ਅਸਮਾਨਤਾ ${range(s.low, s.high, `x^{${s.k}}`)} ਪੂਰੀ ਕਰਦੇ ਹਨ?`,
          )
        : t(
            `The ${kind} of a positive integer lies in the interval [${s.low}, ${s.high}]. How many such integers are possible?`,
            `एक धनात्मक पूर्णांक का ${kind} अंतराल [${s.low}, ${s.high}] में है। ऐसे कितने पूर्णांक हैं?`,
            `ਇੱਕ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਦਾ ${kind} ਅੰਤਰਾਲ [${s.low}, ${s.high}] ਵਿੱਚ ਹੈ। ਅਜਿਹੇ ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ ਹਨ?`,
          );
    if (n === 231)
      return first
        ? t(
            `For a positive integer x, ${p} divides ${v}. Find the largest possible value of ${p}.`,
            `धनात्मक पूर्णांक x के लिए ${p} से ${v} को पूरा भाग दिया जा सकता है। ${p} का अधिकतम मान क्या है?`,
            `ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ x ਲਈ ${p} ਨਾਲ ${v} ਪੂਰਾ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ। ${p} ਦਾ ਵੱਧ ਤੋਂ ਵੱਧ ਮੁੱਲ ਕੀ ਹੈ?`,
          )
        : t(
            `Which is the largest factor of ${v} that can be written as the ${kind} of an integer?`,
            `${v} का सबसे बड़ा गुणनखंड कौन-सा है जो किसी पूर्णांक का ${kind} है?`,
            `${v} ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਗੁਣਨਖੰਡ ਕਿਹੜਾ ਹੈ ਜੋ ਕਿਸੇ ਪੂਰਨ ਅੰਕ ਦਾ ${kind} ਹੈ?`,
          );
    return first
      ? t(
          `Find the least positive value of ${p} divisible by ${v}, where x is an integer.`,
          `x पूर्णांक है। ${p} का सबसे छोटा धनात्मक मान ज्ञात कीजिए जो ${v} से विभाजित हो।`,
          `x ਪੂਰਨ ਅੰਕ ਹੈ। ${p} ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਮੁੱਲ ਪਤਾ ਕਰੋ ਜੋ ${v} ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾਵੇ।`,
        )
      : t(
          `Among the positive multiples of ${v}, which is the first that is the ${kind} of an integer?`,
          `${v} का कौन-सा धनात्मक गुणज सबसे पहले किसी पूर्णांक का ${kind} है?`,
          `${v} ਦਾ ਕਿਹੜਾ ਧਨਾਤਮਕ ਗੁਣਜ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸੇ ਪੂਰਨ ਅੰਕ ਦਾ ${kind} ਹੈ?`,
        );
  }
  if (n === 250) {
    if (s.digit !== undefined) {
      const num = math(`(1${s.digit})_b`),
        bounds = range(2, s.hi, "b");
      return first
        ? t(
            `In which bases can ${num} represent a multiple of ${s.divisor}? Give the number of integer bases satisfying ${bounds}.`,
            `${bounds} में ऐसे कितने पूर्णांक आधार b हैं जिनमें ${num} एक मान्य संख्या है और ${s.divisor} का गुणज है?`,
            `${bounds} ਵਿੱਚ ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ ਆਧਾਰ b ਅਜਿਹੇ ਹਨ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ${num} ਇੱਕ ਸਹੀ ਸੰਖਿਆ ਹੈ ਤੇ ${s.divisor} ਦਾ ਗੁਣਜ ਹੈ?`,
          )
        : t(
            `A two-digit numeral in base b has first digit 1 and last digit ${s.digit}. Its value is divisible by ${s.divisor}. How many bases from 2 through ${s.hi} are possible?`,
            `आधार b में दो अंकों की संख्या का पहला अंक 1 और अंतिम अंक ${s.digit} है। संख्या ${s.divisor} से विभाजित होती है। 2 से ${s.hi} तक कितने आधार संभव हैं?`,
            `ਆਧਾਰ b ਵਿੱਚ ਦੋ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ਦਾ ਪਹਿਲਾ ਅੰਕ 1 ਤੇ ਆਖ਼ਰੀ ਅੰਕ ${s.digit} ਹੈ। ਸੰਖਿਆ ${s.divisor} ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਂਦੀ ਹੈ। 2 ਤੋਂ ${s.hi} ਤੱਕ ਕਿੰਨੇ ਆਧਾਰ ਸੰਭਵ ਹਨ?`,
          );
    }
    const value = first ? "500 + 10x + y" : "5xy";
    return t(
      `For digits x and y, the number ${value} is a multiple of ${s.divisor} and leaves remainder ${s.remainder} on division by ${s.modulus}. How many ordered pairs (x, y) are possible?`,
      `x और y अंक हैं। संख्या ${value}, ${s.divisor} का गुणज है और ${s.modulus} से भाग देने पर ${s.remainder} बचते हैं। ऐसे कितने क्रमित जोड़े (x, y) हैं?`,
      `x ਤੇ y ਅੰਕ ਹਨ। ਸੰਖਿਆ ${value}, ${s.divisor} ਦਾ ਗੁਣਜ ਹੈ ਤੇ ${s.modulus} ਨਾਲ ਵੰਡਣ ’ਤੇ ${s.remainder} ਬਚਦੇ ਹਨ। ਅਜਿਹੇ ਕਿੰਨੇ ਕ੍ਰਮਵਾਰ ਜੋੜੇ (x, y) ਹਨ?`,
    );
  }
  if (n === 251 || n === 253) {
    const p = n === 251 ? 3 : 2,
      expr = math(`x^{${p}}`);
    const term = n === 251 ? t("cube", "घन", "ਘਣ") : t("square", "वर्ग", "ਵਰਗ");
    const data = first
      ? t(
          `For a positive integer x, ${range(s.lo, s.hi, `x^{${p}}`)}. On division by ${s.modulus}, ${expr} leaves remainder ${s.remainder}.`,
          `धनात्मक पूर्णांक x के लिए ${range(s.lo, s.hi, `x^{${p}}`)} है। ${expr} को ${s.modulus} से भाग देने पर ${s.remainder} बचते हैं।`,
          `ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ x ਲਈ ${range(s.lo, s.hi, `x^{${p}}`)} ਹੈ। ${expr} ਨੂੰ ${s.modulus} ਨਾਲ ਵੰਡਣ ’ਤੇ ${s.remainder} ਬਚਦੇ ਹਨ।`,
        )
      : t(
          `Consider integers n from ${s.lo} to ${s.hi}, inclusive. For n to qualify, it must be a perfect ${term} and leave remainder ${s.remainder} when divided by ${s.modulus}.`,
          `${s.lo} से ${s.hi} तक के पूर्णांकों में से ऐसे n चुनिए जो पूर्ण ${term} हों और जिन्हें ${s.modulus} से भाग देने पर ${s.remainder} शेष बचे।`,
          `${s.lo} ਤੋਂ ${s.hi} ਤੱਕ ਦੇ ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚੋਂ ਅਜਿਹੇ n ਚੁਣੋ ਜੋ ਪੂਰਨ ${term} ਹੋਣ ਅਤੇ ਜਿਨ੍ਹਾਂ ਨੂੰ ${s.modulus} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ${s.remainder} ਬਾਕੀ ਬਚੇ।`,
        );
    const x = first ? expr : "n";
    return (
      data +
      " " +
      (n === 251
        ? t(
            `How many values of ${x} are possible?`,
            `${x} के कितने मान संभव हैं?`,
            `${x} ਦੇ ਕਿੰਨੇ ਮੁੱਲ ਸੰਭਵ ਹਨ?`,
          )
        : t(
            `Find all possible values of ${x}.`,
            `${x} के सभी संभव मान ज्ञात कीजिए।`,
            `${x} ਦੇ ਸਾਰੇ ਸੰਭਵ ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
          ))
    );
  }
  if (n === 252) {
    const y = `n ${s.shift < 0 ? "−" : "+"} ${Math.abs(s.shift)}`;
    const cond = `${hcf}(n, ${s.anchor}) = ${s.hcf}`;
    return first
      ? t(
          `Find the integer n for which ${range(s.lo, s.hi)}, ${cond} and ${y} is prime. The remainder when n is divided by ${s.modulus} is ${s.remainder}.`,
          `${range(s.lo, s.hi)} में पूर्णांक n ज्ञात कीजिए जिसके लिए ${cond} है और ${y} अभाज्य है। n को ${s.modulus} से भाग देने पर ${s.remainder} बचते हैं।`,
          `${range(s.lo, s.hi)} ਵਿੱਚ ਪੂਰਨ ਅੰਕ n ਪਤਾ ਕਰੋ ਜਿਸ ਲਈ ${cond} ਹੈ ਤੇ ${y} ਅਭਾਜ ਹੈ। n ਨੂੰ ${s.modulus} ਨਾਲ ਵੰਡਣ ’ਤੇ ${s.remainder} ਬਚਦੇ ਹਨ।`,
        )
      : t(
          `A number n leaves remainder ${s.remainder} on division by ${s.modulus}. Its HCF with ${s.anchor} is ${s.hcf}. If ${y} is prime, which integer in [${s.lo}, ${s.hi}] is n?`,
          `n को ${s.modulus} से भाग देने पर ${s.remainder} बचते हैं। n और ${s.anchor} का ${hcf} ${s.hcf} है। यदि ${y} अभाज्य है तो [${s.lo}, ${s.hi}] में n कौन-सा पूर्णांक है?`,
          `n ਨੂੰ ${s.modulus} ਨਾਲ ਵੰਡਣ ’ਤੇ ${s.remainder} ਬਚਦੇ ਹਨ। n ਤੇ ${s.anchor} ਦਾ ${hcf} ${s.hcf} ਹੈ। ਜੇ ${y} ਅਭਾਜ ਹੈ ਤਾਂ [${s.lo}, ${s.hi}] ਵਿੱਚ n ਕਿਹੜਾ ਪੂਰਨ ਅੰਕ ਹੈ?`,
        );
  }
  if (n === 255) {
    const labels = first
      ? t("tickets", "टिकटों", "ਟਿਕਟਾਂ")
      : t("houses", "मकानों", "ਮਕਾਨਾਂ");
    if (s.mode === "DIGITS_FOR_PAGES")
      return t(
        `The ${labels} are numbered consecutively from 1 to ${s.pages}. How many digits are used altogether?`,
        `${labels} पर 1 से ${s.pages} तक क्रमांक लिखने में कुल कितने अंक लगेंगे?`,
        `${labels} ਉੱਤੇ 1 ਤੋਂ ${s.pages} ਤੱਕ ਨੰਬਰ ਲਿਖਣ ਲਈ ਕੁੱਲ ਕਿੰਨੇ ਅੰਕ ਲੱਗਣਗੇ?`,
      );
    return t(
      `Numbering the ${labels} consecutively from 1 used ${s.total} digits. What was the last number written?`,
      `${labels} पर 1 से लगातार क्रमांक लिखने में ${s.total} अंक लगे। अंतिम क्रमांक क्या था?`,
      `${labels} ਉੱਤੇ 1 ਤੋਂ ਲਗਾਤਾਰ ਨੰਬਰ ਲਿਖਣ ਲਈ ${s.total} ਅੰਕ ਲੱਗੇ। ਆਖ਼ਰੀ ਨੰਬਰ ਕੀ ਸੀ?`,
    );
  }
  if (n === 257) {
    const x =
      s.mode === "WILSON"
        ? math(`${s.factorialOf}!`)
        : math(`1!+2!+\\cdots+${s.n}!`);
    const d = s.modulus ?? s.prime;
    return first
      ? t(
          `If ${x} = ${d}q + r for integers q and r with 0 ≤ r < ${d}, find r.`,
          `यदि ${x} = ${d}q + r है, q और r पूर्णांक हैं और 0 ≤ r < ${d} है, तो r ज्ञात कीजिए।`,
          `ਜੇ ${x} = ${d}q + r ਹੈ, q ਤੇ r ਪੂਰਨ ਅੰਕ ਹਨ ਅਤੇ 0 ≤ r < ${d} ਹੈ ਤਾਂ r ਪਤਾ ਕਰੋ।`,
        )
      : t(
          `Let N = ${x}. Find the remainder on dividing N by ${d}.`,
          `मान लें N = ${x} है। N को ${d} से भाग देने पर शेषफल ज्ञात कीजिए।`,
          `ਮੰਨੋ N = ${x} ਹੈ। N ਨੂੰ ${d} ਨਾਲ ਵੰਡਣ ’ਤੇ ਬਾਕੀ ਪਤਾ ਕਰੋ।`,
        );
  }
  if (n === 258)
    return first
      ? t(
          `For how many integers n satisfying ${range(s.lower, s.upper)} is the number of positive factors of n odd?`,
          `${range(s.lower, s.upper)} में कितने पूर्णांक n ऐसे हैं जिनके धनात्मक गुणनखंडों की संख्या विषम है?`,
          `${range(s.lower, s.upper)} ਵਿੱਚ ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ n ਅਜਿਹੇ ਹਨ ਜਿਨ੍ਹਾਂ ਦੇ ਧਨਾਤਮਕ ਗੁਣਨਖੰਡਾਂ ਦੀ ਗਿਣਤੀ ਟਾਂਕ ਹੈ?`,
        )
      : t(
          `Cards are numbered from ${s.lower} to ${s.upper}. A card is marked if its number has an odd number of positive divisors. How many cards are marked?`,
          `कार्डों पर ${s.lower} से ${s.upper} तक क्रमांक हैं। जिस क्रमांक के धनात्मक भाजकों की संख्या विषम है, उस कार्ड पर निशान लगाया गया। कितने कार्डों पर निशान लगा?`,
          `ਕਾਰਡਾਂ ਉੱਤੇ ${s.lower} ਤੋਂ ${s.upper} ਤੱਕ ਨੰਬਰ ਹਨ। ਜਿਸ ਨੰਬਰ ਦੇ ਧਨਾਤਮਕ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ ਟਾਂਕ ਹੈ, ਉਸ ਕਾਰਡ ਉੱਤੇ ਨਿਸ਼ਾਨ ਲਾਇਆ ਗਿਆ। ਕਿੰਨੇ ਕਾਰਡਾਂ ਉੱਤੇ ਨਿਸ਼ਾਨ ਲੱਗਾ?`,
        );
  if (n === 259)
    return first
      ? t(
          `For how many positive integers x ≤ ${s.n} is HCF(x, ${s.n}) = 1?`,
          `कितने धनात्मक पूर्णांकों x ≤ ${s.n} के लिए ${hcf}(x, ${s.n}) = 1 है?`,
          `ਕਿੰਨੇ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕਾਂ x ≤ ${s.n} ਲਈ ${hcf}(x, ${s.n}) = 1 ਹੈ?`,
        )
      : t(
          `How many fractions of the form ${f("x", s.n)}, where x is an integer from 1 to ${s.n}, are already in lowest terms?`,
          `यदि x का मान 1 से ${s.n} तक कोई पूर्णांक है तो ${f("x", s.n)} के रूप की कितनी भिन्नें पहले से सरलतम रूप में हैं?`,
          `ਜੇ x ਦਾ ਮੁੱਲ 1 ਤੋਂ ${s.n} ਤੱਕ ਕੋਈ ਪੂਰਨ ਅੰਕ ਹੈ ਤਾਂ ${f("x", s.n)} ਦੇ ਰੂਪ ਦੀਆਂ ਕਿੰਨੀਆਂ ਭਿੰਨਾਂ ਪਹਿਲਾਂ ਹੀ ਸਰਲ ਰੂਪ ਵਿੱਚ ਹਨ?`,
        );
  return undefined;
}
