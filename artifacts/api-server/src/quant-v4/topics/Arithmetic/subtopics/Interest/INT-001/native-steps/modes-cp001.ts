import { F, HUNDRED, L, ONE, absF, add, div, durationWords, eq, fr, inr, isInt, isZero, lt, m, mul, pct, plain, sub, tex, texFrac, type Fr, type Lang } from "./core";
import { convLine, lineIf, yrs } from "./lib";
import type { Ctx, Mode, Out } from "./types";

/* Simple interest, CP-001. Each mode reads its givens from the stem, solves exactly and
 * explains with the unitary method: find one year's interest, then scale. */

const intro = (lang: Lang, P?: Fr): string => (P
  ? L(lang,
    `Simple interest is worked out on the original ${inr(P)} every year, so every year earns the same interest.`,
    `साधारण ब्याज हर वर्ष मूलधन ${inr(P)} पर ही लगता है, इसलिए हर वर्ष का ब्याज बराबर होता है।`,
    `ਸਧਾਰਣ ਵਿਆਜ ਹਰ ਸਾਲ ਮੂਲਧਨ ${inr(P)} ਉੱਤੇ ਹੀ ਲੱਗਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਸਾਲ ਦਾ ਵਿਆਜ ਇੱਕੋ ਜਿਹਾ ਹੁੰਦਾ ਹੈ।`)
  : L(lang,
    "Simple interest is always on the original sum, so every year earns the same interest.",
    "साधारण ब्याज हमेशा मूलधन पर लगता है, इसलिए हर वर्ष का ब्याज बराबर होता है।",
    "ਸਧਾਰਣ ਵਿਆਜ ਹਮੇਸ਼ਾ ਮੂਲਧਨ ਉੱਤੇ ਲੱਗਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਸਾਲ ਦਾ ਵਿਆਜ ਇੱਕੋ ਜਿਹਾ ਹੁੰਦਾ ਹੈ।"));

const money = (v: Fr) => inr(v);
const pc = (a: Fr) => pct(a);
const y = (lang: Lang, t: Fr) => yrs(lang, t);
const fracOf = (a: Fr) => m(texFrac(a));

/** Interest for one year = R% of P, as a line. */
function oneYearLine(lang: Lang, P: Fr, R: Fr, Y: Fr): string {
  return L(lang,
    `Interest for 1 year = ${pc(R)} of ${money(P)} = ${m(`\\frac{${tex(R)}}{100}\\times ${tex(P)}=${tex(Y)}`)}.`,
    `1 वर्ष का ब्याज = ${money(P)} का ${pc(R)} = ${m(`\\frac{${tex(R)}}{100}\\times ${tex(P)}=${tex(Y)}`)}।`,
    `1 ਸਾਲ ਦਾ ਵਿਆਜ = ${money(P)} ਦਾ ${pc(R)} = ${m(`\\frac{${tex(R)}}{100}\\times ${tex(P)}=${tex(Y)}`)}।`);
}
function scaleLine(lang: Lang, Y: Fr, T: Fr, I: Fr): string {
  return L(lang,
    `Interest for ${y(lang, T)} = ${m(`${tex(Y)}\\times ${tex(T)}=${tex(I)}`)}.`,
    `${y(lang, T)} का ब्याज = ${m(`${tex(Y)}\\times ${tex(T)}=${tex(I)}`)}।`,
    `${y(lang, T)} ਦਾ ਵਿਆਜ = ${m(`${tex(Y)}\\times ${tex(T)}=${tex(I)}`)}।`);
}

/** QL-001 / QL-002: interest (and amount) from P, R, T. */
const interestOrAmount = (wantAmount: boolean): Mode => (c) => {
  const { lang, k } = c;
  const P = k.money[0], R = k.pct[0], d = k.dur[0];
  if (!P || !R || !d) return null;
  const T = d.v, Y = div(mul(P, R), HUNDRED), I = mul(Y, T);
  const lines = [intro(lang, P), ...lineIf(convLine(lang, d)), oneYearLine(lang, P, R, Y)];
  if (!eq(T, ONE)) lines.push(scaleLine(lang, Y, T, I));
  if (!wantAmount) {
    lines.push(L(lang, `So the simple interest is ${money(I)}.`, `अतः साधारण ब्याज ${money(I)} है।`, `ਇਸ ਲਈ ਸਧਾਰਣ ਵਿਆਜ ${money(I)} ਹੈ।`));
    return { answer: { kind: "money", v: I }, lines };
  }
  const A = add(P, I);
  lines.push(L(lang, `Amount = principal + interest = ${m(`${tex(P)}+${tex(I)}=${tex(A)}`)}.`,
    `कुल राशि = मूलधन + ब्याज = ${m(`${tex(P)}+${tex(I)}=${tex(A)}`)}।`,
    `ਕੁੱਲ ਰਕਮ = ਮੂਲਧਨ + ਵਿਆਜ = ${m(`${tex(P)}+${tex(I)}=${tex(A)}`)}।`));
  lines.push(L(lang, `So the total amount payable is ${money(A)}.`, `अतः कुल देय राशि ${money(A)} है।`, `ਇਸ ਲਈ ਕੁੱਲ ਦੇਣਯੋਗ ਰਕਮ ${money(A)} ਹੈ।`));
  return { answer: { kind: "money", v: A }, lines };
};

