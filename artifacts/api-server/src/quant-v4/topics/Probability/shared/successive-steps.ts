import { selectionObjects } from "./selection-steps";
import { rational, rationalText } from "./rational";
import { randomInt, pickRandom } from "./random";
import type { ProbabilityTaskRegistryEntry } from "./types";

export function drawFamily(mode: string) {
  switch (mode) {
    case "findWithReplacementProbability":
    case "findSuccessiveIndependentProbability":
      return "repeat";
    case "findWithoutReplacementProbability":
    case "findSuccessiveDependentProbability":
      return "twoRed";
    case "findOrderedDrawSequenceProbability":
      return "ordered";
    case "findDifferentTypesInSuccessiveDraws":
      return "different";
    case "findSameTypeInSuccessiveDraws":
      return "same";
    case "findAtLeastOneAcrossIndependentStages":
      return "atLeast";
    default:
      throw new Error("Unknown successive draw mode " + mode);
  }
}

function series(id: string) {
  return Math.floor((Number(id.slice(-3)) - 501) / 8);
}
export function drawParameters(entry: ProbabilityTaskRegistryEntry, random: () => number) {
  const first = 5 + 3 * series(entry.qlId);
  const red = randomInt(random, first, first + 2);
  const blue = pickRandom(
    random,
    [6, 7, 8, 9, 10, 11, 12, 13].filter((x) => x !== red),
  );
  return {
    red,
    blue,
    total: red + blue,
    draws: 2,
    firstColour: "red",
    secondColour: drawFamily(entry.solveMode) === "ordered" ? "blue" : "red",
  };
}

