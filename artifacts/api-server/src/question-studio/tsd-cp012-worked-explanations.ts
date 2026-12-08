import { add, div, digits, fmt, mul, q, read, sub, UNIT, type Lang, type Q } from "./tsd-cp010-worked-explanations";

const T = {
  stage: ["Stage", "चरण", "ਪੜਾਅ"], stretch: ["Stretch", "खंड", "ਖੰਡ"],
  dist: ["distance", "दूरी", "ਦੂਰੀ"], time: ["time", "समय", "ਸਮਾਂ"],
  totalDist: ["Total distance", "कुल दूरी", "ਕੁੱਲ ਦੂਰੀ"], totalTime: ["Total time", "कुल समय", "ਕੁੱਲ ਸਮਾਂ"],
  priorDist: ["Distance covered by the earlier stages", "पहले के चरणों में तय दूरी", "ਪਹਿਲੇ ਪੜਾਵਾਂ ਵਿੱਚ ਤੈਅ ਦੂਰੀ"],
  remain: ["Distance left for the last stage", "अंतिम चरण के लिए बची दूरी", "ਆਖ਼ਰੀ ਪੜਾਅ ਲਈ ਬਚੀ ਦੂਰੀ"],
  finalSpeed: ["Speed in the last stage", "अंतिम चरण की गति", "ਆਖ਼ਰੀ ਪੜਾਅ ਦੀ ਗਤੀ"],
  cycleDist: ["Distance in one full cycle", "एक पूरे चक्र की दूरी", "ਇੱਕ ਪੂਰੇ ਚੱਕਰ ਦੀ ਦੂਰੀ"],
  cycleTime: ["Time for one full cycle", "एक पूरे चक्र का समय", "ਇੱਕ ਪੂਰੇ ਚੱਕਰ ਦਾ ਸਮਾਂ"],
  fullCycles: ["Distance in the full cycles", "पूरे चक्रों की दूरी", "ਪੂਰੇ ਚੱਕਰਾਂ ਦੀ ਦੂਰੀ"],
  partial: ["Distance in the partial stages", "अधूरे चरणों की दूरी", "ਅਧੂਰੇ ਪੜਾਵਾਂ ਦੀ ਦੂਰੀ"],
  cycleRatio: ["Distance in units of one cycle", "दूरी, एक चक्र की इकाई में", "ਦੂਰੀ, ਇੱਕ ਚੱਕਰ ਦੀ ਇਕਾਈ ਵਿੱਚ"],
  cyclesNeeded: ["Complete cycles that fit", "पूरे चक्र जो समा सकते हैं", "ਪੂਰੇ ਚੱਕਰ ਜੋ ਸਮਾ ਸਕਦੇ ਹਨ"],
  doneDist: ["Distance covered in those cycles", "उन चक्रों में तय दूरी", "ਉਨ੍ਹਾਂ ਚੱਕਰਾਂ ਵਿੱਚ ਤੈਅ ਦੂਰੀ"],
  doneTime: ["Time taken by those cycles", "उन चक्रों में लगा समय", "ਉਨ੍ਹਾਂ ਚੱਕਰਾਂ ਵਿੱਚ ਲੱਗਾ ਸਮਾਂ"],
  left: ["Distance still to cover", "अभी तय करनी शेष दूरी", "ਹਜੇ ਤੈਅ ਕਰਨ ਵਾਲੀ ਦੂਰੀ"],
  fullStageNext: ["Time after the full stage", "पूरे चरण के बाद समय", "ਪੂਰੇ ਪੜਾਅ ਤੋਂ ਬਾਅਦ ਸਮਾਂ"],
  lastBit: ["Time for the last bit at this stage's speed", "इस चरण की गति से अंतिम भाग का समय", "ਇਸ ਪੜਾਅ ਦੀ ਗਤੀ ਨਾਲ ਆਖ਼ਰੀ ਹਿੱਸੇ ਦਾ ਸਮਾਂ"],
  blockDist: ["Distance in one moving spell", "एक चलने वाले दौर में दूरी", "ਇੱਕ ਚੱਲਣ ਵਾਲੇ ਦੌਰ ਵਿੱਚ ਦੂਰੀ"],
  spellsRaw: ["Moving spells needed", "आवश्यक चलने वाले दौर", "ਲੋੜੀਂਦੇ ਚੱਲਣ ਵਾਲੇ ਦੌਰ"],
  spellsUp: ["Rounded up to whole spells", "पूरे दौर के लिए ऊपर पूर्णांक में", "ਪੂਰੇ ਦੌਰਾਂ ਲਈ ਉੱਪਰ ਪੂਰਨ ਅੰਕ ਵਿੱਚ"],
  rests: ["Rests (none after arrival)", "विश्राम (पहुँचने के बाद नहीं)", "ਆਰਾਮ (ਪਹੁੰਚਣ ਤੋਂ ਬਾਅਦ ਨਹੀਂ)"],
  walk: ["Time spent moving", "चलने में लगा समय", "ਚੱਲਣ ਵਿੱਚ ਲੱਗਾ ਸਮਾਂ"],
  restTotal: ["Total rest time", "कुल विश्राम समय", "ਕੁੱਲ ਆਰਾਮ ਸਮਾਂ"],
  restEach: ["Length of each rest", "हर विश्राम की अवधि", "ਹਰ ਆਰਾਮ ਦੀ ਮਿਆਦ"],
  raceDist: ["Race distance", "दौड़ की दूरी", "ਦੌੜ ਦੀ ਦੂਰੀ"],
  fastT: ["Faster runner's finish time", "तेज़ धावक के पहुँचने का समय", "ਤੇਜ਼ ਦੌੜਾਕ ਦੇ ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ"],
  slowD: ["Slower runner's distance in that time", "उतने समय में धीमे धावक की दूरी", "ਉਸ ਸਮੇਂ ਵਿੱਚ ਹੌਲੀ ਦੌੜਾਕ ਦੀ ਦੂਰੀ"],
  head: ["Head start needed", "आवश्यक बढ़त", "ਲੋੜੀਂਦੀ ਅਗੇਤ"],
  pos: ["Slower runner's position with the head start", "बढ़त सहित धीमे धावक की स्थिति", "ਅਗੇਤ ਸਮੇਤ ਹੌਲੀ ਦੌੜਾਕ ਦੀ ਸਥਿਤੀ"],
  intoLap: ["Distance into the current lap", "वर्तमान चक्कर में तय दूरी", "ਮੌਜੂਦਾ ਚੱਕਰ ਵਿੱਚ ਤੈਅ ਦੂਰੀ"],
  toFinish: ["Distance left to the finish point", "समाप्ति बिंदु तक शेष दूरी", "ਸਮਾਪਤੀ ਬਿੰਦੂ ਤੱਕ ਬਾਕੀ ਦੂਰੀ"],
  relSpeed: ["Relative speed", "सापेक्ष गति", "ਸਾਪੇਖ ਗਤੀ"],
  gap: ["Gap to close", "पाटने वाला अंतर", "ਪੂਰਨ ਵਾਲਾ ਅੰਤਰ"],
  overtake: ["Time to overtake", "आगे निकलने का समय", "ਅੱਗੇ ਲੰਘਣ ਦਾ ਸਮਾਂ"],
  lapNote: ["one full lap, because both start together", "एक पूरा चक्कर, क्योंकि दोनों साथ शुरू करते हैं", "ਇੱਕ ਪੂਰਾ ਚੱਕਰ, ਕਿਉਂਕਿ ਦੋਵੇਂ ਇਕੱਠੇ ਸ਼ੁਰੂ ਕਰਦੇ ਹਨ"],
} as const;
const IDX = { en: 0, hi: 1, pa: 2 } as const;
const one = q(1n);
const floorQ = (a: Q) => q(a.n / a.d - (a.n % a.d < 0n ? 1n : 0n));
const ceilQ = (a: Q) => q(a.n / a.d + (a.n % a.d > 0n ? 1n : 0n));

