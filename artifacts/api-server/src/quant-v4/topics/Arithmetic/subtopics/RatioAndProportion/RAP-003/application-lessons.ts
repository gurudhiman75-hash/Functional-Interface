import type { Rap003Parameters } from "./types";

export function applicationLesson(p: Rap003Parameters) {
  const v = p.variables,
    id = Number(p.questionLanguageId.slice(7));
  const t = (a: string, h: string, j: string) =>
    p.language === "en" ? a : p.language === "hi" ? h : j;
  if ([958, 959, 967, 968].includes(id)) {
    const spend = id === 958 || id === 967,
      both = id === 958 || id === 959;
    const a = Number(v.incomeRatioA ?? v.expenditureRatioA),
      b = Number(v.incomeRatioB ?? v.expenditureRatioB),
      unit = Number(v.incomeUnit ?? v.expenditureUnit);
    const c = Number(v.savingsRatioA),
      d = Number(v.savingsRatioB),
      u = Number(v.savingsUnit);
    const base = Number(v.incomeValue ?? v.expenseValue);
    const main = spend
      ? t(
          `A and B spend money in the ratio ${a}:${b}. A spends ₹${a * unit} a month.`,
          `A और B के मासिक खर्च का अनुपात ${a}:${b} है। A का मासिक खर्च ₹${a * unit} है।`,
          `A ਅਤੇ B ਦੇ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ਦਾ ਅਨੁਪਾਤ ${a}:${b} ਹੈ। A ਦਾ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ₹${a * unit} ਹੈ।`,
        )
      : t(
          `A and B earn monthly salaries in the ratio ${a}:${b}. A earns ₹${a * unit} a month.`,
          `A और B के मासिक वेतन का अनुपात ${a}:${b} है। A का वेतन ₹${a * unit} है।`,
          `A ਅਤੇ B ਦੀਆਂ ਮਹੀਨਾਵਾਰ ਤਨਖ਼ਾਹਾਂ ਦਾ ਅਨੁਪਾਤ ${a}:${b} ਹੈ। A ਦੀ ਤਨਖ਼ਾਹ ₹${a * unit} ਹੈ।`,
        );
    const info = both
      ? t(
          `Their savings are in the ratio ${c}:${d}. A saves ₹${c * u} a month.`,
          `उनकी बचत का अनुपात ${c}:${d} है। A की मासिक बचत ₹${c * u} है।`,
          `ਉਨ੍ਹਾਂ ਦੀ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ${c}:${d} ਹੈ। A ਦੀ ਮਹੀਨਾਵਾਰ ਬੱਚਤ ₹${c * u} ਹੈ।`,
        )
      : spend
        ? t(
            `Each earns ₹${base} a month.`,
            `दोनों में से प्रत्येक की मासिक आय ₹${base} है।`,
            `ਦੋਵਾਂ ਵਿੱਚੋਂ ਹਰੇਕ ਦੀ ਮਹੀਨਾਵਾਰ ਆਮਦਨ ₹${base} ਹੈ।`,
          )
        : t(
            `Each spends ₹${base} a month.`,
            `दोनों में से प्रत्येक का मासिक खर्च ₹${base} है।`,
            `ਦੋਵਾਂ ਵਿੱਚੋਂ ਹਰੇਕ ਦਾ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ₹${base} ਹੈ।`,
          );
    const ask =
      id === 958
        ? t(
            "Find the ratio of their incomes.",
            "उनकी आय का अनुपात क्या है?",
            "ਉਨ੍ਹਾਂ ਦੀ ਆਮਦਨ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?",
          )
        : id === 959
          ? t(
              "Find the ratio of their expenses.",
              "उनके खर्च का अनुपात क्या है?",
              "ਉਨ੍ਹਾਂ ਦੇ ਖ਼ਰਚ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?",
            )
          : t(
              "Find the ratio of their savings.",
              "उनकी बचत का अनुपात क्या है?",
              "ਉਨ੍ਹਾਂ ਦੀ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?",
            );
    const lines = [
      t(
        "Use A’s amount to find B’s share in the first ratio.",
        "पहले अनुपात में A की राशि से B की राशि निकालें।",
        "ਪਹਿਲੇ ਅਨੁਪਾਤ ਵਿੱਚ A ਦੀ ਰਕਮ ਤੋਂ B ਦੀ ਰਕਮ ਕੱਢੋ।",
      ) + `\n\n$$${a * unit}\\div ${a}\\times ${b}=${b * unit}$$`,
    ];
    if (both)
      lines.push(
        t(
          "Use the savings ratio separately to find how much B saves.",
          "अब बचत के अनुपात से B की बचत निकालें।",
          "ਹੁਣ ਬੱਚਤ ਦੇ ਅਨੁਪਾਤ ਤੋਂ B ਦੀ ਬੱਚਤ ਕੱਢੋ।",
        ) + `\n\n$$${c * u}\\div ${c}\\times ${d}=${d * u}$$`,
      );
    const op = id === 958 ? "+" : "-";
    const [h, j] = id === 967 ? [base, base] : [a * unit, b * unit];
    const [k, l] = both
      ? [c * u, d * u]
      : id === 967
        ? [a * unit, b * unit]
        : [base, base];
    const x = h + (id === 958 ? k : -k),
      y = j + (id === 958 ? l : -l);
    const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : x);
    const g = gcd(x, y);
    lines.push(
      (id === 958
        ? t(
            "Add spending and savings to find each income.",
            "आय के लिए खर्च और बचत जोड़ें।",
            "ਆਮਦਨ ਲਈ ਖ਼ਰਚ ਅਤੇ ਬੱਚਤ ਜੋੜੋ।",
          )
        : id === 959
          ? t(
              "Subtract savings from income to find expenses.",
              "खर्च के लिए आय से बचत घटाएँ।",
              "ਖ਼ਰਚ ਲਈ ਆਮਦਨ ਵਿੱਚੋਂ ਬੱਚਤ ਘਟਾਓ।",
            )
          : t(
              "Subtract expenses from income to find savings.",
              "बचत के लिए आय से खर्च घटाएँ।",
              "ਬੱਚਤ ਲਈ ਆਮਦਨ ਵਿੱਚੋਂ ਖ਼ਰਚ ਘਟਾਓ।",
            )) + `\n\n$$A=${h}${op}${k}=${x},\\quad B=${j}${op}${l}=${y}$$`,
      `$$${x}:${y}=${x / g}:${y / g}$$`,
    );
    return { stem: [main, info, ask].join(" "), lines };
  }
  if ([960, 961, 970, 971].includes(id)) {
    const a = Number(v.incomeRatioA),
      b = Number(v.incomeRatioB),
      c = Number(v.expenditureRatioA),
      d = Number(v.expenditureRatioB);
    const x = a - c,
      y = b - d;
    const ratio = `${a}:${b}:${c}:${d}`;
    const total = Number(
      v.savingsDifference ?? v.savingsSum ?? v.expenseDifference,
    );
    const parts =
      id === 961 ? x + y : id === 971 ? Math.abs(c - d) : Math.abs(x - y);
    const unit = total / parts;
    const name = id === 961 || id === 970 ? "B" : "A";
    const goal = id === 961 ? d : id === 971 ? x : id === 970 ? b : a;
    const what =
      id === 961
        ? t("expenses", "खर्च", "ਖ਼ਰਚ")
        : id === 971
          ? t("savings", "बचत", "ਬੱਚਤ")
          : t("income", "आय", "ਆਮਦਨ");
    const given =
      id === 961
        ? t(
            `Together they save ₹${total}.`,
            `दोनों की कुल बचत ₹${total} है।`,
            `ਦੋਵਾਂ ਦੀ ਕੁੱਲ ਬੱਚਤ ₹${total} ਹੈ।`,
          )
        : id === 971
          ? t(
              `Their expenses differ by ₹${total}.`,
              `दोनों के खर्च में ₹${total} का अंतर है।`,
              `ਦੋਵਾਂ ਦੇ ਖ਼ਰਚ ਵਿੱਚ ₹${total} ਦਾ ਫ਼ਰਕ ਹੈ।`,
            )
          : t(
              `Their savings differ by ₹${total}.`,
              `दोनों की बचत में ₹${total} का अंतर है।`,
              `ਦੋਵਾਂ ਦੀ ਬੱਚਤ ਵਿੱਚ ₹${total} ਦਾ ਫ਼ਰਕ ਹੈ।`,
            );
    const stem = t(
      `The monthly incomes of A and B followed by their respective monthly expenses are in the ratio ${ratio}. ${given} Find ${name}'s monthly ${what}.`,
      `A की आय, B की आय, A का खर्च और B का खर्च इसी क्रम में ${ratio} के अनुपात में हैं। ${given} ${name} ${id === 961 ? "का" : "की"} मासिक ${what} ज्ञात कीजिए।`,
      `A ਦੀ ਆਮਦਨ, B ਦੀ ਆਮਦਨ, A ਦਾ ਖ਼ਰਚ ਅਤੇ B ਦਾ ਖ਼ਰਚ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ${ratio} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। ${given} ${name} ${id === 961 ? "ਦਾ" : "ਦੀ"} ਮਹੀਨਾਵਾਰ ${what} ਪਤਾ ਕਰੋ।`,
    );
    const calc =
      id === 961
        ? `${x} + ${y}`
        : id === 971
          ? `${Math.max(c, d)} − ${Math.min(c, d)}`
          : `${Math.max(x, y)} − ${Math.min(x, y)}`;
    return {
      stem,
      lines: [
        t(
          `Subtract expenses from income. A saves ${a} − ${c} = ${x} parts and B saves ${b} − ${d} = ${y} parts.`,
          `आय में से खर्च घटाएँ। A की बचत ${a} − ${c} = ${x} भाग और B की बचत ${b} − ${d} = ${y} भाग है।`,
          `ਆਮਦਨ ਵਿੱਚੋਂ ਖ਼ਰਚ ਘਟਾਓ। A ਦੀ ਬੱਚਤ ${a} − ${c} = ${x} ਹਿੱਸੇ ਅਤੇ B ਦੀ ਬੱਚਤ ${b} − ${d} = ${y} ਹਿੱਸੇ ਹੈ।`,
        ),
        t(
          `So ₹${total} represents ${calc} = ${parts} ${parts === 1 ? "part" : "parts"}.`,
          `इसलिए ₹${total} के बराबर ${calc} = ${parts} भाग हैं।`,
          `ਇਸ ਲਈ ₹${total} ਦੇ ਬਰਾਬਰ ${calc} = ${parts} ਹਿੱਸੇ ਹਨ।`,
        ),
        t(
          `One part is ₹${total} ÷ ${parts} = ₹${unit}.`,
          `एक भाग = ₹${total} ÷ ${parts} = ₹${unit}।`,
          `ਇੱਕ ਹਿੱਸਾ = ₹${total} ÷ ${parts} = ₹${unit}।`,
        ),
        t(
          `${name}'s ${what} = $$${goal} \\times \\text{₹}${unit} = \\text{₹}${goal * unit}$$.`,
          `${name} ${id === 961 ? "का" : "की"} ${what} = $$${goal} \\times \\text{₹}${unit} = \\text{₹}${goal * unit}$$।`,
          `${name} ${id === 961 ? "ਦਾ" : "ਦੀ"} ${what} = $$${goal} \\times \\text{₹}${unit} = \\text{₹}${goal * unit}$$।`,
        ),
      ],
    };
  }
  if ([965, 969, 972, 973].includes(id)) {
    const a = Number(v.incomeRatioA),
      b = Number(v.incomeRatioB),
      c = Number(v.expenditureRatioA),
      d = Number(v.expenditureRatioB);
    const i = Number(v.incomeUnit ?? Number(v.totalIncome) / (a + b)),
      j = Number(
        v.expenditureUnit ??
          (id === 965 ? i : Number(v.totalExpense) / (c + d)),
      );
    const x = a * i - c * j,
      y = b * i - d * j;
    const ratio = `${a}:${b}`;
    const incomes = t(
      `A and B earn monthly salaries in the ratio ${ratio}.`,
      `A और B के मासिक वेतन का अनुपात ${ratio} है।`,
      `A ਅਤੇ B ਦੀਆਂ ਮਹੀਨਾਵਾਰ ਤਨਖ਼ਾਹਾਂ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ।`,
    );
    const part = t(
      `A's ${a} parts are worth ₹${a * i}, so one part is $$\\text{₹}${a * i} \\div ${a} = \\text{₹}${i}$$.`,
      `A के ${a} भाग ₹${a * i} के हैं। एक भाग = $$\\text{₹}${a * i} \\div ${a} = \\text{₹}${i}$$।`,
      `A ਦੇ ${a} ਹਿੱਸੇ ₹${a * i} ਦੇ ਹਨ। ਇੱਕ ਹਿੱਸਾ = $$\\text{₹}${a * i} \\div ${a} = \\text{₹}${i}$$।`,
    );
    if (id === 973)
      return {
        stem:
          incomes +
          " " +
          t(
            `A spends ₹${c * j} and saves ₹${x} each month. What is their combined monthly salary?`,
            `A हर महीने ₹${c * j} खर्च करता है और ₹${x} बचाता है। दोनों का कुल मासिक वेतन कितना है?`,
            `A ਹਰ ਮਹੀਨੇ ₹${c * j} ਖ਼ਰਚਦਾ ਹੈ ਅਤੇ ₹${x} ਬਚਾਉਂਦਾ ਹੈ। ਦੋਵਾਂ ਦੀ ਕੁੱਲ ਮਹੀਨਾਵਾਰ ਤਨਖ਼ਾਹ ਕਿੰਨੀ ਹੈ?`,
          ),
        lines: [
          t(
            `Add A's expenses and savings to get A's salary.`,
            "A का वेतन निकालने के लिए खर्च और बचत जोड़ें।",
            "A ਦੀ ਤਨਖ਼ਾਹ ਪਤਾ ਕਰਨ ਲਈ ਖ਼ਰਚ ਅਤੇ ਬੱਚਤ ਜੋੜੋ।",
          ),
          `₹${c * j} + ₹${x} = ₹${a * i}`,
          part,
          t(
            "Their combined salary covers both shares.",
            "कुल वेतन के लिए दोनों के भाग जोड़ें।",
            "ਕੁੱਲ ਤਨਖ਼ਾਹ ਲਈ ਦੋਵਾਂ ਦੇ ਹਿੱਸੇ ਜੋੜੋ।",
          ),
          `$$(${a} + ${b}) \\times \\text{₹}${i} = \\text{₹}${(a + b) * i}$$`,
        ],
      };
    if (id === 972)
      return {
        stem: t(
          `A and B earn ₹${(a + b) * i} a month together. Their monthly expenses are in the ratio ${c}:${d}. If A spends ₹${c * j}, how much do they save together each month?`,
          `A और B की कुल मासिक आय ₹${(a + b) * i} है। उनके मासिक खर्च का अनुपात ${c}:${d} है। यदि A का खर्च ₹${c * j} है, तो दोनों की कुल मासिक बचत कितनी है?`,
          `A ਅਤੇ B ਦੀ ਕੁੱਲ ਮਹੀਨਾਵਾਰ ਆਮਦਨ ₹${(a + b) * i} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ਦਾ ਅਨੁਪਾਤ ${c}:${d} ਹੈ। ਜੇ A ਦਾ ਖ਼ਰਚ ₹${c * j} ਹੈ, ਤਾਂ ਦੋਵਾਂ ਦੀ ਕੁੱਲ ਮਹੀਨਾਵਾਰ ਬੱਚਤ ਕਿੰਨੀ ਹੈ?`,
        ),
        lines: [
          t(
            `A's expenses account for ${c} parts.`,
            `A का खर्च ${c} भाग के बराबर है।`,
            `A ਦਾ ਖ਼ਰਚ ${c} ਹਿੱਸਿਆਂ ਦੇ ਬਰਾਬਰ ਹੈ।`,
          ),
          `₹${c * j} ÷ ${c} = ₹${j}`,
          t("Add the expense shares.", "कुल खर्च निकालें।", "ਕੁੱਲ ਖ਼ਰਚ ਕੱਢੋ।"),
          `(${c} + ${d}) × ₹${j} = ₹${(c + d) * j}`,
          t(
            "Subtract total expenses from total income.",
            "कुल आय में से कुल खर्च घटाएँ।",
            "ਕੁੱਲ ਆਮਦਨ ਵਿੱਚੋਂ ਕੁੱਲ ਖ਼ਰਚ ਘਟਾਓ।",
          ),
          `$$\\text{₹}${(a + b) * i} - \\text{₹}${(c + d) * j} = \\text{₹}${x + y}$$`,
        ],
      };
    const stem =
      id === 965
        ? incomes +
          " " +
          t(
            `A earns ₹${a * i}. A spends ₹${c * j} and B spends ₹${d * j} each month. By how much do their monthly savings differ?`,
            `A का वेतन ₹${a * i} है। A का मासिक खर्च ₹${c * j} और B का ₹${d * j} है। उनकी मासिक बचत में कितना अंतर है?`,
            `A ਦੀ ਤਨਖ਼ਾਹ ₹${a * i} ਹੈ। A ਦਾ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ₹${c * j} ਅਤੇ B ਦਾ ₹${d * j} ਹੈ। ਉਨ੍ਹਾਂ ਦੀ ਮਹੀਨਾਵਾਰ ਬੱਚਤ ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?`,
          )
        : t(
            `A and B receive pocket money in the ratio ${ratio}. A receives ₹${a * i}. If A spends ₹${c * j} and B spends ₹${d * j}, find the ratio of A's savings to B's savings.`,
            `A और B की जेबखर्च की राशियों का अनुपात ${ratio} है। A को ₹${a * i} मिलते हैं। A ने ₹${c * j} और B ने ₹${d * j} खर्च किए। A और B की बचत का अनुपात क्या है?`,
            `A ਅਤੇ B ਨੂੰ ${ratio} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਜੇਬ ਖ਼ਰਚ ਮਿਲਦਾ ਹੈ। A ਨੂੰ ₹${a * i} ਮਿਲਦੇ ਹਨ। A ਨੇ ₹${c * j} ਅਤੇ B ਨੇ ₹${d * j} ਖ਼ਰਚ ਕੀਤੇ। A ਅਤੇ B ਦੀ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
          );
    const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : x);
    return {
      stem,
      lines: [
        part,
        `B = ${b} × ₹${i} = ₹${b * i}`,
        t(
          "Subtract each person's expenses to find their savings.",
          "दोनों की बचत के लिए उनकी अपनी आय से उनका खर्च घटाएँ।",
          "ਦੋਵਾਂ ਦੀ ਬੱਚਤ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਆਪਣੀ ਆਮਦਨ ਵਿੱਚੋਂ ਖ਼ਰਚ ਘਟਾਓ।",
        ),
        `A: ₹${a * i} − ₹${c * j} = ₹${x}`,
        `B: ₹${b * i} − ₹${d * j} = ₹${y}`,
        id === 965
          ? `$$\\text{₹}${Math.max(x, y)} - \\text{₹}${Math.min(x, y)} = \\text{₹}${Math.abs(x - y)}$$`
          : `$$${x}:${y} = ${x / gcd(x, y)}:${y / gcd(x, y)}$$`,
      ],
    };
  }
}
