import { add, div, fmt as mixedFmt, mul, q, sub, type Q as Rat } from "../../../../../../question-studio/tsd-cp010-worked-explanations";

/**
 * Worked explanations for the CP-003 question types whose frozen text jumped from the set-up
 * straight to "this gives X" (no derivation), in English, Hindi and Punjabi. Every explanation is
 * built from the question's own numbers. Each builder recomputes the answer exactly and returns
 * null if it disagrees with the frozen answer, so the frozen text is kept rather than a wrong one.
 */
export type Cp3Lang = "en" | "hi" | "pa";
type Rec = Record<string, unknown>;

const rat = (x: unknown): Rat => {
  const r = x as { numerator?: unknown; denominator?: unknown };
  const clean = (v: unknown) => BigInt(String(v).replace(/n$/u, ""));
  return q(clean(r.numerator), clean(r.denominator ?? 1));
};
const isZero = (v: Rat) => v.n === 0n;
const neg = (v: Rat) => v.n < 0n;
const abs = (v: Rat): Rat => (neg(v) ? q(-v.n, v.d) : v);
const cmp = (a: Rat, b: Rat) => { const l = a.n * b.d, r = b.n * a.d; return l < r ? -1 : l > r ? 1 : 0; };
const isInt = (v: Rat) => v.d === 1n;

/** Decimal form whenever the value terminates (2.5 rather than 2 1/2); mixed number otherwise. */
const fmt = (v: Rat): string => {
  let d = v.d; while (d % 2n === 0n) d /= 2n; while (d % 5n === 0n) d /= 5n;
  if (d !== 1n || v.d === 1n) return mixedFmt(v);
  let places = 0; let p = 1n; while ((v.n * p) % v.d !== 0n) { p *= 10n; places++; }
  const scaled = (v.n * 10n ** BigInt(places)) / v.d; const negative = scaled < 0n;
  const digits = String(negative ? -scaled : scaled).padStart(places + 1, "0");
  return `${negative ? "-" : ""}${digits.slice(0, digits.length - places)}.${digits.slice(digits.length - places)}`;
};

const WORDS = {
  en: { h1: "hour", hN: "hours", m1: "minute", mN: "minutes" },
  hi: { h1: "घंटा", hN: "घंटे", m1: "मिनट", mN: "मिनट" },
  pa: { h1: "ਘੰਟਾ", hN: "ਘੰਟੇ", m1: "ਮਿੰਟ", mN: "ਮਿੰਟ" },
} as const;

/** A duration given in hours, written as "2 hours 30 minutes" (or in minutes alone below an hour). */
function dur(hours: Rat, lang: Cp3Lang): string {
  const w = WORDS[lang];
  const minutes = mul(abs(hours), q(60n));
  if (!isInt(minutes)) return `${fmt(minutes)} ${w.mN}`;
  const total = Number(minutes.n);
  const h = Math.floor(total / 60), m = total % 60;
  const parts: string[] = [];
  if (h > 0) parts.push(`${h} ${h === 1 ? w.h1 : w.hN}`);
  if (m > 0 || h === 0) parts.push(`${m} ${m === 1 ? w.m1 : w.mN}`);
  return parts.join(" ");
}
/** The numbers a duration answer is made of, for checking against the frozen answer text. */
function durTokens(hours: Rat): string[] {
  const minutes = mul(abs(hours), q(60n));
  if (!isInt(minutes)) return [fmt(minutes)];
  const total = Number(minutes.n);
  const h = Math.floor(total / 60), m = total % 60;
  return [...(h > 0 ? [String(h)] : []), ...(m > 0 || h === 0 ? [String(m)] : [])];
}
const numbersIn = (text: string): string[] => text.match(/\d+(?:\.\d+)?/gu) ?? [];
const sameTokens = (answerText: string, tokens: string[]) => { const got = numbersIn(answerText); return got.length === tokens.length && got.every((g, i) => Number(g) === Number(tokens[i])); };

type T3 = (en: string, hi: string, pa: string) => string;
type Built = { lines: string[]; tokens: string[] };

function closing(t: T3, answerText: string): string {
  return t(`So the answer is ${answerText}.`, `अतः उत्तर ${answerText} है।`, `ਇਸ ਲਈ ਉੱਤਰ ${answerText} ਹੈ।`);
}

