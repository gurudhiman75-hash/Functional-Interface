import { PROBABILITY_NATIVE_TERMS as terms } from "../native-language-primitives";
import { combinationCount } from "./combinatorial-counter";
import { rational, rationalText } from "./rational";
import { randomInt, pickRandom } from "./random";
import type { ProbabilityTaskRegistryEntry } from "./types";

export function selectionParameters(entry: ProbabilityTaskRegistryEntry, random: () => number) {
  const id = Number(entry.qlId.slice(-3));
  const single = ["findSingleDrawColourProbability", "findMissingObjectCountFromProbability"].includes(
    entry.solveMode,
  );
  const draw = single ? 1 : [403, 406, 410, 413, 420, 424].includes(id) ? 3 : 2;
  // Separate ranges prevent identical examples within a full chapter batch.
  const ranges: Record<number, number[]> = {
    401: [3, 5],
    409: [6, 8],
    417: [9, 11],
    425: [12, 14],
    402: [3, 6],
    418: [7, 10],
    426: [11, 14],
    404: [3, 5],
    408: [6, 8],
    412: [9, 11],
    416: [12, 14],
    405: [3, 7],
    421: [8, 12],
    411: [3, 7],
    419: [8, 12],
    414: [3, 7],
    422: [8, 12],
  };
  const [lo = 4, hi = 10] = ranges[id] ?? [];
  let red = randomInt(random, lo, hi);
  let blue = pickRandom(
    random,
    [4, 5, 6, 7, 8, 9, 10, 11].filter((n) => n !== red),
  );
  if (entry.solveMode === "findMissingObjectCountFromProbability") {
    // Use a reduced fraction so the numerator alone is not the answer.
    const scale = id === 407 ? 2 : id === 415 ? 3 : 4;
    const [a, b] = pickRandom(random, [
      [2, 3],
      [3, 2],
      [2, 5],
      [3, 4],
      [4, 3],
      [3, 5],
      [5, 3],
      [4, 5],
      [5, 4],
      [5, 6],
      [6, 5],
      [5, 7],
    ] as const);
    red = a * scale;
    blue = b * scale;
  }
  return {
    red,
    blue,
    total: red + blue,
    draw,
    targetColour: "red",
    secondaryColour: "blue",
    exactRed: id === 420 ? 2 : 1,
  };
}

export function selectionObjects(qlId: string) {
  return [
    { box: "A bag", items: "balls", one: "ball", hi: "गेंदें", pa: "ਗੇਂਦਾਂ", hiBox: "थैले", paBox: "ਥੈਲੇ" },
    { box: "A jar", items: "marbles", one: "marble", hi: "कंचे", pa: "ਕੰਚੇ", hiBox: "जार", paBox: "ਜਾਰ" },
    { box: "A box", items: "pens", one: "pen", hi: "पेन", pa: "ਪੈਨ", hiBox: "डिब्बे", paBox: "ਡੱਬੇ" },
    { box: "A pouch", items: "stones", one: "stone", hi: "पत्थर", pa: "ਪੱਥਰ", hiBox: "थैली", paBox: "ਥੈਲੀ" },
  ][Number(qlId.slice(-3)) % 4]!;
}

