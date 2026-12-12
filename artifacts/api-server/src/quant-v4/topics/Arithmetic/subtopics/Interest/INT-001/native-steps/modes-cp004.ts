import { HUNDRED, L, ONE, add, div, durationWords, eq, fr, inr, isInt, lt, m, mul, pct, pow, rootFr, roundTo, sub, tex, texFrac, type Fr, type Lang } from "./core";
import { FREQS, amountAfter, bracketTex, factor, freqAdverb, money, periodWord, periodsIn, powTex, valueTex, type Freq } from "./compound-kit";
import { sameAnswer } from "./parse";
import type { Ctx, Mode, Out } from "./types";

/* Compound interest with different compounding frequencies, CP-004.
 * The frequency is found by trying 1, 2, 4 and 12 and keeping the one that reproduces the frozen answer,
 * so the working never depends on reading a frequency word in a particular language. */

const pc = (a: Fr) => pct(a);
const nTimes = (lang: Lang, k: number, n: Freq) => `${k} ${periodWord(lang, n, k !== 1)}`;
const sidePeriodWord = (lang: Lang, n: Freq) => periodWord(lang, n);

/** Why the rate and the number of periods change: one sentence. */
function periodLine(lang: Lang, annual: Fr, ratePer: Fr, n: Freq, t: Fr, k: number, perPeriodGiven: boolean): string {
  const pw = sidePeriodWord(lang, n), tw = (lang === "en" ? "" : "") + durationWords(t, lang);
  if (n === 1) {
    return L(lang, `Interest is added once a year: the rate is ${pc(ratePer)} a year, for ${nTimes(lang, k, n)}.`,
      `ब्याज साल में एक बार जुड़ता है: दर ${pc(ratePer)} वार्षिक है और अवधि ${k} वर्ष है।`,
      `ਵਿਆਜ ਸਾਲ ਵਿੱਚ ਇੱਕ ਵਾਰ ਜੁੜਦਾ ਹੈ: ਦਰ ${pc(ratePer)} ਸਾਲਾਨਾ ਹੈ ਅਤੇ ਮਿਆਦ ${k} ਸਾਲ ਹੈ।`);
  }
  if (perPeriodGiven) {
    return L(lang, `The rate is already ${pc(ratePer)} per ${pw}, and ${tw} has ${nTimes(lang, k, n)}.`,
      `दर पहले से ${pc(ratePer)} प्रति ${pw} है, और ${tw} में ${k} ${pw} होते हैं।`,
      `ਦਰ ਪਹਿਲਾਂ ਹੀ ${pc(ratePer)} ਪ੍ਰਤੀ ${pw} ਹੈ, ਅਤੇ ${tw} ਵਿੱਚ ${k} ${pw} ਹੁੰਦੇ ਹਨ।`);
  }
  return L(lang, `Interest is added every ${pw}: rate for each ${pw} = ${m(`\\frac{${tex(annual)}}{${n}}=${tex(ratePer)}`)}%, and ${tw} has ${nTimes(lang, k, n)}.`,
    `ब्याज हर ${pw} जुड़ता है: प्रत्येक ${pw} की दर = ${m(`\\frac{${tex(annual)}}{${n}}=${tex(ratePer)}`)}%, और ${tw} में ${k} ${pw} होते हैं।`,
    `ਵਿਆਜ ਹਰ ${pw} ਜੁੜਦਾ ਹੈ: ਹਰ ${pw} ਦੀ ਦਰ = ${m(`\\frac{${tex(annual)}}{${n}}=${tex(ratePer)}`)}%, ਅਤੇ ${tw} ਵਿੱਚ ${k} ${pw} ਹੁੰਦੇ ਹਨ।`);
}

/** Amount line: P(1 + r/100)^k = P × growth = A. */
function amountLine(lang: Lang, P: Fr, ratePer: Fr, k: number): { A: Fr; line: string } {
  const f = factor(ratePer), g = pow(f, k), A = mul(P, g);
  const mid = k === 1 ? "" : `${tex(P)}\\times ${powTex(f, k)}=`;
  const growth = k === 1 ? "" : `${tex(P)}\\times ${valueTex(g)}=`;
  void growth;
  return { A, line: L(lang, `Amount = ${m(`${tex(P)}${bracketTex(ratePer, k)}=${mid}${tex(P)}\\times ${valueTex(g)}=${tex(A, 8)}`)}.`,
    `राशि = ${m(`${tex(P)}${bracketTex(ratePer, k)}=${mid}${tex(P)}\\times ${valueTex(g)}=${tex(A, 8)}`)}।`,
    `ਰਕਮ = ${m(`${tex(P)}${bracketTex(ratePer, k)}=${mid}${tex(P)}\\times ${valueTex(g)}=${tex(A, 8)}`)}।`) };
}

type Cand = Readonly<{ n: Freq; perPeriod: boolean; ratePer: Fr; k: number; annual: Fr }>;
/** Every way the rate and time of this stem can be read, as (frequency, per-period?) pairs. */
function candidates(R: Fr, t: Fr): Cand[] {
  const out: Cand[] = [];
  for (const perPeriod of [false, true]) {
    for (const n of FREQS) {
      const k = periodsIn(t, n);
      if (k === null) continue;
      if (perPeriod && n === 1) continue;
      out.push({ n, perPeriod, ratePer: perPeriod ? R : div(R, fr(n)), k, annual: perPeriod ? mul(R, fr(n)) : R });
    }
  }
  return out;
}