/** QL-003: principal from interest, rate, time. */
const principalFromInterest: Mode = (c) => {
  const { lang, k } = c;
  const I = k.money[0], R = k.pct[0], d = k.dur[0];
  if (!I || !R || !d) return null;
  const T = d.v, Y = div(I, T), one = div(Y, R), P = mul(one, HUNDRED);
  const lines = [
    L(lang, "We know the interest for the whole time. Find the interest for 1 year first, then use the rate.",
      "पूरे समय का ब्याज दिया है। पहले 1 वर्ष का ब्याज निकालें, फिर दर का उपयोग करें।",
      "ਪੂਰੇ ਸਮੇਂ ਦਾ ਵਿਆਜ ਦਿੱਤਾ ਹੈ। ਪਹਿਲਾਂ 1 ਸਾਲ ਦਾ ਵਿਆਜ ਕੱਢੋ, ਫਿਰ ਦਰ ਵਰਤੋ।"),
    ...lineIf(convLine(lang, d)),
    L(lang, `Interest for 1 year = ${m(`\\frac{${tex(I)}}{${tex(T)}}=${tex(Y)}`)}, so ${money(Y)}.`,
      `1 वर्ष का ब्याज = ${m(`\\frac{${tex(I)}}{${tex(T)}}=${tex(Y)}`)}, यानी ${money(Y)}।`,
      `1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(I)}}{${tex(T)}}=${tex(Y)}`)}, ਯਾਨੀ ${money(Y)}।`),
    L(lang, `This ${money(Y)} is ${pc(R)} of the principal, so 1% of the principal = ${m(`\\frac{${tex(Y)}}{${tex(R)}}=${tex(one)}`)}.`,
      `यह ${money(Y)} मूलधन का ${pc(R)} है, इसलिए मूलधन का 1% = ${m(`\\frac{${tex(Y)}}{${tex(R)}}=${tex(one)}`)}।`,
      `ਇਹ ${money(Y)} ਮੂਲਧਨ ਦਾ ${pc(R)} ਹੈ, ਇਸ ਲਈ ਮੂਲਧਨ ਦਾ 1% = ${m(`\\frac{${tex(Y)}}{${tex(R)}}=${tex(one)}`)}।`),
    L(lang, `Principal = 100% = ${m(`${tex(one)}\\times 100=${tex(P)}`)}, so ${money(P)}.`,
      `मूलधन = 100% = ${m(`${tex(one)}\\times 100=${tex(P)}`)}, यानी ${money(P)}।`,
      `ਮੂਲਧਨ = 100% = ${m(`${tex(one)}\\times 100=${tex(P)}`)}, ਯਾਨੀ ${money(P)}।`),
  ];
  return { answer: { kind: "money", v: P }, lines };
};

/** QL-004: principal from the total amount, rate, time. */
const principalFromAmount: Mode = (c) => {
  const { lang, k } = c;
  const A = k.money[0], R = k.pct[0], d = k.dur[0];
  if (!A || !R || !d) return null;
  const T = d.v, x = mul(R, T), parts = add(HUNDRED, x), one = div(A, parts), P = mul(one, HUNDRED);
  const lines = [
    L(lang, "The amount is the principal plus its interest, so write both as percentages of the principal.",
      "कुल राशि = मूलधन + ब्याज, इसलिए दोनों को मूलधन के प्रतिशत के रूप में लिखें।",
      "ਕੁੱਲ ਰਕਮ = ਮੂਲਧਨ + ਵਿਆਜ, ਇਸ ਲਈ ਦੋਵਾਂ ਨੂੰ ਮੂਲਧਨ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਲਿਖੋ।"),
    ...lineIf(convLine(lang, d)),
    L(lang, `Interest for ${y(lang, T)} = ${m(`${tex(R)}\\times ${tex(T)}=${tex(x)}\\%`)} of the principal.`,
      `${y(lang, T)} का ब्याज = मूलधन का ${m(`${tex(R)}\\times ${tex(T)}=${tex(x)}\\%`)}।`,
      `${y(lang, T)} ਦਾ ਵਿਆਜ = ਮੂਲਧਨ ਦਾ ${m(`${tex(R)}\\times ${tex(T)}=${tex(x)}\\%`)}।`),
    L(lang, `Amount = ${m(`100+${tex(x)}=${tex(parts)}\\%`)} of the principal = ${money(A)}.`,
      `कुल राशि = मूलधन का ${m(`100+${tex(x)}=${tex(parts)}\\%`)} = ${money(A)}।`,
      `ਕੁੱਲ ਰਕਮ = ਮੂਲਧਨ ਦਾ ${m(`100+${tex(x)}=${tex(parts)}\\%`)} = ${money(A)}।`),
    L(lang, `1% = ${m(`\\frac{${tex(A)}}{${tex(parts)}}=${tex(one)}`)}, so the principal (100%) = ${m(`${tex(one)}\\times 100=${tex(P)}`)}.`,
      `1% = ${m(`\\frac{${tex(A)}}{${tex(parts)}}=${tex(one)}`)}, इसलिए मूलधन (100%) = ${m(`${tex(one)}\\times 100=${tex(P)}`)}।`,
      `1% = ${m(`\\frac{${tex(A)}}{${tex(parts)}}=${tex(one)}`)}, ਇਸ ਲਈ ਮੂਲਧਨ (100%) = ${m(`${tex(one)}\\times 100=${tex(P)}`)}।`),
    L(lang, `The principal was ${money(P)}.`, `मूलधन ${money(P)} था।`, `ਮੂਲਧਨ ${money(P)} ਸੀ।`),
  ];
  return { answer: { kind: "money", v: P }, lines };
};

/** QL-005 / QL-006: rate from principal and interest (or amount) and time. */
const rateFromPI = (given: "interest" | "amount"): Mode => (c) => {
  const { lang, k } = c;
  const P = k.money[0], X = k.money[1], d = k.dur[0];
  if (!P || !X || !d) return null;
  const I = given === "interest" ? X : sub(X, P);
  const T = d.v, Y = div(I, T), R = mul(div(Y, P), HUNDRED);
  const lines: string[] = [];
  if (given === "amount") {
    lines.push(L(lang, `Interest = amount − principal = ${m(`${tex(X)}-${tex(P)}=${tex(I)}`)}, so ${money(I)}.`,
      `ब्याज = कुल राशि − मूलधन = ${m(`${tex(X)}-${tex(P)}=${tex(I)}`)}, यानी ${money(I)}।`,
      `ਵਿਆਜ = ਕੁੱਲ ਰਕਮ − ਮੂਲਧਨ = ${m(`${tex(X)}-${tex(P)}=${tex(I)}`)}, ਯਾਨੀ ${money(I)}।`));
  }
  lines.push(...lineIf(convLine(lang, d)));
  lines.push(L(lang, `Interest for 1 year = ${m(`\\frac{${tex(I)}}{${tex(T)}}=${tex(Y)}`)}, so ${money(Y)}.`,
    `1 वर्ष का ब्याज = ${m(`\\frac{${tex(I)}}{${tex(T)}}=${tex(Y)}`)}, यानी ${money(Y)}।`,
    `1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(I)}}{${tex(T)}}=${tex(Y)}`)}, ਯਾਨੀ ${money(Y)}।`));
  lines.push(L(lang, `Rate = (1 year's interest ÷ principal) × 100 = ${m(`\\frac{${tex(Y)}}{${tex(P)}}\\times 100=${tex(R)}\\%`)}.`,
    `दर = (1 वर्ष का ब्याज ÷ मूलधन) × 100 = ${m(`\\frac{${tex(Y)}}{${tex(P)}}\\times 100=${tex(R)}\\%`)}।`,
    `ਦਰ = (1 ਸਾਲ ਦਾ ਵਿਆਜ ÷ ਮੂਲਧਨ) × 100 = ${m(`\\frac{${tex(Y)}}{${tex(P)}}\\times 100=${tex(R)}\\%`)}।`));
  lines.push(L(lang, `The rate is ${pc(R)} per annum.`, `वार्षिक दर ${pc(R)} है।`, `ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`));
  return { answer: { kind: "pct", v: R }, lines };
};

