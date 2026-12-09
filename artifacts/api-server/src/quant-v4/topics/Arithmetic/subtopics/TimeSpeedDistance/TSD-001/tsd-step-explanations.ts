/**
 * Answer-first, step-by-step explanations for the most commonly asked CP-005
 * (post-meeting, one-turn shuttle) and CP-006 (circular track) task kinds, in
 * English, Hindi and Punjabi. Each builder re-derives the answer from the
 * question's own numbers and returns null if it disagrees with the frozen
 * answer, so the existing explanation is then kept unchanged.
 */
export type TsdLang = "en" | "hi" | "pa";

interface Fr { readonly n: number; readonly d: number }
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fr = (n: number, d = 1): Fr => {
  const g = gcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  return { n: (s * n) / g, d: (s * d) / g };
};
const add = (a: Fr, b: Fr) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Fr, b: Fr) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Fr, b: Fr) => fr(a.n * b.n, a.d * b.d);
const div = (a: Fr, b: Fr) => fr(a.n * b.d, a.d * b.n);
const val = (a: Fr) => a.n / a.d;
const floorFr = (a: Fr) => Math.floor(a.n / a.d + 1e-12);
const eq = (a: Fr, b: Fr) => a.n === b.n && a.d === b.d;

function parse(v: unknown): Fr {
  if (typeof v === "number") return fr(v);
  if (v && typeof v === "object") {
    const o = v as { numerator?: unknown; denominator?: unknown };
    return fr(Number(o.numerator), Number(o.denominator ?? 1));
  }
  const m = String(v).match(/^(-?\d+)(?:\/(\d+))?$/u);
  if (!m) throw new Error("bad rational");
  return fr(Number(m[1]), Number(m[2] ?? 1));
}

/** plain number / mixed number ("12 1/4", "7/20") — the style the questions already use */
function mixed(a: Fr): string {
  if (a.d === 1) return String(a.n);
  const w = Math.trunc(a.n / a.d);
  const r = Math.abs(a.n) - Math.abs(w) * a.d;
  return w === 0 ? `${a.n}/${a.d}` : `${w} ${r}/${a.d}`;
}
/** decimal when it terminates quickly, else an improper fraction in brackets */
function dec(a: Fr): string {
  if (a.d === 1) return String(a.n);
  for (const k of [10, 100, 1000]) if ((a.n * k) % a.d === 0) return String(val(a));
  return `(${a.n}/${a.d})`;
}
const sq = (a: Fr) => mul(a, a);
function isqrt(x: number): number | null {
  const r = Math.round(Math.sqrt(x));
  return r * r === x ? r : null;
}
function lcmFr(list: Fr[]): Fr {
  const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
  let n = list[0]!.n, d = list[0]!.d;
  for (const x of list.slice(1)) { n = lcm(n, x.n); d = gcd(d, x.d); }
  return fr(n, d);
}

const UNIT = {
  hour: { en: ["hour", "hours"], hi: ["घंटा", "घंटे"], pa: ["ਘੰਟਾ", "ਘੰਟੇ"] },
  minute: { en: ["minute", "minutes"], hi: ["मिनट", "मिनट"], pa: ["ਮਿੰਟ", "ਮਿੰਟ"] },
  lap: { en: ["lap", "laps"], hi: ["चक्कर", "चक्कर"], pa: ["ਚੱਕਰ", "ਚੱਕਰ"] },
} as const;
const unitWord = (k: keyof typeof UNIT, l: TsdLang, n: number) => UNIT[k][l][n === 1 ? 0 : 1];

/** hours (as a rational) → "1 hour 36 minutes" in the question's own style */
function hours(a: Fr, l: TsdLang): string {
  const h = Math.floor(val(a) + 1e-12);
  const rest = sub(a, fr(h));
  const m = mul(rest, fr(60));
  const parts: string[] = [];
  if (h > 0) parts.push(`${h} ${unitWord("hour", l, h)}`);
  if (m.n !== 0) parts.push(`${mixed(m)} ${unitWord("minute", l, 2)}`);
  return parts.length ? parts.join(" ") : `0 ${unitWord("minute", l, 2)}`;
}
const mins = (a: Fr, l: TsdLang) => `${mixed(a)} ${unitWord("minute", l, a.d === 1 ? a.n : 2)}`;
const tokens = (s: string) => (s.match(/\d+/gu) ?? []).join(",");

type Pick = (en: string, hi: string, pa: string) => string;
export interface TsdStepResult { lines: string[]; answer: string }
type Builder = (x: Record<string, unknown>, l: TsdLang, t: Pick) => TsdStepResult | null;

const A = "A", B = "B";
function ratioFromTimes(tA: Fr, tB: Fr): { a: number; b: number; mA: Fr; mB: Fr; p: number; q: number } | null {
  const mA = mul(tA, fr(60)), mB = mul(tB, fr(60));
  if (mA.d !== 1 || mB.d !== 1) return null;
  const r = div(mB, mA);
  const a = isqrt(r.n), b = isqrt(r.d);
  if (a === null || b === null) return null;
  return { a, b, mA, mB, p: r.n, q: r.d };
}

