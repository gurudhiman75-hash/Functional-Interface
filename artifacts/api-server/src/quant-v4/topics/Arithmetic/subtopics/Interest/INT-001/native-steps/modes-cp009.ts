import { L, ONE, add, div, eq, fr, m, mul, parseDecimal, pct, pow, roundTo, sub, type Fr, type Lang } from "./core";
import { factor } from "./compound-kit";
import { sameAnswer } from "./parse";
import { T, annuityFactor, gTex, isHalfYear, ledgerLine, moneyMatches, per, rup, walk } from "./ledger-kit";
import type { Mode } from "./types";

/* Dated cash flows (CP-009) and loans with a different rate every year (CP-010).
   Idea: money can be moved to any date by multiplying by the growth factor for each period it moves forward
   (or dividing for each period it moves back). */

const ORD: Readonly<Record<string, number>> = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 };
const TIME = /\b(?:today|now)\b|आज|अभी|ਅੱਜ|ਹੁਣ|\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)\b|(?<![\d₹.,])(\d+)(?!\d|[.,]\d|\s*%|\s*p\.a)/giu;

type Flow = Readonly<{ amount: Fr; time: number; times: number[] }>;
type Parsed = Readonly<{ flows: Flow[]; last: number | null; prefix: number[] }>;

/** Reads "₹amount … <time>" pairs: each amount takes the first time mentioned before the next amount. */
function timeline(stem: string): Parsed | null {
  const money = [...stem.matchAll(/₹\s*(\d[\d,]*(?:\.\d+)?)/gu)];
  if (money.length < 2) return null;
  const flows: Flow[] = [];
  let last: number | null = null;
  money.forEach((mt, i) => {
    const from = (mt.index ?? 0) + mt[0].length, to = i + 1 < money.length ? (money[i + 1]!.index ?? stem.length) : stem.length;
    const times = [...stem.slice(from, to).matchAll(TIME)].map((t) => (t[1] ? ORD[t[1].toLowerCase()]! : t[2] ? Number(t[2]) : 0));
    const amount = fr(BigInt(Math.round(Number(mt[1]!.replace(/,/g, "")) * 100)), 100n);
    flows.push({ amount, time: times[0] ?? -1, times });
    if (times.length) last = times[times.length - 1]!;
  });
  const prefix = [...stem.slice(0, money[0]!.index ?? 0).matchAll(TIME)].map((t) => (t[1] ? ORD[t[1].toLowerCase()]! : t[2] ? Number(t[2]) : 0));
  return { flows, last, prefix };
}

const mover = (lang: Lang, g: Fr, amount: Fr, from: number, to: number): { v: Fr; tex: string } => {
  const k = to - from;
  if (k === 0) return { v: amount, tex: `${T(amount)}` };
  if (k > 0) return { v: mul(amount, pow(g, k)), tex: `${T(amount)}\\times ${k === 1 ? gTex(g) : `${gTex(g)}^{${k}}`}` };
  return { v: div(amount, pow(g, -k)), tex: `${T(amount)}\\div ${-k === 1 ? gTex(g) : `${gTex(g)}^{${-k}}`}` };
};

const dateWord = (lang: Lang, half: boolean, t: number): string => (t === 0 ? L(lang, "today", "आज", "ਅੱਜ") : L(lang, `the end of ${per(lang, half)} ${t}`, `${per(lang, half)} ${t} के अंत`, `${per(lang, half)} ${t} ਦੇ ਅੰਤ`));