/** QL-067 / 068 / 073 / 074: amount or compound interest. */
const amountOrInterest = (want: "amount" | "ci"): Mode => (c) => {
  const { lang, k: kd, frozen } = c;
  const P = kd.money[0], R = kd.pct[0], d = kd.dur[0];
  if (!P || !R || !d) return null;
  for (const cand of candidates(R, d.v)) {
    const A = amountAfter(P, cand.ratePer, cand.k), v = want === "amount" ? A : sub(A, P);
    if (!sameAnswer({ kind: "money", v }, frozen)) continue;
    const { line } = amountLine(lang, P, cand.ratePer, cand.k);
    const lines = [periodLine(lang, cand.annual, cand.ratePer, cand.n, d.v, cand.k, cand.perPeriod), line];
    if (want === "ci") {
      lines.push(L(lang, `Compound interest = amount − principal = ${m(`${tex(A, 8)}-${tex(P)}=${tex(v, 8)}`)}.`, `चक्रवृद्धि ब्याज = राशि − मूलधन = ${m(`${tex(A, 8)}-${tex(P)}=${tex(v, 8)}`)}।`, `ਮਿਸ਼ਰਤ ਵਿਆਜ = ਰਕਮ − ਮੂਲਧਨ = ${m(`${tex(A, 8)}-${tex(P)}=${tex(v, 8)}`)}।`));
      lines.push(L(lang, `So the compound interest is ${money(v)}.`, `अतः चक्रवृद्धि ब्याज ${money(v)} है।`, `ਇਸ ਲਈ ਮਿਸ਼ਰਤ ਵਿਆਜ ${money(v)} ਹੈ।`));
    } else lines.push(L(lang, `So the amount is ${money(v)}.`, `अतः राशि ${money(v)} है।`, `ਇਸ ਲਈ ਰਕਮ ${money(v)} ਹੈ।`));
    return { answer: { kind: "money", v }, lines };
  }
  return null;
};

/** QL-069 / 070: principal from the amount or from the compound interest. */
const principalFrom = (given: "amount" | "ci"): Mode => (c) => {
  const { lang, k: kd, frozen } = c;
  const X = kd.money[0], R = kd.pct[0], d = kd.dur[0];
  if (!X || !R || !d) return null;
  for (const cand of candidates(R, d.v)) {
    const f = factor(cand.ratePer), g = pow(f, cand.k), base = given === "amount" ? g : sub(g, ONE);
    const P = div(X, base);
    if (!sameAnswer({ kind: "money", v: P }, frozen)) continue;
    const lines = [periodLine(lang, cand.annual, cand.ratePer, cand.n, d.v, cand.k, cand.perPeriod)];
    if (given === "amount") {
      lines.push(L(lang, `Amount = principal × growth, and the growth over ${nTimes(lang, cand.k, cand.n)} is ${m(`${bracketTex(cand.ratePer, cand.k)}=${valueTex(g)}`)}.`,
        `राशि = मूलधन × वृद्धि, और ${cand.k} ${periodWord(lang, cand.n)} में वृद्धि ${m(`${bracketTex(cand.ratePer, cand.k)}=${valueTex(g)}`)} है।`,
        `ਰਕਮ = ਮੂਲਧਨ × ਵਾਧਾ, ਅਤੇ ${cand.k} ${periodWord(lang, cand.n)} ਵਿੱਚ ਵਾਧਾ ${m(`${bracketTex(cand.ratePer, cand.k)}=${valueTex(g)}`)} ਹੈ।`));
      lines.push(L(lang, `Principal = ${m(`\\frac{${tex(X, 8)}}{${valueTex(g)}}=${tex(P, 8)}`)}.`, `मूलधन = ${m(`\\frac{${tex(X, 8)}}{${valueTex(g)}}=${tex(P, 8)}`)}।`, `ਮੂਲਧਨ = ${m(`\\frac{${tex(X, 8)}}{${valueTex(g)}}=${tex(P, 8)}`)}।`));
    } else {
      lines.push(L(lang, `Compound interest = principal × (growth − 1), and the growth over ${nTimes(lang, cand.k, cand.n)} is ${m(`${bracketTex(cand.ratePer, cand.k)}=${valueTex(g)}`)}.`,
        `चक्रवृद्धि ब्याज = मूलधन × (वृद्धि − 1), और ${cand.k} ${periodWord(lang, cand.n)} में वृद्धि ${m(`${bracketTex(cand.ratePer, cand.k)}=${valueTex(g)}`)} है।`,
        `ਮਿਸ਼ਰਤ ਵਿਆਜ = ਮੂਲਧਨ × (ਵਾਧਾ − 1), ਅਤੇ ${cand.k} ${periodWord(lang, cand.n)} ਵਿੱਚ ਵਾਧਾ ${m(`${bracketTex(cand.ratePer, cand.k)}=${valueTex(g)}`)} ਹੈ।`));
      lines.push(L(lang, `Principal = ${m(`\\frac{${tex(X, 8)}}{${valueTex(g)}-1}=\\frac{${tex(X, 8)}}{${valueTex(base)}}=${tex(P, 8)}`)}.`,
        `मूलधन = ${m(`\\frac{${tex(X, 8)}}{${valueTex(g)}-1}=\\frac{${tex(X, 8)}}{${valueTex(base)}}=${tex(P, 8)}`)}।`,
        `ਮੂਲਧਨ = ${m(`\\frac{${tex(X, 8)}}{${valueTex(g)}-1}=\\frac{${tex(X, 8)}}{${valueTex(base)}}=${tex(P, 8)}`)}।`));
    }
    lines.push(L(lang, `So the principal is ${money(P)}.`, `अतः मूलधन ${money(P)} है।`, `ਇਸ ਲਈ ਮੂਲਧਨ ${money(P)} ਹੈ।`));
    return { answer: { kind: "money", v: P }, lines };
  }
  return null;
};