const BUILDERS: Record<string, Builder> = {
  findSpeedRatioFromPostMeetingArrivalTimes: (x, l, t) => {
    const r = ratioFromTimes(parse(x.postMeetingTimeA), parse(x.postMeetingTimeB));
    if (!r) return null;
    return {
      answer: `${r.a}:${r.b}`,
      lines: [
        t(`Write both times in minutes: after meeting, A needs ${r.mA.n} minutes and B needs ${r.mB.n} minutes.`,
          `दोनों समय मिनट में लिखें: मिलने के बाद A को ${r.mA.n} मिनट और B को ${r.mB.n} मिनट लगते हैं।`,
          `ਦੋਵੇਂ ਸਮੇਂ ਮਿੰਟਾਂ ਵਿੱਚ ਲਿਖੋ: ਮਿਲਣ ਤੋਂ ਬਾਅਦ A ਨੂੰ ${r.mA.n} ਮਿੰਟ ਅਤੇ B ਨੂੰ ${r.mB.n} ਮਿੰਟ ਲੱਗਦੇ ਹਨ।`),
        t(`After the meeting, A covers the distance B had already travelled, and B covers the distance A had already travelled. So (A's speed)² : (B's speed)² = ${r.mB.n} : ${r.mA.n} = ${r.p} : ${r.q}.`,
          `मिलने के बाद A वही दूरी तय करता है जो B पहले चल चुका था, और B वही जो A पहले चल चुका था। इसलिए (A की गति)² : (B की गति)² = ${r.mB.n} : ${r.mA.n} = ${r.p} : ${r.q}।`,
          `ਮਿਲਣ ਤੋਂ ਬਾਅਦ A ਉਹੀ ਦੂਰੀ ਤੈਅ ਕਰਦਾ ਹੈ ਜੋ B ਪਹਿਲਾਂ ਚੱਲ ਚੁੱਕਾ ਸੀ, ਅਤੇ B ਉਹੀ ਜੋ A ਪਹਿਲਾਂ ਚੱਲ ਚੁੱਕਾ ਸੀ। ਇਸ ਲਈ (A ਦੀ ਰਫ਼ਤਾਰ)² : (B ਦੀ ਰਫ਼ਤਾਰ)² = ${r.mB.n} : ${r.mA.n} = ${r.p} : ${r.q}।`),
        t(`Take the square root of both sides: A : B = ${r.a} : ${r.b}.`,
          `दोनों ओर का वर्गमूल लें: A : B = ${r.a} : ${r.b}।`,
          `ਦੋਵੇਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗਮੂਲ ਲਓ: A : B = ${r.a} : ${r.b}।`),
      ],
    };
  },

  findTotalDistanceFromPostMeetingTimes: (x, l, t) => {
    const sA = parse(x.speedA), tA = parse(x.postMeetingTimeA), tB = parse(x.postMeetingTimeB);
    const r = ratioFromTimes(tA, tB);
    if (!r) return null;
    const sB = div(mul(sA, fr(r.b)), fr(r.a));
    const dA = mul(sA, tA), dB = mul(sB, tB), total = add(dA, dB);
    return {
      answer: `${mixed(total)} km`,
      lines: [
        t(`Speed ratio from the post-meeting times: A : B = √(${r.mB.n} : ${r.mA.n}) = ${r.a} : ${r.b}, since after meeting each one covers what the other had covered.`,
          `मिलने के बाद के समयों से गति अनुपात: A : B = √(${r.mB.n} : ${r.mA.n}) = ${r.a} : ${r.b}, क्योंकि मिलने के बाद हर एक वही दूरी तय करता है जो दूसरा पहले तय कर चुका था।`,
          `ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਦੇ ਸਮਿਆਂ ਤੋਂ ਰਫ਼ਤਾਰ ਅਨੁਪਾਤ: A : B = √(${r.mB.n} : ${r.mA.n}) = ${r.a} : ${r.b}, ਕਿਉਂਕਿ ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਹਰ ਕੋਈ ਉਹੀ ਦੂਰੀ ਤੈਅ ਕਰਦਾ ਹੈ ਜੋ ਦੂਜਾ ਪਹਿਲਾਂ ਕਰ ਚੁੱਕਾ ਸੀ।`),
        t(`B's speed = ${mixed(sA)} × ${r.b}/${r.a} = ${mixed(sB)} km/h.`,
          `B की गति = ${mixed(sA)} × ${r.b}/${r.a} = ${mixed(sB)} km/h।`,
          `B ਦੀ ਰਫ਼ਤਾਰ = ${mixed(sA)} × ${r.b}/${r.a} = ${mixed(sB)} km/h।`),
        t(`After the meeting A covers ${mixed(sA)} × ${dec(tA)} = ${mixed(dA)} km and B covers ${mixed(sB)} × ${dec(tB)} = ${mixed(dB)} km.`,
          `मिलने के बाद A ${mixed(sA)} × ${dec(tA)} = ${mixed(dA)} km और B ${mixed(sB)} × ${dec(tB)} = ${mixed(dB)} km चलता है।`,
          `ਮਿਲਣ ਤੋਂ ਬਾਅਦ A ${mixed(sA)} × ${dec(tA)} = ${mixed(dA)} km ਅਤੇ B ${mixed(sB)} × ${dec(tB)} = ${mixed(dB)} km ਚੱਲਦਾ ਹੈ।`),
        t(`These two parts together make the whole route: PQ = ${mixed(dA)} + ${mixed(dB)} = ${mixed(total)} km.`,
          `ये दोनों भाग मिलकर पूरा मार्ग बनाते हैं: PQ = ${mixed(dA)} + ${mixed(dB)} = ${mixed(total)} km।`,
          `ਇਹ ਦੋਵੇਂ ਹਿੱਸੇ ਮਿਲ ਕੇ ਪੂਰਾ ਰਸਤਾ ਬਣਾਉਂਦੇ ਹਨ: PQ = ${mixed(dA)} + ${mixed(dB)} = ${mixed(total)} km।`),
      ],
    };
  },

  findSpeedsFromPostMeetingTimesAndDistance: (x, l, t) => {
    const L = parse(x.routeDistance), tA = parse(x.postMeetingTimeA), tB = parse(x.postMeetingTimeB);
    const r = ratioFromTimes(tA, tB);
    if (!r) return null;
    const denom = add(mul(fr(r.a), tA), mul(fr(r.b), tB));
    const k = div(L, denom);
    const sA = mul(k, fr(r.a)), sB = mul(k, fr(r.b));
    return {
      answer: `${mixed(sA)} km/h and ${mixed(sB)} km/h`,
      lines: [
        t(`Speed ratio from the post-meeting times: A : B = √(${r.mB.n} : ${r.mA.n}) = ${r.a} : ${r.b}. Let the speeds be ${r.a}k and ${r.b}k.`,
          `मिलने के बाद के समयों से गति अनुपात: A : B = √(${r.mB.n} : ${r.mA.n}) = ${r.a} : ${r.b}। गतियाँ ${r.a}k और ${r.b}k मानें।`,
          `ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਦੇ ਸਮਿਆਂ ਤੋਂ ਰਫ਼ਤਾਰ ਅਨੁਪਾਤ: A : B = √(${r.mB.n} : ${r.mA.n}) = ${r.a} : ${r.b}। ਰਫ਼ਤਾਰਾਂ ${r.a}k ਅਤੇ ${r.b}k ਮੰਨੋ।`),
        t(`The two post-meeting parts make the whole route: ${r.a}k × ${dec(tA)} + ${r.b}k × ${dec(tB)} = ${mixed(L)}, so ${mixed(denom)}k = ${mixed(L)}.`,
          `मिलने के बाद के दोनों भाग पूरा मार्ग बनाते हैं: ${r.a}k × ${dec(tA)} + ${r.b}k × ${dec(tB)} = ${mixed(L)}, इसलिए ${mixed(denom)}k = ${mixed(L)}।`,
          `ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਦੇ ਦੋਵੇਂ ਹਿੱਸੇ ਪੂਰਾ ਰਸਤਾ ਬਣਾਉਂਦੇ ਹਨ: ${r.a}k × ${dec(tA)} + ${r.b}k × ${dec(tB)} = ${mixed(L)}, ਇਸ ਲਈ ${mixed(denom)}k = ${mixed(L)}।`),
        t(`k = ${mixed(L)} ÷ ${mixed(denom)} = ${mixed(k)}, so A = ${r.a} × ${mixed(k)} = ${mixed(sA)} km/h and B = ${r.b} × ${mixed(k)} = ${mixed(sB)} km/h.`,
          `k = ${mixed(L)} ÷ ${mixed(denom)} = ${mixed(k)}, इसलिए A = ${r.a} × ${mixed(k)} = ${mixed(sA)} km/h और B = ${r.b} × ${mixed(k)} = ${mixed(sB)} km/h।`,
          `k = ${mixed(L)} ÷ ${mixed(denom)} = ${mixed(k)}, ਇਸ ਲਈ A = ${r.a} × ${mixed(k)} = ${mixed(sA)} km/h ਅਤੇ B = ${r.b} × ${mixed(k)} = ${mixed(sB)} km/h।`),
      ],
    };
  },

  findMeetingPointFromPostMeetingTimes: (x, l, t) => {
    const L = parse(x.routeDistance), tA = parse(x.postMeetingTimeA), tB = parse(x.postMeetingTimeB);
    const r = ratioFromTimes(tA, tB);
    if (!r) return null;
    const pm = mul(L, fr(r.a, r.a + r.b));
    return {
      answer: `${mixed(pm)} km`,
      lines: [
        t(`Speed ratio from the post-meeting times: A : B = √(${r.mB.n} : ${r.mA.n}) = ${r.a} : ${r.b}.`,
          `मिलने के बाद के समयों से गति अनुपात: A : B = √(${r.mB.n} : ${r.mA.n}) = ${r.a} : ${r.b}।`,
          `ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਦੇ ਸਮਿਆਂ ਤੋਂ ਰਫ਼ਤਾਰ ਅਨੁਪਾਤ: A : B = √(${r.mB.n} : ${r.mA.n}) = ${r.a} : ${r.b}।`),
        t(`They start together, so before meeting they cover distances in the same ratio ${r.a} : ${r.b}. A's share of PQ is ${r.a}/${r.a + r.b}.`,
          `दोनों साथ चलते हैं, इसलिए मिलने तक वे दूरियाँ उसी अनुपात ${r.a} : ${r.b} में तय करते हैं। PQ में A का हिस्सा ${r.a}/${r.a + r.b} है।`,
          `ਦੋਵੇਂ ਇਕੱਠੇ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਮਿਲਣ ਤੱਕ ਉਹ ਦੂਰੀਆਂ ਉਸੇ ਅਨੁਪਾਤ ${r.a} : ${r.b} ਵਿੱਚ ਤੈਅ ਕਰਦੇ ਹਨ। PQ ਵਿੱਚ A ਦਾ ਹਿੱਸਾ ${r.a}/${r.a + r.b} ਹੈ।`),
        t(`Distance from P = ${mixed(L)} × ${r.a}/${r.a + r.b} = ${mixed(pm)} km.`,
          `P से दूरी = ${mixed(L)} × ${r.a}/${r.a + r.b} = ${mixed(pm)} km।`,
          `P ਤੋਂ ਦੂਰੀ = ${mixed(L)} × ${r.a}/${r.a + r.b} = ${mixed(pm)} km।`),
      ],
    };
  },

  findPostMeetingArrivalTimeFromSpeedRatio: (x, l, t) => {
    const L = parse(x.routeDistance), sA = parse(x.speedA), ratio = parse(x.speedRatio);
    const target = String(x.targetPostBody ?? "A");
    const sB = div(sA, ratio);
    const a = ratio.n, b = ratio.d;
    const dA = mul(L, fr(a, a + b)), dB = sub(L, dA);
    const timeA = div(sub(L, dA), sA), timeB = div(dA, sB);
    const out = target === "B" ? timeB : timeA;
    return {
      answer: hours(out, l),
      lines: [
        t(`B's speed = ${mixed(sA)} × ${b}/${a} = ${mixed(sB)} km/h.`,
          `B की गति = ${mixed(sA)} × ${b}/${a} = ${mixed(sB)} km/h।`,
          `B ਦੀ ਰਫ਼ਤਾਰ = ${mixed(sA)} × ${b}/${a} = ${mixed(sB)} km/h।`),
        t(`They start together, so they meet when A has covered ${a}/${a + b} of PQ: ${mixed(L)} × ${a}/${a + b} = ${mixed(dA)} km from P. B has covered ${mixed(dB)} km.`,
          `दोनों साथ चलते हैं, इसलिए जब A PQ का ${a}/${a + b} भाग तय कर लेता है तब वे मिलते हैं: ${mixed(L)} × ${a}/${a + b} = P से ${mixed(dA)} km। तब B ${mixed(dB)} km चल चुका होता है।`,
          `ਦੋਵੇਂ ਇਕੱਠੇ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਜਦੋਂ A PQ ਦਾ ${a}/${a + b} ਹਿੱਸਾ ਤੈਅ ਕਰ ਲੈਂਦਾ ਹੈ ਤਦ ਉਹ ਮਿਲਦੇ ਹਨ: ${mixed(L)} × ${a}/${a + b} = P ਤੋਂ ${mixed(dA)} km। ਤਦ B ${mixed(dB)} km ਚੱਲ ਚੁੱਕਾ ਹੁੰਦਾ ਹੈ।`),
        target === "B"
          ? t(`After meeting, B still has A's part to cover: ${mixed(dA)} km at ${mixed(sB)} km/h, so time = ${mixed(dA)} ÷ ${mixed(sB)} = ${hours(timeB, l)}.`,
              `मिलने के बाद B को A वाला भाग तय करना है: ${mixed(dA)} km, ${mixed(sB)} km/h से, इसलिए समय = ${mixed(dA)} ÷ ${mixed(sB)} = ${hours(timeB, l)}।`,
              `ਮਿਲਣ ਤੋਂ ਬਾਅਦ B ਨੂੰ A ਵਾਲਾ ਹਿੱਸਾ ਤੈਅ ਕਰਨਾ ਹੈ: ${mixed(dA)} km, ${mixed(sB)} km/h ਨਾਲ, ਇਸ ਲਈ ਸਮਾਂ = ${mixed(dA)} ÷ ${mixed(sB)} = ${hours(timeB, l)}।`)
          : t(`After meeting, A still has B's part to cover: ${mixed(dB)} km at ${mixed(sA)} km/h, so time = ${mixed(dB)} ÷ ${mixed(sA)} = ${hours(timeA, l)}.`,
              `मिलने के बाद A को B वाला भाग तय करना है: ${mixed(dB)} km, ${mixed(sA)} km/h से, इसलिए समय = ${mixed(dB)} ÷ ${mixed(sA)} = ${hours(timeA, l)}।`,
              `ਮਿਲਣ ਤੋਂ ਬਾਅਦ A ਨੂੰ B ਵਾਲਾ ਹਿੱਸਾ ਤੈਅ ਕਰਨਾ ਹੈ: ${mixed(dB)} km, ${mixed(sA)} km/h ਨਾਲ, ਇਸ ਲਈ ਸਮਾਂ = ${mixed(dB)} ÷ ${mixed(sA)} = ${hours(timeA, l)}।`),
      ],
    };
  },
};

/** one-turn shuttle: both start at P, the faster A turns back at Q */
function shuttle(x: Record<string, unknown>) {
  const L = parse(x.routeDistance), sA = parse(x.speedA), sB = parse(x.speedB);
  const comb = add(sA, sB);
  const time = div(mul(fr(2), L), comb);
  return { L, sA, sB, comb, time, dA: mul(sA, time), dB: mul(sB, time) };
}
function shuttleHead(s: ReturnType<typeof shuttle>, t: Pick): string[] {
  return [
    t(`A reaches Q, turns back and meets B on the way. At that moment A has gone to Q and part of the way back, while B has only gone forward from P. Together they have covered PQ twice: 2 × ${mixed(s.L)} = ${mixed(mul(fr(2), s.L))} km.`,
      `A, Q तक पहुँचकर लौटता है और रास्ते में B से मिलता है। उस क्षण A, Q तक जाकर कुछ दूरी वापस आ चुका होता है, जबकि B केवल P से आगे बढ़ा होता है। दोनों ने मिलकर PQ दो बार तय किया है: 2 × ${mixed(s.L)} = ${mixed(mul(fr(2), s.L))} km।`,
      `A, Q ਤੱਕ ਪਹੁੰਚ ਕੇ ਮੁੜਦਾ ਹੈ ਅਤੇ ਰਸਤੇ ਵਿੱਚ B ਨੂੰ ਮਿਲਦਾ ਹੈ। ਉਸ ਪਲ A, Q ਤੱਕ ਜਾ ਕੇ ਕੁਝ ਦੂਰੀ ਵਾਪਸ ਆ ਚੁੱਕਾ ਹੁੰਦਾ ਹੈ, ਜਦਕਿ B ਸਿਰਫ਼ P ਤੋਂ ਅੱਗੇ ਵਧਿਆ ਹੁੰਦਾ ਹੈ। ਦੋਵਾਂ ਨੇ ਮਿਲ ਕੇ PQ ਦੋ ਵਾਰ ਤੈਅ ਕੀਤਾ ਹੈ: 2 × ${mixed(s.L)} = ${mixed(mul(fr(2), s.L))} km।`),
    t(`They cover distance together at ${mixed(s.sA)} + ${mixed(s.sB)} = ${mixed(s.comb)} km/h.`,
      `वे मिलकर ${mixed(s.sA)} + ${mixed(s.sB)} = ${mixed(s.comb)} km/h की दर से दूरी तय करते हैं।`,
      `ਉਹ ਮਿਲ ਕੇ ${mixed(s.sA)} + ${mixed(s.sB)} = ${mixed(s.comb)} km/h ਦੀ ਦਰ ਨਾਲ ਦੂਰੀ ਤੈਅ ਕਰਦੇ ਹਨ।`),
    t(`Time to meet = ${mixed(mul(fr(2), s.L))} ÷ ${mixed(s.comb)} = ${hours(s.time, "en")}.`,
      `मिलने का समय = ${mixed(mul(fr(2), s.L))} ÷ ${mixed(s.comb)} = ${hours(s.time, "hi")}।`,
      `ਮਿਲਣ ਦਾ ਸਮਾਂ = ${mixed(mul(fr(2), s.L))} ÷ ${mixed(s.comb)} = ${hours(s.time, "pa")}।`),
  ];
}
BUILDERS.findShuttleMeetingTime = (x, l, t) => {
  const s = shuttle(x);
  return { answer: hours(s.time, l), lines: shuttleHead(s, t) };
};
BUILDERS.findMeetingAfterOneTravellerTurnsBack = BUILDERS.findShuttleMeetingTime;
BUILDERS.findShuttleDistanceCovered = (x, l, t) => {
  const s = shuttle(x);
  return {
    answer: `${mixed(s.dA)} km`,
    lines: [...shuttleHead(s, t), t(`A's distance = ${mixed(s.sA)} × ${dec(s.time)} = ${mixed(s.dA)} km.`, `A की चली दूरी = ${mixed(s.sA)} × ${dec(s.time)} = ${mixed(s.dA)} km।`, `A ਦੀ ਚੱਲੀ ਦੂਰੀ = ${mixed(s.sA)} × ${dec(s.time)} = ${mixed(s.dA)} km।`)],
  };
};
BUILDERS.findReturnJourneyMeetingPoint = (x, l, t) => {
  const s = shuttle(x);
  return {
    answer: `${mixed(s.dB)} km`,
    lines: [...shuttleHead(s, t), t(`B has only moved forward from P, so the meeting point is ${mixed(s.sB)} × ${dec(s.time)} = ${mixed(s.dB)} km from P.`, `B केवल P से आगे चला है, इसलिए मिलने का बिंदु P से ${mixed(s.sB)} × ${dec(s.time)} = ${mixed(s.dB)} km है।`, `B ਸਿਰਫ਼ P ਤੋਂ ਅੱਗੇ ਚੱਲਿਆ ਹੈ, ਇਸ ਲਈ ਮਿਲਣ ਬਿੰਦੂ P ਤੋਂ ${mixed(s.sB)} × ${dec(s.time)} = ${mixed(s.dB)} km ਹੈ।`)],
  };
};