/** QL-125 (value of deposits at a later date) and QL-126 (one equal payment on a chosen date). */
const gatherAt = (mode: "future" | "equivalent"): Mode => (c) => {
  const { lang, stem, k, frozen } = c;
  const R = k.pct[0], tl = timeline(stem);
  if (!R || !tl || tl.last === null || tl.flows.some((f) => f.time < 0)) return null;
  const half = isHalfYear(stem), g = factor(R), P = per(lang, half);
  const dates = mode === "equivalent" ? [tl.last, 0] : [tl.last];
  const T0 = dates.find((d) => moneyMatches(tl.flows.reduce((a, f) => add(a, mover(lang, g, f.amount, f.time, d).v), fr(0)), frozen));
  if (T0 === undefined) return null;
  const moved = tl.flows.map((f) => ({ ...f, ...mover(lang, g, f.amount, f.time, T0) }));
  const total = moved.reduce((a, b) => add(a, b.v), fr(0));
  const lines: string[] = [
    mode === "future"
      ? L(lang, `Move every deposit to the same date, ${dateWord(lang, half, T0)}. A deposit grows by ${m(gTex(g))} for each ${P} it stays in the account.`, `हर जमा को एक ही तिथि, ${dateWord(lang, half, T0)} पर ले जाएँ। खाते में रहने वाले हर ${P} के लिए जमा ${m(gTex(g))} गुना होती है।`, `ਹਰ ਜਮ੍ਹਾਂ ਨੂੰ ਇੱਕੋ ਤਾਰੀਖ਼, ${dateWord(lang, half, T0)} ਉੱਤੇ ਲੈ ਜਾਓ। ਖਾਤੇ ਵਿੱਚ ਰਹਿਣ ਵਾਲੇ ਹਰ ${P} ਲਈ ਜਮ੍ਹਾਂ ${m(gTex(g))} ਗੁਣਾ ਹੁੰਦੀ ਹੈ।`)
      : L(lang, `Compare all payments on one date, ${dateWord(lang, half, T0)}. A payment made earlier is multiplied by ${m(gTex(g))} for each ${P}; a later one is divided by ${m(gTex(g))} for each ${P}.`, `सभी भुगतानों की तुलना एक ही तिथि, ${dateWord(lang, half, T0)} पर करें। पहले का भुगतान हर ${P} के लिए ${m(gTex(g))} से गुणा होता है; बाद का भुगतान हर ${P} के लिए ${m(gTex(g))} से भाग होता है।`, `ਸਾਰੇ ਭੁਗਤਾਨਾਂ ਦੀ ਤੁਲਨਾ ਇੱਕੋ ਤਾਰੀਖ਼, ${dateWord(lang, half, T0)} ਉੱਤੇ ਕਰੋ। ਪਹਿਲਾਂ ਦਾ ਭੁਗਤਾਨ ਹਰ ${P} ਲਈ ${m(gTex(g))} ਨਾਲ ਗੁਣਾ ਹੁੰਦਾ ਹੈ; ਬਾਅਦ ਦਾ ਭੁਗਤਾਨ ਹਰ ${P} ਲਈ ${m(gTex(g))} ਨਾਲ ਭਾਗ ਹੁੰਦਾ ਹੈ।`),
  ];
  const at = (lang2: Lang, t: number) => (t === 0 ? L(lang2, "today", "आज", "ਅੱਜ") : L(lang2, `at ${dateWord(lang2, half, t)}`, `${dateWord(lang2, half, t)} पर`, `${dateWord(lang2, half, t)} ਉੱਤੇ`));
  moved.forEach((f) => {
    const body = f.time === T0 ? m(T(f.v)) : m(`${f.tex}=${T(f.v)}`);
    lines.push(L(lang, `${rup(f.amount)} ${at(lang, f.time)}${f.time === T0 ? " (already on that date)" : ""}: ${body}.`, `${rup(f.amount)} ${at(lang, f.time)}${f.time === T0 ? " (पहले से उसी तिथि पर)" : ""}: ${body}।`, `${rup(f.amount)} ${at(lang, f.time)}${f.time === T0 ? " (ਪਹਿਲਾਂ ਤੋਂ ਉਸੇ ਤਾਰੀਖ਼ ਉੱਤੇ)" : ""}: ${body}ਂ`.replace(/ਂ$/, "।")));
  });
  lines.push(L(lang, `Add them: ${m(`${moved.map((f) => T(f.v)).join("+")}=${T(total)}`)}.`, `जोड़ने पर: ${m(`${moved.map((f) => T(f.v)).join("+")}=${T(total)}`)}।`, `ਜੋੜਨ ਤੇ: ${m(`${moved.map((f) => T(f.v)).join("+")}=${T(total)}`)}।`));
  lines.push(mode === "future" ? L(lang, `The account holds ${rup(total)} at ${dateWord(lang, half, T0)}.`, `${dateWord(lang, half, T0)} पर खाते में ${rup(total)} होंगे।`, `${dateWord(lang, half, T0)} ਉੱਤੇ ਖਾਤੇ ਵਿੱਚ ${rup(total)} ਹੋਣਗੇ।`) : L(lang, `One payment of ${rup(total)} at ${dateWord(lang, half, T0)} is equivalent.`, `${dateWord(lang, half, T0)} पर ${rup(total)} का एक भुगतान समतुल्य है।`, `${dateWord(lang, half, T0)} ਉੱਤੇ ${rup(total)} ਦਾ ਇੱਕ ਭੁਗਤਾਨ ਸਮਤੁੱਲ ਹੈ।`));
  return { answer: { kind: "money", v: total }, lines };
};