export function drawLesson(
  id: string,
  mode: string,
  p: Readonly<Record<string, unknown>>,
  language: "en" | "hi" | "pa",
) {
  const t = (en: string, hi: string, pa: string) => (language === "hi" ? hi : language === "pa" ? pa : en);
  const family = drawFamily(mode),
    replace = family === "repeat" || family === "atLeast";
  const { box, one, items, hi, pa } = selectionObjects(id);
  const [container, hBox, pBox, hOne, pOne] = (
    {
      marble: ["jar", "जार", "ਜਾਰ", "कंचा", "ਕੰਚਾ"],
      pen: ["box", "डिब्बे", "ਡੱਬੇ", "पेन", "ਪੈਨ"],
      stone: ["pouch", "पाउच", "ਪਾਊਚ", "पत्थर", "ਪੱਥਰ"],
      ball: ["bag", "थैले", "ਥੈਲੇ", "गेंद", "ਗੇਂਦ"],
    } as const
  )[one as "marble" | "pen" | "stone" | "ball"];
  const ball = one === "ball",
    r = Number(p.red),
    b = Number(p.blue),
    n = r + b,
    m = replace ? n : n - 1,
    total = n * m;
  const intro = t(
    `${box} contains ${r} red and ${b} blue ${items}. `,
    `एक ${hBox} में ${r} लाल और ${b} ${ball ? "नीली" : "नीले"} ${hi} हैं। `,
    `ਇੱਕ ${pBox} ਵਿੱਚ ${r} ਲਾਲ ਅਤੇ ${b} ${ball ? "ਨੀਲੀਆਂ" : "ਨੀਲੇ"} ${pa} ਹਨ। `,
  );
  const rule = replace
    ? [
        `A ${one} is drawn at random and put back in the ${container}. A second ${one} is then drawn at random.`,
        `Two ${items} are drawn at random, one at a time, with replacement.`,
        `Two ${items} are picked at random, one at a time. The first ${one} is put back before the second draw.`,
      ]
    : [
        `Two ${items} are drawn at random, one after the other, without replacement.`,
        `One ${one} is picked at random and set aside. A second is picked from the remaining ${items}.`,
        `A ${one} is drawn at random. A second is drawn without putting the first back.`,
      ];
  const action = t(
    rule[series(id)]!,
    replace
      ? `बिना देखे एक ${hOne} चुनते हैं। उसे वापस रखकर फिर से एक ${hOne} चुनते हैं।`
      : `बिना देखे एक ${hOne} चुनते हैं। उसे वापस रखे बिना दूसरी बार एक और ${hOne} चुनते हैं।`,
    replace
      ? `ਬਿਨਾਂ ਦੇਖੇ ਇੱਕ ${pOne} ਚੁਣਦੇ ਹਾਂ। ਉਸ ਨੂੰ ਵਾਪਸ ਰੱਖ ਕੇ ਫਿਰ ਇੱਕ ${pOne} ਚੁਣਦੇ ਹਾਂ।`
      : `ਬਿਨਾਂ ਦੇਖੇ ਇੱਕ ${pOne} ਚੁਣਦੇ ਹਾਂ। ਉਸ ਨੂੰ ਬਿਨਾਂ ਵਾਪਸ ਰੱਖੇ ਇੱਕ ਹੋਰ ${pOne} ਚੁਣਦੇ ਹਾਂ।`,
  );
  const event =
    family === "ordered"
      ? t(
          "the first marble is red and the second is blue",
          "पहला कंचा लाल और दूसरा नीला हो",
          "ਪਹਿਲਾ ਕੰਚਾ ਲਾਲ ਤੇ ਦੂਜਾ ਨੀਲਾ ਹੋਵੇ",
        )
      : family === "same"
        ? t("both pens have the same colour", "दोनों पेन एक ही रंग के हों", "ਦੋਵੇਂ ਪੈਨ ਇੱਕੋ ਰੰਗ ਦੇ ਹੋਣ")
        : family === "different"
          ? t("the two stones are different colours", "दोनों पत्थर अलग-अलग रंग के हों", "ਦੋਵੇਂ ਪੱਥਰ ਵੱਖ-ਵੱਖ ਰੰਗਾਂ ਦੇ ਹੋਣ")
          : family === "atLeast"
            ? t("a red ball is drawn at least once", "कम से कम एक बार लाल गेंद निकले", "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਾਰ ਲਾਲ ਗੇਂਦ ਨਿਕਲੇ")
            : t(
                replace ? `a red ${one} is drawn both times` : `both ${items} are red`,
                `दोनों बार लाल ${hOne} निकले`,
                `ਦੋਵੇਂ ਵਾਰ ਲਾਲ ${pOne} ਨਿਕਲੇ`,
              );
  const stem =
    intro +
    action +
    t(` What is the probability that ${event}?`, ` क्या प्रायिकता है कि ${event}?`, ` ਕੀ ਸੰਭਾਵਨਾ ਹੈ ਕਿ ${event}?`);
  const method = replace
    ? t(
        `The first ${one} is replaced in the ${container}. Both draws therefore start with the same ${n} ${items}`,
        `पहली बार ${hOne} चुनकर उसे उसी ${hBox} में वापस रखते हैं। इसलिए दोनों बार कुल ${n} ${hi} हैं`,
        `ਪਹਿਲੀ ਵਾਰ ${pOne} ਚੁਣ ਕੇ ਉਸ ਨੂੰ ਉਸੇ ${pBox} ਵਿੱਚ ਵਾਪਸ ਰੱਖ ਕੇ ਦੂਜੀ ਵਾਰ ਚੁਣਦੇ ਹਾਂ। ਇਸ ਲਈ ਦੋਵੇਂ ਵਾਰ ਕੁੱਲ ${n} ${pa} ਹਨ`,
      )
    : t(
        `The first ${one} is kept out. Without replacement, the second draw has one fewer ${one} to choose from`,
        `पहली बार ${hOne} चुनकर अलग रख देते हैं। इसलिए दूसरी बार एक ${hOne} कम है`,
        `ਪਹਿਲੀ ਵਾਰ ${pOne} ਚੁਣ ਕੇ ਵੱਖ ਰੱਖਦੇ ਹਾਂ। ਇਸ ਲਈ ਦੂਜੀ ਵਾਰ ਇੱਕ ${pOne} ਘੱਟ ਹੈ`,
      );
  const steps = [method, t(`Total ${items}`, `कुल ${hi}`, `ਕੁੱਲ ${pa}`) + ` = ${r} + ${b} = ${n}`];
  if (!replace) steps.push(t("Left for the second draw", "दूसरी बार बचे", "ਦੂਜੀ ਵਾਰ ਬਾਕੀ") + ` = ${n} - 1 = ${m}`);
  function route(a: number, c: number, label: string) {
    steps.push(`P(${label}) = ${a}/${n} × ${c}/${m} = ${a * c}/${total}`);
    return a * c;
  }
  let hits: number;
  if (family === "same") {
    steps.push(
      t(
        `Both pens can be red or both can be blue. After a red pen, ${r - 1} red pens remain. After a blue pen, ${b - 1} blue pens remain`,
        `दोनों पेन लाल या दोनों नीले हो सकते हैं। एक लाल निकालने पर ${r - 1} लाल बचते हैं। एक नीला निकालने पर ${b - 1} नीले बचते हैं`,
        `ਦੋਵੇਂ ਪੈਨ ਲਾਲ ਜਾਂ ਦੋਵੇਂ ਨੀਲੇ ਹੋ ਸਕਦੇ ਹਨ। ਇੱਕ ਲਾਲ ਕੱਢਣ ਮਗਰੋਂ ${r - 1} ਲਾਲ ਬਚਦੇ ਹਨ। ਇੱਕ ਨੀਲਾ ਕੱਢਣ ਮਗਰੋਂ ${b - 1} ਨੀਲੇ ਬਚਦੇ ਹਨ`,
      ),
    );
  } else if (family === "different") {
    steps.push(
      t(
        `Either colour can come first. A red stone leaves all ${b} blue stones. A blue stone leaves all ${r} red stones`,
        `कोई भी रंग पहले आ सकता है। लाल निकालने पर सभी ${b} नीले बचते हैं। नीला निकालने पर सभी ${r} लाल बचते हैं`,
        `ਕੋਈ ਵੀ ਰੰਗ ਪਹਿਲਾਂ ਆ ਸਕਦਾ ਹੈ। ਲਾਲ ਕੱਢਣ ਮਗਰੋਂ ਸਾਰੇ ${b} ਨੀਲੇ ਬਚਦੇ ਹਨ। ਨੀਲਾ ਕੱਢਣ ਮਗਰੋਂ ਸਾਰੇ ${r} ਲਾਲ ਬਚਦੇ ਹਨ`,
      ),
    );
  }
  if (family === "same" || family === "different") {
    const same = family === "same";
    const x = route(r, same ? r - 1 : b, same ? "red-red" : "red-blue");
    const y = route(b, same ? b - 1 : r, same ? "blue-blue" : "blue-red");
    hits = x + y;
    steps.push(
      t(
        "Both cases work, so add their probabilities",
        "दोनों में से कोई भी जोड़ी चलेगी, इसलिए दोनों प्रायिकताएँ जोड़ें",
        "ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਜੋੜੀ ਠੀਕ ਹੈ, ਇਸ ਲਈ ਦੋਵੇਂ ਸੰਭਾਵਨਾਵਾਂ ਜੋੜੋ",
      ) + ` — ${x}/${total} + ${y}/${total} = ${hits}/${total}`,
    );
  } else if (family === "atLeast") {
    steps.push(
      t(
        `The only way to get no red ball is to draw blue twice. There are ${b} blue balls each time`,
        `लाल गेंद तभी नहीं निकलेगी जब दोनों बार नीली निकले। हर बार ${b} नीली गेंदें हैं`,
        `ਲਾਲ ਗੇਂਦ ਤਾਂ ਹੀ ਨਹੀਂ ਨਿਕਲੇਗੀ ਜੇ ਦੋਵੇਂ ਵਾਰ ਨੀਲੀ ਨਿਕਲੇ। ਹਰ ਵਾਰ ${b} ਨੀਲੀਆਂ ਗੇਂਦਾਂ ਹਨ`,
      ),
    );
    const miss = route(b, b, "blue-blue");
    hits = total - miss;
    steps.push(
      t(
        "Subtract this chance from 1 to include every draw with at least one red ball",
        "कम से कम एक लाल गेंद की प्रायिकता पाने के लिए इसे 1 से घटाएँ",
        "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਲਾਲ ਗੇਂਦ ਦੀ ਸੰਭਾਵਨਾ ਲਈ ਇਸ ਨੂੰ 1 ਵਿੱਚੋਂ ਘਟਾਓ",
      ) + ` — 1 - ${miss}/${total} = ${hits}/${total}`,
    );
  } else {
    const ordered = family === "ordered",
      second = ordered ? b : replace ? r : r - 1;
    steps.push(t("Red on the first draw", "पहली बार लाल", "ਪਹਿਲੀ ਵਾਰ ਲਾਲ") + ` = ${r}/${n}`);
    steps.push(
      (ordered
        ? t(
            `Taking a red marble leaves all ${b} blue marbles. The chance of blue next is `,
            `लाल कंचा निकालने पर सभी ${b} नीले बचे। अब नीले की प्रायिकता = `,
            `ਲਾਲ ਕੰਚਾ ਕੱਢਣ ਮਗਰੋਂ ਸਾਰੇ ${b} ਨੀਲੇ ਬਚੇ। ਹੁਣ ਨੀਲੇ ਦੀ ਸੰਭਾਵਨਾ = `,
          )
        : replace
          ? t(
              `There are still ${r} red ${items}, so the chance of red again is `,
              `फिर से ${r} लाल हैं। दूसरी बार लाल की प्रायिकता = `,
              `ਫਿਰ ${r} ਲਾਲ ਹਨ। ਦੂਜੀ ਵਾਰ ਲਾਲ ਦੀ ਸੰਭਾਵਨਾ = `,
            )
          : t(
              `After taking one red ${one}, ${r} - 1 = ${second} red ${items} remain. The chance of red next is `,
              `एक लाल निकालने पर ${r} - 1 = ${second} लाल बचे। अब लाल की प्रायिकता = `,
              `ਇੱਕ ਲਾਲ ਕੱਢਣ ਮਗਰੋਂ ${r} - 1 = ${second} ਲਾਲ ਬਚੇ। ਹੁਣ ਲਾਲ ਦੀ ਸੰਭਾਵਨਾ = `,
            )) + `${second}/${m}`,
    );
    hits = r * second;
    steps.push(
      t(
        "We need both results, so multiply the two probabilities",
        "दोनों परिणाम चाहिए, इसलिए दोनों प्रायिकताओं का गुणा करें",
        "ਦੋਵੇਂ ਪਰਿਣਾਮ ਚਾਹੀਦੇ ਹਨ, ਇਸ ਲਈ ਦੋਵੇਂ ਸੰਭਾਵਨਾਵਾਂ ਦਾ ਗੁਣਾ ਕਰੋ",
      ) + ` — ${r}/${n} × ${second}/${m} = ${hits}/${total}`,
    );
  }
  const reduced = rationalText(rational(hits, total));
  if (reduced !== hits + "/" + total)
    steps.push(
      t("Divide the top and bottom by ", "ऊपर और नीचे दोनों को ", "ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਦੋਵਾਂ ਨੂੰ ") +
        total / Number(rational(hits, total).denominator) +
        t("", " से भाग दें", " ਨਾਲ ਭਾਗ ਦਿਓ") +
        ` — ${hits}/${total} = ${reduced}`,
    );
  return { stem, event, lines: steps.map((s) => s + t(".", "।", "।")) };
}
