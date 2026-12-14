import { rational, rationalText } from "./rational";
function choose(total: number, selected: number): number {
  if (selected < 0 || selected > total) return 0;
  let result = 1;
  const count = Math.min(selected, total - selected);
  for (let index = 1; index <= count; index += 1) {
    result = (result * (total - index + 1)) / index;
  }
  return Math.round(result);
}

function factorial(value: number): number {
  let result = 1;
  for (let current = 2; current <= value; current += 1) result *= current;
  return result;
}

function productText(values: number[]): string {
  return values.join(" × ");
}

function descendingProduct(start: number, count: number): number[] {
  return Array.from({ length: count }, (_, index) => start - index);
}

function plural(
  count: number,
  singular: string,
  pluralForm = `${singular}s`,
): string {
  return count === 1 ? singular : pluralForm;
}

function combinationExpansion(total: number, selected: number): string {
  const result = choose(total, selected);
  if (selected === 0 || selected === total)
    return `C(${total},${selected}) = 1.`;
  if (selected === 1 || selected === total - 1)
    return `C(${total},${selected}) = ${total}.`;

  const compactSelected = Math.min(selected, total - selected);
  const numerator = descendingProduct(total, compactSelected);
  const denominator = descendingProduct(compactSelected, compactSelected);
  return `C(${total},${selected}) = (${productText(numerator)})/(${productText(denominator)}) = ${result}.`;
}

function permutationExpansion(total: number, selected: number): string {
  const factors = descendingProduct(total, selected);
  const result = factors.reduce((product, value) => product * value, 1);
  return `${total}P${selected} = ${total}!/${total - selected}! = ${productText(factors)} = ${result}.`;
}