const BUILDERS: Record<string, (x: Rec, t: T3, l: Cp3Lang) => Built | null> = {
  fractionOfRouteAtChangedSpeed(x, t, l) {
    const D = rat(x.totalDistance), T = rat(x.totalTravelTime), a = rat(x.originalSpeed), b = rat(x.changedSpeed);
    if (isZero(D) || isZero(a) || isZero(b) || cmp(a, b) === 0) return null;
    const all = div(D, a), diff = sub(all, T), saved = !neg(diff);
    const per = abs(sub(div(q(1n), a), div(q(1n), b)));
    const km = div(abs(diff), per), pct = mul(div(km, D), q(100n));
    if (cmp(km, q(0n)) <= 0 || cmp(km, D) >= 0) return null;
    const dm = fmt(mul(abs(diff), q(60n))), pm = fmt(mul(per, q(60n)));
    const faster = cmp(b, a) > 0;
    if (saved !== faster) return null;
    return {
      tokens: [fmt(pct)],
      lines: [
        t(`If the whole ${fmt(D)} km were run at ${fmt(a)} km/h, it would take ${fmt(D)} ÷ ${fmt(a)} = ${dur(all, "en")}.`,
          `यदि पूरे ${fmt(D)} km को ${fmt(a)} km/h से चला जाता, तो ${fmt(D)} ÷ ${fmt(a)} = ${dur(all, "hi")} लगते।`,
          `ਜੇ ਪੂਰੇ ${fmt(D)} km ਨੂੰ ${fmt(a)} km/h ਨਾਲ ਚਲਾਇਆ ਜਾਂਦਾ, ਤਾਂ ${fmt(D)} ÷ ${fmt(a)} = ${dur(all, "pa")} ਲੱਗਦੇ।`),
        saved
          ? t(`The trip actually took ${dur(T, "en")}, so ${dur(all, "en")} − ${dur(T, "en")} = ${dur(diff, "en")} were saved.`,
              `यात्रा में असल में ${dur(T, "hi")} लगे, इसलिए ${dur(all, "hi")} − ${dur(T, "hi")} = ${dur(diff, "hi")} बचे।`,
              `ਸਫ਼ਰ ਵਿੱਚ ਅਸਲ ਵਿੱਚ ${dur(T, "pa")} ਲੱਗੇ, ਇਸ ਲਈ ${dur(all, "pa")} − ${dur(T, "pa")} = ${dur(diff, "pa")} ਬਚੇ।`)
          : t(`The trip actually took ${dur(T, "en")}, so ${dur(T, "en")} − ${dur(all, "en")} = ${dur(diff, "en")} extra were spent.`,
              `यात्रा में असल में ${dur(T, "hi")} लगे, इसलिए ${dur(T, "hi")} − ${dur(all, "hi")} = ${dur(diff, "hi")} अधिक लगे।`,
              `ਸਫ਼ਰ ਵਿੱਚ ਅਸਲ ਵਿੱਚ ${dur(T, "pa")} ਲੱਗੇ, ਇਸ ਲਈ ${dur(T, "pa")} − ${dur(all, "pa")} = ${dur(diff, "pa")} ਵੱਧ ਲੱਗੇ।`),
        t(`Each km run at ${fmt(b)} km/h instead of ${fmt(a)} km/h changes the time by 1/${fmt(a)} − 1/${fmt(b)} hour = ${dur(per, "en")}.`,
          `हर 1 km को ${fmt(a)} km/h की जगह ${fmt(b)} km/h से चलने पर समय 1/${fmt(a)} − 1/${fmt(b)} घंटा = ${dur(per, "hi")} बदलता है।`,
          `ਹਰ 1 km ਨੂੰ ${fmt(a)} km/h ਦੀ ਥਾਂ ${fmt(b)} km/h ਨਾਲ ਚੱਲਣ ਤੇ ਸਮਾਂ 1/${fmt(a)} − 1/${fmt(b)} ਘੰਟਾ = ${dur(per, "pa")} ਬਦਲਦਾ ਹੈ।`),
        t(`So the part run at ${fmt(b)} km/h is ${dm} min ÷ ${pm} min per km = ${fmt(km)} km.`,
          `इसलिए ${fmt(b)} km/h वाला भाग ${dm} मिनट ÷ ${pm} मिनट प्रति km = ${fmt(km)} km है।`,
          `ਇਸ ਲਈ ${fmt(b)} km/h ਵਾਲਾ ਹਿੱਸਾ ${dm} ਮਿੰਟ ÷ ${pm} ਮਿੰਟ ਪ੍ਰਤੀ km = ${fmt(km)} km ਹੈ।`),
        t(`Share of the route = ${fmt(km)} ÷ ${fmt(D)} × 100 = ${fmt(pct)}%.`,
          `मार्ग का हिस्सा = ${fmt(km)} ÷ ${fmt(D)} × 100 = ${fmt(pct)}%।`,
          `ਰਸਤੇ ਦਾ ਹਿੱਸਾ = ${fmt(km)} ÷ ${fmt(D)} × 100 = ${fmt(pct)}%।`),
      ],
    };
  },

  speedChangePointDistance(x, t, l) {
    const D = rat(x.totalDistance), T = rat(x.totalTravelTime), v1 = rat(x.firstSpeed), v2 = rat(x.secondSpeed);
    if (isZero(D) || isZero(v1) || isZero(v2) || cmp(v1, v2) === 0) return null;
    const fast = cmp(v1, v2) > 0 ? v1 : v2, slow = cmp(v1, v2) > 0 ? v2 : v1;
    const base = div(D, fast), extra = sub(T, base);
    const per = sub(div(q(1n), slow), div(q(1n), fast));
    const slowKm = div(extra, per);
    if (neg(extra) || isZero(extra) || cmp(slowKm, D) >= 0) return null;
    const firstIsSlow = cmp(v1, slow) === 0;
    const fastKm = sub(D, slowKm);
    const first = firstIsSlow ? slowKm : fastKm, second = firstIsSlow ? fastKm : slowKm;
    const t1 = div(first, v1), t2 = div(second, v2);
    if (cmp(add(t1, t2), T) !== 0) return null;
    const em = fmt(mul(extra, q(60n))), pm = fmt(mul(per, q(60n)));
    return {
      tokens: [fmt(first)],
      lines: [
        t(`If the whole ${fmt(D)} km were run at ${fmt(fast)} km/h, it would take ${fmt(D)} ÷ ${fmt(fast)} = ${dur(base, "en")}.`,
          `यदि पूरे ${fmt(D)} km को ${fmt(fast)} km/h से चला जाता, तो ${fmt(D)} ÷ ${fmt(fast)} = ${dur(base, "hi")} लगते।`,
          `ਜੇ ਪੂਰੇ ${fmt(D)} km ਨੂੰ ${fmt(fast)} km/h ਨਾਲ ਚਲਾਇਆ ਜਾਂਦਾ, ਤਾਂ ${fmt(D)} ÷ ${fmt(fast)} = ${dur(base, "pa")} ਲੱਗਦੇ।`),
        t(`The trip took ${dur(T, "en")}, which is ${dur(extra, "en")} more.`,
          `यात्रा में ${dur(T, "hi")} लगे, यानी ${dur(extra, "hi")} अधिक।`,
          `ਸਫ਼ਰ ਵਿੱਚ ${dur(T, "pa")} ਲੱਗੇ, ਯਾਨੀ ${dur(extra, "pa")} ਵੱਧ।`),
        t(`Each km run at ${fmt(slow)} km/h instead of ${fmt(fast)} km/h costs 1/${fmt(slow)} − 1/${fmt(fast)} hour = ${dur(per, "en")}.`,
          `हर 1 km को ${fmt(fast)} km/h की जगह ${fmt(slow)} km/h से चलने पर 1/${fmt(slow)} − 1/${fmt(fast)} घंटा = ${dur(per, "hi")} अधिक लगता है।`,
          `ਹਰ 1 km ਨੂੰ ${fmt(fast)} km/h ਦੀ ਥਾਂ ${fmt(slow)} km/h ਨਾਲ ਚੱਲਣ ਤੇ 1/${fmt(slow)} − 1/${fmt(fast)} ਘੰਟਾ = ${dur(per, "pa")} ਵੱਧ ਲੱਗਦਾ ਹੈ।`),
        t(`So the distance run at ${fmt(slow)} km/h is ${em} min ÷ ${pm} min per km = ${fmt(slowKm)} km.`,
          `इसलिए ${fmt(slow)} km/h वाली दूरी ${em} मिनट ÷ ${pm} मिनट प्रति km = ${fmt(slowKm)} km है।`,
          `ਇਸ ਲਈ ${fmt(slow)} km/h ਵਾਲੀ ਦੂਰੀ ${em} ਮਿੰਟ ÷ ${pm} ਮਿੰਟ ਪ੍ਰਤੀ km = ${fmt(slowKm)} km ਹੈ।`),
        firstIsSlow
          ? t(`The first part is the ${fmt(v1)} km/h part, so it is ${fmt(first)} km.`,
              `पहला भाग ${fmt(v1)} km/h वाला है, इसलिए वह ${fmt(first)} km है।`,
              `ਪਹਿਲਾ ਹਿੱਸਾ ${fmt(v1)} km/h ਵਾਲਾ ਹੈ, ਇਸ ਲਈ ਉਹ ${fmt(first)} km ਹੈ।`)
          : t(`The first part is the ${fmt(v1)} km/h part: ${fmt(D)} − ${fmt(slowKm)} = ${fmt(first)} km.`,
              `पहला भाग ${fmt(v1)} km/h वाला है: ${fmt(D)} − ${fmt(slowKm)} = ${fmt(first)} km।`,
              `ਪਹਿਲਾ ਹਿੱਸਾ ${fmt(v1)} km/h ਵਾਲਾ ਹੈ: ${fmt(D)} − ${fmt(slowKm)} = ${fmt(first)} km।`),
        t(`Check: ${fmt(first)} ÷ ${fmt(v1)} + ${fmt(second)} ÷ ${fmt(v2)} = ${dur(t1, "en")} + ${dur(t2, "en")} = ${dur(T, "en")}.`,
          `जाँच: ${fmt(first)} ÷ ${fmt(v1)} + ${fmt(second)} ÷ ${fmt(v2)} = ${dur(t1, "hi")} + ${dur(t2, "hi")} = ${dur(T, "hi")}।`,
          `ਜਾਂਚ: ${fmt(first)} ÷ ${fmt(v1)} + ${fmt(second)} ÷ ${fmt(v2)} = ${dur(t1, "pa")} + ${dur(t2, "pa")} = ${dur(T, "pa")}।`),
      ],
    };
  },

  distanceFromEarlyLatePair: (x, t, l) => earlyLate(x, t, l, false),
  usualSpeedFromEarlyLatePair: (x, t, l) => earlyLate(x, t, l, true),

  speedFromFixedRouteTimeDifference(x, t, l) {
    const D = rat(x.distance), dt = rat(x.timeDifference);
    if (isZero(D) || isZero(dt)) return null;
    if (x.representation === "KNOWN_SPEED_RATIO") {
      const a = rat(x.slowerRatio), b = rat(x.fasterRatio);
      if (isZero(a) || cmp(a, b) >= 0) return null;
      const ta = div(D, a), tb = div(D, b), gap = sub(ta, tb), k = div(gap, dt);
      const faster = String(x.target).toUpperCase() === "FASTER";
      const result = mul(faster ? b : a, k);
      return {
        tokens: [fmt(result)],
        lines: [
          t(`Let the two speeds be ${fmt(a)}k and ${fmt(b)}k km/h.`, `दोनों गतियाँ ${fmt(a)}k और ${fmt(b)}k km/h मान लें।`, `ਦੋਵੇਂ ਰਫ਼ਤਾਰਾਂ ${fmt(a)}k ਅਤੇ ${fmt(b)}k km/h ਮੰਨ ਲਓ।`),
          t(`Times for ${fmt(D)} km: ${fmt(D)} ÷ ${fmt(a)}k = ${fmt(ta)}/k hours and ${fmt(D)} ÷ ${fmt(b)}k = ${fmt(tb)}/k hours.`,
            `${fmt(D)} km के समय: ${fmt(D)} ÷ ${fmt(a)}k = ${fmt(ta)}/k घंटे और ${fmt(D)} ÷ ${fmt(b)}k = ${fmt(tb)}/k घंटे।`,
            `${fmt(D)} km ਦੇ ਸਮੇਂ: ${fmt(D)} ÷ ${fmt(a)}k = ${fmt(ta)}/k ਘੰਟੇ ਅਤੇ ${fmt(D)} ÷ ${fmt(b)}k = ${fmt(tb)}/k ਘੰਟੇ।`),
          t(`Their difference is ${fmt(ta)}/k − ${fmt(tb)}/k = ${fmt(gap)}/k, and this equals ${dur(dt, "en")}, so k = ${fmt(gap)} ÷ ${fmt(dt)} = ${fmt(k)}.`,
            `इनका अंतर ${fmt(ta)}/k − ${fmt(tb)}/k = ${fmt(gap)}/k है, जो ${dur(dt, "hi")} के बराबर है, इसलिए k = ${fmt(gap)} ÷ ${fmt(dt)} = ${fmt(k)}।`,
            `ਇਨ੍ਹਾਂ ਦਾ ਅੰਤਰ ${fmt(ta)}/k − ${fmt(tb)}/k = ${fmt(gap)}/k ਹੈ, ਜੋ ${dur(dt, "pa")} ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ k = ${fmt(gap)} ÷ ${fmt(dt)} = ${fmt(k)}।`),
          faster
            ? t(`Faster speed = ${fmt(b)} × ${fmt(k)} = ${fmt(result)} km/h.`, `तेज़ गति = ${fmt(b)} × ${fmt(k)} = ${fmt(result)} km/h।`, `ਤੇਜ਼ ਰਫ਼ਤਾਰ = ${fmt(b)} × ${fmt(k)} = ${fmt(result)} km/h।`)
            : t(`Slower speed = ${fmt(a)} × ${fmt(k)} = ${fmt(result)} km/h.`, `धीमी गति = ${fmt(a)} × ${fmt(k)} = ${fmt(result)} km/h।`, `ਹੌਲੀ ਰਫ਼ਤਾਰ = ${fmt(a)} × ${fmt(k)} = ${fmt(result)} km/h।`),
        ],
      };
    }
    const known = rat(x.knownSpeed);
    if (isZero(known)) return null;
    const role = String(x.unknownRole ?? "").toUpperCase();
    const unknownSlower = role.includes("SLOW");
    if (!unknownSlower && !role.includes("FAST")) return null;
    const tk = div(D, known), tu = unknownSlower ? add(tk, dt) : sub(tk, dt);
    if (cmp(tu, q(0n)) <= 0) return null;
    const result = div(D, tu);
    return {
      tokens: [fmt(result)],
      lines: [
        t(`At the known ${fmt(known)} km/h the ${fmt(D)} km take ${fmt(D)} ÷ ${fmt(known)} = ${dur(tk, "en")}.`,
          `ज्ञात ${fmt(known)} km/h पर ${fmt(D)} km में ${fmt(D)} ÷ ${fmt(known)} = ${dur(tk, "hi")} लगते हैं।`,
          `ਜਾਣੀ ਹੋਈ ${fmt(known)} km/h ਤੇ ${fmt(D)} km ਵਿੱਚ ${fmt(D)} ÷ ${fmt(known)} = ${dur(tk, "pa")} ਲੱਗਦੇ ਹਨ।`),
        unknownSlower
          ? t(`The other speed is slower, so the journey takes ${dur(dt, "en")} more: ${dur(tk, "en")} + ${dur(dt, "en")} = ${dur(tu, "en")}.`,
              `दूसरी गति धीमी है, इसलिए यात्रा में ${dur(dt, "hi")} अधिक लगते हैं: ${dur(tk, "hi")} + ${dur(dt, "hi")} = ${dur(tu, "hi")}।`,
              `ਦੂਜੀ ਰਫ਼ਤਾਰ ਹੌਲੀ ਹੈ, ਇਸ ਲਈ ਸਫ਼ਰ ਵਿੱਚ ${dur(dt, "pa")} ਵੱਧ ਲੱਗਦੇ ਹਨ: ${dur(tk, "pa")} + ${dur(dt, "pa")} = ${dur(tu, "pa")}।`)
          : t(`The other speed is faster, so the journey takes ${dur(dt, "en")} less: ${dur(tk, "en")} − ${dur(dt, "en")} = ${dur(tu, "en")}.`,
              `दूसरी गति तेज़ है, इसलिए यात्रा में ${dur(dt, "hi")} कम लगते हैं: ${dur(tk, "hi")} − ${dur(dt, "hi")} = ${dur(tu, "hi")}।`,
              `ਦੂਜੀ ਰਫ਼ਤਾਰ ਤੇਜ਼ ਹੈ, ਇਸ ਲਈ ਸਫ਼ਰ ਵਿੱਚ ${dur(dt, "pa")} ਘੱਟ ਲੱਗਦੇ ਹਨ: ${dur(tk, "pa")} − ${dur(dt, "pa")} = ${dur(tu, "pa")}।`),
        t(`That speed is ${fmt(D)} ÷ ${fmt(tu)} = ${fmt(result)} km/h.`, `वह गति ${fmt(D)} ÷ ${fmt(tu)} = ${fmt(result)} km/h है।`, `ਉਹ ਰਫ਼ਤਾਰ ${fmt(D)} ÷ ${fmt(tu)} = ${fmt(result)} km/h ਹੈ।`),
      ],
    };
  },

  numberOfStopsFromOverallDelay(x, t, l) {
    const delay = rat(x.totalDelay), stop = rat(x.stopDuration);
    if (isZero(stop)) return null;
    const n = div(delay, stop);
    if (!isInt(n) || neg(n)) return null;
    const dm = fmt(mul(delay, q(60n))), sm = fmt(mul(stop, q(60n)));
    return {
      tokens: [fmt(n)],
      lines: [
        t(`The stops cost ${dur(delay, "en")} in all, and one stop takes ${dur(stop, "en")}.`,
          `रुकने में कुल ${dur(delay, "hi")} लगे और एक बार रुकने में ${dur(stop, "hi")} लगते हैं।`,
          `ਰੁਕਣ ਵਿੱਚ ਕੁੱਲ ${dur(delay, "pa")} ਲੱਗੇ ਅਤੇ ਇੱਕ ਵਾਰ ਰੁਕਣ ਵਿੱਚ ${dur(stop, "pa")} ਲੱਗਦੇ ਹਨ।`),
        t(`Number of stops = ${dm} min ÷ ${sm} min = ${fmt(n)}.`, `रुकने की संख्या = ${dm} मिनट ÷ ${sm} मिनट = ${fmt(n)}।`, `ਰੁਕਣ ਦੀ ਗਿਣਤੀ = ${dm} ਮਿੰਟ ÷ ${sm} ਮਿੰਟ = ${fmt(n)}।`),
        t(`Check: ${fmt(n)} × ${sm} min = ${dm} min.`, `जाँच: ${fmt(n)} × ${sm} मिनट = ${dm} मिनट।`, `ਜਾਂਚ: ${fmt(n)} × ${sm} ਮਿੰਟ = ${dm} ਮਿੰਟ।`),
      ],
    };
  },

  lostTimeDurationFromScheduleRecovery(x, t, l) {
    const D = rat(x.remainingDistance), u = rat(x.usualSpeed), r = rat(x.recoverySpeed), left = rat(x.finalArrivalDelay);
    if (isZero(D) || isZero(u) || isZero(r) || cmp(r, u) <= 0) return null;
    const usual = div(D, u), fast = div(D, r), won = sub(usual, fast), lost = add(won, left);
    return {
      tokens: durTokens(lost),
      lines: [
        t(`The remaining ${fmt(D)} km at the usual ${fmt(u)} km/h take ${fmt(D)} ÷ ${fmt(u)} = ${dur(usual, "en")}.`,
          `शेष ${fmt(D)} km सामान्य ${fmt(u)} km/h से चलने में ${fmt(D)} ÷ ${fmt(u)} = ${dur(usual, "hi")} लगते हैं।`,
          `ਬਾਕੀ ${fmt(D)} km ਆਮ ${fmt(u)} km/h ਨਾਲ ਚੱਲਣ ਵਿੱਚ ${fmt(D)} ÷ ${fmt(u)} = ${dur(usual, "pa")} ਲੱਗਦੇ ਹਨ।`),
        t(`At ${fmt(r)} km/h they take ${fmt(D)} ÷ ${fmt(r)} = ${dur(fast, "en")}, so ${dur(usual, "en")} − ${dur(fast, "en")} = ${dur(won, "en")} is won back.`,
          `${fmt(r)} km/h पर ${fmt(D)} ÷ ${fmt(r)} = ${dur(fast, "hi")} लगते हैं, इसलिए ${dur(usual, "hi")} − ${dur(fast, "hi")} = ${dur(won, "hi")} वापस मिल गया।`,
          `${fmt(r)} km/h ਤੇ ${fmt(D)} ÷ ${fmt(r)} = ${dur(fast, "pa")} ਲੱਗਦੇ ਹਨ, ਇਸ ਲਈ ${dur(usual, "pa")} − ${dur(fast, "pa")} = ${dur(won, "pa")} ਵਾਪਸ ਮਿਲ ਗਿਆ।`),
        t(`The arrival is still ${dur(left, "en")} late, so the time lost at the start was ${dur(won, "en")} + ${dur(left, "en")} = ${dur(lost, "en")}.`,
          `पहुँचने में अब भी ${dur(left, "hi")} की देरी है, इसलिए शुरू में गंवाया समय ${dur(won, "hi")} + ${dur(left, "hi")} = ${dur(lost, "hi")} था।`,
          `ਪਹੁੰਚਣ ਵਿੱਚ ਹੁਣ ਵੀ ${dur(left, "pa")} ਦੀ ਦੇਰੀ ਹੈ, ਇਸ ਲਈ ਸ਼ੁਰੂ ਵਿੱਚ ਗੁਆਇਆ ਸਮਾਂ ${dur(won, "pa")} + ${dur(left, "pa")} = ${dur(lost, "pa")} ਸੀ।`),
      ],
    };
  },

  arrivalShiftFromDepartureAndSpeedChanges(x, t, l) {
    const D = rat(x.distance), a = rat(x.originalSpeed), b = rat(x.newSpeed), s = rat(x.departureShift);
    if (isZero(D) || isZero(a) || isZero(b)) return null;
    const old = div(D, a), now = div(D, b), tc = sub(now, old), net = add(tc, s);
    if (isZero(net)) return null;
    const sg = (v: Rat) => (neg(v) ? "−" : "+");
    const later = !neg(net);
    const travel = isZero(tc)
      ? t(`The journey takes the same ${dur(old, "en")} at both speeds.`, `दोनों गतियों पर यात्रा में एक जितना ${dur(old, "hi")} लगता है।`, `ਦੋਵਾਂ ਰਫ਼ਤਾਰਾਂ ਤੇ ਸਫ਼ਰ ਵਿੱਚ ਇੱਕੋ ਜਿੰਨਾ ${dur(old, "pa")} ਲੱਗਦਾ ਹੈ।`)
      : t(`The journey takes ${fmt(D)} ÷ ${fmt(a)} = ${dur(old, "en")} at first and ${fmt(D)} ÷ ${fmt(b)} = ${dur(now, "en")} now, so it becomes ${dur(tc, "en")} ${neg(tc) ? "shorter" : "longer"}.`,
          `यात्रा में पहले ${fmt(D)} ÷ ${fmt(a)} = ${dur(old, "hi")} लगते थे और अब ${fmt(D)} ÷ ${fmt(b)} = ${dur(now, "hi")} लगते हैं, यानी ${dur(tc, "hi")} ${neg(tc) ? "कम" : "अधिक"}।`,
          `ਸਫ਼ਰ ਵਿੱਚ ਪਹਿਲਾਂ ${fmt(D)} ÷ ${fmt(a)} = ${dur(old, "pa")} ਲੱਗਦੇ ਸਨ ਅਤੇ ਹੁਣ ${fmt(D)} ÷ ${fmt(b)} = ${dur(now, "pa")} ਲੱਗਦੇ ਹਨ, ਯਾਨੀ ${dur(tc, "pa")} ${neg(tc) ? "ਘੱਟ" : "ਵੱਧ"}।`);
    const depart = isZero(s)
      ? null
      : t(`Leaving ${dur(s, "en")} ${neg(s) ? "earlier" : "later"} moves the arrival ${neg(s) ? "earlier" : "later"} by the same amount.`,
          `${dur(s, "hi")} ${neg(s) ? "पहले" : "बाद में"} निकलने से पहुँचना भी उतना ही ${neg(s) ? "पहले" : "बाद में"} हो जाता है।`,
          `${dur(s, "pa")} ${neg(s) ? "ਪਹਿਲਾਂ" : "ਬਾਅਦ ਵਿੱਚ"} ਨਿਕਲਣ ਨਾਲ ਪਹੁੰਚਣਾ ਵੀ ਓਨਾ ਹੀ ${neg(s) ? "ਪਹਿਲਾਂ" : "ਬਾਅਦ ਵਿੱਚ"} ਹੋ ਜਾਂਦਾ ਹੈ।`);
    const sum = isZero(s)
      ? null
      : t(`Counting later as + and earlier as −: (${sg(tc)}${dur(tc, "en")}) + (${sg(s)}${dur(s, "en")}) = ${dur(net, "en")} ${later ? "later" : "earlier"}.`,
          `बाद में को + और पहले को − मानें: (${sg(tc)}${dur(tc, "hi")}) + (${sg(s)}${dur(s, "hi")}) = ${dur(net, "hi")} ${later ? "बाद" : "पहले"}।`,
          `ਬਾਅਦ ਵਿੱਚ ਨੂੰ + ਅਤੇ ਪਹਿਲਾਂ ਨੂੰ − ਮੰਨੋ: (${sg(tc)}${dur(tc, "pa")}) + (${sg(s)}${dur(s, "pa")}) = ${dur(net, "pa")} ${later ? "ਬਾਅਦ ਵਿੱਚ" : "ਪਹਿਲਾਂ"}।`);
    const only = isZero(s)
      ? t(`So the arrival moves ${dur(net, "en")} ${later ? "later" : "earlier"}.`, `इसलिए पहुँचना ${dur(net, "hi")} ${later ? "बाद" : "पहले"} हो जाता है।`, `ਇਸ ਲਈ ਪਹੁੰਚਣਾ ${dur(net, "pa")} ${later ? "ਬਾਅਦ ਵਿੱਚ" : "ਪਹਿਲਾਂ"} ਹੋ ਜਾਂਦਾ ਹੈ।`)
      : null;
    return { tokens: durTokens(net), lines: [travel, depart, sum, only].filter((v): v is string => !!v) };
  },
};