/** QL-127 (final settlement) and QL-128 (balance after a payment): a debt reduced by dated payments. */
const debtSchedule = (mode: "settlement" | "balance"): Mode => (c) => {
  const { lang, stem, k, frozen } = c;
  const R = k.pct[0], tl = timeline(stem), debt = k.money[0];
  if (!R || !tl || tl.last === null || !debt) return null;
  const pays = tl.flows.slice(1);
  if (!pays.length || pays.some((f) => f.time < 0)) return null;
  if (mode === "settlement" && pays.some((f) => f.times.length > 1 && f.times[1]! < f.times[0]!)) return null;
  const half = isHalfYear(stem), g = factor(R), P = per(lang, half), T0 = tl.last;
  const counted = mode === "settlement" ? pays.filter((f) => f.time < T0) : pays.filter((f) => f.time <= T0);
  const upTo = T0;
  const payAt = (t: number) => counted.filter((f) => f.time === t).reduce((a, f) => add(a, f.amount), fr(0));
  const steps: { t: number; before: Fr; pay: Fr; after: Fr }[] = [];
  let b = debt;
  for (let t = 1; t <= upTo; t += 1) {
    const before = b, pay = mode === "settlement" && t === T0 ? fr(0) : payAt(t);
    b = sub(mul(b, g), pay);
    steps.push({ t, before, pay, after: b });
  }
  if (!moneyMatches(b, frozen)) return null;
  const lines: string[] = [
    L(lang, `Follow the debt ${P} by ${P}: interest is added first (multiply by ${m(gTex(g))}), then the payment is subtracted.`, `ऋण को ${P} दर ${P} देखें: पहले ब्याज जुड़ता है (${m(gTex(g))} से गुणा), फिर भुगतान घटता है।`, `ਕਰਜ਼ੇ ਨੂੰ ${P} ਦਰ ${P} ਵੇਖੋ: ਪਹਿਲਾਂ ਵਿਆਜ ਜੁੜਦਾ ਹੈ (${m(gTex(g))} ਨਾਲ ਗੁਣਾ), ਫਿਰ ਭੁਗਤਾਨ ਘਟਦਾ ਹੈ।`),
  ];
  steps.forEach((s) => {
    if (mode === "settlement" && s.t === T0) lines.push(L(lang, `${P[0]!.toUpperCase()}${P.slice(1)} ${s.t}: ${m(`${T(s.before)}\\times ${gTex(g)}=${T(s.after)}`)}.`, `${P} ${s.t}: ${m(`${T(s.before)}\\times ${gTex(g)}=${T(s.after)}`)}।`, `${P} ${s.t}: ${m(`${T(s.before)}\\times ${gTex(g)}=${T(s.after)}`)}।`));
    else lines.push(ledgerLine(lang, s.t, half, s.before, g, s.pay, s.after));
  });
  lines.push(mode === "settlement"
    ? L(lang, `So the final settlement at ${dateWord(lang, half, T0)} is ${rup(b)}.`, `अतः ${dateWord(lang, half, T0)} पर अंतिम निपटान ${rup(b)} है।`, `ਇਸ ਲਈ ${dateWord(lang, half, T0)} ਉੱਤੇ ਅੰਤਿਮ ਨਿਪਟਾਰਾ ${rup(b)} ਹੈ।`)
    : L(lang, `Right after the payment at ${dateWord(lang, half, T0)}, ${rup(b)} is still due.`, `${dateWord(lang, half, T0)} के भुगतान के तुरंत बाद ${rup(b)} बकाया है।`, `${dateWord(lang, half, T0)} ਦੇ ਭੁਗਤਾਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ${rup(b)} ਬਕਾਇਆ ਹੈ।`));
  return { answer: { kind: "money", v: b }, lines };
};


