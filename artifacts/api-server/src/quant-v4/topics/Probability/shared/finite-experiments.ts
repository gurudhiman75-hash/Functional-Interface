import { pickRandom, randomInt } from "./random";
import { rational, rationalText } from "./rational";
import type { GeneratedParameters, ProbabilityLanguage } from "./types";

type Inputs = Readonly<Record<string, unknown>>;
export function finiteParameters(mode: string, random: () => number): GeneratedParameters {
  const int = (lo: number, hi: number) => randomInt(random, lo, hi);
  const make = (eventLabel: string, values: Record<string, number>) => ({ finiteCase: mode, eventLabel, ...values });
  switch (mode) {
    case "findDieThresholdHit": {
      const limit = int(2, 5);
      return make(`at least one roll above ${limit}`, { rolls: int(2, 4), limit });
    }
    case "findShadedSpinHit":
    case "findPrizeInTwoDraws": {
      const spin = mode === "findShadedSpinHit";
      const size = int(6, 16);
      return make(spin ? "at least one shaded spin" : "at least one winning ticket", { size, marked: int(2, size - 3) });
    }
    case "findNeitherMultiple":
    case "findExclusiveMultiple": {
      const [a,b] = pickRandom(random, [[3,4],[4,6],[4,5],[6,9],[5,6],[6,8]] as const);
      const neither = mode === "findNeitherMultiple";
      return make(`divisible by ${neither ? "neither" : "exactly one"} of ${a} and ${b}`, { upper: int(31,60), a,b });
    }
    case "findSharedDay": return make("at least two customers share a day", { size: int(4, 12) });
    case "findCorrectGuess": return make("at least one correct guess", { items: int(2,4), choices: int(3,5) });
    case "findDistinctDiceTail": {
      const limit = int(6, 9);
      return make(`different faces with sum at least ${limit}`, { limit });
    }
    case "findDistinctDiceMultiple": {
      const divisor = pickRandom(random, [3,4,5,6,8,12]);
      return make(`different faces with product divisible by ${divisor}`, { divisor });
    }
    case "findPairWithSum": {
      const target = int(6,15);
      return make(`exactly one equal pair with sum ${target}`, { target });
    }
    default: throw new Error(`Unknown finite experiment ${mode}`);
  }
}

