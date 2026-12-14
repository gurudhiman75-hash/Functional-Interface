import { rational, rationalText } from "./rational";
import { combinationCount } from "./combinatorial-counter";

type Language = "en" | "hi" | "pa";
type Inputs = Record<string, unknown>;
const frac = (a: number, b: number) => rationalText(rational(a, b));

export function alarmStem(p: Inputs, language: Language): string {
  const x = Number(p.firstDenominator), y = Number(p.secondDenominator);
  const first = frac(x - 1, x), second = frac(y - 1, y);
  if (language === "hi") return `आग लगने पर दो अलार्म एक-दूसरे से स्वतंत्र रूप से काम करते हैं। पहले अलार्म के बजने की प्रायिकता ${first} और दूसरे के बजने की प्रायिकता ${second} है। आग लगने पर कम से कम एक अलार्म बजने की प्रायिकता क्या है?`;
  if (language === "pa") return `ਅੱਗ ਲੱਗਣ ਵੇਲੇ ਦੋ ਅਲਾਰਮ ਇੱਕ ਦੂਜੇ ਤੋਂ ਸੁਤੰਤਰ ਤੌਰ ’ਤੇ ਕੰਮ ਕਰਦੇ ਹਨ। ਪਹਿਲੇ ਅਲਾਰਮ ਦੇ ਵੱਜਣ ਦੀ ਸੰਭਾਵਨਾ ${first} ਅਤੇ ਦੂਜੇ ਦੇ ਵੱਜਣ ਦੀ ਸੰਭਾਵਨਾ ${second} ਹੈ। ਅੱਗ ਲੱਗਣ ਵੇਲੇ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਅਲਾਰਮ ਵੱਜਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`;
  return `Two fire alarms operate independently. In the event of a fire, the probabilities that the first and second alarms sound are ${first} and ${second}, respectively. What is the probability that at least one alarm sounds in a fire?`;
}

