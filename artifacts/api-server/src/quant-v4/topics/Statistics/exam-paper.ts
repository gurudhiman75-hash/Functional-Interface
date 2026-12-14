import { hashSeed } from "./shared/exact";

type Row = Record<string, any>;
type Say = (en: string, hi: string, pa: string) => string;
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const average = (xs: number[]) => sum(xs) / xs.length;
const fmt = (x: number) => String(Number(x.toFixed(8)));
const math = (x: string) => `\\(${x}\\)`;
const fraction = (a: unknown, b: unknown) => `\\frac{${a}}{${b}}`;
const sub = (n: number) =>
  String(n).replace(/\d/g, (d) => String.fromCharCode(8320 + Number(d)));
const times = String.raw`\times `;
const root = (x: number | string) => `\\sqrt{${x}}`;
const table = (a: string, b: string, rows: number[][]) =>
  `\n\n| ${a} | ${b} |\n|---:|---:|\n` +
  rows.map(([x, y]) => `| ${x} | ${y} |`).join("\n");

// Replace impossible distractors with results of common operations. These
// packages have numeric options only, with no separate misconception records.
function alternatives(q: Row, n: number, v: Row) {
  const key = Number(q.answer);
  let pool: number[] = [];
  if (n === 62)
    pool = [
      v.mu3 ** 2 / v.mu2 ** 2,
      Math.abs(v.mu3 / v.mu2 ** 1.5),
      Math.abs(v.mu3 / v.mu2),
      key ** 2,
      0,
      1,
    ];
  if (n === 144 || n === 145)
    pool = [v.k - 1, v.N - 1, v.N - v.k, v.k, v.N, v.N - v.k - 1];
  if (n === 147 || n === 148) {
    const a = n === 147 ? v.msBetween : v.ssBetween / (v.k - 1),
      b = n === 147 ? v.msWithin : v.ssWithin / (v.N - v.k);
    pool = [b / a, Math.abs(a - b), Math.sqrt(a / b), a / (a + b), a, b, a + b];
  }
  if (n === 168)
    pool = [
      alternateValue(q.seed, n) ? 125 : 122.5,
      120,
      125,
      100,
      150,
      Math.sqrt(15000) / 2,
    ];
  if (!pool.length) return q.options;
  const candidates = [
    ...new Set(pool.filter(Number.isFinite).map((x) => Number(x.toFixed(2)))),
  ].filter((x) => x !== key && x > 0);
  if (candidates.length < q.options.length - 1) return q.options;
  return q.options.map((option: string, i: number) =>
    i === q.correctIndex ? option : String(candidates.shift()),
  );
}
function alternateValue(seed: string, n: number) {
  return hashSeed(seed + ":" + n) % 2 === 0;
}

