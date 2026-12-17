import type { Rap003Parameters, Rap003SolverResult } from "./types";

export function literacyLesson(
  p: Rap003Parameters,
  solver: Rap003SolverResult,
) {
  const id = Number(p.questionLanguageId.slice(7));
  if (id < 1401 || id > 1418 || id === 1412 || id === 1416) return;
  const v = p.variables,
    t = (en: string, hi: string, pa: string) =>
      p.language === "en" ? en : p.language === "hi" ? hi : pa;
  const n = Number(v.totalPopulation),
    m = Number(v.maleRatio),
    f = Number(v.femaleRatio);
  const male = (n * m) / (m + f),
    female = n - male;
  const a = Number(v.maleLiterateRatio),
    b = Number(v.maleIlliterateRatio),
    c = Number(v.femaleLiterateRatio),
    d = Number(v.femaleIlliterateRatio);
  const men = `${a}:${b}`,
    women = `${c}:${d}`;
  const cells: Record<string, [string, number, number, number]> = {
    "literate males": [
      t("literate men", "साक्षर पुरुष", "ਪੜ੍ਹੇ-ਲਿਖੇ ਮਰਦ"),
      male,
      a,
      a + b,
    ],
    "illiterate males": [
      t("illiterate men", "निरक्षर पुरुष", "ਅਨਪੜ੍ਹ ਮਰਦ"),
      male,
      b,
      a + b,
    ],
    "literate females": [
      t("literate women", "साक्षर महिलाएँ", "ਪੜ੍ਹੀਆਂ-ਲਿਖੀਆਂ ਔਰਤਾਂ"),
      female,
      c,
      c + d,
    ],
    "illiterate females": [
      t("illiterate women", "निरक्षर महिलाएँ", "ਅਨਪੜ੍ਹ ਔਰਤਾਂ"),
      female,
      d,
      c + d,
    ],
  };
  const single = [1401, 1407, 1411, 1413].includes(id);
  const literate = ![1405, 1409].includes(id);
  const first = String(
    v.targetCellLabel ??
      v.ratioCellA ??
      (literate ? "literate males" : "illiterate males"),
  );
  const second = String(
    v.ratioCellB ?? (literate ? "literate females" : "illiterate females"),
  );
  const [left, g, u, z] = cells[first]!,
    [right, h, w, y] = cells[second]!;
  const usesMen =
    first.endsWith(" males") || (!single && second.endsWith(" males"));
  const usesWomen =
    first.endsWith(" females") || (!single && second.endsWith(" females"));
  const loc: Record<number, [string, string, string]> = {
    1401: ["a town", "एक नगर", "ਇੱਕ ਕਸਬੇ"],
    1402: ["a district", "एक ज़िले", "ਇੱਕ ਜ਼ਿਲ੍ਹੇ"],
    1403: ["a block", "एक ब्लॉक", "ਇੱਕ ਬਲਾਕ"],
    1404: ["a village", "एक गाँव", "ਇੱਕ ਪਿੰਡ"],
    1405: ["a municipality", "एक नगरपालिका क्षेत्र", "ਇੱਕ ਨਗਰ ਪਾਲਿਕਾ ਖੇਤਰ"],
    1406: ["a neighbourhood", "एक मोहल्ले", "ਇੱਕ ਮੁਹੱਲੇ"],
    1408: ["a ward", "एक वार्ड", "ਇੱਕ ਵਾਰਡ"],
    1409: ["a housing colony", "एक कॉलोनी", "ਇੱਕ ਕਾਲੋਨੀ"],
    1417: ["a city", "एक शहर", "ਇੱਕ ਸ਼ਹਿਰ"],
    1418: ["a rural district", "एक ग्रामीण ज़िले", "ਇੱਕ ਪੇਂਡੂ ਜ਼ਿਲ੍ਹੇ"],
  };
  const place = t(...(loc[id] ?? ["a neighbourhood", "एक मोहल्ले", "ਇੱਕ ਮੁਹੱਲੇ"]));
  const parts = [
    t(
      `There are ${n} people in ${place}. The ratio of men to women is ${m}:${f}.`,
      `${place} में कुल ${n} लोग हैं। पुरुषों और महिलाओं का अनुपात ${m}:${f} है।`,
      `${place} ਵਿੱਚ ਕੁੱਲ ${n} ਲੋਕ ਹਨ। ਮਰਦਾਂ ਅਤੇ ਔਰਤਾਂ ਦਾ ਅਨੁਪਾਤ ${m}:${f} ਹੈ।`,
    ),
  ];
  if (usesWomen && usesMen)
    parts.push(
      t(
        `The ratio of literate to illiterate people is ${men} among men and ${women} among women.`,
        `साक्षर और निरक्षर लोगों का अनुपात पुरुषों में ${men} और महिलाओं में ${women} है।`,
        `ਪੜ੍ਹੇ-ਲਿਖੇ ਅਤੇ ਅਨਪੜ੍ਹ ਲੋਕਾਂ ਦਾ ਅਨੁਪਾਤ ਮਰਦਾਂ ਵਿੱਚ ${men} ਅਤੇ ਔਰਤਾਂ ਵਿੱਚ ${women} ਹੈ।`,
      ),
    );
  else
    parts.push(
      usesMen
        ? t(
            `The ratio of literate men to illiterate men is ${men}.`,
            `साक्षर और निरक्षर पुरुषों का अनुपात ${men} है।`,
            `ਪੜ੍ਹੇ-ਲਿਖੇ ਅਤੇ ਅਨਪੜ੍ਹ ਮਰਦਾਂ ਦਾ ਅਨੁਪਾਤ ${men} ਹੈ।`,
          )
        : t(
            `The ratio of literate women to illiterate women is ${women}.`,
            `साक्षर और निरक्षर महिलाओं का अनुपात ${women} है।`,
            `ਪੜ੍ਹੀਆਂ-ਲਿਖੀਆਂ ਅਤੇ ਅਨਪੜ੍ਹ ਔਰਤਾਂ ਦਾ ਅਨੁਪਾਤ ${women} ਹੈ।`,
          ),
    );
  const ratio = [1404, 1410, 1418].includes(id),
    diff = id === 1414 || id === 1417,
    percent = [1403, 1406, 1411].includes(id);
  const difference = t(
    "What is the difference between the two counts",
    "इन दोनों की संख्या का अंतर कितना है",
    "ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਫ਼ਰਕ ਕਿੰਨਾ ਹੈ",
  );
  const l = left.replace("महिलाएँ", "महिलाओं").replace("पुरुष", "पुरुषों"),
    r = right.replace("महिलाएँ", "महिलाओं").replace("पुरुष", "पुरुषों");
  const ask = ratio
    ? t(
        `What is the ratio of ${left} to ${right}?`,
        `${l} और ${r} का अनुपात क्या है?`,
        `${left} ਅਤੇ ${right} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      )
    : diff
      ? t(
          `${difference} of ${left} and ${right}?`,
          `${l} और ${r} की संख्या में कितना अंतर है?`,
          `${left} ਅਤੇ ${right} ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?`,
        )
      : id === 1411
        ? t(
            "What percentage of all the people surveyed are illiterate men?",
            "कुल लोगों में निरक्षर पुरुषों का प्रतिशत कितना है?",
            "ਕੁੱਲ ਲੋਕਾਂ ਵਿੱਚ ਅਨਪੜ੍ਹ ਮਰਦਾਂ ਦੀ ਫ਼ੀਸਦੀ ਕਿੰਨੀ ਹੈ?",
          )
        : single
          ? t(
              `How many ${left} are there?`,
              `कितने ${left} हैं?`
                .replace("कितने साक्षर महिलाएँ", "कितनी साक्षर महिलाएँ")
                .replace("कितने निरक्षर महिलाएँ", "कितनी निरक्षर महिलाएँ"),
              `${left} ਕਿੰਨੇ ਹਨ?`.replace("ਔਰਤਾਂ ਕਿੰਨੇ", "ਔਰਤਾਂ ਕਿੰਨੀਆਂ"),
            )
          : percent
            ? t(
                "What percentage of the entire population is literate?",
                "कुल जनसंख्या का कितना प्रतिशत साक्षर है?",
                "ਕੁੱਲ ਆਬਾਦੀ ਵਿੱਚੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਲੋਕ ਪੜ੍ਹੇ-ਲਿਖੇ ਹਨ?",
              )
            : literate
              ? t(
                  "How many people are literate in all?",
                  "कुल कितने लोग साक्षर हैं?",
                  "ਕੁੱਲ ਕਿੰਨੇ ਲੋਕ ਪੜ੍ਹੇ-ਲਿਖੇ ਹਨ?",
                )
              : t(
                  "How many people are illiterate in all?",
                  "कुल कितने लोग निरक्षर हैं?",
                  "ਕੁੱਲ ਕਿੰਨੇ ਲੋਕ ਅਨਪੜ੍ਹ ਹਨ?",
                );
  const lines: string[] = [];
  const step = (s: string, expr: string) =>
    lines.push(s + "\n\n$$" + expr + "$$");
  if (usesMen)
    step(
      t(
        `Men account for ${m} of every ${m + f} people.`,
        `हर ${m + f} लोगों में ${m} पुरुष हैं।`,
        `ਹਰ ${m + f} ਲੋਕਾਂ ਵਿੱਚੋਂ ${m} ਮਰਦ ਹਨ।`,
      ),
      `${n}\\times\\frac{${m}}{${m + f}}=${male}`,
    );
  if (usesWomen)
    step(
      t(
        "Find the number of women.",
        "महिलाओं की संख्या निकालें।",
        "ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਕੱਢੋ।",
      ),
      usesMen
        ? `${n}-${male}=${female}`
        : `${n}\\times\\frac{${f}}{${m + f}}=${female}`,
    );
  const x = (g * u) / z,
    other = (h * w) / y;
  step(
    t(
      `Of every ${z} in this group, ${u} are ${left}.`,
      `इस समूह में हर ${z} में से ${u} ${left} हैं।`,
      `ਇਸ ਸਮੂਹ ਵਿੱਚ ਹਰ ${z} ਵਿੱਚੋਂ ${u} ${left} ਹਨ।`,
    ),
    `${g}\\times\\frac{${u}}{${z}}=${x}`,
  );
  if (!single)
    step(
      t(
        `Now count the ${right}.`,
        `अब ${r} की संख्या निकालें।`,
        `ਹੁਣ ${right} ਦੀ ਗਿਣਤੀ ਕੱਢੋ।`,
      ),
      `${h}\\times\\frac{${w}}{${y}}=${other}`,
    );
  const answer = String(solver.answerValue).replace(/\s/g, "");
  if (ratio)
    step(
      t(
        "Keep the order asked for and simplify.",
        "पूछे गए क्रम में अनुपात लिखकर सरल करें।",
        "ਪੁੱਛੇ ਕ੍ਰਮ ਵਿੱਚ ਅਨੁਪਾਤ ਲਿਖ ਕੇ ਸਰਲ ਕਰੋ।",
      ),
      `${x}:${other}=${answer}`,
    );
  else if (diff)
    step(
      t(
        "Subtract the smaller count from the larger.",
        "बड़ी संख्या में से छोटी संख्या घटाएँ।",
        "ਵੱਡੀ ਗਿਣਤੀ ਵਿੱਚੋਂ ਛੋਟੀ ਗਿਣਤੀ ਘਟਾਓ।",
      ),
      `${Math.max(x, other)}-${Math.min(x, other)}=${Math.abs(x - other)}`,
    );
  else if (!single)
    step(
      t("Add the two counts.", "दोनों संख्याएँ जोड़ें।", "ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਜੋੜੋ।"),
      `${x}+${other}=${x + other}`,
    );
  if (percent) {
    const count = single ? x : x + other;
    step(
      t(
        "Use the whole population as the denominator.",
        "प्रतिशत निकालते समय कुल जनसंख्या से भाग दें।",
        "ਫ਼ੀਸਦੀ ਕੱਢਣ ਲਈ ਕੁੱਲ ਆਬਾਦੀ ਨਾਲ ਵੰਡੋ।",
      ),
      `\\frac{${count}}{${n}}\\times 100${Number(answer) * n === count * 100 ? "=" : "\\approx "}${answer}\\%`,
    );
  }
  return { stem: [...parts, ask].join(" "), lines };
}