// ---------- CP-006: circular track (speeds in m/min, time in minutes) ----------
const dirOf = (x: Record<string, unknown>, key: string) => Number(x[key] ?? 1);
function circ(x: Record<string, unknown>) {
  const L = parse(x.trackLength), sA = parse(x.speedA), sB = x.speedB !== undefined ? parse(x.speedB) : fr(0);
  const opposite = dirOf(x, "directionA") !== dirOf(x, "directionB");
  const rel = opposite ? add(sA, sB) : fr(Math.abs(val(sub(sA, sB))) === 0 ? 0 : 1, 1);
  const relSpeed = opposite ? add(sA, sB) : (val(sA) >= val(sB) ? sub(sA, sB) : sub(sB, sA));
  void rel;
  return { L, sA, sB, opposite, relSpeed, gap: div(L, relSpeed) };
}
const relLine = (c: ReturnType<typeof circ>, t: Pick) => c.opposite
  ? t(`They run in opposite directions, so they approach each other at ${mixed(c.sA)} + ${mixed(c.sB)} = ${mixed(c.relSpeed)} m/min; each meeting needs them to cover one full lap (${mixed(c.L)} m) together.`,
      `वे विपरीत दिशाओं में दौड़ते हैं, इसलिए वे ${mixed(c.sA)} + ${mixed(c.sB)} = ${mixed(c.relSpeed)} m/min की दर से एक-दूसरे के पास आते हैं; हर मुलाकात के लिए दोनों को मिलकर एक पूरा चक्कर (${mixed(c.L)} m) तय करना होता है।`,
      `ਉਹ ਉਲਟ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਦੌੜਦੇ ਹਨ, ਇਸ ਲਈ ਉਹ ${mixed(c.sA)} + ${mixed(c.sB)} = ${mixed(c.relSpeed)} m/min ਦੀ ਦਰ ਨਾਲ ਇੱਕ-ਦੂਜੇ ਦੇ ਨੇੜੇ ਆਉਂਦੇ ਹਨ; ਹਰ ਮੁਲਾਕਾਤ ਲਈ ਦੋਵਾਂ ਨੂੰ ਮਿਲ ਕੇ ਇੱਕ ਪੂਰਾ ਚੱਕਰ (${mixed(c.L)} m) ਤੈਅ ਕਰਨਾ ਹੁੰਦਾ ਹੈ।`)
  : t(`They run in the same direction, so the faster one gains ${mixed(c.sA.n / c.sA.d >= c.sB.n / c.sB.d ? c.sA : c.sB)} − ${mixed(c.sA.n / c.sA.d >= c.sB.n / c.sB.d ? c.sB : c.sA)} = ${mixed(c.relSpeed)} m on the slower one every minute; each meeting needs a gain of one full lap (${mixed(c.L)} m).`,
      `वे एक ही दिशा में दौड़ते हैं, इसलिए तेज़ धावक हर मिनट धीमे पर ${mixed(c.sA.n / c.sA.d >= c.sB.n / c.sB.d ? c.sA : c.sB)} − ${mixed(c.sA.n / c.sA.d >= c.sB.n / c.sB.d ? c.sB : c.sA)} = ${mixed(c.relSpeed)} m की बढ़त बनाता है; हर मुलाकात के लिए एक पूरे चक्कर (${mixed(c.L)} m) की बढ़त चाहिए।`,
      `ਉਹ ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਦੌੜਦੇ ਹਨ, ਇਸ ਲਈ ਤੇਜ਼ ਦੌੜਾਕ ਹਰ ਮਿੰਟ ਹੌਲੇ ਉੱਤੇ ${mixed(c.sA.n / c.sA.d >= c.sB.n / c.sB.d ? c.sA : c.sB)} − ${mixed(c.sA.n / c.sA.d >= c.sB.n / c.sB.d ? c.sB : c.sA)} = ${mixed(c.relSpeed)} m ਦੀ ਬੜ੍ਹਤ ਬਣਾਉਂਦਾ ਹੈ; ਹਰ ਮੁਲਾਕਾਤ ਲਈ ਇੱਕ ਪੂਰੇ ਚੱਕਰ (${mixed(c.L)} m) ਦੀ ਬੜ੍ਹਤ ਚਾਹੀਦੀ ਹੈ।`);
const gapLine = (c: ReturnType<typeof circ>, t: Pick, l: TsdLang) => t(
  `Time for one meeting = ${mixed(c.L)} ÷ ${mixed(c.relSpeed)} = ${mins(c.gap, "en")}.`,
  `एक मुलाकात का समय = ${mixed(c.L)} ÷ ${mixed(c.relSpeed)} = ${mins(c.gap, "hi")}।`,
  `ਇੱਕ ਮੁਲਾਕਾਤ ਦਾ ਸਮਾਂ = ${mixed(c.L)} ÷ ${mixed(c.relSpeed)} = ${mins(c.gap, "pa")}।`);
void ((l: TsdLang) => l);

const first = (name: string, nth = false): Builder => (x, l, t) => {
  const c = circ(x);
  const n = nth ? Number(x.nthEvent ?? 1) : 1;
  const tm = mul(c.gap, fr(n));
  const lines = [relLine(c, t), gapLine(c, t, l)];
  if (n !== 1) lines.push(t(`Meeting number ${n} happens after ${n} × ${mins(c.gap, "en")} = ${mins(tm, "en")}.`,
    `${n}वीं मुलाकात ${n} × ${mins(c.gap, "hi")} = ${mins(tm, "hi")} बाद होती है।`,
    `${n}ਵੀਂ ਮੁਲਾਕਾਤ ${n} × ${mins(c.gap, "pa")} = ${mins(tm, "pa")} ਬਾਅਦ ਹੁੰਦੀ ਹੈ।`));
  void name;
  return { answer: mins(tm, l), lines };
};
BUILDERS.findCircularFirstMeetingTimeOppositeDirections = first("a");
BUILDERS.findFirstOvertakeTime = first("b");
BUILDERS.findNthOvertakeTime = first("c", true);
BUILDERS.findNthMeetingTime = first("d", true);

BUILDERS.findMeetingPointLocation = (x, l, t) => {
  const c = circ(x);
  if (!c.opposite) return null;
  const pos = mul(c.sA, c.gap);
  return {
    answer: `${mixed(pos)} m`,
    lines: [relLine(c, t), gapLine(c, t, l),
      t(`In this time A runs ${mixed(c.sA)} × ${dec(c.gap)} = ${mixed(pos)} m clockwise from P, so the meeting point is ${mixed(pos)} m from P.`,
        `इस समय में A घड़ी की दिशा में ${mixed(c.sA)} × ${dec(c.gap)} = ${mixed(pos)} m दौड़ता है, इसलिए मिलने का बिंदु P से ${mixed(pos)} m है।`,
        `ਇਸ ਸਮੇਂ ਵਿੱਚ A ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ${mixed(c.sA)} × ${dec(c.gap)} = ${mixed(pos)} m ਦੌੜਦਾ ਹੈ, ਇਸ ਲਈ ਮਿਲਣ ਬਿੰਦੂ P ਤੋਂ ${mixed(pos)} m ਹੈ।`)],
  };
};

BUILDERS.findTrackLengthFromMeetingTime = (x, l, t) => {
  const sA = parse(x.speedA), sB = parse(x.speedB), tm = parse(x.observedMeetingTime);
  const opposite = dirOf(x, "directionA") !== dirOf(x, "directionB");
  const rs = opposite ? add(sA, sB) : (val(sA) >= val(sB) ? sub(sA, sB) : sub(sB, sA));
  const L = mul(rs, tm);
  return {
    answer: `${mixed(L)} m`,
    lines: [
      opposite
        ? t(`They start together in opposite directions, so the first meeting happens when together they have covered one full lap. Combined speed = ${mixed(sA)} + ${mixed(sB)} = ${mixed(rs)} m/min.`,
            `वे साथ-साथ विपरीत दिशाओं में चलते हैं, इसलिए पहली मुलाकात तब होती है जब दोनों मिलकर एक पूरा चक्कर तय कर लेते हैं। संयुक्त गति = ${mixed(sA)} + ${mixed(sB)} = ${mixed(rs)} m/min।`,
            `ਉਹ ਇਕੱਠੇ ਉਲਟ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਉਦੋਂ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਦੋਵੇਂ ਮਿਲ ਕੇ ਇੱਕ ਪੂਰਾ ਚੱਕਰ ਤੈਅ ਕਰ ਲੈਂਦੇ ਹਨ। ਸਾਂਝੀ ਰਫ਼ਤਾਰ = ${mixed(sA)} + ${mixed(sB)} = ${mixed(rs)} m/min।`)
        : t(`They start together in the same direction, so the first meeting happens when the faster one has gained one full lap. Speed gain = ${mixed(rs)} m/min.`,
            `वे साथ-साथ एक ही दिशा में चलते हैं, इसलिए पहली मुलाकात तब होती है जब तेज़ धावक एक पूरे चक्कर की बढ़त बना लेता है। बढ़त की दर = ${mixed(rs)} m/min।`,
            `ਉਹ ਇਕੱਠੇ ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਉਦੋਂ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਤੇਜ਼ ਦੌੜਾਕ ਇੱਕ ਪੂਰੇ ਚੱਕਰ ਦੀ ਬੜ੍ਹਤ ਬਣਾ ਲੈਂਦਾ ਹੈ। ਬੜ੍ਹਤ ਦੀ ਦਰ = ${mixed(rs)} m/min।`),
      t(`Track length = ${mixed(rs)} × ${dec(tm)} = ${mixed(L)} m.`, `ट्रैक की लंबाई = ${mixed(rs)} × ${dec(tm)} = ${mixed(L)} m।`, `ਟ੍ਰੈਕ ਦੀ ਲੰਬਾਈ = ${mixed(rs)} × ${dec(tm)} = ${mixed(L)} m।`),
    ],
  };
};