/** QL-127 variants: one payment (or deposit) at a stated date is missing and must be found. */
const missingPayment: Mode = (c) => {
  const { lang, stem, k, frozen } = c;
  const R = k.pct[0], tl = timeline(stem);
  if (!R || !tl) return null;
  const half = isHalfYear(stem), g = factor(R), P = per(lang, half);
  const lastFlow = tl.flows[tl.flows.length - 1]!;
  const u = lastFlow.times.length > 1 ? lastFlow.times[1]! : null;
  if (u === null) return null;
  const known = tl.flows.map((f, i) => (i === tl.flows.length - 1 ? { ...f, time: f.times[0]! } : f));
  const candidates: { target: Fr; targetTime: number; items: Flow[]; kind: "debt" | "balance" }[] = [];
  const debt = known[0]!, rest = known.slice(1);
  const allT = [...rest.map((f) => f.time), u];
  candidates.push({ target: debt.amount, targetTime: 0, items: rest, kind: "debt" });
  if (tl.prefix.length) candidates.push({ target: debt.amount, targetTime: tl.prefix[tl.prefix.length - 1]!, items: rest, kind: "balance" });
  if (tl.flows[0]!.times.length) candidates.push({ target: debt.amount, targetTime: tl.flows[0]!.times[0]!, items: rest, kind: "balance" });
  void allT;
  for (const cand of candidates) {
    const N = cand.kind === "debt" ? Math.max(...allT) : cand.targetTime;
    const tgt = cand.kind === "debt" ? mul(cand.target, pow(g, N)) : cand.target;
    const have = cand.items.reduce((a, f) => add(a, mul(f.amount, pow(g, N - f.time))), fr(0));
    const X = div(sub(tgt, have), pow(g, N - u));
    if (X.n <= 0n || !moneyMatches(X, frozen)) continue;
    const lines: string[] = [
      cand.kind === "debt"
        ? L(lang, `The loan is cleared exactly, so on one date the loan grown with interest equals all the payments grown to that date. Take the date ${dateWord(lang, half, N)}.`, `ऋण ठीक चुकता होता है, इसलिए एक ही तिथि पर ब्याज सहित बढ़ा ऋण = उस तिथि तक बढ़े सभी भुगतान। तिथि ${dateWord(lang, half, N)} लें।`, `ਕਰਜ਼ਾ ਬਿਲਕੁਲ ਚੁਕ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਇੱਕੋ ਤਾਰੀਖ਼ ਉੱਤੇ ਵਿਆਜ ਸਮੇਤ ਵਧਿਆ ਕਰਜ਼ਾ = ਉਸ ਤਾਰੀਖ਼ ਤੱਕ ਵਧੇ ਸਾਰੇ ਭੁਗਤਾਨ। ਤਾਰੀਖ਼ ${dateWord(lang, half, N)} ਲਓ।`)
        : L(lang, `Bring every deposit to the same date, ${dateWord(lang, half, N)}; together they must make ${rup(cand.target)}.`, `हर जमा को एक ही तिथि, ${dateWord(lang, half, N)} पर ले जाएँ; सब मिलकर ${rup(cand.target)} होने चाहिए।`, `ਹਰ ਜਮ੍ਹਾਂ ਨੂੰ ਇੱਕੋ ਤਾਰੀਖ਼, ${dateWord(lang, half, N)} ਉੱਤੇ ਲੈ ਜਾਓ; ਸਭ ਮਿਲ ਕੇ ${rup(cand.target)} ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ।`),
    ];
    if (cand.kind === "debt") {
      const m0 = mover(lang, g, cand.target, 0, N);
      lines.push(L(lang, `Loan at ${dateWord(lang, half, N)}: ${m(`${m0.tex}=${T(m0.v)}`)}.`, `${dateWord(lang, half, N)} पर ऋण: ${m(`${m0.tex}=${T(m0.v)}`)}।`, `${dateWord(lang, half, N)} ਉੱਤੇ ਕਰਜ਼ਾ: ${m(`${m0.tex}=${T(m0.v)}`)}।`));
    }
    cand.items.forEach((f) => { const mv = mover(lang, g, f.amount, f.time, N); lines.push(L(lang, `Known ${rup(f.amount)} at ${dateWord(lang, half, f.time)}: ${m(`${mv.tex}=${T(mv.v)}`)}.`, `ज्ञात ${rup(f.amount)}, ${dateWord(lang, half, f.time)} पर: ${m(`${mv.tex}=${T(mv.v)}`)}।`, `ਜਾਣਿਆ ${rup(f.amount)}, ${dateWord(lang, half, f.time)} ਉੱਤੇ: ${m(`${mv.tex}=${T(mv.v)}`)}।`)); });
    const left = sub(tgt, have), gap = N - u;
    lines.push(L(lang, `What is still needed at ${dateWord(lang, half, N)}: ${m(`${T(tgt)}-${T(have)}=${T(left)}`)}.`, `${dateWord(lang, half, N)} पर अभी और चाहिए: ${m(`${T(tgt)}-${T(have)}=${T(left)}`)}।`, `${dateWord(lang, half, N)} ਉੱਤੇ ਹੋਰ ਚਾਹੀਦਾ: ${m(`${T(tgt)}-${T(have)}=${T(left)}`)}।`));
    lines.push(gap === 0 ? L(lang, `That is the unknown amount: ${rup(X)}.`, `यही अज्ञात राशि है: ${rup(X)}।`, `ਇਹੀ ਅਣਜਾਣ ਰਕਮ ਹੈ: ${rup(X)}।`)
      : L(lang, `The unknown payment is made ${gap} ${P}${gap === 1 ? "" : "s"} before that date, so it grows by ${m(gap === 1 ? gTex(g) : `${gTex(g)}^{${gap}}`)}: ${m(`\\text{payment}=${T(left)}\\div ${gap === 1 ? gTex(g) : `${gTex(g)}^{${gap}}`}=${T(X)}`)}.`, `अज्ञात भुगतान उस तिथि से ${gap} ${P} पहले होता है, इसलिए वह ${m(gap === 1 ? gTex(g) : `${gTex(g)}^{${gap}}`)} गुना बढ़ता है: ${m(`\\text{भुगतान}=${T(left)}\\div ${gap === 1 ? gTex(g) : `${gTex(g)}^{${gap}}`}=${T(X)}`)}।`, `ਅਣਜਾਣ ਭੁਗਤਾਨ ਉਸ ਤਾਰੀਖ਼ ਤੋਂ ${gap} ${P} ਪਹਿਲਾਂ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਉਹ ${m(gap === 1 ? gTex(g) : `${gTex(g)}^{${gap}}`)} ਗੁਣਾ ਵਧਦਾ ਹੈ: ${m(`\\text{ਭੁਗਤਾਨ}=${T(left)}\\div ${gap === 1 ? gTex(g) : `${gTex(g)}^{${gap}}`}=${T(X)}`)}।`));
    lines.push(L(lang, `The missing amount is ${rup(X)}.`, `छूटी हुई राशि ${rup(X)} है।`, `ਛੁੱਟੀ ਹੋਈ ਰਕਮ ${rup(X)} ਹੈ।`));
    return { answer: { kind: "money", v: X }, lines };
  }
  return null;
};