export function countingLesson(
  ql: string,
  p: Readonly<Record<string, unknown>>,
  lang: "en" | "hi" | "pa",
) {
  const id = Number(ql.slice(-3)),
    t = (en: string, hi: string, pa: string) => ({ en, hi, pa })[lang];
  const finish = (stem: string, event: string, steps: string[]) => ({
    stem,
    event,
    lines: steps.map((x) => x.replace(/\.$/, "") + t(".", "।", "।")),
  });
  const prob = (f: number, n: number) =>
    t("Probability", "प्रायिकता", "ਸੰਭਾਵਨਾ") +
    " = " +
    f +
    "/" +
    n +
    (rationalText(rational(f, n)) !== f + "/" + n
      ? " = " + rationalText(rational(f, n))
      : "");
  const m = Number(p.men),
    w = Number(p.women),
    n = m + w,
    r = Number(p.committeeSize),
    k = Number(p.requiredWomen);
  if (r) {
    const total = choose(n, r),
      allMen = choose(m, r),
      withWomen = total - allMen,
      a = choose(w, k),
      b = choose(m, r - k),
      f = a * b,
      fraction = rationalText(rational(f, total));
    const women = t(
        `${k} ${plural(k, "woman", "women")}`,
        k === 1 ? "1 महिला" : k + " महिलाएँ",
        k === 1 ? "1 ਔਰਤ" : k + " ਔਰਤਾਂ",
      ),
      men = t(
        `${r - k} ${plural(r - k, "man", "men")}`,
        r - k + " पुरुष",
        r - k + " ਆਦਮੀ",
      );
    const intro = t(
      (
        {
          701: `A group of ${m} men and ${w} women chooses a committee of ${r} at random.`,
          702: `A committee of ${r} is chosen at random from ${m} men and ${w} women.`,
          707: `A group has ${m} men and ${w} women. A committee of ${r} is chosen at random.`,
          708: `A committee of ${r} is chosen at random from ${m} men and ${w} women.`,
          709: `A committee needs ${r} members. They are chosen at random from ${m} men and ${w} women.`,
          710: `There are ${m} men and ${w} women in a group. A committee of ${r} is chosen at random from this group.`,
          715: `A club has ${m} men and ${w} women. It chooses ${r} members at random for a committee.`,
          716: `A club of ${m} men and ${w} women selects a committee of ${r} at random.`,
          717: `A club selects ${r} people at random from its ${m} men and ${w} women to form a committee.`,
          718: `A club chooses a committee of ${r} at random from ${m} men and ${w} women.`,
          723: `A committee of ${r} is chosen at random from ${m} men and ${w} women.`,
          724: `A group has ${m} men and ${w} women. A committee of ${r} is chosen at random from this group.`,
          725: `There are ${m} men and ${w} women on a list. A committee of ${r} is chosen at random from the list.`,
          726: `A committee needs ${r} members. The members are chosen at random from ${m} men and ${w} women.`,
        } as Record<number, string>
      )[id]!,
      `${m} पुरुषों और ${w} महिलाओं में से ${r} सदस्यों की एक समिति यादृच्छिक रूप से चुनी जाती है।`,
      `${m} ਆਦਮੀਆਂ ਅਤੇ ${w} ਔਰਤਾਂ ਵਿੱਚੋਂ ${r} ਮੈਂਬਰਾਂ ਦੀ ਇੱਕ ਕਮੇਟੀ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੁਣੀ ਜਾਂਦੀ ਹੈ।`,
    );
    const count = [
      t("Total people", "कुल लोग", "ਕੁੱਲ ਲੋਕ") + ` = ${m} + ${w} = ${n}`,
      t(
        `The same ${r} people can be listed in ${r}! = ${factorial(r)} different orders. Divide by ${factorial(r)} to count each committee once`,
        `उन्हीं ${r} लोगों के नाम ${r}! = ${factorial(r)} अलग-अलग क्रम में लिख सकते हैं। हर समिति को एक बार गिनने के लिए ${factorial(r)} से भाग दें`,
        `ਉਨ੍ਹਾਂ ਹੀ ${r} ਜਣਿਆਂ ਦੇ ਨਾਂ ${r}! = ${factorial(r)} ਵੱਖ-ਵੱਖ ਕ੍ਰਮਾਂ ਵਿੱਚ ਲਿਖ ਸਕਦੇ ਹਾਂ। ਹਰ ਕਮੇਟੀ ਨੂੰ ਇੱਕ ਵਾਰ ਗਿਣਨ ਲਈ ${factorial(r)} ਨਾਲ ਭਾਗ ਦਿਓ`,
      ),
      t("Total committees", "कुल समितियाँ", "ਕੁੱਲ ਕਮੇਟੀਆਂ") +
        " = " +
        combinationExpansion(n, r),
    ];
    if ([708, 716, 724].includes(id)) {
      const { numerator, denominator } = rational(f, total),
        num = Number(numerator),
        den = Number(denominator);
      return finish(
        intro +
          t(
            ` The probability that the committee includes exactly 1 woman is ${fraction}. How many different committees meet this requirement?`,
            ` समिति में ठीक 1 महिला होने की प्रायिकता ${fraction} है। ऐसी कितनी अलग-अलग समितियाँ बन सकती हैं?`,
            ` ਕਮੇਟੀ ਵਿੱਚ ਠੀਕ 1 ਔਰਤ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ${fraction} ਹੈ। ਅਜਿਹੀਆਂ ਕਿੰਨੀਆਂ ਵੱਖ-ਵੱਖ ਕਮੇਟੀਆਂ ਬਣ ਸਕਦੀਆਂ ਹਨ?`,
          ),
        t("exactly one woman", "ठीक एक महिला", "ਠੀਕ ਇੱਕ ਔਰਤ"),
        [
          t(
            `For every ${den} committees, ${num} ${num === 1 ? "has" : "have"} exactly one woman. Multiply the total number of committees by ${fraction}`,
            `हर ${den} समितियों में से ${num} में ठीक एक महिला है। इसलिए कुल समितियों की संख्या को ${fraction} से गुणा करें`,
            `ਹਰ ${den} ਕਮੇਟੀਆਂ ਵਿੱਚੋਂ ${num} ਵਿੱਚ ਠੀਕ ਇੱਕ ਔਰਤ ਹੈ। ਇਸ ਲਈ ਕੁੱਲ ਕਮੇਟੀਆਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ${fraction} ਨਾਲ ਗੁਣਾ ਕਰੋ`,
          ),
          ...count,
          t(
            "Given probability",
            "प्रश्न में दी गई प्रायिकता",
            "ਸਵਾਲ ਵਿੱਚ ਦਿੱਤੀ ਗਈ ਸੰਭਾਵਨਾ",
          ) +
            " = " +
            fraction,
          t(
            "Required committees",
            "ठीक एक महिला वाली समितियाँ",
            "ਠੀਕ ਇੱਕ ਔਰਤ ਵਾਲੀਆਂ ਕਮੇਟੀਆਂ",
          ) + ` = ${total} × ${fraction} = (${total} ÷ ${den}) × ${num} = ${f}`,
        ],
      );
    }
    if ([707, 715, 723].includes(id))
      return finish(
        intro +
          t(
            " What is the probability that the committee includes at least one woman?",
            " समिति में कम से कम एक महिला होने की प्रायिकता क्या है?",
            " ਕਮੇਟੀ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਔਰਤ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?",
          ),
        t("at least one woman", "कम से कम एक महिला", "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਔਰਤ"),
        [
          t(
            "Count all committees, then subtract those made up entirely of men. Every committee left has at least one woman",
            "कुल समितियों में से केवल पुरुषों वाली समितियाँ घटाएँ। बची हुई हर समिति में कम से कम एक महिला होगी",
            "ਕੁੱਲ ਕਮੇਟੀਆਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਆਦਮੀਆਂ ਵਾਲੀਆਂ ਕਮੇਟੀਆਂ ਘਟਾਓ। ਬਾਕੀ ਹਰ ਕਮੇਟੀ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਔਰਤ ਹੋਵੇਗੀ",
          ),
          ...count,
          t(
            "Committees with only men",
            "केवल पुरुषों वाली समितियाँ",
            "ਸਿਰਫ਼ ਆਦਮੀਆਂ ਵਾਲੀਆਂ ਕਮੇਟੀਆਂ",
          ) +
            " = " +
            combinationExpansion(m, r),
          t(
            "Committees with at least one woman",
            "कम से कम एक महिला वाली समितियाँ",
            "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਔਰਤ ਵਾਲੀਆਂ ਕਮੇਟੀਆਂ",
          ) + ` = ${total} - ${allMen} = ${withWomen}`,
          prob(withWomen, total),
        ],
      );
    return finish(
      intro +
        t(
          ` What is the probability that the committee includes exactly ${women}?`,
          ` समिति में ठीक ${women} होने की प्रायिकता क्या है?`,
          ` ਕਮੇਟੀ ਵਿੱਚ ਠੀਕ ${women} ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
        ),
      women,
      [
        t(
          `The committee needs ${women} and ${men}. Count the ways to choose each group separately, then multiply the two counts`,
          `समिति में ${women} और ${men} चाहिए। महिलाओं और पुरुषों को चुनने के तरीके अलग-अलग गिनें, फिर दोनों संख्याओं को गुणा करें`,
          `ਕਮੇਟੀ ਵਿੱਚ ${women} ਅਤੇ ${men} ਚਾਹੀਦੇ ਹਨ। ਔਰਤਾਂ ਤੇ ਆਦਮੀਆਂ ਨੂੰ ਚੁਣਨ ਦੇ ਤਰੀਕੇ ਵੱਖ-ਵੱਖ ਗਿਣੋ, ਫਿਰ ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਗੁਣਾ ਕਰੋ`,
        ),
        ...count,
        t(
          `Ways to choose ${women}`,
          `${women} चुनने के तरीके`,
          `${women} ਚੁਣਨ ਦੇ ਤਰੀਕੇ`,
        ) +
          " = " +
          combinationExpansion(w, k),
        t(`Ways to choose ${men}`, `${men} चुनने के तरीके`, `${men} ਚੁਣਨ ਦੇ ਤਰੀਕੇ`) +
          " = " +
          combinationExpansion(m, r - k),
        t(
          "Committees with exactly " + women,
          "ठीक " + women + " वाली समितियाँ",
          "ਠੀਕ " + women + " ਵਾਲੀਆਂ ਕਮੇਟੀਆਂ",
        ) + ` = ${a} × ${b} = ${f}`,
        prob(f, total),
      ],
    );
  }
  if (p.people) {
    const size = Number(p.people),
      total = factorial(size),
      rest = factorial(size - 1),
      pair = 2 * rest;
    const all =
      t(
        "Ways to line up everyone",
        "सभी को कतार में लगाने के तरीके",
        "ਸਾਰਿਆਂ ਨੂੰ ਕਤਾਰ ਵਿੱਚ ਖੜ੍ਹੇ ਕਰਨ ਦੇ ਤਰੀਕੇ",
      ) +
      ` = ${size}! = ${productText(descendingProduct(size, size))} = ${total}`;
    if ([703, 711, 719].includes(id)) {
      const name =
        id === 703
          ? t("Aman", "अमन", "ਅਮਨ")
          : id === 711
            ? t("Simran", "सिमरन", "ਸਿਮਰਨ")
            : t("Ravi", "रवि", "ਰਵੀ");
      return finish(
        t(
          id === 703
            ? `Aman is one of ${size} people who form a line at random. What is the probability that Aman is first?`
            : id === 711
              ? `A group of ${size} people, including Simran, lines up at random. What is the probability that Simran is at the front of the line?`
              : `A queue of ${size} people includes Ravi. If the order is random, what is the probability that Ravi is first?`,
          `${name} सहित ${size} लोग यादृच्छिक क्रम में कतार बनाते हैं। कतार में ${name} के सबसे आगे होने की प्रायिकता क्या है?`,
          `${name} ਸਮੇਤ ${size} ਜਣੇ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਕਤਾਰ ਵਿੱਚ ਖੜ੍ਹੇ ਹੁੰਦੇ ਹਨ। ਕਤਾਰ ਵਿੱਚ ${name} ਦੇ ਸਭ ਤੋਂ ਅੱਗੇ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
        ),
        name + t(" is first", " सबसे आगे", " ਸਭ ਤੋਂ ਅੱਗੇ"),
        [
          t(
            `Everyone has the same chance of being first. Put ${name} first and count the ways the others can line up`,
            `कतार में सबसे आगे कोई भी आ सकता है। ${name} को सबसे आगे रखकर बाकी लोगों की कतार बनाने के तरीके गिनें`,
            `ਹਰ ਕਿਸੇ ਦੇ ਸਭ ਤੋਂ ਅੱਗੇ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ। ${name} ਨੂੰ ਸਭ ਤੋਂ ਅੱਗੇ ਰੱਖ ਕੇ ਬਾਕੀਆਂ ਦੀ ਕਤਾਰ ਬਣਾਉਣ ਦੇ ਤਰੀਕੇ ਗਿਣੋ`,
          ),
          all,
          t(
            `With ${name} first, the remaining people can stand in any order. People left`,
            `${name} के पीछे बाकी लोग किसी भी क्रम में खड़े हो सकते हैं। बचे लोग`,
            `${name} ਦੇ ਪਿੱਛੇ ਬਾਕੀ ਜਣੇ ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਖੜ੍ਹੇ ਹੋ ਸਕਦੇ ਹਨ। ਬਾਕੀ ਜਣੇ`,
          ) + ` = ${size} - 1 = ${size - 1}`,
          t(
            `Lines with ${name} first`,
            `${name} को सबसे आगे रखने के तरीके`,
            `${name} ਨੂੰ ਸਭ ਤੋਂ ਅੱਗੇ ਰੱਖਣ ਦੇ ਤਰੀਕੇ`,
          ) +
            ` = ${size - 1}! = ${productText(descendingProduct(size - 1, size - 1))} = ${rest}`,
          prob(rest, total),
        ],
      );
    }
    const apart = p.relation === "APART";
    const event = apart
      ? t(
          "do not stand next to each other",
          "एक दूसरे के पास न हों",
          "ਨਾਲੋ-ਨਾਲ ਨਾ ਹੋਣ",
        )
      : t("stand next to each other", "एक दूसरे के पास हों", "ਨਾਲੋ-ਨਾਲ ਹੋਣ");
    return finish(
      t(
        (id === 704
          ? `Aman and Ravi are among ${size} people who line up at random.`
          : id === 712
            ? `A group of ${size} people, including Aman and Ravi, forms a line at random.`
            : `A line of ${size} people includes Aman and Ravi. The order is random.`) +
          ` What is the probability that Aman and Ravi ${event}?`,
        `अमन और रवि सहित ${size} लोग यादृच्छिक क्रम में कतार बनाते हैं। अमन और रवि के कतार में ${apart ? "साथ खड़े न होने" : "साथ खड़े होने"} की प्रायिकता क्या है?`,
        `ਅਮਨ ਤੇ ਰਵੀ ਸਮੇਤ ${size} ਜਣੇ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਕਤਾਰ ਵਿੱਚ ਖੜ੍ਹੇ ਹੁੰਦੇ ਹਨ। ਅਮਨ ਤੇ ਰਵੀ ਦੇ ਨਾਲੋ-ਨਾਲ ਖੜ੍ਹੇ ${apart ? "ਨਾ " : ""}ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
      ),
      event,
      [
        t(
          "Treat Aman and Ravi as one pair so they stand together. ",
          "अमन और रवि को साथ रखने के लिए उनकी एक जोड़ी बनाएँ। ",
          "ਅਮਨ ਤੇ ਰਵੀ ਨੂੰ ਨਾਲੋ-ਨਾਲ ਰੱਖਣ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਇੱਕ ਜੋੜੀ ਬਣਾਓ। ",
        ) +
          (apart
            ? t(
                "Subtract the number of lines with them together from the total",
                "जिन कतारों में दोनों साथ हैं, उन्हें कुल कतारों में से घटाएँ",
                "ਜਿਨ੍ਹਾਂ ਕਤਾਰਾਂ ਵਿੱਚ ਦੋਵੇਂ ਨਾਲੋ-ਨਾਲ ਹਨ, ਉਹ ਕੁੱਲ ਕਤਾਰਾਂ ਵਿੱਚੋਂ ਘਟਾਓ",
              )
            : t(
                "Count both orders within the pair, since either person can stand first",
                "जोड़ी में कोई भी पहले खड़ा हो सकता है, इसलिए दोनों क्रम गिनें",
                "ਜੋੜੀ ਵਿੱਚ ਕੋਈ ਵੀ ਪਹਿਲਾਂ ਖੜ੍ਹ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਦੋਵੇਂ ਕ੍ਰਮ ਗਿਣੋ",
              )),
        all,
        t(
          "Count the pair as one place in the line. Places to arrange",
          "जोड़ी को एक जगह मानें। कुल जगहें",
          "ਜੋੜੀ ਨੂੰ ਇੱਕ ਥਾਂ ਮੰਨੋ। ਕੁੱਲ ਥਾਵਾਂ",
        ) + ` = ${size} - 2 + 1 = ${size - 1}`,
        t(
          "Ways to arrange the pair and the others",
          "जोड़ी और बाकी लोगों को खड़ा करने के तरीके",
          "ਜੋੜੀ ਅਤੇ ਬਾਕੀਆਂ ਨੂੰ ਖੜ੍ਹੇ ਕਰਨ ਦੇ ਤਰੀਕੇ",
        ) + ` = ${size - 1}! = ${rest}`,
        t(
          "The pair has 2 orders, Aman first or Ravi first. Lines with both together",
          "जोड़ी के 2 क्रम हैं, पहले अमन या पहले रवि। दोनों के साथ खड़े होने के तरीके",
          "ਜੋੜੀ ਦੇ 2 ਕ੍ਰਮ ਹਨ, ਪਹਿਲਾਂ ਅਮਨ ਜਾਂ ਪਹਿਲਾਂ ਰਵੀ। ਦੋਵਾਂ ਦੇ ਨਾਲੋ-ਨਾਲ ਖੜ੍ਹੇ ਹੋਣ ਦੇ ਤਰੀਕੇ",
        ) + ` = 2 × ${rest} = ${pair}`,
        ...(apart
          ? [
              t(
                "Lines where they stand apart",
                "दोनों के अलग खड़े होने के तरीके",
                "ਦੋਵਾਂ ਦੇ ਵੱਖ ਖੜ੍ਹੇ ਹੋਣ ਦੇ ਤਰੀਕੇ",
              ) + ` = ${total} - ${pair} = ${total - pair}`,
            ]
          : []),
        prob(apart ? total - pair : pair, total),
      ],
    );
  }
  const posts = !!p.positions,
    len = Number(posts ? p.positions : p.length),
    lo = Number(p.minDigit),
    hi = Number(p.maxDigit),
    symbols = posts ? n : Number(p.symbolCount);
  const evens = Array.from({ length: symbols }, (_, i) => lo + i).filter(
      (x) => x % 2 === 0,
    ),
    choices = posts ? w : evens.length;
  const rest = descendingProduct(symbols - 1, len - 1).reduce(
    (a, b) => a * b,
    1,
  );
  if (posts)
    return finish(
      t(
        (id === 705
          ? `A group of ${m} men and ${w} women fills ${len} different posts at random.`
          : id === 713
            ? `There are ${len} different posts to fill. The candidates are ${m} men and ${w} women, and the assignments are random.`
            : `A club assigns ${len} different posts at random among ${m} men and ${w} women.`) +
          " Each person can hold only one post. What is the probability that a woman gets the first post?",
        `${m} पुरुषों और ${w} महिलाओं में से ${len} अलग-अलग पदों के लिए यादृच्छिक रूप से चयन होता है। हर व्यक्ति को केवल एक पद मिल सकता है। पहला पद किसी महिला को मिलने की प्रायिकता क्या है?`,
        `${m} ਆਦਮੀਆਂ ਅਤੇ ${w} ਔਰਤਾਂ ਵਿੱਚੋਂ ${len} ਵੱਖ-ਵੱਖ ਅਹੁਦਿਆਂ ਲਈ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਚੋਣ ਹੁੰਦੀ ਹੈ। ਹਰ ਵਿਅਕਤੀ ਨੂੰ ਸਿਰਫ਼ ਇੱਕ ਅਹੁਦਾ ਮਿਲ ਸਕਦਾ ਹੈ। ਪਹਿਲਾ ਅਹੁਦਾ ਕਿਸੇ ਔਰਤ ਨੂੰ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
      ),
      t("a woman gets the first post", "पहला पद महिला को", "ਪਹਿਲਾ ਅਹੁਦਾ ਔਰਤ ਨੂੰ"),
      [
        t(
          "Everyone has the same chance of getting the first post. Compare the number of women with the total number of candidates",
          "पहला पद मिलने की संभावना सभी के लिए बराबर है। महिलाओं की संख्या की तुलना कुल अभ्यर्थियों की संख्या से करें",
          "ਪਹਿਲਾ ਅਹੁਦਾ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ਸਾਰਿਆਂ ਲਈ ਬਰਾਬਰ ਹੈ। ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਦੀ ਤੁਲਨਾ ਕੁੱਲ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਕਰੋ",
        ),
        t("Total candidates", "कुल अभ्यर्थी", "ਕੁੱਲ ਉਮੀਦਵਾਰ") +
          ` = ${m} + ${w} = ${n}`,
        t(
          "After the first post is filled, the other posts can be filled in the same number of ways for every first choice",
          "पहला पद किसी को भी मिले, बाकी पद भरने के तरीके बराबर हैं",
          "ਪਹਿਲਾ ਅਹੁਦਾ ਕਿਸੇ ਨੂੰ ਵੀ ਮਿਲੇ, ਬਾਕੀ ਅਹੁਦੇ ਭਰਨ ਦੇ ਤਰੀਕੇ ਬਰਾਬਰ ਹਨ",
        ) +
          " = " +
          permutationExpansion(n - 1, len - 1),
        t("All assignments", "सभी पद भरने के तरीके", "ਸਾਰੇ ਅਹੁਦੇ ਭਰਨ ਦੇ ਤਰੀਕੇ") +
          ` = ${n} × ${rest} = ${n * rest}`,
        t(
          "Assignments with a woman in the first post",
          "पहला पद महिला को मिलने के तरीके",
          "ਪਹਿਲਾ ਅਹੁਦਾ ਔਰਤ ਨੂੰ ਮਿਲਣ ਦੇ ਤਰੀਕੇ",
        ) + ` = ${w} × ${rest} = ${w * rest}`,
        prob(w * rest, n * rest),
      ],
    );
  return finish(
    t(
      id === 706
        ? `A ${len}-digit number is formed at random using digits from ${lo} to ${hi} without repetition. What is the probability that its last digit is even?`
        : id === 714
          ? `Consider all ${len}-digit numbers formed using digits from ${lo} to ${hi} without repetition. If one is chosen at random, what is the probability that it is even?`
          : `The digits from ${lo} to ${hi} are used to form a ${len}-digit number at random. No digit is repeated. What is the probability that the number is even?`,
      `${lo} से ${hi} तक के अंकों से बिना कोई अंक दोहराए ${len} अंकों की एक संख्या यादृच्छिक रूप से बनाई जाती है। उसके सम होने की प्रायिकता क्या है?`,
      `${lo} ਤੋਂ ${hi} ਤੱਕ ਦੇ ਅੰਕਾਂ ਨਾਲ ਕੋਈ ਅੰਕ ਦੁਹਰਾਏ ਬਿਨਾਂ ${len} ਅੰਕਾਂ ਦੀ ਇੱਕ ਸੰਖਿਆ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਬਣਾਈ ਜਾਂਦੀ ਹੈ। ਉਸ ਦੇ ਜਿਸਤ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕੀ ਹੈ?`,
    ),
    t("even number", "सम संख्या", "ਜਿਸਤ ਸੰਖਿਆ"),
    [
      t(
        "A number is even when its last digit is even. Choose an even last digit, then fill the other places without repeating any digit",
        "संख्या सम होने के लिए आखिरी अंक सम होना चाहिए। पहले आखिरी अंक चुनें, फिर बिना अंक दोहराए बाकी स्थान भरें",
        "ਸੰਖਿਆ ਜਿਸਤ ਹੋਣ ਲਈ ਆਖ਼ਰੀ ਅੰਕ ਜਿਸਤ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਪਹਿਲਾਂ ਆਖ਼ਰੀ ਅੰਕ ਚੁਣੋ, ਫਿਰ ਅੰਕ ਦੁਹਰਾਏ ਬਿਨਾਂ ਬਾਕੀ ਥਾਵਾਂ ਭਰੋ",
      ),
      t(
        "Each digit can be used only once, so each new place has one fewer choice. Total numbers",
        "हर अंक एक ही बार ले सकते हैं, इसलिए हर अगले स्थान के लिए एक विकल्प कम होता है। कुल संख्याएँ",
        "ਹਰ ਅੰਕ ਇੱਕੋ ਵਾਰ ਵਰਤ ਸਕਦੇ ਹਾਂ, ਇਸ ਲਈ ਹਰ ਅਗਲੀ ਥਾਂ ਲਈ ਇੱਕ ਚੋਣ ਘਟ ਜਾਂਦੀ ਹੈ। ਕੁੱਲ ਸੰਖਿਆਵਾਂ",
      ) +
        " = " +
        permutationExpansion(symbols, len),
      t("Even digits", "सम अंक", "ਜਿਸਤ ਅੰਕ") +
        " = " +
        evens.join(", ") +
        t(
          ". Choices for the last digit",
          "। आखिरी अंक के विकल्प",
          "। ਆਖ਼ਰੀ ਅੰਕ ਲਈ ਚੋਣਾਂ",
        ) +
        " = " +
        choices,
      t(
        "Ways to fill the remaining places",
        "बाकी स्थान भरने के तरीके",
        "ਬਾਕੀ ਥਾਵਾਂ ਭਰਨ ਦੇ ਤਰੀਕੇ",
      ) +
        " = " +
        permutationExpansion(symbols - 1, len - 1),
      t("Even numbers", "सम संख्याएँ", "ਜਿਸਤ ਸੰਖਿਆਵਾਂ") +
        ` = ${choices} × ${rest} = ${choices * rest}`,
      prob(choices * rest, symbols * rest),
    ],
  );
}