const countBuilder = (): Builder => (x, l, t) => {
  const c = circ(x);
  const w = parse(x.timeWindow);
  const q = div(w, c.gap);
  const n = floorFr(q);
  return {
    answer: String(n),
    lines: [relLine(c, t), gapLine(c, t, l),
      t(`Number of meetings = ${mixed(w)} ÷ ${mixed(c.gap)} = ${mixed(q)}, and only complete meetings count, so the answer is ${n}.`,
        `मुलाकातों की संख्या = ${mixed(w)} ÷ ${mixed(c.gap)} = ${mixed(q)}, और केवल पूरी हो चुकी मुलाकातें गिनी जाती हैं, इसलिए उत्तर ${n} है।`,
        `ਮੁਲਾਕਾਤਾਂ ਦੀ ਗਿਣਤੀ = ${mixed(w)} ÷ ${mixed(c.gap)} = ${mixed(q)}, ਅਤੇ ਸਿਰਫ਼ ਪੂਰੀਆਂ ਹੋ ਚੁੱਕੀਆਂ ਮੁਲਾਕਾਤਾਂ ਗਿਣੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਉੱਤਰ ${n} ਹੈ।`)],
  };
};
BUILDERS.findMeetingCountInTimeWindow = countBuilder();
BUILDERS.findOvertakeCountInTimeWindow = countBuilder();

const returnTimes = (x: Record<string, unknown>, keys: string[]) =>
  keys.map((k) => div(parse(x.trackLength), parse(x[k])));
const returnBuilder = (keys: string[], names: string[]): Builder => (x, l, t) => {
  const times = returnTimes(x, keys);
  const total = lcmFr(times);
  const listEn = names.map((nm, i) => `${nm}: ${mixed(parse(x.trackLength))} ÷ ${mixed(parse(x[keys[i]!]))} = ${mins(times[i]!, "en")}`).join("; ");
  const listHi = names.map((nm, i) => `${nm}: ${mixed(parse(x.trackLength))} ÷ ${mixed(parse(x[keys[i]!]))} = ${mins(times[i]!, "hi")}`).join("; ");
  const listPa = names.map((nm, i) => `${nm}: ${mixed(parse(x.trackLength))} ÷ ${mixed(parse(x[keys[i]!]))} = ${mins(times[i]!, "pa")}`).join("; ");
  return {
    answer: mins(total, l),
    lines: [
      t(`Each runner is back at P after a whole number of laps. Time for one lap — ${listEn}.`,
        `हर धावक पूरे चक्करों के बाद P पर लौटता है। एक चक्कर का समय — ${listHi}।`,
        `ਹਰ ਦੌੜਾਕ ਪੂਰੇ ਚੱਕਰਾਂ ਬਾਅਦ P ਉੱਤੇ ਮੁੜਦਾ ਹੈ। ਇੱਕ ਚੱਕਰ ਦਾ ਸਮਾਂ — ${listPa}।`),
      t(`They are all at P together for the first time at the smallest time that is a whole number of laps for every runner, which is the LCM of these lap times: ${mins(total, "en")}.`,
        `सभी पहली बार एक साथ P पर तब होते हैं जब यह समय हर धावक के लिए पूरे चक्करों के बराबर हो, यानी इन चक्कर-समयों का ल.स. = ${mins(total, "hi")}।`,
        `ਸਾਰੇ ਪਹਿਲੀ ਵਾਰ ਇਕੱਠੇ P ਉੱਤੇ ਉਦੋਂ ਹੁੰਦੇ ਹਨ ਜਦੋਂ ਇਹ ਸਮਾਂ ਹਰ ਦੌੜਾਕ ਲਈ ਪੂਰੇ ਚੱਕਰਾਂ ਦੇ ਬਰਾਬਰ ਹੋਵੇ, ਯਾਨੀ ਇਹਨਾਂ ਚੱਕਰ-ਸਮਿਆਂ ਦਾ ਲ.ਸ. = ${mins(total, "pa")}।`),
    ],
  };
};
BUILDERS.findTimeBothReturnToStart = returnBuilder(["speedA", "speedB"], [A, B]);
BUILDERS.findFirstSimultaneousStartPointReturn = BUILDERS.findTimeBothReturnToStart;
BUILDERS.findThreeRunnerSimultaneousReturn = returnBuilder(["speedA", "speedB", "speedC"], [A, B, "C"]);

BUILDERS.findNumberOfCompletedLaps = (x, l, t) => {
  const L = parse(x.trackLength), s = parse(x.speedA), w = parse(x.timeWindow);
  const dist = mul(s, w), laps = floorFr(div(dist, L));
  return {
    answer: String(laps),
    lines: [
      t(`Distance run = ${mixed(s)} × ${mixed(w)} = ${mixed(dist)} m.`, `दौड़ी गई दूरी = ${mixed(s)} × ${mixed(w)} = ${mixed(dist)} m।`, `ਦੌੜੀ ਗਈ ਦੂਰੀ = ${mixed(s)} × ${mixed(w)} = ${mixed(dist)} m।`),
      t(`Laps = ${mixed(dist)} ÷ ${mixed(L)} = ${mixed(div(dist, L))}; only whole laps count, so ${laps}.`,
        `चक्कर = ${mixed(dist)} ÷ ${mixed(L)} = ${mixed(div(dist, L))}; केवल पूरे चक्कर गिने जाते हैं, इसलिए ${laps}।`,
        `ਚੱਕਰ = ${mixed(dist)} ÷ ${mixed(L)} = ${mixed(div(dist, L))}; ਸਿਰਫ਼ ਪੂਰੇ ਚੱਕਰ ਗਿਣੇ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ${laps}।`),
    ],
  };
};

BUILDERS.findLapDifferenceAfterTime = (x, l, t) => {
  const L = parse(x.trackLength), sA = parse(x.speedA), sB = parse(x.speedB), w = parse(x.timeWindow);
  const fast = val(sA) >= val(sB) ? sA : sB, slow = val(sA) >= val(sB) ? sB : sA;
  const gain = mul(sub(fast, slow), w), laps = div(gain, L);
  return {
    answer: `${mixed(laps)} ${unitWord("lap", l, 2)}`,
    lines: [
      t(`In ${mixed(w)} minutes the faster one runs ${mixed(fast)} × ${mixed(w)} = ${mixed(mul(fast, w))} m and the slower one ${mixed(slow)} × ${mixed(w)} = ${mixed(mul(slow, w))} m.`,
        `${mixed(w)} मिनट में तेज़ धावक ${mixed(fast)} × ${mixed(w)} = ${mixed(mul(fast, w))} m और धीमा धावक ${mixed(slow)} × ${mixed(w)} = ${mixed(mul(slow, w))} m दौड़ता है।`,
        `${mixed(w)} ਮਿੰਟ ਵਿੱਚ ਤੇਜ਼ ਦੌੜਾਕ ${mixed(fast)} × ${mixed(w)} = ${mixed(mul(fast, w))} m ਅਤੇ ਹੌਲਾ ਦੌੜਾਕ ${mixed(slow)} × ${mixed(w)} = ${mixed(mul(slow, w))} m ਦੌੜਦਾ ਹੈ।`),
      t(`The lead is ${mixed(gain)} m, which is ${mixed(gain)} ÷ ${mixed(L)} = ${mixed(laps)} laps.`,
        `बढ़त ${mixed(gain)} m है, यानी ${mixed(gain)} ÷ ${mixed(L)} = ${mixed(laps)} चक्कर।`,
        `ਬੜ੍ਹਤ ${mixed(gain)} m ਹੈ, ਯਾਨੀ ${mixed(gain)} ÷ ${mixed(L)} = ${mixed(laps)} ਚੱਕਰ।`),
    ],
  };
};

BUILDERS.findRunnerSpeedFromMeetingCount = (x, l, t) => {
  const L = parse(x.trackLength), sB = parse(x.speedB), n = Number(x.observedMeetingCount), w = parse(x.timeWindow);
  const gain = div(mul(fr(n), L), w), sA = add(sB, gain);
  return {
    answer: `${mixed(sA)} m/min`,
    lines: [
      t(`${n} overtakes mean the faster runner gained ${n} full laps: ${n} × ${mixed(L)} = ${mixed(mul(fr(n), L))} m in ${mixed(w)} minutes.`,
        `${n} बार आगे निकलने का अर्थ है कि तेज़ धावक ने ${n} पूरे चक्कर की बढ़त बनाई: ${mixed(w)} मिनट में ${n} × ${mixed(L)} = ${mixed(mul(fr(n), L))} m।`,
        `${n} ਵਾਰ ਅੱਗੇ ਨਿਕਲਣ ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਤੇਜ਼ ਦੌੜਾਕ ਨੇ ${n} ਪੂਰੇ ਚੱਕਰ ਦੀ ਬੜ੍ਹਤ ਬਣਾਈ: ${mixed(w)} ਮਿੰਟ ਵਿੱਚ ${n} × ${mixed(L)} = ${mixed(mul(fr(n), L))} m।`),
      t(`Gain per minute = ${mixed(mul(fr(n), L))} ÷ ${mixed(w)} = ${mixed(gain)} m/min.`,
        `प्रति मिनट बढ़त = ${mixed(mul(fr(n), L))} ÷ ${mixed(w)} = ${mixed(gain)} m/min।`,
        `ਪ੍ਰਤੀ ਮਿੰਟ ਬੜ੍ਹਤ = ${mixed(mul(fr(n), L))} ÷ ${mixed(w)} = ${mixed(gain)} m/min।`),
      t(`Faster speed = slower speed + gain = ${mixed(sB)} + ${mixed(gain)} = ${mixed(sA)} m/min.`,
        `तेज़ गति = धीमी गति + बढ़त = ${mixed(sB)} + ${mixed(gain)} = ${mixed(sA)} m/min।`,
        `ਤੇਜ਼ ਰਫ਼ਤਾਰ = ਹੌਲੀ ਰਫ਼ਤਾਰ + ਬੜ੍ਹਤ = ${mixed(sB)} + ${mixed(gain)} = ${mixed(sA)} m/min।`),
    ],
  };
};

