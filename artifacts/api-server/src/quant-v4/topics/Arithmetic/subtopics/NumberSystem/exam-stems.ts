import { variant } from "./more-stems";
import { divisionStem } from "./division-stems";

// A single choice of problem setting for English and both native renderings.
// Return undefined for the original direct question or an unrelated template.
export function examStem(
  ql: string,
  seed: number,
  state: unknown,
  locale = "en-IN",
): string | undefined {
  const s = state as Record<string, any>;
  const n = Number(ql.slice(-3));
  const alt = variant(n, state, locale === "hi-IN" ? "hi" : locale === "pa-IN" ? "pa" : "en", "");
  if (alt) return alt;
  const form = (Math.imul(seed ^ 0x61c88647, 0x9e3779b1) >>> 0) % 3;
  if ((n >= 75 && n <= 97) || (n >= 103 && n <= 123)) {
    return divisionStem(n, s, form, locale);
  }
  if (form === 0) return;
  const t = (en: string, hi: string, pa: string) =>
    locale === "hi-IN" ? hi : locale === "pa-IN" ? pa : en;
  const first = form === 1;
  if (n === 32)
    return first
      ? t(
          "Which pair of numbers has HCF 1?",
          "किस जोड़े की संख्याओं का महत्तम समापवर्तक 1 है?",
          "ਕਿਹੜੇ ਜੋੜੇ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਦਾ ਮਹੱਤਮ ਸਾਂਝਾ ਗੁਣਨਖੰਡ 1 ਹੈ?",
        )
      : t(
          "Which two numbers have no common factor other than 1?",
          "किन दो संख्याओं का 1 के अलावा कोई साझा गुणनखंड नहीं है?",
          "ਕਿਹੜੀਆਂ ਦੋ ਸੰਖਿਆਵਾਂ ਦਾ 1 ਤੋਂ ਇਲਾਵਾ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ?",
        );
  if (n === 24 || n === 26 || n === 27) {
    const v = Number(s.value).toLocaleString("en-IN");
    if (n === 24)
      return first
        ? t(
            `Express ${v} as a product of prime powers.`,
            `${v} को अभाज्य संख्याओं की घातों के गुणनफल के रूप में लिखिए।`,
            `${v} ਨੂੰ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਦੀਆਂ ਘਾਤਾਂ ਦੇ ਗੁਣਨਫਲ ਵਜੋਂ ਲਿਖੋ।`,
          )
        : t(
            `Which expression gives all the prime factors of ${v} with their correct exponents?`,
            `किस विकल्प में ${v} के सभी अभाज्य गुणनखंड उनकी सही घातों के साथ दिए गए हैं?`,
            `ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ${v} ਦੇ ਸਾਰੇ ਅਭਾਜ ਗੁਣਨਖੰਡ ਉਨ੍ਹਾਂ ਦੀਆਂ ਸਹੀ ਘਾਤਾਂ ਨਾਲ ਦਿੱਤੇ ਹਨ?`,
          );
    if (n === 26)
      return first
        ? t(
            `How many different primes divide ${v} exactly?`,
            `कितनी अलग-अलग अभाज्य संख्याएँ ${v} को पूरा विभाजित करती हैं?`,
            `ਕਿੰਨੀਆਂ ਵੱਖ-ਵੱਖ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਨਾਲ ${v} ਪੂਰਾ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ?`,
          )
        : t(
            `List the prime factors of ${v}, writing each prime only once. How many numbers are on the list?`,
            `${v} के अभाज्य गुणनखंडों में हर अभाज्य संख्या को एक ही बार लिखें। सूची में कितनी संख्याएँ होंगी?`,
            `${v} ਦੇ ਅਭਾਜ ਗੁਣਨਖੰਡਾਂ ਵਿੱਚ ਹਰ ਅਭਾਜ ਸੰਖਿਆ ਇੱਕੋ ਵਾਰ ਲਿਖੋ। ਸੂਚੀ ਵਿੱਚ ਕਿੰਨੀਆਂ ਸੰਖਿਆਵਾਂ ਹੋਣਗੀਆਂ?`,
          );
    return first
      ? t(
          `What is the sum of the exponents in the prime factorisation of ${v}?`,
          `${v} के अभाज्य गुणनखंडों की घातों का योग कितना है?`,
          `${v} ਦੇ ਅਭਾਜ ਗੁਣਨਖੰਡਾਂ ਦੀਆਂ ਘਾਤਾਂ ਦਾ ਜੋੜ ਕਿੰਨਾ ਹੈ?`,
        )
      : t(
          `A factor tree for ${v} ends when every branch reaches a prime. How many ends are there, counting repeats?`,
          `${v} का गुणनखंड वृक्ष बनाते समय हर शाखा को अभाज्य संख्या पर रोक दिया जाता है। दोहराई गई संख्याओं को भी गिनने पर कुल कितने सिरे होंगे?`,
          `${v} ਦਾ ਗੁਣਨਖੰਡ ਰੁੱਖ ਬਣਾਉਂਦੇ ਸਮੇਂ ਹਰ ਟਾਹਣੀ ਨੂੰ ਅਭਾਜ ਸੰਖਿਆ ਉੱਤੇ ਰੋਕ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਦੁਹਰਾਈਆਂ ਸੰਖਿਆਵਾਂ ਵੀ ਗਿਣ ਕੇ ਕੁੱਲ ਕਿੰਨੇ ਸਿਰੇ ਹੋਣਗੇ?`,
        );
  }
  if (n === 102) {
    const a = s.dividend;
    return first
      ? t(
          `Which equation correctly represents a division of ${a}?`,
          `कौन-सा समीकरण ${a} की भाग क्रिया को सही दिखाता है?`,
          `ਕਿਹੜਾ ਸਮੀਕਰਨ ${a} ਦੀ ਭਾਗ ਕਿਰਿਆ ਸਹੀ ਦਿਖਾਉਂਦਾ ਹੈ?`,
        )
      : t(
          `The dividend is ${a}. Which calculation correctly verifies the division?`,
          `भाज्य ${a} है। किस गणना से भाग की सही जाँच होती है?`,
          `ਭਾਜਯ ${a} ਹੈ। ਕਿਹੜੀ ਗਣਨਾ ਭਾਗ ਦੀ ਸਹੀ ਜਾਂਚ ਕਰਦੀ ਹੈ?`,
        );
  }
  if (n >= 70 && n <= 73) {
    const a = s.numbers as string[];
    const list =
      a.slice(0, -1).join(", ") + t(" and ", " और ", " ਅਤੇ ") + a.at(-1);
    if (s.target === "HCF") {
      return first
        ? t(
            `What is the greatest number that divides each of ${list} exactly?`,
            `वह सबसे बड़ी संख्या कौन-सी है जिससे ${list} में से हर संख्या पूरी तरह विभाजित हो जाती है?`,
            `ਉਹ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ ਜਿਸ ਨਾਲ ${list} ਵਿੱਚੋਂ ਹਰ ਸੰਖਿਆ ਪੂਰੀ ਵੰਡੀ ਜਾਂਦੀ ਹੈ?`,
          )
        : t(
            `Rolls of wire measure ${list} metres. They are cut into equal lengths without waste. What is the greatest possible length of each piece in metres?`,
            `तार के अलग-अलग रोलों में ${list} मीटर तार है। बिना तार बचाए सभी रोलों को बराबर लंबाई के टुकड़ों में काटना है। एक टुकड़ा अधिक से अधिक कितने मीटर लंबा हो सकता है?`,
            `ਤਾਰ ਦੇ ਵੱਖ-ਵੱਖ ਰੋਲਾਂ ਵਿੱਚ ${list} ਮੀਟਰ ਤਾਰ ਹੈ। ਸਾਰੀ ਤਾਰ ਇੱਕੋ ਲੰਬਾਈ ਦੇ ਟੁਕੜਿਆਂ ਵਿੱਚ ਕੱਟਣੀ ਹੈ। ਹਰ ਟੁਕੜਾ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨੇ ਮੀਟਰ ਲੰਮਾ ਹੋ ਸਕਦਾ ਹੈ?`,
          );
    }
    return first
      ? t(
          `What is the smallest positive integer divisible by each of ${list}?`,
          `सबसे छोटी धनात्मक पूर्ण संख्या कौन-सी है जो ${list} में से हर संख्या से पूरी तरह विभाजित होती है?`,
          `ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਕਿਹੜਾ ਹੈ ਜੋ ${list} ਵਿੱਚੋਂ ਹਰ ਸੰਖਿਆ ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ?`,
        )
      : t(
          `A printer can pack a batch of cards in bundles of ${list} cards, with none left over in each case. What is the smallest possible number of cards in the batch?`,
          `एक छापाखाने में कार्डों को ${list} कार्डों की गड्डियों में बाँधा जा सकता है। हर बार सभी गड्डियाँ पूरी बनती हैं। कम से कम कितने कार्ड हैं?`,
          `ਇੱਕ ਪ੍ਰੈੱਸ ਵਿੱਚ ਕਾਰਡਾਂ ਦੀਆਂ ${list} ਕਾਰਡਾਂ ਵਾਲੀਆਂ ਗੁੱਟੀਆਂ ਬਣਾਈਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ। ਹਰ ਵਾਰ ਸਾਰੀਆਂ ਗੁੱਟੀਆਂ ਪੂਰੀਆਂ ਬਣਦੀਆਂ ਹਨ। ਘੱਟੋ-ਘੱਟ ਕਿੰਨੇ ਕਾਰਡ ਹਨ?`,
        );
  }
  if (n >= 98 && n <= 101) {
    const { dividend: a, divisor: b, quotient: q, remainder: r } = s;
    if (first) {
      const equation = `\\(${n === 99 ? "x" : a} = ${n === 100 ? "x" : b} \\times ${n === 101 ? "x" : q} + ${n === 98 ? "x" : r}\\)`;
      return t(
        `Find the missing value in the division identity ${equation}.`,
        `भाग के इस समीकरण में x का मान ज्ञात कीजिए। ${equation}`,
        `ਭਾਗ ਦੇ ਇਸ ਸਮੀਕਰਨ ਵਿੱਚ x ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ। ${equation}`,
      );
    }
    if (n === 98)
      return t(
        `Of ${a} pencils, ${q} full boxes of ${b} pencils each are packed. How many pencils are left?`,
        `${a} पेंसिलों में से ${b}-${b} पेंसिलों के ${q} डिब्बे भरे गए। कितनी पेंसिलें बचीं?`,
        `${a} ਪੈਨਸਿਲਾਂ ਵਿੱਚੋਂ ${b}-${b} ਪੈਨਸਿਲਾਂ ਦੇ ${q} ਡੱਬੇ ਭਰੇ ਗਏ। ਕਿੰਨੀਆਂ ਪੈਨਸਿਲਾਂ ਬਚੀਆਂ?`,
      );
    if (n === 99)
      return t(
        `A shopkeeper fills ${q} boxes with ${b} pens each and has ${r} pens left. How many pens did he have at first?`,
        `एक दुकानदार ने ${q} डिब्बों में ${b}-${b} पेन रखे। उसके पास ${r} पेन बचे। शुरू में उसके पास कितने पेन थे?`,
        `ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੇ ${q} ਡੱਬਿਆਂ ਵਿੱਚ ${b}-${b} ਪੈੱਨ ਰੱਖੇ। ਉਸ ਕੋਲ ${r} ਪੈੱਨ ਬਚੇ। ਸ਼ੁਰੂ ਵਿੱਚ ਉਸ ਕੋਲ ਕਿੰਨੇ ਪੈੱਨ ਸਨ?`,
      );
    if (n === 100)
      return t(
        `A packer fills ${q} identical boxes with equal numbers of balls. Of the original ${a} balls, ${r} are left. How many balls are in each box?`,
        `${a} गेंदों में से ${q} डिब्बों में बराबर संख्या में गेंदें रखने पर ${r} गेंदें बचीं। हर डिब्बे में कितनी गेंदें रखी गईं?`,
        `${a} ਗੇਂਦਾਂ ਵਿੱਚੋਂ ${q} ਡੱਬਿਆਂ ਵਿੱਚ ਬਰਾਬਰ ਗੇਂਦਾਂ ਰੱਖਣ ਮਗਰੋਂ ${r} ਗੇਂਦਾਂ ਬਚੀਆਂ। ਹਰੇਕ ਡੱਬੇ ਵਿੱਚ ਕਿੰਨੀਆਂ ਗੇਂਦਾਂ ਰੱਖੀਆਂ ਗਈਆਂ?`,
      );
    return t(
      `A baker packs ${a} biscuits in boxes of ${b}. If ${r} biscuits are left over, how many full boxes are there?`,
      `${a} बिस्कुटों को ${b}-${b} के डिब्बों में भरने पर ${r} बिस्कुट बचते हैं। कितने डिब्बे पूरे भरे गए?`,
      `${a} ਬਿਸਕੁਟਾਂ ਨੂੰ ${b}-${b} ਦੇ ਡੱਬਿਆਂ ਵਿੱਚ ਪਾਉਣ ਮਗਰੋਂ ${r} ਬਿਸਕੁਟ ਬਚਦੇ ਹਨ। ਕਿੰਨੇ ਡੱਬੇ ਪੂਰੇ ਭਰੇ ਗਏ?`,
    );
  }
  const frac = (a: number, b: number) => `\\(\\frac{${a}}{${b}}\\)`;
  if (n === 151 || n === 153) {
    const a = frac(s.aN, s.aD),
      b = frac(s.bN, s.bD);
    if (n === 151)
      return first
        ? t(
            `Which sign should replace the question mark in ${a} ? ${b}?`,
            `${a} ? ${b} में प्रश्नचिह्न के स्थान पर कौन-सा चिह्न आएगा?`,
            `${a} ? ${b} ਵਿੱਚ ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ ਦੀ ਥਾਂ ਕਿਹੜਾ ਚਿੰਨ੍ਹ ਆਵੇਗਾ?`,
          )
        : t(
            `If A = ${a} and B = ${b}, which sign belongs between A and B, in that order?`,
            `यदि A = ${a} और B = ${b} हैं, तो A और B के बीच इसी क्रम में कौन-सा चिह्न आएगा?`,
            `ਜੇ A = ${a} ਅਤੇ B = ${b} ਹਨ, ਤਾਂ A ਅਤੇ B ਵਿਚਕਾਰ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਕਿਹੜਾ ਚਿੰਨ੍ਹ ਆਵੇਗਾ?`,
          );
    return first
      ? t(
          `Which value of x satisfies ${a} < x < ${b}?`,
          `x के किस मान के लिए ${a} < x < ${b} होगा?`,
          `x ਦੇ ਕਿਹੜੇ ਮੁੱਲ ਲਈ ${a} < x < ${b} ਹੋਵੇਗਾ?`,
        )
      : t(
          `On the number line, which fraction is to the right of ${a} and to the left of ${b}?`,
          `संख्या रेखा पर कौन-सी भिन्न ${a} के दाईं ओर और ${b} के बाईं ओर है?`,
          `ਸੰਖਿਆ ਰੇਖਾ ਉੱਤੇ ਕਿਹੜੀ ਭਿੰਨ ${a} ਦੇ ਸੱਜੇ ਅਤੇ ${b} ਦੇ ਖੱਬੇ ਪਾਸੇ ਹੈ?`,
        );
  }
  if (n === 147) {
    const d = s.whole + "." + String(s.digits).padStart(s.places, "0");
    return first
      ? t(
          `Which fraction in simplest form is equal to ${d}?`,
          `${d} के बराबर भिन्न का सरलतम रूप कौन-सा है?`,
          `${d} ਦੇ ਬਰਾਬਰ ਭਿੰਨ ਦਾ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
        )
      : t(
          `A ribbon measures ${d} m. Express its length in metres as a fraction in lowest terms.`,
          `एक फीते की लंबाई ${d} मीटर है। इसे मीटर में सरलतम भिन्न के रूप में लिखिए।`,
          `ਇੱਕ ਫੀਤੇ ਦੀ ਲੰਬਾਈ ${d} ਮੀਟਰ ਹੈ। ਇਸ ਨੂੰ ਮੀਟਰਾਂ ਵਿੱਚ ਭਿੰਨ ਦੇ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।`,
        );
  }
  if (!s.n || !s.d) return;
  const f = frac(s.n, s.d);
  if (n === 145)
    return first
      ? t(
          `Which fraction is equivalent to ${f} and has the smallest positive denominator?`,
          `${f} के बराबर किस भिन्न का धनात्मक हर सबसे छोटा है?`,
          `${f} ਦੇ ਬਰਾਬਰ ਕਿਹੜੀ ਭਿੰਨ ਦਾ ਧਨਾਤਮਕ ਹਰ ਸਭ ਤੋਂ ਛੋਟਾ ਹੈ?`,
        )
      : t(
          `A player scored in ${s.n} of ${s.d} matches. In what fraction of the matches did the player score? Give your answer in lowest terms.`,
          `एक खिलाड़ी ने ${s.d} में से ${s.n} मैचों में रन बनाए। उसने कुल मैचों के किस भाग में रन बनाए? उत्तर सरलतम भिन्न में दीजिए।`,
          `ਇੱਕ ਖਿਡਾਰੀ ਨੇ ${s.d} ਵਿੱਚੋਂ ${s.n} ਮੈਚਾਂ ਵਿੱਚ ਦੌੜਾਂ ਬਣਾਈਆਂ। ਉਸ ਨੇ ਕੁੱਲ ਮੈਚਾਂ ਦੇ ਕਿੰਨੇ ਹਿੱਸੇ ਵਿੱਚ ਦੌੜਾਂ ਬਣਾਈਆਂ? ਉੱਤਰ ਭਿੰਨ ਦੇ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਦਿਓ।`,
        );
  if (n === 149 || n === 150)
    return first
      ? t(
          `What is the exact decimal value of ${s.n} ÷ ${s.d}?`,
          `${s.n} ÷ ${s.d} का सटीक दशमलव मान क्या है?`,
          `${s.n} ÷ ${s.d} ਦਾ ਸਹੀ ਦਸ਼ਮਲਵ ਮੁੱਲ ਕੀ ਹੈ?`,
        )
      : t(
          `A wire ${s.n} m long is cut into ${s.d} equal pieces. Which decimal gives the exact length of one piece in metres?`,
          `${s.n} मीटर लंबे तार के ${s.d} बराबर टुकड़े किए गए। एक टुकड़े की लंबाई मीटर में किस दशमलव के बराबर है?`,
          `${s.n} ਮੀਟਰ ਲੰਮੀ ਤਾਰ ਦੇ ${s.d} ਬਰਾਬਰ ਟੁਕੜੇ ਕੀਤੇ ਗਏ। ਇੱਕ ਟੁਕੜੇ ਦੀ ਲੰਬਾਈ ਮੀਟਰਾਂ ਵਿੱਚ ਕਿਸ ਦਸ਼ਮਲਵ ਦੇ ਬਰਾਬਰ ਹੈ?`,
        );
  if (n === 154)
    return first
      ? t(
          `When ${s.n} is divided by ${s.d}, what type of decimal is obtained?`,
          `${s.n} को ${s.d} से भाग देने पर किस प्रकार का दशमलव मिलता है?`,
          `${s.n} ਨੂੰ ${s.d} ਨਾਲ ਵੰਡਣ ’ਤੇ ਕਿਸ ਕਿਸਮ ਦਾ ਦਸ਼ਮਲਵ ਮਿਲਦਾ ਹੈ?`,
        )
      : t(
          `A student reduces ${f} to lowest terms. How will its decimal expansion be classified?`,
          `एक विद्यार्थी ने ${f} को सरलतम रूप में लिखा। इसका दशमलव प्रसार किस प्रकार का होगा?`,
          `ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ${f} ਨੂੰ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖਿਆ। ਇਸ ਦਾ ਦਸ਼ਮਲਵ ਵਿਸਤਾਰ ਕਿਸ ਕਿਸਮ ਦਾ ਹੋਵੇਗਾ?`,
        );
  if (n === 162)
    return first
      ? t(
          `In the decimal for ${s.n} ÷ ${s.d}, how many digits form the shortest repeating block?`,
          `${s.n} ÷ ${s.d} के दशमलव में बार-बार आने वाले सबसे छोटे समूह में कितने अंक हैं?`,
          `${s.n} ÷ ${s.d} ਦੇ ਦਸ਼ਮਲਵ ਵਿੱਚ ਵਾਰ-ਵਾਰ ਆਉਣ ਵਾਲੇ ਸਭ ਤੋਂ ਛੋਟੇ ਸਮੂਹ ਵਿੱਚ ਕਿੰਨੇ ਅੰਕ ਹਨ?`,
        )
      : t(
          `When ${f} is written as a recurring decimal, what is its period?`,
          `${f} को आवर्ती दशमलव के रूप में लिखने पर उसके आवर्त की लंबाई कितनी होगी?`,
          `${f} ਨੂੰ ਆਵਰਤੀ ਦਸ਼ਮਲਵ ਵਜੋਂ ਲਿਖਣ ’ਤੇ ਇਸ ਦੇ ਆਵਰਤ ਦੀ ਲੰਬਾਈ ਕਿੰਨੀ ਹੋਵੇਗੀ?`,
        );
  return undefined;
}