/** QL-007 / QL-008: time from principal, interest (or amount) and rate. */
const timeFromPI = (given: "interest" | "amount"): Mode => (c) => {
  const { lang, k } = c;
  const P = k.money[0], X = k.money[1], R = k.pct[0];
  if (!P || !X || !R) return null;
  const I = given === "interest" ? X : sub(X, P);
  const Y = div(mul(P, R), HUNDRED), T = div(I, Y);
  const lines: string[] = [];
  if (given === "amount") {
    lines.push(L(lang, `Interest = amount − principal = ${m(`${tex(X)}-${tex(P)}=${tex(I)}`)}, so ${money(I)}.`,
      `ब्याज = कुल राशि − मूलधन = ${m(`${tex(X)}-${tex(P)}=${tex(I)}`)}, यानी ${money(I)}।`,
      `ਵਿਆਜ = ਕੁੱਲ ਰਕਮ − ਮੂਲਧਨ = ${m(`${tex(X)}-${tex(P)}=${tex(I)}`)}, ਯਾਨੀ ${money(I)}।`));
  }
  lines.push(oneYearLine(lang, P, R, Y));
  lines.push(L(lang, `Number of years = total interest ÷ interest of 1 year = ${m(`\\frac{${tex(I)}}{${tex(Y)}}=${tex(T)}`)}.`,
    `वर्षों की संख्या = कुल ब्याज ÷ 1 वर्ष का ब्याज = ${m(`\\frac{${tex(I)}}{${tex(Y)}}=${tex(T)}`)}।`,
    `ਸਾਲਾਂ ਦੀ ਗਿਣਤੀ = ਕੁੱਲ ਵਿਆਜ ÷ 1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(I)}}{${tex(Y)}}=${tex(T)}`)}।`));
  if (!isInt(T)) {
    lines.push(L(lang, `${y(lang, T)} is ${durationWords(T, "en")}.`, `${y(lang, T)} यानी ${durationWords(T, "hi")}।`, `${y(lang, T)} ਯਾਨੀ ${durationWords(T, "pa")}।`));
  }
  lines.push(L(lang, `The time is ${durationWords(T, "en")}.`, `समय ${durationWords(T, "hi")} है।`, `ਸਮਾਂ ${durationWords(T, "pa")} ਹੈ।`));
  return { answer: { kind: "years", v: T }, lines };
};

/** QL-009: interest for another time, same principal and rate. */
const interestOtherTime: Mode = (c) => {
  const { lang, k } = c;
  const I1 = k.money[0], d1 = k.dur[0], d2 = k.dur[1];
  if (!I1 || !d1 || !d2) return null;
  const Y = div(I1, d1.v), I2 = mul(Y, d2.v);
  const lines = [
    L(lang, "Principal and rate are the same, so the interest depends only on the time: equal years give equal interest.",
      "मूलधन और दर वही हैं, इसलिए ब्याज केवल समय पर निर्भर है: बराबर वर्षों का ब्याज बराबर होता है।",
      "ਮੂਲਧਨ ਅਤੇ ਦਰ ਉਹੀ ਹਨ, ਇਸ ਲਈ ਵਿਆਜ ਸਿਰਫ਼ ਸਮੇਂ ਉੱਤੇ ਨਿਰਭਰ ਹੈ: ਬਰਾਬਰ ਸਾਲਾਂ ਦਾ ਵਿਆਜ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ।"),
    ...lineIf(convLine(lang, d1)), ...lineIf(convLine(lang, d2)),
    L(lang, `Interest for 1 year = ${m(`\\frac{${tex(I1)}}{${tex(d1.v)}}=${tex(Y)}`)}, so ${money(Y)}.`,
      `1 वर्ष का ब्याज = ${m(`\\frac{${tex(I1)}}{${tex(d1.v)}}=${tex(Y)}`)}, यानी ${money(Y)}।`,
      `1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(I1)}}{${tex(d1.v)}}=${tex(Y)}`)}, ਯਾਨੀ ${money(Y)}।`),
    ...(eq(d2.v, ONE) ? [] : [scaleLine(lang, Y, d2.v, I2)]),
    L(lang, `So the interest for ${y(lang, d2.v)} is ${money(I2)}.`, `अतः ${y(lang, d2.v)} का ब्याज ${money(I2)} है।`, `ਇਸ ਲਈ ${y(lang, d2.v)} ਦਾ ਵਿਆਜ ${money(I2)} ਹੈ।`),
  ];
  return { answer: { kind: "money", v: I2 }, lines };
};