/** QL-071: nominal annual rate from principal, amount and time. */
const rateFromAmount: Mode = (c) => {
  const { lang, k: kd, frozen } = c;
  const P = kd.money[0], A = kd.money[1], d = kd.dur[0];
  if (!P || !A || !d) return null;
  for (const n of FREQS) {
    const k = periodsIn(d.v, n);
    if (k === null) continue;
    const g = div(A, P), f = rootFr(g, k);
    if (!f) continue;
    const ratePer = mul(sub(f, ONE), HUNDRED), R = mul(ratePer, fr(n));
    if (!sameAnswer({ kind: "pct", v: R }, frozen)) continue;
    const lines = [
      L(lang, `${durationWords(d.v, lang)} has ${nTimes(lang, k, n)}, and the money grows ${m(`\\frac{${tex(A)}}{${tex(P)}}=${valueTex(g)}`)} times in all.`,
        `${durationWords(d.v, lang)} में ${k} ${periodWord(lang, n)} होते हैं, और राशि कुल ${m(`\\frac{${tex(A)}}{${tex(P)}}=${valueTex(g)}`)} गुना हो जाती है।`,
        `${durationWords(d.v, lang)} ਵਿੱਚ ${k} ${periodWord(lang, n)} ਹੁੰਦੇ ਹਨ, ਅਤੇ ਰਕਮ ਕੁੱਲ ${m(`\\frac{${tex(A)}}{${tex(P)}}=${valueTex(g)}`)} ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ।`),
      k === 1
        ? L(lang, `So the growth for one ${periodWord(lang, n)} is ${valueTex(f)}.`, `अतः एक ${periodWord(lang, n)} की वृद्धि ${valueTex(f)} है।`, `ਇਸ ਲਈ ਇੱਕ ${periodWord(lang, n)} ਦਾ ਵਾਧਾ ${valueTex(f)} ਹੈ।`)
        : L(lang, `Find the number that multiplies itself ${k} times to give ${valueTex(g)}: ${m(`${valueTex(f)}^{${k}}=${valueTex(g)}`)}.`,
          `वह संख्या खोजें जो ${k} बार स्वयं से गुणा होकर ${valueTex(g)} दे: ${m(`${valueTex(f)}^{${k}}=${valueTex(g)}`)}।`,
          `ਉਹ ਸੰਖਿਆ ਲੱਭੋ ਜੋ ${k} ਵਾਰ ਆਪਣੇ ਆਪ ਨਾਲ ਗੁਣਾ ਹੋ ਕੇ ${valueTex(g)} ਦੇਵੇ: ${m(`${valueTex(f)}^{${k}}=${valueTex(g)}`)}।`),
      L(lang, `Rate for one ${periodWord(lang, n)} = ${m(`(${valueTex(f)}-1)\\times 100=${tex(ratePer)}\\%`)}.`, `एक ${periodWord(lang, n)} की दर = ${m(`(${valueTex(f)}-1)\\times 100=${tex(ratePer)}\\%`)}।`, `ਇੱਕ ${periodWord(lang, n)} ਦੀ ਦਰ = ${m(`(${valueTex(f)}-1)\\times 100=${tex(ratePer)}\\%`)}।`),
      ...(n === 1 ? [] : [L(lang, `Annual rate = ${m(`${tex(ratePer)}\\times ${n}=${tex(R)}\\%`)}.`, `वार्षिक दर = ${m(`${tex(ratePer)}\\times ${n}=${tex(R)}\\%`)}।`, `ਸਾਲਾਨਾ ਦਰ = ${m(`${tex(ratePer)}\\times ${n}=${tex(R)}\\%`)}।`)]),
      L(lang, `The nominal annual rate is ${pc(R)}.`, `नाममात्र वार्षिक दर ${pc(R)} है।`, `ਨਾਮਾਤਰ ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`),
    ];
    return { answer: { kind: "pct", v: R }, lines };
  }
  return null;
};

/** QL-072: time from principal, amount and rate. */
const timeFromAmount: Mode = (c) => {
  const { lang, k: kd, frozen } = c;
  const P = kd.money[0], A = kd.money[1], R = kd.pct[0];
  if (!P || !A || !R) return null;
  for (const n of FREQS) {
    const ratePer = div(R, fr(n)), f = factor(ratePer), g = div(A, P);
    for (let k = 1; k <= 60; k += 1) {
      if (!eq(pow(f, k), g)) continue;
      const T = div(fr(k), fr(n));
      if (!sameAnswer({ kind: "years", v: T }, frozen)) continue;
      const steps: string[] = [];
      let cur = P;
      for (let i = 1; i <= Math.min(k, 6); i += 1) { cur = mul(cur, f); steps.push(`${tex(cur, 8)}`); }
      return { answer: { kind: "years", v: T }, lines: [
        L(lang, `Interest is added every ${periodWord(lang, n)}, so each ${periodWord(lang, n)} the rate is ${m(`\\frac{${tex(R)}}{${n}}=${tex(ratePer)}`)}%.`, `ब्याज हर ${periodWord(lang, n)} जुड़ता है, इसलिए हर ${periodWord(lang, n)} की दर ${m(`\\frac{${tex(R)}}{${n}}=${tex(ratePer)}`)}% है।`, `ਵਿਆਜ ਹਰ ${periodWord(lang, n)} ਜੁੜਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ${periodWord(lang, n)} ਦੀ ਦਰ ${m(`\\frac{${tex(R)}}{${n}}=${tex(ratePer)}`)}% ਹੈ।`),
        L(lang, `The money must grow ${m(`\\frac{${tex(A)}}{${tex(P)}}=${valueTex(g)}`)} times. Each ${periodWord(lang, n)} multiplies it by ${valueTex(f)}.`, `राशि को ${m(`\\frac{${tex(A)}}{${tex(P)}}=${valueTex(g)}`)} गुना होना है। हर ${periodWord(lang, n)} यह ${valueTex(f)} से गुणा होती है।`, `ਰਕਮ ਨੂੰ ${m(`\\frac{${tex(A)}}{${tex(P)}}=${valueTex(g)}`)} ਗੁਣਾ ਹੋਣਾ ਹੈ। ਹਰ ${periodWord(lang, n)} ਇਹ ${valueTex(f)} ਨਾਲ ਗੁਣਾ ਹੁੰਦੀ ਹੈ।`),
        L(lang, `Try the powers: ${m(`${valueTex(f)}^{${k}}=${valueTex(g)}`)}, so ${k} ${periodWord(lang, n, k !== 1)} are needed.`, `घातें आज़माएँ: ${m(`${valueTex(f)}^{${k}}=${valueTex(g)}`)}, इसलिए ${k} ${periodWord(lang, n)} चाहिए।`, `ਘਾਤਾਂ ਅਜ਼ਮਾਓ: ${m(`${valueTex(f)}^{${k}}=${valueTex(g)}`)}, ਇਸ ਲਈ ${k} ${periodWord(lang, n)} ਚਾਹੀਦੇ ਹਨ।`),
        L(lang, `Time = ${m(`\\frac{${k}}{${n}}`)} years = ${durationWords(T, "en")}.`, `समय = ${m(`\\frac{${k}}{${n}}`)} वर्ष = ${durationWords(T, "hi")}।`, `ਸਮਾਂ = ${m(`\\frac{${k}}{${n}}`)} ਸਾਲ = ${durationWords(T, "pa")}।`),
      ] };
    }
  }
  return null;
};