const settleOrMissing: Mode = (c) => debtSchedule("settlement")(c) ?? missingPayment(c);

/** QL-129: the rate at which dated payments exactly clear a debt. */
const rateFromPayments: Mode = (c) => {
  const { lang, stem, k, frozen } = c;
  const tl = timeline(stem), debt = k.money[0];
  if (!tl || !debt) return null;
  const pays = tl.flows.slice(1);
  if (!pays.length || pays.some((f) => f.time < 1)) return null;
  const half = isHalfYear(stem), P = per(lang, half), N = Math.max(...pays.map((f) => f.time));
  for (let r2 = 1; r2 <= 120; r2 += 1) {
    const R = fr(r2, 2), g = factor(R);
    const seq: Fr[] = Array.from({ length: N }, (_, i) => pays.filter((f) => f.time === i + 1).reduce((a, f) => add(a, f.amount), fr(0)));
    const bals = walk(debt, g, seq);
    if (!eq(bals[N - 1]!, fr(0)) || !sameAnswer({ kind: "pct", v: R }, frozen)) continue;
    const lines: string[] = [
      L(lang, `The rate is unknown, so test a rate: the right one leaves exactly ₹0 after the last payment. Try ${pct(R)}: each ${P} the balance becomes old balance × ${m(gTex(g))} − payment.`, `दर नहीं दी है, इसलिए एक दर आज़माएँ: सही दर पर अंतिम भुगतान के बाद ठीक ₹0 बचता है। ${pct(R)} आज़माएँ: हर ${P} नया शेष = पुराना शेष × ${m(gTex(g))} − भुगतान।`, `ਦਰ ਨਹੀਂ ਦਿੱਤੀ, ਇਸ ਲਈ ਇੱਕ ਦਰ ਅਜ਼ਮਾਓ: ਸਹੀ ਦਰ ਉੱਤੇ ਆਖਰੀ ਭੁਗਤਾਨ ਤੋਂ ਬਾਅਦ ਬਿਲਕੁਲ ₹0 ਬਚਦਾ ਹੈ। ${pct(R)} ਅਜ਼ਮਾਓ: ਹਰ ${P} ਨਵਾਂ ਬਕਾਇਆ = ਪੁਰਾਣਾ ਬਕਾਇਆ × ${m(gTex(g))} − ਭੁਗਤਾਨ।`),
    ];
    bals.forEach((after, i) => lines.push(ledgerLine(lang, i + 1, half, i === 0 ? debt : bals[i - 1]!, g, seq[i]!, after)));
    lines.push(L(lang, `The balance is exactly ₹0 after the last payment, so the rate is ${pct(R)} per ${P}.`, `अंतिम भुगतान के बाद शेष ठीक ₹0 है, इसलिए दर ${pct(R)} प्रति ${P} है।`, `ਆਖਰੀ ਭੁਗਤਾਨ ਤੋਂ ਬਾਅਦ ਬਕਾਇਆ ਬਿਲਕੁਲ ₹0 ਹੈ, ਇਸ ਲਈ ਦਰ ${pct(R)} ਪ੍ਰਤੀ ${P} ਹੈ।`));
    return { answer: { kind: "pct", v: R }, lines };
  }
  return null;
};