/** QL-010 / QL-013: rate from "amount is a/b times" or "interest is a/b of principal". */
const rateFromFraction = (given: "amountMultiple" | "interestFraction"): Mode => (c) => {
  const { lang, k } = c;
  const f = k.frac[0], d = k.dur[0];
  if (!f || !d) return null;
  const T = d.v, ip = given === "amountMultiple" ? sub(f, ONE) : f, yearly = div(ip, T), R = mul(yearly, HUNDRED);
  const lines: string[] = [];
  if (given === "amountMultiple") {
    lines.push(L(lang, `Amount = ${fracOf(f)} of the principal, so interest = ${m(`${texFrac(f)}-1=${texFrac(ip)}`)} of the principal.`,
      `कुल राशि = मूलधन का ${fracOf(f)}, इसलिए ब्याज = मूलधन का ${m(`${texFrac(f)}-1=${texFrac(ip)}`)}।`,
      `ਕੁੱਲ ਰਕਮ = ਮੂਲਧਨ ਦਾ ${fracOf(f)}, ਇਸ ਲਈ ਵਿਆਜ = ਮੂਲਧਨ ਦਾ ${m(`${texFrac(f)}-1=${texFrac(ip)}`)}।`));
  } else {
    lines.push(L(lang, `The interest for the whole time is ${fracOf(ip)} of the principal.`,
      `पूरे समय का ब्याज मूलधन का ${fracOf(ip)} है।`, `ਪੂਰੇ ਸਮੇਂ ਦਾ ਵਿਆਜ ਮੂਲਧਨ ਦਾ ${fracOf(ip)} ਹੈ।`));
  }
  lines.push(...lineIf(convLine(lang, d)));
  lines.push(L(lang, `For 1 year it is ${m(`${texFrac(ip)}\\div ${tex(T)}=${texFrac(yearly)}`)} of the principal.`,
    `1 वर्ष में यह मूलधन का ${m(`${texFrac(ip)}\\div ${tex(T)}=${texFrac(yearly)}`)} होता है।`,
    `1 ਸਾਲ ਵਿੱਚ ਇਹ ਮੂਲਧਨ ਦਾ ${m(`${texFrac(ip)}\\div ${tex(T)}=${texFrac(yearly)}`)} ਹੁੰਦਾ ਹੈ।`));
  lines.push(L(lang, `As a percentage: ${m(`${texFrac(yearly)}\\times 100=${tex(R)}\\%`)}.`,
    `प्रतिशत में: ${m(`${texFrac(yearly)}\\times 100=${tex(R)}\\%`)}।`, `ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ: ${m(`${texFrac(yearly)}\\times 100=${tex(R)}\\%`)}।`));
  lines.push(L(lang, `The rate is ${pc(R)} per annum.`, `वार्षिक दर ${pc(R)} है।`, `ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`));
  return { answer: { kind: "pct", v: R }, lines };
};

/** QL-011 / QL-012: time from "amount is a/b times" or "interest is a/b of principal", and the rate. */
const timeFromFraction = (given: "amountMultiple" | "interestFraction"): Mode => (c) => {
  const { lang, k } = c;
  const f = k.frac[0], R = k.pct[0];
  if (!f || !R) return null;
  const ip = given === "amountMultiple" ? sub(f, ONE) : f, yearly = div(R, HUNDRED), T = div(ip, yearly);
  const lines: string[] = [];
  if (given === "amountMultiple") {
    lines.push(L(lang, `Amount = ${fracOf(f)} of the principal, so the interest needed = ${m(`${texFrac(f)}-1=${texFrac(ip)}`)} of the principal.`,
      `कुल राशि = मूलधन का ${fracOf(f)}, इसलिए चाहिए ब्याज = मूलधन का ${m(`${texFrac(f)}-1=${texFrac(ip)}`)}।`,
      `ਕੁੱਲ ਰਕਮ = ਮੂਲਧਨ ਦਾ ${fracOf(f)}, ਇਸ ਲਈ ਲੋੜੀਂਦਾ ਵਿਆਜ = ਮੂਲਧਨ ਦਾ ${m(`${texFrac(ip)}`)}।`));
  } else {
    lines.push(L(lang, `The interest needed is ${fracOf(ip)} of the principal.`, `चाहिए ब्याज मूलधन का ${fracOf(ip)} है।`, `ਲੋੜੀਂਦਾ ਵਿਆਜ ਮੂਲਧਨ ਦਾ ${fracOf(ip)} ਹੈ।`));
  }
  lines.push(L(lang, `Each year gives ${pc(R)} = ${fracOf(yearly)} of the principal.`, `हर वर्ष मूलधन का ${pc(R)} = ${fracOf(yearly)} ब्याज मिलता है।`, `ਹਰ ਸਾਲ ਮੂਲਧਨ ਦਾ ${pc(R)} = ${fracOf(yearly)} ਵਿਆਜ ਮਿਲਦਾ ਹੈ।`));
  lines.push(L(lang, `Time = ${m(`${texFrac(ip)}\\div ${texFrac(yearly)}=${tex(T)}`)} ${isInt(T) || plain(T, false) ? "years" : "years"}.`,
    `समय = ${m(`${texFrac(ip)}\\div ${texFrac(yearly)}=${tex(T)}`)} वर्ष।`, `ਸਮਾਂ = ${m(`${texFrac(ip)}\\div ${texFrac(yearly)}=${tex(T)}`)} ਸਾਲ।`));
  lines.push(L(lang, `That is ${durationWords(T, "en")}.`, `यानी ${durationWords(T, "hi")}।`, `ਯਾਨੀ ${durationWords(T, "pa")}।`));
  return { answer: { kind: "years", v: T }, lines };
};