/** QL-075: difference between annual and more frequent compounding. */
const frequencyDifference: Mode = (c) => {
  const { lang, k: kd, frozen } = c;
  const P = kd.money[0], R = kd.pct[0], d = kd.dur[0];
  if (!P || !R || !d) return null;
  for (const n of FREQS) for (const a of FREQS) {
    if (a >= n) continue;
    const kA = periodsIn(d.v, a), kN = periodsIn(d.v, n);
    if (kA === null || kN === null) continue;
    const rN = div(R, fr(n)), rA = div(R, fr(a)), A1 = amountAfter(P, rA, kA), AN = amountAfter(P, rN, kN), diff = sub(AN, A1);
    if (!sameAnswer({ kind: "money", v: diff }, frozen)) continue;
    return { answer: { kind: "money", v: diff }, lines: [
      a === 1
        ? L(lang, `Annual compounding: ${m(`${tex(P)}\\times ${powTex(factor(R), kA)}=${tex(A1, 8)}`)}.`, `वार्षिक चक्रवृद्धि: ${m(`${tex(P)}\\times ${powTex(factor(R), kA)}=${tex(A1, 8)}`)}।`, `ਸਾਲਾਨਾ ਮਿਸ਼ਰਤ: ${m(`${tex(P)}\\times ${powTex(factor(R), kA)}=${tex(A1, 8)}`)}।`)
        : L(lang, `${freqAdverb(lang, a)[0]!.toUpperCase()}${freqAdverb(lang, a).slice(1)} compounding: rate ${m(`\\frac{${tex(R)}}{${a}}=${tex(rA)}`)}% for ${kA} ${periodWord(lang, a, true)}: ${m(`${tex(P)}\\times ${powTex(factor(rA), kA)}=${tex(A1, 8)}`)}.`, `${freqAdverb(lang, a)} चक्रवृद्धि: दर ${m(`\\frac{${tex(R)}}{${a}}=${tex(rA)}`)}%, ${kA} ${periodWord(lang, a)}: ${m(`${tex(P)}\\times ${powTex(factor(rA), kA)}=${tex(A1, 8)}`)}।`, `${freqAdverb(lang, a)} ਮਿਸ਼ਰਤ: ਦਰ ${m(`\\frac{${tex(R)}}{${a}}=${tex(rA)}`)}%, ${kA} ${periodWord(lang, a)}: ${m(`${tex(P)}\\times ${powTex(factor(rA), kA)}=${tex(A1, 8)}`)}।`),
      L(lang, `${freqAdverb(lang, n)[0]!.toUpperCase()}${freqAdverb(lang, n).slice(1)} compounding: rate ${m(`\\frac{${tex(R)}}{${n}}=${tex(rN)}`)}% for ${kN} ${periodWord(lang, n, true)}: ${m(`${tex(P)}\\times ${powTex(factor(rN), kN)}=${tex(AN, 8)}`)}.`,
        `${freqAdverb(lang, n)} चक्रवृद्धि: दर ${m(`\\frac{${tex(R)}}{${n}}=${tex(rN)}`)}%, ${kN} ${periodWord(lang, n)}: ${m(`${tex(P)}\\times ${powTex(factor(rN), kN)}=${tex(AN, 8)}`)}।`,
        `${freqAdverb(lang, n)} ਮਿਸ਼ਰਤ: ਦਰ ${m(`\\frac{${tex(R)}}{${n}}=${tex(rN)}`)}%, ${kN} ${periodWord(lang, n)}: ${m(`${tex(P)}\\times ${powTex(factor(rN), kN)}=${tex(AN, 8)}`)}।`),
      L(lang, `More frequent compounding gives more. Difference = ${m(`${tex(AN, 8)}-${tex(A1, 8)}=${tex(diff, 8)}`)}.`, `अधिक बार चक्रवृद्धि करने पर राशि अधिक मिलती है। अंतर = ${m(`${tex(AN, 8)}-${tex(A1, 8)}=${tex(diff, 8)}`)}।`, `ਵੱਧ ਵਾਰ ਮਿਸ਼ਰਤ ਕਰਨ ਨਾਲ ਰਕਮ ਵੱਧ ਮਿਲਦੀ ਹੈ। ਫ਼ਰਕ = ${m(`${tex(AN, 8)}-${tex(A1, 8)}=${tex(diff, 8)}`)}।`),
      L(lang, `The amounts differ by ${money(diff)}.`, `राशियों का अंतर ${money(diff)} है।`, `ਰਕਮਾਂ ਦਾ ਫ਼ਰਕ ${money(diff)} ਹੈ।`),
    ] };
  }
  return null;
};