// Each language uses the same arithmetic and sequence data. The normal
// explanation mirror checks every line for numeric and MathJax parity.
export function complementSteps(mode: string, p: Inputs, language: Language) {
  const t = (en: string, hi: string, pa: string) => language === "hi" ? hi : language === "pa" ? pa : en;
  const end = language === "en" ? "." : "।";
  const probability = t("Required probability", "अभीष्ट प्रायिकता", "ਲੋੜੀਂਦੀ ਸੰਭਾਵਨਾ");
  if (p.firstDenominator) {
    const x = Number(p.firstDenominator), y = Number(p.secondDenominator);
    return [
      t("At least one alarm sounds unless both remain silent. Find the probability of silence for each alarm first", "कम से कम एक अलार्म बजने की पूरक घटना है कि दोनों अलार्म न बजें। पहले प्रत्येक अलार्म के न बजने की प्रायिकता निकालें", "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਅਲਾਰਮ ਵੱਜਣ ਦੀ ਪੂਰਕ ਘਟਨਾ ਹੈ ਕਿ ਦੋਵੇਂ ਅਲਾਰਮ ਨਾ ਵੱਜਣ। ਪਹਿਲਾਂ ਹਰੇਕ ਅਲਾਰਮ ਦੇ ਨਾ ਵੱਜਣ ਦੀ ਸੰਭਾਵਨਾ ਕੱਢੋ"),
      t("Probability that the first stays silent", "पहले अलार्म के न बजने की प्रायिकता", "ਪਹਿਲੇ ਅਲਾਰਮ ਦੇ ਨਾ ਵੱਜਣ ਦੀ ਸੰਭਾਵਨਾ") + ` = 1 - ${x-1}/${x} = 1/${x}`,
      t("Probability that the second stays silent", "दूसरे अलार्म के न बजने की प्रायिकता", "ਦੂਜੇ ਅਲਾਰਮ ਦੇ ਨਾ ਵੱਜਣ ਦੀ ਸੰਭਾਵਨਾ") + ` = 1 - ${y-1}/${y} = 1/${y}`,
      t("The alarms are independent, so the probability that neither sounds", "दोनों अलार्म स्वतंत्र हैं, इसलिए दोनों के न बजने की प्रायिकता", "ਦੋਵੇਂ ਅਲਾਰਮ ਸੁਤੰਤਰ ਹਨ, ਇਸ ਲਈ ਦੋਵਾਂ ਦੇ ਨਾ ਵੱਜਣ ਦੀ ਸੰਭਾਵਨਾ") + ` = 1/${x} × 1/${y} = 1/${x*y}`,
      `${probability} = 1 - 1/${x*y} = ${frac(x*y-1,x*y)}`,
    ].map(line => line + end);
  }
  if (mode === "findComplementProbability") {
    const r = rational(Number(p.givenNumerator), Number(p.givenDenominator));
    const a = Number(r.numerator), b = Number(r.denominator);
    const event = p.eventLabel === "a candidate qualifies"
      ? t("Probability of qualifying", "सफल होने की प्रायिकता", "ਸਫਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ")
      : p.eventLabel === "a train arrives on time"
        ? t("Probability of arriving on time", "समय पर पहुँचने की प्रायिकता", "ਸਮੇਂ ਸਿਰ ਪਹੁੰਚਣ ਦੀ ਸੰਭਾਵਨਾ")
        : t("Probability of passing inspection", "निरीक्षण में पास होने की प्रायिकता", "ਜਾਂਚ ਵਿੱਚ ਪਾਸ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ");
    return [
      p.eventLabel === "a candidate qualifies"
        ? t("The candidate either qualifies or does not qualify. Subtract the probability of qualifying from one", "अभ्यर्थी या तो सफल होगा या असफल। असफल होने की प्रायिकता के लिए एक में से सफल होने की प्रायिकता घटाएँ", "ਉਮੀਦਵਾਰ ਜਾਂ ਤਾਂ ਸਫਲ ਹੋਵੇਗਾ ਜਾਂ ਅਸਫਲ। ਅਸਫਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਲਈ ਇੱਕ ਵਿੱਚੋਂ ਸਫਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਘਟਾਓ")
        : p.eventLabel === "a train arrives on time"
        ? t("We want the chance that the train does not arrive on time. Subtract the probability of arriving on time from one", "हमें ट्रेन के समय पर न आने की प्रायिकता चाहिए। एक में से समय पर आने की प्रायिकता घटाएँ", "ਸਾਨੂੰ ਰੇਲਗੱਡੀ ਦੇ ਸਮੇਂ ਸਿਰ ਨਾ ਆਉਣ ਦੀ ਸੰਭਾਵਨਾ ਚਾਹੀਦੀ ਹੈ। ਇੱਕ ਵਿੱਚੋਂ ਸਮੇਂ ਸਿਰ ਆਉਣ ਦੀ ਸੰਭਾਵਨਾ ਘਟਾਓ")
        : t("The machine either passes or fails the inspection. Subtract the probability of passing from one to find the probability of failing", "मशीन जाँच में या तो पास होगी या फेल। फेल होने की प्रायिकता के लिए एक में से पास होने की प्रायिकता घटाएँ", "ਮਸ਼ੀਨ ਜਾਂਚ ਵਿੱਚ ਜਾਂ ਤਾਂ ਪਾਸ ਹੋਵੇਗੀ ਜਾਂ ਫੇਲ੍ਹ। ਫੇਲ੍ਹ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਲਈ ਇੱਕ ਵਿੱਚੋਂ ਪਾਸ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਘਟਾਓ"),
      `${event} = ${a}/${b}`,
      t("Write the total probability with the same denominator", "कुल प्रायिकता को इसी हर वाली भिन्न में लिखें", "ਕੁੱਲ ਸੰਭਾਵਨਾ ਨੂੰ ਇਸੇ ਹਰ ਵਾਲੀ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ") + ` — 1 = ${b}/${b}`,
      `${probability} = ${b}/${b} - ${a}/${b} = ${frac(b-a,b)}`,
    ].map(line => line + end);
  }

  const n = Number(p.trials), k = Number(p.k), total = 2 ** n;
  // Show where each combination count comes from before substituting it.
  const factorialRatio = (r: number) => `\\(\\frac{${n}!}{${r}!\\times ${n-r}!}\\)`;
  const sequence = (heads: number) => Array.from({length: n}, (_, i) =>
    i < heads ? t("H", "चित", "ਚਿੱਤ") : t("T", "पट", "ਪੱਟ")).join(language === "en" ? "" : "-");
  const lines = [
    t("Each toss has two equally likely results. Count different orders separately, with H for heads and T for tails", "हर उछाल में चित और पट की संभावना बराबर है। अलग-अलग क्रम अलग परिणाम हैं", "ਹਰ ਉਛਾਲ ਵਿੱਚ ਚਿੱਤ ਅਤੇ ਪੱਟ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ। ਵੱਖਰੇ ਕ੍ਰਮ ਵੱਖਰੇ ਪਰਿਣਾਮ ਹਨ"),
    t("Total equally likely sequences", "कुल समसंभावी क्रम", "ਬਰਾਬਰ ਸੰਭਾਵਨਾ ਵਾਲੇ ਕੁੱਲ ਕ੍ਰਮ") + ` = 2^${n} = ${total}`,
  ];
  let hits: number;
  if (mode === "findAtLeastOneUsingComplement" || mode === "findNoneProbability") {
    lines.push(t("Only one sequence has no heads", "केवल एक क्रम में एक भी चित नहीं आता", "ਸਿਰਫ਼ ਇੱਕ ਕ੍ਰਮ ਵਿੱਚ ਇੱਕ ਵੀ ਚਿੱਤ ਨਹੀਂ ਆਉਂਦਾ") + " — " + sequence(0));
    if (mode === "findAtLeastOneUsingComplement") {
      lines.push(`${probability} = 1 - 1/${total} = ${total-1}/${total}`);
      return lines.map(line => line + end);
    }
    hits = 1;
  } else if (mode === "findAllSuccessOrNotAll") {
    hits = 2;
    lines.push(t("Only all heads or all tails qualify", "केवल सभी चित या सभी पट वाले क्रम अनुकूल हैं", "ਸਿਰਫ਼ ਸਾਰੇ ਚਿੱਤ ਜਾਂ ਸਾਰੇ ਪੱਟ ਵਾਲੇ ਕ੍ਰਮ ਅਨੁਕੂਲ ਹਨ") + ` — ${sequence(n)}, ${sequence(0)}`);
  } else if (mode === "findAtMostKSuccessSmallCase") {
    const exclude = k >= n / 2;
    const counts = Array.from({length: n + 1}, (_, i) => i).filter(i => exclude ? i > k : i <= k);
    const ways = counts.map(i => Number(combinationCount(n, i)));
    const sum = ways.reduce((a,b) => a+b, 0);
    lines.push((exclude
      ? t("Exclude these head counts", "इतनी बार चित आने वाले क्रम हटाएँ", "ਇੰਨੀ ਵਾਰ ਚਿੱਤ ਆਉਣ ਵਾਲੇ ਕ੍ਰਮ ਹਟਾਓ")
      : t("Include these head counts", "इतनी बार चित आने वाले क्रम गिनें", "ਇੰਨੀ ਵਾਰ ਚਿੱਤ ਆਉਣ ਵਾਲੇ ਕ੍ਰਮ ਗਿਣੋ"))
      + " — " + counts.join(", ") + t(". One example is ", "। उदाहरण के लिए ", "। ਉਦਾਹਰਨ ਲਈ ") + sequence(counts[0]!));
    lines.push(t("Choose the positions of the heads", "चित के स्थान चुनें", "ਚਿੱਤ ਦੇ ਸਥਾਨ ਚੁਣੋ") + " — " + counts.map(i => `C(${n}, ${i})`).join(" + ") + " = " + counts.map(factorialRatio).join(" + ") + " = " + ways.join(" + ") + " = " + sum);
    hits = exclude ? total - sum : sum;
    if (exclude) lines.push(t("Favourable sequences", "अनुकूल क्रम", "ਅਨੁਕੂਲ ਕ੍ਰਮ") + ` = ${total} - ${sum} = ${hits}`);
  } else if (mode === "findExactlyOneSuccess" || mode === "findExactlyKSuccessSmallCase") {
    hits = Number(combinationCount(n, k));
    lines.push(t("Choose the positions of the heads. All other tosses must be tails. One possible order is ", "चित के स्थान चुनें। बाकी सभी उछालों में पट आना चाहिए। एक संभव क्रम है ", "ਚਿੱਤ ਦੇ ਸਥਾਨ ਚੁਣੋ। ਬਾਕੀ ਸਾਰੇ ਉਛਾਲਾਂ ਵਿੱਚ ਪੱਟ ਆਉਣਾ ਚਾਹੀਦਾ ਹੈ। ਇੱਕ ਸੰਭਵ ਕ੍ਰਮ ਹੈ ") + sequence(k));
    lines.push(t("Favourable sequences", "अनुकूल क्रम", "ਅਨੁਕੂਲ ਕ੍ਰਮ") + ` = C(${n}, ${k}) = ${factorialRatio(k)} = ${hits}`);
  } else {
    throw new Error(`Unsupported coin event: ${mode}`);
  }
  const raw = `${hits}/${total}`, reduced = frac(hits,total);
  lines.push(`${probability} = ${raw}` + (raw === reduced ? "" : ` = ${reduced}`));
  return lines.map(line => line + end);
}