/** QL-014..016: two amounts at two times. */
const twoAmounts = (want: "annual" | "principal" | "rate"): Mode => (c) => {
  const { lang, k } = c;
  const A1 = k.money[0], A2 = k.money[1], d1 = k.dur[0], d2 = k.dur[1];
  if (!A1 || !A2 || !d1 || !d2) return null;
  const t1 = d1.v, t2 = d2.v, gap = sub(t2, t1), rise = sub(A2, A1);
  if (isZero(gap)) return null;
  const J = div(rise, gap);
  const lines = [
    L(lang, "The interest added each year is the same, so the amount rises by the same sum every year.",
      "हर वर्ष जुड़ने वाला ब्याज बराबर है, इसलिए राशि हर वर्ष उतनी ही बढ़ती है।",
      "ਹਰ ਸਾਲ ਜੁੜਨ ਵਾਲਾ ਵਿਆਜ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਰਕਮ ਹਰ ਸਾਲ ਓਨੀ ਹੀ ਵਧਦੀ ਹੈ।"),
    ...lineIf(convLine(lang, d1)), ...lineIf(convLine(lang, d2)),
    L(lang, `From ${y(lang, t1)} to ${y(lang, t2)} (${y(lang, gap)}) the amount rises by ${m(`${tex(A2)}-${tex(A1)}=${tex(rise)}`)}.`,
      `${y(lang, t1)} से ${y(lang, t2)} तक (${y(lang, gap)} में) राशि ${m(`${tex(A2)}-${tex(A1)}=${tex(rise)}`)} बढ़ती है।`,
      `${y(lang, t1)} ਤੋਂ ${y(lang, t2)} ਤੱਕ (${y(lang, gap)} ਵਿੱਚ) ਰਕਮ ${m(`${tex(A2)}-${tex(A1)}=${tex(rise)}`)} ਵਧਦੀ ਹੈ।`),
    L(lang, `Interest for 1 year = ${m(`\\frac{${tex(rise)}}{${tex(gap)}}=${tex(J)}`)}, so ${money(J)}.`,
      `1 वर्ष का ब्याज = ${m(`\\frac{${tex(rise)}}{${tex(gap)}}=${tex(J)}`)}, यानी ${money(J)}।`,
      `1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(rise)}}{${tex(gap)}}=${tex(J)}`)}, ਯਾਨੀ ${money(J)}।`),
  ];
  if (want === "annual") {
    lines.push(L(lang, `So the interest earned in one year is ${money(J)}.`, `अतः एक वर्ष में मिलने वाला ब्याज ${money(J)} है।`, `ਇਸ ਲਈ ਇੱਕ ਸਾਲ ਵਿੱਚ ਮਿਲਣ ਵਾਲਾ ਵਿਆਜ ${money(J)} ਹੈ।`));
    return { answer: { kind: "money", v: J }, lines };
  }
  const I1 = mul(J, t1), P = sub(A1, I1);
  lines.push(L(lang, `Interest in the first ${y(lang, t1)} = ${m(`${tex(J)}\\times ${tex(t1)}=${tex(I1)}`)}.`,
    `पहले ${y(lang, t1)} का ब्याज = ${m(`${tex(J)}\\times ${tex(t1)}=${tex(I1)}`)}।`,
    `ਪਹਿਲੇ ${y(lang, t1)} ਦਾ ਵਿਆਜ = ${m(`${tex(J)}\\times ${tex(t1)}=${tex(I1)}`)}।`));
  lines.push(L(lang, `Principal = amount − interest = ${m(`${tex(A1)}-${tex(I1)}=${tex(P)}`)}, so ${money(P)}.`,
    `मूलधन = कुल राशि − ब्याज = ${m(`${tex(A1)}-${tex(I1)}=${tex(P)}`)}, यानी ${money(P)}।`,
    `ਮੂਲਧਨ = ਕੁੱਲ ਰਕਮ − ਵਿਆਜ = ${m(`${tex(A1)}-${tex(I1)}=${tex(P)}`)}, ਯਾਨੀ ${money(P)}।`));
  if (want === "principal") {
    lines.push(L(lang, `The principal was ${money(P)}.`, `मूलधन ${money(P)} था।`, `ਮੂਲਧਨ ${money(P)} ਸੀ।`));
    return { answer: { kind: "money", v: P }, lines };
  }
  const R = mul(div(J, P), HUNDRED);
  lines.push(L(lang, `Rate = ${m(`\\frac{${tex(J)}}{${tex(P)}}\\times 100=${tex(R)}\\%`)}.`,
    `दर = ${m(`\\frac{${tex(J)}}{${tex(P)}}\\times 100=${tex(R)}\\%`)}।`, `ਦਰ = ${m(`\\frac{${tex(J)}}{${tex(P)}}\\times 100=${tex(R)}\\%`)}।`));
  lines.push(L(lang, `The rate is ${pc(R)} per annum.`, `वार्षिक दर ${pc(R)} है।`, `ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`));
  return { answer: { kind: "pct", v: R }, lines };
};

/** QL-017: rate from the ratio of two amounts (parts method). */
const rateFromAmountRatio: Mode = (c) => {
  const { lang, k } = c;
  const r = k.ratio[0], d1 = k.dur[0], d2 = k.dur[1];
  if (!r || !d1 || !d2) return null;
  const a = r.a, b = r.b, ta = d1.v, tb = d2.v, gap = sub(ta, tb);
  if (isZero(gap) || eq(a, b)) return null;
  const diff = sub(a, b);
  const perYear = div(diff, gap), forTb = mul(perYear, tb), P = sub(b, forTb);
  if (!lt(fr(0), P)) return null;
  const R = mul(div(perYear, P), HUNDRED);
  const lines = [
    L(lang, `Take the two amounts as ${tex(a)} parts and ${tex(b)} parts.`, `दोनों राशियों को ${tex(a)} भाग और ${tex(b)} भाग मानें।`, `ਦੋਵੇਂ ਰਕਮਾਂ ਨੂੰ ${tex(a)} ਹਿੱਸੇ ਅਤੇ ${tex(b)} ਹਿੱਸੇ ਮੰਨੋ।`),
    ...lineIf(convLine(lang, d1)), ...lineIf(convLine(lang, d2)),
    L(lang, `Their difference, ${tex(diff)} ${eq(diff, ONE) ? "part" : "parts"}, is the interest of ${y(lang, gap)}.`,
      `इनका अंतर ${tex(diff)} भाग है, जो ${y(lang, gap)} का ब्याज है।`,
      `ਇਨ੍ਹਾਂ ਦਾ ਫ਼ਰਕ ${tex(diff)} ਹਿੱਸਾ ਹੈ, ਜੋ ${y(lang, gap)} ਦਾ ਵਿਆਜ ਹੈ।`),
    ...(eq(tb, ONE)
      ? [L(lang, `So 1 year's interest = ${m(`\\frac{${tex(diff)}}{${tex(gap)}}=${tex(perYear)}`)} parts.`,
        `इसलिए 1 वर्ष का ब्याज = ${m(`\\frac{${tex(diff)}}{${tex(gap)}}=${tex(perYear)}`)} भाग।`,
        `ਇਸ ਲਈ 1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(diff)}}{${tex(gap)}}=${tex(perYear)}`)} ਹਿੱਸੇ।`)]
      : [L(lang, `So 1 year's interest = ${m(`\\frac{${tex(diff)}}{${tex(gap)}}=${tex(perYear)}`)} parts, and ${y(lang, tb)} give ${m(`${tex(perYear)}\\times ${tex(tb)}=${tex(forTb)}`)} parts.`,
        `इसलिए 1 वर्ष का ब्याज = ${m(`\\frac{${tex(diff)}}{${tex(gap)}}=${tex(perYear)}`)} भाग, और ${y(lang, tb)} का ब्याज ${m(`${tex(perYear)}\\times ${tex(tb)}=${tex(forTb)}`)} भाग।`,
        `ਇਸ ਲਈ 1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(diff)}}{${tex(gap)}}=${tex(perYear)}`)} ਹਿੱਸੇ, ਅਤੇ ${y(lang, tb)} ਦਾ ਵਿਆਜ ${m(`${tex(perYear)}\\times ${tex(tb)}=${tex(forTb)}`)} ਹਿੱਸੇ।`)]),
    L(lang, `Principal = ${m(`${tex(b)}-${tex(forTb)}=${tex(P)}`)} parts.`, `मूलधन = ${m(`${tex(b)}-${tex(forTb)}=${tex(P)}`)} भाग।`, `ਮੂਲਧਨ = ${m(`${tex(b)}-${tex(forTb)}=${tex(P)}`)} ਹਿੱਸੇ।`),
    L(lang, `Rate = ${m(`\\frac{${tex(perYear)}}{${tex(P)}}\\times 100=${tex(R)}\\%`)}.`, `दर = ${m(`\\frac{${tex(perYear)}}{${tex(P)}}\\times 100=${tex(R)}\\%`)}।`, `ਦਰ = ${m(`\\frac{${tex(perYear)}}{${tex(P)}}\\times 100=${tex(R)}\\%`)}।`),
    L(lang, `The rate is ${pc(R)} per annum.`, `वार्षिक दर ${pc(R)} है।`, `ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`),
  ];
  return { answer: { kind: "pct", v: R }, lines };
};

/** QL-018 / QL-019: amount multiple or interest fraction after a time at a rate. */
const multipleOrFraction = (want: "multiple" | "fraction"): Mode => (c) => {
  const { lang, k } = c;
  const R = k.pct[0], d = k.dur[0];
  if (!R || !d) return null;
  const T = d.v, x = mul(R, T), f = div(x, HUNDRED), mult = add(ONE, f);
  const lines = [
    L(lang, "In simple interest the interest is the same percentage of the principal every year, so add the yearly percentages.",
      "साधारण ब्याज में हर वर्ष मूलधन का समान प्रतिशत ब्याज मिलता है, इसलिए वार्षिक प्रतिशतों को जोड़ें।",
      "ਸਧਾਰਣ ਵਿਆਜ ਵਿੱਚ ਹਰ ਸਾਲ ਮੂਲਧਨ ਦਾ ਇੱਕੋ ਪ੍ਰਤੀਸ਼ਤ ਵਿਆਜ ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ ਸਾਲਾਨਾ ਪ੍ਰਤੀਸ਼ਤਾਂ ਨੂੰ ਜੋੜੋ।"),
    ...lineIf(convLine(lang, d)),
    L(lang, `Interest for ${y(lang, T)} = ${m(`${tex(R)}\\times ${tex(T)}=${tex(x)}\\%`)} of the principal.`,
      `${y(lang, T)} का ब्याज = मूलधन का ${m(`${tex(R)}\\times ${tex(T)}=${tex(x)}\\%`)}।`,
      `${y(lang, T)} ਦਾ ਵਿਆਜ = ਮੂਲਧਨ ਦਾ ${m(`${tex(R)}\\times ${tex(T)}=${tex(x)}\\%`)}।`),
    L(lang, `As a fraction: ${m(`\\frac{${tex(x)}}{100}=${texFrac(f)}`)} of the principal.`,
      `भिन्न में: मूलधन का ${m(`\\frac{${tex(x)}}{100}=${texFrac(f)}`)}।`,
      `ਭਿੰਨ ਵਿੱਚ: ਮੂਲਧਨ ਦਾ ${m(`\\frac{${tex(x)}}{100}=${texFrac(f)}`)}।`),
  ];
  if (want === "fraction") {
    lines.push(L(lang, `So the interest is ${fracOf(f)} of the principal.`, `अतः ब्याज मूलधन का ${fracOf(f)} है।`, `ਇਸ ਲਈ ਵਿਆਜ ਮੂਲਧਨ ਦਾ ${fracOf(f)} ਹੈ।`));
    return { answer: { kind: "mult", v: f }, lines };
  }
  lines.push(L(lang, `Amount = principal + interest = ${m(`1+${texFrac(f)}=${texFrac(mult)}`)} times the principal.`,
    `कुल राशि = मूलधन + ब्याज = मूलधन का ${m(`1+${texFrac(f)}=${texFrac(mult)}`)} गुना।`,
    `ਕੁੱਲ ਰਕਮ = ਮੂਲਧਨ + ਵਿਆਜ = ਮੂਲਧਨ ਦਾ ${m(`1+${texFrac(f)}=${texFrac(mult)}`)} ਗੁਣਾ।`));
  return { answer: { kind: "mult", v: mult }, lines };
};

/** QL-020: amount at a second time, given the amount at a first time. */
const amountAtOtherTime: Mode = (c) => {
  const { lang, k } = c;
  const A1 = k.money[0], R = k.pct[0], d1 = k.dur[0], d2 = k.dur[1];
  if (!A1 || !R || !d1 || !d2) return null;
  const p1 = add(HUNDRED, mul(R, d1.v)), p2 = add(HUNDRED, mul(R, d2.v)), one = div(A1, p1), A2 = mul(one, p2);
  const lines = [
    L(lang, "Take the principal as 100 parts. Then the amount after any time is (100 + rate × time) parts.",
      "मूलधन को 100 भाग मानें। तब किसी भी समय के बाद राशि (100 + दर × समय) भाग होगी।",
      "ਮੂਲਧਨ ਨੂੰ 100 ਹਿੱਸੇ ਮੰਨੋ। ਫਿਰ ਕਿਸੇ ਵੀ ਸਮੇਂ ਬਾਅਦ ਰਕਮ (100 + ਦਰ × ਸਮਾਂ) ਹਿੱਸੇ ਹੋਵੇਗੀ।"),
    ...lineIf(convLine(lang, d1)), ...lineIf(convLine(lang, d2)),
    L(lang, `After ${y(lang, d1.v)}: ${m(`100+${tex(R)}\\times ${tex(d1.v)}=${tex(p1)}`)} parts = ${money(A1)}, so 1 part = ${m(`\\frac{${tex(A1)}}{${tex(p1)}}=${tex(one)}`)}.`,
      `${y(lang, d1.v)} बाद: ${m(`100+${tex(R)}\\times ${tex(d1.v)}=${tex(p1)}`)} भाग = ${money(A1)}, इसलिए 1 भाग = ${m(`\\frac{${tex(A1)}}{${tex(p1)}}=${tex(one)}`)}।`,
      `${y(lang, d1.v)} ਬਾਅਦ: ${m(`100+${tex(R)}\\times ${tex(d1.v)}=${tex(p1)}`)} ਹਿੱਸੇ = ${money(A1)}, ਇਸ ਲਈ 1 ਹਿੱਸਾ = ${m(`\\frac{${tex(A1)}}{${tex(p1)}}=${tex(one)}`)}।`),
    L(lang, `After ${y(lang, d2.v)}: ${m(`100+${tex(R)}\\times ${tex(d2.v)}=${tex(p2)}`)} parts = ${m(`${tex(p2)}\\times ${tex(one)}=${tex(A2)}`)}.`,
      `${y(lang, d2.v)} बाद: ${m(`100+${tex(R)}\\times ${tex(d2.v)}=${tex(p2)}`)} भाग = ${m(`${tex(p2)}\\times ${tex(one)}=${tex(A2)}`)}।`,
      `${y(lang, d2.v)} ਬਾਅਦ: ${m(`100+${tex(R)}\\times ${tex(d2.v)}=${tex(p2)}`)} ਹਿੱਸੇ = ${m(`${tex(p2)}\\times ${tex(one)}=${tex(A2)}`)}।`),
    L(lang, `So the amount will be ${money(A2)}.`, `अतः राशि ${money(A2)} होगी।`, `ਇਸ ਲਈ ਰਕਮ ${money(A2)} ਹੋਵੇਗੀ।`),
  ];
  return { answer: { kind: "money", v: A2 }, lines };
};

/** QL-021: unknown time from the ratio of two amounts. */
const unknownTimeFromRatio: Mode = (c) => {
  const { lang, k } = c;
  const r = k.ratio[0], R = k.pct[0], d = k.dur[0];
  if (!r || !R || !d) return null;
  const known = add(HUNDRED, mul(R, d.v)), unit = div(known, r.b), unknownAmt = mul(unit, r.a), interest = sub(unknownAmt, HUNDRED), T = div(interest, R);
  const lines = [
    L(lang, "Take the principal as ₹100. Then the amount after a time is 100 + (rate × time).",
      "मूलधन को ₹100 मानें। तब किसी समय बाद राशि = 100 + (दर × समय) होगी।",
      "ਮੂਲਧਨ ਨੂੰ ₹100 ਮੰਨੋ। ਫਿਰ ਕਿਸੇ ਸਮੇਂ ਬਾਅਦ ਰਕਮ = 100 + (ਦਰ × ਸਮਾਂ) ਹੋਵੇਗੀ।"),
    ...lineIf(convLine(lang, d)),
    L(lang, `Amount after ${y(lang, d.v)} = ${m(`100+${tex(R)}\\times ${tex(d.v)}=${tex(known)}`)}.`,
      `${y(lang, d.v)} बाद राशि = ${m(`100+${tex(R)}\\times ${tex(d.v)}=${tex(known)}`)}।`,
      `${y(lang, d.v)} ਬਾਅਦ ਰਕਮ = ${m(`100+${tex(R)}\\times ${tex(d.v)}=${tex(known)}`)}।`),
    L(lang, `This is ${tex(r.b)} parts of the ratio, so 1 part = ${m(`\\frac{${tex(known)}}{${tex(r.b)}}=${tex(unit)}`)}.`,
      `यह अनुपात के ${tex(r.b)} भाग हैं, इसलिए 1 भाग = ${m(`\\frac{${tex(known)}}{${tex(r.b)}}=${tex(unit)}`)}।`,
      `ਇਹ ਅਨੁਪਾਤ ਦੇ ${tex(r.b)} ਹਿੱਸੇ ਹਨ, ਇਸ ਲਈ 1 ਹਿੱਸਾ = ${m(`\\frac{${tex(known)}}{${tex(r.b)}}=${tex(unit)}`)}।`),
    L(lang, `The other amount = ${m(`${tex(r.a)}\\times ${tex(unit)}=${tex(unknownAmt)}`)}, so its interest = ${m(`${tex(unknownAmt)}-100=${tex(interest)}`)}.`,
      `दूसरी राशि = ${m(`${tex(r.a)}\\times ${tex(unit)}=${tex(unknownAmt)}`)}, इसलिए उसका ब्याज = ${m(`${tex(unknownAmt)}-100=${tex(interest)}`)}।`,
      `ਦੂਜੀ ਰਕਮ = ${m(`${tex(r.a)}\\times ${tex(unit)}=${tex(unknownAmt)}`)}, ਇਸ ਲਈ ਉਸਦਾ ਵਿਆਜ = ${m(`${tex(unknownAmt)}-100=${tex(interest)}`)}।`),
    L(lang, `Time = ${m(`\\frac{${tex(interest)}}{${tex(R)}}=${tex(T)}`)} years, that is ${durationWords(T, "en")}.`,
      `समय = ${m(`\\frac{${tex(interest)}}{${tex(R)}}=${tex(T)}`)} वर्ष, यानी ${durationWords(T, "hi")}।`,
      `ਸਮਾਂ = ${m(`\\frac{${tex(interest)}}{${tex(R)}}=${tex(T)}`)} ਸਾਲ, ਯਾਨੀ ${durationWords(T, "pa")}।`),
  ];
  return { answer: { kind: "years", v: T }, lines };
};

export const MODES_CP001: Readonly<Record<string, Mode>> = Object.freeze({
  "INT-QL-001": interestOrAmount(false),
  "INT-QL-002": interestOrAmount(true),
  "INT-QL-003": principalFromInterest,
  "INT-QL-004": principalFromAmount,
  "INT-QL-005": rateFromPI("interest"),
  "INT-QL-006": rateFromPI("amount"),
  "INT-QL-007": timeFromPI("interest"),
  "INT-QL-008": timeFromPI("amount"),
  "INT-QL-009": interestOtherTime,
  "INT-QL-010": rateFromFraction("amountMultiple"),
  "INT-QL-011": timeFromFraction("amountMultiple"),
  "INT-QL-012": timeFromFraction("interestFraction"),
  "INT-QL-013": rateFromFraction("interestFraction"),
  "INT-QL-014": twoAmounts("annual"),
  "INT-QL-015": twoAmounts("principal"),
  "INT-QL-016": twoAmounts("rate"),
  "INT-QL-017": rateFromAmountRatio,
  "INT-QL-018": multipleOrFraction("multiple"),
  "INT-QL-019": multipleOrFraction("fraction"),
  "INT-QL-020": amountAtOtherTime,
  "INT-QL-021": unknownTimeFromRatio,
});
void F; void absF; void plain; void pct;
export type { Ctx, Out };