BUILDERS.findDistinctMeetingPointCount = (x, l, t) => {
  const sA = parse(x.speedA), sB = parse(x.speedB);
  if (sA.d !== 1 || sB.d !== 1) return null;
  const opposite = dirOf(x, "directionA") !== dirOf(x, "directionB");
  const rs = opposite ? sA.n + sB.n : Math.abs(sA.n - sB.n);
  const g = gcd(sA.n, sB.n), count = rs / g;
  return {
    answer: String(count),
    lines: [
      t(`Speeds ${sA.n} and ${sB.n} have HCF ${g}, so the speeds are ${sA.n / g}u and ${sB.n / g}u with u = ${g}.`,
        `गतियाँ ${sA.n} और ${sB.n} का म.स. ${g} है, इसलिए गतियाँ ${sA.n / g}u और ${sB.n / g}u हैं, जहाँ u = ${g}।`,
        `ਰਫ਼ਤਾਰਾਂ ${sA.n} ਅਤੇ ${sB.n} ਦਾ ਮ.ਸ. ${g} ਹੈ, ਇਸ ਲਈ ਰਫ਼ਤਾਰਾਂ ${sA.n / g}u ਅਤੇ ${sB.n / g}u ਹਨ, ਜਿੱਥੇ u = ${g}।`),
      opposite
        ? t(`Moving in opposite directions, the number of distinct meeting points = ${sA.n / g} + ${sB.n / g} = ${count}.`,
            `विपरीत दिशाओं में चलने पर अलग-अलग मिलन बिंदुओं की संख्या = ${sA.n / g} + ${sB.n / g} = ${count}।`,
            `ਉਲਟ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਚੱਲਣ ਉੱਤੇ ਵੱਖ-ਵੱਖ ਮਿਲਣ ਬਿੰਦੂਆਂ ਦੀ ਗਿਣਤੀ = ${sA.n / g} + ${sB.n / g} = ${count}।`)
        : t(`Moving in the same direction, the number of distinct meeting points = ${Math.max(sA.n, sB.n) / g} − ${Math.min(sA.n, sB.n) / g} = ${count}.`,
            `एक ही दिशा में चलने पर अलग-अलग मिलन बिंदुओं की संख्या = ${Math.max(sA.n, sB.n) / g} − ${Math.min(sA.n, sB.n) / g} = ${count}।`,
            `ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਚੱਲਣ ਉੱਤੇ ਵੱਖ-ਵੱਖ ਮਿਲਣ ਬਿੰਦੂਆਂ ਦੀ ਗਿਣਤੀ = ${Math.max(sA.n, sB.n) / g} − ${Math.min(sA.n, sB.n) / g} = ${count}।`),
    ],
  };
};

BUILDERS.findLocationAfterGivenTime = (x, l, t) => {
  const L = parse(x.trackLength), s = parse(x.speedA), w = parse(x.timeWindow), start = parse(x.startPositionA);
  const dir = dirOf(x, "directionA");
  const run = mul(s, w);
  const raw = dir > 0 ? add(start, run) : sub(start, run);
  const laps = Math.floor(val(raw) / val(L) + 1e-12);
  const pos = sub(raw, mul(L, fr(laps)));
  return {
    answer: `${mixed(pos)} m`,
    lines: [
      t(`Distance run = ${mixed(s)} × ${mixed(w)} = ${mixed(run)} m, ${dir > 0 ? "clockwise" : "anticlockwise"}.`,
        `दौड़ी गई दूरी = ${mixed(s)} × ${mixed(w)} = ${mixed(run)} m, ${dir > 0 ? "घड़ी की दिशा में" : "घड़ी की उलटी दिशा में"}।`,
        `ਦੌੜੀ ਗਈ ਦੂਰੀ = ${mixed(s)} × ${mixed(w)} = ${mixed(run)} m, ${dir > 0 ? "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ" : "ਘੜੀ ਦੀ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ"}।`),
      t(`Clockwise position without wrapping = ${mixed(start)} ${dir > 0 ? "+" : "−"} ${mixed(run)} = ${mixed(raw)} m.`,
        `घेरे में लौटाए बिना घड़ी की दिशा में स्थिति = ${mixed(start)} ${dir > 0 ? "+" : "−"} ${mixed(run)} = ${mixed(raw)} m।`,
        `ਘੇਰੇ ਵਿੱਚ ਮੋੜਨ ਤੋਂ ਬਿਨਾਂ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਸਥਿਤੀ = ${mixed(start)} ${dir > 0 ? "+" : "−"} ${mixed(run)} = ${mixed(raw)} m।`),
      t(`Take away whole laps of ${mixed(L)} m (${Math.abs(laps)} ${laps < 0 ? "added" : "removed"}): position = ${mixed(pos)} m from P.`,
        `${mixed(L)} m के पूरे चक्कर ${laps < 0 ? "जोड़ने" : "घटाने"} पर (${Math.abs(laps)} चक्कर): P से स्थिति = ${mixed(pos)} m।`,
        `${mixed(L)} m ਦੇ ਪੂਰੇ ਚੱਕਰ ${laps < 0 ? "ਜੋੜਨ" : "ਘਟਾਉਣ"} ਉੱਤੇ (${Math.abs(laps)} ਚੱਕਰ): P ਤੋਂ ਸਥਿਤੀ = ${mixed(pos)} m।`),
    ],
  };
};

BUILDERS.findMeetingWithInitialArcGap = (x, l, t) => {
  const gap = parse(x.initialArcGap), sA = parse(x.speedA), sB = parse(x.speedB);
  const opposite = dirOf(x, "directionA") !== dirOf(x, "directionB");
  const rs = opposite ? add(sA, sB) : (val(sA) >= val(sB) ? sub(sA, sB) : sub(sB, sA));
  const tm = div(gap, rs);
  return {
    answer: mins(tm, l),
    lines: [
      t(`The faster runner must cover the ${mixed(gap)} m gap between them.`, `तेज़ धावक को उनके बीच की ${mixed(gap)} m की दूरी पाटनी है।`, `ਤੇਜ਼ ਦੌੜਾਕ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ਦੀ ${mixed(gap)} m ਦੀ ਦੂਰੀ ਪੂਰੀ ਕਰਨੀ ਹੈ।`),
      t(`The gap closes at ${opposite ? `${mixed(sA)} + ${mixed(sB)}` : `${mixed(val(sA) >= val(sB) ? sA : sB)} − ${mixed(val(sA) >= val(sB) ? sB : sA)}`} = ${mixed(rs)} m/min.`,
        `दूरी ${opposite ? `${mixed(sA)} + ${mixed(sB)}` : `${mixed(val(sA) >= val(sB) ? sA : sB)} − ${mixed(val(sA) >= val(sB) ? sB : sA)}`} = ${mixed(rs)} m/min की दर से घटती है।`,
        `ਦੂਰੀ ${opposite ? `${mixed(sA)} + ${mixed(sB)}` : `${mixed(val(sA) >= val(sB) ? sA : sB)} − ${mixed(val(sA) >= val(sB) ? sB : sA)}`} = ${mixed(rs)} m/min ਦੀ ਦਰ ਨਾਲ ਘਟਦੀ ਹੈ।`),
      t(`Time = ${mixed(gap)} ÷ ${mixed(rs)} = ${mins(tm, "en")}.`, `समय = ${mixed(gap)} ÷ ${mixed(rs)} = ${mins(tm, "hi")}।`, `ਸਮਾਂ = ${mixed(gap)} ÷ ${mixed(rs)} = ${mins(tm, "pa")}।`),
    ],
  };
};

BUILDERS.findMeetingWithStaggeredStarts = (x, l, t) => {
  const L = parse(x.trackLength), sA = parse(x.speedA), sB = parse(x.speedB), d = parse(x.startDelayB);
  const head = mul(sA, d);
  const laps = floorFr(div(head, L));
  const lead = sub(head, mul(L, fr(laps)));
  const rs = sub(sB, sA);
  if (val(rs) <= 0) return null;
  const tail = div(lead, rs);
  const total = add(d, tail);
  return {
    answer: mins(total, l),
    lines: [
      t(`When B starts after ${mixed(d)} minutes, A has run ${mixed(sA)} × ${mixed(d)} = ${mixed(head)} m.`,
        `जब B ${mixed(d)} मिनट बाद चलता है, तब तक A ${mixed(sA)} × ${mixed(d)} = ${mixed(head)} m दौड़ चुका होता है।`,
        `ਜਦੋਂ B ${mixed(d)} ਮਿੰਟ ਬਾਅਦ ਚੱਲਦਾ ਹੈ, ਤਦ ਤੱਕ A ${mixed(sA)} × ${mixed(d)} = ${mixed(head)} m ਦੌੜ ਚੁੱਕਾ ਹੁੰਦਾ ਹੈ।`),
      t(`Ignoring ${laps} whole lap${laps === 1 ? "" : "s"} of ${mixed(L)} m, A is ${mixed(lead)} m ahead of B on the track.`,
        `${mixed(L)} m के ${laps} पूरे चक्कर छोड़ने पर, ट्रैक पर A, B से ${mixed(lead)} m आगे है।`,
        `${mixed(L)} m ਦੇ ${laps} ਪੂਰੇ ਚੱਕਰ ਛੱਡਣ ਉੱਤੇ, ਟ੍ਰੈਕ ਉੱਤੇ A, B ਤੋਂ ${mixed(lead)} m ਅੱਗੇ ਹੈ।`),
      t(`B gains ${mixed(sB)} − ${mixed(sA)} = ${mixed(rs)} m every minute, so B needs ${mixed(lead)} ÷ ${mixed(rs)} = ${mins(tail, "en")} to catch A.`,
        `B हर मिनट ${mixed(sB)} − ${mixed(sA)} = ${mixed(rs)} m की बढ़त बनाता है, इसलिए A को पकड़ने में B को ${mixed(lead)} ÷ ${mixed(rs)} = ${mins(tail, "hi")} लगते हैं।`,
        `B ਹਰ ਮਿੰਟ ${mixed(sB)} − ${mixed(sA)} = ${mixed(rs)} m ਦੀ ਬੜ੍ਹਤ ਬਣਾਉਂਦਾ ਹੈ, ਇਸ ਲਈ A ਨੂੰ ਫੜਨ ਵਿੱਚ B ਨੂੰ ${mixed(lead)} ÷ ${mixed(rs)} = ${mins(tail, "pa")} ਲੱਗਦੇ ਹਨ।`),
      t(`Time from A's departure = ${mixed(d)} + ${mixed(tail)} = ${mins(total, "en")}.`,
        `A के चलने से कुल समय = ${mixed(d)} + ${mixed(tail)} = ${mins(total, "hi")}।`,
        `A ਦੇ ਚੱਲਣ ਤੋਂ ਕੁੱਲ ਸਮਾਂ = ${mixed(d)} + ${mixed(tail)} = ${mins(total, "pa")}।`),
    ],
  };
};
void eq; void sq;


// ---- additional kinds: same-direction first meeting, meeting-point ratio, repeated shuttle meetings, three runners ----
BUILDERS.findCircularFirstMeetingTimeSameDirection = first("e");

BUILDERS.findSpeedRatioFromMeetingPoint = (x, l, t) => {
  const dA = parse(x.distanceA), dB = parse(x.distanceB);
  const r = div(dA, dB);
  return {
    answer: `${r.n}:${r.d}`,
    lines: [
      t("Both vehicles travel for exactly the same time before meeting, so at a fixed time speed is directly proportional to distance.",
        "दोनों वाहन मिलने तक ठीक समान समय चलते हैं, इसलिए समान समय में गति दूरी के समानुपाती होती है।",
        "ਦੋਵੇਂ ਵਾਹਨ ਮਿਲਣ ਤੱਕ ਬਿਲਕੁਲ ਇੱਕੋ ਸਮਾਂ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਇੱਕੋ ਸਮੇਂ ਵਿੱਚ ਗਤੀ ਦੂਰੀ ਦੇ ਅਨੁਪਾਤੀ ਹੁੰਦੀ ਹੈ।"),
      t(`Speed ratio A : B = ${mixed(dA)} : ${mixed(dB)} = ${r.n} : ${r.d} in lowest terms.`,
        `गति का अनुपात A : B = ${mixed(dA)} : ${mixed(dB)} = ${r.n} : ${r.d} (सबसे सरल रूप में)।`,
        `ਗਤੀ ਦਾ ਅਨੁਪਾਤ A : B = ${mixed(dA)} : ${mixed(dB)} = ${r.n} : ${r.d} (ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ)।`),
    ],
  };
};