export function selectionLesson(
  qlId: string,
  mode: string,
  p: Readonly<Record<string, unknown>>,
  language: "en" | "hi" | "pa",
) {
  const t = (en: string, hi: string, pa: string) => (language === "hi" ? hi : language === "pa" ? pa : en);
  const { box, items, one, hi, pa, hiBox, paBox } = selectionObjects(qlId);
  const r = Number(p.red),
    b = Number(p.blue),
    n = r + b,
    d = Number(p.draw),
    k = Number(p.exactRed);
  const end = t(".", "।", "।");
  const finish = (stem: string, event: string, steps: string[]) => ({
    stem,
    event,
    lines: steps.map((x) => x + end),
  });
  const prob = (hits: number, total: number) => {
    const raw = hits + "/" + total,
      reduced = rationalText(rational(hits, total));
    return (
      t("Probability", "प्रायिकता", terms.PROBABILITY.pa) + " = " + raw + (raw === reduced ? "" : " = " + reduced)
    );
  };
  if (mode === "findMissingObjectCountFromProbability") {
    const f = rational(r, n),
      fraction = rationalText(f),
      a = Number(f.numerator),
      den = Number(f.denominator),
      part = n / den;
    const stem = t(
      `${box} contains ${n} ${items}. The probability of picking a red ${one} at random is ${fraction}. How many ${items} are red?`,
      `एक ${hiBox} में ${n} ${hi} हैं। बिना देखे एक पत्थर चुनने पर उसके लाल होने की प्रायिकता ${fraction} है। कितने पत्थर लाल हैं?`,
      `ਇੱਕ ${paBox} ਵਿੱਚ ${n} ${pa} ਹਨ। ਬਿਨਾਂ ਦੇਖੇ ਇੱਕ ਪੱਥਰ ਚੁਣਨ 'ਤੇ ਉਸ ਦੇ ਲਾਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${fraction} ਹੈ। ਕਿੰਨੇ ਪੱਥਰ ਲਾਲ ਹਨ?`,
    );
    return finish(stem, t("number of red stones", "लाल पत्थरों की संख्या", "ਲਾਲ ਪੱਥਰਾਂ ਦੀ ਗਿਣਤੀ"), [
      t(
        `The fraction ${fraction} tells us that the red stones make up ${a} of ${den} equal parts`,
        `${fraction} का मतलब है कि ${den} बराबर हिस्सों में से ${a} हिस्से लाल पत्थरों के हैं`,
        `${fraction} ਦਾ ਮਤਲਬ ਹੈ ਕਿ ${den} ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚੋਂ ${a} ਹਿੱਸੇ ਲਾਲ ਪੱਥਰਾਂ ਦੇ ਹਨ`,
      ) + t(". Multiply the number of stones in one part by the number of red parts", "। पहले एक हिस्से में पत्थर गिनें, फिर लाल पत्थरों वाले हिस्सों की गिनती से गुणा करें", "। ਪਹਿਲਾਂ ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ ਪੱਥਰ ਗਿਣੋ, ਫਿਰ ਲਾਲ ਪੱਥਰਾਂ ਵਾਲੇ ਹਿੱਸਿਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ"),
      t(
        `Divide the ${n} ${items} into ${den} equal groups`,
        `${n} पत्थरों को ${den} बराबर हिस्सों में बाँटें`,
        `${n} ਪੱਥਰਾਂ ਨੂੰ ${den} ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡੋ`,
      ),
      t("Stones in each group", "हर हिस्से में पत्थर", "ਹਰ ਹਿੱਸੇ ਵਿੱਚ ਪੱਥਰ") + ` = ${n} ÷ ${den} = ${part}`,
      t(
        `Multiply the number in one group by ${a} to find the red stones`,
        `लाल पत्थरों के ${a} हिस्से हैं`,
        `ਲਾਲ ਪੱਥਰਾਂ ਦੇ ${a} ਹਿੱਸੇ ਹਨ`,
      ) + ` — ${a} × ${part} = ${r}`,
    ]);
  }
  const balls = one === "ball";
  const intro = t(
    `${box} contains ${r} red and ${b} blue ${items}. `,
    `एक ${hiBox} में ${r} लाल और ${b} ${balls ? "नीली" : "नीले"} ${hi} हैं। `,
    `ਇੱਕ ${paBox} ਵਿੱਚ ${r} ਲਾਲ ਅਤੇ ${b} ${balls ? "ਨੀਲੀਆਂ" : "ਨੀਲੇ"} ${pa} ਹਨ। `,
  );
  const sum = t(`Total ${items}`, `कुल ${hi}`, `ਕੁੱਲ ${pa}`) + ` = ${r} + ${b} = ${n}`;
  if (d === 1) {
    const stem =
      intro +
      t(
        `One ${one} is picked at random. What is the probability that it is red?`,
        "बिना देखे एक कंचा चुना जाता है। उसके लाल होने की प्रायिकता क्या है?",
        "ਬਿਨਾਂ ਦੇਖੇ ਇੱਕ ਕੰਚਾ ਚੁਣਿਆ ਜਾਂਦਾ ਹੈ। ਉਸ ਦੇ ਲਾਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?",
      );
    return finish(stem, t("a red marble", "लाल कंचा", "ਲਾਲ ਕੰਚਾ"), [
      t(
        "Each marble has the same chance of being picked",
        "हर कंचे के चुने जाने की संभावना बराबर है",
        "ਹਰ ਕੰਚੇ ਦੇ ਚੁਣੇ ਜਾਣ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ",
      ) + t(". Divide the number of red marbles by the total number of marbles", "। लाल कंचों की संख्या को कुल कंचों की संख्या से भाग दें", "। ਲਾਲ ਕੰਚਿਆਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਕੁੱਲ ਕੰਚਿਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ"),
      sum,
      t(`Of these ${n} marbles, ${r} are red`, `इन ${n} कंचों में से ${r} लाल हैं`, `ਇਨ੍ਹਾਂ ${n} ਕੰਚਿਆਂ ਵਿੱਚੋਂ ${r} ਲਾਲ ਹਨ`),
      prob(r, n),
    ]);
  }
  const same = mode === "findSimultaneousSameTypeProbability",
    different = mode === "findSimultaneousDifferentTypeProbability";
  const none = mode === "findNoObjectOfTypeProbability",
    atLeast = mode === "findAtLeastOneObjectOfType";
  const event = same
    ? t(
        d === 2 ? "both pens are the same colour" : "all three pens are the same colour",
        "चुने गए सभी पेन एक ही रंग के हों",
        "ਚੁਣੇ ਗਏ ਸਾਰੇ ਪੈਨ ਇੱਕੋ ਰੰਗ ਦੇ ਹੋਣ",
      )
    : different
      ? t(
          d === 2 ? "one stone is red and the other is blue" : "there is at least one stone of each colour",
          "हर रंग का कम से कम एक पत्थर हो",
          "ਹਰ ਰੰਗ ਦਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਪੱਥਰ ਹੋਵੇ",
        )
      : none
        ? d === 2 ? t("neither marble is red", "दोनों में से कोई भी कंचा लाल न हो", "ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਕੰਚਾ ਲਾਲ ਨਾ ਹੋਵੇ") : t("none of the three marbles is red", "तीनों में से कोई भी कंचा लाल न हो", "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਕੰਚਾ ਲਾਲ ਨਾ ਹੋਵੇ")
        : atLeast
          ? t("at least one pen is red", "कम से कम एक पेन लाल हो", "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਪੈਨ ਲਾਲ ਹੋਵੇ")
          : k === 2
            ? t("exactly two balls are red", "ठीक दो गेंदें लाल हों", "ਠੀਕ ਦੋ ਗੇਂਦਾਂ ਲਾਲ ਹੋਣ")
            : t("exactly one ball is red", "ठीक एक गेंद लाल हो", "ਠੀਕ ਇੱਕ ਗੇਂਦ ਲਾਲ ਹੋਵੇ");
  const stem =
    intro +
    t(
      `${d === 2 ? "Two" : "Three"} ${items} are picked at random without replacement. What is the probability that ${event}?`,
      `बिना देखे ${d} ${hi} ${balls ? "चुनी जाती हैं। चुनी हुई गेंद वापस नहीं रखी जाती" : "चुने जाते हैं। चुना हुआ " + (one === "marble" ? "कंचा" : one === "pen" ? "पेन" : "पत्थर") + " वापस नहीं रखा जाता"}। क्या प्रायिकता है कि ${event}?`,
      `${d} ${pa} ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਬਿਨਾਂ ਵਾਪਸ ਰੱਖੇ ${balls ? "ਚੁਣੀਆਂ ਜਾਂਦੀਆਂ ਹਨ" : "ਚੁਣੇ ਜਾਂਦੇ ਹਨ"}। ਕੀ ਸੰਭਾਵਨਾ ਹੈ ਕਿ ${event}?`,
    );
  const choose = (m: number, j: number) => Number(combinationCount(m, j));
  const calc = (m: number, j: number) => {
    const product = Array.from({ length: j }, (_, i) => m - i).join(" × ");
    return `C(${m},${j}) = (${product}) ÷ ${j === 2 ? 2 : 6} = ${choose(m, j)}`;
  };
  const total = choose(n, d),
    red = choose(r, d),
    blue = choose(b, d);
  const steps = [
    d === 2
      ? t(
          `Picking the same two ${items} in reverse order gives the same pair. Divide by 2 to count each pair once`,
          "दोनों को उलटे क्रम में चुनने पर भी जोड़ी वही रहती है। हर जोड़ी को एक बार गिनने के लिए 2 से भाग दें",
          "ਦੋਵਾਂ ਨੂੰ ਉਲਟੇ ਕ੍ਰਮ ਵਿੱਚ ਚੁਣਨ ਨਾਲ ਵੀ ਜੋੜੀ ਉਹੀ ਰਹਿੰਦੀ ਹੈ। ਹਰ ਜੋੜੀ ਨੂੰ ਇੱਕ ਵਾਰ ਗਿਣਨ ਲਈ 2 ਨਾਲ ਭਾਗ ਦਿਓ",
        )
      : t(
          `The same three ${items} can be picked in 3 × 2 × 1 = 6 orders. Divide by 6 to count each group once`,
          "एक ही समूह को 3 × 2 × 1 = 6 क्रम में चुन सकते हैं। हर समूह को एक बार गिनने के लिए 6 से भाग दें",
          "ਇੱਕੋ ਸਮੂਹ ਨੂੰ 3 × 2 × 1 = 6 ਕ੍ਰਮਾਂ ਵਿੱਚ ਚੁਣ ਸਕਦੇ ਹਾਂ। ਹਰ ਸਮੂਹ ਨੂੰ ਇੱਕ ਵਾਰ ਗਿਣਨ ਲਈ 6 ਨਾਲ ਭਾਗ ਦਿਓ",
        ),
    sum,
    t(`Ways to choose ${d} from ${n}`, `${n} में से ${d} चुनने के तरीके`, `${n} ਵਿੱਚੋਂ ${d} ਚੁਣਨ ਦੇ ਤਰੀਕੇ`) +
      " — " +
      calc(n, d),
  ];
  let hits: number;
  if (same || (different && d === 3)) {
    steps.push(
      t("All red", "सभी लाल", "ਸਾਰੇ ਲਾਲ") + " — " + calc(r, d),
      t("All blue", "सभी नीले", "ਸਾਰੇ ਨੀਲੇ") + " — " + calc(b, d),
    );
    if (same) {
      hits = red + blue;
      steps.push(
        t(
          "Add the all-red and all-blue groups to get the number of same-colour groups",
          "दोनों में से कोई भी रंग चलेगा, इसलिए दोनों गिनतियाँ जोड़ें",
          "ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਰੰਗ ਚੱਲੇਗਾ, ਇਸ ਲਈ ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਜੋੜੋ",
        ) + ` — ${red} + ${blue} = ${hits}`,
      );
    } else {
      hits = total - red - blue;
      steps.push(
        t(
          "Subtract all the groups of just red stones and all the groups of just blue stones. The rest have both colours",
          "सिर्फ लाल या सिर्फ नीले पत्थरों वाले समूह हटा दें। बाकी हर समूह में दोनों रंग हैं",
          "ਸਿਰਫ਼ ਲਾਲ ਜਾਂ ਸਿਰਫ਼ ਨੀਲੇ ਪੱਥਰਾਂ ਵਾਲੇ ਸਮੂਹ ਹਟਾ ਦਿਓ। ਬਾਕੀ ਹਰ ਸਮੂਹ ਵਿੱਚ ਦੋਵੇਂ ਰੰਗ ਹਨ",
        ) + ` — ${total} - ${red} - ${blue} = ${hits}`,
      );
    }
  } else if (none || atLeast) {
    hits = atLeast ? total - blue : blue;
    steps.push(
      t("If none are red, all must be blue", "अगर कोई लाल नहीं है तो सभी नीले हैं", "ਜੇ ਕੋਈ ਵੀ ਲਾਲ ਨਹੀਂ ਤਾਂ ਸਾਰੇ ਨੀਲੇ ਹਨ") +
        " — " +
        calc(b, d),
    );
    if (atLeast)
      steps.push(
        t(
          "Leave out the all-blue groups. Every group left has at least one red pen",
          "सभी पेन नीले हों तो वह समूह हटा दें। बाकी हर समूह में कम से कम एक लाल पेन है",
          "ਸਾਰੇ ਪੈਨ ਨੀਲੇ ਹੋਣ ਤਾਂ ਉਹ ਸਮੂਹ ਹਟਾ ਦਿਓ। ਬਾਕੀ ਹਰ ਸਮੂਹ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਲਾਲ ਪੈਨ ਹੈ",
        ) + ` — ${total} - ${blue} = ${hits}`,
      );
  } else if (d === 2) {
    hits = r * b;
    steps.push(
      t(
        `We need one of each colour. Each of the ${r} red ${items} can go with any of the ${b} blue ${items}`,
        `${balls ? "एक लाल और एक नीली गेंद चाहिए।" : "एक लाल और एक नीला पत्थर चाहिए।"} ${r} में से हर एक के साथ ${b} में से किसी एक को चुन सकते हैं`,
        `${balls ? "ਇੱਕ ਲਾਲ ਤੇ ਇੱਕ ਨੀਲੀ ਗੇਂਦ ਲੈਣੀ ਹੈ।" : "ਇੱਕ ਲਾਲ ਤੇ ਇੱਕ ਨੀਲਾ ਪੱਥਰ ਲੈਣਾ ਹੈ।"} ${r} ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਨਾਲ ${b} ਵਿੱਚੋਂ ਕੋਈ ਇੱਕ ਚੁਣ ਸਕਦੇ ਹਾਂ`,
      ),
      t("Pairs with one of each colour", "दोनों रंगों वाली जोड़ियाँ", "ਦੋਵੇਂ ਰੰਗਾਂ ਵਾਲੀਆਂ ਜੋੜੀਆਂ") + ` = ${r} × ${b} = ${hits}`,
    );
  } else {
    const pair = k === 2 ? r : b,
      single = n - pair;
    hits = choose(pair, 2) * single;
    steps.push(
      k === 2
        ? t(
            "Exactly two red balls means the third must be blue. Choose the red pair first",
            "दो गेंदें लाल हैं तो तीसरी नीली होगी। पहले लाल जोड़ी चुनें",
            "ਦੋ ਗੇਂਦਾਂ ਲਾਲ ਹਨ ਤਾਂ ਤੀਜੀ ਨੀਲੀ ਹੋਵੇਗੀ। ਪਹਿਲਾਂ ਲਾਲ ਜੋੜੀ ਚੁਣੋ",
          )
        : t(
            "With exactly one red ball, the other two must be blue. Choose the blue pair first",
            "एक गेंद लाल है तो बाकी दोनों नीली होंगी। पहले नीली जोड़ी चुनें",
            "ਇੱਕ ਗੇਂਦ ਲਾਲ ਹੈ ਤਾਂ ਬਾਕੀ ਦੋਵੇਂ ਨੀਲੀਆਂ ਹੋਣਗੀਆਂ। ਪਹਿਲਾਂ ਨੀਲੀ ਜੋੜੀ ਚੁਣੋ",
          ),
    );
    steps.push(
      t(
        "Each pair can be picked in either order",
        "हर जोड़ी को दो क्रम में चुन सकते हैं",
        "ਹਰ ਜੋੜੀ ਨੂੰ ਦੋ ਕ੍ਰਮਾਂ ਵਿੱਚ ਚੁਣ ਸਕਦੇ ਹਾਂ",
      ) +
        " — " +
        calc(pair, 2),
    );
    steps.push(
      t(
        `For each pair, choose one of the ${single} ${k === 2 ? "blue" : "red"} balls`,
        `हर जोड़ी के साथ ${single} ${k === 2 ? "नीली" : "लाल"} गेंदों में से एक चुनें`,
        `ਹਰ ਜੋੜੀ ਨਾਲ ${single} ${k === 2 ? "ਨੀਲੀਆਂ" : "ਲਾਲ"} ਗੇਂਦਾਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣੋ`,
      ) + ` — ${choose(pair, 2)} × ${single} = ${hits}`,
    );
  }
  steps.push(prob(hits, total));
  return finish(stem, event, steps);
}