/* ----------------------------------------------------------------------------- CP-010: a new rate every year */

/** QL-130: equal instalment when the rate changes every year. */
const ratesIn = (stem: string): Fr[] => [...stem.matchAll(/(\d+(?:\.\d+)?)\s*%/gu)].map((x) => parseDecimal(x[1]!));

const instalmentVaryingRates: Mode = (c) => {
  const { lang, k, frozen, stem } = c;
  const debt = k.money[0], rates = ratesIn(stem);
  if (!debt || rates.length < 2) return null;
  const gs = rates.map((r) => factor(r)), n = gs.length;
  const cum: Fr[] = [];
  gs.reduce((acc, g) => { const nx = mul(acc, g); cum.push(nx); return nx; }, ONE);
  const parts = cum.map((x) => div(ONE, x)), sum = parts.reduce((a, b) => add(a, b), fr(0)), X = div(debt, sum);
  if (!moneyMatches(X, frozen)) return null;
  const steps: { before: Fr; g: Fr; after: Fr }[] = [];
  let b = debt;
  gs.forEach((g) => { const after = sub(mul(b, g), X); steps.push({ before: b, g, after }); b = after; });
  const growths = gs.map((g) => gTex(g)).join(",\\ ");
  const lines: string[] = [
    L(lang, `The rates are ${rates.map((r) => pct(r)).join(", ")} in years 1 to ${n}, so the yearly growths are ${m(growths)}. A payment made at the end of year ${n} is divided by all of them to find its value today.`, `वर्ष 1 से ${n} की दरें ${rates.map((r) => pct(r)).join(", ")} हैं, इसलिए वार्षिक वृद्धि (गुना) ${m(growths)} हैं। वर्ष ${n} के अंत में दिए भुगतान का आज का मूल्य निकालने के लिए इन सबसे भाग दिया जाता है।`, `ਸਾਲ 1 ਤੋਂ ${n} ਦੀਆਂ ਦਰਾਂ ${rates.map((r) => pct(r)).join(", ")} ਹਨ, ਇਸ ਲਈ ਸਾਲਾਨਾ ਵਾਧਾ (ਗੁਣਾ) ${m(growths)} ਹਨ। ਸਾਲ ${n} ਦੇ ਅੰਤ ਵਿੱਚ ਦਿੱਤੇ ਭੁਗਤਾਨ ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ ਕੱਢਣ ਲਈ ਇਨ੍ਹਾਂ ਸਭ ਨਾਲ ਭਾਗ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।`),
    L(lang, `Value today of ₹1 paid at the end of each year: ${m(`${parts.map((p) => `\\frac{${p.n}}{${p.d}}`).join("+")}=\\frac{${sum.n}}{${sum.d}}`)}.`, `हर वर्ष के अंत में दिए ₹1 का आज का मूल्य: ${m(`${parts.map((p) => `\\frac{${p.n}}{${p.d}}`).join("+")}=\\frac{${sum.n}}{${sum.d}}`)}।`, `ਹਰ ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ਦਿੱਤੇ ₹1 ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ: ${m(`${parts.map((p) => `\\frac{${p.n}}{${p.d}}`).join("+")}=\\frac{${sum.n}}{${sum.d}}`)}।`),
    L(lang, `The debt equals the value today of the ${n} instalments: ${m(`\\text{instalment}=${T(debt)}\\div \\frac{${sum.n}}{${sum.d}}=${T(X)}`)}.`, `ऋण = ${n} किस्तों का आज का मूल्य: ${m(`\\text{किस्त}=${T(debt)}\\div \\frac{${sum.n}}{${sum.d}}=${T(X)}`)}।`, `ਕਰਜ਼ਾ = ${n} ਕਿਸ਼ਤਾਂ ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ: ${m(`\\text{ਕਿਸ਼ਤ}=${T(debt)}\\div \\frac{${sum.n}}{${sum.d}}=${T(X)}`)}।`),
  ];
  steps.forEach((s, i) => lines.push(L(lang, `Check, year ${i + 1}: ${m(`${T(s.before)}\\times ${gTex(s.g)}-${T(X)}=${T(s.after)}`)}.`, `जाँच, वर्ष ${i + 1}: ${m(`${T(s.before)}\\times ${gTex(s.g)}-${T(X)}=${T(s.after)}`)}।`, `ਜਾਂਚ, ਸਾਲ ${i + 1}: ${m(`${T(s.before)}\\times ${gTex(s.g)}-${T(X)}=${T(s.after)}`)}।`)));
  lines.push(L(lang, `The equal instalment is ${rup(X)}.`, `बराबर किस्त ${rup(X)} है।`, `ਬਰਾਬਰ ਕਿਸ਼ਤ ${rup(X)} ਹੈ।`));
  return { answer: { kind: "money", v: X }, lines };
};

