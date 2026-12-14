import { PROBABILITY_NATIVE_TERMS as terms } from "../native-language-primitives";
import { rational, rationalText } from "./rational";
import { randomInt, pickRandom } from "./random";
import type { GeneratedParameters, ProbabilityTaskRegistryEntry } from "./types";

export function conditionalParameters(
  entry: ProbabilityTaskRegistryEntry,
  random: () => number,
): GeneratedParameters {
  const id = Number(entry.qlId.slice(-3)),
    variant = Math.floor((id - 601) / 6);
  switch (entry.solveMode) {
    case "findConditionalCardProbability": {
      const property = id === 608 ? "SUIT" : id === 614 ? "COLOUR" : "RANK";
      const target = pickRandom(
        random,
        property === "SUIT"
          ? ["hearts", "diamonds", "clubs", "spades"]
          : property === "COLOUR"
            ? ["red", "black"]
            : ["king", "queen", "jack"],
      );
      return {
        condition: "FACE_CARD",
        conditionCount: 12,
        property,
        target,
        favourable: property === "SUIT" ? 3 : property === "COLOUR" ? 6 : 4,
      };
    }
    case "findConditionalNumberProbability": {
      const targetDivisor = [4, 6, 3, 5][variant]!;
      return { lower: 1, upper: randomInt(random, 18, 42), conditionDivisor: 2, targetDivisor };
    }
    case "findConditionalUrnProbability": {
      const start = 4 + variant * 3;
      return {
        red: randomInt(random, start, start + 2),
        blue: randomInt(random, 4, 12),
        knownFirstColour: "red",
        targetColour: "red",
      };
    }
    case "findReverseConditionalCount": {
      const [a, b] = pickRandom(random, [
        [1, 4],
        [2, 5],
        [3, 5],
        [3, 7],
        [4, 7],
        [5, 8],
        [3, 8],
        [2, 9],
      ] as const);
      const unit = randomInt(random, 3 + variant * 3, 5 + variant * 3);
      return {
        restrictedTotal: b * unit,
        favourable: a * unit,
        numerator: a,
        denominator: b,
        conditionLabel: "shortlisted",
        targetLabel: "certified",
      };
    }
    default:
      throw new Error("Missing group for " + entry.qlId);
  }
}