function shuttleTimes(x: Record<string, unknown>) {
  const D = parse(x.routeDistance), a = parse(x.speedA), b = parse(x.speedB);
  const s = add(a, b), first = div(D, s);
  return { D, a, b, s, first, gap: mul(fr(2), first) };
}
function shuttleIntro(c: ReturnType<typeof shuttleTimes>, l: TsdLang, t: Pick): string[] {
  return [
    t(`They start from opposite ends, so before the first meeting they cover the whole route together: ${mixed(c.D)} ÷ (${mixed(c.a)} + ${mixed(c.b)}) = ${hours(c.first, "en")}.`,
      `वे विपरीत सिरों से चलते हैं, इसलिए पहली मुलाकात तक दोनों मिलकर पूरा रास्ता तय करते हैं: ${mixed(c.D)} ÷ (${mixed(c.a)} + ${mixed(c.b)}) = ${hours(c.first, "hi")}।`,
      `ਉਹ ਉਲਟ ਸਿਰਿਆਂ ਤੋਂ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਤੱਕ ਦੋਵੇਂ ਮਿਲ ਕੇ ਪੂਰਾ ਰਸਤਾ ਤੈਅ ਕਰਦੇ ਹਨ: ${mixed(c.D)} ÷ (${mixed(c.a)} + ${mixed(c.b)}) = ${hours(c.first, "pa")}।`),
    t(`After meeting they reach the ends, turn back and together cover the route twice (2 × ${mixed(c.D)}) before the next meeting, so meetings are 2 × ${hours(c.first, "en")} = ${hours(c.gap, "en")} apart.`,
      `मिलने के बाद वे सिरों तक पहुँचकर लौटते हैं और अगली मुलाकात से पहले मिलकर रास्ता दो बार (2 × ${mixed(c.D)}) तय करते हैं, इसलिए मुलाकातों के बीच 2 × ${hours(c.first, "hi")} = ${hours(c.gap, "hi")} का अंतर होता है।`,
      `ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਉਹ ਸਿਰਿਆਂ ਤੱਕ ਪਹੁੰਚ ਕੇ ਮੁੜਦੇ ਹਨ ਅਤੇ ਅਗਲੀ ਮੁਲਾਕਾਤ ਤੋਂ ਪਹਿਲਾਂ ਮਿਲ ਕੇ ਰਸਤਾ ਦੋ ਵਾਰ (2 × ${mixed(c.D)}) ਤੈਅ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ਮੁਲਾਕਾਤਾਂ ਵਿੱਚ 2 × ${hours(c.first, "pa")} = ${hours(c.gap, "pa")} ਦਾ ਅੰਤਰ ਹੁੰਦਾ ਹੈ।`),
  ];
}
const nthShuttle = (fixedN: number | null): Builder => (x, l, t) => {
  const c = shuttleTimes(x);
  const n = fixedN ?? Number(x.nthMeeting ?? 2);
  const tn = add(c.first, mul(fr(n - 1), c.gap));
  return {
    answer: hours(tn, l),
    lines: [...shuttleIntro(c, l, t),
      t(`Meeting number ${n}: ${hours(c.first, "en")} + ${n - 1} × ${hours(c.gap, "en")} = ${hours(tn, "en")}.`,
        `${n}वीं मुलाकात: ${hours(c.first, "hi")} + ${n - 1} × ${hours(c.gap, "hi")} = ${hours(tn, "hi")}।`,
        `${n}ਵੀਂ ਮੁਲਾਕਾਤ: ${hours(c.first, "pa")} + ${n - 1} × ${hours(c.gap, "pa")} = ${hours(tn, "pa")}।`)],
  };
};
BUILDERS.findSecondMeetingTimeAfterEndpointTurnaround = nthShuttle(2);
BUILDERS.findMeetingAfterBothTurnAtEndpoints = nthShuttle(2);
BUILDERS.findNthMeetingTimeOnLine = nthShuttle(null);

BUILDERS.findRepeatedMeetingCountInTimeWindow = (x, l, t) => {
  const c = shuttleTimes(x);
  const T = parse(x.timeWindow);
  const oddCount = (r: Fr) => Math.max(0, floorFr(div(add(r, fr(1)), fr(2))));
  const r1 = div(T, c.first);
  const head = oddCount(r1);
  const diff = fr(Math.abs(val(sub(c.a, c.b))));
  let over = 0, r2 = fr(0), overUnit = fr(0), coincide = 0;
  if (diff.n !== 0) {
    overUnit = div(c.D, diff);
    r2 = div(T, overUnit);
    over = oddCount(r2);
    for (let i = 1; i <= head; i += 1) for (let j = 1; j <= over; j += 1) {
      if (eq(mul(fr(2 * i - 1), c.first), mul(fr(2 * j - 1), overUnit))) coincide += 1;
    }
  }
  const total = head + over - coincide;
  const lines = [...shuttleIntro(c, l, t),
    t(`Head-on meetings happen at 1, 3, 5, … times ${hours(c.first, "en")}. The window ${hours(T, "en")} holds ${mixed(T)} ÷ ${mixed(c.first)} = ${mixed(r1)} such units, and (${mixed(r1)} + 1) ÷ 2 gives ${head} whole head-on meetings.`,
      `आमने-सामने की मुलाकातें ${hours(c.first, "hi")} के 1, 3, 5, … गुना पर होती हैं। समय-सीमा ${hours(T, "hi")} में ${mixed(T)} ÷ ${mixed(c.first)} = ${mixed(r1)} ऐसी इकाइयाँ हैं, और (${mixed(r1)} + 1) ÷ 2 से ${head} पूरी आमने-सामने की मुलाकातें मिलती हैं।`,
      `ਆਮ੍ਹੋ-ਸਾਹਮਣੇ ਦੀਆਂ ਮੁਲਾਕਾਤਾਂ ${hours(c.first, "pa")} ਦੇ 1, 3, 5, … ਗੁਣਾ ਉੱਤੇ ਹੁੰਦੀਆਂ ਹਨ। ਸਮਾਂ-ਸੀਮਾ ${hours(T, "pa")} ਵਿੱਚ ${mixed(T)} ÷ ${mixed(c.first)} = ${mixed(r1)} ਅਜਿਹੀਆਂ ਇਕਾਈਆਂ ਹਨ, ਅਤੇ (${mixed(r1)} + 1) ÷ 2 ਤੋਂ ${head} ਪੂਰੀਆਂ ਆਮ੍ਹੋ-ਸਾਹਮਣੇ ਦੀਆਂ ਮੁਲਾਕਾਤਾਂ ਮਿਲਦੀਆਂ ਹਨ।`)];
  if (diff.n !== 0) lines.push(
    t(`After turning, the faster one also catches the slower one from behind at 1, 3, 5, … times ${mixed(c.D)} ÷ (${mixed(sub(val(c.a) >= val(c.b) ? c.a : c.b, val(c.a) >= val(c.b) ? c.b : c.a))}) = ${hours(overUnit, "en")}. ${mixed(T)} ÷ ${mixed(overUnit)} = ${mixed(r2)}, and (${mixed(r2)} + 1) ÷ 2 gives ${over} such overtakes.`,
      `मुड़ने के बाद तेज़ वाहन धीमे को पीछे से भी ${mixed(c.D)} ÷ (${mixed(diff)}) = ${hours(overUnit, "hi")} के 1, 3, 5, … गुना पर पकड़ता है। ${mixed(T)} ÷ ${mixed(overUnit)} = ${mixed(r2)}, और (${mixed(r2)} + 1) ÷ 2 से ${over} ऐसी मुलाकातें मिलती हैं।`,
      `ਮੁੜਨ ਤੋਂ ਬਾਅਦ ਤੇਜ਼ ਵਾਹਨ ਹੌਲੇ ਨੂੰ ਪਿੱਛੋਂ ਵੀ ${mixed(c.D)} ÷ (${mixed(diff)}) = ${hours(overUnit, "pa")} ਦੇ 1, 3, 5, … ਗੁਣਾ ਉੱਤੇ ਫੜਦਾ ਹੈ। ${mixed(T)} ÷ ${mixed(overUnit)} = ${mixed(r2)}, ਅਤੇ (${mixed(r2)} + 1) ÷ 2 ਤੋਂ ${over} ਅਜਿਹੀਆਂ ਮੁਲਾਕਾਤਾਂ ਮਿਲਦੀਆਂ ਹਨ।`));
  if (coincide > 0) lines.push(
    t(`${coincide} of these happen at the very same instant as a head-on meeting, so they are one meeting each and are counted once.`,
      `इनमें से ${coincide} आमने-सामने की मुलाकात के ठीक उसी क्षण होती हैं, इसलिए वे एक ही मुलाकात हैं और एक बार गिनी जाती हैं।`,
      `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${coincide} ਆਮ੍ਹੋ-ਸਾਹਮਣੇ ਦੀ ਮੁਲਾਕਾਤ ਦੇ ਬਿਲਕੁਲ ਉਸੇ ਪਲ ਹੁੰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਉਹ ਇੱਕੋ ਮੁਲਾਕਾਤ ਹਨ ਅਤੇ ਇੱਕ ਵਾਰ ਗਿਣੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।`));
  lines.push(coincide > 0
    ? t(`Total meetings = ${head} + ${over} − ${coincide} = ${total}.`, `कुल मुलाकातें = ${head} + ${over} − ${coincide} = ${total}।`, `ਕੁੱਲ ਮੁਲਾਕਾਤਾਂ = ${head} + ${over} − ${coincide} = ${total}।`)
    : t(`Total meetings = ${head} + ${over} = ${total}.`, `कुल मुलाकातें = ${head} + ${over} = ${total}।`, `ਕੁੱਲ ਮੁਲਾਕਾਤਾਂ = ${head} + ${over} = ${total}।`));
  return { answer: String(total), lines };
};

BUILDERS.findThreeRunnerFirstCommonMeeting = (x, l, t) => {
  const L = parse(x.trackLength), sA = parse(x.speedA), sB = parse(x.speedB), sC = parse(x.speedC);
  const dA = dirOf(x, "directionA"), dB = dirOf(x, "directionB"), dC = dirOf(x, "directionC");
  const rel = (p: Fr, dp: number, q2: Fr, dq: number) => dp !== dq ? add(p, q2) : fr(Math.abs(val(sub(p, q2))));
  const rAB = rel(sA, dA, sB, dB), rAC = rel(sA, dA, sC, dC);
  if (rAB.n === 0 || rAC.n === 0) return null;
  const pAB = div(L, rAB), pAC = div(L, rAC);
  const common = lcmFr([pAB, pAC]);
  const m = (a: Fr, lang: TsdLang) => mins(a, lang);
  return {
    answer: m(common, l),
    lines: [
      t(`A and B come together every ${mixed(L)} ÷ ${mixed(rAB)} = ${m(pAB, "en")} (their relative speed is ${mixed(rAB)} m/min).`,
        `A और B हर ${mixed(L)} ÷ ${mixed(rAB)} = ${m(pAB, "hi")} में साथ आते हैं (उनकी सापेक्ष गति ${mixed(rAB)} m/min है)।`,
        `A ਅਤੇ B ਹਰ ${mixed(L)} ÷ ${mixed(rAB)} = ${m(pAB, "pa")} ਬਾਅਦ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ (ਉਨ੍ਹਾਂ ਦੀ ਸਾਪੇਖ ਗਤੀ ${mixed(rAB)} m/min ਹੈ)।`),
      t(`A and C come together every ${mixed(L)} ÷ ${mixed(rAC)} = ${m(pAC, "en")} (relative speed ${mixed(rAC)} m/min).`,
        `A और C हर ${mixed(L)} ÷ ${mixed(rAC)} = ${m(pAC, "hi")} में साथ आते हैं (सापेक्ष गति ${mixed(rAC)} m/min)।`,
        `A ਅਤੇ C ਹਰ ${mixed(L)} ÷ ${mixed(rAC)} = ${m(pAC, "pa")} ਬਾਅਦ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ (ਸਾਪੇਖ ਗਤੀ ${mixed(rAC)} m/min)।`),
      t(`All three are together only when both happen at once: the smallest common multiple of ${m(pAB, "en")} and ${m(pAC, "en")} is ${m(common, "en")}.`,
        `तीनों साथ तभी होते हैं जब दोनों घटनाएँ एक साथ हों: ${m(pAB, "hi")} और ${m(pAC, "hi")} का लघुत्तम समापवर्त्य ${m(common, "hi")} है।`,
        `ਤਿੰਨੇ ਤਦ ਹੀ ਇਕੱਠੇ ਹੁੰਦੇ ਹਨ ਜਦੋਂ ਦੋਵੇਂ ਘਟਨਾਵਾਂ ਇੱਕੋ ਵੇਲੇ ਹੋਣ: ${m(pAB, "pa")} ਅਤੇ ${m(pAC, "pa")} ਦਾ ਲਘੂਤਮ ਸਮਾਪਵਰਤਕ ${m(common, "pa")} ਹੈ।`),
    ],
  };
};

