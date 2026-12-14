import { cash as m, math as f, pct, type Lesson } from "./lesson";
export function simple(c: Lesson) {
  const { id, t, k, p, r, y, ask, years, months, days, ratio } = c;
  const a = (p * r) / 100,
    i = a * y,
    b = p + i,
    P = m(p),
    I = m(i),
    B = m(b),
    R = pct(r),
    Y = years(y);
  const fixed =
    "Simple interest is calculated on the original sum each year.|हर साल ब्याज मूलधन पर ही मिलता है।|ਹਰ ਸਾਲ ਵਿਆਜ ਮੁੱਢਲੀ ਰਕਮ ਉੱਤੇ ਹੀ ਮਿਲਦਾ ਹੈ।";
  const annual = `Interest for one year = ${m(a)}.|एक साल का ब्याज = ${m(a)}।|ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ = ${m(a)}।`;
  const perYear = f(`${p} × ${r} ÷ 100 = ${a}`);
  const rate = f(`${a} ÷ ${p} × 100 = ${r}%`);
  const subtract = `Interest = ${B} − ${P} = ${I}.|ब्याज = ${B} − ${P} = ${I}।|ਵਿਆਜ = ${B} − ${P} = ${I}।`;
  const start = `At ${R} simple interest per annum, |${R} वार्षिक साधारण ब्याज की दर से |${R} ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਦੀ ਦਰ ਨਾਲ `;
  const h = t(start);
  switch (id) {
    case 1:
      return ask(
        `How much simple interest will ${P} earn in ${Y} at ${R} per annum?|${P} पर ${R} वार्षिक दर से ${Y} का साधारण ब्याज कितना होगा?|${P} ਉੱਤੇ ${R} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${Y} ਦਾ ਸਧਾਰਨ ਵਿਆਜ ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
        i,
        fixed,
        [perYear, `${Y} → ${m(a)} × ${y} = ${I}`],
      );
    case 2:
    case 4:
    case 8: {
      const n = y * 12 + 6,
        amt = b + a / 2,
        A = m(amt),
        N = months(n);
      const share = (r * n) / 12;
      if (id === 4)
        return ask(
          `What sum amounts to ${A} in ${N} at ${R} simple interest per annum?|कौन सी राशि ${R} वार्षिक साधारण ब्याज पर ${N} में ${A} हो जाएगी?|ਕਿਹੜੀ ਰਕਮ ${R} ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਨਾਲ ${N} ਵਿੱਚ ${A} ਹੋ ਜਾਵੇਗੀ?`,
          p,
          `Find what ₹100 would grow to in ${N}.|पहले देखें कि ${N} में ₹100 कितने हो जाएँगे।|ਪਹਿਲਾਂ ਵੇਖੋ ਕਿ ${N} ਵਿੱਚ ₹100 ਕਿੰਨੇ ਹੋ ਜਾਣਗੇ।`,
          [
            f(`100 + ${r} × ${n} ÷ 12 = ${100 + share}`),
            f(`${amt} × 100 ÷ ${100 + share} = ${p}`),
          ],
        );
      if (id === 8)
        return ask(
          `${h}how many months will it take for ${P} to grow to ${A}?|${h}${P} कितने महीनों में ${A} हो जाएँगे?|${h}${P} ਕਿੰਨੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ${A} ਹੋ ਜਾਣਗੇ?`,
          n,
          `The increase of ${m(amt - p)} is the interest earned.|${m(amt - p)} की बढ़ोतरी ही ब्याज है।|${m(amt - p)} ਦਾ ਵਾਧਾ ਹੀ ਵਿਆਜ ਹੈ।`,
          [
            annual,
            f(`${amt - p} × 12 ÷ ${a} = ${n}`) + " " + t("months|महीने|ਮਹੀਨੇ"),
          ],
          months,
          [n - 6, n + 6, n + 12],
        );
      return ask(
        `A loan of ${P} carries simple interest at ${R} per annum. How much is due after ${N}?|${P} का ऋण ${R} वार्षिक साधारण ब्याज पर लिया गया। ${N} बाद कुल कितनी राशि चुकानी होगी?|${P} ਦਾ ਕਰਜ਼ਾ ${R} ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਉੱਤੇ ਲਿਆ ਗਿਆ। ${N} ਬਾਅਦ ਕੁੱਲ ਕਿੰਨੀ ਰਕਮ ਮੋੜਨੀ ਪਵੇਗੀ?`,
        amt,
        `${N} is ${Y} and another half year.|${N} यानी ${Y} और आधा साल।|${N} ਦਾ ਮਤਲਬ ਹੈ ${Y} ਤੇ ਅੱਧਾ ਸਾਲ ਹੋਰ।`,
        [annual, `${P} + ${I} + ${m(a / 2)} = ${A}`],
      );
    }
    case 3:
      return ask(
        `A deposit earns ${I} as simple interest in ${Y} at ${R} per annum. How much was deposited?|${R} वार्षिक दर से ${Y} में ${I} साधारण ब्याज मिला। कितनी राशि जमा की गई थी?|${R} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${Y} ਵਿੱਚ ${I} ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਿਆ। ਕਿੰਨੀ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰਵਾਈ ਸੀ?`,
        p,
        `Each ₹100 earns ₹${r} a year.|हर ₹100 पर सालाना ₹${r} मिलते हैं।|ਹਰ ₹100 ਉੱਤੇ ਸਾਲ ਦੇ ₹${r} ਮਿਲਦੇ ਹਨ।`,
        [`${Y} → ₹${r} × ${y} = ₹${r * y}`, f(`${i} × 100 ÷ ${r * y} = ${p}`)],
      );
    case 5:
    case 6: {
      const given =
        id === 5
          ? `${P} earns ${I} in ${Y}.|${P} पर ${Y} में ${I} ब्याज मिला।|${P} ਉੱਤੇ ${Y} ਵਿੱਚ ${I} ਵਿਆਜ ਮਿਲਿਆ।`
          : `${P} grows to ${B} in ${Y}.|${P} की राशि ${Y} में ${B} हो गई।|${P} ਦੀ ਰਕਮ ${Y} ਵਿੱਚ ${B} ਹੋ ਗਈ।`;
      return ask(
        t(given) +
          " " +
          t(
            "What is the annual rate of simple interest?|साधारण ब्याज की वार्षिक दर कितनी है?|ਸਧਾਰਨ ਵਿਆਜ ਦੀ ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਹੈ?",
          ),
        r,
        "Find the interest for one year and express it as a percentage of the deposit.|एक साल का ब्याज निकालकर देखें कि वह मूलधन का कितने प्रतिशत है।|ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ ਕੱਢ ਕੇ ਵੇਖੋ ਕਿ ਇਹ ਮੁੱਢਲੀ ਰਕਮ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ।",
        [id === 6 ? subtract : "", `${I} ÷ ${y} = ${m(a)}`, rate],
        pct,
      );
    }
    case 7:
      return ask(
        `How long will ${P} take to earn ${I} at ${R} simple interest per annum?|${P} पर ${R} वार्षिक दर से ${I} साधारण ब्याज कितने समय में मिलेगा?|${P} ਉੱਤੇ ${R} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${I} ਸਧਾਰਨ ਵਿਆਜ ਕਿੰਨੇ ਸਮੇਂ ਵਿੱਚ ਮਿਲੇਗਾ?`,
        y,
        fixed,
        [perYear, `${I} ÷ ${m(a)} = ${Y}`],
        years,
      );
    case 9:
      return ask(
        `A sum earns ${I} in ${Y} at simple interest. How much will it earn in ${years(y + 2)} at the same rate?|किसी राशि पर ${Y} में ${I} साधारण ब्याज मिलता है। उसी दर से ${years(y + 2)} में कितना ब्याज मिलेगा?|ਇੱਕ ਰਕਮ ਉੱਤੇ ${Y} ਵਿੱਚ ${I} ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਉਸੇ ਦਰ ਨਾਲ ${years(y + 2)} ਵਿੱਚ ਕਿੰਨਾ ਵਿਆਜ ਮਿਲੇਗਾ?`,
        a * (y + 2),
        fixed,
        [`${I} ÷ ${y} = ${m(a)}`, `${m(a)} × ${y + 2} = ${m(a * (y + 2))}`],
      );
  }
  const frac = (n: number) => {
    const [x, z] = ratio(n, 100).split(":");
    return `$\\frac{${x}}{${z}}$`;
  };
  if ([10, 11, 12, 13, 18, 19].includes(id)) {
    const total = [10, 11, 18].includes(id),
      v = r * y + (total ? 100 : 0);
    const what = t(
      total ? "the final amount|मिश्रधन|ਕੁੱਲ ਰਕਮ" : "the interest|ब्याज|ਵਿਆਜ",
    );
    const base = `Use ₹100 as the principal. The fraction gives ${m(v)} as ${what}.|मूलधन ₹100 मानें। दिए गए भिन्न के अनुसार ${what} ${m(v)} है।|ਮੁੱਢਲੀ ਰਕਮ ₹100 ਮੰਨੋ। ਦਿੱਤੇ ਭਿੰਨ ਮੁਤਾਬਕ ${what} ${m(v)} ਹੈ।`;
    const gain = total
      ? `${m(v)} − ₹100 = ${m(r * y)}`
      : `₹100 × ${frac(v)} = ${m(v)}`;
    if (id === 10 || id === 13)
      return ask(
        `After ${Y} at simple interest, ${what} is ${frac(v)} of the principal. Find the annual rate.|साधारण ब्याज पर ${Y} बाद ${what} मूलधन का ${frac(v)} है। वार्षिक दर ज्ञात कीजिए।|ਸਧਾਰਨ ਵਿਆਜ ਨਾਲ ${Y} ਬਾਅਦ ${what} ਮੁੱਢਲੀ ਰਕਮ ਦਾ ${frac(v)} ਹੈ। ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਹੈ?`,
        r,
        base,
        [gain, `${r * y}% ÷ ${y} = ${R}`],
        pct,
      );
    if (id === 11 || id === 12)
      return ask(
        `${h}when will ${what} equal ${frac(v)} of the principal?|${h}कितने समय में ${what} मूलधन का ${frac(v)} हो जाएगा?|${h}ਕਿੰਨੇ ਸਮੇਂ ਵਿੱਚ ${what} ਮੁੱਢਲੀ ਰਕਮ ਦਾ ${frac(v)} ਹੋ ਜਾਵੇਗਾ?`,
        y,
        base,
        [gain, `${m(r * y)} ÷ ₹${r} = ${Y}`],
        years,
      );
    return ask(
      `${h}what fraction of the principal does ${what} represent after ${Y}?|${h}${Y} बाद ${what} मूलधन का कितना भाग होगा?|${h}${Y} ਬਾਅਦ ${what} ਮੁੱਢਲੀ ਰਕਮ ਦਾ ਕਿੰਨਾ ਹਿੱਸਾ ਹੋਵੇਗਾ?`,
      frac(v),
      "Take ₹100 as the original deposit.|जमा राशि ₹100 मानें।|ਜਮ੍ਹਾਂ ਰਕਮ ₹100 ਮੰਨੋ।",
      [
        `₹${r} × ${y} = ₹${r * y}`,
        total ? `₹100 + ₹${r * y} = ₹${v}` : "",
        `₹${v} ÷ ₹100 = ${frac(v)}`,
      ],
      m,
      [frac(v + 5), frac(v - 5), frac(v + 10)],
    );
  }
  if (id >= 14 && id <= 16) {
    const data = `A sum at simple interest amounts to ${B} in ${Y} and ${m(b + 2 * a)} in ${years(y + 2)}.|साधारण ब्याज पर एक राशि ${Y} में ${B} और ${years(y + 2)} में ${m(b + 2 * a)} हो जाती है।|ਸਧਾਰਨ ਵਿਆਜ ਨਾਲ ਇੱਕ ਰਕਮ ${Y} ਵਿੱਚ ${B} ਅਤੇ ${years(y + 2)} ਵਿੱਚ ${m(b + 2 * a)} ਹੋ ਜਾਂਦੀ ਹੈ।`;
    const question = [
      "How much interest does it earn each year?|हर साल कितना ब्याज मिलता है?|ਹਰ ਸਾਲ ਕਿੰਨਾ ਵਿਆਜ ਮਿਲਦਾ ਹੈ?",
      "Find the original sum.|मूलधन कितना था?|ਮੁੱਢਲੀ ਰਕਮ ਕਿੰਨੀ ਸੀ?",
      "Find the annual rate.|वार्षिक दर कितनी है?|ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਹੈ?",
    ][id - 14]!;
    return ask(
      t(data) + " " + t(question),
      [a, p, r][id - 14]!,
      "The two amounts differ by exactly two years’ interest.|दोनों राशियों का अंतर दो साल का ब्याज है।|ਦੋਵਾਂ ਰਕਮਾਂ ਦਾ ਫ਼ਰਕ ਦੋ ਸਾਲ ਦਾ ਵਿਆਜ ਹੈ।",
      [
        `${m(b + 2 * a)} − ${B} = ${m(2 * a)}`,
        f(`${2 * a} ÷ 2 = ${a}`),
        id > 14 ? `${B} − ${y} × ${m(a)} = ${P}` : "",
        id === 16 ? rate : "",
      ],
      id === 16 ? pct : m,
    );
  }
  if (id === 17 || id === 21) {
    const u = 100 + r * y,
      w = u + 2 * r;
    if (id === 17)
      return ask(
        `At simple interest, the amounts after ${Y} and ${years(y + 2)} are in the ratio ${ratio(u, w)}. Find the annual rate.|साधारण ब्याज पर ${Y} और ${years(y + 2)} बाद की राशियों का अनुपात ${ratio(u, w)} है। वार्षिक दर कितनी है?|ਸਧਾਰਨ ਵਿਆਜ ਨਾਲ ${Y} ਅਤੇ ${years(y + 2)} ਬਾਅਦ ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ${ratio(u, w)} ਹੈ। ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਹੈ?`,
        r,
        `Take the two amounts in the given ratio as ₹${u} and ₹${w}.|दिए गए अनुपात में दोनों राशियाँ ₹${u} और ₹${w} मानें।|ਦਿੱਤੇ ਅਨੁਪਾਤ ਵਿੱਚ ਦੋਵੇਂ ਰਕਮਾਂ ₹${u} ਅਤੇ ₹${w} ਮੰਨੋ।`,
        [
          f(`(${w} − ${u}) ÷ 2 = ${r}`),
          `₹${u} − ${y} × ₹${r} = ₹100`,
          `₹${r} ÷ ₹100 × 100 = ${R}`,
        ],
        pct,
      );
    return ask(
      `At ${R} simple interest per annum, the amounts after ${Y} and after x years are in the ratio ${ratio(u, w)}. Find x.|${R} वार्षिक साधारण ब्याज पर ${Y} और x वर्ष बाद की राशियों का अनुपात ${ratio(u, w)} है। x का मान क्या है?|${R} ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਨਾਲ ${Y} ਅਤੇ x ਸਾਲ ਬਾਅਦ ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ${ratio(u, w)} ਹੈ। x ਦਾ ਮੁੱਲ ਕੀ ਹੈ?`,
      y + 2,
      `₹100 grows to ₹${u} in ${Y}. Use the ratio to find the other amount.|₹100 की राशि ${Y} में ₹${u} होगी। अनुपात से दूसरी राशि निकालें।|₹100 ਦੀ ਰਕਮ ${Y} ਵਿੱਚ ₹${u} ਹੋਵੇਗੀ। ਅਨੁਪਾਤ ਤੋਂ ਦੂਜੀ ਰਕਮ ਕੱਢੋ।`,
      [`${ratio(u, w)} = ${u}:${w}`, f(`x=(${w}−100) ÷ ${r} = ${y + 2}`)],
      String,
    );
  }
  if (id === 20)
    return ask(
      `A deposit amounts to ${B} after ${Y} at ${R} simple interest per annum. What will it be worth two years later?|${R} वार्षिक साधारण ब्याज पर ${Y} बाद जमा राशि ${B} हो जाती है। दो साल और बीतने पर कितनी राशि मिलेगी?|${R} ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਨਾਲ ${Y} ਬਾਅਦ ਜਮ੍ਹਾਂ ਰਕਮ ${B} ਹੋ ਜਾਂਦੀ ਹੈ। ਦੋ ਸਾਲ ਹੋਰ ਬੀਤਣ ਉੱਤੇ ਕਿੰਨੀ ਰਕਮ ਮਿਲੇਗੀ?`,
      b + 2 * a,
      fixed,
      [
        f(`${b} × 100 ÷ ${100 + r * y} = ${p}`),
        `${B} + 2 × ${m(a)} = ${m(b + 2 * a)}`,
      ],
    );

  const S = t(
    "Simple interest applies throughout. Rates are annual.|सभी दरें वार्षिक हैं और ब्याज साधारण है।|ਸਾਰੀਆਂ ਦਰਾਂ ਸਾਲਾਨਾ ਹਨ ਅਤੇ ਵਿਆਜ ਸਧਾਰਨ ਹੈ।",
  );
  const original = t("Find the original sum.|मूलधन कितना था?|ਮੁੱਢਲੀ ਰਕਮ ਕਿੰਨੀ ਸੀ?");
  const missing = t("Find x.|x का मान ज्ञात कीजिए।|x ਦਾ ਮੁੱਲ ਕੱਢੋ।");
  const solve = (expr: string, v: number, unit = m) => `${expr} = ${unit(v)}`;
  if (id <= 27) {
    const s = r + 3,
      z = 2 * r + s * y,
      total = (p * z) / 100;
    const principal = id === 24 ? t("A sum|एक राशि|ਇੱਕ ਰਕਮ") : P;
    const second = id === 25 ? "x%" : pct(s),
      time = id === 26 ? t("x years|x वर्ष|x ਸਾਲ") : Y;
    const text = t(
      `${principal} earns ${R} for the first two years and ${second} for the next ${time}.|${principal} पर पहले दो साल ${R} और अगले ${time} के लिए ${second} ब्याज मिलता है।|${principal} ਉੱਤੇ ਪਹਿਲੇ ਦੋ ਸਾਲ ${R} ਅਤੇ ਅਗਲੇ ${time} ਲਈ ${second} ਵਿਆਜ ਮਿਲਦਾ ਹੈ।`,
    );
    const given =
      id >= 24 && id <= 26
        ? t(
            `Total interest is ${m(total)}.|कुल ब्याज ${m(total)} है।|ਕੁੱਲ ਵਿਆਜ ${m(total)} ਹੈ।`,
          ) + " "
        : "";
    const question =
      id === 22
        ? t("Find the total interest.|कुल ब्याज कितना है?|ਕੁੱਲ ਵਿਆਜ ਕਿੰਨਾ ਹੈ?")
        : id === 23
          ? t(
              "How much is payable at maturity?|अंत में कुल कितनी राशि मिलेगी?|ਅਖ਼ੀਰ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੀ ਰਕਮ ਮਿਲੇਗੀ?",
            )
          : id === 24
            ? original
            : id === 27
              ? t(
                  `How much more does this earn than a flat ${R} over the same period?|पूरी अवधि में केवल ${R} की दर से मिलने वाले ब्याज से यह कितना अधिक है?|ਪੂਰੇ ਸਮੇਂ ਲਈ ਸਿਰਫ਼ ${R} ਦੀ ਦਰ ਨਾਲ ਮਿਲਣ ਵਾਲੇ ਵਿਆਜ ਨਾਲੋਂ ਇਹ ਕਿੰਨਾ ਵੱਧ ਹੈ?`,
                )
              : missing;
    const lines = [`2 × ${R} = ${2 * r}%`];
    if (id === 25 || id === 26)
      lines.push(
        f(`${total} ÷ ${p} × 100 = ${z}%`),
        solve(
          `(${z} − ${2 * r}) ÷ ${id === 25 ? y : s}`,
          id === 25 ? s : y,
          id === 25 ? pct : years,
        ),
      );
    else if (id === 27)
      lines.push(f(`${p} × (${s} − ${r}) × ${y} ÷ 100 = ${(3 * p * y) / 100}`));
    else
      lines.push(
        `${2 * r}% + ${y} × ${s}% = ${z}%`,
        id === 24
          ? f(`${total} × 100 ÷ ${z} = ${p}`)
          : f(`${p} × ${z} ÷ 100 = ${total}`),
        id === 23 ? `${P} + ${m(total)} = ${m(p + total)}` : "",
      );
    return ask(
      [text, S, given + question].join(" "),
      [total, p + total, p, s, y, (3 * p * y) / 100][id - 22]!,
      id === 27
        ? "Only the last period earns an extra 3% a year.|केवल दूसरी अवधि में सालाना 3% अधिक मिलता है।|ਸਿਰਫ਼ ਦੂਜੇ ਸਮੇਂ ਦੌਰਾਨ ਸਾਲਾਨਾ 3% ਵੱਧ ਮਿਲਦਾ ਹੈ।"
        : fixed,
      lines,
      id === 25 ? pct : id === 26 ? years : m,
    );
  }
  if (id <= 38) {
    const rat = t(
      "Find the ratio of the first sum to the second.|पहली और दूसरी राशि का अनुपात ज्ञात कीजिए।|ਪਹਿਲੀ ਤੇ ਦੂਜੀ ਰਕਮ ਦਾ ਅਨੁਪਾਤ ਕੱਢੋ।",
    );
    const part = t(
      "How much was invested at the lower rate?|कम दर पर कितनी राशि लगाई गई थी?|ਘੱਟ ਦਰ ਉੱਤੇ ਕਿੰਨੀ ਰਕਮ ਲਾਈ ਸੀ?",
    );
    if (id === 33 || id === 34) {
      const u = k * 1000 * (1 + (c.hash[6]! % 3)),
        v = k * 1000 * (4 - (c.hash[6]! % 3)),
        w = u + v,
        s = r + 4,
        total = ((w * r + v * 4) * y) / 100;
      return ask(
        t(
          `Of ${m(w)}, one part earns ${R} and the rest ${s}% per annum. The simple interest for ${Y} totals ${m(total)}.|${m(w)} का एक भाग ${R} और शेष ${s}% वार्षिक दर पर लगाया गया। ${Y} में कुल साधारण ब्याज ${m(total)} मिला।|${m(w)} ਦਾ ਇੱਕ ਹਿੱਸਾ ${R} ਅਤੇ ਬਾਕੀ ${s}% ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ਲਾਇਆ ਗਿਆ। ${Y} ਵਿੱਚ ਕੁੱਲ ਸਧਾਰਨ ਵਿਆਜ ${m(total)} ਮਿਲਿਆ।`,
        ) +
          " " +
          (id === 33 ? part : rat),
        id === 33 ? u : ratio(u, v),
        `Suppose the entire ${m(w)} earned ${R} a year.|मान लें कि पूरे ${m(w)} पर सालाना ${R} ब्याज मिलता है।|ਮੰਨ ਲਓ ਕਿ ਸਾਰੀ ਰਕਮ ${m(w)} ਉੱਤੇ ਸਾਲਾਨਾ ${R} ਵਿਆਜ ਮਿਲਦਾ ਹੈ।`,
        [
          f(`${w} × ${r} × ${y} ÷ 100 = ${(w * r * y) / 100}`),
          `The actual interest was ${m(total)}, so the extra interest was|असल में ${m(total)} ब्याज मिला। अतिरिक्त ब्याज हुआ|ਅਸਲ ਵਿੱਚ ${m(total)} ਵਿਆਜ ਮਿਲਿਆ। ਵਾਧੂ ਵਿਆਜ ਬਣਿਆ`,
          `${m(total)} − ${m((w * r * y) / 100)} = ${m((v * 4 * y) / 100)}`,
          `Only the part invested at ${s}% earned this extra interest. The difference in rates is ${s}% − ${R} = 4%.|यह अतिरिक्त ब्याज केवल ${s}% पर लगाई गई राशि से मिला। दरों का अंतर ${s}% − ${R} = 4% है।|ਇਹ ਵਾਧੂ ਵਿਆਜ ਸਿਰਫ਼ ${s}% ਉੱਤੇ ਲਾਈ ਰਕਮ ਤੋਂ ਮਿਲਿਆ। ਦਰਾਂ ਦਾ ਫ਼ਰਕ ${s}% − ${R} = 4% ਹੈ।`,
          `In ${Y}, every ₹100 in this part earned ₹${4 * y} extra. So the amount at ${s}% was|${Y} में इस हिस्से के हर ₹100 पर ₹${4 * y} अधिक मिले। इसलिए ${s}% पर लगाई गई राशि थी|${Y} ਵਿੱਚ ਇਸ ਹਿੱਸੇ ਦੇ ਹਰ ₹100 ਪਿੱਛੇ ₹${4 * y} ਵੱਧ ਮਿਲੇ। ਇਸ ਲਈ ${s}% ਉੱਤੇ ਲਾਈ ਰਕਮ ਸੀ`,
          f(`${(v * 4 * y) / 100} × 100 ÷ (4 × ${y}) = ${v}`),
          `At ${R} — ${m(w)} − ${m(v)} = ${m(u)}|${R} पर शेष राशि — ${m(w)} − ${m(v)} = ${m(u)}|${R} ਉੱਤੇ ਬਾਕੀ ਰਕਮ — ${m(w)} − ${m(v)} = ${m(u)}`,
          id === 34
            ? t(
                "First part to second part|पहले और दूसरे हिस्से का अनुपात|ਪਹਿਲੇ ਤੇ ਦੂਜੇ ਹਿੱਸੇ ਦਾ ਅਨੁਪਾਤ",
              ) + ` — ${u}:${v} = ${ratio(u, v)}`
            : "",
        ],
        m,
        id === 34 ? ["2:1", "3:2", "2:3", "1:2", "4:1"] : [v, w, u / 2],
      );
    }
    const equal = id >= 35,
      s = id === 32 ? r : r + 2,
      n = y + 1;
    const u = equal ? s * n * k * 100 : p,
      v = equal ? r * y * k * 100 : k * 1500;
    const first = (u * r * y) / 100,
      last = (v * s * n) / 100;
    const hideP = [29, 35, 38].includes(id),
      hideR = [30, 32, 36].includes(id),
      hideY = [31, 37].includes(id);
    const firstSum = id === 38 ? t("One sum|एक राशि|ਇੱਕ ਰਕਮ") : m(u);
    const secondSum = hideP ? t("another sum|दूसरी राशि|ਦੂਜੀ ਰਕਮ") : m(v);
    const firstRate = id === 32 ? "x%" : R,
      secondRate = hideR ? "x%" : pct(s);
    const secondTime = hideY ? t("x years|x वर्ष|x ਸਾਲ") : years(n);
    const data = t(
      `${firstSum} is invested at ${firstRate} per annum for ${Y} and ${secondSum} at ${secondRate} per annum for ${secondTime}. Both earn simple interest.|${firstSum} को ${firstRate} वार्षिक दर पर ${Y} के लिए और ${secondSum} को ${secondRate} वार्षिक दर पर ${secondTime} के लिए लगाया गया। दोनों पर साधारण ब्याज मिलता है।|${firstSum} ਨੂੰ ${firstRate} ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ${Y} ਲਈ ਅਤੇ ${secondSum} ਨੂੰ ${secondRate} ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ${secondTime} ਲਈ ਲਾਇਆ ਗਿਆ। ਦੋਵਾਂ ਉੱਤੇ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ।`,
    );
    const given = equal
      ? t(
          "Both earn equal interest.|दोनों का ब्याज बराबर है।|ਦੋਵਾਂ ਦਾ ਵਿਆਜ ਬਰਾਬਰ ਹੈ।",
        )
      : id === 28
        ? ""
        : t(
            `Together they earn ${m(first + last)}.|कुल ब्याज ${m(first + last)} है।|ਕੁੱਲ ਵਿਆਜ ${m(first + last)} ਹੈ।`,
          );
    const task =
      id === 28
        ? t(
            "What is the total interest?|कुल ब्याज कितना होगा?|ਕੁੱਲ ਵਿਆਜ ਕਿੰਨਾ ਹੋਵੇਗਾ?",
          )
        : id === 38
          ? rat
          : missing;
    const stem = [
      data,
      given,
      hideP && id !== 38
        ? t("What was the second sum?|दूसरी राशि कितनी थी?|ਦੂਜੀ ਰਕਮ ਕਿੰਨੀ ਸੀ?")
        : task,
    ]
      .filter(Boolean)
      .join(" ");
    if (id === 38)
      return ask(
        stem,
        ratio(s * n, r * y),
        "To earn equal interest, the deposit earning less per ₹100 must be larger. Reverse the ratio of those two interest amounts.|बराबर ब्याज के लिए कम कमाई वाली जमा बड़ी होनी चाहिए। ₹100 पर मिलने वाले ब्याज का अनुपात उलट दें।|ਬਰਾਬਰ ਵਿਆਜ ਲਈ ਘੱਟ ਕਮਾਈ ਵਾਲੀ ਰਕਮ ਵੱਡੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। ₹100 ਉੱਤੇ ਮਿਲਦੇ ਵਿਆਜ ਦਾ ਅਨੁਪਾਤ ਉਲਟ ਦਿਓ।",
        [
          `${r} × ${y} = ${r * y},  ${s} × ${n} = ${s * n}`,
          `A : B = ${ratio(s * n, r * y)}`,
        ],
        m,
        [ratio(r * y, s * n), "1:1", "3:4", "4:3"],
      );
    if (id === 32)
      return ask(
        stem,
        r,
        "Add the two products of principal and time. Both earn the same rate.|दोनों मूलधनों को उनकी अवधि से गुणा करके जोड़ें। दर एक ही है।|ਦੋਵਾਂ ਰਕਮਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਸਮੇਂ ਨਾਲ ਗੁਣਾ ਕਰ ਕੇ ਜੋੜੋ। ਦਰ ਇੱਕੋ ਹੈ।",
        [
          f(`${u} × ${y} + ${v} × ${n} = ${u * y + v * n}`),
          f(`${first + last} × 100 ÷ ${u * y + v * n} = ${r}%`),
        ],
        pct,
      );
    const value = id === 28 ? first + last : hideP ? v : hideR ? s : n;
    const unit = hideR ? pct : hideY ? years : m;
    return ask(
      stem,
      value,
      equal
        ? "The interest on the first deposit also gives us the interest on the second.|पहली जमा का ब्याज ही दूसरी जमा का ब्याज है।|ਪਹਿਲੀ ਰਕਮ ਦਾ ਵਿਆਜ ਹੀ ਦੂਜੀ ਰਕਮ ਦਾ ਵਿਆਜ ਹੈ।"
        : id === 28
          ? "Work out the two interest amounts separately, then add them.|दोनों का ब्याज अलग-अलग निकालकर जोड़ें।|ਦੋਵਾਂ ਦਾ ਵਿਆਜ ਵੱਖੋ-ਵੱਖ ਕੱਢ ਕੇ ਜੋੜੋ।"
          : "Subtract the first deposit’s interest from the total to find the second deposit’s interest.|कुल ब्याज में से पहली जमा का ब्याज घटाएँ।|ਕੁੱਲ ਵਿਆਜ ਵਿੱਚੋਂ ਪਹਿਲੀ ਰਕਮ ਦਾ ਵਿਆਜ ਘਟਾਓ।",
      [
        f(`${u} × ${r} × ${y} ÷ 100 = ${first}`),
        equal
          ? ""
          : id === 28
            ? f(`${v} × ${s} × ${n} ÷ 100 = ${last}`)
            : `${m(first + last)} − ${m(first)} = ${m(last)}`,
        id === 28
          ? `${m(first)} + ${m(last)} = ${m(value)}`
          : solve(
              `${last} × 100 ÷ (${hideP ? s : v} × ${hideY ? s : n})`,
              value,
              unit,
            ),
      ],
      unit,
    );
  }
  if (id <= 41) {
    const d = id === 41 ? 2 * a : (p * 2 * y) / 100;
    if (id === 41)
      return ask(
        `Extending a deposit of ${P} to ${years(y + 2)} increases the simple interest by ${m(d)} at ${R} per annum. What was the original term?|${P} की जमा अवधि बढ़ाकर ${years(y + 2)} करने पर ${R} वार्षिक दर से ${m(d)} अधिक साधारण ब्याज मिलता है। पहले अवधि कितनी थी?|${P} ਦੀ ਮਿਆਦ ਵਧਾ ਕੇ ${years(y + 2)} ਕਰਨ ਨਾਲ ${R} ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ${m(d)} ਵੱਧ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਪਹਿਲਾਂ ਮਿਆਦ ਕਿੰਨੀ ਸੀ?`,
        y,
        annual,
        [`${m(d)} ÷ ${m(a)} = 2`, `${years(y + 2)} − ${years(2)} = ${Y}`],
        years,
      );
    const intro =
      id === 39
        ? `The annual simple interest rate on ${P} rises from ${R} to ${r + 2}%. How much extra interest will this earn in ${Y}?|${P} पर साधारण ब्याज की वार्षिक दर ${R} से बढ़कर ${r + 2}% हो गई। ${Y} में कितना अतिरिक्त ब्याज मिलेगा?|${P} ਉੱਤੇ ਸਧਾਰਨ ਵਿਆਜ ਦੀ ਸਾਲਾਨਾ ਦਰ ${R} ਤੋਂ ਵਧ ਕੇ ${r + 2}% ਹੋ ਗਈ। ${Y} ਵਿੱਚ ਕਿੰਨਾ ਵਾਧੂ ਵਿਆਜ ਮਿਲੇਗਾ?`
        : `At a revised annual rate of ${r + 2}%, a deposit of ${P} earns ${m(d)} more simple interest in ${Y} than before. Find the earlier rate.|नई वार्षिक दर ${r + 2}% होने पर ${P} पर ${Y} में पहले से ${m(d)} अधिक साधारण ब्याज मिला। पुरानी दर कितनी थी?|ਨਵੀਂ ਸਾਲਾਨਾ ਦਰ ${r + 2}% ਹੋਣ ਨਾਲ ${P} ਉੱਤੇ ${Y} ਵਿੱਚ ਪਹਿਲਾਂ ਨਾਲੋਂ ${m(d)} ਵੱਧ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਿਆ। ਪਹਿਲੀ ਦਰ ਕਿੰਨੀ ਸੀ?`;
    return ask(
      intro,
      id === 39 ? d : r,
      "Only the change in rate accounts for the extra interest.|अतिरिक्त ब्याज केवल दर बढ़ने से मिला।|ਵਾਧੂ ਵਿਆਜ ਸਿਰਫ਼ ਦਰ ਵਧਣ ਕਰਕੇ ਮਿਲਿਆ।",
      id === 39
        ? [`${r + 2}% − ${R} = 2%`, f(`${p} × 2 × ${y} ÷ 100 = ${d}`)]
        : [f(`${d} × 100 ÷ (${p} × ${y}) = 2%`), `${r + 2}% − 2% = ${R}`],
      id === 39 ? m : pct,
    );
  }
  if (id <= 45) {
    const L = m(p / 2),
      term = years(y + 2),
      sum = a * (y + 1);
    const loan = t(
      `A loan of ${P} runs for ${term} at ${R} per annum. Simple interest is charged only on the unpaid principal.|${P} का ऋण ${term} के लिए ${R} वार्षिक दर पर लिया गया। साधारण ब्याज केवल बकाया मूलधन पर लगता है।|${P} ਦਾ ਕਰਜ਼ਾ ${term} ਲਈ ${R} ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ਲਿਆ ਗਿਆ। ਸਧਾਰਨ ਵਿਆਜ ਸਿਰਫ਼ ਬਾਕੀ ਮੂਲ ਰਕਮ ਉੱਤੇ ਲੱਗਦਾ ਹੈ।`,
    );
    const time = id === 44 ? t("x years|x वर्ष|x ਸਾਲ") : Y;
    const pay = id === 43 ? "₹x" : L;
    const detail =
      id === 45
        ? `How much interest is saved by repaying ${L} after ${Y} instead of at maturity?|अंत में चुकाने के बजाय ${Y} बाद ${L} मूलधन लौटाने से कितना ब्याज बचेगा?|ਅਖ਼ੀਰ ਦੀ ਥਾਂ ${Y} ਬਾਅਦ ${L} ਮੂਲ ਰਕਮ ਮੋੜਨ ਨਾਲ ਕਿੰਨਾ ਵਿਆਜ ਬਚੇਗਾ?`
        : `After ${time}, the borrower repays ${pay} of the principal.|${time} बाद मूलधन में से ${pay} चुकाए गए।|${time} ਬਾਅਦ ਮੂਲ ਰਕਮ ਵਿੱਚੋਂ ${pay} ਮੋੜ ਦਿੱਤੇ ਗਏ।`;
    const end =
      id === 45
        ? ""
        : id === 42
          ? t("Find the total interest.|कुल ब्याज कितना लगा?|ਕੁੱਲ ਵਿਆਜ ਕਿੰਨਾ ਲੱਗਿਆ?")
          : t(
              `The total interest is ${m(sum)}.|कुल ब्याज ${m(sum)} है।|ਕੁੱਲ ਵਿਆਜ ${m(sum)} ਹੈ।`,
            ) +
            " " +
            missing;
    return ask(
      [loan, t(detail), end].join(" ").trim(),
      [sum, p / 2, y, a][id - 42]!,
      "The repaid part stops earning interest for the lender from the date of payment.|जितना मूलधन चुका दिया गया, उस पर आगे ब्याज नहीं लगेगा।|ਜਿੰਨੀ ਮੂਲ ਰਕਮ ਮੋੜ ਦਿੱਤੀ, ਉਸ ਉੱਤੇ ਅੱਗੇ ਵਿਆਜ ਨਹੀਂ ਲੱਗੇਗਾ।",
      [
        annual,
        id === 42 || id === 45
          ? f(`${p / 2} × ${r} × 2 ÷ 100 = ${a}`)
          : `${m(a * (y + 2))} − ${m(sum)} = ${m(a)}`,
        id === 42
          ? `${m(a * (y + 2))} − ${m(a)} = ${m(sum)}`
          : id === 43
            ? f(`${a} × 100 ÷ (${r} × 2) = ${p / 2}`)
            : id === 44
              ? f(`${y + 2} − ${a} ÷ ${a / 2} = ${y}`)
              : "",
      ],
      id === 44 ? years : m,
    );
  }
  if (id <= 49) {
    const amount = id === 48 ? "₹x" : P,
      s = id === 47 ? "x%" : pct(r + 3),
      time = id === 49 ? t("x years|x वर्ष|x ਸਾਲ") : Y,
      gain = (p * 3 * y) / 100;
    const intro = t(
      `A trader borrows ${amount} at ${R} and lends it at ${s} for the same ${time}.|एक व्यापारी ${amount} को ${R} पर उधार लेकर उसी अवधि के लिए ${s} पर दे देता है। अवधि ${time} है।|ਇੱਕ ਵਪਾਰੀ ${amount} ਨੂੰ ${R} ਉੱਤੇ ਉਧਾਰ ਲੈ ਕੇ ਉਸੇ ਸਮੇਂ ਲਈ ${s} ਉੱਤੇ ਅੱਗੇ ਦੇ ਦਿੰਦਾ ਹੈ। ਮਿਆਦ ${time} ਹੈ।`,
    );
    const task =
      id === 46
        ? t("Find the net gain.|शुद्ध लाभ कितना है?|ਸ਼ੁੱਧ ਲਾਭ ਕਿੰਨਾ ਹੈ?")
        : t(`The gain is ${m(gain)}.|लाभ ${m(gain)} है।|ਲਾਭ ${m(gain)} ਹੈ।`) +
          " " +
          missing;
    return ask(
      [intro, S, task].join(" "),
      [gain, r + 3, p, y][id - 46]!,
      "The profit is the interest received less the interest paid.|मिले हुए ब्याज में से चुकाया गया ब्याज घटाने पर लाभ मिलता है।|ਮਿਲੇ ਵਿਆਜ ਵਿੱਚੋਂ ਦਿੱਤਾ ਵਿਆਜ ਘਟਾ ਕੇ ਲਾਭ ਮਿਲਦਾ ਹੈ।",
      [
        id === 47
          ? f(`${gain} × 100 ÷ (${p} × ${y}) = 3%`)
          : `${r + 3}% − ${R} = 3%`,
        [
          f(`${p} × 3 × ${y} ÷ 100 = ${gain}`),
          `${R} + 3% = ${s === "x%" ? r + 3 : s}%`,
          f(`${gain} × 100 ÷ (3 × ${y}) = ${p}`),
          f(`${gain} × 100 ÷ (3 × ${p}) = ${y}`),
        ][id - 46]!,
      ],
      id === 47 ? pct : id === 49 ? years : m,
    );
  }
  const n = 30 * y,
    u = k * 3600,
    amt = k * 30 * y;
  if (id === 52)
    return ask(
      `On ${m(3650 * k)} at 10% simple interest per annum for 72 days, how much more interest does a 360-day year give than a 365-day year?|${m(3650 * k)} पर 10% वार्षिक दर से 72 दिन का साधारण ब्याज निकालते समय 365 की जगह 360 दिन का वर्ष मानने पर कितना अधिक ब्याज मिलेगा?|${m(3650 * k)} ਉੱਤੇ 10% ਸਾਲਾਨਾ ਦਰ ਨਾਲ 72 ਦਿਨ ਦਾ ਸਧਾਰਨ ਵਿਆਜ ਕੱਢਣ ਵੇਲੇ 365 ਦੀ ਥਾਂ 360 ਦਿਨ ਦਾ ਸਾਲ ਮੰਨਣ ਨਾਲ ਕਿੰਨਾ ਵੱਧ ਵਿਆਜ ਮਿਲੇਗਾ?`,
      k,
      `The same yearly interest of ${m(365 * k)} is spread over fewer days.|साल का ${m(365 * k)} ब्याज कम दिनों में बाँटने से रोज़ का ब्याज बढ़ेगा।|ਸਾਲ ਦਾ ${m(365 * k)} ਵਿਆਜ ਘੱਟ ਦਿਨਾਂ ਵਿੱਚ ਵੰਡਣ ਨਾਲ ਰੋਜ਼ ਦਾ ਵਿਆਜ ਵਧੇਗਾ।`,
      [
        f(`${365 * k} × 72 ÷ 360 = ${73 * k}`),
        f(`${365 * k} × 72 ÷ 365 = ${72 * k}`),
        `${m(73 * k)} − ${m(72 * k)} = ${m(k)}`,
      ],
    );
  const data = t(
    `A deposit of ${m(u)} earns simple interest at 10% per annum. Take a year as 360 days.|${m(u)} पर 10% वार्षिक साधारण ब्याज मिलता है। एक वर्ष में 360 दिन मानें।|${m(u)} ਉੱਤੇ 10% ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਇੱਕ ਸਾਲ ਵਿੱਚ 360 ਦਿਨ ਮੰਨੋ।`,
  );
  return ask(
    data +
      " " +
      t(
        id === 50
          ? `Find the interest for ${days(n)}.|${days(n)} का ब्याज कितना होगा?|${days(n)} ਦਾ ਵਿਆਜ ਕਿੰਨਾ ਹੋਵੇਗਾ?`
          : `In how many days will it earn ${m(amt)}?|${m(amt)} ब्याज कितने दिन में मिलेगा?|${m(amt)} ਵਿਆਜ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਮਿਲੇਗਾ?`,
      ),
    id === 50 ? amt : n,
    "Divide the yearly interest by 360 to get one day’s interest.|एक दिन का ब्याज निकालने के लिए साल के ब्याज को 360 से भाग दें।|ਇੱਕ ਦਿਨ ਦਾ ਵਿਆਜ ਕੱਢਣ ਲਈ ਸਾਲ ਦੇ ਵਿਆਜ ਨੂੰ 360 ਨਾਲ ਭਾਗ ਦਿਓ।",
    [
      f(`${u} × 10 ÷ 100 ÷ 360 = ${k}`),
      id === 50 ? `₹${k} × ${n} = ${m(amt)}` : `${m(amt)} ÷ ₹${k} = ${days(n)}`,
    ],
    id === 50 ? m : days,
    [n - 30, n + 30, n + 60].map((v) => (id === 50 ? v * k : v)),
  );
}
