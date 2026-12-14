// Keep the worked figures next to their purpose. A blank caption means
// the original line is already a complete sentence or a labelled result.
export function guide(
  id: number,
  t: (s: string) => string,
  why: string,
  steps: string[],
  answer: string,
  p: number,
  r: number,
  y: number,
  m: (n: number) => string,
  f: (s: string) => string,
) {
  const a = (p * r) / 100;
  const line = (label: string, calculation: string) =>
    label ? t(label) + " — " + calculation : calculation;
  function show(...labels: string[]) {
    if (labels.length !== steps.length)
      throw Error("Interest explanation step count " + id);
    return [why, ...steps.map((s, i) => line(labels[i]!, s))];
  }
  const yearly = "Interest for one year|एक साल का ब्याज|ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ";
  const total = "Total interest|कुल ब्याज|ਕੁੱਲ ਵਿਆਜ";
  const money = "Original sum|मूलधन|ਮੁੱਢਲੀ ਰਕਮ";
  const rate = "Annual rate|वार्षिक दर|ਸਾਲਾਨਾ ਦਰ";
  const time = "Time needed|लगा समय|ਲੱਗਿਆ ਸਮਾਂ";
  const end = "Final amount|अंतिम राशि|ਅੰਤਿਮ ਰਕਮ";
  const net =
    "Subtract the original sum to leave just the interest|केवल ब्याज निकालने के लिए मूलधन घटाएँ|ਸਿਰਫ਼ ਵਿਆਜ ਕੱਢਣ ਲਈ ਮੁੱਢਲੀ ਰਕਮ ਘਟਾਓ";
  const netRate =
    "For the annual rate, find what ₹100 earns in one year|वार्षिक दर के लिए ₹100 का एक साल का ब्याज निकालें|ਸਾਲਾਨਾ ਦਰ ਲਈ ₹100 ਦਾ ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ ਕੱਢੋ";
  const diff = "Difference|अंतर|ਫ਼ਰਕ";
  const yearCalc = line(yearly, `${m(p)} × ${r} ÷ 100 = ${m(a)}`);
  const amountPer100 =
    "Amount for every ₹100|हर ₹100 की अंतिम राशि|ਹਰ ₹100 ਦੀ ਅੰਤਿਮ ਰਕਮ";
  const per100 =
    "Interest on ₹100 for the whole term|पूरी अवधि में ₹100 का ब्याज|ਪੂਰੇ ਸਮੇਂ ਦਾ ₹100 ਉੱਤੇ ਵਿਆਜ";
  const first =
    "Interest on the first deposit|पहली जमा का ब्याज|ਪਹਿਲੀ ਰਕਮ ਦਾ ਵਿਆਜ";
  const second =
    "Interest on the second deposit|दूसरी जमा का ब्याज|ਦੂਜੀ ਰਕਮ ਦਾ ਵਿਆਜ";
  const annualPart =
    "Divide by the number of years to get the annual rate|वार्षिक दर के लिए वर्षों की संख्या से भाग दें|ਸਾਲਾਨਾ ਦਰ ਲਈ ਸਾਲਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ";
  const same =
    "Divide the interest earned by the interest for one year|कुल ब्याज को एक साल के ब्याज से भाग दें|ਕੁੱਲ ਵਿਆਜ ਨੂੰ ਇੱਕ ਸਾਲ ਦੇ ਵਿਆਜ ਨਾਲ ਭਾਗ ਦਿਓ";
  const increase = "Extra interest|अतिरिक्त ब्याज|ਵਾਧੂ ਵਿਆਜ";
  const saved = "Interest saved|ब्याज की बचत|ਵਿਆਜ ਦੀ ਬੱਚਤ";
  const oneDay = "Interest for one day|एक दिन का ब्याज|ਇੱਕ ਦਿਨ ਦਾ ਵਿਆਜ";
  const earned =
    "Interest as a percentage of the principal|मूलधन के प्रतिशत में ब्याज|ਮੂਲ ਰਕਮ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਵਿਆਜ";
  switch (id) {
    case 1:
      return show(yearly, total);
    case 2:
      return [
        why,
        yearCalc,
        line(total, `${m(a)} × ${y} + ${m(a)} ÷ 2 = ${m(a * y + a / 2)}`),
        line(
          "Add the principal, the full years’ interest and the half year’s interest|मूलधन में पूरे वर्षों और आधे साल का ब्याज जोड़ें|ਮੁੱਢਲੀ ਰਕਮ ਵਿੱਚ ਪੂਰੇ ਸਾਲਾਂ ਤੇ ਅੱਧੇ ਸਾਲ ਦਾ ਵਿਆਜ ਜੋੜੋ",
          steps[1]!,
        ),
      ];
    case 3:
      return show(
        per100,
        "Divide by this interest to count the ₹100 deposits|इस ब्याज से भाग देकर पता करें कि ऐसे कितने ₹100 हैं|ਇਸ ਵਿਆਜ ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਪਤਾ ਕਰੋ ਕਿ ਅਜਿਹੇ ਕਿੰਨੇ ₹100 ਹਨ",
      );
    case 4:
      return show(
        "Divide the months by 12 to get years, then add the interest to ₹100|महीनों को 12 से भाग देकर साल निकालें और ब्याज को ₹100 में जोड़ें|ਮਹੀਨਿਆਂ ਨੂੰ 12 ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਸਾਲ ਕੱਢੋ ਤੇ ਵਿਆਜ ₹100 ਵਿੱਚ ਜੋੜੋ",
        "Scale the final amount back to the original ₹100|अंतिम राशि और ₹100 की इसी तुलना से मूलधन निकालें|ਅੰਤਿਮ ਰਕਮ ਤੇ ₹100 ਦੀ ਇਸੇ ਤੁਲਨਾ ਤੋਂ ਮੁੱਢਲੀ ਰਕਮ ਕੱਢੋ",
      );
    case 5:
      return show(yearly, netRate);
    case 6:
      return show("", yearly, netRate);
    case 7:
      return show(yearly, same);
    case 8:
      return [
        why,
        yearCalc,
        line(
          "One year has 12 months, so multiply the time in years by 12|एक साल में 12 महीने हैं, इसलिए सालों को 12 से गुणा करें|ਇੱਕ ਸਾਲ ਵਿੱਚ 12 ਮਹੀਨੇ ਹਨ, ਇਸ ਲਈ ਸਾਲਾਂ ਨੂੰ 12 ਨਾਲ ਗੁਣਾ ਕਰੋ",
          steps[1]!,
        ),
      ];
    case 9:
      return show(
        yearly,
        "Multiply by the new term|नई अवधि से गुणा करें|ਨਵੇਂ ਸਮੇਂ ਨਾਲ ਗੁਣਾ ਕਰੋ",
      );
    case 10:
    case 13:
      return show(per100, annualPart);
    case 11:
    case 12:
      return show(
        per100,
        line(
          "At this rate ₹100 earns this much each year|इस दर पर ₹100 का सालाना ब्याज|ਇਸ ਦਰ ਉੱਤੇ ₹100 ਦਾ ਸਾਲਾਨਾ ਵਿਆਜ",
          m(r),
        ) +
          " → " +
          t(time),
      );
    case 14:
    case 15:
    case 16:
      return show(
        "Interest for the two extra years|दो अतिरिक्त वर्षों का ब्याज|ਦੋ ਵਾਧੂ ਸਾਲਾਂ ਦਾ ਵਿਆਜ",
        yearly,
        ...(id > 14
          ? [
              "Subtract the interest already included in the earlier amount|पहली राशि में शामिल ब्याज घटाएँ|ਪਹਿਲੀ ਰਕਮ ਵਿੱਚ ਸ਼ਾਮਲ ਵਿਆਜ ਘਟਾਓ",
            ]
          : []),
        ...(id === 16 ? [netRate] : []),
      );
    case 17:
      return show(
        "The difference covers two years, so halve it|अंतर दो साल का ब्याज है, इसलिए आधा लें|ਫ਼ਰਕ ਦੋ ਸਾਲਾਂ ਦਾ ਵਿਆਜ ਹੈ, ਇਸ ਲਈ ਅੱਧਾ ਲਓ",
        "Remove the interest from the earlier amount|पहली राशि में से ब्याज घटाएँ|ਪਹਿਲੀ ਰਕਮ ਵਿੱਚੋਂ ਵਿਆਜ ਘਟਾਓ",
        rate,
      );
    case 18:
    case 19:
      return show(
        per100,
        ...(id === 18 ? [amountPer100] : []),
        "Divide by the original ₹100 to get the fraction|मूलधन ₹100 से भाग देकर भिन्न निकालें|ਮੁੱਢਲੀ ਰਕਮ ₹100 ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਭਿੰਨ ਕੱਢੋ",
      );
    case 20:
      return [
        why,
        line(amountPer100, `₹100 + ₹${r} × ${y} = ${m(100 + r * y)}`),
        line(money, steps[0]!),
        yearCalc,
        line(
          "Add two more years of interest on the original sum|मूलधन पर दो साल का और ब्याज जोड़ें|ਮੁੱਢਲੀ ਰਕਮ ਉੱਤੇ ਦੋ ਸਾਲਾਂ ਦਾ ਹੋਰ ਵਿਆਜ ਜੋੜੋ",
          steps[1]!,
        ),
      ];
    case 21:
      return show(
        "Match the first part of the ratio to the known amount|अनुपात के पहले भाग को ज्ञात राशि के बराबर करें|ਅਨੁਪਾਤ ਦੇ ਪਹਿਲੇ ਹਿੱਸੇ ਨੂੰ ਦਿੱਤੀ ਰਕਮ ਦੇ ਬਰਾਬਰ ਕਰੋ",
        "Subtract ₹100 and divide the interest by the yearly interest|₹100 घटाकर बचे ब्याज को सालाना ब्याज से भाग दें|₹100 ਘਟਾ ਕੇ ਬਚੇ ਵਿਆਜ ਨੂੰ ਸਾਲਾਨਾ ਵਿਆਜ ਨਾਲ ਭਾਗ ਦਿਓ",
      );
  }
  const firstTerm =
    "Interest as a percentage for the first two years|पहले दो साल का कुल ब्याज प्रतिशत|ਪਹਿਲੇ ਦੋ ਸਾਲਾਂ ਦਾ ਕੁੱਲ ਵਿਆਜ ਪ੍ਰਤੀਸ਼ਤ";
  if (id <= 24)
    return show(
      firstTerm,
      "Add the interest percentages for both periods|दोनों अवधियों के ब्याज प्रतिशत जोड़ें|ਦੋਵਾਂ ਮਿਆਦਾਂ ਦੇ ਵਿਆਜ ਪ੍ਰਤੀਸ਼ਤ ਜੋੜੋ",
      id === 24
        ? "This percentage of the principal equals the stated interest|मूलधन का इतना प्रतिशत दिया गया ब्याज है|ਮੁੱਢਲੀ ਰਕਮ ਦਾ ਇੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਦਿੱਤਾ ਹੋਇਆ ਵਿਆਜ ਹੈ"
        : total,
      ...(id === 23 ? [end] : []),
    );
  if (id <= 26)
    return show(
      firstTerm,
      earned,
      id === 25
        ? "Take away the first two years’ share and divide by the years left|पहले दो साल का हिस्सा घटाकर शेष वर्षों से भाग दें|ਪਹਿਲੇ ਦੋ ਸਾਲਾਂ ਦਾ ਹਿੱਸਾ ਘਟਾ ਕੇ ਬਾਕੀ ਸਾਲਾਂ ਨਾਲ ਭਾਗ ਦਿਓ"
        : "Divide the remaining percentage by the new yearly rate|बचे प्रतिशत को नई सालाना दर से भाग दें|ਬਾਕੀ ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ ਨਵੀਂ ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਭਾਗ ਦਿਓ",
    );
  if (id === 27)
    return show(
      "Both plans earn the same amount in the first two years|पहले दो साल दोनों में बराबर ब्याज मिलता है|ਪਹਿਲੇ ਦੋ ਸਾਲ ਦੋਵਾਂ ਵਿੱਚ ਬਰਾਬਰ ਵਿਆਜ ਮਿਲਦਾ ਹੈ",
      increase,
    );
  if (id === 28) return show(first, second, total);
  if ([29, 30, 31, 35, 36, 37].includes(id)) {
    const task =
      id === 29 || id === 35
        ? "The second sum earns the stated rate for each year. Divide by the total percentage and multiply by 100|दूसरी राशि का ब्याज कुल प्रतिशत से भाग देकर 100 से गुणा करें|ਦੂਜੀ ਰਕਮ ਦੇ ਵਿਆਜ ਨੂੰ ਕੁੱਲ ਪ੍ਰਤੀਸ਼ਤ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ"
        : id === 30 || id === 36
          ? "Find the yearly interest per ₹100 on the second sum|दूसरी राशि पर हर ₹100 का सालाना ब्याज निकालें|ਦੂਜੀ ਰਕਮ ਉੱਤੇ ਹਰ ₹100 ਦਾ ਸਾਲਾਨਾ ਵਿਆਜ ਕੱਢੋ"
          : "Divide the second deposit’s interest by its yearly interest|दूसरी जमा के ब्याज को उसके एक साल के ब्याज से भाग दें|ਦੂਜੀ ਰਕਮ ਦੇ ਵਿਆਜ ਨੂੰ ਉਸ ਦੇ ਇੱਕ ਸਾਲ ਦੇ ਵਿਆਜ ਨਾਲ ਭਾਗ ਦਿਓ";
    return show(first, ...(id <= 31 ? [second] : []), task);
  }
  if (id === 32)
    return show(
      "Total of the two amounts multiplied by their respective terms|दोनों राशियों और उनकी अवधियों के गुणनफलों का योग|ਦੋਵਾਂ ਰਕਮਾਂ ਨੂੰ ਆਪੋ-ਆਪਣੇ ਸਮੇਂ ਨਾਲ ਗੁਣਾ ਕਰ ਕੇ ਜੋੜੋ",
      "Divide the total interest by this sum and multiply by 100|कुल ब्याज को इस योग से भाग देकर 100 से गुणा करें|ਕੁੱਲ ਵਿਆਜ ਨੂੰ ਇਸ ਜੋੜ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ",
    );
  if (id === 33 || id === 34) return [why, ...steps];
  if (id === 38)
    return show(
      "Interest on ₹100 in each deposit|दोनों में ₹100 पर ब्याज|ਦੋਵਾਂ ਵਿੱਚ ₹100 ਉੱਤੇ ਵਿਆਜ",
      "Ratio of the original sums|मूलधनों का अनुपात|ਮੁੱਢਲੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ",
    );
  const change =
    "Difference in annual rates|वार्षिक दरों का अंतर|ਸਾਲਾਨਾ ਦਰਾਂ ਦਾ ਫ਼ਰਕ";
  if (id === 39) return show(change, increase);
  if (id === 40)
    return show(
      change,
      "Subtract the increase from the new rate|नई दर में से बढ़ोतरी घटाएँ|ਨਵੀਂ ਦਰ ਵਿੱਚੋਂ ਵਾਧਾ ਘਟਾਓ",
    );
  if (id === 41)
    return [
      yearCalc,
      line("Extra years|अतिरिक्त वर्ष|ਵਾਧੂ ਸਾਲ", steps[0]!),
      line("Original term|पहली अवधि|ਪਹਿਲੀ ਮਿਆਦ", steps[1]!),
    ];
  if (id <= 45) {
    const all = a * (y + 2);
    const whole = line(
      "Interest without a repayment|बिना भुगतान के ब्याज|ਬਿਨਾਂ ਭੁਗਤਾਨ ਦੇ ਵਿਆਜ",
      `${m(a)} × ${y + 2} = ${m(all)}`,
    );
    const start = [why, yearCalc, ...(id === 45 ? [] : [whole])];
    if (id === 44)
      return [
        ...start,
        line(saved, steps[1]!),
        line(
          "Yearly saving on the amount repaid|चुकाए गए हिस्से पर सालाना बचत|ਮੋੜੇ ਹਿੱਸੇ ਉੱਤੇ ਸਾਲਾਨਾ ਬੱਚਤ",
          `${m(p / 2)} × ${r} ÷ 100 = ${m(a / 2)}`,
        ),
        line(
          "Subtract the years of savings from the full term|कुल अवधि में से बचत वाले साल घटाएँ|ਕੁੱਲ ਮਿਆਦ ਵਿੱਚੋਂ ਬੱਚਤ ਵਾਲੇ ਸਾਲ ਘਟਾਓ",
          steps[2]!,
        ),
      ];
    return [
      ...start,
      line(saved, steps[1]!),
      ...(id === 45
        ? []
        : [
            line(
              id === 42
                ? total
                : "The repaid amount saves interest for two years|चुकाए गए हिस्से पर दो साल का ब्याज बचा|ਮੋੜੇ ਹਿੱਸੇ ਉੱਤੇ ਦੋ ਸਾਲ ਦਾ ਵਿਆਜ ਬਚਿਆ",
              steps[2]!,
            ),
          ]),
    ];
  }
  if (id <= 49)
    return show(
      change,
      [
        "Profit over the full term|पूरी अवधि का लाभ|ਪੂਰੀ ਮਿਆਦ ਦਾ ਲਾਭ",
        "Add the profit rate to the borrowing rate|उधार लेने की दर में लाभ की दर जोड़ें|ਉਧਾਰ ਲੈਣ ਦੀ ਦਰ ਵਿੱਚ ਲਾਭ ਦੀ ਦਰ ਜੋੜੋ",
        "Recover the principal from the profit for all the years|पूरी अवधि के लाभ से मूलधन निकालें|ਪੂਰੀ ਮਿਆਦ ਦੇ ਲਾਭ ਤੋਂ ਮੁੱਢਲੀ ਰਕਮ ਕੱਢੋ",
        "Divide the total profit by the yearly profit|कुल लाभ को सालाना लाभ से भाग दें|ਕੁੱਲ ਲਾਭ ਨੂੰ ਸਾਲਾਨਾ ਲਾਭ ਨਾਲ ਭਾਗ ਦਿਓ",
      ][id - 46]!,
    );
  if (id <= 51)
    return show(
      oneDay,
      id === 50 ? total : "Days needed|दिनों की संख्या|ਦਿਨਾਂ ਦੀ ਗਿਣਤੀ",
    );
  if (id === 52)
    return show(
      "With 360 days in a year|360 दिन के वर्ष में|360 ਦਿਨਾਂ ਦੇ ਸਾਲ ਵਿੱਚ",
      "With 365 days in a year|365 दिन के वर्ष में|365 ਦਿਨਾਂ ਦੇ ਸਾਲ ਵਿੱਚ",
      diff,
    );

  const factor =
    "Add the year’s interest to each ₹1|हर ₹1 में उसी साल का ब्याज जोड़ें|ਹਰ ₹1 ਵਿੱਚ ਸਾਲ ਦਾ ਵਿਆਜ ਜੋੜੋ";
  const yr = (n: number) =>
    `Balance after year ${n}|वर्ष ${n} के अंत में राशि|ਸਾਲ ${n} ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਰਕਮ`;
  const yearlyBalances = (count: number) =>
    Array.from({ length: count }, (_, i) => yr(i + 1));
  const opening =
    "Balance at the start of that year|उस साल के शुरू की राशि|ਉਸ ਸਾਲ ਦੇ ਸ਼ੁਰੂ ਦੀ ਰਕਮ";
  const yearlyRate =
    "Subtract 1 to leave only the increase, then express it as a percentage|केवल वृद्धि निकालने के लिए 1 घटाएँ और प्रतिशत में बदलें|ਸਿਰਫ਼ ਵਾਧਾ ਕੱਢਣ ਲਈ 1 ਘਟਾਓ ਤੇ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਬਦਲੋ";
  const half = "Rate for six months|छह महीने की दर|ਛੇ ਮਹੀਨਿਆਂ ਦੀ ਦਰ";
  const halfStep =
    "For six months add half the annual interest to ₹1|छह महीने के लिए ₹1 में साल के ब्याज का आधा जोड़ें|ਛੇ ਮਹੀਨਿਆਂ ਲਈ ₹1 ਵਿੱਚ ਸਾਲ ਦੇ ਵਿਆਜ ਦਾ ਅੱਧਾ ਜੋੜੋ";
  const remove =
    "Divide to undo the growth and recover the principal|बढ़ी हुई राशि को गुणक से भाग देकर मूलधन निकालें|ਵਧੀ ਰਕਮ ਨੂੰ ਗੁਣਕ ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਮੁੱਢਲੀ ਰਕਮ ਕੱਢੋ";
  const taking =
    "Interest in the requested year|पूछे गए साल का ब्याज|ਪੁੱਛੇ ਗਏ ਸਾਲ ਦਾ ਵਿਆਜ";
  const yearlyRatio =
    "Divide the later figure by the earlier one to find what ₹1 becomes in a year|एक साल में ₹1 की बढ़त देखने के लिए बाद का मान पहले मान से भाग दें|ਇੱਕ ਸਾਲ ਵਿੱਚ ₹1 ਦਾ ਮੁੱਲ ਕੱਢਣ ਲਈ ਬਾਅਦ ਵਾਲੇ ਅੰਕ ਨੂੰ ਪਹਿਲੇ ਨਾਲ ਭਾਗ ਦਿਓ";
  if ([53, 54, 58].includes(id))
    return show(
      factor,
      ...yearlyBalances(steps.length - (id === 53 ? 1 : 2)),
      ...(id === 53 ? [] : [id === 54 ? net : time]),
    );
  if ([63, 64, 105, 106, 137, 138, 145].includes(id))
    return show(
      id === 145
        ? "The same annual increase applies twice|एक ही दर से दो बार वृद्धि हुई|ਇੱਕੋ ਦਰ ਨਾਲ ਦੋ ਵਾਰ ਵਾਧਾ ਹੋਇਆ"
        : yearlyRatio,
      yearlyRate,
      ...(id === 106 ? [opening] : []),
      ...(steps.length > 2 ? [remove] : []),
    );
  const periodInterest =
    "Subtract 1 from the amount per ₹1. Divide the given interest by the interest per ₹1|हर ₹1 की अंतिम राशि से 1 घटाएँ। दिए ब्याज को प्रति ₹1 ब्याज से भाग दें|ਹਰ ₹1 ਦੀ ਅੰਤਿਮ ਰਕਮ ਵਿੱਚੋਂ 1 ਘਟਾਓ। ਦਿੱਤੇ ਵਿਆਜ ਨੂੰ ਪ੍ਰਤੀ ₹1 ਵਿਆਜ ਨਾਲ ਭਾਗ ਦਿਓ";
  const balTwo =
    "Balance after two full years|दो पूरे साल के बाद की राशि|ਦੋ ਪੂਰੇ ਸਾਲਾਂ ਬਾਅਦ ਰਕਮ";
  switch (id) {
    case 55:
      return show(
        factor,
        "Divide once for each year of growth|हर साल की बढ़ोतरी हटाने के लिए एक बार भाग दें|ਹਰ ਸਾਲ ਦਾ ਵਾਧਾ ਹਟਾਉਣ ਲਈ ਇੱਕ ਵਾਰ ਭਾਗ ਦਿਓ",
      );
    case 56:
      return show(factor, periodInterest);
    case 57:
    case 136:
      return show(
        "Write the growth as equal yearly factors|कुल बढ़ोतरी को बराबर सालाना गुणकों में लिखें|ਕੁੱਲ ਵਾਧੇ ਨੂੰ ਬਰਾਬਰ ਸਾਲਾਨਾ ਗੁਣਕਾਂ ਵਿੱਚ ਲਿਖੋ",
        yearlyRate,
      );
    case 59:
      return show(...yearlyBalances(steps.length - 1), taking);
    case 60:
      return show(
        opening,
        "Work back through the earlier years only|केवल पिछले वर्षों का ब्याज हटाएँ|ਸਿਰਫ਼ ਪਿਛਲੇ ਸਾਲਾਂ ਦਾ ਵਿਆਜ ਹਟਾਓ",
      );
    case 61:
      return [
        ...show(factor, ...yearlyBalances(steps.length - 2), taking),
        t(
          `This matches the given interest, so the annual rate is ${answer}.|यह दिए गए ब्याज के बराबर है। इसलिए वार्षिक दर ${answer} है।|ਇਹ ਦਿੱਤੇ ਵਿਆਜ ਦੇ ਬਰਾਬਰ ਹੈ। ਇਸ ਲਈ ਸਾਲਾਨਾ ਦਰ ${answer} ਹੈ।`,
        ),
      ];
    case 62:
      return show(factor, opening);
    case 65:
      return show(
        balTwo,
        "Only the growth in the next two years counts, so subtract 1 from the two-year factor|अगले दो साल की वृद्धि के लिए दो साल के गुणक से 1 घटाएँ|ਅਗਲੇ ਦੋ ਸਾਲਾਂ ਦਾ ਵਾਧਾ ਕੱਢਣ ਲਈ ਦੋ ਸਾਲਾਂ ਦੇ ਗੁਣਕ ਵਿੱਚੋਂ 1 ਘਟਾਓ",
      );
    case 66:
      return show(
        factor,
        "Apply the same increase to the first year’s interest|पहले साल के ब्याज में भी इसी दर से वृद्धि करें|ਪਹਿਲੇ ਸਾਲ ਦੇ ਵਿਆਜ ਵਿੱਚ ਵੀ ਇਸੇ ਦਰ ਨਾਲ ਵਾਧਾ ਕਰੋ",
      );
  }
  const quarter = "Rate for three months|तीन महीने की दर|ਤਿੰਨ ਮਹੀਨਿਆਂ ਦੀ ਦਰ";
  const count =
    "Divide the total months by the months in one period|कुल महीनों को एक अवधि के महीनों से भाग दें|ਕੁੱਲ ਮਹੀਨਿਆਂ ਨੂੰ ਇੱਕ ਮਿਆਦ ਦੇ ਮਹੀਨਿਆਂ ਨਾਲ ਭਾਗ ਦਿਓ";
  const add =
    "Multiply once for each time interest is added|जितनी बार ब्याज जुड़े, उतनी बार गुणा करें|ਜਿੰਨੀ ਵਾਰ ਵਿਆਜ ਜੁੜੇ, ਓਨੀ ਵਾਰ ਗੁਣਾ ਕਰੋ";
  const double =
    "Double the half-yearly rate for the quoted annual rate|छमाही दर को दोगुना करके वार्षिक दर निकालें|ਛਿਮਾਹੀ ਦਰ ਨੂੰ ਦੁੱਗਣਾ ਕਰ ਕੇ ਸਾਲਾਨਾ ਦਰ ਕੱਢੋ";
  if (id <= 70)
    return show(
      id <= 68 ? half : quarter,
      "",
      count,
      id === 69 ? remove : id === 70 ? periodInterest : add,
      ...(id === 68 ? [net] : []),
    );
  switch (id) {
    case 71:
      return show(
        "Write the ratio as equal half-yearly factors|अनुपात को बराबर छमाही गुणकों में लिखें|ਅਨੁਪਾਤ ਨੂੰ ਬਰਾਬਰ ਛਿਮਾਹੀ ਗੁਣਕਾਂ ਵਿੱਚ ਲਿਖੋ",
        half,
        double,
      );
    case 72:
      return show(
        quarter,
        "",
        "Two quarterly increases give exactly the stated balance|दो तिमाहियों में ठीक दी गई राशि बनती है|ਦੋ ਤਿਮਾਹੀਆਂ ਵਿੱਚ ਐਨ ਦਿੱਤੀ ਰਕਮ ਬਣਦੀ ਹੈ",
        "Each quarter lasts three months|हर तिमाही तीन महीने की है|ਹਰ ਤਿਮਾਹੀ ਤਿੰਨ ਮਹੀਨਿਆਂ ਦੀ ਹੈ",
      );
    case 73:
    case 74:
      return show(factor, add, ...(id === 74 ? [net] : []));
    case 75:
      return show(
        half,
        amountPer100,
        "Apply only the excess over annual compounding to the deposit|सालाना ब्याज से जितना प्रतिशत अधिक मिला, उतना ही जमा पर लगाएँ|ਸਾਲਾਨਾ ਵਿਆਜ ਤੋਂ ਜਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਮਿਲਿਆ, ਓਨਾ ਹੀ ਜਮ੍ਹਾਂ ਰਕਮ ਉੱਤੇ ਲਾਓ",
      );
    case 76:
      return show(
        half,
        amountPer100,
        "The gain on ₹100 gives the effective annual percentage|₹100 पर मिला ब्याज ही प्रभावी वार्षिक दर बताता है|₹100 ਉੱਤੇ ਮਿਲਿਆ ਵਿਆਜ ਹੀ ਅਸਲ ਸਾਲਾਨਾ ਦਰ ਦੱਸਦਾ ਹੈ",
      );
    case 77:
      return show(
        "Growth over two half-years|दो छमाहियों में वृद्धि|ਦੋ ਛਿਮਾਹੀਆਂ ਵਿੱਚ ਵਾਧਾ",
        double,
      );
    case 78:
      return show(
        half,
        "Apply this rate twice|यह दर दो बार लगाएँ|ਇਹ ਦਰ ਦੋ ਵਾਰ ਲਾਓ",
        "",
      );
    case 79:
    case 80:
    case 82:
      return show(
        ...(id === 82 ? [""] : []),
        balTwo,
        halfStep,
        end,
        ...(id === 79
          ? []
          : [
              id === 80
                ? net
                : "The amount matches, so this rate works|राशि मिलती है, इसलिए यही सही दर है|ਰਕਮ ਮਿਲਦੀ ਹੈ, ਇਸ ਲਈ ਇਹ ਦਰ ਸਹੀ ਹੈ",
            ]),
      );
    case 81:
    case 83:
      return show(
        halfStep,
        "Remove the final six months of interest|अंतिम छह महीनों का ब्याज हटाएँ|ਅਖ਼ੀਰਲੇ ਛੇ ਮਹੀਨਿਆਂ ਦਾ ਵਿਆਜ ਹਟਾਓ",
        id === 81
          ? remove
          : "The exponent counts the full years|घात से पूरे सालों की संख्या मिलती है|ਘਾਤ ਤੋਂ ਪੂਰੇ ਸਾਲਾਂ ਦੀ ਗਿਣਤੀ ਮਿਲਦੀ ਹੈ",
      );
    case 84:
    case 85:
      return show(
        yr(1),
        "Apply half the rate twice to this balance|इस राशि पर आधी दर दो बार लगाएँ|ਇਸ ਰਕਮ ਉੱਤੇ ਅੱਧੀ ਦਰ ਦੋ ਵਾਰ ਲਾਓ",
        ...(id === 85 ? [net] : []),
      );
  }
  const before =
    "Value before the second year’s change|दूसरे साल के बदलाव से पहले का मूल्य|ਦੂਜੇ ਸਾਲ ਦੀ ਤਬਦੀਲੀ ਤੋਂ ਪਹਿਲਾਂ ਮੁੱਲ";
  const up =
    "A 10% rise leaves 110% of the old value|10% बढ़ने पर पुराना मान 110% हो जाता है|10% ਵਧਣ ਨਾਲ ਪੁਰਾਣਾ ਮੁੱਲ 110% ਹੋ ਜਾਂਦਾ ਹੈ";
  const fall =
    "Subtract the percentage loss from 100% and use the remaining share|100% से कमी का प्रतिशत घटाकर बचा हिस्सा लें|100% ਵਿੱਚੋਂ ਘਾਟੇ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਘਟਾ ਕੇ ਬਾਕੀ ਹਿੱਸਾ ਲਓ";
  if (id === 88 || id === 91)
    return show(
      before,
      "Undo the first year’s change to get the starting value|पहले साल का बदलाव हटाकर शुरुआती मूल्य निकालें|ਪਹਿਲੇ ਸਾਲ ਦੀ ਤਬਦੀਲੀ ਹਟਾ ਕੇ ਮੁੱਢਲਾ ਮੁੱਲ ਕੱਢੋ",
    );
  if (id <= 92)
    return show(
      id === 90
        ? "After a 10% loss, 90% remains|10% घटने के बाद 90% बचता है|10% ਘਟਣ ਮਗਰੋਂ 90% ਬਚਦਾ ਹੈ"
        : up,
      id >= 90
        ? fall
        : id === 89
          ? "Compare the final amount with the first year’s balance|अंतिम राशि की तुलना पहले साल की राशि से करें|ਅੰਤਿਮ ਰਕਮ ਦੀ ਤੁਲਨਾ ਪਹਿਲੇ ਸਾਲ ਦੀ ਰਕਮ ਨਾਲ ਕਰੋ"
          : id === 86
            ? "Population after the second increase|दूसरी वृद्धि के बाद जनसंख्या|ਦੂਜੇ ਵਾਧੇ ਮਗਰੋਂ ਆਬਾਦੀ"
            : yr(2),
      ...(id === 87 ? [net] : []),
    );
  if (id === 93)
    return show(
      "After one year the population is below the target|एक साल बाद जनसंख्या लक्ष्य से कम है|ਇੱਕ ਸਾਲ ਬਾਅਦ ਆਬਾਦੀ ਟੀਚੇ ਤੋਂ ਘੱਟ ਹੈ",
      "Next year it crosses the target|अगले साल यह लक्ष्य पार कर जाती है|ਅਗਲੇ ਸਾਲ ਇਹ ਟੀਚਾ ਪਾਰ ਕਰ ਜਾਂਦੀ ਹੈ",
      time,
    );
  const planA = "Amount under A|A में राशि|A ਵਿੱਚ ਰਕਮ",
    planB = "Amount under B|B में राशि|B ਵਿੱਚ ਰਕਮ";
  if (id === 95)
    return [
      t(
        "Each plan runs for three years. Multiply by the factor for each year in order.|दोनों योजनाएँ तीन साल की हैं। हर साल की दर के अनुसार बारी-बारी से गुणा करें।|ਦੋਵੇਂ ਯੋਜਨਾਵਾਂ ਤਿੰਨ ਸਾਲਾਂ ਦੀਆਂ ਹਨ। ਹਰ ਸਾਲ ਦੀ ਦਰ ਮੁਤਾਬਕ ਵਾਰੀ-ਵਾਰੀ ਗੁਣਾ ਕਰੋ।",
      ),
      ...steps.slice(0, 2),
      line(diff, steps[2]!),
    ];
  const firstYear =
    "Interest in the first year|पहले साल का ब्याज|ਪਹਿਲੇ ਸਾਲ ਦਾ ਵਿਆਜ";
  const twoYear =
    "Difference after two years|दो साल बाद का अंतर|ਦੋ ਸਾਲਾਂ ਬਾਅਦ ਫ਼ਰਕ";
  const threeYear =
    "Difference after three years|तीन साल बाद का अंतर|ਤਿੰਨ ਸਾਲਾਂ ਬਾਅਦ ਫ਼ਰਕ";
  const squared =
    "The two-year difference comes from applying the rate twice|दो साल का अंतर दर को दो बार लगाने से मिलता है|ਦੋ ਸਾਲ ਦਾ ਫ਼ਰਕ ਦਰ ਦੋ ਵਾਰ ਲਾਉਣ ਨਾਲ ਮਿਲਦਾ ਹੈ";
  switch (id) {
    case 96:
      return show(
        firstYear,
        "Interest on that interest|उस ब्याज पर मिला ब्याज|ਉਸ ਵਿਆਜ ਉੱਤੇ ਮਿਲਿਆ ਵਿਆਜ",
      );
    case 97:
      return show(
        "Compound interest alone|केवल चक्रवृद्धि ब्याज|ਸਿਰਫ਼ ਚੱਕਰਵੱਧੀ ਵਿਆਜ",
        "Simple interest|साधारण ब्याज|ਸਧਾਰਨ ਵਿਆਜ",
        diff,
      );
    case 98:
      return show(squared, money);
    case 99:
      return show(
        squared,
        "Isolate the square of the rate|दर का वर्ग निकालें|ਦਰ ਦਾ ਵਰਗ ਕੱਢੋ",
        "Take the positive square root|धनात्मक वर्गमूल लें|ਧਨਾਤਮਕ ਵਰਗਮੂਲ ਲਓ",
      );
    case 100:
    case 101:
      return show(
        firstYear,
        twoYear,
        "Compare the extra interest with the first year’s interest|अतिरिक्त ब्याज की तुलना पहले साल के ब्याज से करें|ਵਾਧੂ ਵਿਆਜ ਦੀ ਤੁਲਨਾ ਪਹਿਲੇ ਸਾਲ ਦੇ ਵਿਆਜ ਨਾਲ ਕਰੋ",
        ...(id === 101 ? [money] : []),
      );
    case 102:
    case 103:
    case 104:
      return show(
        threeYear,
        id === 102
          ? "Use the given difference and rate|दिया हुआ अंतर और दर रखें|ਦਿੱਤਾ ਫ਼ਰਕ ਤੇ ਦਰ ਵਰਤੋ"
          : "Divide the three-year difference by D. Subtract 3 to leave the rate as a fraction|तीन साल के अंतर को D से भाग देकर 3 घटाएँ। इससे दर भिन्न में मिलेगी।|ਤਿੰਨ ਸਾਲ ਦੇ ਫ਼ਰਕ ਨੂੰ D ਨਾਲ ਭਾਗ ਦੇ ਕੇ 3 ਘਟਾਓ। ਇਸ ਨਾਲ ਦਰ ਭਿੰਨ ਵਿੱਚ ਮਿਲੇਗੀ।",
        ...(id === 104 ? [squared] : []),
      );
    case 107:
      return show(
        twoYear,
        ...(steps.length === 3 ? [threeYear] : []),
        "First year that meets the condition|पहला साल जिसमें शर्त पूरी हुई|ਪਹਿਲਾ ਸਾਲ ਜਿਸ ਵਿੱਚ ਸ਼ਰਤ ਪੂਰੀ ਹੋਈ",
      );
    case 108:
      return show(
        "Let x be the first year’s interest|पहले साल का ब्याज x मानें|ਪਹਿਲੇ ਸਾਲ ਦਾ ਵਿਆਜ x ਮੰਨੋ",
        firstYear,
      );
    case 109:
    case 110:
      return show(
        planA,
        planB,
        id === 109
          ? "Compare the amounts for ₹100|₹100 की दोनों राशियों की तुलना करें|₹100 ਦੀਆਂ ਦੋਵੇਂ ਰਕਮਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ"
          : "Multiply the difference per ₹100 by the number of hundreds invested|हर ₹100 का अंतर लें और जितने सैकड़े लगाए हैं उनसे गुणा करें|ਹਰ ₹100 ਦਾ ਫ਼ਰਕ ਲੈ ਕੇ ਜਿੰਨੇ ਸੈਂਕੜੇ ਲਾਏ ਹਨ ਉਨ੍ਹਾਂ ਨਾਲ ਗੁਣਾ ਕਰੋ",
      );
    case 111:
      return show(
        amountPer100,
        "Subtract ₹100 and share the gain equally between the two years|₹100 घटाकर ब्याज को दो सालों में बराबर बाँटें|₹100 ਘਟਾ ਕੇ ਵਿਆਜ ਨੂੰ ਦੋ ਸਾਲਾਂ ਵਿੱਚ ਬਰਾਬਰ ਵੰਡੋ",
      );
    case 112:
    case 113:
    case 115:
      return show(
        planA,
        planB,
        "Starting amounts in reverse proportion|शुरुआती राशियों का उलटा अनुपात|ਮੁੱਢਲੀਆਂ ਰਕਮਾਂ ਦਾ ਉਲਟ ਅਨੁਪਾਤ",
        ...(id === 113
          ? []
          : [
              id === 112
                ? "Multiply the total by A’s share of all the parts|कुल राशि को A के हिस्से से गुणा करके कुल हिस्सों से भाग दें|ਕੁੱਲ ਰਕਮ ਨੂੰ A ਦੇ ਹਿੱਸੇ ਨਾਲ ਗੁਣਾ ਕਰ ਕੇ ਕੁੱਲ ਹਿੱਸਿਆਂ ਨਾਲ ਭਾਗ ਦਿਓ"
                : "Multiply A’s deposit by the ratio of B’s share to A’s|A की राशि को B और A के हिस्सों के अनुपात से गुणा करें|A ਦੀ ਰਕਮ ਨੂੰ B ਅਤੇ A ਦੇ ਹਿੱਸਿਆਂ ਦੇ ਅਨੁਪਾਤ ਨਾਲ ਗੁਣਾ ਕਰੋ",
            ]),
      );
    case 114:
      return [
        why,
        ...steps.slice(0, -1),
        line(
          "First time B exceeds A|पहली बार B की राशि A से अधिक हुई|ਪਹਿਲੀ ਵਾਰ B ਦੀ ਰਕਮ A ਤੋਂ ਵੱਧ ਹੋਈ",
          steps.at(-1)!,
        ),
      ];
  }

  const paid =
    "Balance just after the first payment|पहली किस्त के तुरंत बाद बकाया|ਪਹਿਲੀ ਕਿਸ਼ਤ ਦੇ ਤੁਰੰਤ ਬਾਅਦ ਬਕਾਇਆ";
  const paid2 =
    "Balance after the second payment|दूसरी किस्त के बाद बकाया|ਦੂਜੀ ਕਿਸ਼ਤ ਮਗਰੋਂ ਬਕਾਇਆ";
  const due2 =
    "Add interest on this balance for one more year|इस बकाये पर एक साल का और ब्याज जोड़ें|ਇਸ ਬਕਾਏ ਉੱਤੇ ਇੱਕ ਸਾਲ ਦਾ ਹੋਰ ਵਿਆਜ ਜੋੜੋ";
  const addBack =
    "Add back the first payment, then remove the first year’s interest|पहली किस्त वापस जोड़ें और पहले साल का ब्याज हटाएँ|ਪਹਿਲੀ ਕਿਸ਼ਤ ਵਾਪਸ ਜੋੜੋ ਅਤੇ ਪਹਿਲੇ ਸਾਲ ਦਾ ਵਿਆਜ ਹਟਾਓ";
  const installment = "Each instalment|हर किस्त|ਹਰ ਕਿਸ਼ਤ";
  const g = 1 + r / 100;
  switch (id) {
    case 116: {
      const loan = (200 + r) * 100 * (p / 2000);
      return [
        t(
          "Let each instalment be x. Work out what the loan would grow to in two years without any repayments.|हर किस्त x मानें। पहले देखें कि बिना किस्त दिए दो साल में कितना ऋण हो जाता।|ਹਰ ਕਿਸ਼ਤ x ਮੰਨੋ। ਪਹਿਲਾਂ ਵੇਖੋ ਕਿ ਕੋਈ ਕਿਸ਼ਤ ਨਾ ਦੇਣ ਉੱਤੇ ਦੋ ਸਾਲਾਂ ਵਿੱਚ ਕਰਜ਼ਾ ਕਿੰਨਾ ਹੋ ਜਾਂਦਾ।",
        ),
        f(`${loan} × ${g}^2 = ${Math.round(loan * g * g * 100) / 100}`),
        t(
          `The first x reduces the loan by ${g}x by the second year-end because it saves a year’s interest. The last x is paid on that day.|पहली किस्त x से एक साल का ब्याज बचता है। इसलिए दूसरे साल के अंत तक उससे ऋण ${g}x कम हुआ। आखिरी किस्त x उसी दिन दी गई।|ਪਹਿਲੀ ਕਿਸ਼ਤ x ਨਾਲ ਇੱਕ ਸਾਲ ਦਾ ਵਿਆਜ ਬਚਦਾ ਹੈ। ਇਸ ਲਈ ਦੂਜੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਤੱਕ ਉਸ ਨਾਲ ਕਰਜ਼ਾ ${g}x ਘਟਿਆ। ਅਖ਼ੀਰਲੀ ਕਿਸ਼ਤ x ਉਸੇ ਦਿਨ ਦਿੱਤੀ।`,
        ),
        f(`${g}x + x = ${(200 + r) / 100}x`),
        steps[1]!,
        line(installment, answer),
      ];
    }
    case 117:
      return show(paid, addBack, money);
    case 118:
    case 128:
      return show(paid, paid2);
    case 119:
      return show(paid, due2);
    case 120: {
      const loan = (200 + r) * 10 * (p / 2000),
        balance = p / 2;
      return [
        why,
        line(paid, `${m(loan)} − x`),
        t(
          `After one year this balance, including ${r}% interest, must equal the second instalment.|एक साल बाद इस बकाये में ${r}% ब्याज जुड़ने पर राशि दूसरी किस्त के बराबर होगी।|ਇੱਕ ਸਾਲ ਮਗਰੋਂ ਇਸ ਬਕਾਏ ਵਿੱਚ ${r}% ਵਿਆਜ ਜੁੜਨ ਉੱਤੇ ਰਕਮ ਦੂਜੀ ਕਿਸ਼ਤ ਦੇ ਬਰਾਬਰ ਹੋਵੇਗੀ।`,
        ),
        steps[0]!,
        f(
          `${Math.round(loan * g * 100) / 100} = x + ${g}x = ${(200 + r) / 100}x`,
        ),
        steps[1]!,
        line(
          "Check the balance after paying the first instalment|पहली किस्त देकर बची राशि जाँचें|ਪਹਿਲੀ ਕਿਸ਼ਤ ਦੇ ਕੇ ਬਾਕੀ ਰਕਮ ਪਰਖੋ",
          `${m(loan)} − ${answer} = ${m(balance)}`,
        ),
        line(
          "Amount due one year later|एक साल बाद देय राशि|ਇੱਕ ਸਾਲ ਬਾਅਦ ਦੇਣ ਵਾਲੀ ਰਕਮ",
          steps[2]!,
        ),
      ];
    }
    case 121:
      return show(
        paid,
        paid2,
        "The balance is zero, so this rate clears the loan|बकाया शून्य है, इसलिए यही सही दर है|ਬਕਾਇਆ ਸਿਫ਼ਰ ਹੈ, ਇਸ ਲਈ ਇਹ ਦਰ ਸਹੀ ਹੈ",
      );
    case 122:
      return show(
        "First deposit after two years|दो साल बाद पहली जमा|ਦੋ ਸਾਲਾਂ ਬਾਅਦ ਪਹਿਲੀ ਰਕਮ",
        "Second deposit after one year|एक साल बाद दूसरी जमा|ਇੱਕ ਸਾਲ ਬਾਅਦ ਦੂਜੀ ਰਕਮ",
        "Add the third deposit as it is|तीसरी जमा बिना ब्याज के जोड़ें|ਤੀਜੀ ਰਕਮ ਬਿਨਾਂ ਵਿਆਜ ਦੇ ਜੋੜੋ",
      );
    case 123:
      return show(
        "Missed payment after one more year|एक साल बाद छूटी किस्त की राशि|ਇੱਕ ਸਾਲ ਮਗਰੋਂ ਰਹਿ ਗਈ ਕਿਸ਼ਤ ਦੀ ਰਕਮ",
        "Extra payment due after the next year|अगले साल के अंत में अतिरिक्त भुगतान|ਅਗਲੇ ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਵਾਧੂ ਭੁਗਤਾਨ",
      );
    case 124:
      return show(
        "Loan after two years at 10%, divided by 2.10|10% पर दो साल की राशि को 2.10 से भाग दें|10% ਉੱਤੇ ਦੋ ਸਾਲਾਂ ਦੀ ਰਕਮ ਨੂੰ 2.10 ਨਾਲ ਭਾਗ ਦਿਓ",
        "Repeat at 5%, dividing by 2.05|5% पर इसी तरह 2.05 से भाग दें|5% ਉੱਤੇ ਇਸੇ ਤਰ੍ਹਾਂ 2.05 ਨਾਲ ਭਾਗ ਦਿਓ",
        "Saving per instalment|हर किस्त पर बचत|ਹਰ ਕਿਸ਼ਤ ਉੱਤੇ ਬੱਚਤ",
      );
    case 125:
      return [
        line(half, `${r}% ÷ 2 = ${r / 2}%`),
        t(
          "The January deposit earns interest in both halves of the year. The July deposit earns it only in the second half.|जनवरी की जमा पर दोनों छमाहियों का ब्याज मिलता है। जुलाई की जमा पर केवल दूसरी छमाही का।|ਜਨਵਰੀ ਦੀ ਰਕਮ ਉੱਤੇ ਦੋਵਾਂ ਛਿਮਾਹੀਆਂ ਦਾ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਜੁਲਾਈ ਦੀ ਰਕਮ ਉੱਤੇ ਸਿਰਫ਼ ਦੂਜੀ ਛਿਮਾਹੀ ਦਾ।",
        ),
        line(
          "January deposit at year-end|साल के अंत में जनवरी की जमा|ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਜਨਵਰੀ ਦੀ ਰਕਮ",
          steps[0]!,
        ),
        line(
          "July deposit at year-end|साल के अंत में जुलाई की जमा|ਸਾਲ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਜੁਲਾਈ ਦੀ ਰਕਮ",
          steps[1]!,
        ),
        line(end, steps[2]!),
      ];
    case 126:
      return show(
        "First payment carried forward one year|पहली किस्त का एक साल बाद का मूल्य|ਪਹਿਲੀ ਕਿਸ਼ਤ ਦਾ ਇੱਕ ਸਾਲ ਬਾਅਦ ਦਾ ਮੁੱਲ",
        "Third payment brought back one year|तीसरी किस्त का एक साल पहले का मूल्य|ਤੀਜੀ ਕਿਸ਼ਤ ਦਾ ਇੱਕ ਸਾਲ ਪਹਿਲਾਂ ਦਾ ਮੁੱਲ",
        "Add the unchanged second payment|दूसरी किस्त ज्यों की त्यों जोड़ें|ਦੂਜੀ ਕਿਸ਼ਤ ਉਵੇਂ ਹੀ ਜੋੜੋ",
      );
    case 127:
      return [
        why,
        line(yr(1), steps[0]!),
        line(
          "First deposit with interest|ब्याज सहित पहली जमा|ਵਿਆਜ ਸਮੇਤ ਪਹਿਲੀ ਰਕਮ",
          `${m(p)} × ${g} = ${m(p * g)}`,
        ),
        line("Second deposit|दूसरी जमा|ਦੂਜੀ ਰਕਮ", steps[1]!),
      ];
    case 129:
      return show(paid, due2, "");
    case 130:
      return show(
        "The second payment must cover the remaining balance with interest|दूसरी किस्त बकाया और उसके ब्याज के बराबर होगी|ਦੂਜੀ ਕਿਸ਼ਤ ਬਕਾਏ ਤੇ ਉਸ ਦੇ ਵਿਆਜ ਦੇ ਬਰਾਬਰ ਹੋਵੇਗੀ",
        "Collect both terms containing x|x वाले दोनों पद एक तरफ लें|x ਵਾਲੇ ਦੋਵੇਂ ਪਦ ਇੱਕ ਪਾਸੇ ਲਓ",
        installment,
      );
    case 131:
      return show(paid, addBack);
    case 132:
      return show(
        balTwo,
        "Simple interest for two years at 10% a year|10% सालाना दर पर दो साल का साधारण ब्याज|10% ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ਦੋ ਸਾਲਾਂ ਦਾ ਸਧਾਰਨ ਵਿਆਜ",
        end,
      );
    case 133:
      return [
        why,
        line(
          "Amount before reinvestment|दोबारा निवेश से पहले की राशि|ਦੁਬਾਰਾ ਨਿਵੇਸ਼ ਤੋਂ ਪਹਿਲਾਂ ਰਕਮ",
          steps[0]!,
        ),
        line(amountPer100, `₹100 + 2 × ₹${r} = ₹${100 + 2 * r}`),
        line(money, steps[1]!),
      ];
    case 134: {
      const cost = r === 12 ? 8 : r;
      return [
        t(
          "Compare the investment and the debt for every ₹100 borrowed.|हर ₹100 पर मिली राशि और चुकाई जाने वाली राशि की तुलना करें।|ਹਰ ₹100 ਪਿੱਛੇ ਮਿਲੀ ਰਕਮ ਤੇ ਮੋੜਨ ਵਾਲੀ ਰਕਮ ਦੀ ਤੁਲਨਾ ਕਰੋ।",
        ),
        line("Investment|निवेश|ਨਿਵੇਸ਼", f("100 × 1.10^2 = 121")),
        line("Debt|ऋण|ਕਰਜ਼ਾ", `₹100 + 2 × ₹${cost} = ₹${100 + 2 * cost}`),
        line("Profit per ₹100|हर ₹100 पर लाभ|ਹਰ ₹100 ਉੱਤੇ ਲਾਭ", steps[0]!),
        line(money, steps[1]!),
      ];
    }
    case 135:
      return show(
        "Count how many times the amount doubles|गिनें कि राशि कितनी बार दोगुनी हुई|ਗਿਣੋ ਕਿ ਰਕਮ ਕਿੰਨੀ ਵਾਰ ਦੁੱਗਣੀ ਹੋਈ",
        time,
      );
    case 139:
      return show(
        "Interest divided by the starting sum is the same both times|दोनों बार ब्याज और मूलधन का अनुपात बराबर है|ਦੋਵੇਂ ਵਾਰ ਵਿਆਜ ਤੇ ਮੂਲ ਰਕਮ ਦਾ ਅਨੁਪਾਤ ਬਰਾਬਰ ਹੈ",
        "Multiply both sides by X and Y|दोनों तरफ X और Y से गुणा करें|ਦੋਵੇਂ ਪਾਸੇ X ਅਤੇ Y ਨਾਲ ਗੁਣਾ ਕਰੋ",
      );
    case 140:
      return [
        why,
        line(earned, `${r}% × ${y} = ${r * y}%`),
        line(first, steps[0]!),
        line(second, steps[1]!),
      ];
    case 141:
      return show(
        "Count the extra parts needed beyond the starting sum|मूलधन के अलावा कितने और हिस्से चाहिए|ਮੁੱਢਲੀ ਰਕਮ ਤੋਂ ਇਲਾਵਾ ਕਿੰਨੇ ਹੋਰ ਹਿੱਸੇ ਚਾਹੀਦੇ ਹਨ",
        time,
      );
    case 142:
      return [
        why,
        f(`${p} × x × x ÷ 100 = ${(p * r * r) / 100}`),
        steps[0]!,
        line(
          "Take the positive square root|धनात्मक वर्गमूल लें|ਧਨਾਤਮਕ ਵਰਗਮੂਲ ਲਓ",
          steps[1]!,
        ),
      ];
    case 143:
      return show(
        "Value of three ₹100 payments on the due date|देय तारीख पर ₹100 की तीन किस्तों का मूल्य|ਦੇਣ ਦੀ ਤਾਰੀਖ ਉੱਤੇ ₹100 ਦੀਆਂ ਤਿੰਨ ਕਿਸ਼ਤਾਂ ਦਾ ਮੁੱਲ",
        "Scale each payment to match the actual debt|वास्तविक ऋण के अनुपात में हर किस्त निकालें|ਅਸਲ ਕਰਜ਼ੇ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਰ ਕਿਸ਼ਤ ਕੱਢੋ",
      );
    case 144:
      return [
        t(
          "Tara has 20 − 14 = 6 years to invest. Aman has 20 − 13 = 7 years.|तारा के पास 20 − 14 = 6 साल हैं और अमन के पास 20 − 13 = 7 साल।|ਤਾਰਾ ਕੋਲ 20 − 14 = 6 ਸਾਲ ਹਨ ਤੇ ਅਮਨ ਕੋਲ 20 − 13 = 7 ਸਾਲ।",
        ),
        why,
        line("Total parts|कुल हिस्से|ਕੁੱਲ ਹਿੱਸੇ", steps[0]!),
        line("Tara’s share|तारा का हिस्सा|ਤਾਰਾ ਦਾ ਹਿੱਸਾ", steps[1]!),
      ];
    case 146:
      return [
        why,
        t(
          "Cancel the common 10, then multiply each reciprocal by 11 × 12 × 13.|सभी में से 10 का साझा गुणक हटाएँ। फिर हर भिन्न को 11 × 12 × 13 से गुणा करें।|ਸਾਰਿਆਂ ਵਿੱਚੋਂ 10 ਦਾ ਸਾਂਝਾ ਗੁਣਕ ਹਟਾਓ। ਫਿਰ ਹਰ ਭਿੰਨ ਨੂੰ 11 × 12 × 13 ਨਾਲ ਗੁਣਾ ਕਰੋ।",
        ),
        steps[0]!,
        line("Total parts|कुल हिस्से|ਕੁੱਲ ਹਿੱਸੇ", "156 + 143 + 132 = 431"),
        line("First share|पहला हिस्सा|ਪਹਿਲਾ ਹਿੱਸਾ", steps[1]!),
      ];
    default:
      throw Error("Unmapped Interest lesson " + id);
  }
}
