// Alternate settings for the same HCF, LCM and division problems. The
// canonical and localized runtimes pass the same form and mathematical state.
export function divisionStem(
  n: number,
  s: Record<string, any>,
  form: number,
  locale: string,
): string | undefined {
  const t = (en: string, hi: string, pa: string) =>
    locale === "hi-IN" ? hi : locale === "pa-IN" ? pa : en;
  const list = (xs: string[]) =>
    xs.slice(0, -1).join(", ") + t(" and ", " और ", " ਅਤੇ ") + xs.at(-1);
  const math = (x: string) => `\\(${x}\\)`;
  if (form === 0) {
    switch (n) {
      case 97: {
        if (s.caseletMode !== "EVENT") break;
        const times = list(s.intervals);
        return t(
          `Three lights flash at intervals of ${times} seconds, respectively. They flash together now. How many more times will they flash together in the next ${s.duration} seconds?`,
          `तीन बत्तियाँ क्रमशः ${times} सेकंड के अंतराल पर चमकती हैं। अभी तीनों एक साथ चमकी हैं। अगले ${s.duration} सेकंड में ये कितनी बार फिर एक साथ चमकेंगी?`,
          `ਤਿੰਨ ਬੱਤੀਆਂ ਕ੍ਰਮਵਾਰ ${times} ਸਕਿੰਟਾਂ ਦੇ ਵਕਫ਼ੇ ਨਾਲ ਚਮਕਦੀਆਂ ਹਨ। ਹੁਣੇ ਤਿੰਨੋਂ ਇਕੱਠੀਆਂ ਚਮਕੀਆਂ ਹਨ। ਅਗਲੇ ${s.duration} ਸਕਿੰਟਾਂ ਵਿੱਚ ਇਹ ਹੋਰ ਕਿੰਨੀ ਵਾਰ ਇਕੱਠੀਆਂ ਚਮਕਣਗੀਆਂ?`,
        );
      }
      case 79:
        return t(
          `Two positive integers have HCF ${s.hcf} and LCM ${s.lcm}. How many pairs are possible if the order of the numbers does not matter?`,
          `दो धनात्मक पूर्णांकों का महत्तम समापवर्तक ${s.hcf} और लघुत्तम समापवर्त्य ${s.lcm} है। क्रम बदलने पर जोड़ा वही माना जाए, तो कितने जोड़े संभव हैं?`,
          `ਦੋ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ${s.hcf} ਤੇ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ${s.lcm} ਹੈ। ਜੇ ਕ੍ਰਮ ਬਦਲਣ ’ਤੇ ਜੋੜਾ ਉਹੀ ਮੰਨਿਆ ਜਾਵੇ ਤਾਂ ਕਿੰਨੇ ਜੋੜੇ ਬਣ ਸਕਦੇ ਹਨ?`,
        );
      case 85: {
        const values = list(s.numbers),
          remainders = list(s.remainders);
        return t(
          `When ${values} are divided by the same number, the remainders are ${remainders}, respectively. What is the greatest possible divisor?`,
          `${values} को एक ही संख्या से भाग देने पर क्रमशः ${remainders} शेष बचते हैं। सबसे बड़ा संभव भाजक क्या है?`,
          `${values} ਨੂੰ ਇੱਕੋ ਸੰਖਿਆ ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਕ੍ਰਮਵਾਰ ${remainders} ਬਾਕੀ ਬਚਦੇ ਹਨ। ਸਭ ਤੋਂ ਵੱਡਾ ਸੰਭਵ ਭਾਜਕ ਕਿਹੜਾ ਹੈ?`,
        );
      }
      case 86: {
        const max = Math.max(...s.divisors),
          by = list(s.divisors),
          rem = s.commonRemainder;
        return t(
          `What is the smallest integer greater than ${max} that leaves a remainder of ${rem} when divided by each of ${by}?`,
          `${max} से बड़ी वह सबसे छोटी संख्या कौन-सी है जिसे ${by} में से हर एक से भाग देने पर ${rem} शेष बचे?`,
          `${max} ਤੋਂ ਵੱਡੀ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ ਜਿਸ ਨੂੰ ${by} ਵਿੱਚੋਂ ਹਰੇਕ ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ${rem} ਬਾਕੀ ਬਚੇ?`,
        );
      }
      case 112:
        return t(
          `Which integer from ${s.lower} to ${s.upper}, inclusive, leaves a remainder of ${s.remainder} when divided by ${s.divisor}?`,
          `${s.lower} से ${s.upper} तक किस पूर्णांक को ${s.divisor} से भाग देने पर ${s.remainder} शेष बचता है?`,
          `${s.lower} ਤੋਂ ${s.upper} ਤੱਕ ਕਿਹੜੇ ਪੂਰਨ ਅੰਕ ਨੂੰ ${s.divisor} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ${s.remainder} ਬਾਕੀ ਬਚਦਾ ਹੈ?`,
        );
      case 114:
        return t(
          `A student divides ${s.dividend} by ${s.divisor} and gets a quotient of ${s.quotient} and a remainder of ${s.remainder}. Which statement about this result is correct?`,
          `एक विद्यार्थी ने ${s.dividend} को ${s.divisor} से भाग देकर भागफल ${s.quotient} और शेष ${s.remainder} लिखा। इस उत्तर के बारे में कौन-सा कथन सही है?`,
          `ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ${s.dividend} ਨੂੰ ${s.divisor} ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਭਾਗਫਲ ${s.quotient} ਤੇ ਬਾਕੀ ${s.remainder} ਲਿਖਿਆ। ਇਸ ਜਵਾਬ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
        );
      case 116:
        return t(
          `What are the quotient and remainder when ${s.dividend} is divided by ${s.divisor}?`,
          `${s.dividend} को ${s.divisor} से भाग देने पर भागफल और शेष क्या होंगे?`,
          `${s.dividend} ਨੂੰ ${s.divisor} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਭਾਗਫਲ ਤੇ ਬਾਕੀ ਕਿੰਨੇ ਹੋਣਗੇ?`,
        );
    }
    return undefined;
  }
  const first = form === 1;
  const gcd = t("HCF", "महत्तम समापवर्तक", "ਮਹੱਤਮ ਸਾਂਝਾ ਗੁਣਨਖੰਡ");
  const lcm = t("LCM", "लघुत्तम समापवर्त्य", "ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ");
  const h = s.hcf,
    m = s.lcm;
  if (n === 75 || n === 76) {
    const [a, b] = s.numbers;
    const pair = list(s.numbers);
    const target = s.target === "HCF";
    if (first)
      return target
        ? t(
            `What is the largest integer that divides both ${pair} exactly?`,
            `${pair} दोनों को पूरी तरह विभाजित करने वाली सबसे बड़ी संख्या कौन-सी है?`,
            `ਉਹ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ ਜਿਸ ਨਾਲ ${pair} ਦੋਵੇਂ ਪੂਰੇ ਵੰਡੇ ਜਾਂਦੇ ਹਨ?`,
          )
        : t(
            `What is the smallest positive multiple common to ${pair}?`,
            `${pair} का सबसे छोटा धनात्मक साझा गुणज क्या है?`,
            `${pair} ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਸਾਂਝਾ ਗੁਣਜ ਕਿਹੜਾ ਹੈ?`,
          );
    return target
      ? t(
          `Two strips of paper are ${a} cm and ${b} cm long. Both are cut into equal pieces without waste. What is the greatest possible length of each piece in centimetres?`,
          `${a} सेमी और ${b} सेमी लंबी दो पट्टियों को बिना कुछ बचाए बराबर टुकड़ों में काटना है। हर टुकड़ा अधिक से अधिक कितने सेमी लंबा हो सकता है?`,
          `${a} ਸੈਮੀ ਅਤੇ ${b} ਸੈਮੀ ਲੰਮੀਆਂ ਦੋ ਪੱਟੀਆਂ ਨੂੰ ਬਿਨਾਂ ਕੁਝ ਬਚਾਏ ਬਰਾਬਰ ਟੁਕੜਿਆਂ ਵਿੱਚ ਕੱਟਣਾ ਹੈ। ਹਰ ਟੁਕੜਾ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨੇ ਸੈਮੀ ਲੰਮਾ ਹੋ ਸਕਦਾ ਹੈ?`,
        )
      : t(
          `Two signals flash every ${a} seconds and ${b} seconds, respectively. They flash together now. After how many seconds will they next flash together?`,
          `दो बत्तियाँ क्रमशः हर ${a} सेकंड और हर ${b} सेकंड में चमकती हैं। अभी दोनों एक साथ चमकी हैं। कितने सेकंड बाद वे फिर एक साथ चमकेंगी?`,
          `ਦੋ ਬੱਤੀਆਂ ਕ੍ਰਮਵਾਰ ਹਰ ${a} ਸਕਿੰਟ ਅਤੇ ਹਰ ${b} ਸਕਿੰਟ ਬਾਅਦ ਜਗਦੀਆਂ ਹਨ। ਹੁਣ ਦੋਵੇਂ ਇਕੱਠੀਆਂ ਜਗੀਆਂ ਹਨ। ਕਿੰਨੇ ਸਕਿੰਟਾਂ ਬਾਅਦ ਇਹ ਮੁੜ ਇਕੱਠੀਆਂ ਜਗਣਗੀਆਂ?`,
        );
  }
  if (n >= 77 && n <= 79) {
    const pair = n === 77 ? `${s.known}, x` : "x, y";
    const conditions = `${gcd}(${pair}) = ${h},  ${lcm}(${pair}) = ${m}`;
    if (first) {
      const ask =
        n === 77
          ? t(
              "Find the positive integer x.",
              "धनात्मक पूर्णांक x ज्ञात कीजिए।",
              "ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ x ਪਤਾ ਕਰੋ।",
            )
          : n === 78
            ? t(
                "Which pair of positive integers (x, y) satisfies both conditions?",
                "धनात्मक पूर्णांकों का कौन-सा जोड़ा (x, y) दोनों शर्तें पूरी करता है?",
                "ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਕਿਹੜਾ ਜੋੜਾ (x, y) ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਦਾ ਹੈ?",
              )
            : t(
                "How many pairs of positive integers satisfy both conditions if x ≤ y?",
                "x ≤ y होने पर धनात्मक पूर्णांकों के कितने जोड़े दोनों शर्तें पूरी करते हैं?",
                "ਜੇ x ≤ y ਹੈ ਤਾਂ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕਾਂ ਦੇ ਕਿੰਨੇ ਜੋੜੇ ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਦੇ ਹਨ?",
              );
      return `${conditions}.\n${ask}`;
    }
    const info = t(
      `The greatest common divisor of two positive integers is ${h}. Their smallest common positive multiple is ${m}.`,
      `दो धनात्मक पूर्णांकों का सबसे बड़ा साझा भाजक ${h} है और सबसे छोटा धनात्मक साझा गुणज ${m} है।`,
      `ਦੋ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸਾਂਝਾ ਭਾਜਕ ${h} ਹੈ ਤੇ ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਸਾਂਝਾ ਗੁਣਜ ${m} ਹੈ।`,
    );
    return (
      info +
      " " +
      (n === 77
        ? t(
            `One integer is ${s.known}. What is the other?`,
            `एक संख्या ${s.known} है। दूसरी क्या है?`,
            `ਇੱਕ ਸੰਖਿਆ ${s.known} ਹੈ। ਦੂਜੀ ਕਿਹੜੀ ਹੈ?`,
          )
        : n === 78
          ? t(
              "Which two integers could they be?",
              "ये दोनों संख्याएँ कौन-सी हो सकती हैं?",
              "ਇਹ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਕਿਹੜੀਆਂ ਹੋ ਸਕਦੀਆਂ ਹਨ?",
            )
          : t(
              "How many different pairs are possible? Count a pair and its reverse only once.",
              "कितने अलग-अलग जोड़े संभव हैं? क्रम बदलने पर उसी जोड़े को दोबारा न गिनें।",
              "ਕਿੰਨੇ ਵੱਖ-ਵੱਖ ਜੋੜੇ ਬਣ ਸਕਦੇ ਹਨ? ਕ੍ਰਮ ਬਦਲਣ ’ਤੇ ਉਸੇ ਜੋੜੇ ਨੂੰ ਦੁਬਾਰਾ ਨਾ ਗਿਣੋ।",
            ))
    );
  }
  if ([82, 83, 87, 88, 89, 90].includes(n)) {
    const by = list(s.divisors),
      lo = s.lowerBound ?? s.lower,
      hi = s.upperBound ?? s.upper;
    const val = s.number;
    if (n === 82 || n === 83) {
      const above = n === 82,
        limit = above ? lo : hi;
      if (first)
        return above
          ? t(
              `Starting at ${lo} and counting upwards, what is the first common multiple of ${by}?`,
              `${lo} से आगे गिनने पर ${by} का पहला साझा गुणज कौन-सा है? गिनती में ${lo} को भी शामिल करें।`,
              `${lo} ਤੋਂ ਗਿਣਤੀ ਸ਼ੁਰੂ ਕਰਨ ’ਤੇ ${by} ਦਾ ਪਹਿਲਾ ਸਾਂਝਾ ਗੁਣਜ ਕਿਹੜਾ ਹੈ? ${lo} ਨੂੰ ਵੀ ਗਿਣੋ।`,
            )
          : t(
              `Starting at ${hi} and counting backwards, what is the first common multiple of ${by}?`,
              `${hi} से उलटी गिनती शुरू करने पर ${by} का पहला साझा गुणज कौन-सा है? ${hi} को भी गिनें।`,
              `${hi} ਤੋਂ ਪੁੱਠੀ ਗਿਣਤੀ ਸ਼ੁਰੂ ਕਰਨ ’ਤੇ ${by} ਦਾ ਪਹਿਲਾ ਸਾਂਝਾ ਗੁਣਜ ਕਿਹੜਾ ਹੈ? ${hi} ਨੂੰ ਵੀ ਗਿਣੋ।`,
            );
      const range = math(above ? `N \\ge ${limit}` : `N \\le ${limit}`);
      return t(
        `N is divisible by each of ${by} and ${range}. Find the ${above ? "smallest" : "largest"} possible integer N.`,
        `N को ${by} में से हर संख्या पूरा विभाजित करती है और ${range} है। N का ${above ? "सबसे छोटा" : "सबसे बड़ा"} पूर्णांक मान ज्ञात कीजिए।`,
        `N ਨੂੰ ${by} ਵਿੱਚੋਂ ਹਰ ਸੰਖਿਆ ਪੂਰਾ ਵੰਡਦੀ ਹੈ ਅਤੇ ${range} ਹੈ। N ਦਾ ${above ? "ਸਭ ਤੋਂ ਛੋਟਾ" : "ਸਭ ਤੋਂ ਵੱਡਾ"} ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
      );
    }
    if (n === 87 || n === 88) {
      const add = n === 87,
        expr = math(`${val} ${add ? "+" : "-"} x`);
      if (first)
        return t(
          `Find the least positive integer x for which ${expr} is a common multiple of ${by}.`,
          `वह सबसे छोटा धनात्मक पूर्णांक x ज्ञात कीजिए जिससे ${expr}, ${by} का साझा गुणज हो।`,
          `ਉਹ ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ x ਪਤਾ ਕਰੋ ਜਿਸ ਲਈ ${expr}, ${by} ਦਾ ਸਾਂਝਾ ਗੁਣਜ ਹੋਵੇ।`,
        );
      return add
        ? t(
            `How far is ${val} from the next higher common multiple of ${by}?`,
            `${val} से ठीक अगला बड़ा गुणज जो ${by} में से हर संख्या से विभाजित हो, ${val} से कितना अधिक है?`,
            `${by} ਦਾ ${val} ਤੋਂ ਅਗਲਾ ਵੱਡਾ ਸਾਂਝਾ ਗੁਣਜ ${val} ਤੋਂ ਕਿੰਨਾ ਵੱਧ ਹੈ?`,
          )
        : t(
            `How much greater is ${val} than the nearest common multiple of ${by} strictly below it?`,
            `${by} का ${val} से ठीक पहले वाला साझा गुणज ${val} से कितना कम है?`,
            `${by} ਦਾ ${val} ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਵਾਲਾ ਸਾਂਝਾ ਗੁਣਜ ${val} ਤੋਂ ਕਿੰਨਾ ਘੱਟ ਹੈ?`,
          );
    }
    if (n === 89) {
      const k = s.deficiency;
      return first
        ? t(
            `What is the smallest integer N greater than ${lo} for which N + ${k} is divisible by each of ${by}?`,
            `${lo} से बड़ा सबसे छोटा पूर्णांक N कौन-सा है जिसके लिए N + ${k} को ${by} में से हर संख्या पूरा विभाजित करती है?`,
            `${lo} ਤੋਂ ਵੱਡਾ ਸਭ ਤੋਂ ਛੋਟਾ ਪੂਰਨ ਅੰਕ N ਕਿਹੜਾ ਹੈ ਜਿਸ ਲਈ N + ${k} ਨੂੰ ${by} ਵਿੱਚੋਂ ਹਰ ਸੰਖਿਆ ਪੂਰਾ ਵੰਡਦੀ ਹੈ?`,
          )
        : t(
            `Adding ${k} to a number gives a common multiple of ${by}. If the original number exceeds ${lo}, what is its least possible integer value?`,
            `किसी संख्या में ${k} जोड़ने पर ${by} का साझा गुणज मिलता है। मूल संख्या ${lo} से बड़ी है। इसका सबसे छोटा पूर्णांक मान क्या है?`,
            `ਕਿਸੇ ਸੰਖਿਆ ਵਿੱਚ ${k} ਜੋੜਨ ’ਤੇ ${by} ਦਾ ਸਾਂਝਾ ਗੁਣਜ ਮਿਲਦਾ ਹੈ। ਮੂਲ ਸੰਖਿਆ ${lo} ਤੋਂ ਵੱਡੀ ਹੈ। ਇਸ ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਕੀ ਹੈ?`,
          );
    }
    const range = math(`${lo}\\le n\\le ${hi}`);
    return first
      ? t(
          `How many common multiples of ${by} lie in the interval [${lo}, ${hi}]?`,
          `अंतराल [${lo}, ${hi}] में ${by} के कितने साझा गुणज हैं?`,
          `ਅੰਤਰਾਲ [${lo}, ${hi}] ਵਿੱਚ ${by} ਦੇ ਕਿੰਨੇ ਸਾਂਝੇ ਗੁਣਜ ਹਨ?`,
        )
      : t(
          `For how many integers n with ${range} is n divisible by each of ${by}?`,
          `${range} में कितने पूर्णांक n ऐसे हैं जिन्हें ${by} में से हर संख्या पूरा विभाजित करती है?`,
          `${range} ਵਿੱਚ ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ n ਅਜਿਹੇ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ${by} ਵਿੱਚੋਂ ਹਰ ਸੰਖਿਆ ਪੂਰਾ ਵੰਡਦੀ ਹੈ?`,
        );
  }
  if (n === 84 || n === 85) {
    const values = list(s.numbers);
    if (n === 84)
      return first
        ? t(
            `On dividing each of ${values} by d, the remainders are equal. Find the largest possible positive integer d.`,
            `${values} को d से अलग-अलग भाग देने पर एक ही शेषफल मिलता है। धनात्मक पूर्णांक d का सबसे बड़ा मान ज्ञात कीजिए।`,
            `${values} ਨੂੰ ਵੱਖ-ਵੱਖ d ਨਾਲ ਵੰਡਣ ’ਤੇ ਇੱਕੋ ਬਾਕੀ ਬਚਦਾ ਹੈ। ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ d ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
          )
        : t(
            `Three boxes contain ${values} beads, respectively. The beads in each box are packed separately in bags of the same size. If each box has the same number of beads left over, what is the largest possible number of beads per bag?`,
            `तीन डिब्बों में क्रमशः ${values} मोती हैं। हर डिब्बे के मोतियों की अलग-अलग थैलियाँ बनती हैं। सभी थैलियों में बराबर मोती हैं और हर डिब्बे में बराबर मोती बचते हैं। एक थैली में अधिक से अधिक कितने मोती हैं?`,
            `ਤਿੰਨ ਡੱਬਿਆਂ ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${values} ਮੋਤੀ ਹਨ। ਹਰ ਡੱਬੇ ਦੇ ਮੋਤੀਆਂ ਦੀਆਂ ਵੱਖਰੀਆਂ ਥੈਲੀਆਂ ਬਣਦੀਆਂ ਹਨ। ਸਾਰੀਆਂ ਥੈਲੀਆਂ ਵਿੱਚ ਬਰਾਬਰ ਮੋਤੀ ਹਨ ਤੇ ਹਰ ਡੱਬੇ ਵਿੱਚ ਬਰਾਬਰ ਮੋਤੀ ਬਚਦੇ ਹਨ। ਇੱਕ ਥੈਲੀ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨੇ ਮੋਤੀ ਹਨ?`,
          );
    const rows = s.numbers
      .map((x: string, i: number) => `${x} → ${s.remainders[i]}`)
      .join(", ");
    return first
      ? t(
          `Each arrow shows a dividend and its remainder for the same divisor. ${rows}. Find the greatest possible divisor.`,
          `हर तीर के बाईं ओर भाज्य और दाईं ओर शेषफल है। ${rows}। सभी का भाजक एक ही है। इसका सबसे बड़ा मान क्या है?`,
          `ਹਰ ਤੀਰ ਦੇ ਖੱਬੇ ਪਾਸੇ ਭਾਜ ਅਤੇ ਸੱਜੇ ਪਾਸੇ ਬਾਕੀ ਹੈ। ${rows}। ਸਾਰਿਆਂ ਦਾ ਭਾਜਕ ਇੱਕੋ ਹੈ। ਇਸ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਮੁੱਲ ਕੀ ਹੈ?`,
        )
      : t(
          `The remainders are ${list(s.remainders)}, respectively, when ${values} are divided by d. How large can the positive integer d be?`,
          `${values} को d से भाग देने पर क्रम से ${list(s.remainders)} बचते हैं। धनात्मक पूर्णांक d का अधिकतम मान क्या है?`,
          `${values} ਨੂੰ d ਨਾਲ ਵੰਡਣ ’ਤੇ ਕ੍ਰਮਵਾਰ ${list(s.remainders)} ਬਚਦੇ ਹਨ। ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ d ਦਾ ਵੱਧ ਤੋਂ ਵੱਧ ਮੁੱਲ ਕੀ ਹੈ?`,
        );
  }
  if (n === 86) {
    const by = list(s.divisors),
      k = s.commonRemainder,
      max = Math.max(...s.divisors.map(Number));
    return first
      ? t(
          `N exceeds ${max}. On division by each of ${by}, N leaves remainder ${k}. Find the least possible N.`,
          `N का मान ${max} से अधिक है। N को ${by} में से हर संख्या से भाग देने पर ${k} बचते हैं। N का सबसे छोटा मान क्या है?`,
          `N ਦਾ ਮੁੱਲ ${max} ਤੋਂ ਵੱਧ ਹੈ। N ਨੂੰ ${by} ਵਿੱਚੋਂ ਹਰ ਸੰਖਿਆ ਨਾਲ ਵੰਡਣ ’ਤੇ ${k} ਬਚਦੇ ਹਨ। N ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਮੁੱਲ ਕੀ ਹੈ?`,
        )
      : t(
          `More than ${max} students stand in rows. With ${by} students per row in turn, ${k} students are left over each time. What is the minimum number of students?`,
          `${max} से अधिक विद्यार्थियों की कतारें बनाई गईं। एक कतार में बारी-बारी से ${by} विद्यार्थी रखने पर हर बार ${k} विद्यार्थी बचते हैं। कम से कम कितने विद्यार्थी हैं?`,
          `${max} ਤੋਂ ਵੱਧ ਵਿਦਿਆਰਥੀਆਂ ਦੀਆਂ ਕਤਾਰਾਂ ਬਣਾਈਆਂ ਗਈਆਂ। ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਵਾਰੀ-ਵਾਰੀ ${by} ਵਿਦਿਆਰਥੀ ਖੜ੍ਹੇ ਕਰਨ ’ਤੇ ਹਰ ਵਾਰ ${k} ਵਿਦਿਆਰਥੀ ਬਚਦੇ ਹਨ। ਘੱਟੋ-ਘੱਟ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਹਨ?`,
        );
  }
  if (n === 91 || n === 92) {
    const values = list(
      s.displayValues.map((x: string) =>
        math(x.replace(/^(\d+)\/(\d+)$/, "\\frac{$1}{$2}")),
      ),
    );
    if (first)
      return t(
        `For the numbers ${values}, which option gives the ${n === 91 ? gcd : lcm} in lowest terms?`,
        `${values} का ${n === 91 ? gcd : lcm} सरलतम रूप में किस विकल्प में है?`,
        `${values} ਦਾ ${n === 91 ? gcd : lcm} ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਹੈ?`,
      );
    return n === 91
      ? t(
          `What is the greatest positive number by which each of ${values} can be divided to give an integer?`,
          `सबसे बड़ी धनात्मक संख्या कौन-सी है जिससे ${values} में से हर संख्या को भाग देने पर पूर्णांक मिलता है?`,
          `ਸਭ ਤੋਂ ਵੱਡੀ ਧਨਾਤਮਕ ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ ਜਿਸ ਨਾਲ ${values} ਵਿੱਚੋਂ ਹਰ ਸੰਖਿਆ ਨੂੰ ਵੰਡਣ ’ਤੇ ਪੂਰਨ ਅੰਕ ਮਿਲਦਾ ਹੈ?`,
        )
      : t(
          `Which is the smallest positive number that gives an integer when divided separately by each of ${values}?`,
          `सबसे छोटी धनात्मक संख्या कौन-सी है जिसे ${values} में से हर संख्या से भाग देने पर पूर्णांक मिलता है?`,
          `ਸਭ ਤੋਂ ਛੋਟੀ ਧਨਾਤਮਕ ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ ਜਿਸ ਨੂੰ ${values} ਵਿੱਚੋਂ ਹਰ ਸੰਖਿਆ ਨਾਲ ਵੰਡਣ ’ਤੇ ਪੂਰਨ ਅੰਕ ਮਿਲਦਾ ਹੈ?`,
        );
  }
  if (n === 95) {
    const [a, b, c] = s.statementValues;
    const intro = first
      ? t(
          `Let H and L be the HCF and LCM of ${s.a} and ${s.b}, respectively.`,
          `${s.a} और ${s.b} का ${gcd} H और ${lcm} L है।`,
          `${s.a} ਅਤੇ ${s.b} ਦਾ ${gcd} H ਅਤੇ ${lcm} L ਹੈ।`,
        )
      : t(
          `A student calculated the following results for ${s.a} and ${s.b}.`,
          `एक विद्यार्थी ने ${s.a} और ${s.b} के लिए ये परिणाम निकाले।`,
          `ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ${s.a} ਅਤੇ ${s.b} ਲਈ ਇਹ ਨਤੀਜੇ ਕੱਢੇ।`,
        );
    const x = first ? "H" : gcd,
      y = first ? "L" : lcm;
    return `${intro}\nI. ${x} = ${a}\nII. ${y} = ${b}\nIII. ${x} × ${y} = ${c}\n${t("Which statements are correct?", "कौन-से कथन सही हैं?", "ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?")}`;
  }
  if (n === 97 && s.caseletMode === "EVENT") {
    const [a, b, c] = s.intervals,
      end = s.duration;
    return first
      ? t(
          `At time 0, three lights flash together. Light A flashes every ${a} seconds, B every ${b} seconds and C every ${c} seconds. How many simultaneous flashes occur for 0 < t ≤ ${end} seconds?`,
          `समय 0 पर तीन बत्तियाँ एक साथ चमकती हैं। A हर ${a} सेकंड, B हर ${b} सेकंड और C हर ${c} सेकंड में चमकती है। 0 < t ≤ ${end} सेकंड में तीनों कितनी बार एक साथ चमकेंगी?`,
          `ਸਮਾਂ 0 ਹੋਣ ’ਤੇ ਤਿੰਨ ਬੱਤੀਆਂ ਇਕੱਠੀਆਂ ਜਗਦੀਆਂ ਹਨ। A ਹਰ ${a} ਸਕਿੰਟ, B ਹਰ ${b} ਸਕਿੰਟ ਤੇ C ਹਰ ${c} ਸਕਿੰਟ ਬਾਅਦ ਜਗਦੀ ਹੈ। 0 < t ≤ ${end} ਸਕਿੰਟ ਵਿੱਚ ਤਿੰਨੋਂ ਕਿੰਨੀ ਵਾਰ ਇਕੱਠੀਆਂ ਜਗਣਗੀਆਂ?`,
        )
      : t(
          `A stopwatch starts as three lights flash together. They flash at intervals of ${list(s.intervals)} seconds, respectively. By the time the watch shows ${end} seconds, how many times will all three have flashed together again?`,
          `तीन बत्तियों के एक साथ चमकते ही स्टॉपवॉच चालू की गई। वे क्रमशः ${list(s.intervals)} सेकंड के अंतराल पर चमकती हैं। घड़ी में ${end} सेकंड पूरे होने तक तीनों और कितनी बार एक साथ चमकेंगी?`,
          `ਤਿੰਨ ਬੱਤੀਆਂ ਦੇ ਇਕੱਠੇ ਜਗਦਿਆਂ ਹੀ ਸਟਾਪਵਾਚ ਚਾਲੂ ਕੀਤੀ ਗਈ। ਇਹ ਕ੍ਰਮਵਾਰ ${list(s.intervals)} ਸਕਿੰਟ ਦੇ ਵਕਫ਼ੇ ਨਾਲ ਜਗਦੀਆਂ ਹਨ। ਘੜੀ ਉੱਤੇ ${end} ਸਕਿੰਟ ਪੂਰੇ ਹੋਣ ਤੱਕ ਤਿੰਨੋਂ ਹੋਰ ਕਿੰਨੀ ਵਾਰ ਇਕੱਠੀਆਂ ਜਗਣਗੀਆਂ?`,
        );
  }
  if (n === 97 && s.caseletMode === "GROUPING") {
    const values = list(s.lengths);
    return first
      ? t(
          `Three metal rods are ${values} cm long. They are cut into the longest equal pieces possible without waste. How many pieces are there altogether?`,
          `${values} सेमी लंबी तीन छड़ों को बिना कुछ बचाए बराबर और सबसे लंबे टुकड़ों में काटा गया। कुल कितने टुकड़े बने?`,
          `${values} ਸੈਮੀ ਲੰਮੀਆਂ ਤਿੰਨ ਛੜਾਂ ਨੂੰ ਬਿਨਾਂ ਕੁਝ ਬਚਾਏ ਬਰਾਬਰ ਤੇ ਸਭ ਤੋਂ ਲੰਮੇ ਟੁਕੜਿਆਂ ਵਿੱਚ ਕੱਟਿਆ ਗਿਆ। ਕੁੱਲ ਕਿੰਨੇ ਟੁਕੜੇ ਬਣੇ?`,
        )
      : t(
          `A worker has steel rods of lengths ${values} cm. He cuts them into equal pieces without waste. What is the fewest pieces he can obtain in total?`,
          `एक कारीगर के पास ${values} सेमी लंबी स्टील की छड़ें हैं। वह सभी छड़ों को बराबर लंबाई के टुकड़ों में काटता है। बिना कुछ बचाए कम से कम कितने टुकड़े बनेंगे?`,
          `ਇੱਕ ਕਾਰੀਗਰ ਕੋਲ ${values} ਸੈਮੀ ਲੰਮੀਆਂ ਸਟੀਲ ਦੀਆਂ ਛੜਾਂ ਹਨ। ਉਹ ਸਾਰੀਆਂ ਛੜਾਂ ਨੂੰ ਬਰਾਬਰ ਲੰਬਾਈ ਦੇ ਟੁਕੜਿਆਂ ਵਿੱਚ ਕੱਟਦਾ ਹੈ। ਬਿਨਾਂ ਕੁਝ ਬਚਾਏ ਘੱਟੋ-ਘੱਟ ਕਿੰਨੇ ਟੁਕੜੇ ਬਣਨਗੇ?`,
        );
  }
  const d = s.divisor,
    a = s.dividend,
    r = s.remainder,
    q = s.quotient;
  if (n === 103 || n === 104) {
    const x = s.remainderA,
      y = s.remainderB,
      op = n === 104 ? "×" : s.task === "SUM_REMAINDER" ? "+" : "−";
    const expr = `A ${op} B`;
    if (first) {
      const data = math(`A = ${d}p + ${x},\\quad B = ${d}q + ${y}`);
      return t(
        `For integers p and q, ${data}. What is the remainder when ${expr} is divided by ${d}?`,
        `पूर्णांक p और q के लिए ${data} है। ${expr} को ${d} से भाग देने पर क्या शेष बचेगा?`,
        `ਪੂਰਨ ਅੰਕਾਂ p ਅਤੇ q ਲਈ ${data} ਹੈ। ${expr} ਨੂੰ ${d} ਨਾਲ ਵੰਡਣ ’ਤੇ ਕਿੰਨਾ ਬਾਕੀ ਬਚੇਗਾ?`,
      );
    }
    return t(
      `A and B are divided by ${d}. The remainders are ${x} and ${y}, respectively. Find the least non-negative remainder for (${expr}) ÷ ${d}.`,
      `A और B को ${d} से भाग देने पर क्रमशः ${x} और ${y} बचते हैं। (${expr}) ÷ ${d} का सबसे छोटा गैर-ऋणात्मक शेषफल क्या है?`,
      `A ਅਤੇ B ਨੂੰ ${d} ਨਾਲ ਵੰਡਣ ’ਤੇ ਕ੍ਰਮਵਾਰ ${x} ਅਤੇ ${y} ਬਚਦੇ ਹਨ। (${expr}) ÷ ${d} ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਗੈਰ-ਰਿਣਾਤਮਕ ਬਾਕੀ ਕੀ ਹੈ?`,
    );
  }
  if (n === 105) {
    const add = s.operation === "ADD";
    const expr = `${a} ${add ? "+" : "−"} x`;
    if (first || Number(a) > 10000)
      return t(
        `For what least integer x ≥ 0 is ${expr} a multiple of ${d}?`,
        `x ≥ 0 के लिए x का सबसे छोटा पूर्णांक मान क्या है जिससे ${expr}, ${d} का गुणज हो?`,
        `x ≥ 0 ਲਈ x ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਕੀ ਹੈ ਜਿਸ ਲਈ ${expr}, ${d} ਦਾ ਗੁਣਜ ਹੋਵੇ?`,
      );
    return add
      ? t(
          `A store has ${a} notebooks and sells them in packs of ${d}. How many more notebooks, if any, are needed to make all packs complete?`,
          `दुकान में ${a} कॉपियाँ हैं। ${d}-${d} कॉपियों के पूरे पैकेट बनाने के लिए कम से कम कितनी और कॉपियाँ चाहिए?`,
          `ਦੁਕਾਨ ਵਿੱਚ ${a} ਕਾਪੀਆਂ ਹਨ। ${d}-${d} ਕਾਪੀਆਂ ਦੇ ਪੂਰੇ ਪੈਕਟ ਬਣਾਉਣ ਲਈ ਘੱਟੋ-ਘੱਟ ਕਿੰਨੀਆਂ ਹੋਰ ਕਾਪੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ?`,
        )
      : t(
          `A store packs ${a} notebooks in packs of ${d}. After making as many full packs as possible, how many notebooks are left?`,
          `${a} कॉपियों के ${d}-${d} के जितने पूरे पैकेट बन सकते हैं, बना लिए गए। कितनी कॉपियाँ बचीं?`,
          `${a} ਕਾਪੀਆਂ ਦੇ ${d}-${d} ਦੇ ਜਿੰਨੇ ਪੂਰੇ ਪੈਕਟ ਬਣ ਸਕਦੇ ਸਨ, ਬਣਾ ਲਏ ਗਏ। ਕਿੰਨੀਆਂ ਕਾਪੀਆਂ ਬਚੀਆਂ?`,
        );
  }
  if (n === 107) {
    const b = s.largeDivisor,
      c = s.smallDivisor,
      k = s.knownRemainder;
    return first
      ? t(
          `If N = ${b}q + ${k} for an integer q, find the remainder when N is divided by ${c}.`,
          `यदि N = ${b}q + ${k} है और q पूर्णांक है, तो N को ${c} से भाग देने पर कितना शेष बचेगा?`,
          `ਜੇ N = ${b}q + ${k} ਹੈ ਅਤੇ q ਪੂਰਨ ਅੰਕ ਹੈ, ਤਾਂ N ਨੂੰ ${c} ਨਾਲ ਵੰਡਣ ’ਤੇ ਕਿੰਨਾ ਬਾਕੀ ਬਚੇਗਾ?`,
        )
      : t(
          `When beads are grouped in sets of ${b}, ${k} are left over. How many will be left if the same beads are grouped in sets of ${c}?`,
          `मोतियों को ${b}-${b} के समूहों में रखने पर ${k} बचते हैं। उन्हीं मोतियों के ${c}-${c} के समूह बनाने पर कितने बचेंगे?`,
          `ਮੋਤੀਆਂ ਦੇ ${b}-${b} ਦੇ ਸਮੂਹ ਬਣਾਉਣ ’ਤੇ ${k} ਬਚਦੇ ਹਨ। ਉਨ੍ਹਾਂ ਹੀ ਮੋਤੀਆਂ ਦੇ ${c}-${c} ਦੇ ਸਮੂਹ ਬਣਾਉਣ ’ਤੇ ਕਿੰਨੇ ਬਚਣਗੇ?`,
        );
  }
  if ([109, 110, 112, 113, 118].includes(n)) {
    const range = math(`${s.lower} \\le N \\le ${s.upper}`);
    const given = first
      ? t(
          `An integer N satisfies ${range}. Dividing N by ${d} must leave remainder ${r}.`,
          `पूर्णांक N के लिए ${range} है। N को ${d} से भाग देने पर शेषफल ${r} होना चाहिए।`,
          `ਪੂਰਨ ਅੰਕ N ਲਈ ${range} ਹੈ। N ਨੂੰ ${d} ਨਾਲ ਵੰਡਣ ’ਤੇ ਬਾਕੀ ${r} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`,
        )
      : t(
          `Consider the integers from ${s.lower} through ${s.upper}, including both endpoints. Keep only those that leave remainder ${r} on division by ${d}.`,
          `${s.lower} से ${s.upper} तक के सभी पूर्णांकों में से केवल वे चुनें जिन्हें ${d} से भाग देने पर ${r} बचते हैं। दोनों सिरे शामिल हैं।`,
          `${s.lower} ਤੋਂ ${s.upper} ਤੱਕ ਦੇ ਸਾਰੇ ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਉਹ ਚੁਣੋ ਜਿਨ੍ਹਾਂ ਨੂੰ ${d} ਨਾਲ ਵੰਡਣ ’ਤੇ ${r} ਬਚਦੇ ਹਨ। ਦੋਵੇਂ ਸਿਰੇ ਸ਼ਾਮਲ ਹਨ।`,
        );
    if (n === 109)
      return (
        given +
        " " +
        t(
          "How many integers qualify?",
          "ऐसे कितने पूर्णांक हैं?",
          "ਅਜਿਹੇ ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ ਹਨ?",
        )
      );
    if (n === 110)
      return (
        given +
        " " +
        t(
          "Which statement about this condition is correct?",
          "इस शर्त के बारे में कौन-सा कथन सही है?",
          "ਇਸ ਸ਼ਰਤ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?",
        )
      );
    if (n === 112)
      return (
        given +
        " " +
        t(
          "Which integer satisfies the condition?",
          "कौन-सा पूर्णांक यह शर्त पूरी करता है?",
          "ਕਿਹੜਾ ਪੂਰਨ ਅੰਕ ਇਹ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦਾ ਹੈ?",
        )
      );
    if (n === 113)
      return (
        given +
        " " +
        t(
          "Which option lists all such integers?",
          "किस विकल्प में ऐसे सभी पूर्णांक हैं?",
          "ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਅਜਿਹੇ ਸਾਰੇ ਪੂਰਨ ਅੰਕ ਹਨ?",
        )
      );
    if (s.statementIOperator !== "GT" || s.statementIIOperator !== "LT") return;
    return (
      given +
      " " +
      t(
        "Which statements are sufficient to identify a unique such integer N?",
        "ऐसे एकमात्र पूर्णांक N को पहचानने के लिए कौन-से कथन पर्याप्त हैं?",
        "ਅਜਿਹਾ ਇੱਕੋ ਪੂਰਨ ਅੰਕ N ਪਤਾ ਕਰਨ ਲਈ ਕਿਹੜੇ ਕਥਨ ਕਾਫ਼ੀ ਹਨ?",
      ) +
      `\nI. N > ${s.statementIValue}\nII. N < ${s.statementIIValue}`
    );
  }
  if (n === 111)
    return first
      ? t(
          `On a number line, mark ${s.number} and all multiples of ${d}. Which statement describes the closest multiple or multiples?`,
          `संख्या रेखा पर ${s.number} और ${d} के सभी गुणज अंकित हैं। सबसे पास के गुणज के बारे में कौन-सा कथन सही है?`,
          `ਸੰਖਿਆ ਰੇਖਾ ਉੱਤੇ ${s.number} ਅਤੇ ${d} ਦੇ ਸਾਰੇ ਗੁਣਜ ਦਰਸਾਏ ਹਨ। ਸਭ ਤੋਂ ਨੇੜਲੇ ਗੁਣਜ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
        )
      : t(
          `Round ${s.number} to the nearest multiple of ${d}. Which of the following statements is correct?`,
          `${s.number} को ${d} के निकटतम गुणज तक पूर्णांकित करना है। कौन-सा कथन सही है?`,
          `${s.number} ਨੂੰ ${d} ਦੇ ਸਭ ਤੋਂ ਨੇੜਲੇ ਗੁਣਜ ਤੱਕ ਗੋਲ ਕਰਨਾ ਹੈ। ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
        );
  if (n === 114) {
    const row = `${t("Dividend", "भाज्य", "ਭਾਜ")} = ${a}, ${t("divisor", "भाजक", "ਭਾਜਕ")} = ${d}, ${t("quotient", "भागफल", "ਭਾਗਫਲ")} = ${q}, ${t("remainder", "शेषफल", "ਬਾਕੀ")} = ${r}`;
    return first
      ? t(
          `Check this division record. ${row}. Which conclusion is correct?`,
          `भाग का यह विवरण जाँचिए। ${row}। कौन-सा निष्कर्ष सही है?`,
          `ਭਾਗ ਦਾ ਇਹ ਵੇਰਵਾ ਜਾਂਚੋ। ${row}। ਕਿਹੜਾ ਸਿੱਟਾ ਸਹੀ ਹੈ?`,
        )
      : t(
          `For ${a} ÷ ${d}, a student writes ${a} = ${d} × ${q} + ${r}, taking ${r} as the remainder. Which option correctly assesses the work?`,
          `${a} ÷ ${d} के लिए एक विद्यार्थी ${a} = ${d} × ${q} + ${r} लिखता है और ${r} को शेषफल मानता है। उसके हल के बारे में कौन-सा विकल्प सही है?`,
          `${a} ÷ ${d} ਲਈ ਇੱਕ ਵਿਦਿਆਰਥੀ ${a} = ${d} × ${q} + ${r} ਲਿਖਦਾ ਹੈ ਤੇ ${r} ਨੂੰ ਬਾਕੀ ਮੰਨਦਾ ਹੈ। ਉਸ ਦੇ ਹੱਲ ਬਾਰੇ ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?`,
        );
  }
  if (n === 115) {
    const given = first
      ? t(
          `Dividing ${s.first} and ${s.second} separately by d leaves equal remainders.`,
          `${s.first} और ${s.second} को अलग-अलग d से भाग देने पर बराबर शेषफल मिलते हैं।`,
          `${s.first} ਅਤੇ ${s.second} ਨੂੰ ਵੱਖ-ਵੱਖ d ਨਾਲ ਵੰਡਣ ’ਤੇ ਬਰਾਬਰ ਬਾਕੀ ਬਚਦੇ ਹਨ।`,
        )
      : t(
          `A shop packs two lots of ${s.first} and ${s.second} buttons separately into packets of d buttons. Each lot has the same number of buttons left over.`,
          `एक दुकान में ${s.first} और ${s.second} बटनों की दो खेपों के अलग-अलग पैकेट बनाए जाते हैं। हर पैकेट में d बटन हैं और दोनों खेपों में बराबर बटन बचते हैं।`,
          `ਇੱਕ ਦੁਕਾਨ ਵਿੱਚ ${s.first} ਤੇ ${s.second} ਬਟਨਾਂ ਦੀਆਂ ਦੋ ਖੇਪਾਂ ਦੇ ਵੱਖਰੇ ਪੈਕਟ ਬਣਾਏ ਜਾਂਦੇ ਹਨ। ਹਰ ਪੈਕਟ ਵਿੱਚ d ਬਟਨ ਹਨ ਤੇ ਦੋਵੇਂ ਖੇਪਾਂ ਵਿੱਚ ਬਰਾਬਰ ਬਟਨ ਬਚਦੇ ਹਨ।`,
        );
    return (
      given +
      (s.lower === undefined
        ? " "
        : ` ${math(`${s.lower} \\le d \\le ${s.upper}`)}. `) +
      t(
        "Which value of d is possible?",
        "d का कौन-सा मान संभव है?",
        "d ਦਾ ਕਿਹੜਾ ਮੁੱਲ ਸੰਭਵ ਹੈ?",
      )
    );
  }
  if (n === 116)
    return first
      ? t(
          `A clerk packs ${a} forms into files of ${d} forms each. Which option gives the number of full files as the quotient and the remaining forms as the remainder?`,
          `${a} फॉर्मों की ${d}-${d} की फाइलें बनती हैं। पूरी फाइलों की संख्या भागफल और बचे फॉर्मों की संख्या शेषफल है। सही जोड़ा चुनिए।`,
          `${a} ਫਾਰਮਾਂ ਦੀਆਂ ${d}-${d} ਦੀਆਂ ਫਾਈਲਾਂ ਬਣਦੀਆਂ ਹਨ। ਪੂਰੀਆਂ ਫਾਈਲਾਂ ਦੀ ਗਿਣਤੀ ਭਾਗਫਲ ਅਤੇ ਬਚੇ ਫਾਰਮਾਂ ਦੀ ਗਿਣਤੀ ਬਾਕੀ ਹੈ। ਸਹੀ ਜੋੜਾ ਚੁਣੋ।`,
        )
      : t(
          `If ${a} = ${d}q + r, where q and r are integers and 0 ≤ r < ${d}, find (q, r).`,
          `यदि ${a} = ${d}q + r है, q और r पूर्णांक हैं और 0 ≤ r < ${d} है, तो (q, r) ज्ञात कीजिए।`,
          `ਜੇ ${a} = ${d}q + r ਹੈ, q ਤੇ r ਪੂਰਨ ਅੰਕ ਹਨ ਅਤੇ 0 ≤ r < ${d} ਹੈ, ਤਾਂ (q, r) ਪਤਾ ਕਰੋ।`,
        );
  if (n === 117) {
    const header = first
      ? t(
          `Check the following claims about ${a} ÷ ${d}.`,
          `${a} ÷ ${d} के बारे में इन कथनों की जाँच करें।`,
          `${a} ÷ ${d} ਬਾਰੇ ਇਨ੍ਹਾਂ ਕਥਨਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।`,
        )
      : t(
          `A student divides ${a} by ${d} and records the following observations.`,
          `एक विद्यार्थी ने ${a} को ${d} से भाग देकर ये बातें लिखीं।`,
          `ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ${a} ਨੂੰ ${d} ਨਾਲ ਵੰਡ ਕੇ ਇਹ ਗੱਲਾਂ ਲਿਖੀਆਂ।`,
        );
    const third = t(
      `${s.statementIIIValue} is a multiple of ${d}.`,
      `${s.statementIIIValue}, ${d} का गुणज है।`,
      `${s.statementIIIValue}, ${d} ਦਾ ਗੁਣਜ ਹੈ।`,
    );
    return `${header}\nI. ${a} = ${d} × ${q} + ${s.statementIAddedRemainder}\nII. ${math(`${r} ${s.statementIIClaim === "LT" ? "<" : "\\ge"} ${d}`)}\nIII. ${third}\n${t("Which statements are correct?", "कौन-से कथन सही हैं?", "ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?")}`;
  }
  if (n === 119) {
    const sum = s.mode === "SUM_ONE_WRAP";
    const given = sum
      ? t(
          `When A, B and A + B are divided by the same positive integer d, their remainders are ${s.r1}, ${s.r2} and ${s.r3}, respectively.`,
          `A, B और A + B को एक ही धनात्मक पूर्णांक d से भाग देने पर क्रमशः ${s.r1}, ${s.r2} और ${s.r3} बचते हैं।`,
          `A, B ਅਤੇ A + B ਨੂੰ ਇੱਕੋ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ d ਨਾਲ ਵੰਡਣ ’ਤੇ ਕ੍ਰਮਵਾਰ ${s.r1}, ${s.r2} ਤੇ ${s.r3} ਬਚਦੇ ਹਨ।`,
        )
      : t(
          `On division by a positive integer d, N leaves remainder ${r} and ${s.k}N leaves remainder ${s.scaledRemainder}.`,
          `धनात्मक पूर्णांक d से भाग देने पर N का शेषफल ${r} और ${s.k}N का शेषफल ${s.scaledRemainder} है।`,
          `ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ d ਨਾਲ ਵੰਡਣ ’ਤੇ N ਦਾ ਬਾਕੀ ${r} ਤੇ ${s.k}N ਦਾ ਬਾਕੀ ${s.scaledRemainder} ਹੈ।`,
        );
    const raw = sum ? `${s.r1} + ${s.r2}` : `${s.k} × ${r}`;
    const range = math(`d \\le ${raw.replace("×", "\\times")} < 2d`);
    return (
      given +
      " " +
      (first
        ? t(
            `If ${range}, find d.`,
            `यदि ${range} है, तो d ज्ञात कीजिए।`,
            `ਜੇ ${range} ਹੈ ਤਾਂ d ਪਤਾ ਕਰੋ।`,
          )
        : t(
            `Dividing ${raw} by d gives quotient 1. What is d?`,
            `${raw} को d से भाग देने पर भागफल 1 है। d कितना है?`,
            `${raw} ਨੂੰ d ਨਾਲ ਵੰਡਣ ’ਤੇ ਭਾਗਫਲ 1 ਹੈ। d ਕਿੰਨਾ ਹੈ?`,
          ))
    );
  }
  if (n === 121) {
    const {
      wrongDivisor: b,
      wrongQuotient: c,
      wrongRemainder: e,
      correctDivisor: f,
    } = s;
    return first
      ? t(
          `A number N satisfies N = ${b} × ${c} + ${e}. Find the quotient and remainder when N is divided by ${f}.`,
          `एक संख्या N = ${b} × ${c} + ${e} है। N को ${f} से भाग देने पर भागफल और शेषफल ज्ञात कीजिए।`,
          `ਇੱਕ ਸੰਖਿਆ N = ${b} × ${c} + ${e} ਹੈ। N ਨੂੰ ${f} ਨਾਲ ਵੰਡਣ ’ਤੇ ਭਾਗਫਲ ਤੇ ਬਾਕੀ ਪਤਾ ਕਰੋ।`,
        )
      : t(
          `A clerk made ${c} packets of ${b} sheets each${e ? " and had " + e + (e === 1 ? " sheet" : " sheets") + " left" : " with no sheets left over"}. If all the sheets are repacked in packets of ${f}, how many full packets and loose sheets will there be, respectively?`,
          `एक कर्मचारी ने ${b}-${b} कागज़ों के ${c} पैकेट बनाए। ${e ? e + (e === 1 ? " कागज़ बचा।" : " कागज़ बचे।") : "कोई कागज़ नहीं बचा।"} सभी कागज़ों के ${f}-${f} के पैकेट बनाने पर कितने पूरे पैकेट बनेंगे और कितने कागज़ बचेंगे?`,
          `ਇੱਕ ਕਰਮਚਾਰੀ ਨੇ ${b}-${b} ਕਾਗਜ਼ਾਂ ਦੇ ${c} ਪੈਕਟ ਬਣਾਏ। ${e ? e + (e === 1 ? " ਕਾਗਜ਼ ਬਚਿਆ।" : " ਕਾਗਜ਼ ਬਚੇ।") : "ਕੋਈ ਕਾਗਜ਼ ਨਹੀਂ ਬਚਿਆ।"} ਸਾਰੇ ਕਾਗਜ਼ਾਂ ਦੇ ${f}-${f} ਦੇ ਪੈਕਟ ਬਣਾਉਣ ’ਤੇ ਕਿੰਨੇ ਪੂਰੇ ਪੈਕਟ ਬਣਨਗੇ ਤੇ ਕਿੰਨੇ ਕਾਗਜ਼ ਬਚਣਗੇ?`,
        );
  }
  if (n === 123) {
    const higher = s.mode === "LEAST_ABOVE",
      b = s.bound;
    const range = math(`N ${higher ? ">" : "<"} ${b}`);
    if (first)
      return t(
        `N leaves remainder ${r} on division by ${d}. If ${range}, find the ${higher ? "least" : "greatest"} possible integer N.`,
        `N को ${d} से भाग देने पर ${r} बचते हैं। यदि ${range} है, तो N का ${higher ? "सबसे छोटा" : "सबसे बड़ा"} पूर्णांक मान क्या है?`,
        `N ਨੂੰ ${d} ਨਾਲ ਵੰਡਣ ’ਤੇ ${r} ਬਚਦੇ ਹਨ। ਜੇ ${range} ਹੈ ਤਾਂ N ਦਾ ${higher ? "ਸਭ ਤੋਂ ਛੋਟਾ" : "ਸਭ ਤੋਂ ਵੱਡਾ"} ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਕੀ ਹੈ?`,
      );
    return t(
      `Among integers of the form ${d}k + ${r}, where k is an integer, which comes immediately ${higher ? "after" : "before"} ${b}?`,
      `${d}k + ${r} के रूप की संख्याओं में ${b} के ठीक ${higher ? "बाद" : "पहले"} कौन-सी संख्या आती है? यहाँ k पूर्णांक है।`,
      `${d}k + ${r} ਦੇ ਰੂਪ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ${b} ਤੋਂ ਠੀਕ ${higher ? "ਬਾਅਦ" : "ਪਹਿਲਾਂ"} ਕਿਹੜੀ ਸੰਖਿਆ ਆਉਂਦੀ ਹੈ? ਇੱਥੇ k ਪੂਰਨ ਅੰਕ ਹੈ।`,
    );
  }
  return undefined;
}