/* ---- CP-005 shuttle: meeting points, route length from meeting gaps, rest time, pass-then-catch ---- */
const nthMeetingPoint = (fixedN: number | null): Builder => (x, l, t) => {
  const c = shuttleTimes(x);
  const n = fixedN ?? Number(x.nthMeeting ?? 2);
  const tn = mul(fr(2 * n - 1), c.first);
  const dA = mul(c.a, tn), cycle = mul(fr(2), c.D);
  const k = floorFr(div(dA, cycle)), r = sub(dA, mul(fr(k), cycle));
  const fromP = val(r) <= val(c.D) ? r : sub(cycle, r);
  const folded = val(r) <= val(c.D);
  return {
    answer: `${dec(fromP)} km`,
    lines: [
      t(`Together they cover the route once before the first meeting and then twice more before each later head-on meeting, so meeting number ${n} happens at (2 × ${n} − 1) × ${hours(c.first, "en")} = ${hours(tn, "en")}.`,
        `पहली मुलाकात से पहले दोनों मिलकर रास्ता एक बार और उसके बाद हर अगली आमने-सामने की मुलाकात से पहले दो बार तय करते हैं, इसलिए ${n}वीं मुलाकात (2 × ${n} − 1) × ${hours(c.first, "hi")} = ${hours(tn, "hi")} पर होती है।`,
        `ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਤੋਂ ਪਹਿਲਾਂ ਦੋਵੇਂ ਮਿਲ ਕੇ ਰਸਤਾ ਇੱਕ ਵਾਰ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਹਰ ਅਗਲੀ ਆਮ੍ਹੋ-ਸਾਹਮਣੇ ਦੀ ਮੁਲਾਕਾਤ ਤੋਂ ਪਹਿਲਾਂ ਦੋ ਵਾਰ ਤੈਅ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ${n}ਵੀਂ ਮੁਲਾਕਾਤ (2 × ${n} − 1) × ${hours(c.first, "pa")} = ${hours(tn, "pa")} ਉੱਤੇ ਹੁੰਦੀ ਹੈ।`),
      t(`In that time A covers ${mixed(c.a)} × ${dec(div(tn, fr(1)))} h = ${dec(dA)} km along the line. One trip from P to Q and back is 2 × ${mixed(c.D)} = ${mixed(cycle)} km, so after ${k} full trips ${dec(r)} km remain.`,
        `इतने समय में A रेखा पर ${mixed(c.a)} × ${dec(tn)} घंटे = ${dec(dA)} km चलता है। P से Q और वापसी की एक पूरी यात्रा 2 × ${mixed(c.D)} = ${mixed(cycle)} km की है, इसलिए ${k} पूरी यात्राओं के बाद ${dec(r)} km बचते हैं।`,
        `ਇੰਨੇ ਸਮੇਂ ਵਿੱਚ A ਰੇਖਾ ਉੱਤੇ ${mixed(c.a)} × ${dec(tn)} ਘੰਟੇ = ${dec(dA)} km ਚੱਲਦਾ ਹੈ। P ਤੋਂ Q ਅਤੇ ਵਾਪਸੀ ਦੀ ਇੱਕ ਪੂਰੀ ਯਾਤਰਾ 2 × ${mixed(c.D)} = ${mixed(cycle)} km ਦੀ ਹੈ, ਇਸ ਲਈ ${k} ਪੂਰੀਆਂ ਯਾਤਰਾਵਾਂ ਤੋਂ ਬਾਅਦ ${dec(r)} km ਬਚਦੇ ਹਨ।`),
      folded
        ? t(`${dec(r)} km is not more than ${mixed(c.D)} km, so A is still on the way from P to Q: the meeting point is ${dec(fromP)} km from P.`,
            `${dec(r)} km, ${mixed(c.D)} km से अधिक नहीं है, इसलिए A अभी P से Q की ओर जा रहा है: मिलन-बिंदु P से ${dec(fromP)} km दूर है।`,
            `${dec(r)} km, ${mixed(c.D)} km ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ A ਅਜੇ P ਤੋਂ Q ਵੱਲ ਜਾ ਰਿਹਾ ਹੈ: ਮਿਲਣ-ਬਿੰਦੂ P ਤੋਂ ${dec(fromP)} km ਦੂਰ ਹੈ।`)
        : t(`${dec(r)} km is more than ${mixed(c.D)} km, so A has already turned at Q and is coming back: the meeting point is ${mixed(cycle)} − ${dec(r)} = ${dec(fromP)} km from P.`,
            `${dec(r)} km, ${mixed(c.D)} km से अधिक है, इसलिए A Q से लौट चुका है: मिलन-बिंदु P से ${mixed(cycle)} − ${dec(r)} = ${dec(fromP)} km दूर है।`,
            `${dec(r)} km, ${mixed(c.D)} km ਤੋਂ ਵੱਧ ਹੈ, ਇਸ ਲਈ A Q ਤੋਂ ਮੁੜ ਚੁੱਕਾ ਹੈ: ਮਿਲਣ-ਬਿੰਦੂ P ਤੋਂ ${mixed(cycle)} − ${dec(r)} = ${dec(fromP)} km ਦੂਰ ਹੈ।`),
    ],
  };
};
BUILDERS.findSecondMeetingPointAfterEndpointTurnaround = nthMeetingPoint(2);
BUILDERS.findNthMeetingPointOnLine = nthMeetingPoint(null);

BUILDERS.findTimeBetweenFirstAndSecondMeetings = (x, l, t) => {
  const c = shuttleTimes(x);
  return {
    answer: hours(c.gap, l),
    lines: [...shuttleIntro(c, l, t),
      t(`Time between the first and second meeting = ${hours(c.gap, "en")}.`, `पहली और दूसरी मुलाकात के बीच का समय = ${hours(c.gap, "hi")}।`, `ਪਹਿਲੀ ਅਤੇ ਦੂਜੀ ਮੁਲਾਕਾਤ ਵਿਚਕਾਰ ਸਮਾਂ = ${hours(c.gap, "pa")}।`)],
  };
};

BUILDERS.findDistanceBetweenEndpointsFromRepeatedMeetings = (x, l, t) => {
  const a = parse(x.speedA), b = parse(x.speedB), t1 = parse(x.observedFirstMeetingTime), t2 = parse(x.observedSecondMeetingTime);
  const s = add(a, b), gap = sub(t2, t1), D = mul(s, t1);
  if (!eq(gap, mul(fr(2), t1))) return null;
  return {
    answer: `${dec(D)} km`,
    lines: [
      t(`Starting from opposite ends, they meet the first time after covering the route once together, and the second time after covering it three times together. So the gap between the first two meetings is 2 × (the time to the first meeting) = ${hours(gap, "en")}.`,
        `विपरीत सिरों से चलने पर वे पहली बार मिलकर रास्ता एक बार और दूसरी बार तीन बार तय करने पर मिलते हैं। इसलिए पहली दो मुलाकातों के बीच का समय = 2 × (पहली मुलाकात तक का समय) = ${hours(gap, "hi")} है।`,
        `ਉਲਟ ਸਿਰਿਆਂ ਤੋਂ ਚੱਲਣ ਉੱਤੇ ਉਹ ਪਹਿਲੀ ਵਾਰ ਮਿਲ ਕੇ ਰਸਤਾ ਇੱਕ ਵਾਰ ਅਤੇ ਦੂਜੀ ਵਾਰ ਤਿੰਨ ਵਾਰ ਤੈਅ ਕਰਨ ਉੱਤੇ ਮਿਲਦੇ ਹਨ। ਇਸ ਲਈ ਪਹਿਲੀਆਂ ਦੋ ਮੁਲਾਕਾਤਾਂ ਵਿਚਕਾਰ ਸਮਾਂ = 2 × (ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਤੱਕ ਦਾ ਸਮਾਂ) = ${hours(gap, "pa")} ਹੈ।`),
      t(`Time to the first meeting = ${hours(gap, "en")} ÷ 2 = ${hours(t1, "en")}.`, `पहली मुलाकात तक का समय = ${hours(gap, "hi")} ÷ 2 = ${hours(t1, "hi")}।`, `ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਤੱਕ ਦਾ ਸਮਾਂ = ${hours(gap, "pa")} ÷ 2 = ${hours(t1, "pa")}।`),
      t(`In that time the two together cover the whole route: PQ = (${mixed(a)} + ${mixed(b)}) × ${dec(t1)} = ${mixed(s)} × ${dec(t1)} = ${dec(D)} km.`,
        `इतने समय में दोनों मिलकर पूरा रास्ता तय करते हैं: PQ = (${mixed(a)} + ${mixed(b)}) × ${dec(t1)} = ${mixed(s)} × ${dec(t1)} = ${dec(D)} km।`,
        `ਇੰਨੇ ਸਮੇਂ ਵਿੱਚ ਦੋਵੇਂ ਮਿਲ ਕੇ ਪੂਰਾ ਰਸਤਾ ਤੈਅ ਕਰਦੇ ਹਨ: PQ = (${mixed(a)} + ${mixed(b)}) × ${dec(t1)} = ${mixed(s)} × ${dec(t1)} = ${dec(D)} km।`),
    ],
  };
};

