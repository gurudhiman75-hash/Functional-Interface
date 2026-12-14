import { cash as m, math as f, pct, round, type Lesson } from "./lesson";
export function compare(c: Lesson) {
  const { id, t, k, y, ask, years, ratio, hash } = c;
  const s = [5, 10, 15][y - 2]!,
    base = k * 8000,
    P = m(base);
  const d = round((base * s * s) / 10000),
    e = round(d * (3 + s / 100)),
    si = (base * s) / 50;
  const annual = t(
    "Compound interest is added annually.|चक्रवृद्धि ब्याज सालाना जुड़ता है।|ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਸਾਲਾਨਾ ਜੁੜਦਾ ਹੈ।",
  );
  const why =
    "Both methods give the same interest in year one. The extra amount in year two is interest on that first year’s interest.|पहले साल दोनों विधियों में ब्याज बराबर है। दूसरे साल का अंतर पहले साल के ब्याज पर मिलने वाला ब्याज है।|ਪਹਿਲੇ ਸਾਲ ਦੋਵਾਂ ਤਰੀਕਿਆਂ ਨਾਲ ਬਰਾਬਰ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਦੂਜੇ ਸਾਲ ਦਾ ਫ਼ਰਕ ਪਹਿਲੇ ਸਾਲ ਦੇ ਵਿਆਜ ਉੱਤੇ ਮਿਲਿਆ ਵਿਆਜ ਹੈ।";
  const initial = t("Find the principal.|मूलधन कितना था?|ਮੁੱਢਲੀ ਰਕਮ ਕਿੰਨੀ ਸੀ?");
  const rate = t(
    "Find the annual rate.|वार्षिक दर कितनी थी?|ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਸੀ?",
  );
  const g = 1 + s / 100;
  const inverse = f(`${d} × 100^2 ÷ ${s}^2 = ${base}`);
  if (id <= 99) {
    const n = id === 97 ? 3 : 2,
      pr = id === 98 ? "₹x" : P,
      R = id === 99 ? "x%" : pct(s);
    const text = t(
      `Compare simple and compound interest on ${pr} for ${years(n)} at ${R} per annum.|${pr} पर ${R} वार्षिक दर से ${years(n)} के साधारण और चक्रवृद्धि ब्याज की तुलना कीजिए।|${pr} ਉੱਤੇ ${R} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${years(n)} ਦੇ ਸਧਾਰਨ ਤੇ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਦੀ ਤੁਲਨਾ ਕਰੋ।`,
    );
    const task =
      id < 98
        ? t(
            "How much extra does compounding earn?|चक्रवृद्धि ब्याज कितना अधिक है?|ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਕਿੰਨਾ ਵੱਧ ਹੈ?",
          )
        : t(
            `The difference is ${m(d)}. Find x.|अंतर ${m(d)} है। x ज्ञात कीजिए।|ਫ਼ਰਕ ${m(d)} ਹੈ। x ਕੱਢੋ।`,
          );
    const lines =
      id === 96
        ? [
            f(`${base} × ${s} ÷ 100 = ${si / 2}`),
            f(`${si / 2} × ${s} ÷ 100 = ${d}`),
          ]
        : id === 97
          ? [
              f(`${base} × (${g}^3−1) = ${round(1.5 * si + e)}`),
              f(`${base} × ${s} × 3 ÷ 100 = ${1.5 * si}`),
              `${m(1.5 * si + e)} − ${m(1.5 * si)} = ${m(e)}`,
            ]
          : id === 98
            ? [f(`x × (${s} ÷ 100)^2 = ${d}`), inverse]
            : [
                f(`${base} × (x ÷ 100)^2 = ${d}`),
                f(`x^2 = ${s * s}`),
                `x = ${s}`,
              ];
    return ask(
      [text, annual, task].join(" "),
      [d, e, base, s][id - 96]!,
      id === 97
        ? "Calculate three years of interest in each case and subtract the smaller figure.|दोनों तरीकों से तीन साल का ब्याज निकालें और अंतर लें।|ਦੋਵਾਂ ਤਰੀਕਿਆਂ ਨਾਲ ਤਿੰਨ ਸਾਲ ਦਾ ਵਿਆਜ ਕੱਢ ਕੇ ਫ਼ਰਕ ਲਓ।"
        : why,
      lines,
      id === 99 ? pct : m,
    );
  }
  if (id === 100 || id === 101) {
    const text = t(
      `For the same sum and rate, two years’ simple interest is ${m(si)} and compound interest is ${m(si + d)}.|एक ही मूलधन और दर पर दो साल का साधारण ब्याज ${m(si)} और चक्रवृद्धि ब्याज ${m(si + d)} है।|ਇੱਕੋ ਰਕਮ ਅਤੇ ਦਰ ਉੱਤੇ ਦੋ ਸਾਲ ਦਾ ਸਧਾਰਨ ਵਿਆਜ ${m(si)} ਤੇ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ${m(si + d)} ਹੈ।`,
    );
    return ask(
      [text, annual, id === 100 ? rate : initial].join(" "),
      id === 100 ? s : base,
      why,
      [
        `${m(si)} ÷ 2 = ${m(si / 2)}`,
        `${m(si + d)} − ${m(si)} = ${m(d)}`,
        f(`${d} ÷ ${si / 2} × 100 = ${s}%`),
        id === 101 ? f(`${si / 2} × 100 ÷ ${s} = ${base}`) : "",
      ],
      id === 100 ? pct : m,
    );
  }
  if (id <= 104) {
    const data = t(
      `For a fixed sum at the same annual rate, compound interest exceeds simple interest by ${m(d)} in two years.|एक ही मूलधन और वार्षिक दर पर दो साल का चक्रवृद्धि ब्याज साधारण ब्याज से ${m(d)} अधिक है।|ਇੱਕੋ ਰਕਮ ਤੇ ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਦੋ ਸਾਲ ਦਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਸਧਾਰਨ ਵਿਆਜ ਤੋਂ ${m(d)} ਵੱਧ ਹੈ।`,
    );
    const ask3 = t(
      `At ${s}% per annum, what is the difference for three years?|${s}% वार्षिक दर पर तीन साल का अंतर कितना होगा?|${s}% ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਤਿੰਨ ਸਾਲ ਦਾ ਫ਼ਰਕ ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
    );
    const given = t(
      `In three years the difference is ${m(e)}.|तीन साल में अंतर ${m(e)} है।|ਤਿੰਨ ਸਾਲਾਂ ਵਿੱਚ ਫ਼ਰਕ ${m(e)} ਹੈ।`,
    );
    const explain =
      "Call the two-year difference D and the annual rate r%. In year three, both years’ simple interest and D earn extra interest. That adds another 2D plus interest on D.|दो साल का अंतर D और वार्षिक दर r% मानें। तीसरे साल दोनों वर्षों के साधारण ब्याज और D पर भी ब्याज मिलता है। इससे 2D और D पर एक साल का ब्याज और जुड़ता है।|ਦੋ ਸਾਲ ਦਾ ਫ਼ਰਕ D ਅਤੇ ਸਾਲਾਨਾ ਦਰ r% ਮੰਨੋ। ਤੀਜੇ ਸਾਲ ਦੋਵਾਂ ਸਾਲਾਂ ਦੇ ਸਧਾਰਨ ਵਿਆਜ ਅਤੇ D ਉੱਤੇ ਵੀ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਇਸ ਨਾਲ 2D ਅਤੇ D ਉੱਤੇ ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ ਹੋਰ ਜੁੜਦਾ ਹੈ।";
    return ask(
      [
        data,
        annual,
        id === 102 ? ask3 : given + " " + (id === 103 ? rate : initial),
      ].join(" "),
      id === 102 ? e : id === 103 ? s : base,
      explain,
      [
        f(`D+2D+D × r ÷ 100 = D(3+r ÷ 100)`),
        id === 102
          ? f(`${d} × (3+${s} ÷ 100) = ${e}`)
          : f(`(${e} ÷ ${d}−3) × 100 = ${s}%`),
        id === 104 ? inverse : "",
      ],
      id === 103 ? pct : m,
    );
  }
  if (id === 107) {
    const limit = hash[6]! % 2 ? d * 2 : d / 2,
      n = limit > d ? 3 : 2;
    return ask(
      `For ${P} at ${s}% per annum, when will compound interest first exceed simple interest by at least ${m(limit)}? Count complete years with annual compounding.|${P} पर ${s}% वार्षिक दर से कितने पूरे साल बाद सालाना चक्रवृद्धि ब्याज पहली बार साधारण ब्याज से कम से कम ${m(limit)} अधिक होगा?|${P} ਉੱਤੇ ${s}% ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਕਿੰਨੇ ਪੂਰੇ ਸਾਲਾਂ ਬਾਅਦ ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਪਹਿਲੀ ਵਾਰ ਸਧਾਰਨ ਵਿਆਜ ਨਾਲੋਂ ਘੱਟੋ-ਘੱਟ ${m(limit)} ਵੱਧ ਹੋਵੇਗਾ?`,
      n,
      why,
      [
        f(`${base} × (${s} ÷ 100)^2 = ${d}`),
        n === 3 ? f(`${base} × (${g}^3−1) − ${si * 1.5} = ${e}`) : "",
        `${m(n === 2 ? d : e)} ≥ ${m(limit)} → ${years(n)}`,
      ],
      years,
    );
  }
  if (id === 108)
    return ask(
      annual +
        " " +
        t(
          `At ${s}% per annum, the second year’s interest exceeds the first year’s by ${m(d)}. Find the first year’s interest.|${s}% वार्षिक दर पर दूसरे साल का ब्याज पहले साल से ${m(d)} अधिक है। पहले साल कितना ब्याज मिला?|${s}% ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਦੂਜੇ ਸਾਲ ਦਾ ਵਿਆਜ ਪਹਿਲੇ ਸਾਲ ਨਾਲੋਂ ${m(d)} ਵੱਧ ਹੈ। ਪਹਿਲੇ ਸਾਲ ਕਿੰਨਾ ਵਿਆਜ ਮਿਲਿਆ?`,
        ),
      si / 2,
      why,
      [`${s}% × x = ${m(d)}`, f(`${d} × 100 ÷ ${s} = ${si / 2}`)],
    );
  const ca = round(100 * g * g),
    sb = 100 + 2 * s;
  const two = t(
    `Plan A offers ${s}% compound interest, added annually. Plan B offers ${s}% simple interest per annum. Both run for two years.|योजना A में ${s}% वार्षिक चक्रवृद्धि ब्याज सालाना जुड़ता है। योजना B में ${s}% वार्षिक साधारण ब्याज मिलता है। दोनों की अवधि दो साल है।|ਯੋਜਨਾ A ਵਿੱਚ ${s}% ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਹਰ ਸਾਲ ਜੁੜਦਾ ਹੈ। ਯੋਜਨਾ B ਵਿੱਚ ${s}% ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਦੋਵਾਂ ਦੀ ਮਿਆਦ ਦੋ ਸਾਲ ਹੈ।`,
  );
  const unit =
    "Compare what ₹100 becomes in each plan.|दोनों योजनाओं में ₹100 की अंतिम राशि निकालें।|ਦੋਵਾਂ ਯੋਜਨਾਵਾਂ ਵਿੱਚ ₹100 ਦੀ ਅੰਤਿਮ ਰਕਮ ਕੱਢੋ।";
  const steps = [
    f(`A = 100 × ${g}^2 = ${ca}`),
    f(`B = 100 + 2 × ${s} = ${sb}`),
  ];
  if (id === 109 || id === 110) {
    const extra = hash[7]! % 2 ? 1 : 0,
      b = sb + extra * 2;
    const stem = t(
      `${P} is invested for two years in each of two plans. A pays ${s}% per annum compounded annually and B pays ${s + extra}% simple interest per annum.|दो योजनाओं में दो साल के लिए ${P} अलग-अलग जमा किए गए। A में ${s}% वार्षिक चक्रवृद्धि ब्याज सालाना जुड़ता है और B में ${s + extra}% वार्षिक साधारण ब्याज मिलता है।|ਦੋ ਯੋਜਨਾਵਾਂ ਵਿੱਚ ਦੋ ਸਾਲ ਲਈ ${P} ਵੱਖੋ-ਵੱਖ ਜਮ੍ਹਾਂ ਕਰਵਾਏ। A ਵਿੱਚ ${s}% ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਹਰ ਸਾਲ ਜੁੜਦਾ ਹੈ ਤੇ B ਵਿੱਚ ${s + extra}% ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ।`,
    );
    const better = t(
      ca > b ? "Plan A|योजना A|ਯੋਜਨਾ A" : "Plan B|योजना B|ਯੋਜਨਾ B",
    );
    const diff = round((base * Math.abs(b - ca)) / 100);
    return ask(
      stem +
        " " +
        t(
          id === 109
            ? "Which pays more at maturity?|अंत में किससे अधिक राशि मिलेगी?|ਅਖ਼ੀਰ ਵਿੱਚ ਕਿਸ ਤੋਂ ਵੱਧ ਰਕਮ ਮਿਲੇਗੀ?"
            : "What is the difference in the final amounts?|अंतिम राशियों में कितना अंतर है?|ਅੰਤਿਮ ਰਕਮਾਂ ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?",
        ),
      id === 109 ? better : diff,
      unit,
      [
        steps[0]!,
        f(`B = 100 + 2 × ${s + extra} = ${b}`),
        id === 109
          ? `${Math.max(ca, b)} > ${Math.min(ca, b)} → ${better}`
          : f(`${base} × ${round(Math.abs(b - ca))} ÷ 100 = ${diff}`),
      ],
      m,
      id === 109
        ? [
            t("Plan A|योजना A|ਯੋਜਨਾ A"),
            t("Plan B|योजना B|ਯੋਜਨਾ B"),
            t("Both pay the same|दोनों बराबर|ਦੋਵੇਂ ਬਰਾਬਰ"),
            t("Cannot be determined|बताया नहीं जा सकता|ਪਤਾ ਨਹੀਂ ਲੱਗ ਸਕਦਾ"),
          ]
        : [],
    );
  }
  if (id === 111) {
    const annualRate = [8, 10, 12][y - 2]!,
      balance = round((1 + annualRate / 100) ** 2 * 100);
    return ask(
      `What annual rate of simple interest gives the same return in two years as ${annualRate}% per annum compounded annually?|दो वर्ष में ${annualRate}% सालाना चक्रवृद्धि ब्याज के बराबर ब्याज पाने के लिए साधारण ब्याज की वार्षिक दर कितनी होनी चाहिए?|ਦੋ ਸਾਲਾਂ ਵਿੱਚ ${annualRate}% ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਜਿੰਨਾ ਵਿਆਜ ਲੈਣ ਲਈ ਸਧਾਰਨ ਵਿਆਜ ਦੀ ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ?`,
      (balance - 100) / 2,
      unit,
      [
        f(`100 × ${1 + annualRate / 100}^2 = ${balance}`),
        f(`(${balance}−100) ÷ 2 = ${round((balance - 100) / 2)}%`),
      ],
      pct,
    );
  }
  if (id === 114) {
    const b = [11, 12, 13][y - 2]!;
    let n = 1;
    while (1.1 ** n <= 1 + (b * n) / 100) n++;
    const check = (j: number) =>
      `${years(j)} → A = ${m(100 + j * b)}, B = ${m(100 * 1.1 ** j)}`;
    return ask(
      `Equal sums earn ${b}% simple interest per annum in A and 10% compound interest per annum in B, compounded annually. At the end of which year will B first pay more?|समान राशि पर A में ${b}% वार्षिक साधारण ब्याज और B में 10% सालाना चक्रवृद्धि ब्याज मिलता है। किस वर्ष के अंत में पहली बार B की राशि अधिक होगी?|ਬਰਾਬਰ ਰਕਮ ਉੱਤੇ A ਵਿੱਚ ${b}% ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਅਤੇ B ਵਿੱਚ 10% ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਕਿਸ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਪਹਿਲੀ ਵਾਰ B ਦੀ ਰਕਮ ਵੱਧ ਹੋਵੇਗੀ?`,
      n,
      `Start with ₹100 each. Add ₹${b} to A each year and multiply B by 1.10.|दोनों में ₹100 से शुरू करें। हर साल A में ₹${b} जोड़ें और B को 1.10 से गुणा करें।|ਦੋਵਾਂ ਵਿੱਚ ₹100 ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ। ਹਰ ਸਾਲ A ਵਿੱਚ ₹${b} ਜੋੜੋ ਤੇ B ਨੂੰ 1.10 ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
      [
        ...Array.from({ length: n }, (_, i) => check(i + 1)),
        `B > A → ${years(n)}`,
      ],
      years,
    );
  }
  const x = sb * 10 * k,
    z = round(ca * 10 * k),
    pair = ratio(sb * 100, Math.round(ca * 100));
  const task =
    id === 112
      ? `How much of ${m(x + z)} must go into A if both deposits are to mature to equal amounts?|${m(x + z)} में से A में कितना लगाएँ कि अंत में दोनों राशियाँ बराबर हों?|${m(x + z)} ਵਿੱਚੋਂ A ਵਿੱਚ ਕਿੰਨਾ ਲਾਈਏ ਤਾਂ ਜੋ ਅਖ਼ੀਰ ਵਿੱਚ ਦੋਵੇਂ ਰਕਮਾਂ ਬਰਾਬਰ ਹੋਣ?`
      : id === 113
        ? "In what ratio should the sums be invested in A and B for equal final amounts?|अंतिम राशियाँ बराबर रखने के लिए A और B में किस अनुपात में निवेश करें?|ਅੰਤਿਮ ਰਕਮਾਂ ਬਰਾਬਰ ਰੱਖਣ ਲਈ A ਤੇ B ਵਿੱਚ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਰਕਮ ਲਾਈਏ?"
        : `What deposit in B will give as much as ${m(x)} in A at maturity?|A में ${m(x)} के बराबर अंतिम राशि पाने के लिए B में कितना जमा करें?|A ਵਿੱਚ ${m(x)} ਜਿੰਨੀ ਅੰਤਿਮ ਰਕਮ ਲੈਣ ਲਈ B ਵਿੱਚ ਕਿੰਨਾ ਜਮ੍ਹਾਂ ਕਰਵਾਈਏ?`;
  return ask(
    two + " " + t(task),
    id === 112 ? x : id === 113 ? pair : z,
    "The plan that grows faster needs a smaller deposit. Reverse the ratio of the final values of ₹100.|तेज़ी से बढ़ने वाली योजना में कम राशि चाहिए। ₹100 की अंतिम राशियों का अनुपात उलट दें।|ਤੇਜ਼ੀ ਨਾਲ ਵਧਣ ਵਾਲੀ ਯੋਜਨਾ ਵਿੱਚ ਘੱਟ ਰਕਮ ਚਾਹੀਦੀ ਹੈ। ₹100 ਦੀਆਂ ਅੰਤਿਮ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ਉਲਟ ਦਿਓ।",
    [
      ...steps,
      `A : B = ${sb} : ${ca} = ${pair}`,
      id === 112
        ? f(`${x + z} × ${sb} ÷ (${sb}+${ca}) = ${x}`)
        : id === 115
          ? f(`${x} × ${ca} ÷ ${sb} = ${z}`)
          : "",
    ],
    m,
    ["1:1", pair.split(":").reverse().join(":"), "10:11"].filter(
      () => id === 113,
    ),
  );
}