/** QL-076: effective annual rate from the nominal rate. */
const effectiveRate: Mode = (c) => {
  const { lang, k: kd, frozen } = c;
  const R = kd.pct[0];
  if (!R) return null;
  for (const n of FREQS) {
    if (n === 1) continue;
    const ratePer = div(R, fr(n)), g = pow(factor(ratePer), n), eff = roundTo(mul(sub(g, ONE), HUNDRED), 2);
    if (!sameAnswer({ kind: "pct", v: eff }, frozen)) continue;
    const gr = roundTo(g, 6);
    return { answer: { kind: "pct", v: eff }, lines: [
      L(lang, `Rate for each ${periodWord(lang, n)} = ${m(`\\frac{${tex(R)}}{${n}}=${tex(ratePer)}\\%`)}, applied ${n} times in a year.`, `हर ${periodWord(lang, n)} की दर = ${m(`\\frac{${tex(R)}}{${n}}=${tex(ratePer)}\\%`)}, जो साल में ${n} बार लगती है।`, `ਹਰ ${periodWord(lang, n)} ਦੀ ਦਰ = ${m(`\\frac{${tex(R)}}{${n}}=${tex(ratePer)}\\%`)}, ਜੋ ਸਾਲ ਵਿੱਚ ${n} ਵਾਰ ਲੱਗਦੀ ਹੈ।`),
      L(lang, `Growth in one year = ${m(`${bracketTex(ratePer, n)}\\approx ${tex(gr, 6)}`)}.`, `एक वर्ष की वृद्धि = ${m(`${bracketTex(ratePer, n)}\\approx ${tex(gr, 6)}`)}।`, `ਇੱਕ ਸਾਲ ਦਾ ਵਾਧਾ = ${m(`${bracketTex(ratePer, n)}\\approx ${tex(gr, 6)}`)}।`),
      L(lang, `Effective rate = growth − 1 = ${m(`(${tex(gr, 6)}-1)\\times 100\\approx ${tex(eff)}\\%`)}.`, `प्रभावी दर = वृद्धि − 1 = ${m(`(${tex(gr, 6)}-1)\\times 100\\approx ${tex(eff)}\\%`)}।`, `ਪ੍ਰਭਾਵੀ ਦਰ = ਵਾਧਾ − 1 = ${m(`(${tex(gr, 6)}-1)\\times 100\\approx ${tex(eff)}\\%`)}।`),
      L(lang, `The effective annual rate is ${pc(eff)}.`, `प्रभावी वार्षिक दर ${pc(eff)} है।`, `ਪ੍ਰਭਾਵੀ ਸਾਲਾਨਾ ਦਰ ${pc(eff)} ਹੈ।`),
    ] };
  }
  return null;
};

/** QL-077: nominal rate from the effective rate. */
const nominalFromEffective: Mode = (c) => {
  const { lang, k: kd, frozen } = c;
  const E = kd.pct[0];
  if (!E) return null;
  for (const n of FREQS) {
    if (n === 1) continue;
    const g = add(ONE, div(E, HUNDRED)), f = rootFr(g, n);
    if (!f) continue;
    const ratePer = mul(sub(f, ONE), HUNDRED), R = mul(ratePer, fr(n));
    if (!sameAnswer({ kind: "pct", v: R }, frozen)) continue;
    return { answer: { kind: "pct", v: R }, lines: [
      L(lang, `In one year the money grows ${m(`1+\\frac{${tex(E)}}{100}=${valueTex(g)}`)} times, and there are ${n} ${periodWord(lang, n, true)} in a year.`, `एक वर्ष में राशि ${m(`1+\\frac{${tex(E)}}{100}=${valueTex(g)}`)} गुना हो जाती है, और वर्ष में ${n} ${periodWord(lang, n)} होते हैं।`, `ਇੱਕ ਸਾਲ ਵਿੱਚ ਰਕਮ ${m(`1+\\frac{${tex(E)}}{100}=${valueTex(g)}`)} ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਸਾਲ ਵਿੱਚ ${n} ${periodWord(lang, n)} ਹੁੰਦੇ ਹਨ।`),
      L(lang, `Growth for each ${periodWord(lang, n)} is the number that multiplies itself ${n} times to give ${valueTex(g)}: ${m(`${valueTex(f)}^{${n}}=${valueTex(g)}`)}.`, `हर ${periodWord(lang, n)} की वृद्धि वह संख्या है जो ${n} बार स्वयं से गुणा होकर ${valueTex(g)} दे: ${m(`${valueTex(f)}^{${n}}=${valueTex(g)}`)}।`, `ਹਰ ${periodWord(lang, n)} ਦਾ ਵਾਧਾ ਉਹ ਸੰਖਿਆ ਹੈ ਜੋ ${n} ਵਾਰ ਆਪਣੇ ਆਪ ਨਾਲ ਗੁਣਾ ਹੋ ਕੇ ${valueTex(g)} ਦੇਵੇ: ${m(`${valueTex(f)}^{${n}}=${valueTex(g)}`)}।`),
      L(lang, `Rate for each ${periodWord(lang, n)} = ${m(`(${valueTex(f)}-1)\\times 100=${tex(ratePer)}\\%`)}, so the nominal annual rate = ${m(`${tex(ratePer)}\\times ${n}=${tex(R)}\\%`)}.`, `हर ${periodWord(lang, n)} की दर = ${m(`(${valueTex(f)}-1)\\times 100=${tex(ratePer)}\\%`)}, इसलिए नाममात्र वार्षिक दर = ${m(`${tex(ratePer)}\\times ${n}=${tex(R)}\\%`)}।`, `ਹਰ ${periodWord(lang, n)} ਦੀ ਦਰ = ${m(`(${valueTex(f)}-1)\\times 100=${tex(ratePer)}\\%`)}, ਇਸ ਲਈ ਨਾਮਾਤਰ ਸਾਲਾਨਾ ਦਰ = ${m(`${tex(ratePer)}\\times ${n}=${tex(R)}\\%`)}।`),
      L(lang, `The nominal annual rate is ${pc(R)}.`, `नाममात्र वार्षिक दर ${pc(R)} है।`, `ਨਾਮਾਤਰ ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`),
    ] };
  }
  return null;
};