type Stage = { speed: Q; duration?: Q; distance?: Q };
const stageList = (v: unknown): Stage[] | null => {
  if (!Array.isArray(v)) return null;
  const out: Stage[] = [];
  for (const s of v as Record<string, unknown>[]) {
    const speed = read(s.speed); if (!speed) return null;
    out.push({ speed, duration: read(s.duration) ?? undefined, distance: read(s.distance) ?? undefined });
  }
  return out;
};

export function tsdCp012WorkedLines(args: { language: Lang; input: unknown; answer: string; flatExplanation: string }): string[] | null {
  const i = args.input as Record<string, unknown> | undefined;
  if (!i || typeof i.authorityKey !== "string") return null;
  if (!["discreteSpeedProgramState", "periodicTravelRestProgramState", "closedTrackRaceSynthesisState"].includes(i.authorityKey)) return null;
  const lang = args.language, u = UNIT[lang], x = IDX[lang];
  const steps: string[] = [];
  const f = fmt;
  const put = (label: string, expr: string, value: Q, unit = "") => {
    steps.push(`${label}: ${expr ? `${expr} = ` : ""}${f(value)}${unit ? ` ${unit}` : ""}`);
    return value;
  };
  const sum = (label: string, parts: Q[], unit: string) => parts.length === 1 ? parts[0] : put(label, parts.map(f).join(" + "), parts.reduce(add), unit);
  const num = (name: string) => read(i[name]);
  let result: Q | null = null;
  try {
    if (i.authorityKey === "discreteSpeedProgramState") {
      switch (i.target) {
        case "TOTAL_DISTANCE": {
          const st = stageList(i.stages); if (!st || st.some((s) => !s.duration)) return null;
          const parts = st.map((s, k) => put(`${T.stage[x]} ${k + 1} ${T.dist[x]}`, `${f(s.speed)} × ${f(s.duration!)}`, mul(s.speed, s.duration!), u.m));
          result = sum(T.totalDist[x], parts, u.m); break;
        }
        case "TOTAL_TIME": {
          const st = stageList(i.stages); if (!st || st.some((s) => !s.distance)) return null;
          const parts = st.map((s, k) => put(`${T.stretch[x]} ${k + 1} ${T.time[x]}`, `${f(s.distance!)} ÷ ${f(s.speed)}`, div(s.distance!, s.speed), u.s));
          result = sum(T.totalTime[x], parts, u.s); break;
        }
        case "UNKNOWN_FINAL_SPEED": {
          const st = stageList(i.priorStages), fd = num("finalDuration"), tot = num("totalDistance"); if (!st || !fd || !tot || st.some((s) => !s.duration)) return null;
          const parts = st.map((s, k) => put(`${T.stage[x]} ${k + 1} ${T.dist[x]}`, `${f(s.speed)} × ${f(s.duration!)}`, mul(s.speed, s.duration!), u.m));
          const prior = parts.length > 1 ? put(T.priorDist[x], parts.map(f).join(" + "), parts.reduce(add), u.m) : parts[0];
          const rem = put(T.remain[x], `${f(tot)} − ${f(prior)}`, sub(tot, prior), u.m);
          result = put(T.finalSpeed[x], `${f(rem)} ÷ ${f(fd)}`, div(rem, fd), u.v); break;
        }
        case "PERIODIC_DISTANCE": {
          const cy = stageList(i.cycle), pa = stageList(i.partialStages), n = num("fullCycles") ?? q(BigInt(String(i.fullCycles ?? "x")));
          if (!cy || !pa || cy.some((s) => !s.duration) || pa.some((s) => !s.duration)) return null;
          const cparts = cy.map((s, k) => put(`${T.stage[x]} ${k + 1} ${T.dist[x]}`, `${f(s.speed)} × ${f(s.duration!)}`, mul(s.speed, s.duration!), u.m));
          const cd = cparts.length > 1 ? put(T.cycleDist[x], cparts.map(f).join(" + "), cparts.reduce(add), u.m) : cparts[0];
          const full = put(T.fullCycles[x], `${f(cd)} × ${f(n)}`, mul(cd, n), u.m);
          const pparts = pa.map((s) => put(T.partial[x], `${f(s.speed)} × ${f(s.duration!)}`, mul(s.speed, s.duration!), u.m));
          const pd = pparts.length > 1 ? put(T.partial[x], pparts.map(f).join(" + "), pparts.reduce(add), u.m) : pparts[0];
          result = put(T.totalDist[x], `${f(full)} + ${f(pd)}`, add(full, pd), u.m); break;
        }
        case "EXACT_TIME_TO_DISTANCE_IN_REPEATING_CYCLE": {
          const cy = stageList(i.cycle), D = num("distance"); if (!cy || !D || cy.some((s) => !s.duration)) return null;
          const cparts = cy.map((s, k) => put(`${T.stage[x]} ${k + 1} ${T.dist[x]}`, `${f(s.speed)} × ${f(s.duration!)}`, mul(s.speed, s.duration!), u.m));
          const cd = cparts.length > 1 ? put(T.cycleDist[x], cparts.map(f).join(" + "), cparts.reduce(add), u.m) : cparts[0];
          const ct = cy.length > 1 ? put(T.cycleTime[x], cy.map((s) => f(s.duration!)).join(" + "), cy.map((s) => s.duration!).reduce(add), u.s) : cy[0].duration!;
          const ratio = div(D, cd);
          const n = ratio.d === 1n ? put(T.cyclesNeeded[x], `${f(D)} ÷ ${f(cd)}`, ratio)
            : (put(T.cycleRatio[x], `${f(D)} ÷ ${f(cd)}`, ratio), put(T.cyclesNeeded[x], "", floorQ(ratio)));
          const dd = put(T.doneDist[x], `${f(n)} × ${f(cd)}`, mul(n, cd), u.m);
          let time = put(T.doneTime[x], `${f(n)} × ${f(ct)}`, mul(n, ct), u.s);
          let rem = sub(D, dd);
          if (rem.n !== 0n) {
            rem = put(T.left[x], `${f(D)} − ${f(dd)}`, rem, u.m);
            for (const s of cy) {
              const sd = mul(s.speed, s.duration!);
              if (rem.n > 0n && (rem.n * sd.d > sd.n * rem.d)) {
                time = put(T.fullStageNext[x], `${f(time)} + ${f(s.duration!)}`, add(time, s.duration!), u.s);
                rem = put(T.left[x], `${f(rem)} − ${f(sd)}`, sub(rem, sd), u.m);
              } else {
                const bit = put(T.lastBit[x], `${f(rem)} ÷ ${f(s.speed)}`, div(rem, s.speed), u.s);
                time = put(T.totalTime[x], `${f(time)} + ${f(bit)}`, add(time, bit), u.s); break;
              }
            }
          }
          result = time; break;
        }
        default: return null;
      }
    } else if (i.authorityKey === "periodicTravelRestProgramState") {
      const D = num("distance"), v = num("travelSpeed"), t = num("travelDurationPerBlock"); if (!D || !v || !t) return null;
      const bd = put(T.blockDist[x], `${f(v)} × ${f(t)}`, mul(v, t), u.m);
      const raw = div(D, bd);
      const spells = raw.d === 1n ? put(T.spellsRaw[x], `${f(D)} ÷ ${f(bd)}`, raw) : (put(T.spellsRaw[x], `${f(D)} ÷ ${f(bd)}`, raw), put(T.spellsUp[x], "", ceilQ(raw)));
      const rests = put(T.rests[x], `${f(spells)} − 1`, sub(spells, one));
      if (i.target === "REST_COUNT") result = rests;
      else {
        const walk = put(T.walk[x], `${f(D)} ÷ ${f(v)}`, div(D, v), u.s);
        if (i.target === "COMPLETION_TIME") {
          const rd = num("restDuration"); if (!rd) return null;
          const rt = put(T.restTotal[x], `${f(rests)} × ${f(rd)}`, mul(rests, rd), u.s);
          result = put(T.totalTime[x], `${f(walk)} + ${f(rt)}`, add(walk, rt), u.s);
        } else if (i.target === "REST_DURATION") {
          const el = num("totalElapsedTime"); if (!el || rests.n === 0n) return null;
          const rt = put(T.restTotal[x], `${f(el)} − ${f(walk)}`, sub(el, walk), u.s);
          result = put(T.restEach[x], `${f(rt)} ÷ ${f(rests)}`, div(rt, rests), u.s);
        } else return null;
      }
    } else {
      const L = num("trackLength"), f1 = num("fasterSpeed"), s1 = num("slowerSpeed"); if (!L || !f1 || !s1) return null;
      const laps = q(BigInt(String(i.raceLaps ?? "1")));
      if (i.target === "FIRST_OVERTAKE_TIME") {
        const hs = num("slowerHeadStart") ?? q(0n);
        const rel = put(T.relSpeed[x], `${f(f1)} − ${f(s1)}`, sub(f1, s1), u.v);
        const gap = hs.n === 0n ? (steps.push(`${T.gap[x]}: ${f(L)} ${u.m} (${T.lapNote[x]})`), L) : put(T.gap[x], "", hs, u.m);
        result = put(T.overtake[x], `${f(gap)} ÷ ${f(rel)}`, div(gap, rel), u.s);
      } else {
        const D = laps.n === 1n ? (steps.push(`${T.raceDist[x]}: ${f(L)} ${u.m}`), L) : put(T.raceDist[x], `${f(L)} × ${f(laps)}`, mul(L, laps), u.m);
        const tf = put(T.fastT[x], `${f(D)} ÷ ${f(f1)}`, div(D, f1), u.s);
        const sd = put(T.slowD[x], `${f(tf)} × ${f(s1)}`, mul(tf, s1), u.m);
        if (i.target === "HEAD_START_FOR_DEAD_HEAT") result = put(T.head[x], `${f(D)} − ${f(sd)}`, sub(D, sd), u.m);
        else if (i.target === "TRACK_GAP_AT_FASTER_FINISH") {
          const hs = num("slowerHeadStart") ?? q(0n);
          const pos = hs.n === 0n ? sd : put(T.pos[x], `${f(sd)} + ${f(hs)}`, add(sd, hs), u.m);
          const k = floorQ(div(pos, L));
          const into = k.n === 0n ? pos : put(T.intoLap[x], `${f(pos)} − ${f(k)} × ${f(L)}`, sub(pos, mul(k, L)), u.m);
          result = into.n === 0n ? q(0n) : put(T.toFinish[x], `${f(L)} − ${f(into)}`, sub(L, into), u.m);
        } else return null;
      }
    }
  } catch { return null; }
  if (!result || digits(args.answer) !== digits(fmt(result))) return null;
  const paragraphs = args.flatExplanation.split(/\n\n/u).filter((p) => p.trim());
  const isArith = (p: string) => /\d\s*[÷×−+]\s*[\d(]|\d\)\s*[÷×−+]/u.test(p);
  const guide = paragraphs.filter((p) => !isArith(p));
  const head = guide.slice(0, 1), tail = guide.slice(-1);
  if (lang !== "en" && [...head, ...tail].some((p) => /[A-Za-z]{2,}/u.test(p))) return null;
  return [...head, ...steps, ...(tail.length && tail[0] !== head[0] ? tail : [])];
}