function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : a; }
export function finiteWork(p: Inputs, language: ProbabilityLanguage = "en") {
  const t = (en: string, hi: string, pa: string) => language === "hi" ? hi : language === "pa" ? pa : en;
  const end = language === "en" ? "." : "।";
  const mode = p.finiteCase;
  const size = Number(p.size), marked = Number(p.marked), limit = Number(p.limit);
  const lines: string[] = [];
  const step = (reason: string, calculation: string) => lines.push(reason + " — " + calculation);
  let total: number, hits: number, partial: number;
  const complement = (misses: number, reason: string) => {
    const favourable = total - misses;
    step(reason, `${total} - ${misses} = ${favourable}`);
    return favourable;
  };
  const product = (value: number, times: number) =>
    Array(times).fill(value).join(" × ") + " = " + value ** times;
  switch (mode) {
    case "findDieThresholdHit":
    case "findCorrectGuess":
    case "findShadedSpinHit": {
      const die = mode === "findDieThresholdHit", guess = mode === "findCorrectGuess";
      const n = die ? Number(p.rolls) : guess ? Number(p.items) : 2;
      const choices = die ? 6 : guess ? Number(p.choices) : size;
      const misses = die ? limit : guess ? choices-1 : size-marked;
      total = choices ** n;
      partial = n * (choices-misses) * misses ** (n-1);
      if (die) {
        const faces = Array.from({length: 6}, (_, i) => i + 1);
        const wanted = faces.slice(limit).join(", ");
        lines.push(limit === 5
          ? t("Only 6 is greater than 5. First count the ways to roll no 6, then subtract that count from the total",
            "केवल 6 ही 5 से बड़ा है। पहले वे क्रम गिनें जिनमें 6 नहीं आता, फिर उन्हें कुल क्रमों में से घटाएँ",
            "ਸਿਰਫ਼ 6 ਹੀ 5 ਤੋਂ ਵੱਡਾ ਹੈ। ਪਹਿਲਾਂ ਉਹ ਕ੍ਰਮ ਗਿਣੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ 6 ਨਹੀਂ ਆਉਂਦਾ, ਫਿਰ ਉਨ੍ਹਾਂ ਨੂੰ ਕੁੱਲ ਕ੍ਰਮਾਂ ਵਿੱਚੋਂ ਘਟਾਓ")


          : t(`We need a number greater than ${limit} at least once. These are the numbers we want`,
            `कम से कम एक बार ${limit} से बड़ी संख्या आनी चाहिए। ये संख्याएँ हैं`,
            `ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਾਰ ${limit} ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਆਉਣੀ ਚਾਹੀਦੀ ਹੈ। ਇਹ ਸੰਖਿਆਵਾਂ ਹਨ`) + " — " + wanted);
        step(t(`Each roll has 6 possible results. For ${n} rolls, multiply these together`,
          `हर बार 6 में से कोई भी अंक आ सकता है। ${n} बार पासा फेंकने पर कुल क्रम गिनने के लिए गुणा करें`,
          `ਹਰ ਵਾਰ 6 ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਅੰਕ ਆ ਸਕਦਾ ਹੈ। ${n} ਵਾਰ ਪਾਸਾ ਸੁੱਟਣ ਦੇ ਕੁੱਲ ਕ੍ਰਮ ਗਿਣਨ ਲਈ ਗੁਣਾ ਕਰੋ`), product(6,n));
        step(t(`If every roll gives ${limit} or less, the numbers can only be`,
          `अगर हर बार ${limit} या उससे छोटा अंक आए, तो केवल ये अंक आ सकते हैं`,
          `ਜੇ ਹਰ ਵਾਰ ${limit} ਜਾਂ ਇਸ ਤੋਂ ਛੋਟਾ ਅੰਕ ਆਵੇ ਤਾਂ ਸਿਰਫ਼ ਇਹ ਅੰਕ ਆ ਸਕਦੇ ਹਨ`), faces.slice(0,limit).join(", "));
        step(t(`That gives us ${limit} choices on each of the ${n} rolls. Multiply again to count these cases`,
          `अब ${n} बार में हर बार ${limit} विकल्प हैं। ऐसे क्रम गिनने के लिए फिर से गुणा करें`,
          `ਹੁਣ ${n} ਵਾਰ ਵਿੱਚੋਂ ਹਰ ਵਾਰ ${limit} ਚੋਣਾਂ ਹਨ। ਅਜਿਹੇ ਕ੍ਰਮ ਗਿਣਨ ਲਈ ਫਿਰ ਗੁਣਾ ਕਰੋ`), product(limit,n));
        hits = complement(misses ** n, t(`Subtract these cases. The rest all have at least one number greater than ${limit}`,
          `ये क्रम कुल में से घटाएँ। हर बचे हुए क्रम में कम से कम एक अंक ${limit} से बड़ा है`,
          `ਇਹ ਕ੍ਰਮ ਕੁੱਲ ਵਿੱਚੋਂ ਘਟਾਓ। ਹਰ ਬਚੇ ਹੋਏ ਕ੍ਰਮ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਅੰਕ ${limit} ਤੋਂ ਵੱਡਾ ਹੈ`));
      } else if (guess) {
        lines.push(t("First count the ways the student can get every answer wrong. In every other case, at least one answer is correct",
          "पहले वे तरीके गिनें जिनमें विद्यार्थी के सभी उत्तर गलत हैं। बाकी हर तरीके में कम से कम एक उत्तर सही है",
          "ਪਹਿਲਾਂ ਉਹ ਤਰੀਕੇ ਗਿਣੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਵਿਦਿਆਰਥੀ ਦੇ ਸਾਰੇ ਉੱਤਰ ਗ਼ਲਤ ਹਨ। ਬਾਕੀ ਹਰ ਤਰੀਕੇ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਉੱਤਰ ਸਹੀ ਹੈ"));


        step(t(`Each of the ${n} questions has ${choices} choices. Multiply to count all the ways the student can answer`,
          `हर प्रश्न में ${choices} विकल्प हैं। ${n} प्रश्नों के उत्तर देने के कुल तरीके गिनें`,
          `ਹਰ ਪ੍ਰਸ਼ਨ ਦੇ ${choices} ਵਿਕਲਪ ਹਨ। ${n} ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦੇਣ ਦੇ ਕੁੱਲ ਤਰੀਕੇ ਗਿਣੋ`),product(choices,n));
        step(t("Only one choice is correct for each question. The number of wrong choices per question is",
          "हर प्रश्न में एक ही विकल्प सही है। हर प्रश्न के गलत विकल्पों की संख्या है",
          "ਹਰ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਇੱਕੋ ਵਿਕਲਪ ਸਹੀ ਹੈ। ਹਰ ਪ੍ਰਸ਼ਨ ਦੇ ਗਲਤ ਵਿਕਲਪਾਂ ਦੀ ਗਿਣਤੀ ਹੈ"), `${choices} - 1 = ${misses}`);
        step(t(`To get every answer wrong, the student must pick one of these ${misses} wrong choices each time`,
          `सभी उत्तर गलत होने के लिए हर बार इन्हीं ${misses} गलत विकल्पों में से एक चुनना होगा`,
          `ਸਾਰੇ ਉੱਤਰ ਗਲਤ ਹੋਣ ਲਈ ਹਰ ਵਾਰ ਇਨ੍ਹਾਂ ${misses} ਗਲਤ ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣਨਾ ਪਵੇਗਾ`),product(misses,n));
        hits = complement(misses ** n, t("Subtract the ways to get every answer wrong. All the remaining ways give at least one correct answer",
          "सभी उत्तर गलत होने के तरीके घटाएँ। बाकी हर तरीके में कम से कम एक उत्तर सही है",
          "ਸਾਰੇ ਉੱਤਰ ਗਲਤ ਹੋਣ ਦੇ ਤਰੀਕੇ ਘਟਾਓ। ਬਾਕੀ ਹਰ ਤਰੀਕੇ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਉੱਤਰ ਸਹੀ ਹੈ"));
      } else {
        lines.push(t("The spinner can stop on a shaded sector on the first spin, the second spin or both. We only need to leave out the cases where both spins land on unshaded sectors",
          "पहली बार, दूसरी बार या दोनों बार रंगा भाग आ सकता है। केवल वे मामले हटाएँ जिनमें दोनों बार बिना रंग वाला भाग आता है",
          "ਪਹਿਲੀ ਵਾਰ, ਦੂਜੀ ਵਾਰ ਜਾਂ ਦੋਵੇਂ ਵਾਰ ਰੰਗਿਆ ਭਾਗ ਆ ਸਕਦਾ ਹੈ। ਸਿਰਫ਼ ਉਹ ਮਾਮਲੇ ਹਟਾਓ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਦੋਵੇਂ ਵਾਰ ਬਿਨਾਂ ਰੰਗ ਵਾਲਾ ਭਾਗ ਆਉਂਦਾ ਹੈ"));
        step(t(`There are ${size} possible sectors on the first spin. The same ${size} sectors are possible again on the second spin`,
          `पहली बार ${size} में से कोई भी भाग आ सकता है। दूसरी बार भी वही ${size} भाग संभव हैं`,
          `ਪਹਿਲੀ ਵਾਰ ${size} ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਭਾਗ ਆ ਸਕਦਾ ਹੈ। ਦੂਜੀ ਵਾਰ ਵੀ ਉਹੀ ${size} ਭਾਗ ਸੰਭਵ ਹਨ`),product(size,2));
        step(t("Subtract the shaded sectors to find how many sectors are unshaded",
          "कुल भागों में से रंगे भाग घटाकर बिना रंग वाले भाग गिनें",
          "ਕੁੱਲ ਭਾਗਾਂ ਵਿੱਚੋਂ ਰੰਗੇ ਭਾਗ ਘਟਾ ਕੇ ਬਿਨਾਂ ਰੰਗ ਵਾਲੇ ਭਾਗ ਗਿਣੋ"), `${size} - ${marked} = ${misses}`);
        step(t(`For both spins to land on unshaded sectors, there are ${misses} choices on each spin`,
          `दोनों बार बिना रंग वाला भाग आने के लिए हर बार ${misses} विकल्प हैं`,
          `ਦੋਵੇਂ ਵਾਰ ਬਿਨਾਂ ਰੰਗ ਵਾਲਾ ਭਾਗ ਆਉਣ ਲਈ ਹਰ ਵਾਰ ${misses} ਚੋਣਾਂ ਹਨ`),product(misses,2));
        hits = complement(misses ** n, t("Subtract these pairs from all possible pairs. Each remaining pair has at least one shaded sector",
          "ये जोड़े कुल में से घटाएँ। हर बचे हुए जोड़े में कम से कम एक रंगा भाग है",
          "ਇਹ ਜੋੜੇ ਕੁੱਲ ਵਿੱਚੋਂ ਘਟਾਓ। ਹਰ ਬਚੇ ਹੋਏ ਜੋੜੇ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਰੰਗਿਆ ਭਾਗ ਹੈ"));
      }
      break;
    }
    case "findPrizeInTwoDraws": {
      const losing = size - marked;
      total = size * (size-1);
      lines.push(t("We win a prize if either ticket wins or both win. The only way to get no prize is to draw two losing tickets", "पहले या दूसरे टिकट पर या दोनों पर इनाम हो तो हमें इनाम मिलेगा। इनाम तभी नहीं मिलेगा जब दोनों टिकट बिना इनाम के हों", "ਪਹਿਲੀ ਜਾਂ ਦੂਜੀ ਟਿਕਟ ਉੱਤੇ ਜਾਂ ਦੋਵਾਂ ਉੱਤੇ ਇਨਾਮ ਹੋਵੇ ਤਾਂ ਸਾਨੂੰ ਇਨਾਮ ਮਿਲੇਗਾ। ਇਨਾਮ ਤਾਂ ਹੀ ਨਹੀਂ ਮਿਲੇਗਾ ਜੇ ਦੋਵੇਂ ਟਿਕਟਾਂ ਬਿਨਾਂ ਇਨਾਮ ਵਾਲੀਆਂ ਹੋਣ"));
      step(t(`We have ${size} tickets to choose from. We keep the first ticket, so only ${size-1} remain`, `पहली बार ${size} टिकट हैं। पहला टिकट वापस नहीं रखते, इसलिए दूसरी बार ${size-1} टिकट बचते हैं`, `ਪਹਿਲੀ ਵਾਰ ${size} ਟਿਕਟਾਂ ਹਨ। ਪਹਿਲੀ ਟਿਕਟ ਵਾਪਸ ਨਹੀਂ ਰੱਖਦੇ, ਇਸ ਲਈ ਦੂਜੀ ਵਾਰ ${size-1} ਟਿਕਟਾਂ ਬਚਦੀਆਂ ਹਨ`), `${size} × ${size-1} = ${total}`);
      step(t("Tickets without a prize", "बिना इनाम के टिकट", "ਬਿਨਾਂ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ"), `${size} - ${marked} = ${losing}`);
      step(t("After the first losing ticket, one fewer losing ticket remains", "पहला बिना इनाम वाला टिकट निकलने पर ऐसे टिकटों की संख्या एक घटती है", "ਪਹਿਲੀ ਬਿਨਾਂ ਇਨਾਮ ਵਾਲੀ ਟਿਕਟ ਨਿਕਲਣ ਨਾਲ ਅਜਿਹੀਆਂ ਟਿਕਟਾਂ ਦੀ ਗਿਣਤੀ ਇੱਕ ਘਟਦੀ ਹੈ"), `${losing} × ${losing-1} = ${losing*(losing-1)}`);
      partial = 2 * losing * marked;
      hits = complement(losing * (losing-1), t("Subtract the pairs with no winning ticket. The rest have at least one winner", "बिना इनाम वाले जोड़े घटाएँ। बाकी हर जोड़े में कम से कम एक टिकट पर इनाम है", "ਬਿਨਾਂ ਇਨਾਮ ਵਾਲੇ ਜੋੜੇ ਘਟਾਓ। ਬਾਕੀ ਹਰ ਜੋੜੇ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਟਿਕਟ ਉੱਤੇ ਇਨਾਮ ਹੈ"));
      step(t("Check the three ways to win. Only the first ticket wins, only the second wins, or both win", "जाँच के लिए तीन मामले जोड़ें। केवल पहले पर इनाम, केवल दूसरे पर इनाम, या दोनों पर इनाम", "ਜਾਂਚ ਲਈ ਤਿੰਨ ਮਾਮਲੇ ਜੋੜੋ। ਸਿਰਫ਼ ਪਹਿਲੀ ਉੱਤੇ ਇਨਾਮ, ਸਿਰਫ਼ ਦੂਜੀ ਉੱਤੇ ਇਨਾਮ ਜਾਂ ਦੋਵਾਂ ਉੱਤੇ ਇਨਾਮ"), `${marked} × ${losing} + ${losing} × ${marked} + ${marked} × ${marked-1} = ${hits}`);
      break;
    }
    case "findSharedDay": {
      total = size ** 3;
      const distinct = size*(size-1)*(size-2);
      lines.push(t("We want two or three customers to pick the same day. First count the ways they can all pick different days", "हमें ऐसे तरीके चाहिए जिनमें दो या तीनों ग्राहक एक ही दिन चुनें। पहले तीनों के अलग-अलग दिन चुनने के तरीके गिनें", "ਸਾਨੂੰ ਉਹ ਤਰੀਕੇ ਚਾਹੀਦੇ ਹਨ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਦੋ ਜਾਂ ਤਿੰਨੇ ਗਾਹਕ ਇੱਕੋ ਦਿਨ ਚੁਣਨ। ਪਹਿਲਾਂ ਤਿੰਨਾਂ ਦੇ ਵੱਖਰੇ ਦਿਨ ਚੁਣਨ ਦੇ ਤਰੀਕੇ ਗਿਣੋ"));
      step(t("Each customer can independently choose any day", "हर ग्राहक स्वतंत्र रूप से कोई भी दिन चुन सकता है", "ਹਰ ਗਾਹਕ ਸੁਤੰਤਰ ਤੌਰ ’ਤੇ ਕੋਈ ਵੀ ਦਿਨ ਚੁਣ ਸਕਦਾ ਹੈ"), `${size}^3 = ${total}`);
      step(t(`For different days, the first customer has ${size} choices. The second has ${size-1} left. The third must avoid both days, leaving ${size-2} choices`, `अलग-अलग दिनों के लिए पहले ग्राहक के पास ${size} विकल्प हैं। दूसरे के लिए ${size-1} दिन बचे। तीसरे को दोनों दिन छोड़ने हैं, इसलिए ${size-2} दिन बचे`, `ਵੱਖਰੇ ਦਿਨਾਂ ਲਈ ਪਹਿਲੇ ਗਾਹਕ ਕੋਲ ${size} ਚੋਣਾਂ ਹਨ। ਦੂਜੇ ਲਈ ${size-1} ਦਿਨ ਬਚੇ। ਤੀਜੇ ਨੂੰ ਦੋਵੇਂ ਦਿਨ ਛੱਡਣੇ ਹਨ, ਇਸ ਲਈ ${size-2} ਦਿਨ ਬਚੇ`), `${size} × ${size-1} × ${size-2} = ${distinct}`);
      partial = total-distinct-size;
      hits = complement(distinct, t("Subtract the cases where all three choose different days", "तीनों के अलग दिन चुनने वाले मामले घटाएँ", "ਤਿੰਨਾਂ ਦੇ ਵੱਖਰੇ ਦਿਨ ਚੁਣਨ ਵਾਲੇ ਮਾਮਲੇ ਘਟਾਓ"));
      step(t("Check the answer. If exactly two pick the same day, choose who picks a different day, then choose the two days", "उत्तर जाँचें। यदि ठीक दो ग्राहक एक ही दिन चुनते हैं, तो पहले अलग दिन वाला ग्राहक चुनें, फिर दोनों दिन चुनें", "ਉੱਤਰ ਜਾਂਚੋ। ਜੇ ਠੀਕ ਦੋ ਗਾਹਕ ਇੱਕੋ ਦਿਨ ਚੁਣਦੇ ਹਨ ਤਾਂ ਪਹਿਲਾਂ ਵੱਖਰਾ ਦਿਨ ਚੁਣਨ ਵਾਲਾ ਗਾਹਕ ਚੁਣੋ, ਫਿਰ ਦੋਵੇਂ ਦਿਨ ਚੁਣੋ"), `3 × ${size} × ${size-1} = ${partial}`);
      step(t("All three can also pick the same day. Add one way for each available day", "तीनों एक ही दिन भी चुन सकते हैं। हर दिन के लिए एक तरीका और जोड़ें", "ਤਿੰਨੇ ਇੱਕੋ ਦਿਨ ਵੀ ਚੁਣ ਸਕਦੇ ਹਨ। ਹਰ ਦਿਨ ਲਈ ਇੱਕ ਹੋਰ ਤਰੀਕਾ ਜੋੜੋ"), `${partial} + ${size} = ${hits}`);
      break;
    }
    case "findNeitherMultiple":
    case "findExclusiveMultiple": {
      total = Number(p.upper);
      const a = Number(p.a), b = Number(p.b), lcm = a*b/gcd(a,b);
      const x = Math.floor(total/a), y = Math.floor(total/b), overlap = Math.floor(total/lcm);
      const neither = mode === "findNeitherMultiple";
      lines.push(t(`Make one list of numbers divisible by ${a} and another for ${b}. Some numbers appear in both lists`, `${a} से विभाज्य संख्याओं की एक सूची बनाएँ और ${b} से विभाज्य संख्याओं की दूसरी सूची। कुछ संख्याएँ दोनों में हैं`, `${a} ਨਾਲ ਭਾਗਯੋਗ ਸੰਖਿਆਵਾਂ ਦੀ ਇੱਕ ਸੂਚੀ ਬਣਾਓ ਅਤੇ ${b} ਨਾਲ ਭਾਗਯੋਗ ਸੰਖਿਆਵਾਂ ਦੀ ਦੂਜੀ ਸੂਚੀ। ਕੁਝ ਸੰਖਿਆਵਾਂ ਦੋਵਾਂ ਵਿੱਚ ਹਨ`));
      step(t(`Count all numbers from 1 to ${total}, including both ends`, `1 से ${total} तक हर संख्या के चुने जाने की संभावना समान है। पहली और आखिरी संख्या भी गिनें`, `1 ਤੋਂ ${total} ਤੱਕ ਹਰ ਸੰਖਿਆ ਚੁਣਨ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ। ਪਹਿਲੀ ਅਤੇ ਆਖਰੀ ਸੰਖਿਆ ਵੀ ਗਿਣੋ`), `${total} - 1 + 1 = ${total}`);
      const multiples = (factor: number, count: number) =>
        Array.from({length:count}, (_,i) => factor*(i+1)).join(", ");
      step(x+y > 20
        ? t(`Add ${a} each time up to ${total}. First list of ${x} numbers`,
            `हर बार ${a} जोड़कर ${total} तक गिनें। पहली सूची में ${x} संख्याएँ हैं`,
            `ਹਰ ਵਾਰ ${a} ਜੋੜ ਕੇ ${total} ਤੱਕ ਗਿਣੋ। ਪਹਿਲੀ ਸੂਚੀ ਵਿੱਚ ${x} ਸੰਖਿਆਵਾਂ ਹਨ`)
        : t(`Start at ${a} and keep adding ${a}. Stop before the next number goes past ${total}. The first list has ${x} numbers`,
        `${a} से शुरू करें और हर बार ${a} जोड़ें। ${total} से आगे न जाएँ। पहली सूची में ${x} संख्याएँ हैं`,
        `${a} ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ ਅਤੇ ਹਰ ਵਾਰ ${a} ਜੋੜੋ। ${total} ਤੋਂ ਅੱਗੇ ਨਾ ਜਾਓ। ਪਹਿਲੀ ਸੂਚੀ ਵਿੱਚ ${x} ਸੰਖਿਆਵਾਂ ਹਨ`), multiples(a,x));
      step(t(`Now start at ${b} and keep adding ${b}. The second list has ${y} numbers`,
        `अब ${b} से शुरू करके हर बार ${b} जोड़ें। दूसरी सूची में ${y} संख्याएँ हैं`,
        `ਹੁਣ ${b} ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ ਹਰ ਵਾਰ ${b} ਜੋੜੋ। ਦੂਜੀ ਸੂਚੀ ਵਿੱਚ ${y} ਸੰਖਿਆਵਾਂ ਹਨ`), multiples(b,y));
      step(t("Check which numbers in the first list also appear in the second",
        "देखें कि पहली सूची की कौन सी संख्याएँ दूसरी सूची में भी हैं",
        "ਦੇਖੋ ਕਿ ਪਹਿਲੀ ਸੂਚੀ ਦੀਆਂ ਕਿਹੜੀਆਂ ਸੰਖਿਆਵਾਂ ਦੂਜੀ ਸੂਚੀ ਵਿੱਚ ਵੀ ਹਨ"),
        multiples(lcm,overlap) + t(" — count = ", " — कुल = ", " — ਕੁੱਲ = ") + overlap);
      if (neither) {
        partial = total-x-y;
        step(t("Add both counts. Subtract duplicates once", "दोनों सूचियाँ जोड़ने पर हर साझा संख्या दो बार गिनी जाती है। उसे एक बार घटाएँ", "ਦੋਵੇਂ ਸੂਚੀਆਂ ਜੋੜਨ ਨਾਲ ਹਰ ਸਾਂਝੀ ਸੰਖਿਆ ਦੋ ਵਾਰ ਗਿਣੀ ਜਾਂਦੀ ਹੈ। ਉਸ ਨੂੰ ਇੱਕ ਵਾਰ ਘਟਾਓ"), `${x} + ${y} - ${overlap} = ${x+y-overlap}`);
        hits = complement(x+y-overlap, t("Subtract these numbers to leave only those in neither list", "इन्हें घटाने पर वे संख्याएँ बचेंगी जो किसी भी सूची में नहीं हैं", "ਇਹ ਘਟਾਉਣ ਨਾਲ ਉਹ ਸੰਖਿਆਵਾਂ ਬਚਣਗੀਆਂ ਜੋ ਕਿਸੇ ਵੀ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਹਨ"));
      } else {
        partial = x+y-overlap;
        hits = x+y-2*overlap;
        step(t("We need the numbers that appear in only one list. Remove the shared numbers from each list, then add the two counts", "हमें केवल एक सूची में आने वाली संख्याएँ चाहिए। हर सूची से साझा संख्याएँ हटाकर बाकी की गिनती जोड़ें", "ਸਾਨੂੰ ਸਿਰਫ਼ ਇੱਕ ਸੂਚੀ ਵਿੱਚ ਆਉਣ ਵਾਲੀਆਂ ਸੰਖਿਆਵਾਂ ਚਾਹੀਦੀਆਂ ਹਨ। ਹਰ ਸੂਚੀ ਵਿੱਚੋਂ ਸਾਂਝੀਆਂ ਸੰਖਿਆਵਾਂ ਹਟਾ ਕੇ ਬਾਕੀ ਦੀ ਗਿਣਤੀ ਜੋੜੋ"), `(${x} - ${overlap}) + (${y} - ${overlap}) = ${hits}`);
      }
      break;
    }
    case "findDistinctDiceTail":
    case "findDistinctDiceMultiple": {
      const sum = mode === "findDistinctDiceTail", divisor = Number(p.divisor);
      total = 36;
      lines.push(t("The dice must show different numbers. List each pair with the smaller number first, then count both orders", "दोनों पासों पर अलग अंक चाहिए। हर जोड़ी में छोटा अंक पहले लिखें, फिर दोनों क्रम गिनें", "ਦੋਵੇਂ ਪਾਸਿਆਂ ਉੱਤੇ ਵੱਖਰੇ ਅੰਕ ਚਾਹੀਦੇ ਹਨ। ਹਰ ਜੋੜੀ ਵਿੱਚ ਛੋਟਾ ਅੰਕ ਪਹਿਲਾਂ ਲਿਖੋ, ਫਿਰ ਦੋਵੇਂ ਕ੍ਰਮ ਗਿਣੋ"));
      step(t("For each number on the first die, any of the six numbers can come up on the second die", "पहले पासे के हर अंक के साथ दूसरे पासे के छह में से कोई भी अंक आ सकता है", "ਪਹਿਲੇ ਪਾਸੇ ਦੇ ਹਰ ਅੰਕ ਨਾਲ ਦੂਜੇ ਪਾਸੇ ਦੇ ਛੇ ਅੰਕਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਅੰਕ ਆ ਸਕਦਾ ਹੈ"), "6 × 6 = 36");
      const pairs: [number, number][] = [];
      const doubles: string[] = [];
      for (let i=1; i<=6; i++) for (let j=i; j<=6; j++) {
        if (sum ? i+j < limit : (i*j)%divisor !== 0) continue;
        if (i === j) doubles.push(`(${i},${j})`);
        else pairs.push([i,j]);
      }
      hits = 2*pairs.length;
      partial = hits+doubles.length;
      step(t("Leave out these pairs. Both dice show the same number", "इन जोड़ियों को छोड़ दें। ये पहली शर्त पूरी करती हैं, लेकिन दोनों अंक एक जैसे हैं", "ਇਹ ਜੋੜੇ ਛੱਡ ਦਿਓ। ਇਹ ਪਹਿਲੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦੇ ਹਨ ਪਰ ਦੋਵੇਂ ਅੰਕ ਇੱਕੋ ਹਨ"), doubles.join(", "));
      const [first,second] = pairs[0]!;
      step(sum
        ? t(`For example, if one die shows ${first}, what must the other show to make at least ${limit}? Subtract ${first} from ${limit}`, `उदाहरण के लिए, एक पासे पर ${first} है। योग कम से कम ${limit} होने के लिए दूसरे पर कम से कम कितना चाहिए? ${limit} में से ${first} घटाएँ`, `ਉਦਾਹਰਨ ਲਈ, ਇੱਕ ਪਾਸੇ ਉੱਤੇ ${first} ਹੈ। ਜੋੜ ਘੱਟੋ-ਘੱਟ ${limit} ਹੋਣ ਲਈ ਦੂਜੇ ਉੱਤੇ ਘੱਟੋ-ਘੱਟ ਕਿੰਨਾ ਚਾਹੀਦਾ ਹੈ? ${limit} ਵਿੱਚੋਂ ${first} ਘਟਾਓ`)
        : t(`For example, multiply ${first} by ${second}. Divide the result by ${divisor}. There is no remainder, so we can use this pair`, `उदाहरण के लिए, ${first} को ${second} से गुणा करें। फिर ${divisor} से भाग दें। शेष शून्य है, इसलिए यह जोड़ी सही है`, `ਉਦਾਹਰਨ ਲਈ, ${first} ਨੂੰ ${second} ਨਾਲ ਗੁਣਾ ਕਰੋ। ਫਿਰ ${divisor} ਨਾਲ ਭਾਗ ਦਿਓ। ਬਾਕੀ ਸਿਫ਼ਰ ਹੈ, ਇਸ ਲਈ ਇਹ ਜੋੜਾ ਸਹੀ ਹੈ`),
        sum ? `${limit} - ${first} = ${limit-first}` : `${first} × ${second} ÷ ${divisor} = ${first*second/divisor}`);
      step(t("Now swap the two numbers. The first die shows a different number, so we count both ways", "अब दोनों अंक आपस में बदलें। पहले पासे का अंक बदल गया है, इसलिए दोनों तरीके गिनें", "ਹੁਣ ਦੋਵੇਂ ਅੰਕ ਆਪਸ ਵਿੱਚ ਬਦਲੋ। ਪਹਿਲੇ ਪਾਸੇ ਦਾ ਅੰਕ ਬਦਲ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਦੋਵੇਂ ਤਰੀਕੇ ਗਿਣੋ"), `(${first},${second}), (${second},${first})`);
      step(sum ? t("Keep unequal pairs with sum at least", "अलग अंकों का योग कम से कम इतना हो", "ਵੱਖਰੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ਘੱਟੋ-ਘੱਟ ਇੰਨਾ ਹੋਵੇ") + " " + limit
        : t("Keep unequal pairs whose product is a multiple of", "अलग अंकों का गुणनफल इस संख्या का गुणज हो", "ਵੱਖਰੇ ਅੰਕਾਂ ਦਾ ਗੁਣਨਫਲ ਇਸ ਸੰਖਿਆ ਦਾ ਗੁਣਜ ਹੋਵੇ") + " " + divisor, pairs.map(pair => `(${pair})`).join(", "));
      step(t("Each listed pair can occur in either order", "हर जोड़ा दोनों क्रमों में आ सकता है", "ਹਰ ਜੋੜਾ ਦੋਵੇਂ ਕ੍ਰਮਾਂ ਵਿੱਚ ਆ ਸਕਦਾ ਹੈ"), `${pairs.length} × 2 = ${hits}`);
      break;
    }
    case "findPairWithSum": {
      const target = Number(p.target);
      total = 216;
      lines.push(t(`Two dice show the same number. Subtract that number twice from ${target} to see what the third die must show`, `दो पासों पर एक ही अंक है। तीसरा अंक जानने के लिए ${target} में से यह अंक दो बार घटाएँ`, `ਦੋ ਪਾਸਿਆਂ ਉੱਤੇ ਇੱਕੋ ਅੰਕ ਹੈ। ਤੀਜਾ ਅੰਕ ਲੱਭਣ ਲਈ ${target} ਵਿੱਚੋਂ ਇਹ ਅੰਕ ਦੋ ਵਾਰ ਘਟਾਓ`));
      step(t("All three dice roll independently", "तीनों पासे स्वतंत्र हैं", "ਤਿੰਨੇ ਪਾਸੇ ਸੁਤੰਤਰ ਹਨ"), "6 × 6 × 6 = 216");
      const triples: [number, number, number][] = [];
      for (let i=1; i<=6; i++) {
        const j = target - 2*i;
        if (j >= 1 && j <= 6 && j !== i) triples.push([i,i,j]);
      }
      step(t("Try 1 through 6 as the number that appears twice. Here is what the third die would need to show each time", "दो बार आने वाले अंक के लिए 1 से 6 तक के अंक आज़माएँ। हर बार तीसरे पासे पर यह अंक चाहिए", "ਦੋ ਵਾਰ ਆਉਣ ਵਾਲੇ ਅੰਕ ਲਈ 1 ਤੋਂ 6 ਤੱਕ ਦੇ ਅੰਕ ਅਜ਼ਮਾਓ। ਹਰ ਵਾਰ ਤੀਜੇ ਪਾਸੇ ਉੱਤੇ ਇਹ ਅੰਕ ਚਾਹੀਦਾ ਹੈ"), Array.from({length:6},(_,i)=>`${target} - ${2*(i+1)} = ${target-2*(i+1)}`).join(", "));
      step(t("Keep only answers from 1 to 6. Drop any set where all three numbers are the same", "केवल 1 से 6 तक के उत्तर रखें। तीनों अंक एक जैसे हों तो वह समूह छोड़ दें", "ਸਿਰਫ਼ 1 ਤੋਂ 6 ਤੱਕ ਦੇ ਉੱਤਰ ਰੱਖੋ। ਜੇ ਤਿੰਨੇ ਅੰਕ ਇੱਕੋ ਹੋਣ ਤਾਂ ਉਹ ਸਮੂਹ ਛੱਡ ਦਿਓ"), triples.map(triple => `(${triple})`).join(", "));
      const [r, ,other] = triples[0]!;
      step(t("Look at the first group. The different number can come last, in the middle or first. Swapping the two equal numbers changes nothing", "पहला समूह देखें। अलग अंक अंत में, बीच में या शुरू में आ सकता है। समान अंकों को बदलने से कुछ नहीं बदलता", "ਪਹਿਲਾ ਸਮੂਹ ਦੇਖੋ। ਵੱਖਰਾ ਅੰਕ ਅਖੀਰ ਵਿੱਚ, ਵਿਚਕਾਰ ਜਾਂ ਸ਼ੁਰੂ ਵਿੱਚ ਆ ਸਕਦਾ ਹੈ। ਇੱਕੋ ਜਿਹੇ ਅੰਕ ਬਦਲਣ ਨਾਲ ਕੁਝ ਨਹੀਂ ਬਦਲਦਾ"), `(${r},${r},${other}), (${r},${other},${r}), (${other},${r},${r})`);
      hits = triples.length * 3;
      partial = triples.length;
      step(t("Each group gives three different orders", "हर समूह के तीन अलग क्रम हैं", "ਹਰ ਸਮੂਹ ਦੇ ਤਿੰਨ ਵੱਖਰੇ ਕ੍ਰਮ ਹਨ"), `${triples.length} × 3 = ${hits}`);
      break;
    }
    default: throw new Error(`Unknown finite experiment ${mode}`);
  }
  const raw = `${hits}/${total}`, reduced = rationalText(rational(hits,total));
  step(t(`Of the ${total} possible outcomes, ${hits} give us what we want. The probability is`,
    `कुल ${total} में से ${hits} परिणाम वैसे हैं जैसे हमें चाहिए। इसलिए प्रायिकता है`,
    `ਕੁੱਲ ${total} ਵਿੱਚੋਂ ${hits} ਪਰਿਣਾਮ ਉਹ ਹਨ ਜੋ ਸਾਨੂੰ ਚਾਹੀਦੇ ਹਨ। ਇਸ ਲਈ ਸੰਭਾਵਨਾ ਹੈ`), raw === reduced ? raw : `${raw} = ${reduced}`);
  return { hits, total, partial, lines: lines.map(line => line + end) };
}

