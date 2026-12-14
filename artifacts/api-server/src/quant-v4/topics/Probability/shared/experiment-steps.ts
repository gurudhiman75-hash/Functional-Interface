import { coinSequences, headCount, integerRangeMatches, singleDieFaces, dicePairsForSum, diceProductPairs } from "./explanation-renderer";
import { complementSteps } from "./complement-steps";
import { rational, rationalText } from "./rational";

export function experimentSteps(mode: string, p: Readonly<Record<string, unknown>>, language: "en" | "hi" | "pa"): string[] {
  const t = (en: string, hi: string, pa: string) => language === "hi" ? hi : language === "pa" ? pa : en;
  const end = language === "en" ? "." : "।";
  const finish = (lines: string[]) => lines.map(line => line + end);
  const count = t("total", "कुल", "ਕੁੱਲ");
  const probability = (hits: number, total: number) => {
    const raw = `${hits}/${total}`, reduced = rationalText(rational(hits, total));
    return t("Required probability", "अभीष्ट प्रायिकता", "ਲੋੜੀਂਦੀ ਸੰਭਾਵਨਾ") + " = " + raw + (raw === reduced ? "" : " = " + reduced);
  };

  if (mode === "findCoinPatternProbability" || mode === "findCoinHeadCountProbability") {
    const n = Number(p.tosses), total = 2 ** n;
    const local = (order: string) => language === "en" ? order : [...order].map(face =>
      face === "H" ? t("H", "चित", "ਚਿੱਤ") : t("T", "पट", "ਪੱਟ")).join("-");
    if (mode === "findCoinHeadCountProbability") {
      const k = Number(p.heads);
      const lines = complementSteps("findExactlyKSuccessSmallCase", { trials: n, k }, language);
      if (n <= 4) {
        const orders = coinSequences(n).filter(order => headCount(order) === k).map(local);
        lines.splice(-1, 0, t("Check by listing the matching orders", "इन क्रमों को गिनकर जाँचें", "ਇਹ ਕ੍ਰਮ ਗਿਣ ਕੇ ਜਾਂਚੋ") + " — " + orders.join(", ") + end);
      }
      return lines;
    }
    const lines = [
      t("Each toss gives heads or tails. Here the order must match exactly", "हर उछाल में चित या पट आ सकता है। यहाँ क्रम भी ठीक वही होना चाहिए", "ਹਰ ਉਛਾਲ ਵਿੱਚ ਚਿੱਤ ਜਾਂ ਪੱਟ ਆ ਸਕਦਾ ਹੈ। ਇੱਥੇ ਕ੍ਰਮ ਵੀ ਬਿਲਕੁਲ ਉਹੀ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ"),
      t("Each toss doubles the number of possible sequences", "हर उछाल से संभव क्रमों की संख्या दोगुनी होती है", "ਹਰ ਉਛਾਲ ਨਾਲ ਸੰਭਵ ਕ੍ਰਮਾਂ ਦੀ ਗਿਣਤੀ ਦੁੱਗਣੀ ਹੁੰਦੀ ਹੈ") + ` — 2^${n} = ${total}`,
    ];
    if (n <= 3) lines.push(t("Possible sequences", "संभव क्रम", "ਸੰਭਵ ਕ੍ਰਮ") + " — " + coinSequences(n).map(local).join(", "));
    lines.push(t("Only this sequence matches", "केवल यही क्रम सही है", "ਸਿਰਫ਼ ਇਹੀ ਕ੍ਰਮ ਸਹੀ ਹੈ") + " — " + local(String(p.pattern)), probability(1, total));
    return finish(lines);
  }

  if (mode === "findTwoDiceSumProbability" || mode === "findTwoDiceProductOrParityProbability") {
    const lines = [
      t("Record the first die first. Swapping unequal faces gives a different outcome", "पहले पासे का अंक पहले लिखें। अलग-अलग अंकों के स्थान बदलने से नया परिणाम मिलता है", "ਪਹਿਲੇ ਪਾਸੇ ਦਾ ਅੰਕ ਪਹਿਲਾਂ ਲਿਖੋ। ਵੱਖਰੇ ਅੰਕਾਂ ਦੀ ਥਾਂ ਬਦਲਣ ਨਾਲ ਨਵਾਂ ਪਰਿਣਾਮ ਮਿਲਦਾ ਹੈ"),
      t("Each face on the first die can pair with any face on the second", "पहले पासे के हर अंक के साथ दूसरे पासे का कोई भी अंक आ सकता है", "ਪਹਿਲੇ ਪਾਸੇ ਦੇ ਹਰ ਅੰਕ ਨਾਲ ਦੂਜੇ ਪਾਸੇ ਦਾ ਕੋਈ ਵੀ ਅੰਕ ਆ ਸਕਦਾ ਹੈ") + " — 6 × 6 = 36",
    ];
    const sum = mode === "findTwoDiceSumProbability";
    if (sum || p.eventType === "PRODUCT") {
      const target = Number(sum ? p.targetSum : p.targetProduct);
      const pairs = sum ? dicePairsForSum(target) : diceProductPairs(target);
      lines.push(sum
        ? t(`Subtract the first face from ${target}. Keep only results from 1 to 6`, `${target} में से पहले पासे का अंक घटाएँ। केवल 1 से 6 तक के उत्तर रखें`, `${target} ਵਿੱਚੋਂ ਪਹਿਲੇ ਪਾਸੇ ਦਾ ਅੰਕ ਘਟਾਓ। ਸਿਰਫ਼ 1 ਤੋਂ 6 ਤੱਕ ਦੇ ਉੱਤਰ ਰੱਖੋ`)
        : t(`Find factor pairs of ${target} with both factors from 1 to 6`, `${target} के ऐसे गुणनखंडों के जोड़े खोजें जिनके दोनों अंक 1 से 6 के बीच हों`, `${target} ਦੇ ਗੁਣਨਖੰਡਾਂ ਦੇ ਉਹ ਜੋੜੇ ਲੱਭੋ ਜਿਨ੍ਹਾਂ ਦੇ ਦੋਵੇਂ ਅੰਕ 1 ਤੋਂ 6 ਤੱਕ ਹੋਣ`));
      lines.push(t("Matching pairs", "अनुकूल जोड़े", "ਅਨੁਕੂਲ ਜੋੜੇ") + " — " + pairs.join(", ") + " — " + count + " = " + pairs.length, probability(pairs.length, 36));
    } else {
      lines.push(t("Odd faces are 1, 3, 5 and even faces are 2, 4, 6", "विषम अंक 1, 3, 5 और सम अंक 2, 4, 6 हैं", "ਟਾਂਕ ਅੰਕ 1, 3, 5 ਅਤੇ ਜਿਸਤ ਅੰਕ 2, 4, 6 ਹਨ"));
      const cases = p.eventType === "SAME_PARITY"
        ? t("Both odd or both even", "दोनों विषम या दोनों सम", "ਦੋਵੇਂ ਟਾਂਕ ਜਾਂ ਦੋਵੇਂ ਜਿਸਤ")
        : t("Odd then even or even then odd", "पहले विषम फिर सम या पहले सम फिर विषम", "ਪਹਿਲਾਂ ਟਾਂਕ ਫਿਰ ਜਿਸਤ ਜਾਂ ਪਹਿਲਾਂ ਜਿਸਤ ਫਿਰ ਟਾਂਕ");
      lines.push(cases + " — 3 × 3 + 3 × 3 = 18", probability(18, 36));
    }
    return finish(lines);
  }

  if (mode === "findSingleDieEventProbability" || mode === "findNumberRangePropertyProbability") {
    const die = mode === "findSingleDieEventProbability";
    const matches = die ? singleDieFaces(p) : integerRangeMatches(p);
    const total = die ? 6 : Number(p.upper) - Number(p.lower) + 1;
    const factor = p.property === "EVEN" ? 2 : p.divisor;
    const rule = p.property === "PRIME"
      ? t("A prime has exactly two positive factors, so 1 is excluded", "अभाज्य संख्या के ठीक दो धनात्मक गुणनखंड होते हैं, इसलिए 1 को नहीं गिनते", "ਅਭਾਜ ਸੰਖਿਆ ਦੇ ਠੀਕ ਦੋ ਧਨਾਤਮਕ ਗੁਣਨਖੰਡ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ 1 ਨੂੰ ਨਹੀਂ ਗਿਣਦੇ")
      : p.property === "GREATER_THAN"
        ? t("Start just above the given number", "दी गई संख्या के ठीक बाद से गिनें", "ਦਿੱਤੀ ਸੰਖਿਆ ਤੋਂ ਅਗਲੇ ਅੰਕ ਤੋਂ ਗਿਣੋ") + ` — ${p.threshold} + 1 = ${Number(p.threshold)+1}`
        : p.property === "EVEN" || p.property === "DIVISIBLE"
          ? t(`Count multiples of ${factor}`, `${factor} के गुणज गिनें`, `${factor} ਦੇ ਗੁਣਜ ਗਿਣੋ`)
          : t("Keep only the numbers satisfying the condition", "केवल शर्त पूरी करने वाली संख्याएँ गिनें", "ਸਿਰਫ਼ ਸ਼ਰਤ ਪੂਰੀ ਕਰਨ ਵਾਲੀਆਂ ਸੰਖਿਆਵਾਂ ਗਿਣੋ");
    return finish([
      die ? t("Each face is equally likely. List the faces that give the result we want", "हर अंक आने की संभावना बराबर है। वे अंक लिखें जो प्रश्न की शर्त पूरी करते हैं", "ਹਰ ਅੰਕ ਆਉਣ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ। ਉਹ ਅੰਕ ਲਿਖੋ ਜੋ ਸਵਾਲ ਦੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦੇ ਹਨ")
        : t("Each ticket is equally likely to be drawn. Count the ticket numbers that match the question and divide by the total number of tickets", "हर टिकट के निकलने की संभावना बराबर है। सही नंबर वाले टिकट गिनें और इस गिनती को कुल टिकटों की संख्या से भाग दें", "ਹਰ ਟਿਕਟ ਦੇ ਨਿਕਲਣ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ। ਸਵਾਲ ਦੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਨ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਗਿਣੋ ਤੇ ਇਸ ਗਿਣਤੀ ਨੂੰ ਕੁੱਲ ਟਿਕਟਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ"),
      die ? t("Possible faces", "संभव अंक", "ਸੰਭਵ ਅੰਕ") + " — 1, 2, 3, 4, 5, 6"
        : t("Include both endpoints", "दोनों सिरों की संख्याएँ भी गिनें", "ਦੋਵੇਂ ਸਿਰਿਆਂ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਵੀ ਗਿਣੋ") + ` — ${p.upper} - ${p.lower} + 1 = ${total}`,
      rule, t(die ? "The favourable faces are" : "The required integers are", "अनुकूल संख्याएँ हैं", "ਅਨੁਕੂਲ ਸੰਖਿਆਵਾਂ ਹਨ") + " " + matches.join(", ") + " — " + count + " = " + matches.length,
      probability(matches.length, total),
    ]);
  }

  const total = Number(p.sectors), hits = Number(p.favourableSectors);
  const method = mode === "findSpinnerEventProbability"
    ? t("The spinner is equally likely to stop on any sector. Divide the number of shaded sectors by the total number of sectors", "हर खंड पर रुकने की संभावना बराबर है। रंगे हुए खंडों की संख्या को कुल खंडों की संख्या से भाग दें", "ਹਰ ਖੰਡ ਉੱਤੇ ਰੁਕਣ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ। ਰੰਗੇ ਹੋਏ ਖੰਡਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਕੁੱਲ ਖੰਡਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ")
    : t("The probability tells us what fraction of the sectors are marked. Multiply the total number of sectors by this fraction", "प्रायिकता बताती है कि कुल खंडों के कितने हिस्से पर निशान है। कुल खंडों की संख्या को इस भिन्न से गुणा करें", "ਸੰਭਾਵਨਾ ਦੱਸਦੀ ਹੈ ਕਿ ਕੁੱਲ ਖੰਡਾਂ ਦੇ ਕਿੰਨੇ ਹਿੱਸੇ ਉੱਤੇ ਨਿਸ਼ਾਨ ਹੈ। ਕੁੱਲ ਖੰਡਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਇਸ ਭਿੰਨ ਨਾਲ ਗੁਣਾ ਕਰੋ");
  if (mode === "findSpinnerEventProbability") {
    return finish([method,
      t("Count every sector in the denominator", "हर में सभी खंड गिनें", "ਹਰ ਵਿੱਚ ਸਾਰੇ ਖੰਡ ਗਿਣੋ") + " = " + total,
      t("Only shaded sectors count in the numerator", "अंश में केवल छायांकित खंड गिनें", "ਅੰਸ਼ ਵਿੱਚ ਸਿਰਫ਼ ਛਾਂ ਵਾਲੇ ਖੰਡ ਗਿਣੋ") + " = " + hits,
      probability(hits, total)]);
  }
  if (mode === "findReverseDiceOrSpinnerEventCount") {
    const ratio = rational(hits, total);
    const a = Number(ratio.numerator), b = Number(ratio.denominator), unit = total / b;
    return finish([method,
      t("The given probability is the fraction of sectors marked", "दी गई प्रायिकता चिह्नित खंडों का अनुपात है", "ਦਿੱਤੀ ਸੰਭਾਵਨਾ ਨਿਸ਼ਾਨ ਵਾਲੇ ਖੰਡਾਂ ਦਾ ਅਨੁਪਾਤ ਹੈ") + ` = ${a}/${b}`,
      t("Divide all sectors into as many equal groups as the denominator indicates", "हर के अनुसार सभी खंड बराबर समूहों में बाँटें", "ਹਰ ਅਨੁਸਾਰ ਸਾਰੇ ਖੰਡ ਬਰਾਬਰ ਸਮੂਹਾਂ ਵਿੱਚ ਵੰਡੋ") + ` — ${total} ÷ ${b} = ${unit}`,
      t("The numerator counts the marked groups", "अंश चिह्नित समूहों की संख्या बताता है", "ਅੰਸ਼ ਨਿਸ਼ਾਨ ਵਾਲੇ ਸਮੂਹਾਂ ਦੀ ਗਿਣਤੀ ਦੱਸਦਾ ਹੈ") + ` — ${a} × ${unit} = ${hits}`]);
  }
  throw new Error(`Unsupported experiment: ${mode}`);
}