function edit(q: Row, t: Say, english: boolean): Row {
  const n = Number((q.questionLanguageId ?? q.qlId).slice(-3)),
    v = q.state ?? {},
    answer = String(q.answer);
  let stem: string = q.stem,
    lines: string[] = q.explanation.split(/\n+/);
  const teach = (idea: string, ...steps: string[]) => {
    lines = [idea, ...steps];
  };
  const alternate = alternateValue(q.seed, n);
  const data: number[] = v.values ?? [],
    list = data.join(", ");
  const result = (formula: string, value: number) => {
    const tolerance = n >= 96 && n <= 110 ? 0.000050001 : 0.00500001;
    if (
      !Number.isFinite(value) ||
      !Number.isFinite(Number(answer)) ||
      Math.abs(value - Number(answer)) > tolerance
    )
      throw new Error(
        "Statistics solution disagrees with key " +
          n +
          " " +
          value +
          " " +
          answer,
      );
    return math(
      `${formula}${Math.abs(Number(answer) - value) < 1e-9 ? "=" : "\\approx "}${answer}`,
    );
  };
  const ratio = (num: number, den: number) =>
    result(fraction(fmt(num), fmt(den)), num / den);
  const mean = t("Mean", "माध्य", "ਔਸਤ");
  const total = t("Total", "योग", "ਜੋੜ");
  const sorted = t("In ascending order", "बढ़ते क्रम में", "ਵਧਦੇ ਕ੍ਰਮ ਵਿੱਚ");
  if (n === 1) {
    stem = t(
      `The marks of ${data.length} students are ${list}. Find the mean score.`,
      `${data.length} विद्यार्थियों के अंक ${list} हैं। औसत अंक ज्ञात कीजिए।`,
      `${data.length} ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਅੰਕ ${list} ਹਨ। ਔਸਤ ਅੰਕ ਕਿੰਨੇ ਹਨ?`,
    );
    teach(
      t(
        "Add all the marks and divide by the number of students.",
        "सभी अंक जोड़कर विद्यार्थियों की संख्या से भाग दें।",
        "ਸਾਰੇ ਅੰਕ ਜੋੜ ਕੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      `${data.join(" + ")} = ${sum(data)}`,
      `${mean} = ` + ratio(sum(data), data.length),
    );
  }
  if (n === 2) {
    const a = v.observationCount * v.mean,
      b = sum(v.knownValues);
    stem = t(
      `The mean of ${v.observationCount} numbers is ${v.mean}. All but one of the numbers are ${v.knownValues.join(", ")}. Find the missing number.`,
      `${v.observationCount} संख्याओं का औसत ${v.mean} है। इनमें से एक को छोड़कर बाकी संख्याएँ ${v.knownValues.join(", ")} हैं। शेष संख्या क्या है?`,
      `${v.observationCount} ਸੰਖਿਆਵਾਂ ਦੀ ਔਸਤ ${v.mean} ਹੈ। ਇੱਕ ਨੂੰ ਛੱਡ ਕੇ ਬਾਕੀ ਸੰਖਿਆਵਾਂ ${v.knownValues.join(", ")} ਹਨ। ਬਾਕੀ ਰਹਿੰਦੀ ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ?`,
    );
    teach(
      t(
        "First find the total of all the numbers. Subtract the numbers you know.",
        "पहले सभी संख्याओं का योग निकालें। उसमें से दी गई संख्याओं का योग घटाएँ।",
        "ਪਹਿਲਾਂ ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ ਕੱਢੋ। ਇਸ ਵਿੱਚੋਂ ਦਿੱਤੀਆਂ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ ਘਟਾਓ।",
      ),
      `${total} = ${v.observationCount} × ${v.mean} = ${a}`,
      `${v.knownValues.join(" + ")} = ${b}`,
      `${a} − ${b} = ${answer}`,
    );
  }
  if (n === 3) {
    const {
      observationCount: c,
      reportedMean: m,
      wrongValue: w,
      correctValue: r,
    } = v;
    stem = t(
      `The mean of ${c} observations was calculated as ${m}. A value of ${r} was entered as ${w}. Find the correct mean.`,
      `${c} प्रेक्षणों का माध्य ${m} निकाला गया। एक मान ${r} की जगह ${w} लिखा गया था। सही माध्य क्या है?`,
      `${c} ਮੁੱਲਾਂ ਦੀ ਔਸਤ ${m} ਕੱਢੀ ਗਈ। ਇੱਕ ਮੁੱਲ ${r} ਦੀ ਥਾਂ ${w} ਲਿਖਿਆ ਗਿਆ ਸੀ। ਸਹੀ ਔਸਤ ਕਿੰਨੀ ਹੈ?`,
    );
    teach(
      t(
        "Remove the wrong entry from the total and add the correct one. The count stays the same.",
        "योग में से गलत मान घटाकर सही मान जोड़ें। प्रेक्षणों की संख्या वही रहेगी।",
        "ਜੋੜ ਵਿੱਚੋਂ ਗ਼ਲਤ ਮੁੱਲ ਘਟਾ ਕੇ ਸਹੀ ਮੁੱਲ ਜੋੜੋ। ਗਿਣਤੀ ਉਹੀ ਰਹੇਗੀ।",
      ),
      `${c} × ${m} − ${w} + ${r} = ${c * m - w + r}`,
      ratio(c * m - w + r, c),
    );
  }
  if (n === 4) {
    const { group1Count: a, group2Count: b, group1Mean: x, group2Mean: y } = v;
    stem = t(
      `In a test, ${a} students of one class averaged ${x} marks and ${b} students of another class averaged ${y} marks. Find the average for both classes together.`,
      `एक परीक्षा में पहली कक्षा के ${a} विद्यार्थियों के औसत अंक ${x} और दूसरी कक्षा के ${b} विद्यार्थियों के औसत अंक ${y} थे। सभी विद्यार्थियों के औसत अंक कितने थे?`,
      `ਇੱਕ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਪਹਿਲੀ ਜਮਾਤ ਦੇ ${a} ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਔਸਤ ਅੰਕ ${x} ਅਤੇ ਦੂਜੀ ਜਮਾਤ ਦੇ ${b} ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਔਸਤ ਅੰਕ ${y} ਸਨ। ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਔਸਤ ਅੰਕ ਕਿੰਨੇ ਸਨ?`,
    );
    teach(
      t(
        "Find the marks scored by each class, then divide their sum by the total number of students.",
        "दोनों कक्षाओं के कुल अंक अलग-अलग निकालें। इनके योग को विद्यार्थियों की कुल संख्या से भाग दें।",
        "ਦੋਹਾਂ ਜਮਾਤਾਂ ਦੇ ਕੁੱਲ ਅੰਕ ਵੱਖਰੇ ਕੱਢੋ। ਇਨ੍ਹਾਂ ਦੇ ਜੋੜ ਨੂੰ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      `${a} × ${x} + ${b} × ${y} = ${a * x + b * y}`,
      ratio(a * x + b * y, a + b),
    );
  }
  if (n === 5) {
    const xs = [...data].sort((a, b) => a - b),
      i = Math.floor(xs.length / 2);
    stem = t(
      `Find the median of ${list}.`,
      `${list} की माध्यिका ज्ञात कीजिए।`,
      `${list} ਦੀ ਮੱਧਿਕਾ ਪਤਾ ਕਰੋ।`,
    );
    teach(
      `${sorted} — ${xs.join(", ")}`,
      xs.length % 2
        ? t(
            `There are ${xs.length} values. The middle value, at position ${i + 1}, is ${xs[i]}.`,
            `कुल ${xs.length} मान हैं। बीच में, स्थान ${i + 1} पर, ${xs[i]} है।`,
            `ਕੁੱਲ ${xs.length} ਮੁੱਲ ਹਨ। ਵਿਚਕਾਰ, ਸਥਾਨ ${i + 1} ਉੱਤੇ, ${xs[i]} ਹੈ।`,
          )
        : t(
            "Average the two middle values.",
            "बीच के दो मानों का औसत लें।",
            "ਵਿਚਕਾਰਲੇ ਦੋ ਮੁੱਲਾਂ ਦੀ ਔਸਤ ਲਓ।",
          ),
      ...(xs.length % 2
        ? []
        : [result(fraction(`${xs[i - 1]}+${xs[i]}`, 2), Number(answer))]),
    );
  }
  if (n === 6) {
    const c = data.filter((x) => x === Number(answer)).length;
    teach(
      t(
        "The mode is the value that occurs most often.",
        "जो मान सबसे अधिक बार आता है, वही बहुलक है।",
        "ਜਿਹੜਾ ਮੁੱਲ ਸਭ ਤੋਂ ਵੱਧ ਵਾਰ ਆਉਂਦਾ ਹੈ, ਉਹੀ ਬਹੁਲਕ ਹੈ।",
      ),
      `${sorted} — ${[...data].sort((a, b) => a - b).join(", ")}`,
      t(
        `${answer} occurs ${c} times.`,
        `${answer} कुल ${c} बार आता है।`,
        `${answer} ਕੁੱਲ ${c} ਵਾਰ ਆਉਂਦਾ ਹੈ।`,
      ),
    );
  }
  if (n === 7 || n === 8 || n === 12) {
    const m = n === 7 ? average(data) : v.mean,
      sq = n === 7 ? average(data.map((x) => x * x)) : v.meanOfSquares,
      variance = sq - m * m;
    if (n === 7)
      stem = t(
        `Find the population standard deviation of ${list}.`,
        `${list} को पूरी समष्टि मानकर मानक विचलन ज्ञात कीजिए।`,
        `${list} ਨੂੰ ਪੂਰੀ ਸਮੂਹਿਕ ਵੰਡ ਮੰਨ ਕੇ ਮਿਆਰੀ ਵਿਚਲਨ ਪਤਾ ਕਰੋ।`,
      );
    teach(
      t(
        "Subtract the square of the mean from the mean of the squares. The square root of this difference is the standard deviation.",
        "वर्गों के औसत में से औसत का वर्ग घटाएँ। इस अंतर का वर्गमूल मानक विचलन है।",
        "ਵਰਗਾਂ ਦੀ ਔਸਤ ਵਿੱਚੋਂ ਔਸਤ ਦਾ ਵਰਗ ਘਟਾਓ। ਇਸ ਫ਼ਰਕ ਦਾ ਵਰਗਮੂਲ ਮਿਆਰੀ ਵਿਚਲਨ ਹੈ।",
      ),
      ...(n === 7
        ? [
            math(
              `\\bar{x}=${fraction(sum(data), data.length)}=${m},\\quad ${fraction("\\sum x^2", data.length)}=${fraction(sum(data.map((x) => x * x)), data.length)}=${sq}`,
            ),
          ]
        : []),
      math(`\\sigma^2=${sq}-(${m})^2=${fmt(variance)}`),
      ...(n === 12
        ? [
            t(
              "Adding a constant leaves the spread unchanged. Use the absolute value of the multiplier.",
              "स्थिर संख्या जोड़ने से फैलाव नहीं बदलता। गुणक का निरपेक्ष मान लें।",
              "ਕੋਈ ਸਥਿਰ ਸੰਖਿਆ ਜੋੜਨ ਨਾਲ ਫੈਲਾਅ ਨਹੀਂ ਬਦਲਦਾ। ਗੁਣਕ ਦਾ ਧਨਾਤਮਕ ਮੁੱਲ ਲਓ।",
            ),
          ]
        : []),
      result(
        (n === 12 ? `|${v.multiplier}|` : "") + root(fmt(variance)),
        Math.sqrt(variance) * (n === 12 ? Math.abs(v.multiplier) : 1),
      ),
    );
  }
  if (n === 11)
    teach(
      t(
        "Both the spread and the observations are scaled by the same positive factor. Divide the new standard deviation by the old one.",
        "नए मानक विचलन को पुराने मानक विचलन से भाग देने पर गुणक मिलेगा।",
        "ਨਵੇਂ ਮਿਆਰੀ ਵਿਚਲਨ ਨੂੰ ਪੁਰਾਣੇ ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਗੁਣਕ ਮਿਲੇਗਾ।",
      ),
      ratio(v.transformedStandardDeviation, v.originalStandardDeviation),
    );

  if (n === 13 || n === 14) {
    const polygon = n === 14 && alternate;
    const pairs: number[][] =
      n === 13
        ? v.rows.map((r: Row) => [r.value, r.frequency])
        : v.classes.map((r: Row) => [(r.lower + r.upper) / 2, r.frequency]);
    if (polygon)
      stem =
        t(
          "The table shows the class marks and frequencies used to draw a frequency polygon. Find the mean.",
          "बारंबारता बहुभुज के लिए वर्ग चिह्न और उनकी बारंबारताएँ नीचे दी गई हैं। माध्य ज्ञात कीजिए।",
          "ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਲਈ ਵਰਗ ਚਿੰਨ੍ਹ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਹਨ। ਔਸਤ ਪਤਾ ਕਰੋ।",
        ) +
        table(
          t("Class mark", "वर्ग चिह्न", "ਵਰਗ ਚਿੰਨ੍ਹ"),
          t("Frequency", "बारंबारता", "ਬਾਰੰਬਾਰਤਾ"),
          pairs,
        );
    const f = sum(pairs.map((p) => p[1]!)),
      fx = sum(pairs.map((p) => p[0]! * p[1]!));
    teach(
      n === 14 && !polygon
        ? t(
            "Use each class midpoint as its value. Multiply it by the class frequency.",
            "हर वर्ग का मध्य बिंदु लें और उसे उस वर्ग की बारंबारता से गुणा करें।",
            "ਹਰ ਵਰਗ ਦਾ ਵਿਚਕਾਰਲਾ ਮੁੱਲ ਲੈ ਕੇ ਉਸ ਨੂੰ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
          )
        : t(
            "A frequency tells you how many times to count that value.",
            "बारंबारता बताती है कि उस मान को कितनी बार गिनना है।",
            "ਬਾਰੰਬਾਰਤਾ ਦੱਸਦੀ ਹੈ ਕਿ ਉਸ ਮੁੱਲ ਨੂੰ ਕਿੰਨੀ ਵਾਰ ਗਿਣਨਾ ਹੈ।",
          ),
      `Σf = ${pairs.map((p) => p[1]).join(" + ")} = ${f}`,
      `Σfx = ${pairs.map((p) => p.join(" × ")).join(" + ")} = ${fx}`,
      mean + " = " + ratio(fx, f),
    );
  }
  if (n === 16) {
    let N = 0;
    const rows = v.classes.map((r: Row) => [r.upper, (N += r.frequency)]);
    const idx = rows.findIndex((r: number[]) => r[1]! >= N / 2),
      r = v.classes[idx],
      prev = idx ? rows[idx - 1][1] : 0;
    if (alternate)
      stem =
        t(
          "A less-than ogive passes through the points below. Join successive points by straight lines. Estimate the median.",
          "‘से कम’ संचयी बारंबारता वक्र नीचे दिए बिंदुओं से गुजरता है। पास-पास के बिंदुओं को सीधी रेखा से जोड़कर माध्यिका ज्ञात कीजिए।",
          "‘ਤੋਂ ਘੱਟ’ ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ ਵਕਰ ਹੇਠਲੇ ਬਿੰਦੂਆਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ। ਲਾਗਲੇ ਬਿੰਦੂਆਂ ਨੂੰ ਸਿੱਧੀਆਂ ਰੇਖਾਵਾਂ ਨਾਲ ਜੋੜ ਕੇ ਮੱਧਿਕਾ ਪਤਾ ਕਰੋ।",
        ) +
        table(
          "x",
          t(
            "Frequency below x",
            "x से कम की संचयी बारंबारता",
            "x ਤੋਂ ਘੱਟ ਦੀ ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ",
          ),
          [[v.classes[0].lower, 0], ...rows],
        );
    teach(
      t(
        "Find half of the total frequency. Locate this level between two successive cumulative frequencies.",
        "कुल बारंबारता का आधा निकालें। देखें कि यह किन दो संचयी बारंबारताओं के बीच है।",
        "ਕੁੱਲ ਬਾਰੰਬਾਰਤਾ ਦਾ ਅੱਧਾ ਕੱਢੋ। ਵੇਖੋ ਇਹ ਕਿਹੜੀਆਂ ਦੋ ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾਵਾਂ ਵਿਚਕਾਰ ਹੈ।",
      ),
      `N/2 = ${N}/2 = ${N / 2}`,
      `${prev} → ${prev + r.frequency},  x = ${r.lower} → ${r.upper}`,
      result(
        `${r.lower}+${fraction(`${N / 2}-${prev}`, r.frequency)} ${times}${r.upper - r.lower}`,
        r.lower + ((N / 2 - prev) / r.frequency) * (r.upper - r.lower),
      ),
    );
  }
  if (n === 18 || n === 19) {
    const mode = t("Mode", "बहुलक", "ਬਹੁਲਕ"),
      median = t("Median", "माध्यिका", "ਮੱਧਿਕਾ");
    const identity = `${mode} ≈ 3 × ${median} − 2 × ${mean}`;
    if (n === 18)
      teach(
        t(
          "Use the empirical relation to estimate the mode.",
          "अनुभवजन्य संबंध से बहुलक का अनुमान लगाएँ।",
          "ਅਨੁਭਵੀ ਸਬੰਧ ਨਾਲ ਬਹੁਲਕ ਦਾ ਅੰਦਾਜ਼ਾ ਲਗਾਓ।",
        ),
        identity,
        `3 × ${v.median} − 2 × ${v.mean} = ${answer}`,
      );
    else
      teach(
        identity,
        `${mean} − ${mode} ≈ 3 × (${mean} − ${median})`,
        ratio(v.meanModeDifference, 3),
      );
  }
  if (n === 20) {
    const c = sum(v.frequencies),
      known = sum(
        data.map((x, i) => (i === v.missingIndex ? 0 : x * v.frequencies[i])),
      ),
      f = v.frequencies[v.missingIndex];
    teach(
      t(
        "Multiply the mean by the total frequency. Subtract the contributions of all the known rows.",
        "माध्य को कुल बारंबारता से गुणा करें। फिर जिन पंक्तियों के मान दिए हैं, उनके गुणनफल घटाएँ।",
        "ਔਸਤ ਨੂੰ ਕੁੱਲ ਬਾਰੰਬਾਰਤਾ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਫਿਰ ਦਿੱਤੀਆਂ ਕਤਾਰਾਂ ਦੇ ਗੁਣਨਫਲ ਘਟਾਓ।",
      ),
      `Σfx = ${v.statedMean} × ${c} = ${v.statedMean * c}`,
      `${f} × x = ${v.statedMean * c} − ${known}`,
      "x = " + ratio(v.statedMean * c - known, f),
    );
  }
  if (n >= 36 && n <= 44) {
    const symbol = ["Q", "D", "P"][(n - 36) % 3] + sub(v.numerator);
    if (n <= 38) {
      const pos = (v.numerator * (data.length + 1)) / v.denominator,
        i = Math.floor(pos),
        lo = data[i - 1]!,
        hi = data[i]!;
      stem = t(
        `Find ${symbol} for the ordered values ${list}. Use position ${v.numerator}(n + 1)/${v.denominator} and interpolate if needed.`,
        `क्रम में दिए मानों ${list} के लिए ${symbol} ज्ञात कीजिए। स्थान ${v.numerator}(n + 1)/${v.denominator} लें और जरूरत हो तो रैखिक अंतर्वेशन करें।`,
        `ਕ੍ਰਮ ਵਿੱਚ ਦਿੱਤੇ ਮੁੱਲਾਂ ${list} ਲਈ ${symbol} ਪਤਾ ਕਰੋ। ਸਥਾਨ ${v.numerator}(n + 1)/${v.denominator} ਲਓ ਅਤੇ ਲੋੜ ਪੈਣ ’ਤੇ ਰੇਖੀ ਅੰਤਰਵੇਸ਼ਣ ਕਰੋ।`,
      );
      teach(
        t(
          "Count positions from the smallest value, starting at 1.",
          "सबसे छोटे मान से गिनना शुरू करें। उसका स्थान 1 है।",
          "ਸਭ ਤੋਂ ਛੋਟੇ ਮੁੱਲ ਤੋਂ ਗਿਣੋ। ਇਸ ਦਾ ਸਥਾਨ 1 ਹੈ।",
        ),
        math(
          `${fraction(`${v.numerator}(${data.length}+1)`, v.denominator)}=${fmt(pos)}`,
        ),
        pos === i
          ? t(
              `The value at position ${i} is ${lo}.`,
              `स्थान ${i} पर मान ${lo} है।`,
              `ਸਥਾਨ ${i} ਉੱਤੇ ਮੁੱਲ ${lo} ਹੈ।`,
            )
          : `${symbol} = ${lo} + ${fmt(pos - i)} × (${hi} − ${lo}) = ${answer}`,
      );
    } else if (n <= 41) {
      let N = 0;
      const cumulative = v.rows.map((r: Row) => (N += r.frequency)),
        pos = Math.ceil((N * v.numerator) / v.denominator);
      stem =
        t(
          `Find ${symbol} by the nearest-rank method. Round the rank up to the next integer if necessary.`,
          `निकटतम रैंक विधि से ${symbol} ज्ञात कीजिए। रैंक पूर्णांक न हो तो अगला बड़ा पूर्णांक लें।`,
          `ਨਜ਼ਦੀਕੀ ਰੈਂਕ ਵਿਧੀ ਨਾਲ ${symbol} ਪਤਾ ਕਰੋ। ਜੇ ਰੈਂਕ ਪੂਰਨ ਅੰਕ ਨਾ ਹੋਵੇ ਤਾਂ ਅਗਲਾ ਵੱਡਾ ਪੂਰਨ ਅੰਕ ਲਓ।`,
        ) +
        table(
          t("Value", "मान", "ਮੁੱਲ"),
          t("Frequency", "बारंबारता", "ਬਾਰੰਬਾਰਤਾ"),
          v.rows.map((r: Row) => [r.value, r.frequency]),
        );
      teach(
        t(
          "Add the frequencies until you reach the required rank.",
          "रैंक तक पहुँचने के लिए बारंबारताएँ क्रम से जोड़ें।",
          "ਰੈਂਕ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਬਾਰੰਬਾਰਤਾਵਾਂ ਕ੍ਰਮ ਨਾਲ ਜੋੜੋ।",
        ),
        math(
          `\\left\\lceil ${fraction(`${v.numerator}${times}${N}`, v.denominator)}\\right\\rceil=${pos}`,
        ),
        cumulative.join(", "),
        `${symbol} = ${answer}`,
      );
    } else {
      let N = 0;
      const cum = v.classes.map((r: Row) => (N += r.frequency)),
        pos = (N * v.numerator) / v.denominator,
        idx = cum.findIndex((x: number) => x >= pos),
        r = v.classes[idx],
        prev = cum[idx - 1] ?? 0;
      teach(
        t(
          "Find the class containing the required position. Start at its lower limit and move up by the same fraction of the class width.",
          "पहले वह वर्ग चुनें जिसमें यह स्थान आता है। निचली सीमा से शुरू करके वर्ग की चौड़ाई का उतना ही भाग जोड़ें।",
          "ਪਹਿਲਾਂ ਉਹ ਵਰਗ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ਇਹ ਸਥਾਨ ਆਉਂਦਾ ਹੈ। ਹੇਠਲੀ ਹੱਦ ਤੋਂ ਸ਼ੁਰੂ ਕਰ ਕੇ ਵਰਗ ਦੀ ਚੌੜਾਈ ਦਾ ਓਨਾ ਹੀ ਹਿੱਸਾ ਜੋੜੋ।",
        ),
        math(
          `${fraction(`${v.numerator}${times}${N}`, v.denominator)}=${fmt(pos)}`,
        ),
        cum.join(", "),
        result(
          `${r.lower}+${fraction(`${fmt(pos)}-${prev}`, r.frequency)}${times}${r.upper - r.lower}`,
          r.lower + ((pos - prev) / r.frequency) * (r.upper - r.lower),
        ),
      );
    }
  }
  if ([46, 48, 51].includes(n)) {
    const a = n === 46 ? Math.max(...data) : v.q3,
      b = n === 46 ? Math.min(...data) : v.q1;
    teach(
      n === 51
        ? t(
            "Compare the standard deviation with the mean and express the ratio as a percentage.",
            "मानक विचलन को माध्य से भाग देकर प्रतिशत में बदलें।",
            "ਮਿਆਰੀ ਵਿਚਲਨ ਨੂੰ ਔਸਤ ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਬਦਲੋ।",
          )
        : t(
            "Divide the difference by the sum, then multiply by 100.",
            "अंतर को योग से भाग देकर 100 से गुणा करें।",
            "ਫ਼ਰਕ ਨੂੰ ਜੋੜ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।",
          ),
      n === 51
        ? result(
            fraction(v.populationStandardDeviation, v.mean) + times + "100",
            (100 * v.populationStandardDeviation) / v.mean,
          )
        : result(
            fraction(`${a}-${b}`, `${a}+${b}`) + times + "100",
            (100 * (a - b)) / (a + b),
          ),
    );
  }

  if (n >= 52 && n <= 57) {
    const central = n >= 55,
      m = central ? average(data) : 0,
      order = v.order;
    const label = t(
      ["second", "third", "fourth"][order - 2]!,
      ["दूसरा", "तीसरा", "चौथा"][order - 2]!,
      ["ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ"][order - 2]!,
    );
    stem = central
      ? t(
          `Find the ${label} central moment of the population ${list}.`,
          `समष्टि ${list} का ${label} केंद्रीय आघूर्ण ज्ञात कीजिए।`,
          `ਦਿੱਤੇ ਮੁੱਲਾਂ ${list} ਨੂੰ ਪੂਰੀ ਸਮੂਹਿਕ ਵੰਡ ਮੰਨ ਕੇ ${label} ਕੇਂਦਰੀ ਆਘੂਰਨ ਪਤਾ ਕਰੋ।`,
        )
      : t(
          `Find the ${label} moment about the origin for ${list}.`,
          `${list} का मूल बिंदु के सापेक्ष ${label} आघूर्ण ज्ञात कीजिए।`,
          `${list} ਦਾ ਮੂਲ ਬਿੰਦੂ ਦੇ ਸਾਪੇਖ ${label} ਆਘੂਰਨ ਪਤਾ ਕਰੋ।`,
        );
    const powers = data.map((x) => (x - m) ** order);
    teach(
      central
        ? t(
            "Subtract the mean from each value. Raise these differences to the required power and take the average.",
            "हर मान में से माध्य घटाएँ। फिर अंतरों की दी गई घात लेकर उनका औसत निकालें।",
            "ਹਰ ਮੁੱਲ ਵਿੱਚੋਂ ਔਸਤ ਘਟਾਓ। ਫਿਰ ਫ਼ਰਕਾਂ ਦੀ ਦਿੱਤੀ ਘਾਤ ਲੈ ਕੇ ਔਸਤ ਕੱਢੋ।",
          )
        : t(
            "Raise each value to the given power before taking the average.",
            "पहले हर मान की दी गई घात लें। फिर औसत निकालें।",
            "ਪਹਿਲਾਂ ਹਰ ਮੁੱਲ ਦੀ ਦਿੱਤੀ ਘਾਤ ਲਓ। ਫਿਰ ਔਸਤ ਕੱਢੋ।",
          ),
      ...(central
        ? [
            `${mean} = ${fmt(m)},  x − μ = ${data.map((x) => fmt(x - m)).join(", ")}`,
          ]
        : []),
      math(
        `${data.map((x) => `(${fmt(x - m)})^${order}`).join("+")}=${fmt(sum(powers))}`,
      ),
      ratio(sum(powers), data.length),
    );
  }
  if (n === 61) {
    const y = `Y = ${v.multiplier}X ${v.shift < 0 ? "−" : "+"} ${Math.abs(v.shift)}`;
    const given = `μ${sub(v.order)}(X) = ${v.centralMoment}`,
      target = `μ${sub(v.order)}(Y)`;
    stem = t(
      `Given the central moment ${given} and ${y}, find ${target}.`,
      `केंद्रीय आघूर्ण ${given} है और ${y} है। ${target} ज्ञात कीजिए।`,
      `ਕੇਂਦਰੀ ਆਘੂਰਨ ${given} ਹੈ ਅਤੇ ${y} ਹੈ। ${target} ਪਤਾ ਕਰੋ।`,
    );
    teach(
      t(
        "The constant shifts each value and the mean equally. Only the multiplier affects the differences from the mean.",
        "स्थिर पद से हर मान और माध्य बराबर बदलते हैं। इसलिए अंतर पर केवल गुणक का असर पड़ता है।",
        "ਸਥਿਰ ਅੰਕ ਨਾਲ ਹਰ ਮੁੱਲ ਅਤੇ ਔਸਤ ਇੱਕੋ ਜਿੰਨੇ ਬਦਲਦੇ ਹਨ। ਇਸ ਲਈ ਫ਼ਰਕ ਉੱਤੇ ਸਿਰਫ਼ ਗੁਣਕ ਦਾ ਅਸਰ ਪੈਂਦਾ ਹੈ।",
      ),
      result(
        `(${v.multiplier})^${v.order}${times}${v.centralMoment}`,
        v.multiplier ** v.order * v.centralMoment,
      ),
    );
  }
  if (n === 62 || n === 63)
    teach(
      n === 62
        ? t(
            "Square the third central moment and divide by the cube of the second.",
            "तीसरे केंद्रीय आघूर्ण के वर्ग को दूसरे के घन से भाग दें।",
            "ਤੀਜੇ ਕੇਂਦਰੀ ਆਘੂਰਨ ਦੇ ਵਰਗ ਨੂੰ ਦੂਜੇ ਦੇ ਘਣ ਨਾਲ ਭਾਗ ਦਿਓ।",
          )
        : t(
            "Divide the third central moment by the cube of the standard deviation.",
            "तीसरे केंद्रीय आघूर्ण को मानक विचलन के घन से भाग दें।",
            "ਤੀਜੇ ਕੇਂਦਰੀ ਆਘੂਰਨ ਨੂੰ ਮਿਆਰੀ ਵਿਚਲਨ ਦੇ ਘਣ ਨਾਲ ਭਾਗ ਦਿਓ।",
          ),
      n === 62
        ? result(
            `\\beta_1=${fraction(`(${v.mu3})^2`, `${v.mu2}^3`)}`,
            v.mu3 ** 2 / v.mu2 ** 3,
          )
        : result(
            `\\gamma_1=${fraction(v.mu3, `${v.mu2}^{3/2}`)}`,
            v.mu3 / v.mu2 ** 1.5,
          ),
    );
  if (n === 72)
    teach(
      t(
        "Divide the covariance by the product of the two standard deviations.",
        "सहप्रसरण को दोनों मानक विचलनों के गुणनफल से भाग दें।",
        "ਸਹਿ-ਵਿਚਰਨ ਨੂੰ ਦੋਹਾਂ ਮਿਆਰੀ ਵਿਚਲਨਾਂ ਦੇ ਗੁਣਨਫਲ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      result(
        "r=" + fraction(v.covariance, `${v.sdX}${times}${v.sdY}`),
        v.covariance / (v.sdX * v.sdY),
      ),
    );
  if ([71, 74, 75, 76].includes(n)) {
    const x: number[] = v.x,
      y: number[] = v.y,
      m = average(x),
      p = average(y),
      dx = x.map((z) => z - m),
      dy = y.map((z) => z - p),
      xy = sum(dx.map((z, i) => z * dy[i]!)),
      xx = sum(dx.map((z) => z * z)),
      yy = sum(dy.map((z) => z * z));
    const den =
      n === 71
        ? root(`${fmt(xx)}${times}${fmt(yy)}`)
        : n === 74
          ? x.length
          : n === 75
            ? fmt(xx)
            : fmt(yy);
    teach(
      t(
        "Subtract each column’s mean. Multiply the two differences in each row and add the products.",
        "हर स्तंभ के मानों में से उसी का माध्य घटाएँ। हर पंक्ति के दोनों अंतर गुणा करके सभी गुणनफल जोड़ें।",
        "ਹਰ ਕਾਲਮ ਦੇ ਮੁੱਲਾਂ ਵਿੱਚੋਂ ਉਸੇ ਦੀ ਔਸਤ ਘਟਾਓ। ਹਰ ਕਤਾਰ ਦੇ ਦੋਵੇਂ ਫ਼ਰਕ ਗੁਣਾ ਕਰ ਕੇ ਗੁਣਨਫਲ ਜੋੜੋ।",
      ),
      `x̄ = ${fmt(m)},  ȳ = ${fmt(p)}`,
      `x − x̄ = ${dx.map(fmt).join(", ")}`,
      `y − ȳ = ${dy.map(fmt).join(", ")}`,
      math(
        `S_{xy}=${fmt(xy)},\\quad S_{xx}=${fmt(xx)},\\quad S_{yy}=${fmt(yy)}`,
      ),
      result(
        fraction(fmt(xy), den),
        xy / (n === 71 ? Math.sqrt(xx * yy) : Number(den)),
      ),
    );
  }
  if (n === 84 || n === 85) {
    const { numerator: a, denominator: b } = v;
    if (n === 85)
      stem = t(
        `Of ${b} bulbs tested, ${a} passed inspection. What is the observed probability of a bulb passing inspection?`,
        `जाँचे गए ${b} बल्बों में से ${a} सही पाए गए। इन आँकड़ों के अनुसार बल्ब के सही होने की प्रायिकता क्या है?`,
        `ਜਾਂਚੇ ਗਏ ${b} ਬਲਬਾਂ ਵਿੱਚੋਂ ${a} ਠੀਕ ਨਿਕਲੇ। ਇਨ੍ਹਾਂ ਅੰਕੜਿਆਂ ਅਨੁਸਾਰ ਬਲਬ ਦੇ ਠੀਕ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਕਿੰਨੀ ਹੈ?`,
      );
    teach(
      t(
        "Divide the favourable count by the total count.",
        "अनुकूल मामलों की संख्या को कुल संख्या से भाग दें।",
        "ਅਨੁਕੂਲ ਮਾਮਲਿਆਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਕੁੱਲ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      ratio(a, b),
    );
  }
  if (n === 88)
    teach(
      t(
        "Adding the two probabilities counts the overlap twice. Subtract it once.",
        "दोनों प्रायिकताएँ जोड़ने पर साझा भाग दो बार गिना जाता है। इसे एक बार घटाएँ।",
        "ਦੋਵੇਂ ਸੰਭਾਵਨਾਵਾਂ ਜੋੜਨ ਨਾਲ ਸਾਂਝਾ ਹਿੱਸਾ ਦੋ ਵਾਰ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਨੂੰ ਇੱਕ ਵਾਰ ਘਟਾਓ।",
      ),
      result(`P(A\\cup B)=${v.pA}+${v.pB}-${v.pAB}`, v.pA + v.pB - v.pAB),
    );
  if (n === 89)
    teach(
      t(
        "We know B occurred. Use the probability of B as the denominator.",
        "B घटित हो चुका है। इसलिए हर में B की प्रायिकता लें।",
        "B ਵਾਪਰ ਚੁੱਕਾ ਹੈ। ਇਸ ਲਈ ਹਰ ਵਿੱਚ B ਦੀ ਸੰਭਾਵਨਾ ਲਓ।",
      ),
      ratio(v.pAB, v.pB),
    );
  if (n === 90) {
    const p = Number(fmt(v.pGivenB * v.pB));
    teach(
      t(
        "Start with the probability of B. Multiply by the probability of A given B.",
        "पहले B की प्रायिकता लें। इसे B होने पर A की प्रायिकता से गुणा करें।",
        "ਪਹਿਲਾਂ B ਦੀ ਸੰਭਾਵਨਾ ਲਓ। ਇਸ ਨੂੰ B ਵਾਪਰਨ ’ਤੇ A ਦੀ ਸੰਭਾਵਨਾ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      ),
      math(`P(A\\cap B)=P(B)P(A\\mid B)=${v.pB}${times}${v.pGivenB}=${p}`),
      ...(p !== Number(answer) ? [math(`${p}\\approx ${answer}`)] : []),
    );
  }
  if (n >= 97 && n <= 99) {
    const w: number[] = v.weights,
      W = sum(w),
      m = sum(data.map((x, i) => x * w[i]!)) / W;
    const target = n === 97 ? "E(X)" : n === 98 ? "Var(X)" : "μ₃";
    stem =
      t(
        `The probabilities of X are proportional to the weights below. Find ${target}${n === 99 ? ", the third central moment" : ""}.`,
        `X की प्रायिकताएँ नीचे दिए भारों के समानुपाती हैं। ${n === 99 ? "तीसरा केंद्रीय आघूर्ण " : ""}${target} ज्ञात कीजिए।`,
        `X ਦੀਆਂ ਸੰਭਾਵਨਾਵਾਂ ਹੇਠਲੇ ਭਾਰਾਂ ਦੇ ਸਮਾਨੁਪਾਤੀ ਹਨ। ${n === 99 ? "ਤੀਜਾ ਕੇਂਦਰੀ ਆਘੂਰਨ " : ""}${target} ਪਤਾ ਕਰੋ।`,
      ) +
      table(
        "X",
        t("Weight", "भार", "ਭਾਰ"),
        data.map((x, i) => [x, w[i]!]),
      );
    const order = n - 96;
    const expr = data.map((x, i) => `${w[i]}(${x})`).join("+");
    teach(
      t(
        "Each probability is its weight divided by the sum of the weights.",
        "हर भार को कुल भार से भाग देने पर उसकी प्रायिकता मिलेगी।",
        "ਹਰ ਭਾਰ ਨੂੰ ਕੁੱਲ ਭਾਰ ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਉਸ ਦੀ ਸੰਭਾਵਨਾ ਮਿਲੇਗੀ।",
      ),
      `Σw = ${w.join(" + ")} = ${W}`,
      n === 97
        ? result("E(X)=" + fraction(expr, W), m)
        : math("E(X)=" + fraction(expr, W) + "=" + fraction(fmt(m * W), W)),
      ...(n === 97
        ? []
        : [
            result(
              fraction(`\\sum w(x-\\mu)^${order}`, W) +
                "=" +
                fraction(
                  fmt(sum(data.map((x, i) => w[i]! * (x - m) ** order))),
                  W,
                ),
              sum(data.map((x, i) => w[i]! * (x - m) ** order)) / W,
            ),
          ]),
    );
  }
  if (n >= 107 && n <= 110) {
    const [a, b, c, d] = v.cells,
      N = a + b + c + d;
    const target = ["P(X = 0)", "P(Y = 0 | X = 0)", "", "Cov(X,Y)"][n - 107];
    stem =
      (n === 109
        ? t(
            "Are X and Y independent?",
            "क्या X और Y स्वतंत्र हैं?",
            "ਕੀ X ਅਤੇ Y ਸੁਤੰਤਰ ਹਨ?",
          )
        : t(
            `Find ${target} from the joint frequencies below.`,
            `नीचे दी गई संयुक्त बारंबारताओं से ${target} ज्ञात कीजिए।`,
            `ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਸਾਂਝੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ਤੋਂ ${target} ਪਤਾ ਕਰੋ।`,
          )) +
      `\n\n| X | Y = 0 | Y = 1 |\n|---:|---:|---:|\n| 0 | ${a} | ${b} |\n| 1 | ${c} | ${d} |`;
    if (n === 107)
      teach(
        t(
          "Add the counts in the first row and divide by the grand total.",
          "पहली पंक्ति के दोनों मान जोड़कर कुल संख्या से भाग दें।",
          "ਪਹਿਲੀ ਕਤਾਰ ਦੇ ਦੋਵੇਂ ਮੁੱਲ ਜੋੜ ਕੇ ਕੁੱਲ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।",
        ),
        ratio(a + b, N),
      );
    if (n === 108)
      teach(
        t(
          "Use only the first row because X is known to be 0.",
          "X का मान 0 दिया है, इसलिए केवल पहली पंक्ति लें।",
          "X ਦਾ ਮੁੱਲ 0 ਦਿੱਤਾ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਪਹਿਲੀ ਕਤਾਰ ਲਓ।",
        ),
        result(fraction(a, `${a}+${b}`), a / (a + b)),
      );
    if (n === 109)
      teach(
        t(
          "For independence in a two-by-two table, the two diagonal products must be equal.",
          "दो पंक्तियों और दो स्तंभों वाली सारणी में स्वतंत्रता के लिए दोनों विकर्णों के गुणनफल बराबर होने चाहिए।",
          "ਦੋ ਕਤਾਰਾਂ ਤੇ ਦੋ ਕਾਲਮਾਂ ਵਾਲੀ ਸਾਰਣੀ ਵਿੱਚ ਸੁਤੰਤਰਤਾ ਲਈ ਦੋਹਾਂ ਵਿਕਰਨਾਂ ਦੇ ਗੁਣਨਫਲ ਬਰਾਬਰ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ।",
        ),
        `${a} × ${d} = ${a * d},  ${b} × ${c} = ${b * c}`,
        answer,
      );
  }

  if (n === 104) {
    const m = t("mean", "माध्य", "ਔਸਤ"),
      variance = t("variance", "प्रसरण", "ਵਿਚਰਨ"),
      [given, target] = v.output === "mean" ? [variance, m] : [m, variance];
    stem = t(
      `A Poisson random variable has ${given} ${v.lambda}. What is its ${target}?`,
      `प्वासों वितरण का ${given} ${v.lambda} है। इसका ${target} क्या है?`,
      `ਪੋਆਸੋਂ ਵੰਡ ਦਾ ${given} ${v.lambda} ਹੈ। ਇਸ ਦਾ ${target} ਕਿੰਨਾ ਹੈ?`,
    );
    teach(
      t(
        "For a Poisson distribution the mean and variance are equal.",
        "प्वासों वितरण में माध्य और प्रसरण बराबर होते हैं।",
        "ਪੋਆਸੋਂ ਵੰਡ ਵਿੱਚ ਔਸਤ ਅਤੇ ਵਿਚਰਨ ਬਰਾਬਰ ਹੁੰਦੇ ਹਨ।",
      ),
      math(`E(X)=\\operatorname{Var}(X)=\\lambda=${v.lambda}`),
    );
  }
  if (n === 114)
    teach(
      t(
        "Each unit has the same chance of being selected. Divide the sample size by the population size.",
        "हर इकाई के चुने जाने की संभावना समान है। नमूने के आकार को कुल इकाइयों की संख्या से भाग दें।",
        "ਹਰ ਇਕਾਈ ਦੇ ਚੁਣੇ ਜਾਣ ਦੀ ਸੰਭਾਵਨਾ ਬਰਾਬਰ ਹੈ। ਨਮੂਨੇ ਦੇ ਆਕਾਰ ਨੂੰ ਕੁੱਲ ਇਕਾਈਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      ratio(v.a, v.b),
    );
  if (n === 115) {
    stem = t(
      `A survey selects ${v.n} households from ${v.N} by proportional allocation. A village has ${v.Nh} of these households. What is its share of the sample before rounding to a whole number?`,
      `एक सर्वेक्षण में ${v.N} परिवारों में से ${v.n} परिवारों का चयन समानुपाती आवंटन से होना है। एक गाँव में ${v.Nh} परिवार हैं। पूर्ण संख्या में बदलने से पहले नमूने में गाँव का हिस्सा कितना है?`,
      `ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ ${v.N} ਪਰਿਵਾਰਾਂ ਵਿੱਚੋਂ ${v.n} ਪਰਿਵਾਰ ਅਨੁਪਾਤ ਅਨੁਸਾਰ ਚੁਣਨੇ ਹਨ। ਇੱਕ ਪਿੰਡ ਵਿੱਚ ${v.Nh} ਪਰਿਵਾਰ ਹਨ। ਪੂਰਨ ਅੰਕ ਵਿੱਚ ਬਦਲਣ ਤੋਂ ਪਹਿਲਾਂ ਨਮੂਨੇ ਵਿੱਚ ਪਿੰਡ ਦਾ ਹਿੱਸਾ ਕਿੰਨਾ ਹੈ?`,
    );
    teach(
      t(
        "The village gets the same share of the sample as its share of all households.",
        "कुल परिवारों में गाँव का जितना हिस्सा है, उतना ही हिस्सा नमूने में होगा।",
        "ਕੁੱਲ ਪਰਿਵਾਰਾਂ ਵਿੱਚ ਪਿੰਡ ਦਾ ਜਿੰਨਾ ਹਿੱਸਾ ਹੈ, ਓਨਾ ਹੀ ਨਮੂਨੇ ਵਿੱਚ ਹੋਵੇਗਾ।",
      ),
      result(`${v.n}${times}${fraction(v.Nh, v.N)}`, (v.n * v.Nh) / v.N),
    );
  }
  if (n === 122 || n === 136 || n === 137) {
    const sd = v.sigma ?? v.s,
      se = sd / Math.sqrt(v.n);
    teach(
      t(
        "For the standard error of the mean, divide the standard deviation by the square root of the sample size.",
        "माध्य की मानक त्रुटि के लिए मानक विचलन को नमूने के आकार के वर्गमूल से भाग दें।",
        "ਔਸਤ ਦੀ ਮਿਆਰੀ ਗ਼ਲਤੀ ਲਈ ਮਿਆਰੀ ਵਿਚਲਨ ਨੂੰ ਨਮੂਨੇ ਦੇ ਆਕਾਰ ਦੇ ਵਰਗਮੂਲ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      n === 122
        ? result(fraction(sd, root(v.n)), se)
        : math(`SE=${fraction(sd, root(v.n))}=${fmt(se)}`),
      ...(n === 122
        ? []
        : [
            result(
              `${n === 136 ? "z" : "t"}=${fraction(`${v.xbar}-${v.mu0}`, fmt(se))}`,
              (v.xbar - v.mu0) / se,
            ),
          ]),
    );
  }
  if (n === 123) {
    stem = t(
      `For a population with standard deviation ${v.sigma}, find the minimum sample size for a margin of error of at most ${v.error}. Use z = ${v.z}.`,
      `समष्टि का मानक विचलन ${v.sigma} है। त्रुटि सीमा अधिकतम ${v.error} रखने के लिए नमूने का न्यूनतम आकार कितना होगा? z = ${v.z} लें।`,
      `ਮਿਆਰੀ ਵਿਚਲਨ ${v.sigma} ਹੈ। ਗ਼ਲਤੀ ਦੀ ਹੱਦ ਵੱਧ ਤੋਂ ਵੱਧ ${v.error} ਰੱਖਣ ਲਈ ਨਮੂਨੇ ਦਾ ਘੱਟੋ-ਘੱਟ ਆਕਾਰ ਕਿੰਨਾ ਹੋਵੇਗਾ? z = ${v.z} ਲਓ।`,
    );
    teach(
      t(
        "Round up if the result is fractional. A smaller sample would exceed the allowed error.",
        "दशमलव आने पर अगला बड़ा पूर्णांक लें। छोटा नमूना लेने पर त्रुटि सीमा से बढ़ जाएगी।",
        "ਦਸ਼ਮਲਵ ਆਵੇ ਤਾਂ ਅਗਲਾ ਵੱਡਾ ਪੂਰਨ ਅੰਕ ਲਓ। ਛੋਟਾ ਨਮੂਨਾ ਲੈਣ ਨਾਲ ਗ਼ਲਤੀ ਹੱਦ ਤੋਂ ਵਧ ਜਾਵੇਗੀ।",
      ),
      math(
        `n\\geq\\left(${fraction("z\\sigma", "E")}\\right)^2=\\left(${fraction(`${v.z}${times}${v.sigma}`, v.error)}\\right)^2=${fraction((v.z * v.sigma) ** 2, v.error ** 2)}`,
      ),
      `n = ${answer}`,
    );
  }
  if (n === 127 || n === 128)
    teach(
      t(
        "Code a success as 1 and a failure as 0. For Bernoulli trials the estimated probability is the proportion of successes.",
        "सफलता को 1 और असफलता को 0 मानें। सफलता की अनुमानित प्रायिकता सफल प्रयासों का अनुपात है।",
        "ਸਫਲਤਾ ਨੂੰ 1 ਅਤੇ ਅਸਫਲਤਾ ਨੂੰ 0 ਮੰਨੋ। ਸਫਲਤਾ ਦੀ ਅਨੁਮਾਨਿਤ ਸੰਭਾਵਨਾ ਸਫਲ ਕੋਸ਼ਿਸ਼ਾਂ ਦਾ ਅਨੁਪਾਤ ਹੈ।",
      ),
      ratio(v.successes, v.n),
    );
  if (n === 143 && v.output === "between")
    teach(
      t(
        "Subtract the variation within groups from the total variation.",
        "कुल परिवर्तन में से समूहों के अंदर का परिवर्तन घटाएँ।",
        "ਕੁੱਲ ਬਦਲਾਅ ਵਿੱਚੋਂ ਸਮੂਹਾਂ ਦੇ ਅੰਦਰਲਾ ਬਦਲਾਅ ਘਟਾਓ।",
      ),
      math(`SS_B=SS_T-SS_W=${v.total}-${v.within}=${answer}`),
    );
  if (n === 146)
    teach(
      t(
        "The mean square is the sum of squares per degree of freedom.",
        "वर्गों के योग को स्वतंत्रता की कोटियों की संख्या से भाग दें।",
        "ਵਰਗਾਂ ਦੇ ਜੋੜ ਨੂੰ ਆਜ਼ਾਦੀ ਦੀਆਂ ਡਿਗਰੀਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      ratio(v.ss, v.df),
    );
  if (n === 147 || n === 148) {
    const one = n === 148;
    const b = one ? v.ssBetween / (v.k - 1) : v.msBetween,
      w = one ? v.ssWithin / (v.N - v.k) : v.msWithin;
    teach(
      t(
        "Divide the mean square between groups by the mean square within groups.",
        "समूहों के बीच के माध्य वर्ग को समूहों के अंदर के माध्य वर्ग से भाग दें।",
        "ਸਮੂਹਾਂ ਵਿਚਕਾਰਲੇ ਔਸਤ ਵਰਗ ਨੂੰ ਸਮੂਹਾਂ ਦੇ ਅੰਦਰਲੇ ਔਸਤ ਵਰਗ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      ...(one
        ? [
            math(
              `MS_B=${fraction(v.ssBetween, v.k - 1)},\\quad MS_W=${fraction(v.ssWithin, v.N - v.k)}`,
            ),
          ]
        : []),
      result(
        "F=" +
          fraction(
            one ? fraction(v.ssBetween, v.k - 1) : b,
            one ? fraction(v.ssWithin, v.N - v.k) : w,
          ),
        b / w,
      ),
    );
  }
  if (n === 159) {
    const m = v.answer;
    const vals = alternate
      ? [m - 5, m - 2, m + 3, m - 1, m + 6]
      : [m - 3, m + 1, m + 2];
    const idx = alternate ? 2 : 1;
    stem = t(
      `A mill produced ${vals.join(", ")} tonnes in consecutive years starting in 2019. Find the three-year moving average centred on ${2019 + idx}.`,
      `एक मिल का 2019 से लगातार वर्षों का उत्पादन क्रमशः ${vals.join(", ")} टन था। वर्ष ${2019 + idx} को केंद्र मानकर तीन वर्षों का चल औसत ज्ञात कीजिए।`,
      `ਇੱਕ ਮਿੱਲ ਦਾ 2019 ਤੋਂ ਲਗਾਤਾਰ ਸਾਲਾਂ ਦਾ ਉਤਪਾਦਨ ਕ੍ਰਮਵਾਰ ${vals.join(", ")} ਟਨ ਸੀ। ਸਾਲ ${2019 + idx} ਨੂੰ ਕੇਂਦਰ ਮੰਨ ਕੇ ਤਿੰਨ ਸਾਲਾਂ ਦੀ ਚਲਦੀ ਔਸਤ ਕੱਢੋ।`,
    );
    teach(
      t(
        "Use the selected year and the year on either side of it.",
        "दिए गए वर्ष के साथ उससे पिछला और अगला वर्ष लें।",
        "ਦਿੱਤੇ ਸਾਲ ਦੇ ਨਾਲ ਉਸ ਤੋਂ ਪਿਛਲਾ ਅਤੇ ਅਗਲਾ ਸਾਲ ਲਓ।",
      ),
      result(fraction(vals.slice(idx - 1, idx + 2).join("+"), 3), m),
    );
  }
  if (n === 164) {
    const [base, current] = stem.match(/\d+(?:\.\d+)?/g)?.map(Number) ?? [];
    if (base && current && Math.abs((100 * current) / base - v.answer) < 1e-6) {
      if (alternate) {
        const prices = (x: number) => [
          Math.floor(x / 5),
          Math.floor(x / 3),
          x - Math.floor(x / 5) - Math.floor(x / 3),
        ];
        stem =
          t(
            "Find the simple aggregative price index for the three items. Prices are in rupees.",
            "तीन वस्तुओं का सरल समूही मूल्य सूचकांक ज्ञात कीजिए। कीमतें रुपये में हैं।",
            "ਤਿੰਨ ਵਸਤਾਂ ਦਾ ਸਰਲ ਸਮੂਹਿਕ ਕੀਮਤ ਸੂਚਕ ਅੰਕ ਪਤਾ ਕਰੋ। ਕੀਮਤਾਂ ਰੁਪਿਆਂ ਵਿੱਚ ਹਨ।",
          ) +
          table(
            t("Base year", "आधार वर्ष", "ਆਧਾਰ ਸਾਲ"),
            t("Current year", "चालू वर्ष", "ਮੌਜੂਦਾ ਸਾਲ"),
            prices(base).map((b, i) => [b, prices(current)[i]!]),
          );
      }
      teach(
        t(
          "Add the prices for each year separately. Compare the current total with the base total.",
          "दोनों वर्षों की कीमतें अलग-अलग जोड़ें। चालू वर्ष के योग की तुलना आधार वर्ष के योग से करें।",
          "ਦੋਹਾਂ ਸਾਲਾਂ ਦੀਆਂ ਕੀਮਤਾਂ ਵੱਖ-ਵੱਖ ਜੋੜੋ। ਮੌਜੂਦਾ ਸਾਲ ਦੇ ਜੋੜ ਦੀ ਤੁਲਨਾ ਆਧਾਰ ਸਾਲ ਦੇ ਜੋੜ ਨਾਲ ਕਰੋ।",
        ),
        result(
          `${fraction("\\sum p_1", "\\sum p_0")}${times}100=${fraction(current, base)}${times}100`,
          (100 * current) / base,
        ),
      );
    }
  }
  if (n === 168) {
    const [a, b] = alternate ? [100, 150] : [120, 125];
    stem = t(
      `The Laspeyres and Paasche price indices are ${a} and ${b}, respectively. Find Fisher’s ideal price index.`,
      `लास्पेयर्स और पाशे के मूल्य सूचकांक क्रमशः ${a} और ${b} हैं। फिशर का आदर्श मूल्य सूचकांक ज्ञात कीजिए।`,
      `ਲਾਸਪੇਅਰਸ ਅਤੇ ਪਾਸ਼ੇ ਦੇ ਕੀਮਤ ਸੂਚਕ ਅੰਕ ਕ੍ਰਮਵਾਰ ${a} ਅਤੇ ${b} ਹਨ। ਫਿਸ਼ਰ ਦਾ ਆਦਰਸ਼ ਕੀਮਤ ਸੂਚਕ ਅੰਕ ਪਤਾ ਕਰੋ।`,
    );
    teach(
      t(
        "Fisher’s index is the geometric mean. Multiply the two indices and take the square root.",
        "फिशर का सूचकांक गुणोत्तर माध्य है। दोनों सूचकांकों के गुणनफल का वर्गमूल लें।",
        "ਫਿਸ਼ਰ ਦਾ ਸੂਚਕ ਅੰਕ ਗੁਣੋਤਰ ਔਸਤ ਹੈ। ਦੋਹਾਂ ਸੂਚਕ ਅੰਕਾਂ ਦੇ ਗੁਣਨਫਲ ਦਾ ਵਰਗਮੂਲ ਲਓ।",
      ),
      result(`F=${root("LP")}=${root(`${a}${times}${b}`)}`, Math.sqrt(a * b)),
    );
  }

  if (n === 103) {
    const { lambda: l, k } = v;
    teach(
      t(
        "Use the Poisson probability for exactly this count. The factorial divides the whole product.",
        "ठीक इतनी घटनाओं के लिए प्वासों का सूत्र लगाएँ। पूरे गुणनफल को फैक्टोरियल से भाग दें।",
        "ਠੀਕ ਇੰਨੀਆਂ ਘਟਨਾਵਾਂ ਲਈ ਪੋਆਸੋਂ ਦਾ ਫ਼ਾਰਮੂਲਾ ਲਗਾਓ। ਪੂਰੇ ਗੁਣਨਫਲ ਨੂੰ ਫੈਕਟੋਰੀਅਲ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      math(
        `P(X=${k})=${fraction(`e^{-${l}}(${l})^${k}`, `${k}!`)}\\approx ${answer}`,
      ),
    );
  }
  if (n === 33) {
    const counts = stem.match(/\d+/g)?.slice(0, 3).map(Number) ?? [];
    if (counts.length === 3 && sum(counts) === Number(answer)) {
      stem = t(
        `Three classes have frequencies ${counts.join(", ")}. How many observations are recorded in the table?`,
        `तीन वर्गों की बारंबारताएँ ${counts.join(", ")} हैं। सारणी में कुल कितने प्रेक्षण दर्ज हैं?`,
        `ਤਿੰਨ ਵਰਗਾਂ ਦੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ${counts.join(", ")} ਹਨ। ਸਾਰਣੀ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਮੁੱਲ ਦਰਜ ਹਨ?`,
      );
      teach(
        t(
          "Each observation belongs to one class. Add the three frequencies.",
          "हर प्रेक्षण एक ही वर्ग में आता है। तीनों बारंबारताएँ जोड़ें।",
          "ਹਰ ਮੁੱਲ ਇੱਕੋ ਵਰਗ ਵਿੱਚ ਆਉਂਦਾ ਹੈ। ਤਿੰਨੇ ਬਾਰੰਬਾਰਤਾਵਾਂ ਜੋੜੋ।",
        ),
        `${counts.join(" + ")} = ${answer}`,
      );
    }
  }
  if (n === 9 || n === 10) {
    const m = average(data),
      sd = Number(fmt(Math.sqrt(average(data.map((x) => (x - m) ** 2)))));
    const op =
      n === 9
        ? `x ${v.additiveConstant < 0 ? "−" : "+"} ${Math.abs(v.additiveConstant)}`
        : `${v.multiplier}x`;
    stem = t(
      `The population standard deviation of X is ${sd}. Each value x is replaced by ${op}. Find the new standard deviation.`,
      `X का मानक विचलन ${sd} है। हर मान x की जगह ${op} रखने पर नया मानक विचलन क्या होगा?`,
      `X ਦਾ ਮਿਆਰੀ ਵਿਚਲਨ ${sd} ਹੈ। ਹਰ ਮੁੱਲ x ਦੀ ਥਾਂ ${op} ਰੱਖਣ ਨਾਲ ਨਵਾਂ ਮਿਆਰੀ ਵਿਚਲਨ ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
    );
    teach(
      n === 9
        ? t(
            "The mean moves by the same amount as each value. Distances from the mean stay the same.",
            "माध्य और हर मान में समान बदलाव हुआ। इसलिए माध्य से दूरी नहीं बदली।",
            "ਔਸਤ ਤੇ ਹਰ ਮੁੱਲ ਵਿੱਚ ਇੱਕੋ ਜਿੰਨੀ ਤਬਦੀਲੀ ਆਈ। ਇਸ ਲਈ ਔਸਤ ਤੋਂ ਦੂਰੀ ਉਹੀ ਰਹੀ।",
          )
        : t(
            "Every distance from the mean changes by the same factor. A distance is always non-negative.",
            "माध्य से हर दूरी उसी गुणक के अनुसार बदलती है। दूरी ऋणात्मक नहीं हो सकती।",
            "ਔਸਤ ਤੋਂ ਹਰ ਦੂਰੀ ਉਸੇ ਗੁਣਕ ਅਨੁਸਾਰ ਬਦਲਦੀ ਹੈ। ਦੂਰੀ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੋ ਸਕਦੀ।",
          ),
      n === 9
        ? math(`\\sigma=${sd}`)
        : result(`|${v.multiplier}|${times}${sd}`, Math.abs(v.multiplier) * sd),
    );
  }
  if (n === 87) {
    stem = t(
      `Events A and B cannot occur together. If P(A) = ${v.pA} and P(B) = ${v.pB}, find P(A ∪ B).`,
      `घटनाएँ A और B एक साथ नहीं हो सकतीं। यदि P(A) = ${v.pA} और P(B) = ${v.pB} हैं, तो P(A ∪ B) ज्ञात कीजिए।`,
      `ਘਟਨਾਵਾਂ A ਅਤੇ B ਇਕੱਠੀਆਂ ਨਹੀਂ ਵਾਪਰ ਸਕਦੀਆਂ। ਜੇ P(A) = ${v.pA} ਅਤੇ P(B) = ${v.pB} ਹਨ ਤਾਂ P(A ∪ B) ਪਤਾ ਕਰੋ।`,
    );
    teach(
      t(
        "There is no overlap, so add the probabilities.",
        "कोई साझा परिणाम नहीं है। दोनों प्रायिकताएँ जोड़ें।",
        "ਕੋਈ ਸਾਂਝਾ ਨਤੀਜਾ ਨਹੀਂ ਹੈ। ਦੋਵੇਂ ਸੰਭਾਵਨਾਵਾਂ ਜੋੜੋ।",
      ),
      result(`${v.pA}+${v.pB}`, v.pA + v.pB),
    );
  }
  if (n === 96)
    teach(
      t(
        "Add all the weights. The required probability is the selected weight’s share of this total.",
        "सभी भार जोड़ें। फिर संबंधित भार को इस योग से भाग दें।",
        "ਸਾਰੇ ਭਾਰ ਜੋੜੋ। ਫਿਰ ਸੰਬੰਧਿਤ ਭਾਰ ਨੂੰ ਇਸ ਜੋੜ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      `${v.weights.join(" + ")} = ${sum(v.weights)}`,
      ratio(v.weights[v.selected], sum(v.weights)),
    );
  if (n === 101) {
    const { n: trials, k, p } = v;
    const factorial = (x: number): number =>
      x <= 1 ? 1 : x * factorial(x - 1);
    const ways = factorial(trials) / factorial(k) / factorial(trials - k);
    teach(
      t(
        "Choose which trials succeed. Each of these arrangements has the same probability.",
        "पहले चुनें कि किन प्रयासों में सफलता मिलेगी। हर ऐसे क्रम की प्रायिकता समान है।",
        "ਪਹਿਲਾਂ ਚੁਣੋ ਕਿ ਕਿਹੜੀਆਂ ਕੋਸ਼ਿਸ਼ਾਂ ਸਫਲ ਹੋਣਗੀਆਂ। ਹਰ ਅਜਿਹੇ ਕ੍ਰਮ ਦੀ ਸੰਭਾਵਨਾ ਇੱਕੋ ਹੈ।",
      ),
      math(
        `{}^{${trials}}C_{${k}}=${fraction(trials + "!", `${k}!${trials - k}!`)}=${ways}`,
      ),
      result(
        `${ways}(${p})^{${k}}(${fmt(1 - p)})^{${trials - k}}`,
        ways * p ** k * (1 - p) ** (trials - k),
      ),
    );
  }
  if (n === 105)
    teach(
      t(
        "Subtract the mean to find the difference, then count how many standard deviations it represents.",
        "पहले मान में से माध्य घटाएँ। फिर देखें कि यह अंतर कितने मानक विचलनों के बराबर है।",
        "ਪਹਿਲਾਂ ਮੁੱਲ ਵਿੱਚੋਂ ਔਸਤ ਘਟਾਓ। ਫਿਰ ਵੇਖੋ ਇਹ ਫ਼ਰਕ ਕਿੰਨੇ ਮਿਆਰੀ ਵਿਚਲਨਾਂ ਦੇ ਬਰਾਬਰ ਹੈ।",
      ),
      result("z=" + fraction(`${v.x}-${v.mean}`, v.sd), (v.x - v.mean) / v.sd),
    );
  if (n === 117)
    teach(
      t(
        "Divide the length of the list by the number of units to be selected.",
        "सूची की कुल इकाइयों को चुनी जाने वाली इकाइयों की संख्या से भाग दें।",
        "ਸੂਚੀ ਦੀਆਂ ਕੁੱਲ ਇਕਾਈਆਂ ਨੂੰ ਚੁਣੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਇਕਾਈਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      ratio(v.N, v.n),
    );
  if (n === 144 || n === 145) {
    const within = v.output === "within",
      between = v.output === "between";
    teach(
      within
        ? t(
            "Each group uses one degree of freedom to estimate its mean. Subtract the number of groups.",
            "हर समूह का माध्य निकालने में एक स्वतंत्रता कोटि लगती है। कुल संख्या से समूहों की संख्या घटाएँ।",
            "ਹਰ ਸਮੂਹ ਦੀ ਔਸਤ ਕੱਢਣ ਲਈ ਇੱਕ ਡਿਗਰੀ ਵਰਤੀ ਜਾਂਦੀ ਹੈ। ਕੁੱਲ ਗਿਣਤੀ ਵਿੱਚੋਂ ਸਮੂਹਾਂ ਦੀ ਗਿਣਤੀ ਘਟਾਓ।",
          )
        : between
          ? t(
              "Compare the group means with the overall mean. This leaves one fewer degree of freedom than the number of groups.",
              "समूहों के माध्यों की तुलना कुल माध्य से होती है। समूहों की संख्या में से 1 घटाएँ।",
              "ਸਮੂਹਾਂ ਦੀਆਂ ਔਸਤਾਂ ਦੀ ਤੁਲਨਾ ਕੁੱਲ ਔਸਤ ਨਾਲ ਹੁੰਦੀ ਹੈ। ਸਮੂਹਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚੋਂ 1 ਘਟਾਓ।",
            )
          : t(
              "For the total, subtract 1 from the number of observations.",
              "कुल स्वतंत्रता कोटियों के लिए प्रेक्षणों की संख्या में से 1 घटाएँ।",
              "ਕੁੱਲ ਡਿਗਰੀਆਂ ਲਈ ਮੁੱਲਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚੋਂ 1 ਘਟਾਓ।",
            ),
      `${between ? v.k : v.N} − ${within ? v.k : 1} = ${answer}`,
    );
  }
  if (n === 191) {
    const first = data.slice(0, 4),
      last = data.slice(1),
      a = average(first),
      b = average(last);
    teach(
      t(
        "Each four-quarter average falls between quarters. Average the two results to centre them on the middle quarter.",
        "चार तिमाहियों का औसत दो तिमाहियों के बीच आता है। बीच की तिमाही के लिए दोनों औसतों का औसत लें।",
        "ਚਾਰ ਤਿਮਾਹੀਆਂ ਦੀ ਔਸਤ ਦੋ ਤਿਮਾਹੀਆਂ ਵਿਚਕਾਰ ਆਉਂਦੀ ਹੈ। ਵਿਚਕਾਰਲੀ ਤਿਮਾਹੀ ਲਈ ਦੋਹਾਂ ਔਸਤਾਂ ਦੀ ਔਸਤ ਲਓ।",
      ),
      math(
        `${fraction(first.join("+"), 4)}=${a},\\quad ${fraction(last.join("+"), 4)}=${b}`,
      ),
      result(fraction(`${a}+${b}`, 2), (a + b) / 2),
    );
  }
  if (n === 195)
    teach(
      t(
        "Multiply each price relative by its weight. Divide the sum of the products by the sum of the weights.",
        "हर मूल्य सापेक्ष को उसके भार से गुणा करें। गुणनफलों के योग को कुल भार से भाग दें।",
        "ਹਰ ਸਾਪੇਖ ਕੀਮਤ ਨੂੰ ਉਸ ਦੇ ਭਾਰ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਗੁਣਨਫਲਾਂ ਦੇ ਜੋੜ ਨੂੰ ਕੁੱਲ ਭਾਰ ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      result(
        fraction(
          v.relatives
            .map((x: number, i: number) => `${x}${times}${v.weights[i]}`)
            .join("+"),
          v.weights.join("+"),
        ),
        sum(v.relatives.map((x: number, i: number) => x * v.weights[i])) /
          sum(v.weights),
      ),
    );

  if (n === 181) {
    const facts = `n = ${v.n}, x̄ = ${v.xbar}, σ = ${v.sigma}, z = ${v.z}`;
    stem = t(
      `For a random sample, ${facts}. Find the 95% confidence interval for the population mean.`,
      `एक यादृच्छिक नमूने के लिए ${facts} हैं। समष्टि माध्य का 95% विश्वास अंतराल ज्ञात कीजिए।`,
      `ਇੱਕ ਬੇਤਰਤੀਬ ਨਮੂਨੇ ਲਈ ${facts} ਹਨ। ਸਮੁੱਚੀ ਆਬਾਦੀ ਦੀ ਔਸਤ ਲਈ 95% ਭਰੋਸਾ ਅੰਤਰਾਲ ਪਤਾ ਕਰੋ।`,
    );
    teach(
      t(
        "Find the margin of error. Subtract it from the sample mean for the lower limit and add it for the upper limit.",
        "पहले त्रुटि सीमा निकालें। नमूने के माध्य में से इसे घटाने पर निचली सीमा और जोड़ने पर ऊपरी सीमा मिलेगी।",
        "ਪਹਿਲਾਂ ਗ਼ਲਤੀ ਦੀ ਹੱਦ ਕੱਢੋ। ਨਮੂਨੇ ਦੀ ਔਸਤ ਵਿੱਚੋਂ ਇਸ ਨੂੰ ਘਟਾਉਣ ਨਾਲ ਹੇਠਲੀ ਤੇ ਜੋੜਨ ਨਾਲ ਉੱਪਰਲੀ ਹੱਦ ਮਿਲੇਗੀ।",
      ),
      math(
        `${v.z}${times}${fraction(v.sigma, root(v.n))}=${fmt((v.z * v.sigma) / Math.sqrt(v.n))}`,
      ),
      math(
        `${v.xbar}\\pm ${fmt((v.z * v.sigma) / Math.sqrt(v.n))}\\Rightarrow ${answer}`,
      ),
    );
  }
  if (n === 185) {
    const a = v.data.length,
      b = v.data[0].length;
    stem = t(
      `In a two-way ANOVA with replication, factors A and B have ${a} and ${b} levels respectively. How many degrees of freedom does their interaction have?`,
      `पुनरावृत्ति वाले द्विमार्गी ANOVA में कारक A और B के क्रमशः ${a} और ${b} स्तर हैं। दोनों की अंतःक्रिया की स्वतंत्रता कोटियों की संख्या कितनी है?`,
      `ਦੁਹਰਾਅ ਵਾਲੇ ਦੋ-ਕਾਰਕੀ ANOVA ਵਿੱਚ ਕਾਰਕ A ਅਤੇ B ਦੇ ਕ੍ਰਮਵਾਰ ${a} ਅਤੇ ${b} ਪੱਧਰ ਹਨ। ਦੋਹਾਂ ਦੀ ਆਪਸੀ ਕਿਰਿਆ ਲਈ ਆਜ਼ਾਦੀ ਦੀਆਂ ਕਿੰਨੀਆਂ ਡਿਗਰੀਆਂ ਹਨ?`,
    );
    teach(
      t(
        "Subtract one from each factor’s level count and multiply the two results.",
        "दोनों कारकों के स्तरों की संख्या में से अलग-अलग 1 घटाकर गुणा करें।",
        "ਦੋਹਾਂ ਕਾਰਕਾਂ ਦੇ ਪੱਧਰਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚੋਂ ਵੱਖ-ਵੱਖ 1 ਘਟਾ ਕੇ ਗੁਣਾ ਕਰੋ।",
      ),
      `(${a} − 1) × (${b} − 1) = ${answer}`,
    );
  }
  if (n === 186 || n === 187) {
    const cells: number[][][] = v.data;
    const grid =
      `\n\n| A | B₁ | B₂ |\n|---:|---:|---:|\n` +
      cells
        .map(
          (row, i) =>
            `| A${sub(i + 1)} | ${row.map((pair) => pair.join(", ")).join(" | ")} |`,
        )
        .join("\n");
    stem =
      (n === 186
        ? t(
            "Find the interaction sum of squares for the two-way ANOVA data below.",
            "नीचे दिए द्विमार्गी ANOVA के आँकड़ों से अंतःक्रिया का वर्ग योग ज्ञात कीजिए।",
            "ਹੇਠਾਂ ਦਿੱਤੇ ਦੋ-ਕਾਰਕੀ ANOVA ਦੇ ਅੰਕੜਿਆਂ ਤੋਂ ਆਪਸੀ ਕਿਰਿਆ ਲਈ ਵਰਗਾਂ ਦਾ ਜੋੜ ਪਤਾ ਕਰੋ।",
          )
        : t(
            "Find the F statistic for the interaction between A and B in the following two-way ANOVA.",
            "नीचे दिए द्विमार्गी ANOVA में A और B की अंतःक्रिया का F मान ज्ञात कीजिए।",
            "ਹੇਠਾਂ ਦਿੱਤੇ ਦੋ-ਕਾਰਕੀ ANOVA ਵਿੱਚ A ਤੇ B ਦੀ ਆਪਸੀ ਕਿਰਿਆ ਦਾ F ਮੁੱਲ ਪਤਾ ਕਰੋ।",
          )) + grid;
    const means = cells.flat().map(average),
      contrast = means[0]! - means[1]! - means[2]! + means[3]!;
    const ss = (contrast ** 2 * cells[0]![0]!.length) / 4,
      err = sum(
        cells
          .flat()
          .map((pair) => sum(pair.map((x) => (x - average(pair)) ** 2))),
      );
    teach(
      t(
        "Find each cell mean. Compare the change across the first row with the change across the second.",
        "पहले हर खाने का माध्य निकालें। दोनों पंक्तियों में माध्यों के अंतर की तुलना करें।",
        "ਪਹਿਲਾਂ ਹਰ ਖਾਨੇ ਦੀ ਔਸਤ ਕੱਢੋ। ਦੋਹਾਂ ਕਤਾਰਾਂ ਵਿੱਚ ਔਸਤਾਂ ਦੇ ਫ਼ਰਕ ਦੀ ਤੁਲਨਾ ਕਰੋ।",
      ),
      means.join(", "),
      `D = (${means[0]} − ${means[1]}) − (${means[2]} − ${means[3]}) = ${contrast}`,
      math(`SS_{AB}=${fraction("2D^2", 4)}=${ss}`),
      ...(n === 187
        ? [
            t(
              "For the error, add the squared differences from each cell mean.",
              "त्रुटि के लिए हर खाने के माध्य से विचलनों के वर्ग जोड़ें।",
              "ਗ਼ਲਤੀ ਲਈ ਹਰ ਖਾਨੇ ਦੀ ਔਸਤ ਤੋਂ ਫ਼ਰਕਾਂ ਦੇ ਵਰਗ ਜੋੜੋ।",
            ),
            math(`SS_E=${err},\\quad df_E=4,\\quad df_{AB}=1`),
            result(
              "F=" + fraction(fraction(ss, 1), fraction(err, 4)),
              ss / (err / 4),
            ),
          ]
        : []),
    );
  }
  if (n === 192) {
    stem = t(
      `The four quarterly seasonal indices are ${v.indices.join(", ")}. Adjust them to a total of 400. Find the adjusted index for quarter ${v.index + 1}.`,
      `चार तिमाहियों के मौसमी सूचकांक ${v.indices.join(", ")} हैं। इनका योग 400 करने पर तिमाही ${v.index + 1} का समायोजित सूचकांक क्या होगा?`,
      `ਚਾਰ ਤਿਮਾਹੀਆਂ ਦੇ ਮੌਸਮੀ ਸੂਚਕ ਅੰਕ ${v.indices.join(", ")} ਹਨ। ਇਨ੍ਹਾਂ ਦਾ ਜੋੜ 400 ਕਰਨ ’ਤੇ ਤਿਮਾਹੀ ${v.index + 1} ਦਾ ਸੋਧਿਆ ਸੂਚਕ ਅੰਕ ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
    );
    teach(
      t(
        "Scale all four indices by the same factor so their average becomes 100.",
        "चारों सूचकांकों को एक ही गुणक से गुणा करें ताकि उनका औसत 100 हो।",
        "ਚਾਰੇ ਸੂਚਕ ਅੰਕਾਂ ਨੂੰ ਇੱਕੋ ਗੁਣਕ ਨਾਲ ਗੁਣਾ ਕਰੋ ਤਾਂ ਜੋ ਔਸਤ 100 ਹੋ ਜਾਵੇ।",
      ),
      `${v.indices.join(" + ")} = ${sum(v.indices)}`,
      result(
        `${v.indices[v.index]}${times}${fraction(400, sum(v.indices))}`,
        (v.indices[v.index] * 400) / sum(v.indices),
      ),
    );
  }

  if (n === 141) {
    stem = t(
      "Four independent groups of students are taught by different methods. Which ANOVA should be used to compare their mean test scores?",
      "विद्यार्थियों के चार स्वतंत्र समूहों को अलग-अलग तरीकों से पढ़ाया गया। उनके औसत अंकों की तुलना के लिए कौन-सा ANOVA उपयुक्त है?",
      "ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਚਾਰ ਸੁਤੰਤਰ ਸਮੂਹਾਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਤਰੀਕਿਆਂ ਨਾਲ ਪੜ੍ਹਾਇਆ ਗਿਆ। ਉਨ੍ਹਾਂ ਦੇ ਔਸਤ ਅੰਕਾਂ ਦੀ ਤੁਲਨਾ ਲਈ ਕਿਹੜਾ ANOVA ਢੁੱਕਵਾਂ ਹੈ?",
    );
    teach(
      t(
        "Count what changes between groups. Only the teaching method changes. The four methods are four levels of one factor.",
        "देखें कि समूहों में क्या बदलता है। केवल पढ़ाने का तरीका बदलता है। चार तरीके एक ही कारक के चार स्तर हैं।",
        "ਵੇਖੋ ਕਿ ਸਮੂਹਾਂ ਵਿਚਕਾਰ ਕੀ ਬਦਲਦਾ ਹੈ। ਸਿਰਫ਼ ਪੜ੍ਹਾਉਣ ਦਾ ਤਰੀਕਾ ਬਦਲਦਾ ਹੈ। ਚਾਰ ਤਰੀਕੇ ਇੱਕੋ ਕਾਰਕ ਦੇ ਚਾਰ ਪੱਧਰ ਹਨ।",
      ),
      answer,
    );
  }
  if (n === 142) {
    stem = t(
      "A researcher groups test scores by teaching method and type of school. How many factors does this ANOVA have?",
      "एक शोधकर्ता परीक्षा के अंकों को पढ़ाने के तरीके और विद्यालय के प्रकार के अनुसार बाँटता है। इस ANOVA में कितने कारक हैं?",
      "ਇੱਕ ਖੋਜਕਾਰ ਪ੍ਰੀਖਿਆ ਦੇ ਅੰਕਾਂ ਨੂੰ ਪੜ੍ਹਾਉਣ ਦੇ ਤਰੀਕੇ ਅਤੇ ਸਕੂਲ ਦੀ ਕਿਸਮ ਅਨੁਸਾਰ ਵੰਡਦਾ ਹੈ। ਇਸ ANOVA ਵਿੱਚ ਕਿੰਨੇ ਕਾਰਕ ਹਨ?",
    );
    teach(
      t(
        "Marks are the outcome. Teaching method and school type are the two factors used to group the marks.",
        "अंक वह परिणाम हैं जिसकी तुलना करनी है। पढ़ाने का तरीका और विद्यालय का प्रकार दो कारक हैं।",
        "ਅੰਕ ਉਹ ਨਤੀਜਾ ਹਨ ਜਿਸ ਦੀ ਤੁਲਨਾ ਕਰਨੀ ਹੈ। ਪੜ੍ਹਾਉਣ ਦਾ ਤਰੀਕਾ ਤੇ ਸਕੂਲ ਦੀ ਕਿਸਮ ਦੋ ਕਾਰਕ ਹਨ।",
      ),
      answer,
    );
  }
  if (n === 150)
    teach(
      t(
        "Reject the null hypothesis if the observed F exceeds the critical value.",
        "यदि F का मान क्रांतिक मान से अधिक हो, तो शून्य परिकल्पना अस्वीकार करें।",
        "ਜੇ F ਦਾ ਮੁੱਲ ਨਿਰਣਾਇਕ ਮੁੱਲ ਤੋਂ ਵੱਧ ਹੋਵੇ ਤਾਂ ਸਿਫ਼ਰ ਪਰਿਕਲਪਨਾ ਰੱਦ ਕਰੋ।",
      ),
      `${v.statistic} ${v.statistic > v.critical ? ">" : "≤"} ${v.critical}`,
      answer,
    );
  if (n === 151)
    teach(
      t(
        "A significant F test tells us that the group means are not all equal. It does not tell us which groups differ.",
        "सार्थक F परीक्षण से पता चलता है कि सभी समूहों के माध्य समान नहीं हैं। किन समूहों में अंतर है, यह इससे पता नहीं चलता।",
        "ਸਾਰਥਕ F ਟੈਸਟ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਸਾਰੇ ਸਮੂਹਾਂ ਦੀਆਂ ਔਸਤਾਂ ਬਰਾਬਰ ਨਹੀਂ ਹਨ। ਕਿਹੜੇ ਸਮੂਹਾਂ ਵਿੱਚ ਫ਼ਰਕ ਹੈ, ਇਹ ਇਸ ਤੋਂ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ।",
      ),
      answer,
    );
  if (n === 189)
    teach(
      t(
        "The F test only tells us that a difference exists. Compare pairs of groups to find where it is.",
        "F परीक्षण से केवल इतना पता चलता है कि अंतर है। किन समूहों में अंतर है, यह जानने के लिए जोड़ों में तुलना करें।",
        "F ਟੈਸਟ ਤੋਂ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਫ਼ਰਕ ਹੈ। ਕਿਹੜੇ ਸਮੂਹਾਂ ਵਿੱਚ ਫ਼ਰਕ ਹੈ, ਇਹ ਵੇਖਣ ਲਈ ਜੋੜਿਆਂ ਵਿੱਚ ਤੁਲਨਾ ਕਰੋ।",
      ),
      answer,
    );
  if (n === 201 || n === 202) {
    const rows: number[][] = v.groups ?? v.data;
    const groups = rows.map((row) => `(${row.join(", ")})`).join(", ");
    stem =
      n === 201
        ? t(
            `The observations in three independent groups are ${groups}. Find the one-way ANOVA F statistic.`,
            `तीन स्वतंत्र समूहों के प्रेक्षण ${groups} हैं। एकमार्गी ANOVA का F मान ज्ञात कीजिए।`,
            `ਤਿੰਨ ਸੁਤੰਤਰ ਸਮੂਹਾਂ ਦੇ ਮੁੱਲ ${groups} ਹਨ। ਇੱਕ-ਕਾਰਕੀ ANOVA ਦਾ F ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
          )
        : t(
            `In a randomised block experiment, the readings for three treatments are ${groups}. Each bracket represents one block in the same treatment order. Find the F statistic for treatments.`,
            `एक यादृच्छिक ब्लॉक प्रयोग में तीन उपचारों के मान ${groups} हैं। हर कोष्ठक एक ब्लॉक दिखाता है और उपचारों का क्रम समान है। उपचारों का F मान ज्ञात कीजिए।`,
            `ਇੱਕ ਰੈਂਡਮਾਈਜ਼ਡ ਬਲਾਕ ਪ੍ਰਯੋਗ ਵਿੱਚ ਤਿੰਨ ਉਪਚਾਰਾਂ ਦੇ ਮੁੱਲ ${groups} ਹਨ। ਹਰ ਬਰੈਕਟ ਇੱਕ ਬਲਾਕ ਦਰਸਾਉਂਦੀ ਹੈ ਤੇ ਉਪਚਾਰਾਂ ਦਾ ਕ੍ਰਮ ਇੱਕੋ ਹੈ। ਉਪਚਾਰਾਂ ਲਈ F ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
          );
  }
  if (n === 206) {
    const index = fmt(v.seasonalEffect * 100);
    stem = t(
      `The trend-cycle estimate is ${v.trend}, the seasonal index is ${index} and the irregular factor is 1. Find the multiplicative forecast.`,
      `प्रवृत्ति-चक्र का अनुमान ${v.trend}, मौसमी सूचकांक ${index} और अनियमित घटक 1 है। गुणात्मक मॉडल से पूर्वानुमान ज्ञात कीजिए।`,
      `ਰੁਝਾਨ-ਚੱਕਰ ਦਾ ਅਨੁਮਾਨ ${v.trend}, ਮੌਸਮੀ ਸੂਚਕ ਅੰਕ ${index} ਅਤੇ ਅਨਿਯਮਿਤ ਗੁਣਕ 1 ਹੈ। ਗੁਣਾ ਵਿਧੀ ਨਾਲ ਪੂਰਵ ਅਨੁਮਾਨ ਪਤਾ ਕਰੋ।`,
    );
    teach(
      t(
        "Divide the index by 100 to get the seasonal multiplier.",
        "मौसमी गुणक निकालने के लिए सूचकांक को 100 से भाग दें।",
        "ਮੌਸਮੀ ਗੁਣਕ ਲਈ ਸੂਚਕ ਅੰਕ ਨੂੰ 100 ਨਾਲ ਭਾਗ ਦਿਓ।",
      ),
      result(
        `${v.trend}${times}${fraction(index, 100)}${times}1`,
        v.trend * v.seasonalEffect,
      ),
    );
  }

  if (n === 17 || ((n === 14 || n === 16) && !alternate)) {
    const target =
      n === 14
        ? mean
        : n === 16
          ? t("median", "माध्यिका", "ਮੱਧਿਕਾ")
          : t("mode", "बहुलक", "ਬਹੁਲਕ");
    const pos = stem.indexOf("|");
    if (pos >= 0)
      stem =
        t(
          `Find the ${target.toLowerCase()} of the grouped data. Each interval includes its lower limit and excludes its upper limit.`,
          `नीचे दिए वर्गीकृत आँकड़ों से ${target} ज्ञात कीजिए। प्रत्येक वर्ग में निचली सीमा शामिल है और ऊपरी सीमा शामिल नहीं है।`,
          `ਹੇਠਲੇ ਵਰਗੀਕ੍ਰਿਤ ਅੰਕੜਿਆਂ ਤੋਂ ${target} ਪਤਾ ਕਰੋ। ਹਰ ਵਰਗ ਵਿੱਚ ਹੇਠਲੀ ਹੱਦ ਸ਼ਾਮਲ ਹੈ ਅਤੇ ਉੱਪਰਲੀ ਹੱਦ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ।`,
        ) +
        "\n\n" +
        stem.slice(pos);
  }
  if (n === 171) {
    stem = t(
      "The chain index for the previous year was 120. The link relative for the current year is 110. Find the current chain index.",
      "पिछले वर्ष का शृंखला सूचकांक 120 था। चालू वर्ष का लिंक सापेक्ष 110 है। चालू वर्ष का शृंखला सूचकांक क्या है?",
      "ਪਿਛਲੇ ਸਾਲ ਦਾ ਲੜੀ ਸੂਚਕ ਅੰਕ 120 ਸੀ। ਮੌਜੂਦਾ ਸਾਲ ਦਾ ਲਿੰਕ ਸਾਪੇਖ 110 ਹੈ। ਮੌਜੂਦਾ ਸਾਲ ਦਾ ਲੜੀ ਸੂਚਕ ਅੰਕ ਕਿੰਨਾ ਹੈ?",
    );
    teach(
      t(
        "A link relative of 110 means a 10% increase over the previous year.",
        "110 का अर्थ है कि पिछले वर्ष की तुलना में 10% वृद्धि हुई।",
        "110 ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਪਿਛਲੇ ਸਾਲ ਨਾਲੋਂ 10% ਵਾਧਾ ਹੋਇਆ।",
      ),
      result(`120${times}${fraction(110, 100)}`, 132),
    );
  }
  if (n === 172) {
    stem = t(
      "On the same base, the indices for periods A and B are 120 and 150. If B is taken as the new base of 100, what is the index for A?",
      "एक ही आधार पर अवधि A और B के सूचकांक क्रमशः 120 और 150 हैं। यदि B को नया आधार 100 मानें, तो A का सूचकांक कितना होगा?",
      "ਇੱਕੋ ਆਧਾਰ ਉੱਤੇ ਸਮੇਂ A ਅਤੇ B ਦੇ ਸੂਚਕ ਅੰਕ ਕ੍ਰਮਵਾਰ 120 ਅਤੇ 150 ਹਨ। ਜੇ B ਨੂੰ ਨਵਾਂ ਆਧਾਰ 100 ਮੰਨੀਏ ਤਾਂ A ਦਾ ਸੂਚਕ ਅੰਕ ਕਿੰਨਾ ਹੋਵੇਗਾ?",
    );
    teach(
      t(
        "Divide A’s old index by B’s old index. Multiply by 100 to put B on the new scale.",
        "A के पुराने सूचकांक को B के पुराने सूचकांक से भाग देकर 100 से गुणा करें।",
        "A ਦੇ ਪੁਰਾਣੇ ਸੂਚਕ ਅੰਕ ਨੂੰ B ਦੇ ਪੁਰਾਣੇ ਸੂਚਕ ਅੰਕ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      ),
      result(`${fraction(120, 150)}${times}100`, 80),
    );
  }

  if (english)
    stem = stem
      .replace(/(\b(?:What|Which|How|Are|Is|Does|Where)\b[^?\n]*?)\.$/, "$1?")
      .replace(/These responses are:$/, "What type of data are these?")
      .replace(/The method is:$/, "Which survey method is this?")
      .replace(/This is closest to:$/, "Which method is being used?")
      .replace(/The form is being used as a:$/, "What is this form called?")
      .replace(
        /The characteristic used for grouping is:$/,
        "What type of variable is used for grouping?",
      )
      .replace(/The data are arranged by:$/, "How are the data classified?")
      .replace(/This is:$/, "What type of classification is this?")
      .replace(
        "What is the nature of the correlation?",
        "What type of correlation does the diagram show?",
      )
      .replace(
        "In a two-way ANOVA, a significant interaction between factors A and B means what?",
        "What does a significant interaction between factors A and B indicate in a two-way ANOVA?",
      );
  const tidy = (s: string) =>
    s
      .split(/(\\\([\s\S]*?\\\))/)
      .map((part, i) =>
        i % 2
          ? part
          : part
              .replace(/\+ (?:-|−)(?=\d)/g, "− ")
              .replace(/\^([234])(?!\d)/g, (_, d: string) =>
                d === "2" ? "²" : d === "3" ? "³" : "⁴",
              )
              .replace(
                /([μβγQDP]′?)([0-9]{1,2})\b/g,
                (_, x: string, d: string) => x + sub(Number(d)),
              ),
      )
      .join("");
  stem = tidy(stem);
  if (
    /^-?\d+\.\d+$/.test(answer) &&
    !/(?:decimal|round to|दशमलव|ਦਸ਼ਮਲਵ|ਦਸ਼ਮਲਵ)/iu.test(stem)
  ) {
    const places =
      n >= 96 && n <= 110 ? 4 : Math.max(2, answer.split(".")[1]!.length);
    const note = t(
      `Round to ${places} decimal places if needed.`,
      `आवश्यक हो तो उत्तर ${places} दशमलव स्थानों तक दें।`,
      `ਲੋੜ ਪੈਣ ’ਤੇ ਉੱਤਰ ${places} ਦਸ਼ਮਲਵ ਸਥਾਨਾਂ ਤੱਕ ਦਿਓ।`,
    );
    stem += (stem.includes("\n|") ? "\n\n" : " ") + note;
  }
  lines = lines.map(tidy).filter(Boolean);
  const explanation = lines.join("\n\n");
  return {
    ...q,
    stem,
    text: stem,
    options: alternatives(q, n, v),
    explanation,
    ...(q.richExplanation
      ? { richExplanation: { keyIdea: lines[0], steps: lines.slice(1) } }
      : {}),
  };
}

// Run after the native generators have validated their source states. Keep all
// eligibility flags, option order and answer keys from the original batch.
export function statisticsPaper<
  T extends { questions: readonly Row[]; questionPackages?: readonly Row[] },
>(batch: T, language?: string): T {
  const l = language?.toLowerCase().split("-")[0];
  const t: Say = (en, hi, pa) => (l === "hi" ? hi : l === "pa" ? pa : en);
  const questions = batch.questions.map((q) =>
    edit(q, t, l !== "hi" && l !== "pa"),
  );
  if (!batch.questionPackages) return { ...batch, questions };
  return {
    ...batch,
    questions,
    questionPackages: batch.questionPackages.map((source, index) => {
      const q = questions[index]!;
      return {
        ...source,
        stem: q.stem,
        options: q.options,
        answer: q.answer,
        language: q.language ?? source.language,
        explanation:
          typeof source.explanation === "string"
            ? q.explanation
            : (q.richExplanation ?? source.explanation),
      };
    }),
  };
}