function earlyLate(x: Rec, t: T3, l: Cp3Lang, wantSpeed: boolean): Built | null {
  const s = rat(x.slowerTrialSpeed), f = rat(x.fasterTrialSpeed), late = rat(x.lateBy), early = rat(x.earlyBy);
  if (isZero(s) || isZero(f) || cmp(s, f) >= 0) return null;
  const gap = add(late, early), per = sub(div(q(1n), s), div(q(1n), f)), D = div(gap, per);
  const head = [
    t(`At ${fmt(s)} km/h the arrival is ${dur(late, "en")} late and at ${fmt(f)} km/h it is ${dur(early, "en")} early, so the two journeys differ by ${dur(late, "en")} + ${dur(early, "en")} = ${dur(gap, "en")}.`,
      `${fmt(s)} km/h पर पहुँचने में ${dur(late, "hi")} की देरी होती है और ${fmt(f)} km/h पर ${dur(early, "hi")} पहले पहुँचते हैं, इसलिए दोनों यात्राओं में ${dur(late, "hi")} + ${dur(early, "hi")} = ${dur(gap, "hi").replace(/1 घंटा$/u, "1 घंटे")} का अंतर है।`,
      `${fmt(s)} km/h ਤੇ ਪਹੁੰਚਣ ਵਿੱਚ ${dur(late, "pa")} ਦੀ ਦੇਰੀ ਹੁੰਦੀ ਹੈ ਅਤੇ ${fmt(f)} km/h ਤੇ ${dur(early, "pa")} ਪਹਿਲਾਂ ਪਹੁੰਚਦੇ ਹਨ, ਇਸ ਲਈ ਦੋਵਾਂ ਸਫ਼ਰਾਂ ਵਿੱਚ ${dur(late, "pa")} + ${dur(early, "pa")} = ${dur(gap, "pa").replace(/1 ਘੰਟਾ$/u, "1 ਘੰਟੇ")} ਦਾ ਅੰਤਰ ਹੈ।`),
    t(`Going from ${fmt(s)} to ${fmt(f)} km/h saves 1/${fmt(s)} − 1/${fmt(f)} = ${fmt(per)} hour on every km.`,
      `${fmt(s)} से ${fmt(f)} km/h करने पर हर 1 km पर 1/${fmt(s)} − 1/${fmt(f)} = ${fmt(per)} घंटा बचता है।`,
      `${fmt(s)} ਤੋਂ ${fmt(f)} km/h ਕਰਨ ਤੇ ਹਰ 1 km ਉੱਤੇ 1/${fmt(s)} − 1/${fmt(f)} = ${fmt(per)} ਘੰਟਾ ਬਚਦਾ ਹੈ।`),
    t(`So the distance is ${fmt(gap)} ÷ ${fmt(per)} = ${fmt(D)} km.`, `इसलिए दूरी ${fmt(gap)} ÷ ${fmt(per)} = ${fmt(D)} km है।`, `ਇਸ ਲਈ ਦੂਰੀ ${fmt(gap)} ÷ ${fmt(per)} = ${fmt(D)} km ਹੈ।`),
  ];
  if (!wantSpeed) return { tokens: [fmt(D)], lines: head };
  const slowTime = div(D, s), sched = sub(slowTime, late), fastTime = div(D, f);
  if (cmp(add(fastTime, early), sched) !== 0 || cmp(sched, q(0n)) <= 0) return null;
  const usual = div(D, sched);
  return {
    tokens: [fmt(usual)],
    lines: [
      ...head,
      t(`At ${fmt(s)} km/h the journey takes ${fmt(D)} ÷ ${fmt(s)} = ${dur(slowTime, "en")}; that is ${dur(late, "en")} too long, so the on-time journey is ${dur(sched, "en")}.`,
        `${fmt(s)} km/h पर यात्रा में ${fmt(D)} ÷ ${fmt(s)} = ${dur(slowTime, "hi")} लगते हैं; यह ${dur(late, "hi")} अधिक है, इसलिए समय पर पहुँचने वाली यात्रा ${dur(sched, "hi")} की है।`,
        `${fmt(s)} km/h ਤੇ ਸਫ਼ਰ ਵਿੱਚ ${fmt(D)} ÷ ${fmt(s)} = ${dur(slowTime, "pa")} ਲੱਗਦੇ ਹਨ; ਇਹ ${dur(late, "pa")} ਵੱਧ ਹੈ, ਇਸ ਲਈ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚਣ ਵਾਲਾ ਸਫ਼ਰ ${dur(sched, "pa")} ਦਾ ਹੈ।`),
      t(`Check at ${fmt(f)} km/h: ${fmt(D)} ÷ ${fmt(f)} = ${dur(fastTime, "en")}, and ${dur(fastTime, "en")} + ${dur(early, "en")} = ${dur(sched, "en")}.`,
        `${fmt(f)} km/h पर जाँच: ${fmt(D)} ÷ ${fmt(f)} = ${dur(fastTime, "hi")}, और ${dur(fastTime, "hi")} + ${dur(early, "hi")} = ${dur(sched, "hi")}।`,
        `${fmt(f)} km/h ਤੇ ਜਾਂਚ: ${fmt(D)} ÷ ${fmt(f)} = ${dur(fastTime, "pa")}, ਅਤੇ ${dur(fastTime, "pa")} + ${dur(early, "pa")} = ${dur(sched, "pa")}।`),
      t(`Usual speed = ${fmt(D)} ÷ ${fmt(sched)} = ${fmt(usual)} km/h.`, `सामान्य गति = ${fmt(D)} ÷ ${fmt(sched)} = ${fmt(usual)} km/h।`, `ਆਮ ਰਫ਼ਤਾਰ = ${fmt(D)} ÷ ${fmt(sched)} = ${fmt(usual)} km/h।`),
    ],
  };
}

export const CP3_WORKED_SOLVE_MODES = Object.keys(BUILDERS);

/**
 * Worked lines for one CP-003 row, or null to keep the frozen text (unsupported solve mode, or the
 * recomputed answer disagrees with the frozen one).
 */
export function cp3WorkedLines(solveMode: string, input: unknown, language: Cp3Lang, answerText: string): string[] | null {
  const build = BUILDERS[solveMode];
  if (!build || !input || typeof input !== "object") return null;
  const t: T3 = (en, hi, pa) => (language === "en" ? en : language === "hi" ? hi : pa);
  try {
    const built = build(input as Rec, t, language);
    if (!built || !sameTokens(answerText, built.tokens)) return null;
    return [...built.lines, closing(t, answerText)];
  } catch {
    return null;
  }
}
