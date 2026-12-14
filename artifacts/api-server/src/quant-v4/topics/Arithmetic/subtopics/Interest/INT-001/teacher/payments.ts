import { cash as m, math as f, pct, round, type Lesson } from "./lesson";
export function payments(c: Lesson) {
  const { id, t, k, p, r, ask } = c;
  const g = 1 + r / 100,
    P = m(p),
    R = pct(r);
  const annual = t(
    `Interest is compounded annually at ${R}.|ब्याज ${R} की दर से सालाना जुड़ता है।|ਵਿਆਜ ${R} ਦੀ ਦਰ ਨਾਲ ਹਰ ਸਾਲ ਜੁੜਦਾ ਹੈ।`,
  );
  const debt = t(
    `Interest at ${R} per annum is added to the unpaid balance before each payment.|हर भुगतान से पहले बकाया राशि पर ${R} वार्षिक ब्याज जुड़ता है।|ਹਰ ਭੁਗਤਾਨ ਤੋਂ ਪਹਿਲਾਂ ਬਕਾਇਆ ਰਕਮ ਉੱਤੇ ${R} ਸਾਲਾਨਾ ਵਿਆਜ ਜੁੜਦਾ ਹੈ।`,
  );
  const start = t(
    "How much was borrowed?|कितना ऋण लिया गया था?|ਕਿੰਨਾ ਕਰਜ਼ਾ ਲਿਆ ਸੀ?",
  );
  const step =
    "First add the year’s interest, then subtract the payment. Only the balance earns interest next year.|पहले साल का ब्याज जोड़ें, फिर किस्त घटाएँ। अगले साल ब्याज केवल बची राशि पर लगेगा।|ਪਹਿਲਾਂ ਸਾਲ ਦਾ ਵਿਆਜ ਜੋੜੋ, ਫਿਰ ਕਿਸ਼ਤ ਘਟਾਓ। ਅਗਲੇ ਸਾਲ ਵਿਆਜ ਸਿਰਫ਼ ਬਾਕੀ ਰਕਮ ਉੱਤੇ ਲੱਗੇਗਾ।";
  const due =
    "Work back from the last payment. Divide by the yearly growth factor to remove one year’s interest.|आखिरी किस्त से पीछे चलें। एक साल का ब्याज हटाने के लिए राशि को साल भर के गुणक से भाग दें।|ਅਖ਼ੀਰਲੀ ਕਿਸ਼ਤ ਤੋਂ ਪਿੱਛੇ ਚੱਲੋ। ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ ਹਟਾਉਣ ਲਈ ਰਕਮ ਨੂੰ ਸਾਲ ਦੇ ਗੁਣਕ ਨਾਲ ਭਾਗ ਦਿਓ।";
  const pay = t(
    "How much is each instalment?|हर किस्त कितनी है?|ਹਰ ਕਿਸ਼ਤ ਕਿੰਨੀ ਹੈ?",
  );
  const L = (200 + r) * 100 * k,
    X = round(k * (100 + r) ** 2),
    balance = (100 + r) * 100 * k;
  if (id === 116 || id === 117 || id === 121) {
    const data =
      id === 116
        ? `A loan of ${m(L)} is cleared in two equal payments, one at each year-end.|${m(L)} का ऋण दो बराबर किस्तों में हर साल के अंत में चुकाया जाता है।|${m(L)} ਦਾ ਕਰਜ਼ਾ ਦੋ ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਹਰ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਮੋੜਿਆ ਜਾਂਦਾ ਹੈ।`
        : id === 117
          ? `A borrower repays ${m(X)} at the end of each of two years to clear a loan.|हर साल के अंत में ${m(X)} की दो वार्षिक किस्तों से ऋण चुकता हो जाता है।|ਹਰ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ${m(X)} ਦੀਆਂ ਦੋ ਸਾਲਾਨਾ ਕਿਸ਼ਤਾਂ ਨਾਲ ਕਰਜ਼ਾ ਮੁੱਕ ਜਾਂਦਾ ਹੈ।`
          : `A loan of ${m(L)} is cleared by paying ${m(X)} at the end of each of two years. What annual rate is charged on the outstanding balance?|${m(L)} का ऋण दो साल तक हर साल के अंत में ${m(X)} देकर चुकाया गया। बकाया राशि पर वार्षिक दर कितनी थी?|${m(L)} ਦਾ ਕਰਜ਼ਾ ਦੋ ਸਾਲ ਹਰ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ${m(X)} ਦੇ ਕੇ ਮੋੜਿਆ ਗਿਆ। ਬਾਕੀ ਰਕਮ ਉੱਤੇ ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਸੀ?`;
    const intro =
      id === 116
        ? "Let each instalment be x. By the second year-end, the first payment has saved a year’s interest, while the second is just due.|हर किस्त x मानें। दूसरी किस्त की तारीख तक पहली किस्त से एक साल का ब्याज बचता है। दूसरी किस्त उसी दिन देनी है।|ਹਰ ਕਿਸ਼ਤ x ਮੰਨੋ। ਦੂਜੀ ਕਿਸ਼ਤ ਦੀ ਤਾਰੀਖ ਤੱਕ ਪਹਿਲੀ ਕਿਸ਼ਤ ਨਾਲ ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ ਬਚਦਾ ਹੈ। ਦੂਜੀ ਕਿਸ਼ਤ ਉਸੇ ਦਿਨ ਦੇਣੀ ਹੈ।"
        : id === 117
          ? due
          : `Test ${R}. If the loan is cleared, the second payment will exactly match the balance with interest.|${R} पर जाँचें। सही दर पर दूसरे साल ब्याज समेत बकाया ठीक दूसरी किस्त जितना होगा।|${R} ਉੱਤੇ ਪਰਖੋ। ਸਹੀ ਦਰ ਨਾਲ ਦੂਜੇ ਸਾਲ ਵਿਆਜ ਸਮੇਤ ਬਕਾਇਆ ਬਿਲਕੁਲ ਦੂਜੀ ਕਿਸ਼ਤ ਜਿੰਨਾ ਹੋਵੇਗਾ।`;
    const lines =
      id === 116
        ? [
            f(`${L} × ${g}^2 = ${g}x+x`),
            f(`x = ${round(L * g * g)} ÷ ${round(1 + g)} = ${X}`),
            m(X),
          ]
        : id === 117
          ? [
              f(`${X} ÷ ${g} = ${balance}`),
              f(`(${balance}+${X}) ÷ ${g} = ${L}`),
              m(L),
            ]
          : [
              f(`${L} × ${g}−${X} = ${balance}`),
              f(`${balance} × ${g}−${X} = 0`),
              R,
            ];
    return ask(
      id === 121
        ? t(data)
        : [t(data), debt, id === 116 ? pay : start].join(" "),
      id === 116 ? X : id === 117 ? L : r,
      intro,
      lines,
      id === 121 ? pct : m,
      id === 121 ? [5, 8, 10, 12] : [],
    );
  }
  const x = k * 800,
    B = round(p * g - x),
    C = round(B * g),
    D = round(C - x);
  const year1 = f(`${p} × ${g}−${x} = ${B}`);
  if (id === 118)
    return ask(
      t(
        `A borrower takes ${P} and pays ${m(x)} at the end of each year. What is outstanding immediately after the second payment?|${P} का ऋण लेकर हर साल के अंत में ${m(x)} चुकाए जाते हैं। दूसरी किस्त के तुरंत बाद कितना बकाया रहेगा?|${P} ਦਾ ਕਰਜ਼ਾ ਲੈ ਕੇ ਹਰ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ${m(x)} ਮੋੜੇ ਜਾਂਦੇ ਹਨ। ਦੂਜੀ ਕਿਸ਼ਤ ਦੇ ਤੁਰੰਤ ਬਾਅਦ ਕਿੰਨਾ ਬਕਾਇਆ ਰਹੇਗਾ?`,
      ) +
        " " +
        debt,
      D,
      step,
      [year1, f(`${B} × ${g}−${x} = ${D}`)],
    );
  if (id === 119)
    return ask(
      t(
        `A borrower takes ${P} and repays ${m(x)} after one year. What payment at the end of year two will clear the loan?|${P} का ऋण लेकर एक साल बाद ${m(x)} चुकाए गए। दूसरे साल के अंत में कितना देने पर ऋण चुकता होगा?|${P} ਦਾ ਕਰਜ਼ਾ ਲੈ ਕੇ ਇੱਕ ਸਾਲ ਬਾਅਦ ${m(x)} ਮੋੜੇ ਗਏ। ਦੂਜੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਕਿੰਨਾ ਦੇਣ ਨਾਲ ਕਰਜ਼ਾ ਮੁੱਕ ਜਾਵੇਗਾ?`,
      ) +
        " " +
        debt,
      C,
      step,
      [year1, f(`${B} × ${g} = ${C}`)],
    );
  if (id === 120) {
    const loan = (200 + r) * 10 * k,
      first = (100 + r) * 10 * k;
    return ask(
      t(
        `A loan of ${m(loan)} is repaid in two equal instalments, the first immediately and the second one year later. The unpaid balance earns ${R} interest for the year.|${m(loan)} का ऋण दो बराबर किस्तों में चुकाया गया। पहली किस्त तुरंत और दूसरी एक साल बाद दी गई। बची राशि पर ${R} सालाना ब्याज लगा।|${m(loan)} ਦਾ ਕਰਜ਼ਾ ਦੋ ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਮੋੜਿਆ ਗਿਆ। ਪਹਿਲੀ ਕਿਸ਼ਤ ਤੁਰੰਤ ਅਤੇ ਦੂਜੀ ਇੱਕ ਸਾਲ ਬਾਅਦ ਦਿੱਤੀ। ਬਾਕੀ ਰਕਮ ਉੱਤੇ ${R} ਸਾਲਾਨਾ ਵਿਆਜ ਲੱਗਿਆ।`,
      ) +
        " " +
        pay,
      first,
      "Call each payment x. Subtract the first payment before adding any interest.|हर किस्त x मानें। ब्याज लगाने से पहले ही पहली किस्त घटाएँ।|ਹਰ ਕਿਸ਼ਤ x ਮੰਨੋ। ਵਿਆਜ ਲਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਪਹਿਲੀ ਕਿਸ਼ਤ ਘਟਾਓ।",
      [
        f(`(${loan}−x) × ${g}=x`),
        f(`x = ${round(loan * g)} ÷ ${round(1 + g)} = ${first}`),
        `${m(loan - first)} × ${g} = ${m(first)}`,
      ],
    );
  }
  if (id === 122)
    return ask(
      t(
        `At the end of each of three years, a saver deposits ${P}. What is the balance just after the third deposit?|तीन साल तक हर साल के अंत में ${P} जमा किए गए। तीसरी जमा के तुरंत बाद खाते में कितनी राशि होगी?|ਤਿੰਨ ਸਾਲ ਹਰ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ${P} ਜਮ੍ਹਾਂ ਕਰਵਾਏ। ਤੀਜੀ ਵਾਰ ਪੈਸੇ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਸਾਰ ਖਾਤੇ ਵਿੱਚ ਕਿੰਨੀ ਰਕਮ ਹੋਵੇਗੀ?`,
      ) +
        " " +
        annual,
      p * (g * g + g + 1),
      "The first deposit earns interest for two years, the second for one and the last for none.|पहली जमा पर दो साल का, दूसरी पर एक साल का और तीसरी पर अभी कोई ब्याज नहीं मिलेगा।|ਪਹਿਲੀ ਰਕਮ ਉੱਤੇ ਦੋ ਸਾਲ ਦਾ, ਦੂਜੀ ਉੱਤੇ ਇੱਕ ਸਾਲ ਦਾ ਅਤੇ ਤੀਜੀ ਉੱਤੇ ਹਾਲੇ ਕੋਈ ਵਿਆਜ ਨਹੀਂ ਮਿਲੇਗਾ।",
      [
        f(`${p} × ${g}^2 = ${round(p * g * g)}`),
        f(`${p} × ${g} = ${round(p * g)}`),
        `${m(p * g * g)} + ${m(p * g)} + ${P} = ${m(p * (g * g + g + 1))}`,
      ],
    );
  if (id === 123)
    return ask(
      t(
        `The second of four annual instalments of ${P} is missed. All others are paid on time. How much extra is due with the last instalment?|${P} की चार वार्षिक किस्तों में दूसरी किस्त नहीं दी गई। बाकी समय पर दी गईं। आखिरी किस्त के साथ कितनी अतिरिक्त राशि देनी होगी?|${P} ਦੀਆਂ ਚਾਰ ਸਾਲਾਨਾ ਕਿਸ਼ਤਾਂ ਵਿੱਚੋਂ ਦੂਜੀ ਨਹੀਂ ਦਿੱਤੀ ਗਈ। ਬਾਕੀ ਸਮੇਂ ਸਿਰ ਦਿੱਤੀਆਂ ਗਈਆਂ। ਅਖ਼ੀਰਲੀ ਕਿਸ਼ਤ ਨਾਲ ਕਿੰਨੀ ਵਾਧੂ ਰਕਮ ਦੇਣੀ ਪਵੇਗੀ?`,
      ) +
        " " +
        annual,
      p * g * g,
      "The missed payment stays unpaid for two more years. The regular last instalment is separate.|दूसरी किस्त दो साल बकाया रही। आखिरी किस्त की सामान्य राशि इसमें नहीं जोड़नी है।|ਦੂਜੀ ਕਿਸ਼ਤ ਦੋ ਸਾਲ ਬਕਾਇਆ ਰਹੀ। ਅਖ਼ੀਰਲੀ ਕਿਸ਼ਤ ਦੀ ਆਮ ਰਕਮ ਇਸ ਵਿੱਚ ਨਹੀਂ ਜੋੜਨੀ।",
      [`${P} × ${g} = ${m(p * g)}`, `${m(p * g)} × ${g} = ${m(p * g * g)}`],
    );
  if (id === 124) {
    const loan = 210 * 205 * k,
      a = 205 * 121 * k,
      b = (210 * 105 * 105 * k) / 100;
    return ask(
      `A loan of ${m(loan)} is repaid in two equal year-end instalments. One bank charges 10% annually on the balance and another 5%. How much lower is each instalment at the second bank?|${m(loan)} का ऋण दो बराबर वार्षिक किस्तों में साल के अंत में चुकाना है। बकाया पर पहले बैंक की वार्षिक दर 10% और दूसरे की 5% है। दूसरे बैंक की हर किस्त कितनी कम है?|${m(loan)} ਦਾ ਕਰਜ਼ਾ ਦੋ ਬਰਾਬਰ ਸਾਲਾਨਾ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਮੋੜਨਾ ਹੈ। ਬਕਾਏ ਉੱਤੇ ਪਹਿਲੇ ਬੈਂਕ ਦੀ ਸਾਲਾਨਾ ਦਰ 10% ਅਤੇ ਦੂਜੇ ਦੀ 5% ਹੈ। ਦੂਜੇ ਬੈਂਕ ਦੀ ਹਰ ਕਿਸ਼ਤ ਕਿੰਨੀ ਘੱਟ ਹੈ?`,
      a - b,
      `At 10%, a first payment of x saves 1.10x by the end of year two. Together the payments cover 2.10x. At 5% they cover 2.05x.|10% पर पहली किस्त x की दूसरे साल के अंत में कीमत 1.10x है। दोनों किस्तें मिलकर 2.10x हुईं। 5% पर यही मान 2.05x होगा।|10% ਉੱਤੇ ਪਹਿਲੀ ਕਿਸ਼ਤ x ਦਾ ਦੂਜੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਮੁੱਲ 1.10x ਹੈ। ਦੋਵੇਂ ਕਿਸ਼ਤਾਂ ਮਿਲਾ ਕੇ 2.10x ਬਣੀਆਂ। 5% ਉੱਤੇ ਇਹ ਮੁੱਲ 2.05x ਹੋਵੇਗਾ।`,
      [
        f(`${loan} × 1.10^2 ÷ 2.10 = ${a}`),
        f(`${loan} × 1.05^2 ÷ 2.05 = ${b}`),
        `${m(a)} − ${m(b)} = ${m(a - b)}`,
      ],
    );
  }
  if (id === 125) {
    const h = r / 2,
      z = 1 + h / 100;
    return ask(
      `A customer deposits ${P} on 1 January and ${m(x)} on 1 July. The bank pays ${R} per annum, compounded half-yearly. Find the balance on 31 December after interest is credited.|1 जनवरी को ${P} और 1 जुलाई को ${m(x)} जमा किए गए। बैंक ${R} वार्षिक दर से हर छह महीने ब्याज जोड़ता है। 31 दिसंबर को ब्याज जुड़ने के बाद कितनी राशि होगी?|1 ਜਨਵਰੀ ਨੂੰ ${P} ਅਤੇ 1 ਜੁਲਾਈ ਨੂੰ ${m(x)} ਜਮ੍ਹਾਂ ਕਰਵਾਏ। ਬੈਂਕ ${R} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਹਰ ਛੇ ਮਹੀਨੇ ਵਿਆਜ ਜੋੜਦਾ ਹੈ। 31 ਦਸੰਬਰ ਨੂੰ ਵਿਆਜ ਜੁੜਨ ਮਗਰੋਂ ਕਿੰਨੀ ਰਕਮ ਹੋਵੇਗੀ?`,
      p * z * z + x * z,
      `Each half-year earns ${h}%. The January deposit earns it twice and the July deposit once.|छह महीने की दर ${h}% है। जनवरी की जमा पर दो बार और जुलाई की जमा पर एक बार ब्याज मिलेगा।|ਛੇ ਮਹੀਨਿਆਂ ਦੀ ਦਰ ${h}% ਹੈ। ਜਨਵਰੀ ਦੀ ਰਕਮ ਉੱਤੇ ਦੋ ਵਾਰ ਅਤੇ ਜੁਲਾਈ ਦੀ ਰਕਮ ਉੱਤੇ ਇੱਕ ਵਾਰ ਵਿਆਜ ਮਿਲੇਗਾ।`,
      [
        f(`${p} × ${z}^2 = ${round(p * z * z)}`),
        f(`${x} × ${z} = ${round(x * z)}`),
        `${m(p * z * z)} + ${m(x * z)} = ${m(p * z * z + x * z)}`,
      ],
    );
  }
  if (id === 126) {
    const last = round(p * g);
    return ask(
      t(
        `Three payments of ${P}, ${m(x)} and ${m(last)} fall due at the ends of the first, second and third years respectively. What single payment at the end of the second year would replace them?|पहले, दूसरे और तीसरे साल के अंत में क्रमशः ${P}, ${m(x)} और ${m(last)} देने हैं। इनके बदले दूसरे साल के अंत में एक बार में कितना देना होगा?|ਪਹਿਲੇ, ਦੂਜੇ ਤੇ ਤੀਜੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${P}, ${m(x)} ਤੇ ${m(last)} ਦੇਣੇ ਹਨ। ਇਨ੍ਹਾਂ ਦੀ ਥਾਂ ਦੂਜੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਇੱਕੋ ਵਾਰ ਕਿੰਨਾ ਦੇਣਾ ਪਵੇਗਾ?`,
      ) +
        " " +
        annual,
      last + x + p,
      "Move all payments to the same date. Add a year’s interest to the first and remove a year’s interest from the third.|सभी रकमों का मूल्य दूसरी तारीख पर निकालें। पहली में एक साल का ब्याज जोड़ें और तीसरी से एक साल का ब्याज हटाएँ।|ਸਾਰੀਆਂ ਰਕਮਾਂ ਦਾ ਮੁੱਲ ਦੂਜੀ ਤਾਰੀਖ ਉੱਤੇ ਕੱਢੋ। ਪਹਿਲੀ ਵਿੱਚ ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ ਜੋੜੋ ਤੇ ਤੀਜੀ ਵਿੱਚੋਂ ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ ਹਟਾਓ।",
      [
        `${P} × ${g} = ${m(last)}`,
        `${m(last)} ÷ ${g} = ${P}`,
        `${m(last)} + ${m(x)} + ${P} = ${m(last + x + p)}`,
      ],
    );
  }
  if (id === 127) {
    const end = round((p * g + x) * g);
    return ask(
      t(
        `A saver deposits ${P} today and makes one more deposit a year later. The balance after two years is ${m(end)}. How much was the second deposit?|आज ${P} और एक साल बाद कुछ और राशि जमा की गई। दो साल बाद कुल ${m(end)} मिले। दूसरी बार कितनी राशि जमा की गई थी?|ਅੱਜ ${P} ਅਤੇ ਇੱਕ ਸਾਲ ਬਾਅਦ ਕੁਝ ਹੋਰ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰਵਾਈ। ਦੋ ਸਾਲ ਬਾਅਦ ਕੁੱਲ ${m(end)} ਮਿਲੇ। ਦੂਜੀ ਵਾਰ ਕਿੰਨੀ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰਵਾਈ ਸੀ?`,
      ) +
        " " +
        annual,
      x,
      "Remove the last year’s interest first. The balance then includes the second deposit and the first deposit with one year’s interest.|आखिरी साल का ब्याज हटाएँ। बची राशि में दूसरी जमा और पहली जमा का एक साल बाद का मूल्य शामिल है।|ਅਖ਼ੀਰਲੇ ਸਾਲ ਦਾ ਵਿਆਜ ਹਟਾਓ। ਬਾਕੀ ਰਕਮ ਵਿੱਚ ਦੂਜੀ ਜਮ੍ਹਾਂ ਰਕਮ ਅਤੇ ਪਹਿਲੀ ਰਕਮ ਦਾ ਇੱਕ ਸਾਲ ਬਾਅਦ ਦਾ ਮੁੱਲ ਸ਼ਾਮਲ ਹੈ।",
      [
        `${m(end)} ÷ ${g} = ${m(p * g + x)}`,
        `${m(p * g + x)} − ${m(p * g)} = ${m(x)}`,
      ],
    );
  }
  if (id === 128 || id === 129) {
    const data = t(
      `A borrower takes ${P} and repays ${m(x)} at the end of the first year.|${P} के ऋण पर पहले साल के अंत में ${m(x)} चुकाए गए।|${P} ਦੇ ਕਰਜ਼ੇ ਵਿੱਚੋਂ ਪਹਿਲੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ${m(x)} ਮੋੜੇ ਗਏ।`,
    );
    if (id === 128)
      return ask(
        data +
          " " +
          debt +
          " " +
          t(
            `After another payment of ${m(x / 2)} at the end of year two, how much is still due?|दूसरे साल के अंत में ${m(x / 2)} और देने के बाद कितना बकाया है?|ਦੂਜੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ${m(x / 2)} ਹੋਰ ਦੇਣ ਤੋਂ ਬਾਅਦ ਕਿੰਨਾ ਬਕਾਇਆ ਹੈ?`,
          ),
        C - x / 2,
        step,
        [year1, f(`${B} × ${g}−${x / 2} = ${round(C - x / 2)}`)],
      );
    return ask(
      data +
        " " +
        t(
          `A final payment of ${m(C)} a year later clears the loan. What annual rate was charged on the unpaid balance?|एक साल बाद ${m(C)} देने पर ऋण चुकता हुआ। बकाया पर वार्षिक दर कितनी थी?|ਇੱਕ ਸਾਲ ਬਾਅਦ ${m(C)} ਦੇਣ ਨਾਲ ਕਰਜ਼ਾ ਮੁੱਕ ਗਿਆ। ਬਕਾਏ ਉੱਤੇ ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਸੀ?`,
        ),
      r,
      `Check ${R} by carrying the unpaid balance into the second year.|${R} पर पहले साल की बची राशि से दूसरे साल का हिसाब जाँचें।|${R} ਉੱਤੇ ਪਹਿਲੇ ਸਾਲ ਦੀ ਬਾਕੀ ਰਕਮ ਤੋਂ ਦੂਜੇ ਸਾਲ ਦਾ ਹਿਸਾਬ ਪਰਖੋ।`,
      [
        year1,
        `${m(B)} × ${g} = ${m(C)}`,
        t(
          `This matches the final payment, so the rate is ${R}.|यह आखिरी भुगतान के बराबर है, इसलिए दर ${R} है।|ਇਹ ਅਖ਼ੀਰਲੇ ਭੁਗਤਾਨ ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਦਰ ${R} ਹੈ।`,
        ),
      ],
      pct,
      [5, 8, 10, 12],
    );
  }
  if (id === 130 || id === 131) {
    const loan = (200 + r) * 100 * k,
      eq = (100 + r) * 110 * k;
    const final = round((p * 1.1 - x) * g);
    const info = t(
      `The outstanding loan carries 10% interest in the first year and ${R} in the second.|बकाया ऋण पर पहले साल 10% और दूसरे साल ${R} ब्याज लगता है।|ਬਕਾਇਆ ਕਰਜ਼ੇ ਉੱਤੇ ਪਹਿਲੇ ਸਾਲ 10% ਅਤੇ ਦੂਜੇ ਸਾਲ ${R} ਵਿਆਜ ਲੱਗਦਾ ਹੈ।`,
    );
    if (id === 130)
      return ask(
        [
          info,
          t(
            `Two equal year-end payments clear a loan of ${m(loan)}.|${m(loan)} का ऋण साल के अंत में दी गई दो बराबर किस्तों से चुकता होता है।|${m(loan)} ਦਾ ਕਰਜ਼ਾ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਦਿੱਤੀਆਂ ਦੋ ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਨਾਲ ਮੁੱਕਦਾ ਹੈ।`,
          ),
          pay,
        ].join(" "),
        eq,
        "Call each payment x. Only the amount left after the first payment is charged at the second rate.|हर किस्त x मानें। दूसरी दर केवल पहली किस्त के बाद बची राशि पर लगेगी।|ਹਰ ਕਿਸ਼ਤ x ਮੰਨੋ। ਦੂਜੀ ਦਰ ਸਿਰਫ਼ ਪਹਿਲੀ ਕਿਸ਼ਤ ਮਗਰੋਂ ਬਚੀ ਰਕਮ ਉੱਤੇ ਲੱਗੇਗੀ।",
        [
          f(`(${loan} × 1.10−x) × ${g} = x`),
          f(`${round(loan * 1.1 * g)} = ${round(1 + g)}x`),
          `x = ${m(eq)}`,
        ],
      );
    return ask(
      [
        info,
        t(
          `Payments of ${m(x)} and ${m(final)} at the two year-ends clear the loan.|पहले साल के अंत में ${m(x)} और दूसरे के अंत में ${m(final)} देने पर ऋण चुकता हुआ।|ਪਹਿਲੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ${m(x)} ਤੇ ਦੂਜੇ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ${m(final)} ਦੇਣ ਨਾਲ ਕਰਜ਼ਾ ਮੁੱਕ ਗਿਆ।`,
        ),
        start,
      ].join(" "),
      p,
      due,
      [
        f(`${final} ÷ ${g} = ${round(p * 1.1 - x)}`),
        f(`(${round(p * 1.1 - x)} + ${x}) ÷ 1.10 = ${p}`),
      ],
    );
  }
  const ci = id === 132,
    growth = ci ? g * g : 1 + (2 * r) / 100,
    second = ci ? 1.2 : 1.21;
  const mid = round(p * growth),
    end = round(mid * second);
  if (ci)
    return ask(
      `${P} is invested for two years at ${R} per annum compounded annually. The entire amount is then lent for two years at 10% simple interest per annum. How much is received in all?|${P} पर दो वर्ष तक ${R} वार्षिक चक्रवृद्धि ब्याज सालाना जुड़ता है। पूरी राशि फिर दो वर्ष के लिए 10% वार्षिक साधारण ब्याज पर दी जाती है। अंत में कितनी राशि मिलेगी?|${P} ਉੱਤੇ ਦੋ ਸਾਲ ${R} ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਹਰ ਸਾਲ ਜੁੜਦਾ ਹੈ। ਫਿਰ ਸਾਰੀ ਰਕਮ ਦੋ ਸਾਲ ਲਈ 10% ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਉੱਤੇ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ਕਿੰਨੀ ਰਕਮ ਮਿਲੇਗੀ?`,
      end,
      "The amount after two years becomes the new principal. It then earns 20% in two years.|दो साल बाद की राशि नया मूलधन है। अगले दो साल में इस पर कुल 20% ब्याज मिलता है।|ਦੋ ਸਾਲ ਬਾਅਦ ਦੀ ਰਕਮ ਨਵੀਂ ਮੂਲ ਰਕਮ ਹੈ। ਅਗਲੇ ਦੋ ਸਾਲਾਂ ਵਿੱਚ ਇਸ ਉੱਤੇ ਕੁੱਲ 20% ਵਿਆਜ ਮਿਲਦਾ ਹੈ।",
      [
        f(`${p} × ${g}^2 = ${mid}`),
        f(`${mid} × 20 ÷ 100 = ${round(end - mid)}`),
        `${m(mid)} + ${m(end - mid)} = ${m(end)}`,
      ],
    );
  return ask(
    `A sum earns ${R} simple interest per annum for two years. The proceeds are reinvested for two years at 10% per annum compounded annually. If the final amount is ${m(end)}, find the original sum.|एक राशि पर दो साल ${R} वार्षिक साधारण ब्याज मिलता है। पूरी राशि फिर दो साल 10% सालाना चक्रवृद्धि ब्याज पर लगाई जाती है। अंत में ${m(end)} मिले तो मूलधन कितना था?|ਇੱਕ ਰਕਮ ਉੱਤੇ ਦੋ ਸਾਲ ${R} ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਫਿਰ ਸਾਰੀ ਰਕਮ ਦੋ ਸਾਲ 10% ਸਾਲਾਨਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਉੱਤੇ ਲਾਈ ਜਾਂਦੀ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ${m(end)} ਮਿਲੇ ਤਾਂ ਮੁੱਢਲੀ ਰਕਮ ਕਿੰਨੀ ਸੀ?`,
    p,
    "First work back through the two compound years. The amount left includes two years of simple interest.|पहले दो साल का चक्रवृद्धि ब्याज हटाएँ। बची राशि में दो साल का साधारण ब्याज शामिल है।|ਪਹਿਲਾਂ ਦੋ ਸਾਲ ਦਾ ਚੱਕਰਵੱਧੀ ਵਿਆਜ ਹਟਾਓ। ਬਾਕੀ ਰਕਮ ਵਿੱਚ ਦੋ ਸਾਲ ਦਾ ਸਧਾਰਨ ਵਿਆਜ ਸ਼ਾਮਲ ਹੈ।",
    [f(`${end} ÷ 1.1^2 = ${mid}`), f(`${mid} × 100 ÷ ${100 + 2 * r} = ${p}`)],
  );
}
