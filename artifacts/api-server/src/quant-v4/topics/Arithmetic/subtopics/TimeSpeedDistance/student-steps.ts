import { studentMath } from "./student-math";
type Language = "en" | "hi" | "pa";
type Values = Record<string, unknown>;
const record = (v: unknown): Values =>
  v && typeof v === "object" ? (v as Values) : {};
function value(v: unknown): number {
  const r = record(v);
  return typeof v === "object"
    ? Number(r.numerator) / Number(r.denominator)
    : Number(v);
}
function number(n: number): string {
  if (Number.isInteger(n) || Math.abs(n * 1000 - Math.round(n * 1000)) < 1e-7)
    return String(+n.toFixed(3));
  for (let d = 2; d <= 3600; d++)
    if (Math.abs(n * d - Math.round(n * d)) < 1e-7)
      return `${Math.round(n * d)}/${d}`;
  return String(n);
}
function clock(n: number) {
  const m = (n + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}
function solve(
  id: number,
  lang: Language,
  raw: unknown,
  answer: string,
): string[] | undefined {
  const p = record(raw),
    v = (k: string) => value(p[k]);
  const t = (en: string, hi: string, pa: string) =>
    lang === "hi" ? hi : lang === "pa" ? pa : en;
  const min = t("min", "मिनट", "ਮਿੰਟ"),
    h = t("h", "घंटे", "ਘੰਟੇ"),
    km = t("km", "किमी", "ਕਿ.ਮੀ."),
    speed = t("km/h", "किमी/घंटा", "ਕਿ.ਮੀ./ਘੰਟਾ");
  // Journey calculations
  const d = v("distance"),
    a = v("speedA"),
    b = v("speedB");
  const time = (n: number) => `${number(n)} ${h}`;
  const label = (en: string, hi: string, pa: string, expr: string) =>
    t(en, hi, pa) + " = " + expr;
  if (id >= 1 && id <= 3) {
    const secs = v("durationSeconds"),
      metres = v("distanceMetres"),
      mps = v("speedMps");
    const convertTime =
      secs >= 60
        ? [
            `${Math.floor(secs / 60)} × 60${secs % 60 ? " + " + (secs % 60) : ""} = ${secs} s`,
          ]
        : [];
    const convertDistance =
      metres >= 1000 ? [`${number(metres / 1000)} × 1000 = ${metres} m`] : [];
    const convertSpeed = `${number(mps * 3.6)} × 5/18 = ${number(mps)} m/s`;
    const lead = notes[id]![lang === "en" ? 0 : lang === "hi" ? 1 : 2];
    if (id === 1)
      return [
        lead,
        convertSpeed,
        ...convertTime,
        label("Distance", "दूरी", "ਦੂਰੀ", `${number(mps)} × ${secs} = ${answer}`),
      ];
    if (id === 2)
      return [
        lead,
        ...convertDistance,
        ...convertTime,
        label("Speed", "चाल", "ਚਾਲ", `${metres} ÷ ${secs} = ${answer}`),
      ];
    return [
      lead,
      ...convertDistance,
      convertSpeed,
      label("Time", "समय", "ਸਮਾਂ", `${metres} ÷ ${number(mps)} = ${answer}`),
    ];
  }
  if (
    id === 7 &&
    ["M", "KM"].includes(String(p.distanceUnit)) &&
    ["SECOND", "MINUTE"].includes(String(p.timeUnit))
  ) {
    const metres = d * (p.distanceUnit === "KM" ? 1000 : 1),
      duration = v("duration");
    const lines = [
      t(
        "Use the same units as the speed asked for.",
        "दूरी और समय को पूछी गई चाल की इकाइयों में लिखें।",
        "ਦੂਰੀ ਅਤੇ ਸਮਾਂ ਪੁੱਛੀ ਗਈ ਚਾਲ ਦੀਆਂ ਇਕਾਈਆਂ ਵਿੱਚ ਲਿਖੋ।",
      ),
    ];
    if (metres !== d) lines.push(`${number(d)} × 1000 = ${number(metres)} m`);
    if (duration >= 60)
      lines.push(
        `${Math.floor(duration / 60)} × 60${duration % 60 ? " + " + (duration % 60) : ""} = ${duration} ${p.timeUnit === "SECOND" ? "s" : min}`,
      );
    if (
      (p.outputUnit === "M_PER_MINUTE" && p.timeUnit === "MINUTE") ||
      (p.outputUnit === "MPS" && p.timeUnit === "SECOND")
    )
      return [...lines, `${metres} ÷ ${duration} = ${answer}`];
    if (p.outputUnit === "KMPH" && p.timeUnit === "SECOND")
      return [
        ...lines,
        `${metres} ÷ ${duration} = ${number(metres / duration)} m/s`,
        `${number(metres / duration)} × 18/5 = ${answer}`,
      ];
  }
  if (id === 46 && p.recoverySpeed) {
    const dist = v("remainingDistance"),
      usual = dist / v("usualSpeed"),
      fast = dist / v("recoverySpeed"),
      saved = (usual - fast) * 60;
    return [
      label(
        "Usual time",
        "सामान्य समय",
        "ਆਮ ਸਮਾਂ",
        `${dist} ÷ ${v("usualSpeed")} = ${time(usual)}`,
      ),
      label(
        "Actual time",
        "वास्तविक समय",
        "ਅਸਲ ਸਮਾਂ",
        `${dist} ÷ ${v("recoverySpeed")} = ${time(fast)}`,
      ),
      label(
        "Time saved",
        "बचाया समय",
        "ਬਚਾਇਆ ਸਮਾਂ",
        `(${number(usual)} − ${number(fast)}) × 60 = ${number(saved)} ${min}`,
      ),
      t(
        "The original delay includes both the time made up and the delay still left.",
        "शुरू की देरी में बचाया गया समय और अंत में बची देरी दोनों शामिल हैं।",
        "ਸ਼ੁਰੂ ਦੀ ਦੇਰੀ ਵਿੱਚ ਬਚਾਇਆ ਸਮਾਂ ਅਤੇ ਅੰਤ ਵਿੱਚ ਰਹਿ ਗਈ ਦੇਰੀ ਦੋਵੇਂ ਸ਼ਾਮਲ ਹਨ।",
      ),
      `${number(saved)} + ${number(v("finalArrivalDelay") * 60)} = ${answer}`,
    ];
  }

  if (id === 4 && p.to === "KMPH" && p.from === "MPS")
    return [
      t(
        "In one hour there are 3600 seconds. Divide the metres covered in that hour by 1000 to get kilometres.",
        "एक घंटे में 3600 सेकंड होते हैं। इतने समय में तय मीटर को 1000 से भाग देने पर किलोमीटर मिलेंगे।",
        "ਇੱਕ ਘੰਟੇ ਵਿੱਚ 3600 ਸਕਿੰਟ ਹੁੰਦੇ ਹਨ। ਇਸ ਸਮੇਂ ਵਿੱਚ ਤੈਅ ਕੀਤੇ ਮੀਟਰਾਂ ਨੂੰ 1000 ਨਾਲ ਵੰਡ ਕੇ ਕਿਲੋਮੀਟਰ ਮਿਲਦੇ ਹਨ।",
      ),
      `3600/1000 = 18/5`,
      `${v("value")} × 18/5 = ${answer}`,
    ];
  if (id === 4 && p.to === "MPS" && p.from === "KMPH")
    return [
      "1 km = 1000 m, 1 h = 3600 s",
      `${v("value")} × 1000/3600 = ${v("value")} × 5/18 = ${answer}`,
    ];
  if (id === 4 && p.to === "KMPH" && p.from === "KM_PER_MINUTE")
    return ["1 h = 60 min", `${v("value")} × 60 = ${answer}`];
  if (id === 5 || id === 6) {
    const scales: Record<string, number> = {
      KM: 1000,
      M: 1,
      CM: 0.01,
      MM: 0.001,
      DAY: 86400,
      HOUR: 3600,
      MINUTE: 60,
      SECOND: 1,
    };
    const units: Record<string, string> = {
      KM: km,
      M: "m",
      CM: "cm",
      MM: "mm",
      DAY: t("day", "दिन", "ਦਿਨ"),
      HOUR: h,
      MINUTE: min,
      SECOND: "s",
    };
    const x = String(p.from),
      y = String(p.to),
      divide = scales[x]! < scales[y]!,
      big = divide ? y : x,
      small = divide ? x : y;
    const factor = scales[big]! / scales[small]!;
    if (factor)
      return [
        `1 ${units[big]} = ${number(factor)} ${units[small]}`,
        `${number(v("value"))} ${divide ? "÷" : "×"} ${number(factor)} = ${answer}`,
      ];
  }
  if (id === 20 || id === 21) {
    const seconds = p.outputUnit === "MPS" || p.speedUnit === "MPS",
      base = seconds ? 1000 : 60;
    return [
      seconds
        ? t(
            "One kilometre is 1000 metres. Use seconds for the time.",
            "एक किमी में 1000 मीटर होते हैं। समय सेकंड में लें।",
            "ਇੱਕ ਕਿਲੋਮੀਟਰ ਵਿੱਚ 1000 ਮੀਟਰ ਹੁੰਦੇ ਹਨ। ਸਮਾਂ ਸਕਿੰਟਾਂ ਵਿੱਚ ਲਓ।",
          )
        : id === 20
          ? t(
              "An hour has 60 minutes. Divide by the minutes needed for one kilometre.",
              "एक घंटे के 60 मिनट को एक किमी में लगने वाले मिनटों से भाग दें।",
              "ਇੱਕ ਘੰਟੇ ਦੇ 60 ਮਿੰਟਾਂ ਨੂੰ ਇੱਕ ਕਿਲੋਮੀਟਰ ਲਈ ਲੱਗਦੇ ਮਿੰਟਾਂ ਨਾਲ ਵੰਡੋ।",
            )
          : t(
              "Divide 60 minutes by the number of kilometres covered in one hour.",
              "60 मिनट को एक घंटे में तय किए गए किलोमीटर से भाग दें।",
              "60 ਮਿੰਟਾਂ ਨੂੰ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ਤੈਅ ਕੀਤੇ ਕਿਲੋਮੀਟਰਾਂ ਨਾਲ ਵੰਡੋ।",
            ),
      `${base} ÷ ${number(v(id === 20 ? "pace" : "speed"))} = ${answer}`,
    ];
  }
  if (
    id === 22 &&
    p.duration &&
    p.pace &&
    ((p.paceUnit === "SECOND_PER_KM" && p.timeUnit === "SECOND") ||
      (p.paceUnit === "MINUTE_PER_KM" && p.timeUnit === "MINUTE"))
  ) {
    const dist = number(v("duration") / v("pace"));
    return [
      t(
        "Divide the total time by the time needed for one kilometre.",
        "कुल समय को एक किलोमीटर में लगे समय से भाग दें।",
        "ਕੁੱਲ ਸਮੇਂ ਨੂੰ ਇੱਕ ਕਿਲੋਮੀਟਰ ਲਈ ਲੱਗੇ ਸਮੇਂ ਨਾਲ ਵੰਡੋ।",
      ),
      `${v("duration")} ÷ ${v("pace")} = ${dist} ${km}`,
      ...(p.outputUnit === "M" ? [`${dist} × 1000 = ${answer}`] : []),
    ];
  }

  if (id === 8 && p.actualSpeed) {
    const start = v("departureMinuteFromDayZero"),
      dur = (d / v("actualSpeed")) * 60;
    return [
      label(
        "Travel time",
        "यात्रा का समय",
        "ਸਫ਼ਰ ਦਾ ਸਮਾਂ",
        `${d} ÷ ${v("actualSpeed")} = ${time(dur / 60)}`,
      ),
      t(
        "Add the journey time to the departure time.",
        "चलने के समय में यात्रा का समय जोड़ें।",
        "ਚੱਲਣ ਦੇ ਸਮੇਂ ਵਿੱਚ ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਜੋੜੋ।",
      ),
      `${clock(start)} + ${number(dur)} ${min} = ${clock(start + dur)} (${answer})`,
    ];
  }
  if (id === 9 && p.arrivalMinuteOfDay) {
    const end = v("arrivalMinuteOfDay"),
      duration = v("durationMinutes");
    return [
      t(
        "Count back from the arrival time by the length of the trip.",
        "पहुँचने के समय से यात्रा की अवधि घटाएँ।",
        "ਪਹੁੰਚਣ ਦੇ ਸਮੇਂ ਵਿੱਚੋਂ ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਘਟਾਓ।",
      ),
      `${clock(end)} − ${duration} ${min} = ${clock(end - duration)}`,
      (end < duration
        ? t(
            "The trip began the previous day at ",
            "यात्रा पिछले दिन शुरू हुई थी, समय था ",
            "ਸਫ਼ਰ ਪਿਛਲੇ ਦਿਨ ਸ਼ੁਰੂ ਹੋਇਆ ਸੀ। ਸਮਾਂ ਸੀ ",
          )
        : t("Departure time", "चलने का समय", "ਚੱਲਣ ਦਾ ਸਮਾਂ") + " = ") + answer,
    ];
  }
  if (id === 10 && p.departureMinuteOfDay) {
    const start = v("departureMinuteOfDay"),
      end = v("arrivalMinuteOfDay"),
      days = v("arrivalDayOffset");
    return [
      days
        ? t(
            "Split the trip at midnight and add the two intervals.",
            "आधी रात से पहले और बाद का समय अलग-अलग गिनकर जोड़ें।",
            "ਅੱਧੀ ਰਾਤ ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦਾ ਸਮਾਂ ਵੱਖਰਾ ਗਿਣ ਕੇ ਜੋੜੋ।",
          )
        : t(
            "Count the minutes from departure to arrival.",
            "चलने से पहुँचने तक के मिनट गिनें।",
            "ਚੱਲਣ ਤੋਂ ਪਹੁੰਚਣ ਤੱਕ ਦੇ ਮਿੰਟ ਗਿਣੋ।",
          ),
      days
        ? `${clock(start)} → 00:00 → ${clock(end)}`
        : `${clock(start)} → ${clock(end)}`,
      `${days ? `${1440 - start} + ${end + (days - 1) * 1440}` : `${end} − ${start}`} = ${end + days * 1440 - start} ${min}`,
    ];
  }
  if (id >= 11 && id <= 13) {
    const x = id === 13 ? v("firstDistance") : v("firstSpeed"),
      y = id === 13 ? v("secondDistance") : v("secondSpeed");
    const note =
      id === 12
        ? t(
            "Both cover the same distance. The faster one takes less time, so reverse the speed ratio.",
            "दूरी बराबर है। तेज़ चलने वाले को कम समय लगता है, इसलिए चाल का अनुपात उलट दें।",
            "ਦੂਰੀ ਬਰਾਬਰ ਹੈ। ਤੇਜ਼ ਚੱਲਣ ਵਾਲੇ ਨੂੰ ਘੱਟ ਸਮਾਂ ਲੱਗਦਾ ਹੈ, ਇਸ ਲਈ ਚਾਲ ਦਾ ਅਨੁਪਾਤ ਉਲਟ ਦਿਓ।",
          )
        : t(
            "Both travel for the same time, so their distances and speeds are in the same ratio.",
            "समय बराबर है, इसलिए दूरियों और चालों का अनुपात एक ही है।",
            "ਸਮਾਂ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਦੂਰੀਆਂ ਅਤੇ ਚਾਲਾਂ ਦਾ ਅਨੁਪਾਤ ਇੱਕੋ ਹੈ।",
          );
    const rawRatio = id === 12 ? `${y}:${x}` : `${x}:${y}`;
    return [
      note,
      ...(id === 12
        ? [label("Speed ratio", "चाल का अनुपात", "ਚਾਲ ਦਾ ਅਨੁਪਾਤ", `${x}:${y}`)]
        : []),
      `A : B = ${rawRatio}` +
        (rawRatio === answer.replace(/\s/g, "") ? "" : " = " + answer),
    ];
  }
  if (id >= 14 && id <= 16) {
    const x = record(id === 14 ? p.speedRatio : p.distanceRatio),
      y = record(id === 16 ? p.speedRatio : p.timeRatio);
    const n = Number(x.numerator),
      m = Number(x.denominator),
      u = Number(y.numerator),
      w = Number(y.denominator);
    const note =
      id === 14
        ? t(
            "Distance is speed times time, so multiply the two ratios.",
            "दूरी चाल और समय का गुणनफल है। दोनों अनुपातों को गुणा करें।",
            "ਦੂਰੀ ਚਾਲ ਅਤੇ ਸਮੇਂ ਦਾ ਗੁਣਨਫਲ ਹੈ। ਦੋਵੇਂ ਅਨੁਪਾਤ ਗੁਣਾ ਕਰੋ।",
          )
        : id === 15
          ? t(
              "Speed is distance divided by time. Multiply the distance ratio by the reciprocal of the time ratio.",
              "चाल के लिए दूरी को समय से भाग देते हैं। दूरी के अनुपात को समय के उलटे अनुपात से गुणा करें।",
              "ਚਾਲ ਲਈ ਦੂਰੀ ਨੂੰ ਸਮੇਂ ਨਾਲ ਵੰਡਦੇ ਹਾਂ। ਦੂਰੀ ਦੇ ਅਨੁਪਾਤ ਨੂੰ ਸਮੇਂ ਦੇ ਉਲਟੇ ਅਨੁਪਾਤ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
            )
          : t(
              "Time is distance divided by speed. Multiply the distance ratio by the reciprocal of the speed ratio.",
              "समय के लिए दूरी को चाल से भाग देते हैं। दूरी के अनुपात को चाल के उलटे अनुपात से गुणा करें।",
              "ਸਮੇਂ ਲਈ ਦੂਰੀ ਨੂੰ ਚਾਲ ਨਾਲ ਵੰਡਦੇ ਹਾਂ। ਦੂਰੀ ਦੇ ਅਨੁਪਾਤ ਨੂੰ ਚਾਲ ਦੇ ਉਲਟੇ ਅਨੁਪਾਤ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
            );
    const r = id === 14 ? u : w,
      s = id === 14 ? w : u;
    return [
      note,
      `A/B = ${n}/${m} × ${r}/${s} = ${n * r}/${m * s}`,
      `A : B = ${answer}`,
    ];
  }
  if (id === 23 && p.remainingDistance) {
    const hours = v("remainingAvailableTime");
    return [
      t(
        "Only the remaining distance and time matter now.",
        "अब केवल बची हुई दूरी और समय का हिसाब लगाएँ।",
        "ਹੁਣ ਸਿਰਫ਼ ਬਚੀ ਹੋਈ ਦੂਰੀ ਅਤੇ ਸਮੇਂ ਦਾ ਹਿਸਾਬ ਲਾਓ।",
      ),
      ...(!Number.isInteger(hours)
        ? [
            `${number(hours * 60)} ${min} = ${number(hours * 60)} ÷ 60 = ${time(hours)}`,
          ]
        : []),
      label(
        "Required speed",
        "ज़रूरी चाल",
        "ਲੋੜੀਂਦੀ ਚਾਲ",
        `${v("remainingDistance")} ÷ ${number(hours)} = ${answer}`,
      ),
    ];
  }
  if ((id === 24 || id === 26 || id === 27) && p.distance) {
    const moving = d / v("runningSpeed"),
      elapsed = d / v("overallSpeed"),
      stop = v("totalStopTime");
    const run = label(
      "Time in motion",
      "चलने का समय",
      "ਚੱਲਣ ਦਾ ਸਮਾਂ",
      `${d} ÷ ${v("runningSpeed")} = ${time(moving)}`,
    );
    const total = label(
      "Total time",
      "कुल समय",
      "ਕੁੱਲ ਸਮਾਂ",
      `${d} ÷ ${v("overallSpeed")} = ${time(elapsed)}`,
    );
    const halt = `${number(stop * 60)} ${min} = ${time(stop)}`;
    return id === 24
      ? [
          t(
            "Stops count towards the average speed for the whole trip.",
            "पूरी यात्रा की औसत चाल में रुकने का समय भी गिनते हैं।",
            "ਪੂਰੇ ਸਫ਼ਰ ਦੀ ਔਸਤ ਚਾਲ ਲਈ ਰੁਕਣ ਦਾ ਸਮਾਂ ਵੀ ਗਿਣਦੇ ਹਾਂ।",
          ),
          run,
          halt,
          `${number(moving)} + ${number(stop)} = ${time(moving + stop)}`,
          `${d} ÷ ${number(moving + stop)} = ${answer}`,
        ]
      : id === 26
        ? [
            total,
            halt,
            label(
              "Time in motion",
              "चलने का समय",
              "ਚੱਲਣ ਦਾ ਸਮਾਂ",
              `${number(elapsed)} − ${number(stop)} = ${time(elapsed - stop)}`,
            ),
            `${d} ÷ ${number(elapsed - stop)} = ${answer}`,
          ]
        : [
            total,
            run,
            label(
              "Time stopped",
              "रुकने का समय",
              "ਰੁਕਣ ਦਾ ਸਮਾਂ",
              `${number(elapsed)} − ${number(moving)} = ${time(elapsed - moving)} = ${answer}`,
            ),
          ];
  }
  if (id === 25 && Array.isArray(p.segments)) {
    const parts = p.segments.map(record),
      ds = parts.map((s) => value(s.distanceKm)),
      ts = parts.map((s, i) => ds[i]! * value(s.paceMinutesPerKm));
    return [
      t(
        "Average pace tells us how many minutes each kilometre took over the whole run.",
        "औसत पेस बताती है कि पूरी दौड़ में एक किमी पर औसतन कितने मिनट लगे।",
        "ਔਸਤ ਪੇਸ ਦੱਸਦੀ ਹੈ ਕਿ ਪੂਰੀ ਦੌੜ ਵਿੱਚ ਇੱਕ ਕਿਲੋਮੀਟਰ ਲਈ ਔਸਤਨ ਕਿੰਨੇ ਮਿੰਟ ਲੱਗੇ।",
      ),
      ...parts.map(
        (s, i) => `${ds[i]} × ${value(s.paceMinutesPerKm)} = ${ts[i]} ${min}`,
      ),
      `(${ts.join(" + ")}) ÷ (${ds.join(" + ")}) = ${answer}`,
    ];
  }
  if (id === 33 && p.overallAverageKmph)
    return [
      t(
        "The average speed already accounts for all parts of the trip.",
        "औसत चाल पूरी यात्रा की है। इसे कुल समय से गुणा करें।",
        "ਔਸਤ ਚਾਲ ਪੂਰੇ ਸਫ਼ਰ ਦੀ ਹੈ। ਇਸ ਨੂੰ ਕੁੱਲ ਸਮੇਂ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
      ),
      label(
        "Total distance",
        "कुल दूरी",
        "ਕੁੱਲ ਦੂਰੀ",
        `${v("overallAverageKmph")} × ${number(v("totalTimeHours"))} = ${answer}`,
      ),
    ];
  if (id === 34 && p.walkingSpeed) {
    const dist = v("totalDistance"),
      hours = v("totalTime"),
      walk = v("walkingSpeed"),
      ride = v("ridingSpeed"),
      extra = ride * hours - dist,
      walkHours = extra / (ride - walk);
    return [
      t(
        "Imagine riding for the entire trip. The extra distance tells us how long the person actually walked.",
        "मान लें कि पूरा समय सवारी से चले। इससे तय हुई अतिरिक्त दूरी से पैदल चलने का समय मिलेगा।",
        "ਮੰਨ ਲਓ ਕਿ ਸਾਰਾ ਸਮਾਂ ਸਵਾਰੀ ਉੱਤੇ ਸਫ਼ਰ ਕੀਤਾ। ਵਾਧੂ ਦੂਰੀ ਤੋਂ ਪੈਦਲ ਚੱਲਣ ਦਾ ਸਮਾਂ ਪਤਾ ਲੱਗੇਗਾ।",
      ),
      label(
        "Extra distance",
        "अतिरिक्त दूरी",
        "ਵਾਧੂ ਦੂਰੀ",
        `${ride} × ${hours} − ${dist} = ${number(extra)} ${km}`,
      ),
      label(
        "Difference in speed",
        "चाल का अंतर",
        "ਚਾਲ ਦਾ ਫ਼ਰਕ",
        `${ride} − ${walk} = ${ride - walk} ${speed}`,
      ),
      label(
        "Walking time",
        "पैदल चलने का समय",
        "ਪੈਦਲ ਚੱਲਣ ਦਾ ਸਮਾਂ",
        `${number(extra)} ÷ ${ride - walk} = ${time(walkHours)}`,
      ),
      p.target === "WALKING_DISTANCE"
        ? `${walk} × ${number(walkHours)} = ${answer}`
        : p.target === "RIDING_DISTANCE"
          ? `${ride} × (${hours} − ${number(walkHours)}) = ${answer}`
          : p.target === "RIDING_TIME"
            ? `${hours} − ${number(walkHours)} = ${answer}`
            : answer,
    ];
  }
  if (id === 34 && p.firstSpeed) {
    const dist = v("totalDistance"),
      hours = v("totalTravelTime"),
      one = v("firstSpeed"),
      two = v("secondSpeed");
    const delta = Math.abs(dist - two * hours),
      gap = Math.abs(one - two);
    return [
      t(
        "Suppose the second speed was used throughout. Each hour at the first speed changes the distance by the difference in speeds.",
        "मान लें कि पूरी यात्रा दूसरी चाल से हुई। पहली चाल से हर घंटे दूरी में दोनों चालों के अंतर जितना बदलाव होगा।",
        "ਮੰਨ ਲਓ ਕਿ ਪੂਰਾ ਸਫ਼ਰ ਦੂਜੀ ਚਾਲ ਨਾਲ ਕੀਤਾ। ਪਹਿਲੀ ਚਾਲ ਨਾਲ ਹਰ ਘੰਟੇ ਦੂਰੀ ਵਿੱਚ ਦੋਵਾਂ ਚਾਲਾਂ ਦੇ ਫ਼ਰਕ ਜਿੰਨੀ ਤਬਦੀਲੀ ਆਵੇਗੀ।",
      ),
      `${two} × ${number(hours)} = ${number(two * hours)} ${km}`,
      `${number(Math.max(dist, two * hours))} − ${number(Math.min(dist, two * hours))} = ${number(delta)} ${km}`,
      `${number(delta)} ÷ (${Math.max(one, two)} − ${Math.min(one, two)}) = ${time(delta / gap)}`,
      `${one} × ${number(delta / gap)} = ${answer}`,
    ];
  }
  if (id === 36 && p.completedSpeed) {
    const hours = v("completedDistance") / v("completedSpeed"),
      left = v("scheduledTotalTime") - hours,
      dist = v("totalDistance") - v("completedDistance");
    return [
      label(
        "Time already used",
        "बीता समय",
        "ਬੀਤਿਆ ਸਮਾਂ",
        `${v("completedDistance")} ÷ ${v("completedSpeed")} = ${time(hours)}`,
      ),
      label(
        "Time left",
        "बचा समय",
        "ਬਾਕੀ ਸਮਾਂ",
        `${number(v("scheduledTotalTime"))} − ${number(hours)} = ${time(left)}`,
      ),
      label(
        "Distance left",
        "बची दूरी",
        "ਬਾਕੀ ਦੂਰੀ",
        `${v("totalDistance")} − ${v("completedDistance")} = ${dist} ${km}`,
      ),
      label(
        "Required speed",
        "ज़रूरी चाल",
        "ਲੋੜੀਂਦੀ ਚਾਲ",
        `${dist} ÷ (${number(left)}) = ${answer}`,
      ),
    ];
  }

  if (id === 37 && Array.isArray(p.planA) && Array.isArray(p.planB)) {
    const plan = (name: string, parts: unknown[]) => {
      const ds = parts.map((s) => value(record(s).distanceKm)),
        ss = parts.map((s) => value(record(s).speedKmph));
      const dist = ds.reduce((x, y) => x + y, 0),
        duration = ds.reduce((x, y, i) => x + y / ss[i]!, 0);
      return [
        name +
          " — " +
          ds.map((x, i) => `${x} ÷ ${ss[i]}`).join(" + ") +
          ` = ${time(duration)}`,
        `${dist} ÷ ${number(duration)} = ${number(dist / duration)} ${speed}`,
      ];
    };
    return [
      t(
        "For each plan, divide the full distance by the time taken for all its stages.",
        "हर योजना में कुल दूरी को सभी चरणों के कुल समय से भाग दें।",
        "ਹਰ ਯੋਜਨਾ ਵਿੱਚ ਕੁੱਲ ਦੂਰੀ ਨੂੰ ਸਾਰੇ ਪੜਾਵਾਂ ਦੇ ਕੁੱਲ ਸਮੇਂ ਨਾਲ ਵੰਡੋ।",
      ),
      ...plan("A", p.planA),
      ...plan("B", p.planB),
      answer,
    ];
  }

  if (id === 38 && p.distance) {
    const old = d / v("originalSpeed"),
      next = d / value(p.newSpeed ?? p.changedSpeed);
    return [
      t(
        "Find the time taken to cover the same route at each speed.",
        "दोनों चालों पर उसी दूरी को तय करने का समय निकालें।",
        "ਦੋਵਾਂ ਚਾਲਾਂ ਉੱਤੇ ਉਹੀ ਦੂਰੀ ਤੈਅ ਕਰਨ ਦਾ ਸਮਾਂ ਕੱਢੋ।",
      ),
      `${d} ÷ ${v("originalSpeed")} = ${time(old)}`,
      `${d} ÷ ${value(p.newSpeed ?? p.changedSpeed)} = ${time(next)}`,
      label(
        "Difference",
        "अंतर",
        "ਫ਼ਰਕ",
        `${number(Math.max(old, next))} − ${number(Math.min(old, next))} = ${answer}`,
      ),
    ];
  }
  if (id === 39 && p.slowerSpeed) {
    const slow = v("slowerSpeed"),
      fast = v("fasterSpeed"),
      delta = 1 / slow - 1 / fast;
    return [
      t(
        "The faster vehicle saves the same amount of time on every kilometre.",
        "हर किलोमीटर पर तेज़ गाड़ी उतना ही समय बचाती है।",
        "ਹਰ ਕਿਲੋਮੀਟਰ ਉੱਤੇ ਤੇਜ਼ ਗੱਡੀ ਓਨਾ ਹੀ ਸਮਾਂ ਬਚਾਉਂਦੀ ਹੈ।",
      ),
      `1/${slow} − 1/${fast} = ${time(delta)}`,
      label(
        "Distance",
        "दूरी",
        "ਦੂਰੀ",
        `${number(v("timeDifference"))} ÷ (${number(delta)}) = ${answer}`,
      ),
    ];
  }
  if (id === 43 || id === 42) {
    const each = number(v("stopDuration") * 60);
    return id === 42
      ? [
          t(
            "Divide the total delay by the length of one stop.",
            "कुल देरी को एक बार रुकने के समय से भाग दें।",
            "ਕੁੱਲ ਦੇਰੀ ਨੂੰ ਇੱਕ ਵਾਰ ਰੁਕਣ ਦੇ ਸਮੇਂ ਨਾਲ ਵੰਡੋ।",
          ),
          `${number(v("totalDelay") * 60)} ÷ ${each} = ${answer}`,
        ]
      : [
          t(
            "Every stop adds the same number of minutes to the trip.",
            "हर बार रुकने से यात्रा में उतने ही मिनट जुड़ते हैं।",
            "ਹਰ ਵਾਰ ਰੁਕਣ ਨਾਲ ਸਫ਼ਰ ਵਿੱਚ ਓਨੇ ਹੀ ਮਿੰਟ ਜੁੜਦੇ ਹਨ।",
          ),
          `${v("stopCount")} × ${each} = ${answer}`,
        ];
  }
  if (id === 44 && p.restEvents) {
    const n = v("cycleCount"),
      each = v("travelTimePerCycle") * 60,
      total = v("totalElapsedTime") * 60;
    return [
      label(
        "Time in motion",
        "चलने का समय",
        "ਚੱਲਣ ਦਾ ਸਮਾਂ",
        `${n} × ${number(each)} = ${number(n * each)} ${min}`,
      ),
      label(
        "Total rest",
        "कुल आराम",
        "ਕੁੱਲ ਆਰਾਮ",
        `${number(total)} − ${number(n * each)} = ${number(total - n * each)} ${min}`,
      ),
      label(
        "Each break",
        "एक बार का आराम",
        "ਇੱਕ ਵਾਰ ਦਾ ਆਰਾਮ",
        `${number(total - n * each)} ÷ ${v("restEvents")} = ${answer}`,
      ),
    ];
  }
  if (id === 45 && p.runningTime) {
    const moving = v("runningTime") * 60,
      stops = v("stopCount") * v("stopDuration") * 60;
    return [
      label(
        "Time spent at stops",
        "रुकने का कुल समय",
        "ਰੁਕਣ ਦਾ ਕੁੱਲ ਸਮਾਂ",
        `${v("stopCount")} × ${number(v("stopDuration") * 60)} = ${number(stops)} ${min}`,
      ),
      label(
        "Total time",
        "कुल समय",
        "ਕੁੱਲ ਸਮਾਂ",
        `${number(moving)} + ${number(stops)} = ${number(moving + stops)} ${min}`,
      ),
      answer,
    ];
  }
  if (
    (id === 49 || id === 50) &&
    p.directionCase &&
    !p.departureMinute &&
    !p.meetingClockMinute
  ) {
    const same = p.directionCase === "SAME",
      rate = same ? Math.abs(a - b) : a + b;
    const gap = value(p.initialSeparation ?? p.headStartDistance),
      hours = value(p.meetingTime ?? p.elapsedTime);
    const lead = same
      ? t(
          "Every hour the faster vehicle gains the difference between their speeds.",
          "हर घंटे तेज़ गाड़ी दोनों चालों के अंतर जितनी दूरी ज़्यादा तय करती है।",
          "ਹਰ ਘੰਟੇ ਤੇਜ਼ ਗੱਡੀ ਦੋਵਾਂ ਚਾਲਾਂ ਦੇ ਫ਼ਰਕ ਜਿੰਨੀ ਦੂਰੀ ਵੱਧ ਤੈਅ ਕਰਦੀ ਹੈ।",
        )
      : t(
          "They move in opposite directions, so the gap changes by the sum of their speeds each hour.",
          "दिशाएँ विपरीत हैं। हर घंटे दूरी में बदलाव दोनों चालों के योग के बराबर है।",
          "ਦਿਸ਼ਾਵਾਂ ਉਲਟ ਹਨ। ਹਰ ਘੰਟੇ ਦੂਰੀ ਵਿੱਚ ਤਬਦੀਲੀ ਦੋਵਾਂ ਚਾਲਾਂ ਦੇ ਜੋੜ ਦੇ ਬਰਾਬਰ ਹੈ।",
        );
    return [
      lead,
      `${Math.max(a, b)} ${same ? "−" : "+"} ${Math.min(a, b)} = ${number(rate)} ${speed}`,
      id === 49
        ? `${number(gap)} ÷ ${number(rate)} = ${answer}`
        : `${number(rate)} × ${number(hours)} = ${answer}`,
    ];
  }

  if (
    id === 135 &&
    p.target === "CLOSED_ROUTE_OPPOSITE_MEETING_TIME" &&
    Array.isArray(p.clockwiseSegments) &&
    Array.isArray(p.counterclockwiseSegments)
  ) {
    // Stop at each corner. Between corners neither speed changes.
    const paths = [p.clockwiseSegments, p.counterclockwiseSegments].map(
      (path) =>
        path.map((s) => ({
          length: value(record(s).distance),
          speed: value(record(s).speed),
        })),
    );
    const lap = paths[0]!.reduce((x, s) => x + s.length, 0);
    const progress = paths.map((path) => ({
      path,
      next: 0,
      left: path[0]?.length ?? 0,
    }));
    const lines = [
      t(
        "They meet when their distances add up to one lap. Recalculate their combined speed whenever either runner turns a corner.",
        "पहली बार मिलने तक दोनों मिलकर एक चक्कर पूरा करते हैं। किसी भी धावक के मोड़ पर पहुँचते ही दोनों की चालों का योग फिर निकालें।",
        "ਪਹਿਲੀ ਵਾਰ ਮਿਲਣ ਤੱਕ ਦੋਵੇਂ ਰਲ ਕੇ ਇੱਕ ਚੱਕਰ ਪੂਰਾ ਕਰਦੇ ਹਨ। ਜਦੋਂ ਵੀ ਕੋਈ ਦੌੜਾਕ ਮੋੜ ਉੱਤੇ ਪਹੁੰਚੇ ਤਾਂ ਦੋਵਾਂ ਚਾਲਾਂ ਦਾ ਜੋੜ ਫਿਰ ਕੱਢੋ।",
      ),
      `${paths[0]!.map((s) => s.length).join(" + ")} = ${lap} m`,
    ];
    let gap = lap,
      elapsed = 0;
    while (gap > 1e-8) {
      const speeds = progress.map((r) => r.path[r.next]?.speed ?? 0);
      const rate = speeds[0]! + speeds[1]!;
      const untilCorner = progress.map((r, i) => r.left / speeds[i]!);
      const dt = Math.min(...untilCorner, gap / rate);
      if (!Number.isFinite(dt) || dt <= 0) return;
      if (dt === gap / rate)
        lines.push(
          label(
            "Final stretch",
            "अंतिम भाग",
            "ਆਖ਼ਰੀ ਹਿੱਸਾ",
            `${number(gap)} ÷ (${speeds.join(" + ")}) = ${number(dt)} s`,
          ),
        );
      else {
        const i = untilCorner.indexOf(dt);
        lines.push(
          label(
            "Time to the next corner",
            "अगले मोड़ तक समय",
            "ਅਗਲੇ ਮੋੜ ਤੱਕ ਸਮਾਂ",
            `${number(progress[i]!.left)} ÷ ${speeds[i]} = ${number(dt)} s`,
          ),
          label(
            "Gap left",
            "बची दूरी",
            "ਬਾਕੀ ਦੂਰੀ",
            `${number(gap)} − (${speeds.join(" + ")}) × ${number(dt)} = ${number(gap - rate * dt)} m`,
          ),
        );
      }
      for (const [i, r] of progress.entries()) {
        r.left -= speeds[i]! * dt;
        if (r.left < 1e-8) r.left = r.path[++r.next]?.length ?? 0;
      }
      elapsed += dt;
      gap -= rate * dt;
    }
    return [
      ...lines,
      label("Total time", "कुल समय", "ਕੁੱਲ ਸਮਾਂ", `${number(elapsed)} s`),
      answer,
    ];
  }

  if (id === 141 && p.a1) {
    const A = v("a1"),
      B = v("b1"),
      C = v("c1"),
      D = v("a2"),
      E = v("b2"),
      F = v("c2");
    const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
    const X = p.target === "X";
    const factor = gcd(Math.abs(X ? E : D), Math.abs(X ? B : A)) || 1;
    const mult1 = Math.abs(X ? E : D) / factor,
      mult2 = Math.abs(X ? B : A) / factor,
      add = (X ? B * E : A * D) < 0;
    const coefficient =
      (X ? A : B) * mult1 + (add ? 1 : -1) * (X ? D : E) * mult2;
    const total = C * mult1 + (add ? 1 : -1) * F * mult2;
    const eq = (x: number, y: number, z: number) =>
      `${x === 1 ? "" : x}x ${y < 0 ? "−" : "+"} ${Math.abs(y) === 1 ? "" : Math.abs(y)}y = ${z}`;
    const unknown = X ? "x" : "y",
      cancel = X ? "y" : "x";
    return [
      t(
        "Let x and y be the two speeds in the order given. Each distance is speed multiplied by time.",
        "क्रम से दोनों चालें x और y मानें। हर दूरी चाल और समय का गुणनफल है।",
        "ਕ੍ਰਮ ਅਨੁਸਾਰ ਦੋਵੇਂ ਚਾਲਾਂ x ਅਤੇ y ਮੰਨੋ। ਹਰ ਦੂਰੀ ਚਾਲ ਅਤੇ ਸਮੇਂ ਦਾ ਗੁਣਨਫਲ ਹੈ।",
      ),
      eq(A, B, C),
      eq(D, E, F),
      t(
        `Make the coefficients of ${cancel} equal in size. Then ${add ? "add" : "subtract"} the equations to remove ${cancel}.`,
        `${cancel} के गुणांकों का मान बराबर करके समीकरणों को ${add ? "जोड़ें" : "घटाएँ"}।`,
        `${cancel} ਦੇ ਗੁਣਾਂਕਾਂ ਦਾ ਮੁੱਲ ਬਰਾਬਰ ਕਰ ਕੇ ਸਮੀਕਰਨਾਂ ਨੂੰ ${add ? "ਜੋੜੋ" : "ਘਟਾਓ"}।`,
      ),
      ...(mult1 === 1 && mult2 === 1
        ? []
        : [
            eq(A * mult1, B * mult1, C * mult1),
            eq(D * mult2, E * mult2, F * mult2),
          ]),
      `${Math.abs(coefficient)}${unknown} = ${Math.abs(total)}`,
      `${unknown} = ${Math.abs(total)} ÷ ${Math.abs(coefficient)} = ${answer}`,
    ];
  }
  if (
    id === 142 &&
    p.deadline &&
    ["VALID_SET", "COUNT"].includes(String(p.target))
  ) {
    const delay = v("fixedDelay"),
      deadline = v("deadline"),
      available = deadline - delay;
    const first = Math.max(v("minimumCandidate"), Math.ceil(d / available)),
      last = v("maximumCandidate");
    if (!(available > 0 && first <= last)) return;
    return [
      label(
        "Time available for travel",
        "चलने के लिए समय",
        "ਚੱਲਣ ਲਈ ਸਮਾਂ",
        `${deadline} − ${delay} = ${available} s`,
      ),
      label(
        "Minimum speed",
        "न्यूनतम चाल",
        "ਘੱਟੋ-ਘੱਟ ਚਾਲ",
        `${d} ÷ ${available} = ${number(d / available)} m/s`,
      ),
      t(
        `The permitted whole-number speeds that meet the deadline run from ${first} to ${last} m/s, including both ends.`,
        `तय समय में पहुँचने के लिए ${first} से ${last} मीटर/सेकंड तक की सभी पूर्णांक चालें सही हैं।`,
        `ਸਮੇਂ ਸਿਰ ਪਹੁੰਚਣ ਲਈ ${first} ਤੋਂ ${last} ਮੀਟਰ/ਸਕਿੰਟ ਤੱਕ ਦੀਆਂ ਸਾਰੀਆਂ ਪੂਰਨ ਅੰਕ ਚਾਲਾਂ ਠੀਕ ਹਨ।`,
      ),
      p.target === "COUNT" ? `${last} − ${first} + 1 = ${answer}` : answer,
    ];
  }
}

const notes: Record<number, readonly [string, string, string]> = {
  120: [
    "The slower runner covers the remaining distance at the same speed. That distance and the extra time describe the same lead.",
    "धीमा धावक बची दूरी अपनी चाल से तय करता है। इसी दूरी को तय करने में लगा समय जीत का अंतर है।",
    "ਹੌਲੀ ਦੌੜਨ ਵਾਲਾ ਬਾਕੀ ਦੂਰੀ ਆਪਣੀ ਚਾਲ ਨਾਲ ਤੈਅ ਕਰਦਾ ਹੈ। ਇਸ ਦੂਰੀ ਲਈ ਲੱਗਿਆ ਸਮਾਂ ਹੀ ਜਿੱਤ ਦਾ ਫ਼ਰਕ ਹੈ।",
  ],
  113: [
    "The boat and the floating object drift with the same current. Relative to the object, the boat goes out and comes back at the same speed.",
    "नाव और तैरती वस्तु को धारा एक साथ बहाती है। वस्तु के सापेक्ष नाव की चाल जाने और लौटने में बराबर है।",
    "ਕਿਸ਼ਤੀ ਅਤੇ ਤੈਰਦੀ ਵਸਤੂ ਨੂੰ ਧਾਰਾ ਇਕੱਠੇ ਵਹਾਉਂਦੀ ਹੈ। ਵਸਤੂ ਦੇ ਮੁਕਾਬਲੇ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ ਜਾਣ ਅਤੇ ਮੁੜਨ ਵੇਲੇ ਬਰਾਬਰ ਹੈ।",
  ],
  134: [
    "Only the distance still to be covered and the time left before the deadline matter.",
    "अब बची दूरी और बचे समय से चाल निकालें।",
    "ਹੁਣ ਬਾਕੀ ਦੂਰੀ ਅਤੇ ਬਚੇ ਸਮੇਂ ਤੋਂ ਚਾਲ ਕੱਢੋ।",
  ],
  1: [
    "First express the speed in metres per second. Multiply by the number of seconds to get the distance in metres.",
    "हर सेकंड में तय दूरी को कुल सेकंड से गुणा करें।",
    "ਹਰ ਸਕਿੰਟ ਤੈਅ ਕੀਤੀ ਦੂਰੀ ਨੂੰ ਕੁੱਲ ਸਕਿੰਟਾਂ ਨਾਲ ਗੁਣਾ ਕਰੋ।",
  ],
  2: [
    "To find the distance covered in one second, divide the distance in metres by the time in seconds.",
    "एक सेकंड की दूरी के लिए कुल मीटर को कुल सेकंड से भाग दें।",
    "ਇੱਕ ਸਕਿੰਟ ਦੀ ਦੂਰੀ ਲਈ ਕੁੱਲ ਮੀਟਰਾਂ ਨੂੰ ਕੁੱਲ ਸਕਿੰਟਾਂ ਨਾਲ ਵੰਡੋ।",
  ],
  3: [
    "Divide the total distance in metres by the distance covered each second.",
    "कुल दूरी को एक सेकंड में तय दूरी से भाग दें।",
    "ਕੁੱਲ ਦੂਰੀ ਨੂੰ ਇੱਕ ਸਕਿੰਟ ਵਿੱਚ ਤੈਅ ਕੀਤੀ ਦੂਰੀ ਨਾਲ ਵੰਡੋ।",
  ],
  32: [
    "The two legs are equally long, but they can take different times. Find both times and add them.",
    "आने और जाने की दूरी बराबर है। दोनों के समय अलग निकालकर जोड़ें।",
    "ਜਾਣ ਅਤੇ ਮੁੜਨ ਦੀ ਦੂਰੀ ਬਰਾਬਰ ਹੈ। ਦੋਵਾਂ ਦੇ ਸਮੇਂ ਵੱਖਰੇ ਕੱਢ ਕੇ ਜੋੜੋ।",
  ],
  35: [
    "The time for the two parts together must equal the time for the whole trip at the average speed.",
    "दोनों भागों का समय जोड़ने पर उतना ही समय मिलना चाहिए जितना औसत चाल से पूरी दूरी तय करने में लगेगा।",
    "ਦੋਵਾਂ ਹਿੱਸਿਆਂ ਦਾ ਕੁੱਲ ਸਮਾਂ ਓਨਾ ਹੀ ਹੈ ਜਿੰਨਾ ਔਸਤ ਚਾਲ ਨਾਲ ਪੂਰਾ ਸਫ਼ਰ ਕਰਨ ਲਈ ਲੱਗੇਗਾ।",
  ],
  97: [
    "By the time the trains have passed, the front of one has travelled the length of both trains relative to the other.",
    "दोनों गाड़ियों को पूरी तरह पार करने के लिए उनकी लंबाइयों के जोड़ जितनी दूरी तय करनी होती है।",
    "ਦੋਵੇਂ ਗੱਡੀਆਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਲੰਘਣ ਲਈ ਉਨ੍ਹਾਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦੇ ਜੋੜ ਜਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕਰਦੀਆਂ ਹਨ।",
  ],
  100: [
    "The person sees the whole train pass. Use the speed of the train relative to that person.",
    "व्यक्ति के सामने से पूरी ट्रेन गुज़रती है। इसलिए व्यक्ति के सापेक्ष ट्रेन की चाल लें।",
    "ਵਿਅਕਤੀ ਅੱਗੋਂ ਪੂਰੀ ਰੇਲਗੱਡੀ ਲੰਘਦੀ ਹੈ। ਇਸ ਲਈ ਉਸ ਦੇ ਮੁਕਾਬਲੇ ਰੇਲਗੱਡੀ ਦੀ ਚਾਲ ਲਓ।",
  ],
  103: [
    "The shorter train stays alongside the longer one only until the extra length of the longer train has passed.",
    "छोटी ट्रेन तब तक पूरी तरह बड़ी ट्रेन के साथ रहती है जब तक बड़ी ट्रेन की अतिरिक्त लंबाई पार नहीं हो जाती।",
    "ਛੋਟੀ ਗੱਡੀ ਉਦੋਂ ਤੱਕ ਪੂਰੀ ਤਰ੍ਹਾਂ ਵੱਡੀ ਗੱਡੀ ਦੇ ਨਾਲ ਰਹਿੰਦੀ ਹੈ ਜਦੋਂ ਤੱਕ ਵੱਡੀ ਗੱਡੀ ਦੀ ਵਾਧੂ ਲੰਬਾਈ ਲੰਘ ਨਹੀਂ ਜਾਂਦੀ।",
  ],
  108: [
    "The current helps on one leg and slows the boat on the other. Find the time for each leg separately.",
    "धारा एक ओर नाव को तेज़ और दूसरी ओर धीमा करती है। दोनों ओर का समय अलग निकालें।",
    "ਧਾਰਾ ਇੱਕ ਪਾਸੇ ਕਿਸ਼ਤੀ ਨੂੰ ਤੇਜ਼ ਅਤੇ ਦੂਜੇ ਪਾਸੇ ਹੌਲੀ ਕਰਦੀ ਹੈ। ਦੋਵਾਂ ਪਾਸਿਆਂ ਦਾ ਸਮਾਂ ਵੱਖਰਾ ਕੱਢੋ।",
  ],
  111: [
    "The current helps one boat by exactly as much as it slows the other. Their combined approach speed is unchanged.",
    "धारा एक नाव की चाल जितनी बढ़ाती है, दूसरी की उतनी ही घटाती है। इसलिए दोनों की चालों का योग नहीं बदलता।",
    "ਧਾਰਾ ਇੱਕ ਕਿਸ਼ਤੀ ਦੀ ਚਾਲ ਜਿੰਨੀ ਵਧਾਉਂਦੀ ਹੈ, ਦੂਜੀ ਦੀ ਓਨੀ ਹੀ ਘਟਾਉਂਦੀ ਹੈ। ਇਸ ਲਈ ਦੋਵਾਂ ਚਾਲਾਂ ਦਾ ਜੋੜ ਨਹੀਂ ਬਦਲਦਾ।",
  ],
  112: [
    "The object drifts with the water. From the bank, it moves at the speed of the current.",
    "वस्तु पानी के साथ बहती है। किनारे से देखने पर उसकी चाल धारा की चाल के बराबर है।",
    "ਵਸਤੂ ਪਾਣੀ ਨਾਲ ਵਹਿੰਦੀ ਹੈ। ਕੰਢੇ ਤੋਂ ਦੇਖਣ ਉੱਤੇ ਇਸ ਦੀ ਚਾਲ ਧਾਰਾ ਦੀ ਚਾਲ ਦੇ ਬਰਾਬਰ ਹੈ।",
  ],
  114: [
    "Compare the speeds on the two trips. The boat’s own speed stays the same, so the change comes from the current.",
    "दोनों यात्राओं में नाव की अपनी चाल बराबर है। चाल का अंतर धारा में बदलाव से आता है।",
    "ਦੋਵਾਂ ਸਫ਼ਰਾਂ ਵਿੱਚ ਕਿਸ਼ਤੀ ਦੀ ਆਪਣੀ ਚਾਲ ਉਹੀ ਹੈ। ਚਾਲ ਦਾ ਫ਼ਰਕ ਧਾਰਾ ਵਿੱਚ ਤਬਦੀਲੀ ਕਾਰਨ ਹੈ।",
  ],
  115: [
    "When the winner finishes, the distance the other runner still has to cover is the winning margin.",
    "विजेता के पहुँचते समय दूसरे धावक की बची हुई दूरी ही जीत का अंतर है।",
    "ਜੇਤੂ ਦੇ ਪਹੁੰਚਣ ਵੇਲੇ ਦੂਜੇ ਦੌੜਾਕ ਦੀ ਬਾਕੀ ਦੂਰੀ ਹੀ ਜਿੱਤ ਦਾ ਫ਼ਰਕ ਹੈ।",
  ],
  129: [
    "One full turn moves the wheel forward by exactly its circumference.",
    "एक पूरा चक्कर लगाने पर पहिया अपनी परिधि जितनी दूरी तय करता है।",
    "ਇੱਕ ਪੂਰਾ ਚੱਕਰ ਲਾਉਣ ਉੱਤੇ ਪਹੀਆ ਆਪਣੇ ਘੇਰੇ ਜਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕਰਦਾ ਹੈ।",
  ],
  132: [
    "Find how far the object moves at each speed. Add those distances to get the full journey.",
    "हर चाल पर तय दूरी अलग निकालें। इन्हें जोड़ने पर कुल दूरी मिलेगी।",
    "ਹਰ ਚਾਲ ਉੱਤੇ ਤੈਅ ਦੂਰੀ ਵੱਖਰੀ ਕੱਢੋ। ਇਨ੍ਹਾਂ ਦਾ ਜੋੜ ਕੁੱਲ ਦੂਰੀ ਹੈ।",
  ],
  135: [
    "Divide each distance by its own speed before adding the travel times.",
    "हर हिस्से की दूरी को उसकी चाल से भाग दें। फिर सभी समय जोड़ें।",
    "ਹਰ ਹਿੱਸੇ ਦੀ ਦੂਰੀ ਨੂੰ ਉਸ ਦੀ ਚਾਲ ਨਾਲ ਵੰਡੋ। ਫਿਰ ਸਾਰੇ ਸਮੇਂ ਜੋੜੋ।",
  ],
};
const omit =
  /^(?:Work with the whole journey|Gap ÷ closing|Change in gap ÷|Target gap\/time|For minutes\/km,|For km\/h,|First meeting from opposite ends:|Relative speed = gap change|Substituting this distance|Work on the clock|Check:)/i;
function key(text: string) {
  return text
    .replace(/[\s.।]+/g, "")
    .replace(/seconds?$/, "s")
    .replace(/minutes?$/, "min")
    .replace(/hours?$/, "h");
}
export function studentSteps(
  id: number,
  lang: Language,
  original: string[],
  raw: unknown,
  answer: string,
) {
  const worked = solve(id, lang, raw, answer);
  if (worked?.length && !worked.some((s) => /NaN|Infinity|undefined/.test(s)))
    return worked.map(studentMath);
  const note = notes[id]?.[lang === "en" ? 0 : lang === "hi" ? 1 : 2];
  const result: string[] = [];
  const lines = original
    .flatMap((s) => s.split(/\n+/))
    .map((s) => s.trim())
    .filter(Boolean);
  if (note) result.push(note);
  for (const [i, line] of lines.entries()) {
    if (
      note &&
      id > 3 &&
      (i === 0 || (id === 113 && i === 1)) &&
      !/\d\)?\s*[+×÷−=]\s*\(?\d/.test(line) &&
      lines.length > 1
    )
      continue;
    if (omit.test(line)) continue;
    if (
      /^(?:Answer|So the answer is|Therefore, the required answer is|उत्तर|ਜਵਾਬ|ਉੱਤਰ)(?:\s*[:=]|\s)/iu.test(
        line,
      ) &&
      result.some((r) => key(r).endsWith(key(answer)))
    )
      continue;
    if (/^=\s/.test(line) && result.length) {
      result[result.length - 1] =
        result.at(-1)!.replace(/[.।]$/u, "") + " " + line;
      continue;
    }
    result.push(
      line
        .replace(/\((\d+)\)(?= [×÷+−=])/g, "$1")
        .replace("The extra time in minutes is =", "Extra time in minutes =")
        .replace(/ 1\/s(?=[.। ]|$)/g, " s⁻¹")
        .replace(/^Required value:/, "Result:")
        .replace(/^Relevant gap/, "Initial gap"),
    );
  }
  return (result.length ? result : original).map(studentMath);
}
