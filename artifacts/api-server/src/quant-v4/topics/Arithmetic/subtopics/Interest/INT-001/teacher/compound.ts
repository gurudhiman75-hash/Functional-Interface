import { cash as m, math as f, pct, round, type Lesson } from "./lesson";
export function compound(c: Lesson) {
  const { id, t, k, p, y, ask, years, months, hash } = c;
  const annual = t(
    "Interest is compounded annually.|ब्याज सालाना जुड़ता है।|ਵਿਆਜ ਹਰ ਸਾਲ ਜੁੜਦਾ ਹੈ।",
  );
  const principal = t(
    "What sum was invested?|कितनी राशि लगाई गई थी?|ਕਿੰਨੀ ਰਕਮ ਲਾਈ ਗਈ ਸੀ?",
  );
  const interest = t(
    "How much interest was earned?|कितना ब्याज मिला?|ਕਿੰਨਾ ਵਿਆਜ ਮਿਲਿਆ?",
  );
  const amount = t(
    "Find the final amount.|अंत में कुल कितनी राशि मिलेगी?|ਅਖ਼ੀਰ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੀ ਰਕਮ ਮਿਲੇਗੀ?",
  );
  const rate = t(
    "Find the annual rate of interest.|ब्याज की वार्षिक दर कितनी है?|ਵਿਆਜ ਦੀ ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਹੈ?",
  );
  const grow =
    "Each year, interest is added to the balance before the next year begins.|हर साल का ब्याज जुड़ने के बाद अगला ब्याज बढ़ी हुई राशि पर मिलता है।|ਹਰ ਸਾਲ ਦਾ ਵਿਆਜ ਜੁੜਨ ਮਗਰੋਂ ਅਗਲਾ ਵਿਆਜ ਵਧੀ ਹੋਈ ਰਕਮ ਉੱਤੇ ਮਿਲਦਾ ਹੈ।";
  const back =
    "To go back one year, divide by the same number that multiplied the balance.|एक साल पीछे जाने के लिए राशि को उसी संख्या से भाग दें जिससे वह बढ़ी थी।|ਇੱਕ ਸਾਲ ਪਿੱਛੇ ਜਾਣ ਲਈ ਰਕਮ ਨੂੰ ਉਸੇ ਸੰਖਿਆ ਨਾਲ ਭਾਗ ਦਿਓ ਜਿਸ ਨਾਲ ਗੁਣਾ ਕੀਤਾ ਸੀ।";
  const rise =
    "The interest also grows at the same rate as the deposit.|हर साल मिलने वाला ब्याज भी जमा राशि की दर से ही बढ़ता है।|ਹਰ ਸਾਲ ਮਿਲਣ ਵਾਲਾ ਵਿਆਜ ਵੀ ਜਮ੍ਹਾਂ ਰਕਮ ਦੀ ਦਰ ਨਾਲ ਹੀ ਵਧਦਾ ਹੈ।";
  const n = 2 + (hash[4]! % 2),
    R = [5, 10, 15][hash[5]! % 3]!,
    g = 1 + R / 100,
    u = k * 8000;
  const A = (j: number) => round(u * g ** j),
    J = (j: number) => round(A(j) - A(j - 1)),
    U = m(u);
  const factor = f(`1+${R} ÷ 100 = ${g}`);
  const yearly = (j: number) =>
    Array.from({ length: j }, (_, i) => `${m(A(i))} × ${g} = ${m(A(i + 1))}`);
  const after = t(
    `At ${R}% per annum, |${R}% वार्षिक दर पर |${R}% ਸਾਲਾਨਾ ਦਰ ਨਾਲ `,
  );
  if (id <= 58) {
    const end = m(A(n)),
      gain = m(A(n) - u);
    const terms = t(
      `for ${years(n)} at ${R}% per annum|${R}% वार्षिक दर पर ${years(n)} के लिए|${R}% ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${years(n)} ਲਈ`,
    );
    const text =
      id <= 54
        ? t(
            `${U} is invested ${terms}.|${U} को ${terms} लगाया गया।|${U} ਨੂੰ ${terms} ਲਾਇਆ ਗਿਆ।`,
          )
        : id <= 56
          ? t(
              `A deposit held ${terms} ${id === 55 ? "amounts to " + end : "earns " + gain + " in interest"}.|${terms} जमा करने पर ${id === 55 ? "कुल राशि " + end + " हुई" : gain + " ब्याज मिला"}।|${terms} ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਉੱਤੇ ${id === 55 ? "ਕੁੱਲ ਰਕਮ " + end + " ਬਣੀ" : gain + " ਵਿਆਜ ਮਿਲਿਆ"}।`,
            )
          : id === 57
            ? t(
                `${U} grows to ${end} in ${years(n)}.|${U} की राशि ${years(n)} में ${end} हो जाती है।|${U} ਦੀ ਰਕਮ ${years(n)} ਵਿੱਚ ${end} ਹੋ ਜਾਂਦੀ ਹੈ।`,
              )
            : t(
                `${after}how many years will it take for ${U} to grow to ${end}?|${after}${U} कितने साल में ${end} हो जाएँगे?|${after}${U} ਕਿੰਨੇ ਸਾਲਾਂ ਵਿੱਚ ${end} ਹੋ ਜਾਣਗੇ?`,
              );
    const step =
      id === 57
        ? [
            f(`${A(n)} ÷ ${u} = ${round(g ** n * 1e6) / 1e6} = ${g}^{${n}}`),
            f(`(${g}−1) × 100 = ${R}%`),
          ]
        : id === 55 || id === 56
          ? [
              factor,
              f(
                `${id === 55 ? A(n) : round(A(n) - u)} ÷ (${g}^{${n}}${id === 56 ? "−1" : ""}) = ${u}`,
              ),
            ]
          : [
              factor,
              ...yearly(n),
              id === 54
                ? `${end} − ${U} = ${gain}`
                : id === 58
                  ? `${U} → ${end} : ${years(n)}`
                  : "",
            ];
    return ask(
      [
        text,
        annual,
        [amount, interest, principal, principal, rate, ""][id - 53],
      ]
        .join(" ")
        .trim(),
      [A(n), A(n) - u, u, u, R, n][id - 53]!,
      id === 55
        ? back
        : id === 56
          ? "Subtract 1 from the growth of ₹1 to keep just the interest.|₹1 की अंतिम राशि से ₹1 घटाने पर केवल ब्याज बचता है।|₹1 ਦੀ ਅੰਤਿਮ ਰਕਮ ਵਿੱਚੋਂ ₹1 ਘਟਾਉਣ ਨਾਲ ਸਿਰਫ਼ ਵਿਆਜ ਬਚਦਾ ਹੈ।"
          : id === 57
            ? "Divide the amount by the principal. The same factor was applied once each year.|कुल राशि को मूलधन से भाग दें। हर साल एक ही संख्या से गुणा हुआ है।|ਕੁੱਲ ਰਕਮ ਨੂੰ ਮੁੱਢਲੀ ਰਕਮ ਨਾਲ ਭਾਗ ਦਿਓ। ਹਰ ਸਾਲ ਇੱਕੋ ਸੰਖਿਆ ਨਾਲ ਗੁਣਾ ਹੋਇਆ ਹੈ।"
            : grow,
      step,
      id === 57 ? pct : id === 58 ? years : m,
    );
  }
  if (id === 59 || id === 60 || id === 61 || id === 62 || id === 66) {
    const year = t(n === 2 ? "second|दूसरे|ਦੂਜੇ" : "third|तीसरे|ਤੀਜੇ");
    const entry = t(
      `The interest for the ${year} year alone is ${m(J(n))}.|केवल ${year} साल का ब्याज ${m(J(n))} है।|ਸਿਰਫ਼ ${year} ਸਾਲ ਦਾ ਵਿਆਜ ${m(J(n))} ਹੈ।`,
    );
    const why =
      "One year’s interest is calculated on the balance at the start of that year.|किसी भी साल का ब्याज उस साल की शुरुआत की राशि पर लगता है।|ਕਿਸੇ ਵੀ ਸਾਲ ਦਾ ਵਿਆਜ ਉਸ ਸਾਲ ਦੇ ਸ਼ੁਰੂ ਦੀ ਰਕਮ ਉੱਤੇ ਲੱਗਦਾ ਹੈ।";
    if (id === 59)
      return ask(
        annual +
          " " +
          t(
            `${after}how much interest does ${U} earn during the ${year} year alone?|${after}${U} पर केवल ${year} साल में कितना ब्याज मिलेगा?|${after}${U} ਉੱਤੇ ਸਿਰਫ਼ ${year} ਸਾਲ ਵਿੱਚ ਕਿੰਨਾ ਵਿਆਜ ਮਿਲੇਗਾ?`,
          ),
        J(n),
        why,
        [...yearly(n - 1), f(`${A(n - 1)} × ${R} ÷ 100 = ${J(n)}`)],
      );
    if (id === 60)
      return ask(
        [
          annual,
          entry,
          t(
            `The rate is ${R}% per annum.|वार्षिक दर ${R}% है।|ਸਾਲਾਨਾ ਦਰ ${R}% ਹੈ।`,
          ),
          principal,
        ].join(" "),
        u,
        why,
        [
          f(`${J(n)} × 100 ÷ ${R} = ${A(n - 1)}`),
          f(`${A(n - 1)} ÷ ${g}^{${n - 1}} = ${u}`),
        ],
      );
    if (id === 61)
      return ask(
        [
          t(
            `The initial deposit is ${U}.|शुरुआती जमा ${U} है।|ਸ਼ੁਰੂਆਤੀ ਜਮ੍ਹਾਂ ਰਕਮ ${U} ਹੈ।`,
          ),
          annual,
          entry,
          rate,
        ].join(" "),
        R,
        "Try the rates in the options. The correct one must give exactly the stated interest for that year.|विकल्पों की दरें जाँचें। सही दर से उस साल का दिया हुआ ब्याज ही मिलना चाहिए।|ਚੋਣਾਂ ਵਿੱਚ ਦਿੱਤੀਆਂ ਦਰਾਂ ਪਰਖੋ। ਸਹੀ ਦਰ ਨਾਲ ਉਸ ਸਾਲ ਦਾ ਦਿੱਤਾ ਹੋਇਆ ਵਿਆਜ ਹੀ ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ।",
        [factor, ...yearly(n - 1), f(`${A(n - 1)} × ${R} ÷ 100 = ${J(n)}`)],
        pct,
        [5, 10, 15, 20],
      );
    if (id === 62)
      return ask(
        annual +
          " " +
          t(
            `${after}the balance at the end of the ${year} year is ${m(A(n))}. What was it at the start of that year?|${after}${year} साल के अंत में राशि ${m(A(n))} थी। उस साल की शुरुआत में कितनी थी?|${after}${year} ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਰਕਮ ${m(A(n))} ਸੀ। ਉਸ ਸਾਲ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਕਿੰਨੀ ਸੀ?`,
          ),
        A(n - 1),
        back,
        [factor, `${m(A(n))} ÷ ${g} = ${m(A(n - 1))}`],
      );
    return ask(
      annual +
        " " +
        t(
          `The first year’s interest is ${m(J(1))} at ${R}% per annum. How much interest accrues in the second year?|${R}% वार्षिक दर पर पहले साल का ब्याज ${m(J(1))} है। दूसरे साल का ब्याज कितना होगा?|${R}% ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਪਹਿਲੇ ਸਾਲ ਦਾ ਵਿਆਜ ${m(J(1))} ਹੈ। ਦੂਜੇ ਸਾਲ ਦਾ ਵਿਆਜ ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
        ),
      J(2),
      rise,
      [factor, `${m(J(1))} × ${g} = ${m(J(2))}`],
    );
  }
  if ([63, 64, 105, 106, 137, 138, 145].includes(id)) {
    const useJ = [63, 105, 106].includes(id),
      j = id === 105 ? 1 : id === 106 ? 2 : id === 63 ? 2 : id === 64 ? 1 : 2;
    const gap = id === 145 ? 2 : 1,
      L = useJ ? J(j) : A(j),
      H = useJ ? J(j + gap) : A(j + gap);
    const data = useJ
      ? `The interest earned in years ${j} and ${j + 1} is ${m(L)} and ${m(H)}, respectively.|वर्ष ${j} और वर्ष ${j + 1} में क्रमशः ${m(L)} और ${m(H)} ब्याज मिला।|ਸਾਲ ${j} ਅਤੇ ਸਾਲ ${j + 1} ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${m(L)} ਅਤੇ ${m(H)} ਵਿਆਜ ਮਿਲਿਆ।`
      : `A deposit amounts to ${m(L)} after ${years(j)} and ${m(H)} after ${years(j + gap)}.|एक जमा राशि ${years(j)} में ${m(L)} और ${years(j + gap)} में ${m(H)} हो जाती है।|ਜਮ੍ਹਾਂ ਰਕਮ ${years(j)} ਵਿੱਚ ${m(L)} ਅਤੇ ${years(j + gap)} ਵਿੱਚ ${m(H)} ਹੋ ਜਾਂਦੀ ਹੈ।`;
    const inv = [64, 106, 138].includes(id);
    return ask(
      [t(data), annual, inv ? principal : rate].join(" "),
      inv ? u : R,
      useJ
        ? rise
        : gap === 1
          ? "The increase over one year is interest on the earlier balance.|एक साल की बढ़ोतरी पिछली राशि पर मिला ब्याज है।|ਇੱਕ ਸਾਲ ਦਾ ਵਾਧਾ ਪਿਛਲੀ ਰਕਮ ਉੱਤੇ ਮਿਲਿਆ ਵਿਆਜ ਹੈ।"
          : "The second amount includes two more years of interest, so take the square root of the ratio.|दो साल का अंतर है, इसलिए राशियों के अनुपात का वर्गमूल लें।|ਦੋ ਸਾਲ ਦਾ ਫ਼ਰਕ ਹੈ, ਇਸ ਲਈ ਰਕਮਾਂ ਦੇ ਅਨੁਪਾਤ ਦਾ ਵਰਗਮੂਲ ਲਓ।",
      [
        f(`${H} ÷ ${L} = ${g}${gap === 2 ? "^2" : ""}`),
        f(`(${g}−1) × 100 = ${R}%`),
        id === 106 ? f(`${L} × 100 ÷ ${R} = ${A(j - 1)}`) : "",
        inv
          ? f(`${A(useJ ? j - 1 : j)} ÷ ${g}^{${useJ ? j - 1 : j}} = ${u}`)
          : "",
      ],
      inv ? m : pct,
    );
  }
  if (id === 65)
    return ask(
      annual +
        " " +
        t(
          `${after}by how much does the value of a deposit of ${U} increase between the end of the second year and the end of the fourth year?|${after}${U} की जमा में दूसरे साल के अंत से चौथे साल के अंत तक कितनी वृद्धि होगी?|${after}${U} ਦੀ ਜਮ੍ਹਾਂ ਰਕਮ ਵਿੱਚ ਦੂਜੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਤੋਂ ਚੌਥੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਤੱਕ ਕਿੰਨਾ ਵਾਧਾ ਹੋਵੇਗਾ?`,
        ),
      A(4) - A(2),
      "The balance after two years earns interest for two more years.|दो साल बाद की राशि पर दो साल और ब्याज मिलेगा।|ਦੋ ਸਾਲ ਬਾਅਦ ਦੀ ਰਕਮ ਉੱਤੇ ਦੋ ਸਾਲ ਹੋਰ ਵਿਆਜ ਮਿਲੇਗਾ।",
      [
        f(`${u} × ${g}^2 = ${A(2)}`),
        f(`${A(2)} × (${g}^2−1) = ${round(A(4) - A(2))}`),
      ],
    );
  if (id <= 74) {
    const q = id === 69 || id === 70 || id === 72 ? 4 : id >= 73 ? 1 : 2;
    const per = q === 4 ? [2, 3, 4][y - 2]! : q === 2 ? [4, 5, 6][y - 2]! : R;
    const periods = q === 4 ? 2 : n,
      time = (periods * 12) / q,
      nom = q * per,
      z = 1 + per / 100;
    const base = k * 10000,
      end = round(base * z ** periods),
      gain = round(end - base);
    const schedule = t(
      q === 4
        ? "quarterly|हर तीन महीने|ਹਰ ਤਿੰਨ ਮਹੀਨੇ"
        : q === 2
          ? "every six months|हर छह महीने|ਹਰ ਛੇ ਮਹੀਨੇ"
          : "annually|हर साल|ਹਰ ਸਾਲ",
    );
    const period = q === 1 ? years(periods) : months(time);
    const intro = t(
      `Interest is compounded ${schedule}.|ब्याज ${schedule} मूलधन में जोड़ा जाता है।|ਵਿਆਜ ${schedule} ਮੂਲ ਰਕਮ ਵਿੱਚ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ।`,
    );
    const label = id === 71 ? "x%" : pct(nom),
      duration = id === 72 ? t("x months|x महीने|x ਮਹੀਨੇ") : period;
    const sum = id === 69 || id === 70 ? "₹x" : m(base);
    const given = t(
      `${sum} is invested at ${label} per annum for ${duration}.|${sum} को ${label} वार्षिक दर पर ${duration} के लिए जमा किया गया।|${sum} ਨੂੰ ${label} ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ${duration} ਲਈ ਜਮ੍ਹਾਂ ਕਰਵਾਇਆ ਗਿਆ।`,
    );
    const task =
      id === 70
        ? t(
            `The interest is ${m(gain)}. Find x.|ब्याज ${m(gain)} है। x ज्ञात कीजिए।|ਵਿਆਜ ${m(gain)} ਹੈ। x ਕੱਢੋ।`,
          )
        : id >= 69 && id <= 72
          ? t(
              `The final balance is ${m(end)}. Find x.|अंतिम राशि ${m(end)} है। x ज्ञात कीजिए।|ਅੰਤਿਮ ਰਕਮ ${m(end)} ਹੈ। x ਕੱਢੋ।`,
            )
          : id === 67 || id === 73
            ? amount
            : interest;
    const why =
      id === 71
        ? `The amount grows by the same factor every six months. There are ${periods} such periods.|हर छह महीने में राशि एक ही गुणक से बढ़ती है। ऐसी ${periods} अवधियाँ हैं।|ਹਰ ਛੇ ਮਹੀਨੇ ਬਾਅਦ ਰਕਮ ਇੱਕੋ ਗੁਣਕ ਨਾਲ ਵਧਦੀ ਹੈ। ਅਜਿਹੀਆਂ ${periods} ਮਿਆਦਾਂ ਹਨ।`
        : q === 1
          ? grow
          : `The year has ${q} equal interest periods, so divide the annual rate by ${q}.|साल में ${q} बार ब्याज जुड़ता है। एक अवधि की दर के लिए वार्षिक दर को ${q} से भाग दें।|ਸਾਲ ਵਿੱਚ ${q} ਵਾਰ ਵਿਆਜ ਜੁੜਦਾ ਹੈ। ਇੱਕ ਮਿਆਦ ਦੀ ਦਰ ਲਈ ਸਾਲਾਨਾ ਦਰ ਨੂੰ ${q} ਨਾਲ ਭਾਗ ਦਿਓ।`;
    const lines =
      id === 71
        ? [
            f(`${end} ÷ ${base} = ${z}^{${periods}}`),
            f(`(${z}−1) × 100 = ${per}%`),
            `2 × ${per}% = ${nom}%`,
          ]
        : [
            q > 1 ? `${nom}% ÷ ${q} = ${per}%` : f(`1+${per} ÷ 100 = ${z}`),
            q > 1
              ? `At ${per}%, each ₹1 becomes ₹${z} in one period.|${per}% पर एक अवधि में ₹1 बढ़कर ₹${z} हो जाता है।|${per}% ਦੀ ਦਰ ਨਾਲ ਇੱਕ ਮਿਆਦ ਵਿੱਚ ₹1 ਵਧ ਕੇ ₹${z} ਹੋ ਜਾਂਦਾ ਹੈ।`
              : "",
            q > 1 && id !== 72 ? `${time} ÷ ${12 / q} = ${periods}` : "",
            id === 69 || id === 70
              ? f(
                  `${id === 69 ? end : gain} ÷ (${z}^{${periods}}${id === 70 ? "−1" : ""}) = ${base}`,
                )
              : f(`${base} × ${z}^{${periods}} = ${end}`),
            id === 68 || id === 74
              ? `${m(end)} − ${m(base)} = ${m(gain)}`
              : id === 72
                ? `2 × 3 = ${months(6)}`
                : "",
          ];
    return ask(
      [given, intro, task].join(" "),
      [end, gain, base, base, nom, time, end, gain][id - 67]!,
      why,
      lines,
      id === 71 ? pct : id === 72 ? months : m,
      id === 72 ? [3, 9, 12] : [],
    );
  }

  if (id <= 78) {
    const s = 2 * y + 4,
      z = 1 + s / 200,
      e = round((z * z - 1) * 100),
      end = round(p * z * z),
      extra = round((p * (e - s)) / 100);
    const why = `Every six months, the rate is half the annual rate. The second half also earns interest on the first half’s interest.|छह महीने की दर वार्षिक दर की आधी है। दूसरी छमाही में पहली छमाही के ब्याज पर भी ब्याज मिलता है।|ਛੇ ਮਹੀਨਿਆਂ ਦੀ ਦਰ ਸਾਲਾਨਾ ਦਰ ਤੋਂ ਅੱਧੀ ਹੈ। ਦੂਜੇ ਛੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ਪਹਿਲੇ ਛੇ ਮਹੀਨਿਆਂ ਦੇ ਵਿਆਜ ਉੱਤੇ ਵੀ ਵਿਆਜ ਮਿਲਦਾ ਹੈ।`;
    const steps = [`${s}% ÷ 2 = ${s / 2}%`, f(`100 × ${z}^2 = ${100 + e}`)];
    if (id === 75)
      return ask(
        `For a one-year deposit of ${m(p)} at ${s}% per annum, how much more does half-yearly compounding pay than annual compounding?|${m(p)} को एक साल के लिए ${s}% वार्षिक दर पर जमा किया गया। सालाना के बजाय छमाही चक्रवृद्धि ब्याज से कितना अधिक मिलेगा?|${m(p)} ਇੱਕ ਸਾਲ ਲਈ ${s}% ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ਜਮ੍ਹਾਂ ਕਰਵਾਏ। ਸਾਲ ਦੀ ਥਾਂ ਹਰ ਛੇ ਮਹੀਨੇ ਵਿਆਜ ਜੁੜਨ ਨਾਲ ਕਿੰਨਾ ਵੱਧ ਮਿਲੇਗਾ?`,
        extra,
        why,
        [...steps, f(`${p} × (${e}−${s}) ÷ 100 = ${extra}`)],
      );
    if (id === 76)
      return ask(
        `A bank pays ${s}% per annum, compounded half-yearly. What is the effective annual rate?|एक बैंक ${s}% वार्षिक दर से हर छह महीने ब्याज जोड़ता है। प्रभावी वार्षिक दर कितनी है?|ਇੱਕ ਬੈਂਕ ${s}% ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਹਰ ਛੇ ਮਹੀਨੇ ਵਿਆਜ ਜੋੜਦਾ ਹੈ। ਅਸਲ ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਬਣਦੀ ਹੈ?`,
        e,
        why,
        [...steps, `${100 + e} − 100 = ${e}%`],
        pct,
        [s, s / 2, 2 * s],
      );
    if (id === 77)
      return ask(
        `A deposit earns ${e}% in a year with half-yearly compounding. What annual rate did the bank quote?|छमाही चक्रवृद्धि ब्याज से एक साल में ${e}% की बढ़ोतरी हुई। बैंक ने कितनी वार्षिक दर बताई थी?|ਹਰ ਛੇ ਮਹੀਨੇ ਵਿਆਜ ਜੁੜਨ ਨਾਲ ਇੱਕ ਸਾਲ ਵਿੱਚ ${e}% ਵਾਧਾ ਹੋਇਆ। ਬੈਂਕ ਨੇ ਕਿੰਨੀ ਸਾਲਾਨਾ ਦਰ ਦੱਸੀ ਸੀ?`,
        s,
        "₹100 grows in two equal steps. Take the square root of the yearly multiplier.|₹100 पर दो बार समान दर से ब्याज जुड़ता है। साल भर के गुणक का वर्गमूल लें।|₹100 ਉੱਤੇ ਦੋ ਵਾਰ ਇੱਕੋ ਦਰ ਨਾਲ ਵਿਆਜ ਜੁੜਦਾ ਹੈ। ਸਾਲ ਦੇ ਗੁਣਕ ਦਾ ਵਰਗਮੂਲ ਲਓ।",
        [f(`${100 + e} ÷ 100 = ${z}^2`), f(`2 × (${z}−1) × 100 = ${s}%`)],
        pct,
      );
    return ask(
      `${m(p)} becomes ${m(end)} in one year at a quoted annual rate of ${s}%. How often is interest added?|${s}% की घोषित वार्षिक दर पर ${m(p)} एक साल में ${m(end)} हो जाते हैं। ब्याज कितनी बार जोड़ा जाता है?|${s}% ਦੀ ਦੱਸੀ ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${m(p)} ਇੱਕ ਸਾਲ ਵਿੱਚ ${m(end)} ਹੋ ਜਾਂਦੇ ਹਨ। ਵਿਆਜ ਕਿੰਨੀ ਵਾਰ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ?`,
      t("Half-yearly|हर छह महीने|ਹਰ ਛੇ ਮਹੀਨੇ"),
      "Check what happens if interest is credited twice a year.|देखें कि साल में दो बार ब्याज जोड़ने से कितनी राशि बनती है।|ਵੇਖੋ ਕਿ ਸਾਲ ਵਿੱਚ ਦੋ ਵਾਰ ਵਿਆਜ ਜੋੜਨ ਨਾਲ ਕਿੰਨੀ ਰਕਮ ਬਣਦੀ ਹੈ।",
      [
        steps[0]!,
        f(`${p} × ${z}^2 = ${end}`),
        t(
          "This matches the deposit, so interest is added every six months.|यही दी गई राशि है, इसलिए ब्याज हर छह महीने जुड़ता है।|ਇਹੀ ਦਿੱਤੀ ਰਕਮ ਹੈ, ਇਸ ਲਈ ਵਿਆਜ ਹਰ ਛੇ ਮਹੀਨੇ ਜੁੜਦਾ ਹੈ।",
        ),
      ],
      m,
      [
        t("Annually|हर साल|ਹਰ ਸਾਲ"),
        t("Quarterly|हर तीन महीने|ਹਰ ਤਿੰਨ ਮਹੀਨੇ"),
        t("Monthly|हर महीने|ਹਰ ਮਹੀਨੇ"),
      ],
    );
  }
  if (id <= 83) {
    const base = 5000 * k,
      s = [8, 10, 12][y - 2]!,
      z = 1 + s / 100,
      b = round(base * z * z),
      end = round(b * (1 + s / 200));
    const term = id === 83 ? t("x full years|x पूरे साल|x ਪੂਰੇ ਸਾਲ") : years(2),
      given = id === 81 ? "₹x" : m(base),
      pr = id === 82 ? "x%" : pct(s);
    const data = t(
      `${given} earns ${pr} per annum for ${term} and six months. Interest is compounded annually for full years. Simple interest applies to the resulting balance for the last six months.|${given} को ${pr} वार्षिक दर पर ${term} और छह महीने के लिए जमा किया गया। पूरे वर्षों का ब्याज सालाना जुड़ता है। अंतिम छह महीने उस राशि पर साधारण ब्याज मिलता है।|${given} ਨੂੰ ${pr} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${term} ਅਤੇ ਛੇ ਮਹੀਨਿਆਂ ਲਈ ਜਮ੍ਹਾਂ ਕਰਵਾਇਆ। ਪੂਰੇ ਸਾਲਾਂ ਦਾ ਵਿਆਜ ਸਾਲਾਨਾ ਜੁੜਦਾ ਹੈ। ਅਖ਼ੀਰਲੇ ਛੇ ਮਹੀਨੇ ਉਸ ਰਕਮ ਉੱਤੇ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ।`,
    );
    const task =
      id === 79
        ? amount
        : id === 80
          ? interest
          : t(
              `The final amount is ${m(end)}. Find x.|अंत में ${m(end)} मिले। x ज्ञात कीजिए।|ਅਖ਼ੀਰ ਵਿੱਚ ${m(end)} ਮਿਲੇ। x ਕੱਢੋ।`,
            );
    const half = f(`1 + ${s} ÷ 200 = ${1 + s / 200}`);
    const steps =
      id === 81 || id === 83
        ? [
            half,
            f(`${end} ÷ ${1 + s / 200} = ${b}`),
            id === 81
              ? f(`${b} ÷ ${z}^2 = ${base}`)
              : f(`${b} ÷ ${base} = ${z}^2`) + " → x = 2",
          ]
        : [
            id === 82
              ? t(
                  `Try ${s}% per annum.|${s}% वार्षिक दर लेकर जाँचें।|${s}% ਸਾਲਾਨਾ ਦਰ ਲੈ ਕੇ ਪਰਖੋ।`,
                )
              : "",
            f(`${base} × ${z}^2 = ${b}`),
            half,
            f(`${b} × ${1 + s / 200} = ${end}`),
            id === 80
              ? `${m(end)} − ${m(base)} = ${m(end - base)}`
              : id === 82
                ? `x = ${s}`
                : "",
          ];
    return ask(
      data + " " + task,
      [end, end - base, base, s, 2][id - 79]!,
      "The last six months earn half a year’s interest on the balance already built up.|अंतिम छह महीने में तब तक की पूरी राशि पर आधे साल का ब्याज मिलता है।|ਅਖ਼ੀਰਲੇ ਛੇ ਮਹੀਨੇ ਉਦੋਂ ਤੱਕ ਬਣੀ ਕੁੱਲ ਰਕਮ ਉੱਤੇ ਅੱਧੇ ਸਾਲ ਦਾ ਵਿਆਜ ਮਿਲਦਾ ਹੈ।",
      steps,
      id === 82 ? pct : id === 83 ? String : m,
      id === 82 ? [6, 8, 10, 12] : [],
    );
  }
  if (id <= 85) {
    const p = 5000 * k;
    const s = [8, 10, 12][y - 2]!,
      z = 1 + s / 200,
      b = round(p * (1 + s / 100)),
      end = round(b * z * z);
    return ask(
      t(
        `A deposit of ${m(p)} earns ${s}% per annum. Interest is added once at the end of the first year and every six months in the second year.|${m(p)} पर ${s}% वार्षिक दर से पहले साल के अंत में एक बार और दूसरे साल हर छह महीने ब्याज जुड़ता है।|${m(p)} ਉੱਤੇ ${s}% ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਪਹਿਲੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਇੱਕ ਵਾਰ ਅਤੇ ਦੂਜੇ ਸਾਲ ਹਰ ਛੇ ਮਹੀਨੇ ਵਿਆਜ ਜੁੜਦਾ ਹੈ।`,
      ) +
        " " +
        (id === 84 ? amount : interest),
      id === 84 ? end : end - p,
      "Use the full annual rate once and half the rate twice.|पहले पूरी वार्षिक दर एक बार लगाएँ, फिर आधी दर दो बार।|ਪਹਿਲਾਂ ਪੂਰੀ ਸਾਲਾਨਾ ਦਰ ਇੱਕ ਵਾਰ ਲਾਓ, ਫਿਰ ਅੱਧੀ ਦਰ ਦੋ ਵਾਰ।",
      [
        f(`${p} × ${1 + s / 100} = ${b}`),
        f(`${b} × ${z}^2 = ${end}`),
        id === 85 ? `${m(end)} − ${m(p)} = ${m(end - p)}` : "",
      ],
    );
  }
  if (id >= 86 && id <= 95) {
    const base = k * 10000,
      s = [5, 10, 15][y - 2]!,
      z = 1 + s / 100;
    const machine = id >= 90 && id <= 92,
      inv = id === 88 || id === 91;
    const first = machine && id !== 92 ? 0.9 : 1.1,
      last = machine ? 1 - s / 100 : z;
    const mid = round(base * first),
      end = round(mid * last);
    const why =
      "Apply the second change to the new value after the first year.|दूसरे साल का बदलाव पहले साल के बाद की राशि पर होगा।|ਦੂਜੇ ਸਾਲ ਦਾ ਬਦਲਾਅ ਪਹਿਲੇ ਸਾਲ ਤੋਂ ਬਾਅਦ ਵਾਲੀ ਰਕਮ ਉੱਤੇ ਹੋਵੇਗਾ।";
    if (id === 93) {
      const target = round(base * 1.2);
      return ask(
        `A town has ${base} residents. Its population grows by 10% each year. After how many complete years will it first reach or exceed ${target}?|एक नगर की जनसंख्या ${base} है और हर साल 10% बढ़ती है। कितने पूरे साल बाद यह पहली बार ${target} या अधिक होगी?|ਇੱਕ ਸ਼ਹਿਰ ਦੀ ਆਬਾਦੀ ${base} ਹੈ ਅਤੇ ਹਰ ਸਾਲ 10% ਵਧਦੀ ਹੈ। ਕਿੰਨੇ ਪੂਰੇ ਸਾਲਾਂ ਬਾਅਦ ਇਹ ਪਹਿਲੀ ਵਾਰ ${target} ਜਾਂ ਵੱਧ ਹੋਵੇਗੀ?`,
        2,
        why,
        [
          f(`${base} × 1.1 = ${round(mid)} < ${target}`),
          f(`${round(mid)} × 1.1 = ${round(base * 1.21)} > ${target}`),
          years(2),
        ],
        years,
      );
    }
    if (id === 95) {
      const a = round(base * 1.1 * 1.1 * z),
        b = round(base * 1.05 * 1.15 * z);
      return ask(
        `Two plans each start with ${m(base)} and compound annually. The rates for three successive years are 10%, 10%, ${s}% in A and 5%, 15%, ${s}% in B. By how much does A exceed B at maturity?|दोनों योजनाओं में ${m(base)} जमा हैं और ब्याज सालाना जुड़ता है। तीन वर्षों की दरें क्रम से A में 10%, 10%, ${s}% और B में 5%, 15%, ${s}% हैं। अंत में A में कितनी अधिक राशि होगी?|ਦੋਵਾਂ ਯੋਜਨਾਵਾਂ ਵਿੱਚ ${m(base)} ਜਮ੍ਹਾਂ ਹਨ ਤੇ ਵਿਆਜ ਸਾਲਾਨਾ ਜੁੜਦਾ ਹੈ। ਤਿੰਨ ਸਾਲਾਂ ਦੀਆਂ ਦਰਾਂ ਕ੍ਰਮਵਾਰ A ਵਿੱਚ 10%, 10%, ${s}% ਅਤੇ B ਵਿੱਚ 5%, 15%, ${s}% ਹਨ। ਅਖ਼ੀਰ ਵਿੱਚ A ਵਿੱਚ ਕਿੰਨੀ ਵੱਧ ਰਕਮ ਹੋਵੇਗੀ?`,
        a - b,
        why,
        [
          f(`A = ${base} × 1.1^2 × ${z} = ${a}`),
          f(`B = ${base} × 1.05 × 1.15 × ${z} = ${b}`),
          `${m(a)} − ${m(b)} = ${m(a - b)}`,
        ],
      );
    }
    const data =
      id === 86
        ? `A town’s population of ${base} grows by 10% in the first year and ${s}% in the second. What is its population after two years?|एक नगर की जनसंख्या ${base} है। पहले साल 10% और दूसरे साल ${s}% बढ़ने पर जनसंख्या कितनी होगी?|ਇੱਕ ਸ਼ਹਿਰ ਦੀ ਆਬਾਦੀ ${base} ਹੈ। ਪਹਿਲੇ ਸਾਲ 10% ਤੇ ਦੂਜੇ ਸਾਲ ${s}% ਵਧਣ ਪਿੱਛੋਂ ਆਬਾਦੀ ਕਿੰਨੀ ਹੋਵੇਗੀ?`
        : machine
          ? `A machine worth ${inv ? "₹x" : m(base)} ${id === 92 ? "gains" : "loses"} 10% of its value in the first year and loses ${s}% in the second.|${inv ? "₹x" : m(base)} की मशीन का मूल्य पहले साल 10% ${id === 92 ? "बढ़ता" : "घटता"} है और दूसरे साल ${s}% घटता है।|${inv ? "₹x" : m(base)} ਦੀ ਮਸ਼ੀਨ ਦਾ ਮੁੱਲ ਪਹਿਲੇ ਸਾਲ 10% ${id === 92 ? "ਵਧਦਾ" : "ਘਟਦਾ"} ਹੈ ਅਤੇ ਦੂਜੇ ਸਾਲ ${s}% ਘਟਦਾ ਹੈ।`
          : `A deposit of ${inv ? "₹x" : m(base)} earns 10% in the first year and ${id === 89 ? "x" : s}% in the second. Interest is compounded annually.|${inv ? "₹x" : m(base)} की जमा पर पहले साल 10% और दूसरे साल ${id === 89 ? "x" : s}% ब्याज सालाना जुड़ता है।|${inv ? "₹x" : m(base)} ਦੀ ਜਮ੍ਹਾਂ ਰਕਮ ਉੱਤੇ ਪਹਿਲੇ ਸਾਲ 10% ਤੇ ਦੂਜੇ ਸਾਲ ${id === 89 ? "x" : s}% ਵਿਆਜ ਸਾਲਾਨਾ ਜੁੜਦਾ ਹੈ।`;
    const task =
      id === 86
        ? ""
        : inv || id === 89
          ? t(
              `The final value is ${m(end)}. Find x.|अंतिम मूल्य ${m(end)} है। x ज्ञात कीजिए।|ਅੰਤਿਮ ਮੁੱਲ ${m(end)} ਹੈ। x ਕੱਢੋ।`,
            )
          : id === 87
            ? interest
            : t(
                "What is it worth now?|अब इसका मूल्य कितना है?|ਹੁਣ ਇਸ ਦਾ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?",
              );
    return ask(
      (t(data) + " " + task).trim(),
      inv ? base : id === 89 ? s : id === 87 ? end - base : end,
      inv
        ? "Undo the second year’s change first, then the first year’s.|पहले दूसरे साल और फिर पहले साल का बदलाव उलटे क्रम में हटाएँ।|ਪਹਿਲਾਂ ਦੂਜੇ ਸਾਲ ਤੇ ਫਿਰ ਪਹਿਲੇ ਸਾਲ ਦਾ ਬਦਲਾਅ ਉਲਟੇ ਕ੍ਰਮ ਵਿੱਚ ਹਟਾਓ।"
        : why,
      inv
        ? [
            f(`${end} ÷ ${last} = ${round(mid)}`),
            f(`${round(mid)} ÷ ${first} = ${base}`),
          ]
        : [
            f(`${base} × ${first} = ${round(mid)}`),
            id === 89
              ? f(`(${end} ÷ ${round(mid)} − 1) × 100 = ${s}%`)
              : f(`${round(mid)} × ${last} = ${end}`),
            id === 87 ? `${m(end)} − ${m(base)} = ${m(end - base)}` : "",
          ],
      id === 89 ? pct : id === 86 ? String : m,
      id === 86 ? [base, round(mid), end + 1000] : [],
    );
  }
  throw Error("Unknown compound type " + id);
}