export function conditionalLesson(
  qlId: string,
  mode: string,
  p: Readonly<Record<string, unknown>>,
  lang: "en" | "hi" | "pa",
) {
  const id = Number(qlId.slice(-3));
  const t = (en: string, hi: string, pa: string) => (lang === "hi" ? hi : lang === "pa" ? pa : en);
  const finish = (stem: string, event: string, steps: string[]) => ({
    stem,
    event,
    lines: steps.map((x) => x + t(".", "।", "।")),
  });
  function probability(a: number, b: number) {
    const raw = a + "/" + b,
      reduced = rationalText(rational(a, b));
    return t("Probability", "प्रायिकता", "ਸੰਭਾਵਨਾ") + " = " + raw + (raw === reduced ? "" : " = " + reduced);
  }
  if (mode === "findConditionalCardProbability") {
    const key = String(p.target),
      suit = p.property === "SUIT",
      colour = p.property === "COLOUR";
    const name = {
      king: terms.KING,
      queen: terms.QUEEN,
      jack: terms.JACK,
      hearts: terms.HEART,
      diamonds: terms.DIAMOND,
      clubs: terms.CLUB,
      spades: terms.SPADE,
      red: terms.RED,
      black: terms.BLACK,
    }[key]!;
    const en = suit ? key.slice(0, -1) : key;
    const target = t(colour ? key : "a " + en, name.hi + (suit ? " का" : ""), name.pa + (suit ? " ਦਾ" : ""));
    const ask =
      id === 602
        ? `A card drawn at random from a standard deck is a face card. What is the probability that it is ${target}?`
        : suit
          ? `A face card is picked at random from a standard deck. What is the probability that it is ${target}?`
          : colour
            ? `Only the face cards from a standard deck are shuffled. What is the probability that the top card is ${target}?`
            : `From the jacks, queens and kings in a standard deck, one card is chosen at random. What is the probability of choosing ${target}?`;
    const stem =
      id === 620
        ? t(
            ask,
            `ताश की गड्डी से सभी गुलाम, बेगम और बादशाह अलग करके उनमें से एक पत्ता बिना देखे चुनते हैं। उसके ${target} होने की प्रायिकता क्या है?`,
            `ਤਾਸ਼ ਦੀ ਗੁੱਟੀ ਵਿੱਚੋਂ ਸਾਰੇ ਗੁਲਾਮ, ਬੇਗਮਾਂ ਤੇ ਬਾਦਸ਼ਾਹ ਵੱਖ ਕਰਕੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ ਪੱਤਾ ਬਿਨਾਂ ਦੇਖੇ ਚੁਣਦੇ ਹਾਂ। ਉਸ ਦੇ ${target} ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
          )
        : t(
            ask,
            `ताश की गड्डी के चित्र वाले पत्तों में से बिना देखे एक पत्ता चुना जाता है। क्या प्रायिकता है कि वह ${target} हो?`,
            `ਤਾਸ਼ ਦੀ ਗੁੱਟੀ ਦੇ ਤਸਵੀਰ ਵਾਲੇ ਪੱਤਿਆਂ ਵਿੱਚੋਂ ਬਿਨਾਂ ਦੇਖੇ ਇੱਕ ਪੱਤਾ ਚੁਣਦੇ ਹਾਂ। ਕੀ ਸੰਭਾਵਨਾ ਹੈ ਕਿ ਉਹ ${target} ਹੋਵੇ?`,
          );
    return finish(stem, target, [
      t(
        `The card is a face card. So count only the jacks, queens and kings in the deck`,
        `चुना गया पत्ता चित्र वाला है। इसलिए गड्डी में सिर्फ़ गुलाम, बेगम और बादशाह गिनें`,
        `ਚੁਣਿਆ ਗਿਆ ਪੱਤਾ ਤਸਵੀਰ ਵਾਲਾ ਹੈ। ਇਸ ਲਈ ਗੁੱਟੀ ਵਿੱਚ ਸਿਰਫ਼ ਗੁਲਾਮ, ਬੇਗਮਾਂ ਤੇ ਬਾਦਸ਼ਾਹ ਗਿਣੋ`,
      ),
      t(
        "Each suit has a jack, a queen and a king. That gives 12 face cards in all",
        "हर निशान का एक गुलाम, एक बेगम और एक बादशाह है। इस तरह कुल 12 चित्र वाले पत्ते हैं",
        "ਹਰ ਕਿਸਮ ਦੇ ਪੱਤਿਆਂ ਵਿੱਚ ਗੁਲਾਮ, ਬੇਗਮ ਅਤੇ ਬਾਦਸ਼ਾਹ ਹੁੰਦੇ ਹਨ। ਇਸ ਤਰ੍ਹਾਂ ਕੁੱਲ 12 ਤਸਵੀਰ ਵਾਲੇ ਪੱਤੇ ਹਨ",
      ),
      suit
        ? t(
            `The jack, queen and king of ${key} give us 3 cards`,
            `${name.hi} के गुलाम, बेगम और बादशाह मिलाकर 3 पत्ते हैं`,
            `${name.pa} ਦੇ ਗੁਲਾਮ, ਬੇਗਮ ਤੇ ਬਾਦਸ਼ਾਹ ਮਿਲਾ ਕੇ 3 ਪੱਤੇ ਹਨ`,
          )
        : colour
          ? t(
              `The ${key} suits are ${key === "red" ? "hearts and diamonds" : "clubs and spades"}. Together they have 3 + 3 = 6 face cards`,
              `${key === "red" ? "हार्ट और डायमंड" : "क्लब और स्पेड"} में चित्र वाले पत्ते = 3 + 3 = 6`,
              `${key === "red" ? "ਪਾਨ ਅਤੇ ਇੱਟ" : "ਚਿੜੀ ਅਤੇ ਹੁਕਮ"} ਦੇ ਤਸਵੀਰ ਵਾਲੇ ਪੱਤੇ = 3 + 3 = 6`,
            )
          : t(
              `Each suit has one ${key}, so there are 4 ${key}s`,
              `हर निशान में एक ${name.hi} है। कुल गिनती = 4`,
              `ਹਰ ਕਿਸਮ ਵਿੱਚ ਇੱਕ ${name.pa} ਹੈ। ਕੁੱਲ ਗਿਣਤੀ = 4`,
            ),
      probability(Number(p.favourable), 12),
    ]);
  }
  if (mode === "findConditionalNumberProbability") {
    const u = Number(p.upper),
      d = Number(p.targetDivisor);
    const even = Array.from({ length: Math.floor(u / 2) }, (_, i) => 2 * i + 2),
      hits = even.filter((x) => x % d === 0);
    const question =
      id === 603
        ? `An integer is chosen at random from 1 to ${u}. It is even. What is the probability that it is divisible by ${d}?`
        : id === 609
          ? `One of the even numbers from 1 to ${u} is picked at random. What is the probability that it is a multiple of ${d}?`
          : id === 615
            ? `A box holds tickets numbered 1 to ${u}. An even-numbered ticket is drawn at random. What is the probability that its number is divisible by ${d}?`
            : `The odd numbers are crossed out of the list from 1 to ${u}. If one remaining number is chosen at random, what is the probability that it is a multiple of ${d}?`;
    const stem =
      id === 615
        ? t(
            question,
            `एक डिब्बे में 1 से ${u} तक के नंबर वाले टिकट हैं। सम नंबर वाले टिकटों में से एक बिना देखे चुना जाता है। उसके नंबर के ${d} से विभाज्य होने की प्रायिकता क्या है?`,
            `ਇੱਕ ਡੱਬੇ ਵਿੱਚ 1 ਤੋਂ ${u} ਤੱਕ ਨੰਬਰਾਂ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਹਨ। ਜਿਸਤ ਨੰਬਰ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਵਿੱਚੋਂ ਇੱਕ ਬਿਨਾਂ ਦੇਖੇ ਚੁਣੀ ਜਾਂਦੀ ਹੈ। ਉਸ ਦਾ ਨੰਬਰ ${d} ਨਾਲ ਭਾਗਯੋਗ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
          )
        : id === 621
          ? t(
              question,
              `1 से ${u} तक की सूची से विषम संख्याएँ काट दी गईं। बची संख्याओं में से एक बिना देखे चुनते हैं। उसके ${d} से विभाज्य होने की प्रायिकता क्या है?`,
              `1 ਤੋਂ ${u} ਤੱਕ ਦੀ ਸੂਚੀ ਵਿੱਚੋਂ ਟਾਂਕ ਸੰਖਿਆਵਾਂ ਕੱਟ ਦਿੱਤੀਆਂ। ਬਾਕੀ ਸੰਖਿਆਵਾਂ ਵਿੱਚੋਂ ਇੱਕ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣਦੇ ਹਾਂ। ਉਸ ਦੇ ${d} ਨਾਲ ਭਾਗਯੋਗ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
            )
          : t(
              question,
              `1 से ${u} तक की सम संख्याओं में से एक संख्या बिना देखे चुनी जाती है। उसके ${d} से विभाज्य होने की प्रायिकता क्या है?`,
              `1 ਤੋਂ ${u} ਤੱਕ ਦੀਆਂ ਜਿਸਤ ਸੰਖਿਆਵਾਂ ਵਿੱਚੋਂ ਇੱਕ ਸੰਖਿਆ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣੀ ਜਾਂਦੀ ਹੈ। ਉਸ ਦੇ ${d} ਨਾਲ ਭਾਗਯੋਗ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
            );
    const steps = [
      t(
        `First count the even numbers from 1 to ${u}. Then check which of them are divisible by ${d}`,
        `पहले 1 से ${u} तक की सम संख्याएँ गिनें। फिर देखें कि इनमें से कौन सी संख्याएँ ${d} से पूरी तरह कटती हैं`,
        `ਪਹਿਲਾਂ 1 ਤੋਂ ${u} ਤੱਕ ਦੀਆਂ ਜਿਸਤ ਸੰਖਿਆਵਾਂ ਗਿਣੋ। ਫਿਰ ਦੇਖੋ ਕਿ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀਆਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ${d} ਨਾਲ ਪੂਰਾ ਭਾਗ ਲੱਗਦਾ ਹੈ`,
      ),
      t(
        `Every second number is even. The last even number is ${even.at(-1)}. Total choices = `,
        `हर दूसरी संख्या सम है। आखिरी सम संख्या ${even.at(-1)} है। कुल विकल्प = `,
        `ਹਰ ਦੂਜੀ ਸੰਖਿਆ ਜਿਸਤ ਹੈ। ਆਖ਼ਰੀ ਜਿਸਤ ਸੰਖਿਆ ${even.at(-1)} ਹੈ। ਕੁੱਲ ਚੋਣਾਂ = `,
      ) + `${even.at(-1)} ÷ 2 = ${even.length}`,
    ];
    if (d % 2)
      steps.push(
        t(
          `The first positive multiple of ${d} is odd. Take every second multiple, starting with ${2 * d}`,
          `${d} का पहला गुणज विषम है। ${2 * d} से शुरू करके हर दूसरा गुणज लें`,
          `${d} ਦਾ ਪਹਿਲਾ ਗੁਣਜ ਟਾਂਕ ਹੈ। ${2 * d} ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ ਹਰ ਦੂਜਾ ਗੁਣਜ ਲਓ`,
        ),
      );
    steps.push(
      t(`The even multiples of ${d} are `, `${d} के सम गुणज हैं `, `${d} ਦੇ ਜਿਸਤ ਗੁਣਜ ਹਨ `) + hits.join(", "),
      t("Count of these numbers", "ऐसी संख्याओं की गिनती", "ਅਜਿਹੀਆਂ ਸੰਖਿਆਵਾਂ ਦੀ ਗਿਣਤੀ") + " = " + hits.length,
      probability(hits.length, even.length),
    );
    return finish(stem, t(`even multiple of ${d}`, `${d} का सम गुणज`, `${d} ਦਾ ਜਿਸਤ ਗੁਣਜ`), steps);
  }
  if (mode === "findConditionalUrnProbability") {
    const r = Number(p.red),
      b = Number(p.blue),
      n = r + b;
    const ask =
      id === 604
        ? "Two balls are drawn at random without replacement. The first is red. What is the probability that the second is red?"
        : id === 610
          ? "The first ball is red and is set aside. What is the probability that a ball picked at random from the rest is red?"
          : id === 616
            ? "After a red ball is removed, a second ball is drawn at random. What is the probability that it is red?"
            : "The first ball drawn is red and is kept out of the bag. If the next ball is picked at random, what is the probability that it is also red?";
    return finish(
      t(
        `A bag contains ${r} red and ${b} blue balls. ${ask}`,
        `एक थैले में ${r} लाल और ${b} नीली गेंदें हैं। पहली गेंद लाल निकली। उसे वापस रखे बिना दूसरी गेंद चुनते हैं। दूसरी गेंद के लाल होने की प्रायिकता क्या है?`,
        `ਇੱਕ ਥੈਲੇ ਵਿੱਚ ${r} ਲਾਲ ਤੇ ${b} ਨੀਲੀਆਂ ਗੇਂਦਾਂ ਹਨ। ਪਹਿਲੀ ਗੇਂਦ ਲਾਲ ਨਿਕਲੀ। ਉਸ ਨੂੰ ਬਿਨਾਂ ਵਾਪਸ ਰੱਖੇ ਦੂਜੀ ਗੇਂਦ ਚੁਣਦੇ ਹਾਂ। ਦੂਜੀ ਗੇਂਦ ਦੇ ਲਾਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
      ),
      t("second red after first red", "पहली लाल के बाद दूसरी भी लाल", "ਪਹਿਲੀ ਲਾਲ ਮਗਰੋਂ ਦੂਜੀ ਵੀ ਲਾਲ"),
      [
        t(
          `The first red ball is not put back. Count the remaining red balls and the total balls left in the bag`,
          `पहली लाल गेंद वापस नहीं रखी गई। अब गिनें कि थैले में कितनी लाल गेंदें और कुल कितनी गेंदें बची हैं`,
          `ਪਹਿਲੀ ਲਾਲ ਗੇਂਦ ਵਾਪਸ ਨਹੀਂ ਰੱਖੀ ਗਈ। ਹੁਣ ਗਿਣੋ ਕਿ ਥੈਲੇ ਵਿੱਚ ਕਿੰਨੀਆਂ ਲਾਲ ਗੇਂਦਾਂ ਤੇ ਕੁੱਲ ਕਿੰਨੀਆਂ ਗੇਂਦਾਂ ਬਚੀਆਂ ਹਨ`,
        ),
        t("Red balls left", "बची लाल गेंदें", "ਬਾਕੀ ਲਾਲ ਗੇਂਦਾਂ") + ` = ${r} - 1 = ${r - 1}`,
        t(
          `All ${b} blue balls are still there. Total balls left`,
          `सभी ${b} नीली गेंदें अभी भी हैं। कुल बची गेंदें`,
          `ਸਾਰੀਆਂ ${b} ਨੀਲੀਆਂ ਗੇਂਦਾਂ ਅਜੇ ਵੀ ਹਨ। ਕੁੱਲ ਬਚੀਆਂ ਗੇਂਦਾਂ`,
        ) + ` = ${r - 1} + ${b} = ${n - 1}`,
        probability(r - 1, n - 1),
      ],
    );
  }
  if (mode === "findReverseConditionalCount") {
    const n = Number(p.restrictedTotal),
      a = Number(p.numerator),
      b = Number(p.denominator),
      unit = n / b;
    return finish(
      t(
        `A shortlist has ${n} candidates. The probability that a candidate chosen at random from this list is certified is ${a}/${b}. How many shortlisted candidates are certified?`,
        `चुने गए ${n} अभ्यर्थियों में से किसी एक को बिना देखे चुनने पर उसके पास प्रमाणपत्र होने की प्रायिकता ${a}/${b} है। इस सूची में कितने अभ्यर्थियों के पास प्रमाणपत्र है?`,
        `ਇੱਕ ਸੂਚੀ ਵਿੱਚ ${n} ਉਮੀਦਵਾਰ ਹਨ। ਇਸ ਵਿੱਚੋਂ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣੇ ਉਮੀਦਵਾਰ ਕੋਲ ਸਰਟੀਫਿਕੇਟ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${a}/${b} ਹੈ। ਸੂਚੀ ਵਿੱਚ ਕਿੰਨੇ ਉਮੀਦਵਾਰਾਂ ਕੋਲ ਸਰਟੀਫਿਕੇਟ ਹੈ?`,
      ),
      t("certified candidates on the list", "प्रमाणपत्र वाले अभ्यर्थी", "ਸਰਟੀਫਿਕੇਟ ਵਾਲੇ ਉਮੀਦਵਾਰ"),
      [
        t(
          `For every ${b} candidates, ${a} ${a === 1 ? "is" : "are"} certified. Find ${a}/${b} of the ${n} candidates`,
          `हर ${b} में से ${a} ${a === 1 ? "अभ्यर्थी" : "अभ्यर्थियों"} के पास प्रमाणपत्र है। इसलिए ${n} अभ्यर्थियों का ${a}/${b} निकालें`,
          `ਹਰ ${b} ਵਿੱਚੋਂ ${a} ${a === 1 ? "ਉਮੀਦਵਾਰ" : "ਉਮੀਦਵਾਰਾਂ"} ਕੋਲ ਸਰਟੀਫਿਕੇਟ ਹੈ। ਇਸ ਲਈ ${n} ਉਮੀਦਵਾਰਾਂ ਦਾ ${a}/${b} ਕੱਢੋ`,
        ),
        t(
          `The fraction ${a}/${b} means certified candidates make up ${a} of ${b} equal parts`,
          `${a}/${b} का मतलब है कि ${b} बराबर हिस्सों में से ${a} हिस्से प्रमाणपत्र वालों के हैं`,
          `${a}/${b} ਦਾ ਮਤਲਬ ਹੈ ਕਿ ${b} ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚੋਂ ${a} ਹਿੱਸੇ ਸਰਟੀਫਿਕੇਟ ਵਾਲਿਆਂ ਦੇ ਹਨ`,
        ),
        t("Candidates in one part", "एक हिस्से में अभ्यर्थी", "ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ ਉਮੀਦਵਾਰ") + ` = ${n} ÷ ${b} = ${unit}`,
        t("Certified candidates", "प्रमाणपत्र वाले अभ्यर्थी", "ਸਰਟੀਫਿਕੇਟ ਵਾਲੇ ਉਮੀਦਵਾਰ") +
          ` = ${a} × ${unit} = ${a * unit}`,
      ],
    );
  }
  const count = Number(p.mathTotal),
    both = Number(p.both),
    outside = Number(p.englishOnly) + Number(p.neither),
    all = count + outside;
  const table = mode === "findConditionalFromTwoWayTable";
  const committee = id === 607 || id === 618,
    candidate = id === 606 || id === 613;
  const group = committee
    ? t("committee members", "समिति के सदस्य", "ਕਮੇਟੀ ਦੇ ਮੈਂਬਰ")
    : candidate
      ? t("candidates", "अभ्यर्थी", "ਉਮੀਦਵਾਰ")
      : t("students", "विद्यार्थी", "ਵਿਦਿਆਰਥੀ");
  const first =
    id === 606
      ? t("the written test", "लिखित परीक्षा", "ਲਿਖਤੀ ਪ੍ਰੀਖਿਆ")
      : id === 613
        ? t("Section A", "खंड क", "ਭਾਗ ਪਹਿਲਾ")
        : id === 619
          ? t("Quantitative Aptitude", "गणितीय योग्यता", "ਗਣਿਤਕ ਯੋਗਤਾ")
          : t("Mathematics", "गणित", "ਗਣਿਤ");
  const second =
    id === 606
      ? t("the interview", "साक्षात्कार", "ਇੰਟਰਵਿਊ")
      : id === 613
        ? t("Section B", "खंड ख", "ਭਾਗ ਦੂਜਾ")
        : id === 619
          ? t("Reasoning", "तर्कशक्ति", "ਤਰਕ ਸ਼ਕਤੀ")
          : t("English", "अंग्रेज़ी", "ਅੰਗਰੇਜ਼ੀ");
  const kind = id === 607 ? t("graduates", "स्नातक", "ਗ੍ਰੈਜੂਏਟ") : t("senior members", "वरिष्ठ", "ਸੀਨੀਅਰ");
  const event = committee
    ? t("a woman", "महिला", "ਔਰਤ")
    : t(`passed ${second}`, `${second} में पास`, `${second} ਵਿੱਚ ਪਾਸ`);
  const info = table
    ? committee
      ? t(
          `A committee has ${all} members. Of these, ${outside} are junior members. The rest are senior members, including ${both} women.`,
          `एक समिति में ${all} सदस्य हैं। इनमें ${outside} कनिष्ठ हैं। बाकी वरिष्ठ हैं, जिनमें ${both} महिलाएँ हैं।`,
          `ਇੱਕ ਕਮੇਟੀ ਵਿੱਚ ${all} ਮੈਂਬਰ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${outside} ਜੂਨੀਅਰ ਹਨ। ਬਾਕੀ ਸੀਨੀਅਰ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ${both} ਔਰਤਾਂ ਹਨ।`,
        )
      : t(
          `Of ${all} ${group}, ${outside} failed ${first}. Everyone else passed it. Of those who passed, ${both} also passed ${second}.`,
          `कुल ${all} ${candidate ? "अभ्यर्थियों" : "विद्यार्थियों"} में से ${outside} ${first} में असफल रहे। बाकी सभी पास हुए। इनमें से ${both} ${second} में भी सफल रहे।`,
          `ਕੁੱਲ ${all} ${candidate ? "ਉਮੀਦਵਾਰਾਂ" : "ਵਿਦਿਆਰਥੀਆਂ"} ਵਿੱਚੋਂ ${outside} ${first} ਵਿੱਚ ਫੇਲ੍ਹ ਹੋਏ। ਬਾਕੀ ਸਾਰੇ ਪਾਸ ਹੋਏ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${both} ${second} ਵਿੱਚ ਵੀ ਪਾਸ ਹੋਏ।`,
        )
    : committee
      ? t(
          `A committee has ${count} graduates, of whom ${both} are women.`,
          `एक समिति में ${count} सदस्य स्नातक हैं। इनमें से ${both} महिलाएँ हैं।`,
          `ਇੱਕ ਕਮੇਟੀ ਦੇ ${count} ਮੈਂਬਰ ਗ੍ਰੈਜੂਏਟ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${both} ਔਰਤਾਂ ਹਨ।`,
        )
      : t(
          id === 601
            ? `Of the ${count} students who passed Mathematics, ${both} also passed English.`
            : id === 613
              ? `Of the ${count} candidates who passed Section A, ${both} also passed Section B.`
              : `Of the ${count} students who passed Quantitative Aptitude, ${both} also passed Reasoning.`,
          `${first} में पास हुए ${count} ${candidate ? "अभ्यर्थियों" : "विद्यार्थियों"} में से ${both} ${second} में भी पास हुए।`,
          `${first} ਵਿੱਚੋਂ ਪਾਸ ਹੋਏ ${count} ${candidate ? "ਉਮੀਦਵਾਰਾਂ" : "ਵਿਦਿਆਰਥੀਆਂ"} ਵਿੱਚੋਂ ${both} ${second} ਵਿੱਚੋਂ ਵੀ ਪਾਸ ਹੋਏ।`,
        );
  const ask = committee
    ? t(
        `One of the ${kind} is chosen at random. What is the probability of choosing a woman?`,
        `${kind} सदस्यों में से एक को बिना देखे चुनते हैं। चुने गए सदस्य के महिला होने की प्रायिकता क्या है?`,
        `${kind} ਮੈਂਬਰਾਂ ਵਿੱਚੋਂ ਇੱਕ ਨੂੰ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣਦੇ ਹਾਂ। ਚੁਣੇ ਗਏ ਮੈਂਬਰ ਦੇ ਔਰਤ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
      )
    : !table
      ? t(
          `One of the ${count} ${group} is chosen at random. What is the probability that this ${candidate ? "candidate" : "student"} also passed ${second}?`,
          `इन ${count} में से एक को बिना देखे चुनते हैं। उसके ${second} में भी पास होने की प्रायिकता क्या है?`,
          `ਇਨ੍ਹਾਂ ${count} ਵਿੱਚੋਂ ਇੱਕ ਨੂੰ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣਦੇ ਹਾਂ। ਉਸ ਦੇ ${second} ਵਿੱਚੋਂ ਵੀ ਪਾਸ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
        )
    : t(
        `One ${candidate ? "candidate" : "student"} who passed ${first} is chosen at random. What is the probability that they also passed ${second}?`,
        `${first} में पास हुए ${candidate ? "अभ्यर्थियों" : "विद्यार्थियों"} में से एक को बिना देखे चुनते हैं। उसके ${second} में भी पास होने की प्रायिकता क्या है?`,
        `${first} ਵਿੱਚੋਂ ਪਾਸ ਹੋਏ ${candidate ? "ਉਮੀਦਵਾਰਾਂ" : "ਵਿਦਿਆਰਥੀਆਂ"} ਵਿੱਚੋਂ ਇੱਕ ਨੂੰ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣਦੇ ਹਾਂ। ਉਸ ਦੇ ${second} ਵਿੱਚੋਂ ਵੀ ਪਾਸ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
      );
  const steps = [
    committee
      ? t(
          `Only the ${kind} on the committee can be chosen. Count how many of them are women`,
          `चुनाव समिति के सिर्फ़ ${kind} सदस्यों में से होगा। गिनें कि इनमें कितनी महिलाएँ हैं`,
          `ਚੋਣ ਕਮੇਟੀ ਦੇ ਸਿਰਫ਼ ${kind} ਮੈਂਬਰਾਂ ਵਿੱਚੋਂ ਹੋਵੇਗੀ। ਗਿਣੋ ਕਿ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੀਆਂ ਔਰਤਾਂ ਹਨ`,
        )
      : t(
          `Start with the ${group} who passed ${first}. Count how many of them also passed ${second}`,
          `पहले ${first} में पास हुए ${group} गिनें। फिर देखें कि इनमें से कितने ${second} में भी पास हुए`,
          `ਪਹਿਲਾਂ ${first} ਵਿੱਚੋਂ ਪਾਸ ਹੋਏ ${group} ਗਿਣੋ। ਫਿਰ ਦੇਖੋ ਕਿ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ${second} ਵਿੱਚੋਂ ਵੀ ਪਾਸ ਹੋਏ`,
        ),
  ];
  if (table)
    steps.push(
      committee
        ? t(
            "Leave out the junior members to find how many senior members there are",
            "वरिष्ठ सदस्यों की गिनती के लिए कनिष्ठ सदस्यों को घटाएँ",
            "ਸੀਨੀਅਰ ਮੈਂਬਰ ਗਿਣਨ ਲਈ ਜੂਨੀਅਰ ਮੈਂਬਰ ਘਟਾਓ",
          )
        : t(
            `Subtract the number who failed ${first} from the total to find how many passed`,
            `पास होने वालों की गिनती के लिए कुल में से असफल लोगों को घटाएँ`,
            `ਪਾਸ ਹੋਣ ਵਾਲੇ ਗਿਣਨ ਲਈ ਕੁੱਲ ਵਿੱਚੋਂ ਫੇਲ੍ਹ ਹੋਣ ਵਾਲੇ ਘਟਾਓ`,
          ),
    );
  steps.push(
    t("Number of people we can choose from", "जिनमें से चुन सकते हैं उनकी गिनती", "ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ਚੁਣ ਸਕਦੇ ਹਾਂ ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ") +
      " = " +
      (table ? `${all} - ${outside} = ` : "") +
      count,
    committee
      ? t(
          `Of these ${count} members, ${both} are women`,
          `इन ${count} सदस्यों में ${both} महिलाएँ हैं`,
          `ਇਨ੍ਹਾਂ ${count} ਮੈਂਬਰਾਂ ਵਿੱਚੋਂ ${both} ਔਰਤਾਂ ਹਨ`,
        )
      : t(
          `Of these ${count} ${group}, ${both} also passed ${second}`,
          `इन ${count} में से ${both} ${second} में भी पास हुए`,
          `ਇਨ੍ਹਾਂ ${count} ਵਿੱਚੋਂ ${both} ${second} ਵਿੱਚੋਂ ਵੀ ਪਾਸ ਹੋਏ`,
        ),
    probability(both, count),
  );
  return finish(info + " " + ask, event, steps);
}