// Check the original event directly on labelled outcomes, without the solution formulas.
export function enumerateFinite(p: Inputs) {
  const size = Number(p.size), marked = Number(p.marked);
  let total = 0, hits = 0;
  function count(match: boolean) { total++; if (match) hits++; }
  function sequences(n: number, choices: number, matches: (x: number[]) => boolean, prefix: number[] = []) {
    if (prefix.length === n) return count(matches(prefix));
    for (let i=1; i<=choices; i++) sequences(n, choices, matches, [...prefix, i]);
  }
  switch (p.finiteCase) {
    case "findDieThresholdHit": sequences(Number(p.rolls), 6, xs => xs.some(x => x > Number(p.limit))); break;
    case "findCorrectGuess": sequences(Number(p.items), Number(p.choices), xs => xs.includes(1)); break;
    case "findShadedSpinHit": sequences(2, size, xs => xs.some(x => x <= marked)); break;
    case "findPrizeInTwoDraws":
      for (let i=1; i<=size; i++) for (let j=1; j<=size; j++) if (i !== j) count(i<=marked || j<=marked);
      break;
    case "findSharedDay": sequences(3, size, xs => new Set(xs).size < 3); break;
    case "findPairWithSum": sequences(3, 6, xs => new Set(xs).size === 2 && xs.reduce((a,b)=>a+b) === p.target); break;
    case "findDistinctDiceMultiple": sequences(2, 6, xs => xs[0] !== xs[1] && xs[0]!*xs[1]! % Number(p.divisor) === 0); break;
    case "findDistinctDiceTail": sequences(2, 6, xs => xs[0] !== xs[1] && xs[0]!+xs[1]! >= Number(p.limit)); break;
    case "findNeitherMultiple":
    case "findExclusiveMultiple":
      for (let i=1; i<=Number(p.upper); i++) {
        const a = i % Number(p.a) === 0, b = i % Number(p.b) === 0;
        count(p.finiteCase === "findNeitherMultiple" ? !a && !b : a !== b);
      }
      break;
    default: throw new Error("Missing enumeration rule");
  }
  return { total, hits };
}
