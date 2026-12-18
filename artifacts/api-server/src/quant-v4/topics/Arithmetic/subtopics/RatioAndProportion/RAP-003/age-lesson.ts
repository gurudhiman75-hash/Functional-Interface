import type { Rap003Parameters, Rap003SolverResult } from "./types";

// The difference in years is constant. For a sum, both people age by the shift.
export function ageLesson(p: Rap003Parameters, solver: Rap003SolverResult) {
  if (p.canonicalProblemId !== "RAP-CP-014") return;
  const v = p.variables,
    id = Number(p.questionLanguageId.slice(7)),
    en = p.language === "en";
  const t = (a: string, h: string, j: string) =>
    en ? a : p.language === "hi" ? h : j;
  const a = Number(v.ratioA),
    b = Number(v.ratioB),
    years = Number(v.shiftYears);
  const A = Number(v.presentAgeA),
    B = Number(v.presentAgeB);
  const target =
    v.targetPerson === v.personA ? 0 : v.targetPerson === v.personB ? 1 : 2;
  const name = en ? String(v.targetPerson) : ["A", "B", "C"][target]!;
  const terms = v.ratioC ? [a, b, Number(v.ratioC)] : [a, b];
  const part = terms[target]!;
  const lines: string[] = [];
  const step = (text: string, expr: string) =>
    lines.push(text + "\n\n$$" + expr + "$$");
  const answer = String(solver.answerValue).replace(/\s/g, "");
  const age = (x: number) => {
    if (!Number.isInteger(x) || String(part * x) !== answer) return;
    step(
      t(
        `${name} has ${part} ${part === 1 ? "part" : "parts"}. Multiply by the years in one part.`,
        `${name} की आयु के लिए एक हिस्से के वर्षों को ${part} से गुणा करें।`,
        `${name} ਦੀ ਉਮਰ ਲਈ ਇੱਕ ਹਿੱਸੇ ਦੇ ਸਾਲਾਂ ਨੂੰ ${part} ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
      ),
      `${part}\\times ${x}=${answer}`,
    );
    lines.push(
      t(
        `${name} is ${answer} years old.`,
        `${name} की आयु ${answer} वर्ष है।`,
        `${name} ਦੀ ਉਮਰ ${answer} ਸਾਲ ਹੈ।`,
      ),
    );
    return lines;
  };
  const past = !!v.pastRatioA || [909, 926].includes(id);
  const c = Number(v.pastRatioA ?? v.futureRatioA ?? v.relationFactor);
  const d = Number(v.pastRatioB ?? v.futureRatioB ?? 1);
  if (Number.isFinite(A)) {
    if (Number.isFinite(years)) {
      const sign = past ? "-" : "+",
        da = past ? -years : years;
      step(
        past
          ? t(
              "Subtract the same number of years from both ages.",
              "दोनों की उम्र से बराबर वर्ष घटाएँ।",
              "ਦੋਵਾਂ ਦੀ ਉਮਰ ਵਿੱਚੋਂ ਬਰਾਬਰ ਸਾਲ ਘਟਾਓ।",
            )
          : t(
              "Both people age by the same number of years.",
              "दोनों की उम्र में बराबर वर्ष जोड़ें।",
              "ਦੋਵਾਂ ਦੀ ਉਮਰ ਵਿੱਚ ਬਰਾਬਰ ਸਾਲ ਜੋੜੋ।",
            ),
        `(${A}${sign}${years}):(${B}${sign}${years})=${A + da}:${B + da}`,
      );
      if (answer !== `${A + da}:${B + da}`)
        step(
          t(
            "Divide both terms by their common factor.",
            "दोनों पदों को उनके महत्तम समापवर्तक से भाग दें।",
            "ਦੋਵਾਂ ਅੰਕਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਸਭ ਤੋਂ ਵੱਡੇ ਸਾਂਝੇ ਭਾਜਕ ਨਾਲ ਵੰਡੋ।",
          ),
          `${A + da}:${B + da}=${answer}`,
        );
      lines.push(
        t(
          `The required ratio is ${answer}.`,
          `आयु का अनुपात ${answer} है।`,
          `ਉਮਰਾਂ ਦਾ ਅਨੁਪਾਤ ${answer} ਹੈ।`,
        ),
      );
      return lines;
    }
    const unit = (A - B) / (c - d),
      then = unit * d;
    if (!Number.isInteger(unit) || Math.abs(then - B) !== Number(answer))
      return;
    step(
      t(
        "The age gap stays the same as both people grow older.",
        "दोनों की उम्र का अंतर हमेशा बराबर रहता है।",
        "ਦੋਵਾਂ ਦੀ ਉਮਰ ਦਾ ਫ਼ਰਕ ਹਮੇਸ਼ਾ ਇੱਕੋ ਰਹਿੰਦਾ ਹੈ।",
      ),
      `${A}-${B}=${A - B}`,
    );
    step(
      t(
        `In the ratio ${c}:${d}, this difference covers ${c - d} ${c - d === 1 ? "part" : "parts"}. Find one part.`,
        `${c}:${d} में यह अंतर ${c - d} हिस्सों के बराबर है। एक हिस्से का मान निकालें।`,
        `${c}:${d} ਵਿੱਚ ਇਹ ਫ਼ਰਕ ${c - d} ਹਿੱਸਿਆਂ ਦੇ ਬਰਾਬਰ ਹੈ। ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢੋ।`,
      ),
      `${A - B}\\div(${c}-${d})=${unit}`,
    );
    step(
      t(
        "Compare the younger person’s age at that time with their age today.",
        "छोटे की उस समय की उम्र और आज की उम्र का अंतर निकालें।",
        "ਛੋਟੇ ਦੀ ਉਸ ਵੇਲੇ ਦੀ ਉਮਰ ਅਤੇ ਅੱਜ ਦੀ ਉਮਰ ਦਾ ਫ਼ਰਕ ਕੱਢੋ।",
      ),
      `${d}\\times ${unit}=${then},\\quad ${Math.max(then, B)}-${Math.min(then, B)}=${answer}`,
    );
    return lines;
  }
  if (Number.isFinite(c)) {
    const sign = past ? "-" : "+",
      factor = Math.abs(a * d - b * c),
      value = Math.abs(c - d) * years;
    const ax = (m: number) => (m === 1 ? "x" : m + "x");
    if (!factor) return;
    step(
      t(
        "Let x be the number of years in one part of the present ratio.",
        "आज की आयु के अनुपात में एक हिस्सा x वर्ष मानें।",
        "ਅੱਜ ਦੀਆਂ ਉਮਰਾਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਇੱਕ ਹਿੱਸਾ x ਸਾਲ ਮੰਨੋ।",
      ),
      `${ax(a)}:${ax(b)}`,
    );
    step(
      past
        ? t(
            "Subtract the same number of years from each age to get the earlier ratio.",
            "पहले की उम्र के लिए दोनों से बराबर वर्ष घटाएँ।",
            "ਪਹਿਲਾਂ ਦੀ ਉਮਰ ਲਈ ਦੋਵਾਂ ਵਿੱਚੋਂ ਬਰਾਬਰ ਸਾਲ ਘਟਾਓ।",
          )
        : t(
            "Add the same number of years to both ages to get the future ratio.",
            "बाद की उम्र के लिए दोनों में बराबर वर्ष जोड़ें।",
            "ਬਾਅਦ ਦੀ ਉਮਰ ਲਈ ਦੋਵਾਂ ਵਿੱਚ ਬਰਾਬਰ ਸਾਲ ਜੋੜੋ।",
          ),
      `\\frac{${ax(a)}${sign}${years}}{${ax(b)}${sign}${years}}=\\frac{${c}}{${d}}`,
    );
    step(
      t(
        "Cross-multiply and collect the terms containing x.",
        "तिरछा गुणा करके x वाले पद एक तरफ लाएँ।",
        "ਤਿਰਛਾ ਗੁਣਾ ਕਰਕੇ x ਵਾਲੇ ਪਦ ਇੱਕ ਪਾਸੇ ਲਿਆਓ।",
      ),
      `\\begin{aligned}${d === 1 ? "" : d}(${ax(a)}${sign}${years})&=${c}(${ax(b)}${sign}${years})\\\\${ax(d*a)}${sign}${d*years}&=${ax(c*b)}${sign}${c*years}\\\\${ax(factor)}&=${value}\\end{aligned}`,
    );
    if (factor !== 1)
      step(
        t(
          "Find the years in one part.",
          "एक हिस्से के वर्ष निकालें।",
          "ਇੱਕ ਹਿੱਸੇ ਦੇ ਸਾਲ ਕੱਢੋ।",
        ),
        `x=${value}\\div ${factor}=${value / factor}`,
      );
    return age(value / factor);
  }
  if (v.knownAge) {
    const k =
      terms[
        v.knownPerson === v.personA ? 0 : v.knownPerson === v.personB ? 1 : 2
      ]!;
    step(
      t(
        "Divide the known age by its share of the ratio to find one part.",
        "दी गई उम्र को उसके हिस्सों की संख्या से भाग दें।",
        "ਦਿੱਤੀ ਉਮਰ ਨੂੰ ਉਸ ਦੇ ਹਿੱਸਿਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਵੰਡੋ।",
      ),
      `${v.knownAge}\\div ${k}=${Number(v.knownAge) / k}`,
    );
    return age(Number(v.knownAge) / k);
  }
  if (v.ageDifference) {
    const diff = Math.abs(a - b),
      gap = Number(v.ageDifference);
    step(
      t(
        "The difference in ages corresponds to the difference in parts.",
        "उम्र का अंतर दोनों के हिस्सों के अंतर के बराबर है।",
        "ਉਮਰ ਦਾ ਫ਼ਰਕ ਦੋਵਾਂ ਦੇ ਹਿੱਸਿਆਂ ਦੇ ਫ਼ਰਕ ਦੇ ਬਰਾਬਰ ਹੈ।",
      ),
      `${Math.max(a, b)}-${Math.min(a, b)}=${diff}`,
    );
    step(
      t(
        "Divide the gap in years by this number to find one part.",
        "एक हिस्से के लिए उम्र के अंतर को इस संख्या से भाग दें।",
        "ਇੱਕ ਹਿੱਸੇ ਲਈ ਉਮਰ ਦੇ ਫ਼ਰਕ ਨੂੰ ਇਸ ਗਿਣਤੀ ਨਾਲ ਵੰਡੋ।",
      ),
      `${gap}\\div ${diff}=${gap / diff}`,
    );
    return age(gap / diff);
  }
  let total = Number(v.ageSum);
  if (v.averageAge) {
    total = terms.length * Number(v.averageAge);
    step(
      t(
        "Multiply the average age by the number of people to find their total age.",
        "कुल आयु के लिए औसत आयु को लोगों की संख्या से गुणा करें।",
        "ਕੁੱਲ ਉਮਰ ਲਈ ਔਸਤ ਉਮਰ ਨੂੰ ਵਿਅਕਤੀਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      ),
      `${v.averageAge}\\times ${terms.length}=${total}`,
    );
  } else if (v.pastSum || v.futureSum) {
    const sum = Number(v.pastSum ?? v.futureSum);
    total = sum + (v.pastSum ? 2 : -2) * years;
    step(
      t(
        "Each year the two ages together increase by 2. Work back to today's total.",
        "हर साल दोनों की कुल उम्र 2 वर्ष बढ़ती है। इससे आज की कुल उम्र निकालें।",
        "ਹਰ ਸਾਲ ਦੋਵਾਂ ਦੀ ਕੁੱਲ ਉਮਰ 2 ਸਾਲ ਵਧਦੀ ਹੈ। ਇਸ ਤੋਂ ਅੱਜ ਦੀ ਕੁੱਲ ਉਮਰ ਕੱਢੋ।",
      ),
      `${sum}${v.pastSum ? "+" : "-"}2\\times ${years}=${total}`,
    );
  }
  const n = terms.reduce((s, x) => s + x, 0);
  step(
    t(
      "Divide the total age by the sum of the ratio terms to find one part.",
      "एक हिस्सा निकालने के लिए कुल आयु को अनुपात के पदों के जोड़ से भाग दें।",
      "ਇੱਕ ਹਿੱਸਾ ਕੱਢਣ ਲਈ ਕੁੱਲ ਉਮਰ ਨੂੰ ਅਨੁਪਾਤ ਦੇ ਅੰਕਾਂ ਦੇ ਜੋੜ ਨਾਲ ਵੰਡੋ।",
    ),
    `${total}\\div(${terms.join("+")})=${total / n}`,
  );
  return age(total / n);
}
