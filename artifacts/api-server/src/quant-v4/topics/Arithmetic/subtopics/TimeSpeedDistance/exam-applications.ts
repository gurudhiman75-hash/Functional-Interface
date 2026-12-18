import type { Tsd001BasicRow } from "./TSD-001/question-studio-adapter-cp003-cp004";

type Lang = "en" | "hi" | "pa";
const locales = ["en", "hi", "pa"] as const;
export const applicationOwners: Readonly<Record<string, string>> = {
  "TSD-QL-144": "TSD-CP-002",
  "TSD-QL-145": "TSD-CP-003",
  "TSD-QL-146": "TSD-CP-003",
  "TSD-QL-147": "TSD-CP-004",
  "TSD-QL-148": "TSD-CP-004",
  "TSD-QL-149": "TSD-CP-008",
};
const groups = [
  [30, 45, 90],
  [30, 40, 60],
  [24, 36, 72],
  [24, 32, 48],
  [40, 60, 120],
  [36, 54, 108],
] as const;
export function application(id: number, i: number, language: Lang) {
  const t = (e: string, h: string, p: string) =>
    language === "en" ? e : language === "hi" ? h : p;
  const km = t("km/h", "किमी/घंटा", "ਕਿਮੀ/ਘੰਟਾ"),
    metre = t("m", "मीटर", "ਮੀਟਰ"),
    minutes = t("minutes", "मिनट", "ਮਿੰਟ");
  function row(
    solveMode: string,
    stem: string,
    steps: string[],
    input: Record<string, number>,
    value: number,
    unit: string,
    wrong: number[],
  ) {
    const qlId = "TSD-QL-" + id;
    const seed = qlId + "-" + i;
    const correctIndex = (i * 3 + id) % 4;
    const choices = [
      ...new Set(
        [...wrong, value + 2, value + 5, value - 2, value + 10].filter(
          (n) => n > 0 && n !== value && Number.isInteger(n),
        ),
      ),
    ].slice(0, 3);
    choices.splice(correctIndex, 0, value);
    const options = choices.map((n) => n + " " + unit);
    const answerText = options[correctIndex]!;
    return {
      qlId,
      language,
      solveMode,
      seed,
      stem,
      options,
      answerText,
      correctIndex,
      input,
      fingerprint: seed,
      difficulty: (id === 145
        ? i % 2
          ? "Medium"
          : "Easy"
        : id === 146 || id === 148
          ? i % 2
            ? "Hard"
            : "Medium"
          : "Medium") as Tsd001BasicRow["difficulty"],
      explanationLines: [
        ...steps,
        t("Answer", "उत्तर", "ਉੱਤਰ") + " = " + answerText,
      ],
    };
  }
  if (id === 144) {
    const [a, b, c] = groups[i]!,
      d = c;
    const x = d / a,
      y = d / b;
    return row(
      "threeEqualLegs",
      t(
        `A car covers three equal parts of a journey at ${a}, ${b} and ${c} km/h respectively. What is its average speed for the whole journey?`,
        `एक कार किसी यात्रा की तीन बराबर दूरियाँ क्रमशः ${a}, ${b} और ${c} किमी/घंटा की चाल से तय करती है। पूरी यात्रा में उसकी औसत चाल क्या है?`,
        `ਇੱਕ ਕਾਰ ਸਫ਼ਰ ਦੇ ਤਿੰਨ ਬਰਾਬਰ ਹਿੱਸੇ ਕ੍ਰਮਵਾਰ ${a}, ${b} ਅਤੇ ${c} ਕਿਮੀ/ਘੰਟਾ ਦੀ ਚਾਲ ਨਾਲ ਤੈਅ ਕਰਦੀ ਹੈ। ਪੂਰੇ ਸਫ਼ਰ ਦੀ ਔਸਤ ਚਾਲ ਕੀ ਹੈ?`,
      ),
      [
        t(
          `Take each part as ${d} km. Changing all three distances by the same factor leaves the average speed unchanged.`,
          `हर भाग की दूरी ${d} किमी मानें। तीनों दूरियाँ एक ही अनुपात में बदलने से औसत चाल नहीं बदलती।`,
          `ਹਰ ਹਿੱਸੇ ਦੀ ਦੂਰੀ ${d} ਕਿਮੀ ਮੰਨੋ। ਤਿੰਨੋਂ ਦੂਰੀਆਂ ਇੱਕੋ ਅਨੁਪਾਤ ਵਿੱਚ ਬਦਲਣ ਨਾਲ ਔਸਤ ਚਾਲ ਨਹੀਂ ਬਦਲਦੀ।`,
        ),
        t("Total time in hours", "कुल समय (घंटे)", "ਕੁੱਲ ਸਮਾਂ (ਘੰਟੇ)") +
          ` = ${d} ÷ ${a} + ${d} ÷ ${b} + ${d} ÷ ${c} = ${x} + ${y} + 1 = ${x + y + 1}`,
        t(
          "Divide the full distance by this time.",
          "कुल दूरी को इस समय से भाग दें।",
          "ਕੁੱਲ ਦੂਰੀ ਨੂੰ ਇਸ ਸਮੇਂ ਨਾਲ ਭਾਗ ਦਿਓ।",
        ) + ` (${d} × 3) ÷ ${x + y + 1} = ${(3 * d) / (x + y + 1)} ${km}`,
      ],
      { a, b, c },
      (3 * d) / (x + y + 1),
      km,
      [(a + b + c) / 3, b, a, c],
    );
  }
  if (id === 145) {
    const moving = [60, 50, 72, 60, 48, 75][i]!,
      stop = [12, 6, 10, 15, 5, 8][i]!,
      avg = (moving * (60 - stop)) / 60;
    return row(
      "stopsPerHour",
      t(
        `A bus averages ${moving} km/h while moving and ${avg} km/h including stops. For how many minutes per hour does it stop on average?`,
        `एक बस की औसत चाल बिना ठहराव के ${moving} किमी/घंटा और ठहराव सहित ${avg} किमी/घंटा है। बस औसतन हर घंटे कितने मिनट रुकती है?`,
        `ਇੱਕ ਬੱਸ ਦੀ ਔਸਤ ਚਾਲ ਰੁਕਣ ਦਾ ਸਮਾਂ ਕੱਢ ਕੇ ${moving} ਕਿਮੀ/ਘੰਟਾ ਅਤੇ ਰੁਕਣ ਦਾ ਸਮਾਂ ਜੋੜ ਕੇ ${avg} ਕਿਮੀ/ਘੰਟਾ ਹੈ। ਬੱਸ ਔਸਤਨ ਹਰ ਘੰਟੇ ਕਿੰਨੇ ਮਿੰਟ ਰੁਕਦੀ ਹੈ?`,
      ),
      [
        t(
          `In one hour, including stops, the bus covers ${avg} km. Find how many minutes it actually moves.`,
          `ठहराव सहित एक घंटे में बस ${avg} किमी चलती है। देखें कि इसे तय करने में बस कितने मिनट चलती है।`,
          `ਰੁਕਣ ਦਾ ਸਮਾਂ ਜੋੜ ਕੇ ਬੱਸ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ${avg} ਕਿਮੀ ਤੈਅ ਕਰਦੀ ਹੈ। ਦੇਖੋ ਕਿ ਇੰਨੀ ਦੂਰੀ ਲਈ ਬੱਸ ਕਿੰਨੇ ਮਿੰਟ ਚੱਲਦੀ ਹੈ।`,
        ),
        `${avg} ÷ ${moving} × 60 = ${60 - stop} ${minutes}`,
        t(
          "The rest of the hour is spent at stops.",
          "घंटे का बाकी समय ठहराव का है।",
          "ਘੰਟੇ ਦਾ ਬਾਕੀ ਸਮਾਂ ਬੱਸ ਰੁਕੀ ਰਹਿੰਦੀ ਹੈ।",
        ) + ` 60 − ${60 - stop} = ${stop} ${minutes}`,
      ],
      { moving, avg },
      stop,
      minutes,
      [moving - avg, 60 - stop, stop + 3, stop * 2],
    );
  }
  if (id === 146) {
    const v = [40, 48, 60, 72, 80, 90][i]!,
      d = v / 2,
      late = 30 + 5 * i;
    return row(
      "shiftedSlowdown",
      t(
        `After a fault, a train runs at three-fourths of its usual speed and arrives ${late} minutes late. Had the fault occurred ${d} km farther along the route, the delay would have been ${late - 10} minutes. What is its usual speed?`,
        `खराबी आने पर एक ट्रेन अपनी सामान्य चाल की तीन-चौथाई चाल से चलती है और ${late} मिनट देर से पहुँचती है। यदि खराबी ${d} किमी आगे आती तो देरी ${late - 10} मिनट होती। ट्रेन की सामान्य चाल क्या है?`,
        `ਖ਼ਰਾਬੀ ਕਾਰਨ ਇੱਕ ਰੇਲਗੱਡੀ ਆਪਣੀ ਆਮ ਚਾਲ ਦੀ ਤਿੰਨ-ਚੌਥਾਈ ਚਾਲ ਨਾਲ ਚੱਲਦੀ ਹੈ ਅਤੇ ${late} ਮਿੰਟ ਦੇਰ ਨਾਲ ਪਹੁੰਚਦੀ ਹੈ। ਜੇ ਖ਼ਰਾਬੀ ${d} ਕਿਮੀ ਅੱਗੇ ਆਉਂਦੀ ਤਾਂ ਦੇਰੀ ${late - 10} ਮਿੰਟ ਹੁੰਦੀ। ਰੇਲਗੱਡੀ ਦੀ ਆਮ ਚਾਲ ਕੀ ਹੈ?`,
      ),
      [
        t(
          `Only the speed over those ${d} km changes. The extra time in minutes is`,
          `केवल इन ${d} किमी पर चाल बदलती है। अतिरिक्त समय मिनटों में`,
          `ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ${d} ਕਿਮੀ ਉੱਤੇ ਚਾਲ ਬਦਲਦੀ ਹੈ। ਵਾਧੂ ਸਮਾਂ ਮਿੰਟਾਂ ਵਿੱਚ`,
        ) + ` = ${late} − ${late - 10} = 10`,
        t(
          "At 3/4 speed the time becomes 4/3 of normal. The extra 1/3 takes 10 minutes, so the usual time is 30 minutes.",
          "चाल 3/4 होने पर समय 4/3 हो जाता है। अतिरिक्त 1/3 समय 10 मिनट है, इसलिए सामान्य समय 30 मिनट है।",
          "ਚਾਲ 3/4 ਹੋਣ ’ਤੇ ਸਮਾਂ 4/3 ਹੋ ਜਾਂਦਾ ਹੈ। ਵਾਧੂ 1/3 ਸਮਾਂ 10 ਮਿੰਟ ਹੈ, ਇਸ ਲਈ ਆਮ ਸਮਾਂ 30 ਮਿੰਟ ਹੈ।",
        ),
        `${d} ÷ (30 ÷ 60) = ${v} ${km}`,
      ],
      { d, late, second: late - 10 },
      v,
      km,
      [(v * 3) / 4, d, v + 12, v - 10],
    );
  }
  if (id === 147) {
    const slow = 8 + i,
      fast = slow + 4,
      gap = 100 + 20 * i,
      dist = (gap * slow) / 4;
    return row(
      "chaseDistance",
      t(
        `A police officer spots a thief ${gap} m ahead and immediately gives chase. They run at ${fast} km/h and ${slow} km/h respectively. How far does the thief run before being caught?`,
        `एक पुलिसकर्मी ${gap} मीटर आगे दौड़ रहे चोर को देखकर तुरंत उसका पीछा करता है। पुलिसकर्मी और चोर की चाल क्रमशः ${fast} और ${slow} किमी/घंटा है। पकड़े जाने तक चोर कितनी दूरी तय करेगा?`,
        `ਇੱਕ ਪੁਲਿਸ ਮੁਲਾਜ਼ਮ ${gap} ਮੀਟਰ ਅੱਗੇ ਦੌੜ ਰਹੇ ਚੋਰ ਨੂੰ ਦੇਖ ਕੇ ਤੁਰੰਤ ਉਸ ਦਾ ਪਿੱਛਾ ਕਰਦਾ ਹੈ। ਮੁਲਾਜ਼ਮ ਅਤੇ ਚੋਰ ਦੀ ਚਾਲ ਕ੍ਰਮਵਾਰ ${fast} ਅਤੇ ${slow} ਕਿਮੀ/ਘੰਟਾ ਹੈ। ਫੜੇ ਜਾਣ ਤੱਕ ਚੋਰ ਕਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕਰੇਗਾ?`,
      ),
      [
        t(
          "In the same time, distances are in the ratio of speeds.",
          "बराबर समय में दूरियों का अनुपात चालों के अनुपात के बराबर होता है।",
          "ਬਰਾਬਰ ਸਮੇਂ ਵਿੱਚ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ਚਾਲਾਂ ਦੇ ਅਨੁਪਾਤ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ।",
        ),
        t(
          `The officer gains ${fast} − ${slow} = 4 parts. These 4 parts equal the initial gap of ${gap} m.`,
          `पुलिसकर्मी ${fast} − ${slow} = 4 भाग अधिक दौड़ता है। ये 4 भाग शुरू की ${gap} मीटर की दूरी के बराबर हैं।`,
          `ਮੁਲਾਜ਼ਮ ${fast} − ${slow} = 4 ਹਿੱਸੇ ਵੱਧ ਦੌੜਦਾ ਹੈ। ਇਹ 4 ਹਿੱਸੇ ਸ਼ੁਰੂ ਦੀ ${gap} ਮੀਟਰ ਦੀ ਦੂਰੀ ਦੇ ਬਰਾਬਰ ਹਨ।`,
        ),
        `${gap} ÷ 4 × ${slow} = ${dist} ${metre}`,
      ],
      { slow, fast, gap },
      dist,
      metre,
      [gap, dist + gap, dist - gap],
    );
  }
  if (id === 148) {
    const heard = [330, 270, 220, 198, 180, 165][i]!,
      sent = heard + 5,
      v = 5940 / heard;
    return row(
      "movingListener",
      t(
        `A siren sounds twice at an interval of ${sent} seconds. A passenger on a train approaching the siren hears the sounds ${heard} seconds apart. If sound travels at 330 m/s, what is the speed of the train in km/h?`,
        `एक सायरन ${sent} सेकंड के अंतर से दो बार बजता है। उसकी ओर आती ट्रेन में बैठे यात्री को दोनों आवाज़ें ${heard} सेकंड के अंतर से सुनाई देती हैं। ध्वनि की चाल 330 मीटर/सेकंड है। ट्रेन की चाल किमी/घंटा में क्या है?`,
        `ਇੱਕ ਸਾਇਰਨ ${sent} ਸਕਿੰਟ ਦੇ ਵਕਫ਼ੇ ਨਾਲ ਦੋ ਵਾਰ ਵੱਜਦਾ ਹੈ। ਉਸ ਵੱਲ ਆ ਰਹੀ ਰੇਲਗੱਡੀ ਵਿੱਚ ਬੈਠੇ ਯਾਤਰੀ ਨੂੰ ਦੋਵੇਂ ਆਵਾਜ਼ਾਂ ${heard} ਸਕਿੰਟ ਦੇ ਵਕਫ਼ੇ ਨਾਲ ਸੁਣਾਈ ਦਿੰਦੀਆਂ ਹਨ। ਆਵਾਜ਼ ਦੀ ਚਾਲ 330 ਮੀਟਰ/ਸਕਿੰਟ ਹੈ। ਰੇਲਗੱਡੀ ਦੀ ਚਾਲ ਕਿਮੀ/ਘੰਟਾ ਵਿੱਚ ਕਿੰਨੀ ਹੈ?`,
      ),
      [
        t(
          "The second sound travels for less time because the train has moved closer.",
          "ट्रेन पास आ गई है, इसलिए दूसरी आवाज़ को पहुँचने में कम समय लगता है।",
          "ਰੇਲਗੱਡੀ ਨੇੜੇ ਆ ਗਈ ਹੈ, ਇਸ ਲਈ ਦੂਜੀ ਆਵਾਜ਼ ਨੂੰ ਪਹੁੰਚਣ ਵਿੱਚ ਘੱਟ ਸਮਾਂ ਲੱਗਦਾ ਹੈ।",
        ),
        `(${sent} − ${heard}) × 330 = 1650 ${metre}`,
        t(
          `The train covers this distance in the ${heard} seconds between hearings. Convert m/s to km/h.`,
          `ट्रेन दोनों आवाज़ें सुनने के बीच के ${heard} सेकंड में यह दूरी तय करती है। मीटर/सेकंड को किमी/घंटा में बदलें।`,
          `ਰੇਲਗੱਡੀ ਦੋਵੇਂ ਆਵਾਜ਼ਾਂ ਸੁਣਨ ਵਿਚਲੇ ${heard} ਸਕਿੰਟਾਂ ਵਿੱਚ ਇਹ ਦੂਰੀ ਤੈਅ ਕਰਦੀ ਹੈ। ਮੀਟਰ/ਸਕਿੰਟ ਨੂੰ ਕਿਮੀ/ਘੰਟਾ ਵਿੱਚ ਬਦਲੋ।`,
        ),
        `1650 ÷ ${heard} × 18/5 = ${v} ${km}`,
      ],
      { sent, heard },
      v,
      km,
      [v + 6, v * 2, v - 6],
    );
  }
  if (id !== 149) throw Error("Unknown TSD application");
  const a = 3,
    b = 6,
    x = [12, 14, 15, 17, 18, 20][i]!,
    y = x + 1,
    len = (x * y * 5) / 6;
  return row(
    "trainTwoWalkers",
    t(
      `A train overtakes two people walking in its direction at 3 km/h and 6 km/h. It takes ${x} seconds and ${y} seconds respectively to pass them completely. How long is the train?`,
      `एक ट्रेन अपनी ही दिशा में 3 और 6 किमी/घंटा की चाल से चल रहे दो व्यक्तियों को क्रमशः ${x} और ${y} सेकंड में पूरी तरह पार करती है। ट्रेन की लंबाई कितनी है?`,
      `ਇੱਕ ਰੇਲਗੱਡੀ ਆਪਣੀ ਦਿਸ਼ਾ ਵਿੱਚ 3 ਅਤੇ 6 ਕਿਮੀ/ਘੰਟਾ ਦੀ ਚਾਲ ਨਾਲ ਤੁਰ ਰਹੇ ਦੋ ਵਿਅਕਤੀਆਂ ਨੂੰ ਕ੍ਰਮਵਾਰ ${x} ਅਤੇ ${y} ਸਕਿੰਟਾਂ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਪਾਰ ਕਰਦੀ ਹੈ। ਰੇਲਗੱਡੀ ਦੀ ਲੰਬਾਈ ਕਿੰਨੀ ਹੈ?`,
    ),
    [
      t(
        "For each person, the train covers its own length relative to that person. Let this length be L metres.",
        "दोनों बार ट्रेन को व्यक्ति के सापेक्ष अपनी लंबाई तय करनी है। इसे L मीटर मानें।",
        "ਦੋਵੇਂ ਵਾਰ ਰੇਲਗੱਡੀ ਨੂੰ ਵਿਅਕਤੀ ਦੇ ਮੁਕਾਬਲੇ ਆਪਣੀ ਲੰਬਾਈ ਤੈਅ ਕਰਨੀ ਹੈ। ਇਸ ਨੂੰ L ਮੀਟਰ ਮੰਨੋ।",
      ),
      t(
        "The two relative speeds differ by the difference in walking speeds.",
        "दोनों सापेक्ष चालों का अंतर पैदल चालों के अंतर के बराबर है।",
        "ਦੋਵਾਂ ਸਾਪੇਖ ਚਾਲਾਂ ਦਾ ਫ਼ਰਕ ਪੈਦਲ ਚਾਲਾਂ ਦੇ ਫ਼ਰਕ ਦੇ ਬਰਾਬਰ ਹੈ।",
      ),
      `L/${x} − L/${y} = (6 − 3) × 5/18 = 5/6`,
      `L = ${x} × ${y} × 5/6 = ${len} ${metre}`,
    ],
    { a, b, x, y },
    len,
    metre,
    [len + 20, len - 10, len + 10],
  );
}
export const coreApplications: Tsd001BasicRow[] = [];
for (let id = 144; id <= 148; id++)
  for (let i = 0; i < 6; i++)
    for (const language of locales) {
      const r = application(id, i, language);
      coreApplications.push({
        ...r,
        cpId: applicationOwners[r.qlId] as Tsd001BasicRow["cpId"],
      });
    }