/** QL-131: opening debt from the yearly repayments and yearly rates. */
const debtFromRepayments: Mode = (c) => {
  const { lang, k, frozen, stem } = c;
  const pays = k.money, rates = ratesIn(stem);
  if (pays.length < 2 || pays.length !== rates.length) return null;
  const gs = rates.map((r) => factor(r)), n = pays.length;
  let b = fr(0);
  const back: { year: number; before: Fr; pay: Fr; g: Fr; after: Fr }[] = [];
  for (let i = n - 1; i >= 0; i -= 1) { const before = b, after = div(add(b, pays[i]!), gs[i]!); back.push({ year: i + 1, before, pay: pays[i]!, g: gs[i]!, after }); b = after; }
  if (!moneyMatches(b, frozen)) return null;
  const lines: string[] = [
    L(lang, `Work backwards from the end: after the last repayment nothing is due. Going back one year, the balance before a year's interest and repayment is (balance after + repayment) ÷ that year's growth (1 + rate).`, `अंत से पीछे की ओर चलें: अंतिम चुकौती के बाद कुछ बकाया नहीं। एक वर्ष पीछे जाने पर, उस वर्ष से पहले का शेष = (बाद का शेष + चुकौती) ÷ उस वर्ष का वृद्धि (गुना)।`, `ਅੰਤ ਤੋਂ ਪਿੱਛੇ ਵੱਲ ਚੱਲੋ: ਆਖਰੀ ਅਦਾਇਗੀ ਤੋਂ ਬਾਅਦ ਕੁਝ ਬਕਾਇਆ ਨਹੀਂ। ਇੱਕ ਸਾਲ ਪਿੱਛੇ ਜਾਣ ਤੇ, ਉਸ ਸਾਲ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਬਕਾਇਆ = (ਬਾਅਦ ਦਾ ਬਕਾਇਆ + ਅਦਾਇਗੀ) ÷ ਉਸ ਸਾਲ ਦਾ ਵਾਧਾ (ਗੁਣਾ)।`),
  ];
  back.forEach((s) => lines.push(L(lang, `Year ${s.year} (${pct(rates[s.year - 1]!)}): ${m(`\\frac{${T(s.before)}+${T(s.pay)}}{${gTex(s.g)}}=${T(s.after)}`)}.`, `वर्ष ${s.year} (${pct(rates[s.year - 1]!)}): ${m(`\\frac{${T(s.before)}+${T(s.pay)}}{${gTex(s.g)}}=${T(s.after)}`)}।`, `ਸਾਲ ${s.year} (${pct(rates[s.year - 1]!)}): ${m(`\\frac{${T(s.before)}+${T(s.pay)}}{${gTex(s.g)}}=${T(s.after)}`)}।`)));
  lines.push(L(lang, `The opening debt was ${rup(b)}.`, `शुरुआती ऋण ${rup(b)} था।`, `ਸ਼ੁਰੂਆਤੀ ਕਰਜ਼ਾ ${rup(b)} ਸੀ।`));
  return { answer: { kind: "money", v: b }, lines };
};

void annuityFactor; void roundTo;

export const MODES_CP009: Readonly<Record<string, Mode>> = Object.freeze({
  "INT-QL-125": gatherAt("future"),
  "INT-QL-126": gatherAt("equivalent"),
  "INT-QL-127": settleOrMissing,
  "INT-QL-128": debtSchedule("balance"),
  "INT-QL-129": rateFromPayments,
});

export const MODES_CP010: Readonly<Record<string, Mode>> = Object.freeze({
  "INT-QL-130": instalmentVaryingRates,
  "INT-QL-131": debtFromRepayments,
});