/** QL-079..083: annual compounding for whole years, then simple interest on the balance for the rest. */
type Dur = Ctx["k"]["dur"][number];
/** The months left over after whole years, and the whole years when the stem gives the total. */
function yearsAndRest(durs: readonly Dur[]): { rest: Fr; years: number | null } | null {
  const merged = durs.find((d) => d.parts.length > 1);
  if (merged) { const years = Number(merged.v.n / merged.v.d); return { years, rest: sub(merged.v, fr(years)) }; }
  const months = durs.find((d) => d.parts.length === 1 && d.parts[0]!.unit === "m");
  if (!months) return null;
  const yearsTok = durs.find((d) => d.parts.length === 1 && d.parts[0]!.unit === "y" && isInt(d.v));
  return { rest: months.v, years: yearsTok ? Number(yearsTok.v.n) : null };
}
const compoundThenSimple = (want: "amount" | "interest" | "principal" | "rate" | "years"): Mode => (c) => {
  const { lang, k: kd, frozen } = c;
  const split = yearsAndRest(kd.dur);
  if (!split) return null;
  const { rest } = split;
  const yearChoices = split.years === null ? Array.from({ length: 12 }, (_, i) => i + 1) : [split.years];
  const compoundLines = (P: Fr, R: Fr, years: number): { A: Fr; lines: string[] } => {
    const f = factor(R), X = mul(P, pow(f, years)), S = div(mul(mul(X, R), rest), HUNDRED), A = add(X, S);
    return { A, lines: [
      L(lang, `First ${years} ${years === 1 ? "year" : "years"}, compounded annually: ${m(`${tex(P)}\\times ${powTex(f, years)}=${tex(X, 8)}`)}.`, `पहले ${years} वर्ष, वार्षिक चक्रवृद्धि: ${m(`${tex(P)}\\times ${powTex(f, years)}=${tex(X, 8)}`)}।`, `ਪਹਿਲੇ ${years} ਸਾਲ, ਸਾਲਾਨਾ ਮਿਸ਼ਰਤ: ${m(`${tex(P)}\\times ${powTex(f, years)}=${tex(X, 8)}`)}।`),
      L(lang, `Remaining ${durationWords(rest, "en")}, simple interest on ${money(X)}: ${m(`\\frac{${tex(X, 8)}\\times ${tex(R)}\\times ${tex(rest)}}{100}=${tex(S, 8)}`)}.`, `शेष ${durationWords(rest, "hi")}, ${money(X)} पर साधारण ब्याज: ${m(`\\frac{${tex(X, 8)}\\times ${tex(R)}\\times ${tex(rest)}}{100}=${tex(S, 8)}`)}।`, `ਬਾਕੀ ${durationWords(rest, "pa")}, ${money(X)} ਉੱਤੇ ਸਧਾਰਣ ਵਿਆਜ: ${m(`\\frac{${tex(X, 8)}\\times ${tex(R)}\\times ${tex(rest)}}{100}=${tex(S, 8)}`)}।`),
      L(lang, `Amount = ${m(`${tex(X, 8)}+${tex(S, 8)}=${tex(A, 8)}`)}.`, `राशि = ${m(`${tex(X, 8)}+${tex(S, 8)}=${tex(A, 8)}`)}।`, `ਰਕਮ = ${m(`${tex(X, 8)}+${tex(S, 8)}=${tex(A, 8)}`)}।`),
    ] };
  };
  if (want === "amount" || want === "interest") {
    const P = kd.money[0], R = kd.pct[0];
    if (!P || !R) return null;
    for (const years of yearChoices) {
      const { A, lines } = compoundLines(P, R, years);
      const v = want === "amount" ? A : sub(A, P);
      if (!sameAnswer({ kind: "money", v }, frozen)) continue;
      if (want === "interest") lines.push(L(lang, `Interest = amount − principal = ${m(`${tex(A, 8)}-${tex(P)}=${tex(v, 8)}`)}.`, `ब्याज = राशि − मूलधन = ${m(`${tex(A, 8)}-${tex(P)}=${tex(v, 8)}`)}।`, `ਵਿਆਜ = ਰਕਮ − ਮੂਲਧਨ = ${m(`${tex(A, 8)}-${tex(P)}=${tex(v, 8)}`)}।`));
      lines.push(want === "amount" ? L(lang, `So the amount is ${money(v)}.`, `अतः राशि ${money(v)} है।`, `ਇਸ ਲਈ ਰਕਮ ${money(v)} ਹੈ।`) : L(lang, `So the total interest is ${money(v)}.`, `अतः कुल ब्याज ${money(v)} है।`, `ਇਸ ਲਈ ਕੁੱਲ ਵਿਆਜ ${money(v)} ਹੈ।`));
      return { answer: { kind: "money", v }, lines };
    }
    return null;
  }
  if (want === "principal") {
    const A = kd.money[0], R = kd.pct[0];
    if (!A || !R) return null;
    for (const years of yearChoices) {
      const f = factor(R), pf = pow(f, years), sf = add(ONE, div(mul(R, rest), HUNDRED)), g = mul(pf, sf), P = div(A, g);
      if (!sameAnswer({ kind: "money", v: P }, frozen)) continue;
      return { answer: { kind: "money", v: P }, lines: [
        L(lang, `Growth over the first ${years} ${years === 1 ? "year" : "years"}: ${m(`${powTex(f, years)}=${valueTex(pf)}`)}.`, `पहले ${years} वर्ष की वृद्धि: ${m(`${powTex(f, years)}=${valueTex(pf)}`)}।`, `ਪਹਿਲੇ ${years} ਸਾਲ ਦਾ ਵਾਧਾ: ${m(`${powTex(f, years)}=${valueTex(pf)}`)}।`),
        L(lang, `Simple interest for the remaining ${durationWords(rest, "en")} multiplies the balance by ${m(`1+\\frac{${tex(R)}\\times ${tex(rest)}}{100}=${valueTex(sf)}`)}.`, `शेष ${durationWords(rest, "hi")} का साधारण ब्याज शेष राशि को ${m(`1+\\frac{${tex(R)}\\times ${tex(rest)}}{100}=${valueTex(sf)}`)} से गुणा करता है।`, `ਬਾਕੀ ${durationWords(rest, "pa")} ਦਾ ਸਧਾਰਣ ਵਿਆਜ ਬਕਾਇਆ ਨੂੰ ${m(`1+\\frac{${tex(R)}\\times ${tex(rest)}}{100}=${valueTex(sf)}`)} ਨਾਲ ਗੁਣਾ ਕਰਦਾ ਹੈ।`),
        L(lang, `Total growth = ${m(`${valueTex(pf)}\\times ${valueTex(sf)}=${valueTex(g)}`)}.`, `कुल वृद्धि = ${m(`${valueTex(pf)}\\times ${valueTex(sf)}=${valueTex(g)}`)}।`, `ਕੁੱਲ ਵਾਧਾ = ${m(`${valueTex(pf)}\\times ${valueTex(sf)}=${valueTex(g)}`)}।`),
        L(lang, `Principal = ${m(`\\frac{${tex(A, 8)}}{${valueTex(g)}}=${tex(P, 8)}`)}, so ${money(P)}.`, `मूलधन = ${m(`\\frac{${tex(A, 8)}}{${valueTex(g)}}=${tex(P, 8)}`)}, यानी ${money(P)}।`, `ਮੂਲਧਨ = ${m(`\\frac{${tex(A, 8)}}{${valueTex(g)}}=${tex(P, 8)}`)}, ਯਾਨੀ ${money(P)}।`),
      ] };
    }
    return null;
  }
  if (want === "rate") {
    const m0 = kd.money[0], m1 = kd.money[1];
    if (!m0 || !m1) return null;
    const P = lt(m1, m0) ? m1 : m0, A = lt(m1, m0) ? m0 : m1;
    for (const years of yearChoices) for (let r2 = 1; r2 <= 120; r2 += 1) {
      const R = fr(r2, 2), { A: A2, lines } = compoundLines(P, R, years);
      if (!eq(A2, A) || !sameAnswer({ kind: "pct", v: R }, frozen)) continue;
      return { answer: { kind: "pct", v: R }, lines: [
        L(lang, `The rate is not given, so try a sensible rate and check it reaches ${money(A)}. Try ${pc(R)}:`, `दर नहीं दी है, इसलिए एक उचित दर लेकर जाँचें कि राशि ${money(A)} बनती है या नहीं। ${pc(R)} लेकर देखें:`, `ਦਰ ਨਹੀਂ ਦਿੱਤੀ, ਇਸ ਲਈ ਇੱਕ ਠੀਕ ਦਰ ਲੈ ਕੇ ਜਾਂਚੋ ਕਿ ਰਕਮ ${money(A)} ਬਣਦੀ ਹੈ ਜਾਂ ਨਹੀਂ। ${pc(R)} ਲੈ ਕੇ ਦੇਖੋ:`),
        ...lines,
        L(lang, `This equals the given amount ${money(A)}, so the rate is ${pc(R)}.`, `यह दी गई राशि ${money(A)} के बराबर है, इसलिए दर ${pc(R)} है।`, `ਇਹ ਦਿੱਤੀ ਰਕਮ ${money(A)} ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਦਰ ${pc(R)} ਹੈ।`),
      ] };
    }
    return null;
  }
  const m0 = kd.money[0], m1 = kd.money[1], R = kd.pct[0];
  if (!m0 || !m1 || !R) return null;
  const P = lt(m1, m0) ? m1 : m0, A = lt(m1, m0) ? m0 : m1;
  for (const years of yearChoices) {
    const { A: A2, lines } = compoundLines(P, R, years);
    if (!eq(A2, A) || !sameAnswer({ kind: "years", v: fr(years) }, frozen)) continue;
    return { answer: { kind: "years", v: fr(years) }, lines: [
      L(lang, `Try whole years of compounding until the amount reaches ${money(A)}. Try ${years} ${years === 1 ? "year" : "years"}:`, `चक्रवृद्धि के पूरे वर्ष तब तक आज़माएँ जब तक राशि ${money(A)} न हो जाए। ${years} वर्ष लेकर देखें:`, `ਮਿਸ਼ਰਤ ਦੇ ਪੂਰੇ ਸਾਲ ਉਦੋਂ ਤੱਕ ਅਜ਼ਮਾਓ ਜਦੋਂ ਤੱਕ ਰਕਮ ${money(A)} ਨਾ ਹੋ ਜਾਵੇ। ${years} ਸਾਲ ਲੈ ਕੇ ਦੇਖੋ:`),
      ...lines,
      L(lang, `This equals ${money(A)}, so the interest is compounded for ${years} ${years === 1 ? "year" : "years"}.`, `यह ${money(A)} के बराबर है, इसलिए ${years} वर्ष चक्रवृद्धि होती है।`, `ਇਹ ${money(A)} ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ${years} ਸਾਲ ਮਿਸ਼ਰਤ ਹੁੰਦਾ ਹੈ।`),
    ] };
  }
  return null;
};