const restFromSecondMeeting: Builder = (x, l, t) => {
  const D = parse(x.routeDistance), a = parse(x.speedA), b = parse(x.speedB), obs = parse(x.observedSecondMeetingTime), given = parse(x.endpointRestA);
  const s = add(a, b), plain = div(mul(fr(3), D), s);
  const missed = sub(mul(s, obs), mul(fr(3), D)), rest = div(missed, a);
  if (!eq(rest, given)) return null;
  const restMin = mul(rest, fr(60));
  return {
    answer: mins(restMin, l),
    lines: [
      t(`Without any halt the two would meet for the second time when together they have covered the route three times: 3 × ${mixed(D)} ÷ (${mixed(a)} + ${mixed(b)}) = ${hours(plain, "en")}.`,
        `बिना किसी ठहराव के दूसरी मुलाकात तब होती जब दोनों मिलकर रास्ता तीन बार तय कर लेते: 3 × ${mixed(D)} ÷ (${mixed(a)} + ${mixed(b)}) = ${hours(plain, "hi")}।`,
        `ਬਿਨਾਂ ਕਿਸੇ ਠਹਿਰਾਅ ਦੇ ਦੂਜੀ ਮੁਲਾਕਾਤ ਉਦੋਂ ਹੁੰਦੀ ਜਦੋਂ ਦੋਵੇਂ ਮਿਲ ਕੇ ਰਸਤਾ ਤਿੰਨ ਵਾਰ ਤੈਅ ਕਰ ਲੈਂਦੇ: 3 × ${mixed(D)} ÷ (${mixed(a)} + ${mixed(b)}) = ${hours(plain, "pa")}।`),
      t(`But the meeting happens at ${hours(obs, "en")}. While A stands still for r hours, only B and A's moving time count: A covers ${mixed(a)} × (${dec(obs)} − r) and B covers ${mixed(b)} × ${dec(obs)}, and together they must cover 3 × ${mixed(D)} = ${mixed(mul(fr(3), D))} km.`,
        `पर मुलाकात ${hours(obs, "hi")} पर होती है। A जितने r घंटे रुकता है, उतने समय वह नहीं चलता: A ${mixed(a)} × (${dec(obs)} − r) और B ${mixed(b)} × ${dec(obs)} दूरी तय करता है, और दोनों मिलकर 3 × ${mixed(D)} = ${mixed(mul(fr(3), D))} km तय करते हैं।`,
        `ਪਰ ਮੁਲਾਕਾਤ ${hours(obs, "pa")} ਉੱਤੇ ਹੁੰਦੀ ਹੈ। A ਜਿੰਨੇ r ਘੰਟੇ ਰੁਕਦਾ ਹੈ, ਉੱਨੇ ਸਮੇਂ ਉਹ ਨਹੀਂ ਚੱਲਦਾ: A ${mixed(a)} × (${dec(obs)} − r) ਅਤੇ B ${mixed(b)} × ${dec(obs)} ਦੂਰੀ ਤੈਅ ਕਰਦਾ ਹੈ, ਅਤੇ ਦੋਵੇਂ ਮਿਲ ਕੇ 3 × ${mixed(D)} = ${mixed(mul(fr(3), D))} km ਤੈਅ ਕਰਦੇ ਹਨ।`),
      t(`So ${mixed(s)} × ${dec(obs)} − ${mixed(a)}r = ${mixed(mul(fr(3), D))}, giving ${mixed(a)}r = ${dec(mul(s, obs))} − ${mixed(mul(fr(3), D))} = ${dec(missed)} km.`,
        `इसलिए ${mixed(s)} × ${dec(obs)} − ${mixed(a)}r = ${mixed(mul(fr(3), D))}, यानी ${mixed(a)}r = ${dec(mul(s, obs))} − ${mixed(mul(fr(3), D))} = ${dec(missed)} km।`,
        `ਇਸ ਲਈ ${mixed(s)} × ${dec(obs)} − ${mixed(a)}r = ${mixed(mul(fr(3), D))}, ਯਾਨੀ ${mixed(a)}r = ${dec(mul(s, obs))} − ${mixed(mul(fr(3), D))} = ${dec(missed)} km।`),
      t(`r = ${dec(missed)} ÷ ${mixed(a)} = ${dec(rest)} hour = ${mins(restMin, "en")}.`, `r = ${dec(missed)} ÷ ${mixed(a)} = ${dec(rest)} घंटा = ${mins(restMin, "hi")}।`, `r = ${dec(missed)} ÷ ${mixed(a)} = ${dec(rest)} ਘੰਟਾ = ${mins(restMin, "pa")}।`),
    ],
  };
};
BUILDERS.findEndpointRestTimeFromNextMeeting = restFromSecondMeeting;
BUILDERS.findRouteReversalScheduleParameter = restFromSecondMeeting;

BUILDERS.findPassThenCatchAfterTurnaround = (x, l, t) => {
  const D = parse(x.routeDistance), a = parse(x.speedA), b = parse(x.speedB);
  if (val(a) <= val(b)) return null;
  const tQ = div(D, a), bAt = mul(b, tQ), gapNow = sub(D, bAt), close = add(a, b), back = div(gapNow, close), total = add(tQ, back);
  return {
    answer: hours(total, l),
    lines: [
      t(`A reaches Q after ${mixed(D)} ÷ ${mixed(a)} = ${hours(tQ, "en")}. In that time B has covered ${mixed(b)} × ${dec(tQ)} = ${dec(bAt)} km, so B is ${mixed(D)} − ${dec(bAt)} = ${dec(gapNow)} km short of Q.`,
        `A, ${mixed(D)} ÷ ${mixed(a)} = ${hours(tQ, "hi")} में Q पहुँचता है। इतने समय में B ${mixed(b)} × ${dec(tQ)} = ${dec(bAt)} km चल चुका होता है, इसलिए B, Q से ${mixed(D)} − ${dec(bAt)} = ${dec(gapNow)} km पीछे है।`,
        `A, ${mixed(D)} ÷ ${mixed(a)} = ${hours(tQ, "pa")} ਵਿੱਚ Q ਪਹੁੰਚਦਾ ਹੈ। ਇੰਨੇ ਸਮੇਂ ਵਿੱਚ B ${mixed(b)} × ${dec(tQ)} = ${dec(bAt)} km ਚੱਲ ਚੁੱਕਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ B, Q ਤੋਂ ${mixed(D)} − ${dec(bAt)} = ${dec(gapNow)} km ਪਿੱਛੇ ਹੈ।`),
      t(`A turns back at once, so now A and B approach each other with closing speed ${mixed(a)} + ${mixed(b)} = ${mixed(close)} km/h and meet after ${dec(gapNow)} ÷ ${mixed(close)} = ${hours(back, "en")}.`,
        `A तुरंत लौटता है, इसलिए अब A और B एक-दूसरे की ओर ${mixed(a)} + ${mixed(b)} = ${mixed(close)} km/h की मिली-जुली गति से आते हैं और ${dec(gapNow)} ÷ ${mixed(close)} = ${hours(back, "hi")} बाद मिलते हैं।`,
        `A ਤੁਰੰਤ ਮੁੜਦਾ ਹੈ, ਇਸ ਲਈ ਹੁਣ A ਅਤੇ B ਇੱਕ-ਦੂਜੇ ਵੱਲ ${mixed(a)} + ${mixed(b)} = ${mixed(close)} km/h ਦੀ ਮਿਲੀ-ਜੁਲੀ ਰਫ਼ਤਾਰ ਨਾਲ ਆਉਂਦੇ ਹਨ ਅਤੇ ${dec(gapNow)} ÷ ${mixed(close)} = ${hours(back, "pa")} ਬਾਅਦ ਮਿਲਦੇ ਹਨ।`),
      t(`Total time = ${hours(tQ, "en")} + ${hours(back, "en")} = ${hours(total, "en")}.`, `कुल समय = ${hours(tQ, "hi")} + ${hours(back, "hi")} = ${hours(total, "hi")}।`, `ਕੁੱਲ ਸਮਾਂ = ${hours(tQ, "pa")} + ${hours(back, "pa")} = ${hours(total, "pa")}।`),
    ],
  };
};

BUILDERS.findPairwiseMeetingScheduleForThreeRunners = (x, l, t) => {
  const L = parse(x.trackLength), sp = { A: parse(x.speedA), B: parse(x.speedB), C: parse(x.speedC) };
  const dr = { A: dirOf(x, "directionA"), B: dirOf(x, "directionB"), C: dirOf(x, "directionC") };
  const pairs: Array<["A" | "B" | "C", "A" | "B" | "C"]> = [["A", "B"], ["A", "C"], ["B", "C"]];
  const rows = pairs.map(([p, q2]) => {
    const opp = dr[p] !== dr[q2];
    const rel = opp ? add(sp[p], sp[q2]) : fr(Math.abs(val(sub(sp[p], sp[q2]))));
    return { p, q2, opp, rel, per: rel.n === 0 ? null : div(L, rel) };
  });
  if (rows.some((r) => r.per === null)) return null;
  const answer = rows.map((r) => `${r.p}${r.q2} = ${mins(r.per!, l)}`).join(", ");
  return {
    answer,
    lines: rows.map((r) =>
      r.opp
        ? t(`${r.p} and ${r.q2} move in opposite directions, so they close the gap at ${mixed(sp[r.p])} + ${mixed(sp[r.q2])} = ${mixed(r.rel)} m/min and meet every ${mixed(L)} ÷ ${mixed(r.rel)} = ${mins(r.per!, "en")}.`,
            `${r.p} और ${r.q2} विपरीत दिशाओं में चलते हैं, इसलिए वे ${mixed(sp[r.p])} + ${mixed(sp[r.q2])} = ${mixed(r.rel)} m/min की दर से पास आते हैं और हर ${mixed(L)} ÷ ${mixed(r.rel)} = ${mins(r.per!, "hi")} में मिलते हैं।`,
            `${r.p} ਅਤੇ ${r.q2} ਉਲਟ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਉਹ ${mixed(sp[r.p])} + ${mixed(sp[r.q2])} = ${mixed(r.rel)} m/min ਦੀ ਦਰ ਨਾਲ ਨੇੜੇ ਆਉਂਦੇ ਹਨ ਅਤੇ ਹਰ ${mixed(L)} ÷ ${mixed(r.rel)} = ${mins(r.per!, "pa")} ਵਿੱਚ ਮਿਲਦੇ ਹਨ।`)
        : t(`${r.p} and ${r.q2} move in the same direction, so the faster one gains on the other at the difference ${mixed(r.rel)} m/min and they meet every ${mixed(L)} ÷ ${mixed(r.rel)} = ${mins(r.per!, "en")}.`,
            `${r.p} और ${r.q2} एक ही दिशा में चलते हैं, इसलिए तेज़ वाला दूसरे से ${mixed(r.rel)} m/min (गतियों के अंतर) की दर से आगे निकलता है और वे हर ${mixed(L)} ÷ ${mixed(r.rel)} = ${mins(r.per!, "hi")} में मिलते हैं।`,
            `${r.p} ਅਤੇ ${r.q2} ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਤੇਜ਼ ਵਾਲਾ ਦੂਜੇ ਤੋਂ ${mixed(r.rel)} m/min (ਰਫ਼ਤਾਰਾਂ ਦੇ ਅੰਤਰ) ਦੀ ਦਰ ਨਾਲ ਅੱਗੇ ਨਿਕਲਦਾ ਹੈ ਅਤੇ ਉਹ ਹਰ ${mixed(L)} ÷ ${mixed(r.rel)} = ${mins(r.per!, "pa")} ਵਿੱਚ ਮਿਲਦੇ ਹਨ।`)),
  };
};

export function buildTsdStepExplanation(
  taskKind: string,
  input: unknown,
  language: TsdLang,
  answerText: string,
): string[] | null {
  const builder = BUILDERS[taskKind];
  if (!builder || !input || typeof input !== "object") return null;
  const t: Pick = (en, hi, pa) => (language === "en" ? en : language === "hi" ? hi : pa);
  try {
    const result = builder(input as Record<string, unknown>, language, t);
    if (!result) return null;
    if (tokens(result.answer) !== tokens(answerText)) return null;
    const pairLabels = (text: string) => text; // runner-pair labels (AB, AC, BC) stay as given
    const close = t(`Answer: ${answerText}.`, `उत्तर: ${pairLabels(answerText)}।`, `ਉੱਤਰ: ${pairLabels(answerText)}।`);
    return [...result.lines, close];
  } catch {
    return null;
  }
}

export const TSD_STEP_EXPLANATION_TASK_KINDS: readonly string[] = Object.freeze(Object.keys(BUILDERS));