/** QL-084 / 085: one year at one frequency and one year at another. The growth factors multiply in either order. */
const mixedFrequencies = (want: "amount" | "ci"): Mode => (c) => {
  const { lang, k: kd, frozen } = c;
  const P = kd.money[0], R = kd.pct[0];
  if (!P || !R) return null;
  for (const n1 of FREQS) for (const n2 of FREQS) {
    if (n1 >= n2) continue;
    const r1 = div(R, fr(n1)), r2 = div(R, fr(n2)), f1 = factor(r1), f2 = factor(r2), g1 = pow(f1, n1), g2 = pow(f2, n2), A2 = mul(mul(P, g1), g2), v = want === "amount" ? A2 : sub(A2, P);
    if (!sameAnswer({ kind: "money", v }, frozen)) continue;
    const yearLine = (n: Freq, r: Fr, f: Fr, g: Fr): string => n === 1
      ? L(lang, `The year compounded annually: growth = ${m(`1+\\frac{${tex(R)}}{100}=${valueTex(g)}`)}.`, `वार्षिक चक्रवृद्धि वाला वर्ष: वृद्धि = ${m(`1+\\frac{${tex(R)}}{100}=${valueTex(g)}`)}।`, `ਸਾਲਾਨਾ ਮਿਸ਼ਰਤ ਵਾਲਾ ਸਾਲ: ਵਾਧਾ = ${m(`1+\\frac{${tex(R)}}{100}=${valueTex(g)}`)}।`)
      : L(lang, `The year compounded ${freqAdverb(lang, n)}: rate ${m(`\\frac{${tex(R)}}{${n}}=${tex(r)}`)}% for ${n} ${periodWord(lang, n, true)}, growth = ${m(`${powTex(f, n)}=${valueTex(g)}`)}.`,
        `${freqAdverb(lang, n)} चक्रवृद्धि वाला वर्ष: दर ${m(`\\frac{${tex(R)}}{${n}}=${tex(r)}`)}%, ${n} ${periodWord(lang, n)}, वृद्धि = ${m(`${powTex(f, n)}=${valueTex(g)}`)}।`,
        `${freqAdverb(lang, n)} ਮਿਸ਼ਰਤ ਵਾਲਾ ਸਾਲ: ਦਰ ${m(`\\frac{${tex(R)}}{${n}}=${tex(r)}`)}%, ${n} ${periodWord(lang, n)}, ਵਾਧਾ = ${m(`${powTex(f, n)}=${valueTex(g)}`)}।`);
    const lines = [
      yearLine(n1, r1, f1, g1),
      yearLine(n2, r2, f2, g2),
      L(lang, `The growths multiply, in either order: amount = ${m(`${tex(P)}\\times ${valueTex(g1)}\\times ${valueTex(g2)}=${tex(A2, 8)}`)}.`, `वृद्धियाँ गुणा होती हैं, क्रम कोई भी हो: राशि = ${m(`${tex(P)}\\times ${valueTex(g1)}\\times ${valueTex(g2)}=${tex(A2, 8)}`)}।`, `ਵਾਧੇ ਗੁਣਾ ਹੁੰਦੇ ਹਨ, ਕ੍ਰਮ ਕੋਈ ਵੀ ਹੋਵੇ: ਰਕਮ = ${m(`${tex(P)}\\times ${valueTex(g1)}\\times ${valueTex(g2)}=${tex(A2, 8)}`)}।`),
    ];
    if (want === "ci") lines.push(L(lang, `Compound interest = ${m(`${tex(A2, 8)}-${tex(P)}=${tex(v, 8)}`)}.`, `चक्रवृद्धि ब्याज = ${m(`${tex(A2, 8)}-${tex(P)}=${tex(v, 8)}`)}।`, `ਮਿਸ਼ਰਤ ਵਿਆਜ = ${m(`${tex(A2, 8)}-${tex(P)}=${tex(v, 8)}`)}।`));
    lines.push(want === "amount" ? L(lang, `So the amount after 2 years is ${money(v)}.`, `अतः 2 वर्ष बाद राशि ${money(v)} है।`, `ਇਸ ਲਈ 2 ਸਾਲ ਬਾਅਦ ਰਕਮ ${money(v)} ਹੈ।`) : L(lang, `So the compound interest is ${money(v)}.`, `अतः चक्रवृद्धि ब्याज ${money(v)} है।`, `ਇਸ ਲਈ ਮਿਸ਼ਰਤ ਵਿਆਜ ${money(v)} ਹੈ।`));
    return { answer: { kind: "money", v }, lines };
  }
  return null;
};

export const MODES_CP004: Readonly<Record<string, Mode>> = Object.freeze({
  "INT-QL-067": amountOrInterest("amount"),
  "INT-QL-068": amountOrInterest("ci"),
  "INT-QL-069": principalFrom("amount"),
  "INT-QL-070": principalFrom("ci"),
  "INT-QL-071": rateFromAmount,
  "INT-QL-072": timeFromAmount,
  "INT-QL-073": amountOrInterest("amount"),
  "INT-QL-074": amountOrInterest("ci"),
  "INT-QL-075": frequencyDifference,
  "INT-QL-076": effectiveRate,
  "INT-QL-077": nominalFromEffective,
  "INT-QL-079": compoundThenSimple("amount"),
  "INT-QL-080": compoundThenSimple("interest"),
  "INT-QL-081": compoundThenSimple("principal"),
  "INT-QL-082": compoundThenSimple("rate"),
  "INT-QL-083": compoundThenSimple("years"),
  "INT-QL-084": mixedFrequencies("amount"),
  "INT-QL-085": mixedFrequencies("ci"),
});
void isInt; void lt; void inr; void texFrac; void (null as unknown as Ctx); void (null as unknown as Out);
