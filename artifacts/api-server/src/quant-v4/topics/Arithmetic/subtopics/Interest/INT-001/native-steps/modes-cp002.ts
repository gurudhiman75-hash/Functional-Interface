import { HUNDRED, L, ONE, absF, add, div, durationWords, eq, fr, inr, isInt, isZero, lt, m, mul, pct, sub, tex, texFrac, type Fr, type Lang } from "./core";
import { lineIf } from "./lib";
import type { Mode } from "./types";

/* Simple interest, CP-002: changing rates, several investments, repayments, borrow-and-lend, day counts. */

const money = (v: Fr) => inr(v);
const pc = (a: Fr) => pct(a);
const yearsWord = (lang: Lang, t: Fr) => L(lang, eq(t, ONE) ? "year" : "years", "वर्ष", "ਸਾਲ");
const yr = (lang: Lang, t: Fr) => `${tex(t)} ${yearsWord(lang, t)}`;
/** Interest of P at R% for T years, with the working as math. */
function si(P: Fr, R: Fr, T: Fr): { I: Fr; math: string } {
  const I = div(mul(mul(P, R), T), HUNDRED);
  const times = eq(T, ONE) ? "" : `\\times ${tex(T)}`;
  return { I, math: `\\frac{${tex(P)}\\times ${tex(R)}${times}}{100}=${tex(I)}` };
}
const SAME_EVERY_YEAR = (lang: Lang) => L(lang,
  "Simple interest is always worked out on the original sum, so each stage can be done on its own.",
  "साधारण ब्याज हमेशा मूलधन पर निकलता है, इसलिए हर चरण का ब्याज अलग-अलग निकाला जा सकता है।",
  "ਸਧਾਰਣ ਵਿਆਜ ਹਮੇਸ਼ਾ ਮੂਲਧਨ ਉੱਤੇ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਪੜਾਅ ਦਾ ਵਿਆਜ ਵੱਖਰਾ ਕੱਢਿਆ ਜਾ ਸਕਦਾ ਹੈ।");
const word = (lang: Lang, en: string, hi: string, pa: string) => L(lang, en, hi, pa);

/** QL-022 / QL-023: two rate stages on one principal. */
const twoStages = (want: "interest" | "amount"): Mode => (c) => {
  const { lang, k } = c;
  const P = k.money[0], R1 = k.pct[0], R2 = k.pct[1], d1 = k.dur[0], d2 = k.dur[1];
  if (!P || !R1 || !R2 || !d1 || !d2) return null;
  const a = si(P, R1, d1.v), b = si(P, R2, d2.v), I = add(a.I, b.I);
  const lines = [
    SAME_EVERY_YEAR(lang),
    L(lang, `First stage (${yr(lang, d1.v)} at ${pc(R1)}): ${m(a.math)}.`, `पहला चरण (${pc(R1)} पर ${yr(lang, d1.v)}): ${m(a.math)}।`, `ਪਹਿਲਾ ਪੜਾਅ (${pc(R1)} ਉੱਤੇ ${yr(lang, d1.v)}): ${m(a.math)}।`),
    L(lang, `Second stage (${yr(lang, d2.v)} at ${pc(R2)}): ${m(b.math)}.`, `दूसरा चरण (${pc(R2)} पर ${yr(lang, d2.v)}): ${m(b.math)}।`, `ਦੂਜਾ ਪੜਾਅ (${pc(R2)} ਉੱਤੇ ${yr(lang, d2.v)}): ${m(b.math)}।`),
    L(lang, `Total interest = ${m(`${tex(a.I)}+${tex(b.I)}=${tex(I)}`)}.`, `कुल ब्याज = ${m(`${tex(a.I)}+${tex(b.I)}=${tex(I)}`)}।`, `ਕੁੱਲ ਵਿਆਜ = ${m(`${tex(a.I)}+${tex(b.I)}=${tex(I)}`)}।`),
  ];
  if (want === "interest") {
    lines.push(L(lang, `The total simple interest is ${money(I)}.`, `कुल साधारण ब्याज ${money(I)} है।`, `ਕੁੱਲ ਸਧਾਰਣ ਵਿਆਜ ${money(I)} ਹੈ।`));
    return { answer: { kind: "money", v: I }, lines };
  }
  const A = add(P, I);
  lines.push(L(lang, `Final amount = principal + interest = ${m(`${tex(P)}+${tex(I)}=${tex(A)}`)}.`, `अंतिम राशि = मूलधन + ब्याज = ${m(`${tex(P)}+${tex(I)}=${tex(A)}`)}।`, `ਅੰਤਿਮ ਰਕਮ = ਮੂਲਧਨ + ਵਿਆਜ = ${m(`${tex(P)}+${tex(I)}=${tex(A)}`)}।`));
  lines.push(L(lang, `The final amount is ${money(A)}.`, `अंतिम राशि ${money(A)} है।`, `ਅੰਤਿਮ ਰਕਮ ${money(A)} ਹੈ।`));
  return { answer: { kind: "money", v: A }, lines };
};

/** QL-024: unknown principal from total interest over two stages. */
const principalFromStages: Mode = (c) => {
  const { lang, k } = c;
  const I = k.money[0], R1 = k.pct[0], R2 = k.pct[1], d1 = k.dur[0], d2 = k.dur[1];
  if (!I || !R1 || !R2 || !d1 || !d2) return null;
  const x1 = mul(R1, d1.v), x2 = mul(R2, d2.v), x = add(x1, x2), one = div(I, x), P = mul(one, HUNDRED);
  const lines = [
    L(lang, "Write each stage's interest as a percentage of the principal: rate × time.", "हर चरण का ब्याज मूलधन के प्रतिशत के रूप में लिखें: दर × समय।", "ਹਰ ਪੜਾਅ ਦਾ ਵਿਆਜ ਮੂਲਧਨ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਲਿਖੋ: ਦਰ × ਸਮਾਂ।"),
    L(lang, `Stage 1: ${m(`${tex(R1)}\\times ${tex(d1.v)}=${tex(x1)}\\%`)}. Stage 2: ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(x2)}\\%`)}. Together ${m(`${tex(x)}\\%`)} of the principal.`,
      `चरण 1: ${m(`${tex(R1)}\\times ${tex(d1.v)}=${tex(x1)}\\%`)}। चरण 2: ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(x2)}\\%`)}। कुल मिलाकर मूलधन का ${m(`${tex(x)}\\%`)}।`,
      `ਪੜਾਅ 1: ${m(`${tex(R1)}\\times ${tex(d1.v)}=${tex(x1)}\\%`)}। ਪੜਾਅ 2: ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(x2)}\\%`)}। ਕੁੱਲ ਮਿਲਾ ਕੇ ਮੂਲਧਨ ਦਾ ${m(`${tex(x)}\\%`)}।`),
    L(lang, `${tex(x)}% of the principal = ${money(I)}, so 1% = ${m(`\\frac{${tex(I)}}{${tex(x)}}=${tex(one)}`)}.`,
      `मूलधन का ${tex(x)}% = ${money(I)}, इसलिए 1% = ${m(`\\frac{${tex(I)}}{${tex(x)}}=${tex(one)}`)}।`,
      `ਮੂਲਧਨ ਦਾ ${tex(x)}% = ${money(I)}, ਇਸ ਲਈ 1% = ${m(`\\frac{${tex(I)}}{${tex(x)}}=${tex(one)}`)}।`),
    L(lang, `Principal = 100% = ${m(`${tex(one)}\\times 100=${tex(P)}`)}, so ${money(P)}.`, `मूलधन = 100% = ${m(`${tex(one)}\\times 100=${tex(P)}`)}, यानी ${money(P)}।`, `ਮੂਲਧਨ = 100% = ${m(`${tex(one)}\\times 100=${tex(P)}`)}, ਯਾਨੀ ${money(P)}।`),
  ];
  return { answer: { kind: "money", v: P }, lines };
};

/** QL-025 / QL-026: second stage unknown (rate or time); the first stage is known. */
const unknownSecondStage = (want: "rate" | "time"): Mode => (c) => {
  const { lang, k } = c;
  const P = k.money[0], I = k.money[1], R1 = k.pct[0], d1 = k.dur[0];
  if (!P || !I || !R1 || !d1) return null;
  const a = si(P, R1, d1.v), rest = sub(I, a.I);
  if (want === "rate") {
    const d2 = k.dur[1];
    if (!d2) return null;
    const yearly = div(rest, d2.v), R2 = mul(div(yearly, P), HUNDRED);
    const lines = [
      SAME_EVERY_YEAR(lang),
      L(lang, `First stage (${yr(lang, d1.v)} at ${pc(R1)}): ${m(a.math)}.`, `पहला चरण (${pc(R1)} पर ${yr(lang, d1.v)}): ${m(a.math)}।`, `ਪਹਿਲਾ ਪੜਾਅ (${pc(R1)} ਉੱਤੇ ${yr(lang, d1.v)}): ${m(a.math)}।`),
      L(lang, `Interest left for the second stage = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}.`, `दूसरे चरण का ब्याज = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}।`, `ਦੂਜੇ ਪੜਾਅ ਦਾ ਵਿਆਜ = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}।`),
      L(lang, `For 1 year: ${m(`\\frac{${tex(rest)}}{${tex(d2.v)}}=${tex(yearly)}`)}.`, `1 वर्ष का ब्याज: ${m(`\\frac{${tex(rest)}}{${tex(d2.v)}}=${tex(yearly)}`)}।`, `1 ਸਾਲ ਦਾ ਵਿਆਜ: ${m(`\\frac{${tex(rest)}}{${tex(d2.v)}}=${tex(yearly)}`)}।`),
      L(lang, `Rate = ${m(`\\frac{${tex(yearly)}}{${tex(P)}}\\times 100=${tex(R2)}\\%`)}.`, `दर = ${m(`\\frac{${tex(yearly)}}{${tex(P)}}\\times 100=${tex(R2)}\\%`)}।`, `ਦਰ = ${m(`\\frac{${tex(yearly)}}{${tex(P)}}\\times 100=${tex(R2)}\\%`)}।`),
      L(lang, `The second rate is ${pc(R2)} per annum.`, `दूसरी दर ${pc(R2)} वार्षिक है।`, `ਦੂਜੀ ਦਰ ${pc(R2)} ਸਾਲਾਨਾ ਹੈ।`),
    ];
    return { answer: { kind: "pct", v: R2 }, lines };
  }
  const R2 = k.pct[1];
  if (!R2) return null;
  const yearly = div(mul(P, R2), HUNDRED), T = div(rest, yearly);
  const lines = [
    SAME_EVERY_YEAR(lang),
    L(lang, `First stage (${yr(lang, d1.v)} at ${pc(R1)}): ${m(a.math)}.`, `पहला चरण (${pc(R1)} पर ${yr(lang, d1.v)}): ${m(a.math)}।`, `ਪਹਿਲਾ ਪੜਾਅ (${pc(R1)} ਉੱਤੇ ${yr(lang, d1.v)}): ${m(a.math)}।`),
    L(lang, `Interest left for the second stage = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}.`, `दूसरे चरण का ब्याज = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}।`, `ਦੂਜੇ ਪੜਾਅ ਦਾ ਵਿਆਜ = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}।`),
    L(lang, `Interest for 1 year at ${pc(R2)} = ${m(`\\frac{${tex(P)}\\times ${tex(R2)}}{100}=${tex(yearly)}`)}.`, `${pc(R2)} पर 1 वर्ष का ब्याज = ${m(`\\frac{${tex(P)}\\times ${tex(R2)}}{100}=${tex(yearly)}`)}।`, `${pc(R2)} ਉੱਤੇ 1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(P)}\\times ${tex(R2)}}{100}=${tex(yearly)}`)}।`),
    L(lang, `Time = ${m(`\\frac{${tex(rest)}}{${tex(yearly)}}=${tex(T)}`)} ${yearsWord(lang, T)}.`, `समय = ${m(`\\frac{${tex(rest)}}{${tex(yearly)}}=${tex(T)}`)} ${yearsWord(lang, T)}।`, `ਸਮਾਂ = ${m(`\\frac{${tex(rest)}}{${tex(yearly)}}=${tex(T)}`)} ${yearsWord(lang, T)}।`),
  ];
  return { answer: { kind: "years", v: T }, lines };
};

/** QL-027: two plans on the same principal, difference of interest. */
const planDifference: Mode = (c) => {
  const { lang, k } = c;
  const P = k.money[0];
  if (!P || k.pct.length < 3 || k.dur.length < 3) return null;
  const [R1, R2, R3] = [k.pct[0]!, k.pct[1]!, k.pct[2]!], [d1, d2, d3] = [k.dur[0]!, k.dur[1]!, k.dur[2]!];
  const a = si(P, R1, d1.v), b = si(P, R2, d2.v), B = si(P, R3, d3.v), A = add(a.I, b.I), diff = sub(A, B.I);
  const lines = [
    L(lang, "Work out each plan's total interest on the same principal, then subtract.", "दोनों योजनाओं का कुल ब्याज एक ही मूलधन पर निकालें, फिर घटाएँ।", "ਦੋਵੇਂ ਯੋਜਨਾਵਾਂ ਦਾ ਕੁੱਲ ਵਿਆਜ ਇੱਕੋ ਮੂਲਧਨ ਉੱਤੇ ਕੱਢੋ, ਫਿਰ ਘਟਾਓ।"),
    L(lang, `Plan A: ${m(a.math)} and ${m(b.math)}, together ${money(A)}.`, `योजना A: ${m(a.math)} और ${m(b.math)}, कुल ${money(A)}।`, `ਯੋਜਨਾ A: ${m(a.math)} ਅਤੇ ${m(b.math)}, ਕੁੱਲ ${money(A)}।`),
    L(lang, `Plan B: ${m(B.math)}, so ${money(B.I)}.`, `योजना B: ${m(B.math)}, यानी ${money(B.I)}।`, `ਯੋਜਨਾ B: ${m(B.math)}, ਯਾਨੀ ${money(B.I)}।`),
    L(lang, `Plan A's interest exceeds Plan B's by ${m(`${tex(A)}-${tex(B.I)}=${tex(diff)}`)}.`, `योजना A का ब्याज योजना B से ${m(`${tex(A)}-${tex(B.I)}=${tex(diff)}`)} अधिक है।`, `ਯੋਜਨਾ A ਦਾ ਵਿਆਜ ਯੋਜਨਾ B ਨਾਲੋਂ ${m(`${tex(A)}-${tex(B.I)}=${tex(diff)}`)} ਵੱਧ ਹੈ।`),
    L(lang, `The difference is ${money(diff)}.`, `अंतर ${money(diff)} है।`, `ਫ਼ਰਕ ${money(diff)} ਹੈ।`),
  ];
  return { answer: { kind: "money", v: diff }, lines };
};

/** QL-028: two separate investments, combined interest. */
const combinedInterest: Mode = (c) => {
  const { lang, k } = c;
  const P1 = k.money[0], P2 = k.money[1], R1 = k.pct[0], R2 = k.pct[1], d1 = k.dur[0], d2 = k.dur[1];
  if (!P1 || !P2 || !R1 || !R2 || !d1 || !d2) return null;
  const a = si(P1, R1, d1.v), b = si(P2, R2, d2.v), I = add(a.I, b.I);
  const lines = [
    L(lang, "The two investments earn interest separately. Work each one out and add.", "दोनों निवेशों पर ब्याज अलग-अलग लगता है। हर एक का ब्याज निकालकर जोड़ें।", "ਦੋਵੇਂ ਨਿਵੇਸ਼ਾਂ ਉੱਤੇ ਵਿਆਜ ਵੱਖ-ਵੱਖ ਲੱਗਦਾ ਹੈ। ਹਰ ਇੱਕ ਦਾ ਵਿਆਜ ਕੱਢ ਕੇ ਜੋੜੋ।"),
    L(lang, `${money(P1)} at ${pc(R1)} for ${yr(lang, d1.v)}: ${m(a.math)}.`, `${money(P1)} पर ${pc(R1)}, ${yr(lang, d1.v)}: ${m(a.math)}।`, `${money(P1)} ਉੱਤੇ ${pc(R1)}, ${yr(lang, d1.v)}: ${m(a.math)}।`),
    L(lang, `${money(P2)} at ${pc(R2)} for ${yr(lang, d2.v)}: ${m(b.math)}.`, `${money(P2)} पर ${pc(R2)}, ${yr(lang, d2.v)}: ${m(b.math)}।`, `${money(P2)} ਉੱਤੇ ${pc(R2)}, ${yr(lang, d2.v)}: ${m(b.math)}।`),
    L(lang, `Combined interest = ${m(`${tex(a.I)}+${tex(b.I)}=${tex(I)}`)}, so ${money(I)}.`, `कुल ब्याज = ${m(`${tex(a.I)}+${tex(b.I)}=${tex(I)}`)}, यानी ${money(I)}।`, `ਕੁੱਲ ਵਿਆਜ = ${m(`${tex(a.I)}+${tex(b.I)}=${tex(I)}`)}, ਯਾਨੀ ${money(I)}।`),
  ];
  return { answer: { kind: "money", v: I }, lines };
};

/** QL-029..032: two investments, combined interest known, one thing unknown. */
const combinedUnknown = (want: "principal" | "rate" | "time" | "commonRate"): Mode => (c) => {
  const { lang, k } = c;
  const lead = L(lang, "The two investments earn interest separately; the combined interest is their sum.",
    "दोनों निवेशों का ब्याज अलग-अलग लगता है; कुल ब्याज दोनों का योग है।", "ਦੋਵੇਂ ਨਿਵੇਸ਼ਾਂ ਦਾ ਵਿਆਜ ਵੱਖ-ਵੱਖ ਲੱਗਦਾ ਹੈ; ਕੁੱਲ ਵਿਆਜ ਦੋਵਾਂ ਦਾ ਜੋੜ ਹੈ।");
  if (want === "principal") {
    const P1 = k.money[0], I = k.money[1], R1 = k.pct[0], R2 = k.pct[1], d1 = k.dur[0], d2 = k.dur[1];
    if (!P1 || !I || !R1 || !R2 || !d1 || !d2) return null;
    const a = si(P1, R1, d1.v), rest = sub(I, a.I), yearly = div(mul(R2, d2.v), HUNDRED), P2 = div(rest, yearly);
    return { answer: { kind: "money", v: P2 }, lines: [lead,
      L(lang, `Known part: ${money(P1)} at ${pc(R1)} for ${yr(lang, d1.v)}: ${m(a.math)}.`, `ज्ञात भाग: ${money(P1)} पर ${pc(R1)}, ${yr(lang, d1.v)}: ${m(a.math)}।`, `ਜਾਣਿਆ ਹਿੱਸਾ: ${money(P1)} ਉੱਤੇ ${pc(R1)}, ${yr(lang, d1.v)}: ${m(a.math)}।`),
      L(lang, `Interest from the second amount = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}.`, `दूसरी राशि से ब्याज = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}।`, `ਦੂਜੀ ਰਕਮ ਤੋਂ ਵਿਆਜ = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}।`),
      L(lang, `That interest is ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(mul(R2, d2.v))}\\%`)} of the second amount.`, `यह ब्याज दूसरी राशि का ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(mul(R2, d2.v))}\\%`)} है।`, `ਇਹ ਵਿਆਜ ਦੂਜੀ ਰਕਮ ਦਾ ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(mul(R2, d2.v))}\\%`)} ਹੈ।`),
      L(lang, `Second amount = ${m(`\\frac{${tex(rest)}\\times 100}{${tex(mul(R2, d2.v))}}=${tex(P2)}`)}, so ${money(P2)}.`, `दूसरी राशि = ${m(`\\frac{${tex(rest)}\\times 100}{${tex(mul(R2, d2.v))}}=${tex(P2)}`)}, यानी ${money(P2)}।`, `ਦੂਜੀ ਰਕਮ = ${m(`\\frac{${tex(rest)}\\times 100}{${tex(mul(R2, d2.v))}}=${tex(P2)}`)}, ਯਾਨੀ ${money(P2)}।`)] };
  }
  if (want === "rate") {
    const P1 = k.money[0], P2 = k.money[1], I = k.money[2], R1 = k.pct[0], d1 = k.dur[0], d2 = k.dur[1];
    if (!P1 || !P2 || !I || !R1 || !d1 || !d2) return null;
    const a = si(P1, R1, d1.v), rest = sub(I, a.I), yearly = div(rest, d2.v), R2 = mul(div(yearly, P2), HUNDRED);
    return { answer: { kind: "pct", v: R2 }, lines: [lead,
      L(lang, `Known part: ${money(P1)} at ${pc(R1)} for ${yr(lang, d1.v)}: ${m(a.math)}.`, `ज्ञात भाग: ${money(P1)} पर ${pc(R1)}, ${yr(lang, d1.v)}: ${m(a.math)}।`, `ਜਾਣਿਆ ਹਿੱਸਾ: ${money(P1)} ਉੱਤੇ ${pc(R1)}, ${yr(lang, d1.v)}: ${m(a.math)}।`),
      L(lang, `Interest from ${money(P2)} = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)} in ${yr(lang, d2.v)}, so ${m(`\\frac{${tex(rest)}}{${tex(d2.v)}}=${tex(yearly)}`)} a year.`,
        `${money(P2)} से ब्याज = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}, ${yr(lang, d2.v)} में; यानी 1 वर्ष में ${m(`\\frac{${tex(rest)}}{${tex(d2.v)}}=${tex(yearly)}`)}।`,
        `${money(P2)} ਤੋਂ ਵਿਆਜ = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}, ${yr(lang, d2.v)} ਵਿੱਚ; ਯਾਨੀ 1 ਸਾਲ ਵਿੱਚ ${m(`\\frac{${tex(rest)}}{${tex(d2.v)}}=${tex(yearly)}`)}।`),
      L(lang, `Rate = ${m(`\\frac{${tex(yearly)}}{${tex(P2)}}\\times 100=${tex(R2)}\\%`)}.`, `दर = ${m(`\\frac{${tex(yearly)}}{${tex(P2)}}\\times 100=${tex(R2)}\\%`)}।`, `ਦਰ = ${m(`\\frac{${tex(yearly)}}{${tex(P2)}}\\times 100=${tex(R2)}\\%`)}।`),
      L(lang, `The unknown rate is ${pc(R2)} per annum.`, `अज्ञात दर ${pc(R2)} वार्षिक है।`, `ਅਣਜਾਣ ਦਰ ${pc(R2)} ਸਾਲਾਨਾ ਹੈ।`)] };
  }
  if (want === "time") {
    const P1 = k.money[0], P2 = k.money[1], I = k.money[2], R1 = k.pct[0], R2 = k.pct[1], d1 = k.dur[0];
    if (!P1 || !P2 || !I || !R1 || !R2 || !d1) return null;
    const a = si(P1, R1, d1.v), rest = sub(I, a.I), yearly = div(mul(P2, R2), HUNDRED), T = div(rest, yearly);
    return { answer: { kind: "years", v: T }, lines: [lead,
      L(lang, `Known part: ${money(P1)} at ${pc(R1)} for ${yr(lang, d1.v)}: ${m(a.math)}.`, `ज्ञात भाग: ${money(P1)} पर ${pc(R1)}, ${yr(lang, d1.v)}: ${m(a.math)}।`, `ਜਾਣਿਆ ਹਿੱਸਾ: ${money(P1)} ਉੱਤੇ ${pc(R1)}, ${yr(lang, d1.v)}: ${m(a.math)}।`),
      L(lang, `Interest from ${money(P2)} = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}.`, `${money(P2)} से ब्याज = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}।`, `${money(P2)} ਤੋਂ ਵਿਆਜ = ${m(`${tex(I)}-${tex(a.I)}=${tex(rest)}`)}।`),
      L(lang, `Its interest for 1 year at ${pc(R2)} = ${m(`\\frac{${tex(P2)}\\times ${tex(R2)}}{100}=${tex(yearly)}`)}.`, `${pc(R2)} पर इसका 1 वर्ष का ब्याज = ${m(`\\frac{${tex(P2)}\\times ${tex(R2)}}{100}=${tex(yearly)}`)}।`, `${pc(R2)} ਉੱਤੇ ਇਸਦਾ 1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(P2)}\\times ${tex(R2)}}{100}=${tex(yearly)}`)}।`),
      L(lang, `Time = ${m(`\\frac{${tex(rest)}}{${tex(yearly)}}=${tex(T)}`)} ${yearsWord(lang, T)}.`, `समय = ${m(`\\frac{${tex(rest)}}{${tex(yearly)}}=${tex(T)}`)} ${yearsWord(lang, T)}।`, `ਸਮਾਂ = ${m(`\\frac{${tex(rest)}}{${tex(yearly)}}=${tex(T)}`)} ${yearsWord(lang, T)}।`)] };
  }
  // same unknown rate on both
  const P1 = k.money[0], P2 = k.money[1], I = k.money[2], d1 = k.dur[0], d2 = k.dur[1];
  if (!P1 || !P2 || !I || !d1 || !d2) return null;
  const w1 = mul(P1, d1.v), w2 = mul(P2, d2.v), w = add(w1, w2), R = div(mul(I, HUNDRED), w);
  return { answer: { kind: "pct", v: R }, lines: [
    L(lang, "The rate is the same for both, so add up 'amount × time' for each and use the one rate.", "दोनों पर दर समान है, इसलिए हर निवेश का 'राशि × समय' जोड़ें और एक ही दर का उपयोग करें।", "ਦੋਵਾਂ ਉੱਤੇ ਦਰ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਹਰ ਨਿਵੇਸ਼ ਦਾ 'ਰਕਮ × ਸਮਾਂ' ਜੋੜੋ ਅਤੇ ਇੱਕੋ ਦਰ ਵਰਤੋ।"),
    L(lang, `${m(`${tex(P1)}\\times ${tex(d1.v)}=${tex(w1)}`)} and ${m(`${tex(P2)}\\times ${tex(d2.v)}=${tex(w2)}`)}, together ${m(tex(w))} (rupee-years).`, `${m(`${tex(P1)}\\times ${tex(d1.v)}=${tex(w1)}`)} और ${m(`${tex(P2)}\\times ${tex(d2.v)}=${tex(w2)}`)}, कुल ${m(tex(w))} (रुपया-वर्ष)।`, `${m(`${tex(P1)}\\times ${tex(d1.v)}=${tex(w1)}`)} ਅਤੇ ${m(`${tex(P2)}\\times ${tex(d2.v)}=${tex(w2)}`)}, ਕੁੱਲ ${m(tex(w))} (ਰੁਪਏ-ਸਾਲ)।`),
    L(lang, `Rate = ${m(`\\frac{${tex(I)}\\times 100}{${tex(w)}}=${tex(R)}\\%`)}.`, `दर = ${m(`\\frac{${tex(I)}\\times 100}{${tex(w)}}=${tex(R)}\\%`)}।`, `ਦਰ = ${m(`\\frac{${tex(I)}\\times 100}{${tex(w)}}=${tex(R)}\\%`)}।`),
    L(lang, `The common rate is ${pc(R)} per annum.`, `समान दर ${pc(R)} वार्षिक है।`, `ਸਾਂਝੀ ਦਰ ${pc(R)} ਸਾਲਾਨਾ ਹੈ।`)] };
};

/** QL-033: split a sum into two parts earning at different rate-time products. */
const splitByInterest: Mode = (c) => {
  const { lang, k } = c;
  const S = k.money[0], I = k.money[1], R1 = k.pct[0], R2 = k.pct[1], d1 = k.dur[0], d2 = k.dur[1];
  if (!S || !I || !R1 || !R2 || !d1 || !d2) return null;
  const x1 = mul(R1, d1.v), x2 = mul(R2, d2.v), allSecond = div(mul(S, x2), HUNDRED), extra = sub(I, allSecond), gain = sub(x1, x2);
  if (isZero(gain)) return null;
  const first = div(mul(extra, HUNDRED), gain);
  const lines = [
    L(lang, `The first part earns ${m(`${tex(R1)}\\times ${tex(d1.v)}=${tex(x1)}\\%`)} and the second part ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(x2)}\\%`)} of itself.`,
      `पहला भाग अपना ${m(`${tex(R1)}\\times ${tex(d1.v)}=${tex(x1)}\\%`)} और दूसरा भाग अपना ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(x2)}\\%`)} ब्याज देता है।`,
      `ਪਹਿਲਾ ਹਿੱਸਾ ਆਪਣਾ ${m(`${tex(R1)}\\times ${tex(d1.v)}=${tex(x1)}\\%`)} ਅਤੇ ਦੂਜਾ ਹਿੱਸਾ ਆਪਣਾ ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(x2)}\\%`)} ਵਿਆਜ ਦਿੰਦਾ ਹੈ।`),
    L(lang, `If the whole ${money(S)} earned the second rate, interest would be ${m(`${tex(S)}\\times \\frac{${tex(x2)}}{100}=${tex(allSecond)}`)}.`,
      `यदि पूरा ${money(S)} दूसरी दर पर लगता, तो ब्याज ${m(`${tex(S)}\\times \\frac{${tex(x2)}}{100}=${tex(allSecond)}`)} होता।`,
      `ਜੇ ਪੂਰਾ ${money(S)} ਦੂਜੀ ਦਰ ਉੱਤੇ ਲੱਗਦਾ, ਤਾਂ ਵਿਆਜ ${m(`${tex(S)}\\times \\frac{${tex(x2)}}{100}=${tex(allSecond)}`)} ਹੁੰਦਾ।`),
    L(lang, `The real interest is ${money(I)}, which is ${m(`${tex(I)}-${tex(allSecond)}=${tex(extra)}`)} more.`, `असली ब्याज ${money(I)} है, यानी ${m(`${tex(I)}-${tex(allSecond)}=${tex(extra)}`)} अधिक।`, `ਅਸਲੀ ਵਿਆਜ ${money(I)} ਹੈ, ਯਾਨੀ ${m(`${tex(I)}-${tex(allSecond)}=${tex(extra)}`)} ਵੱਧ।`),
    L(lang, `Each rupee in the first part earns ${m(`${tex(x1)}-${tex(x2)}=${tex(gain)}\\%`)} more, so first part = ${m(`\\frac{${tex(extra)}\\times 100}{${tex(gain)}}=${tex(first)}`)}.`,
      `पहले भाग का हर रुपया ${m(`${tex(x1)}-${tex(x2)}=${tex(gain)}\\%`)} अधिक ब्याज देता है, इसलिए पहला भाग = ${m(`\\frac{${tex(extra)}\\times 100}{${tex(gain)}}=${tex(first)}`)}।`,
      `ਪਹਿਲੇ ਹਿੱਸੇ ਦਾ ਹਰ ਰੁਪਿਆ ${m(`${tex(x1)}-${tex(x2)}=${tex(gain)}\\%`)} ਵੱਧ ਵਿਆਜ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾ ਹਿੱਸਾ = ${m(`\\frac{${tex(extra)}\\times 100}{${tex(gain)}}=${tex(first)}`)}।`),
    L(lang, `The first deposit was ${money(first)}.`, `पहली जमा राशि ${money(first)} थी।`, `ਪਹਿਲੀ ਜਮ੍ਹਾਂ ਰਕਮ ${money(first)} ਸੀ।`),
  ];
  return { answer: { kind: "money", v: first }, lines };
};

/** QL-034: split by alligation on rate. */
const splitRatio: Mode = (c) => {
  const { lang, k } = c;
  const S = k.money[0], I = k.money[1], R1 = k.pct[0], R2 = k.pct[1];
  if (!S || !I || !R1 || !R2) return null;
  const T = k.dur[0]?.v ?? ONE, perYear = div(I, T), avg = mul(div(perYear, S), HUNDRED), p = sub(R2, avg), q = sub(avg, R1);
  if (!lt(fr(0), p) || !lt(fr(0), q)) return null;
  const g = gcdF(p, q);
  const rateLine = eq(T, ONE)
    ? L(lang, `Overall rate for 1 year = ${m(`\\frac{${tex(I)}}{${tex(S)}}\\times 100=${tex(avg)}\\%`)}.`, `1 वर्ष की औसत दर = ${m(`\\frac{${tex(I)}}{${tex(S)}}\\times 100=${tex(avg)}\\%`)}।`, `1 ਸਾਲ ਦੀ ਔਸਤ ਦਰ = ${m(`\\frac{${tex(I)}}{${tex(S)}}\\times 100=${tex(avg)}\\%`)}।`)
    : L(lang, `Interest for 1 year = ${m(`\\frac{${tex(I)}}{${tex(T)}}=${tex(perYear)}`)}, so the overall rate = ${m(`\\frac{${tex(perYear)}}{${tex(S)}}\\times 100=${tex(avg)}\\%`)}.`, `1 वर्ष का ब्याज = ${m(`\\frac{${tex(I)}}{${tex(T)}}=${tex(perYear)}`)}, इसलिए औसत दर = ${m(`\\frac{${tex(perYear)}}{${tex(S)}}\\times 100=${tex(avg)}\\%`)}।`, `1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(I)}}{${tex(T)}}=${tex(perYear)}`)}, ਇਸ ਲਈ ਔਸਤ ਦਰ = ${m(`\\frac{${tex(perYear)}}{${tex(S)}}\\times 100=${tex(avg)}\\%`)}।`);
  return { answer: { kind: "ratio", a: p, b: q }, lines: [
    rateLine,
    L(lang, `This lies between ${pc(R1)} and ${pc(R2)}. Distance from ${pc(R2)}: ${m(`${tex(R2)}-${tex(avg)}=${tex(p)}`)}; from ${pc(R1)}: ${m(`${tex(avg)}-${tex(R1)}=${tex(q)}`)}.`,
      `यह ${pc(R1)} और ${pc(R2)} के बीच है। ${pc(R2)} से दूरी: ${m(`${tex(R2)}-${tex(avg)}=${tex(p)}`)}; ${pc(R1)} से दूरी: ${m(`${tex(avg)}-${tex(R1)}=${tex(q)}`)}।`,
      `ਇਹ ${pc(R1)} ਅਤੇ ${pc(R2)} ਦੇ ਵਿਚਕਾਰ ਹੈ। ${pc(R2)} ਤੋਂ ਦੂਰੀ: ${m(`${tex(R2)}-${tex(avg)}=${tex(p)}`)}; ${pc(R1)} ਤੋਂ ਦੂਰੀ: ${m(`${tex(avg)}-${tex(R1)}=${tex(q)}`)}।`),
    eq(g, ONE)
      ? L(lang, `The parts are in the ratio of these distances: first : second = ${m(`${tex(p)}:${tex(q)}`)}.`,
        `भाग इन दूरियों के अनुपात में हैं: पहला : दूसरा = ${m(`${tex(p)}:${tex(q)}`)}।`,
        `ਹਿੱਸੇ ਇਨ੍ਹਾਂ ਦੂਰੀਆਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ: ਪਹਿਲਾ : ਦੂਜਾ = ${m(`${tex(p)}:${tex(q)}`)}।`)
      : L(lang, `The parts are in the ratio of these distances: first : second = ${m(`${tex(p)}:${tex(q)}`)}, which is ${m(`${tex(div(p, g))}:${tex(div(q, g))}`)}.`,
        `भाग इन दूरियों के अनुपात में हैं: पहला : दूसरा = ${m(`${tex(p)}:${tex(q)}`)}, यानी ${m(`${tex(div(p, g))}:${tex(div(q, g))}`)}।`,
        `ਹਿੱਸੇ ਇਨ੍ਹਾਂ ਦੂਰੀਆਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ: ਪਹਿਲਾ : ਦੂਜਾ = ${m(`${tex(p)}:${tex(q)}`)}, ਯਾਨੀ ${m(`${tex(div(p, g))}:${tex(div(q, g))}`)}।`),
  ] };
};
/** gcd of two decimals expressed as a fraction (both scaled to integers). */
function gcdF(a: Fr, b: Fr): Fr {
  const den = a.d * b.d;
  let x = a.n * (den / a.d), y = b.n * (den / b.d);
  while (y) [x, y] = [y, x % y];
  return fr(x < 0n ? -x : x, den);
}

/** QL-035..038: two investments earning equal interest. */
const equalInterest = (want: "principal2" | "rate2" | "time2" | "ratio"): Mode => (c) => {
  const { lang, k } = c;
  const lead = L(lang, "The two investments earn the same interest, so the first one's interest is also the second one's.", "दोनों निवेशों का ब्याज बराबर है, इसलिए पहले निवेश का ब्याज ही दूसरे का भी है।", "ਦੋਵੇਂ ਨਿਵੇਸ਼ਾਂ ਦਾ ਵਿਆਜ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਪਹਿਲੇ ਨਿਵੇਸ਼ ਦਾ ਵਿਆਜ ਹੀ ਦੂਜੇ ਦਾ ਵੀ ਹੈ।");
  if (want === "ratio") {
    const R1 = k.pct[0], R2 = k.pct[1], d1 = k.dur[0], d2 = k.dur[1];
    if (!R1 || !R2 || !d1 || !d2) return null;
    const x1 = mul(R1, d1.v), x2 = mul(R2, d2.v);
    return { answer: { kind: "ratio", a: x2, b: x1 }, lines: [
      L(lang, "Equal interest means (principal × rate × time) is equal, so the principals are in the inverse ratio of (rate × time).", "ब्याज बराबर है, इसलिए (मूलधन × दर × समय) बराबर है; अतः मूलधन (दर × समय) के उलटे अनुपात में हैं।", "ਵਿਆਜ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ (ਮੂਲਧਨ × ਦਰ × ਸਮਾਂ) ਬਰਾਬਰ ਹੈ; ਇਸ ਲਈ ਮੂਲਧਨ (ਦਰ × ਸਮਾਂ) ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ।"),
      L(lang, `First: ${m(`${tex(R1)}\\times ${tex(d1.v)}=${tex(x1)}`)}. Second: ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(x2)}`)}.`, `पहला: ${m(`${tex(R1)}\\times ${tex(d1.v)}=${tex(x1)}`)}। दूसरा: ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(x2)}`)}।`, `ਪਹਿਲਾ: ${m(`${tex(R1)}\\times ${tex(d1.v)}=${tex(x1)}`)}। ਦੂਜਾ: ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(x2)}`)}।`),
      L(lang, `First principal : second principal = ${m(`${tex(x2)}:${tex(x1)}`)}, which is ${m(`${tex(div(x2, gcdF(x1, x2)))}:${tex(div(x1, gcdF(x1, x2)))}`)}.`, `पहला मूलधन : दूसरा मूलधन = ${m(`${tex(x2)}:${tex(x1)}`)}, यानी ${m(`${tex(div(x2, gcdF(x1, x2)))}:${tex(div(x1, gcdF(x1, x2)))}`)}।`, `ਪਹਿਲਾ ਮੂਲਧਨ : ਦੂਜਾ ਮੂਲਧਨ = ${m(`${tex(x2)}:${tex(x1)}`)}, ਯਾਨੀ ${m(`${tex(div(x2, gcdF(x1, x2)))}:${tex(div(x1, gcdF(x1, x2)))}`)}।`),
    ] };
  }
  if (want === "principal2") {
    const P1 = k.money[0], R1 = k.pct[0], R2 = k.pct[1], d1 = k.dur[0], d2 = k.dur[1];
    if (!P1 || !R1 || !R2 || !d1 || !d2) return null;
    const a = si(P1, R1, d1.v), yearly = div(mul(R2, d2.v), HUNDRED), P2 = div(a.I, yearly);
    return { answer: { kind: "money", v: P2 }, lines: [lead,
      L(lang, `First interest: ${m(a.math)}.`, `पहला ब्याज: ${m(a.math)}।`, `ਪਹਿਲਾ ਵਿਆਜ: ${m(a.math)}।`),
      L(lang, `The second earns ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(mul(R2, d2.v))}\\%`)} of itself, and this must be ${money(a.I)}.`, `दूसरा अपना ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(mul(R2, d2.v))}\\%`)} ब्याज देता है, और यह ${money(a.I)} होना चाहिए।`, `ਦੂਜਾ ਆਪਣਾ ${m(`${tex(R2)}\\times ${tex(d2.v)}=${tex(mul(R2, d2.v))}\\%`)} ਵਿਆਜ ਦਿੰਦਾ ਹੈ, ਅਤੇ ਇਹ ${money(a.I)} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
      L(lang, `Second principal = ${m(`\\frac{${tex(a.I)}\\times 100}{${tex(mul(R2, d2.v))}}=${tex(P2)}`)}, so ${money(P2)}.`, `दूसरा मूलधन = ${m(`\\frac{${tex(a.I)}\\times 100}{${tex(mul(R2, d2.v))}}=${tex(P2)}`)}, यानी ${money(P2)}।`, `ਦੂਜਾ ਮੂਲਧਨ = ${m(`\\frac{${tex(a.I)}\\times 100}{${tex(mul(R2, d2.v))}}=${tex(P2)}`)}, ਯਾਨੀ ${money(P2)}।`)] };
  }
  if (want === "rate2") {
    const P1 = k.money[0], P2 = k.money[1], R1 = k.pct[0], d1 = k.dur[0], d2 = k.dur[1];
    if (!P1 || !P2 || !R1 || !d1 || !d2) return null;
    const a = si(P1, R1, d1.v), yearly = div(a.I, d2.v), R2 = mul(div(yearly, P2), HUNDRED);
    return { answer: { kind: "pct", v: R2 }, lines: [lead,
      L(lang, `First interest: ${m(a.math)}.`, `पहला ब्याज: ${m(a.math)}।`, `ਪਹਿਲਾ ਵਿਆਜ: ${m(a.math)}।`),
      L(lang, `The second must also earn ${money(a.I)} in ${yr(lang, d2.v)}, that is ${m(`\\frac{${tex(a.I)}}{${tex(d2.v)}}=${tex(yearly)}`)} a year.`, `दूसरे को भी ${yr(lang, d2.v)} में ${money(a.I)} मिलना चाहिए, यानी 1 वर्ष में ${m(`\\frac{${tex(a.I)}}{${tex(d2.v)}}=${tex(yearly)}`)}।`, `ਦੂਜੇ ਨੂੰ ਵੀ ${yr(lang, d2.v)} ਵਿੱਚ ${money(a.I)} ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ, ਯਾਨੀ 1 ਸਾਲ ਵਿੱਚ ${m(`\\frac{${tex(a.I)}}{${tex(d2.v)}}=${tex(yearly)}`)}।`),
      L(lang, `Rate = ${m(`\\frac{${tex(yearly)}}{${tex(P2)}}\\times 100=${tex(R2)}\\%`)}.`, `दर = ${m(`\\frac{${tex(yearly)}}{${tex(P2)}}\\times 100=${tex(R2)}\\%`)}।`, `ਦਰ = ${m(`\\frac{${tex(yearly)}}{${tex(P2)}}\\times 100=${tex(R2)}\\%`)}।`),
      L(lang, `The rate is ${pc(R2)} per annum.`, `दर ${pc(R2)} वार्षिक है।`, `ਦਰ ${pc(R2)} ਸਾਲਾਨਾ ਹੈ।`)] };
  }
  const P1 = k.money[0], P2 = k.money[1], R1 = k.pct[0], R2 = k.pct[1], d1 = k.dur[0];
  if (!P1 || !P2 || !R1 || !R2 || !d1) return null;
  const a = si(P1, R1, d1.v), yearly = div(mul(P2, R2), HUNDRED), T = div(a.I, yearly);
  return { answer: { kind: "years", v: T }, lines: [lead,
    L(lang, `First interest: ${m(a.math)}.`, `पहला ब्याज: ${m(a.math)}।`, `ਪਹਿਲਾ ਵਿਆਜ: ${m(a.math)}।`),
    L(lang, `The second earns ${m(`\\frac{${tex(P2)}\\times ${tex(R2)}}{100}=${tex(yearly)}`)} a year.`, `दूसरा 1 वर्ष में ${m(`\\frac{${tex(P2)}\\times ${tex(R2)}}{100}=${tex(yearly)}`)} कमाता है।`, `ਦੂਜਾ 1 ਸਾਲ ਵਿੱਚ ${m(`\\frac{${tex(P2)}\\times ${tex(R2)}}{100}=${tex(yearly)}`)} ਕਮਾਉਂਦਾ ਹੈ।`),
    L(lang, `Time = ${m(`\\frac{${tex(a.I)}}{${tex(yearly)}}=${tex(T)}`)} ${yearsWord(lang, T)}.`, `समय = ${m(`\\frac{${tex(a.I)}}{${tex(yearly)}}=${tex(T)}`)} ${yearsWord(lang, T)}।`, `ਸਮਾਂ = ${m(`\\frac{${tex(a.I)}}{${tex(yearly)}}=${tex(T)}`)} ${yearsWord(lang, T)}।`)] };
};

/** QL-039..041: effect of changing the rate or the time. */
const rateOrTimeChange = (want: "extra" | "oldRate" | "oldTime"): Mode => (c) => {
  const { lang, k } = c;
  if (want === "extra") {
    const P = k.money[0], R1 = k.pct[0], R2 = k.pct[1], d = k.dur[0];
    if (!P || !R1 || !R2 || !d) return null;
    const dr = sub(R2, R1), ex = div(mul(mul(P, dr), d.v), HUNDRED);
    return { answer: { kind: "money", v: ex }, lines: [
      L(lang, `The principal and time stay the same, so only the rate changes: ${m(`${tex(R2)}-${tex(R1)}=${tex(dr)}\\%`)} more.`, `मूलधन और समय वही हैं, केवल दर बदलती है: ${m(`${tex(R2)}-${tex(R1)}=${tex(dr)}\\%`)} अधिक।`, `ਮੂਲਧਨ ਅਤੇ ਸਮਾਂ ਉਹੀ ਹਨ, ਸਿਰਫ਼ ਦਰ ਬਦਲਦੀ ਹੈ: ${m(`${tex(R2)}-${tex(R1)}=${tex(dr)}\\%`)} ਵੱਧ।`),
      L(lang, `Extra interest = ${m(`\\frac{${tex(P)}\\times ${tex(dr)}${eq(d.v, ONE) ? "" : `\\times ${tex(d.v)}`}}{100}=${tex(ex)}`)}.`, `अतिरिक्त ब्याज = ${m(`\\frac{${tex(P)}\\times ${tex(dr)}${eq(d.v, ONE) ? "" : `\\times ${tex(d.v)}`}}{100}=${tex(ex)}`)}।`, `ਵਾਧੂ ਵਿਆਜ = ${m(`\\frac{${tex(P)}\\times ${tex(dr)}${eq(d.v, ONE) ? "" : `\\times ${tex(d.v)}`}}{100}=${tex(ex)}`)}।`),
      L(lang, `The higher rate earns ${money(ex)} more.`, `अधिक दर से ${money(ex)} अधिक ब्याज मिलेगा।`, `ਵੱਧ ਦਰ ਨਾਲ ${money(ex)} ਵੱਧ ਵਿਆਜ ਮਿਲੇਗਾ।`)] };
  }
  if (want === "oldRate") {
    const P = k.money[0], more = k.money[1], R2 = k.pct[0], d = k.dur[0];
    if (!P || !more || !R2 || !d) return null;
    const newI = si(P, R2, d.v), oldI = sub(newI.I, more), yearly = div(oldI, d.v), R1 = mul(div(yearly, P), HUNDRED);
    return { answer: { kind: "pct", v: R1 }, lines: [
      L(lang, `Interest at the new rate: ${m(newI.math)}.`, `नई दर पर ब्याज: ${m(newI.math)}।`, `ਨਵੀਂ ਦਰ ਉੱਤੇ ਵਿਆਜ: ${m(newI.math)}।`),
      L(lang, `That is ${money(more)} more than before, so the old interest = ${m(`${tex(newI.I)}-${tex(more)}=${tex(oldI)}`)}.`, `यह पहले से ${money(more)} अधिक है, इसलिए पुराना ब्याज = ${m(`${tex(newI.I)}-${tex(more)}=${tex(oldI)}`)}।`, `ਇਹ ਪਹਿਲਾਂ ਨਾਲੋਂ ${money(more)} ਵੱਧ ਹੈ, ਇਸ ਲਈ ਪੁਰਾਣਾ ਵਿਆਜ = ${m(`${tex(newI.I)}-${tex(more)}=${tex(oldI)}`)}।`),
      L(lang, `Old rate = ${m(`\\frac{${tex(oldI)}\\times 100}{${tex(P)}\\times ${tex(d.v)}}=${tex(R1)}\\%`)}.`, `पुरानी दर = ${m(`\\frac{${tex(oldI)}\\times 100}{${tex(P)}\\times ${tex(d.v)}}=${tex(R1)}\\%`)}।`, `ਪੁਰਾਣੀ ਦਰ = ${m(`\\frac{${tex(oldI)}\\times 100}{${tex(P)}\\times ${tex(d.v)}}=${tex(R1)}\\%`)}।`),
      L(lang, `The original rate was ${pc(R1)} per annum.`, `मूल दर ${pc(R1)} वार्षिक थी।`, `ਮੂਲ ਦਰ ${pc(R1)} ਸਾਲਾਨਾ ਸੀ।`)] };
  }
  const P = k.money[0], more = k.money[1], R = k.pct[0], dNew = k.dur[0];
  if (!P || !more || !R || !dNew) return null;
  const yearly = div(mul(P, R), HUNDRED), extraYears = div(more, yearly), T0 = sub(dNew.v, extraYears);
  return { answer: { kind: "years", v: T0 }, lines: [
    L(lang, `Interest for 1 year at ${pc(R)} = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}.`, `${pc(R)} पर 1 वर्ष का ब्याज = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}।`, `${pc(R)} ਉੱਤੇ 1 ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}।`),
    L(lang, `The extra ${money(more)} came from ${m(`\\frac{${tex(more)}}{${tex(yearly)}}=${tex(extraYears)}`)} more ${yearsWord(lang, extraYears)}.`, `अतिरिक्त ${money(more)} ${m(`\\frac{${tex(more)}}{${tex(yearly)}}=${tex(extraYears)}`)} अधिक ${yearsWord(lang, extraYears)} से आया।`, `ਵਾਧੂ ${money(more)} ${m(`\\frac{${tex(more)}}{${tex(yearly)}}=${tex(extraYears)}`)} ਵੱਧ ${yearsWord(lang, extraYears)} ਤੋਂ ਆਇਆ।`),
    L(lang, `Original time = ${m(`${tex(dNew.v)}-${tex(extraYears)}=${tex(T0)}`)} ${yearsWord(lang, T0)}.`, `मूल अवधि = ${m(`${tex(dNew.v)}-${tex(extraYears)}=${tex(T0)}`)} ${yearsWord(lang, T0)}।`, `ਮੂਲ ਮਿਆਦ = ${m(`${tex(dNew.v)}-${tex(extraYears)}=${tex(T0)}`)} ${yearsWord(lang, T0)}।`)] };
};

/** QL-042: a repayment part-way through; interest continues on the balance. */
const repaymentTotal: Mode = (c) => {
  const { lang, k } = c;
  const P = k.money[0], X = k.money[1], R = k.pct[0], t1 = k.dur[0], tEnd = k.dur[1];
  if (!P || !X || !R || !t1 || !tEnd) return null;
  const left = sub(P, X), rest = sub(tEnd.v, t1.v), a = si(P, R, t1.v), b = si(left, R, rest), I = add(a.I, b.I);
  return { answer: { kind: "money", v: I }, lines: [
    L(lang, "Interest is on the amount still owed. Split the time at the repayment.", "ब्याज उस राशि पर लगता है जो अभी बकाया है। चुकौती पर समय को दो भागों में बाँटें।", "ਵਿਆਜ ਉਸ ਰਕਮ ਉੱਤੇ ਲੱਗਦਾ ਹੈ ਜੋ ਅਜੇ ਬਕਾਇਆ ਹੈ। ਅਦਾਇਗੀ ਉੱਤੇ ਸਮੇਂ ਨੂੰ ਦੋ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡੋ।"),
    L(lang, `First ${yr(lang, t1.v)} on ${money(P)}: ${m(a.math)}.`, `पहले ${yr(lang, t1.v)}, ${money(P)} पर: ${m(a.math)}।`, `ਪਹਿਲੇ ${yr(lang, t1.v)}, ${money(P)} ਉੱਤੇ: ${m(a.math)}।`),
    L(lang, `After repaying ${money(X)}, the balance is ${m(`${tex(P)}-${tex(X)}=${tex(left)}`)}.`, `${money(X)} चुकाने के बाद शेष ${m(`${tex(P)}-${tex(X)}=${tex(left)}`)} है।`, `${money(X)} ਚੁਕਾਉਣ ਤੋਂ ਬਾਅਦ ਬਾਕੀ ${m(`${tex(P)}-${tex(X)}=${tex(left)}`)} ਹੈ।`),
    L(lang, `Next ${yr(lang, rest)} on ${money(left)}: ${m(b.math)}.`, `अगले ${yr(lang, rest)}, ${money(left)} पर: ${m(b.math)}।`, `ਅਗਲੇ ${yr(lang, rest)}, ${money(left)} ਉੱਤੇ: ${m(b.math)}।`),
    L(lang, `Total interest = ${m(`${tex(a.I)}+${tex(b.I)}=${tex(I)}`)}, so ${money(I)}.`, `कुल ब्याज = ${m(`${tex(a.I)}+${tex(b.I)}=${tex(I)}`)}, यानी ${money(I)}।`, `ਕੁੱਲ ਵਿਆਜ = ${m(`${tex(a.I)}+${tex(b.I)}=${tex(I)}`)}, ਯਾਨੀ ${money(I)}।`)] };
};

/** QL-043 / QL-044: repayment amount or time unknown, total interest known. */
const repaymentUnknown = (want: "amount" | "time"): Mode => (c) => {
  const { lang, k } = c;
  if (want === "amount") {
    const P = k.money[0], I = k.money[1], R = k.pct[0], total = k.dur[0], at = k.dur[1];
    if (!P || !I || !R || !total || !at) return null;
    const full = si(P, R, total.v), saved = sub(full.I, I), after = sub(total.v, at.v), yearly = div(R, HUNDRED), X = div(saved, mul(yearly, after));
    return { answer: { kind: "money", v: X }, lines: [
      L(lang, `With no repayment the interest would be ${m(full.math)}.`, `यदि कोई चुकौती न होती तो ब्याज ${m(full.math)} होता।`, `ਜੇ ਕੋਈ ਅਦਾਇਗੀ ਨਾ ਹੁੰਦੀ ਤਾਂ ਵਿਆਜ ${m(full.math)} ਹੁੰਦਾ।`),
      L(lang, `The actual interest is ${money(I)}, so the repayment saved ${m(`${tex(full.I)}-${tex(I)}=${tex(saved)}`)}.`, `वास्तविक ब्याज ${money(I)} है, इसलिए चुकौती से ${m(`${tex(full.I)}-${tex(I)}=${tex(saved)}`)} की बचत हुई।`, `ਅਸਲੀ ਵਿਆਜ ${money(I)} ਹੈ, ਇਸ ਲਈ ਅਦਾਇਗੀ ਨਾਲ ${m(`${tex(full.I)}-${tex(I)}=${tex(saved)}`)} ਦੀ ਬੱਚਤ ਹੋਈ।`),
      L(lang, `The repaid amount stops earning interest for the last ${yr(lang, after)}, so it saves ${pc(mul(R, after))} of itself.`, `चुकाई गई राशि पर अंतिम ${yr(lang, after)} तक ब्याज नहीं लगा, इसलिए उसके ${pc(mul(R, after))} की बचत हुई।`, `ਚੁਕਾਈ ਰਕਮ ਉੱਤੇ ਅੰਤਿਮ ${yr(lang, after)} ਤੱਕ ਵਿਆਜ ਨਹੀਂ ਲੱਗਿਆ, ਇਸ ਲਈ ਉਸਦੇ ${pc(mul(R, after))} ਦੀ ਬੱਚਤ ਹੋਈ।`),
      L(lang, `Repayment = ${m(`\\frac{${tex(saved)}\\times 100}{${tex(mul(R, after))}}=${tex(X)}`)}, so ${money(X)}.`, `चुकौती = ${m(`\\frac{${tex(saved)}\\times 100}{${tex(mul(R, after))}}=${tex(X)}`)}, यानी ${money(X)}।`, `ਅਦਾਇਗੀ = ${m(`\\frac{${tex(saved)}\\times 100}{${tex(mul(R, after))}}=${tex(X)}`)}, ਯਾਨੀ ${money(X)}।`)] };
  }
  const P = k.money[0], X = k.money[1], I = k.money[2], R = k.pct[0], total = k.dur[0];
  if (!P || !X || !I || !R || !total) return null;
  const full = si(P, R, total.v), saved = sub(full.I, I), perYear = div(mul(X, R), HUNDRED), after = div(saved, perYear), at = sub(total.v, after);
  return { answer: { kind: "years", v: at }, lines: [
    L(lang, `With no repayment the interest would be ${m(full.math)}.`, `यदि कोई चुकौती न होती तो ब्याज ${m(full.math)} होता।`, `ਜੇ ਕੋਈ ਅਦਾਇਗੀ ਨਾ ਹੁੰਦੀ ਤਾਂ ਵਿਆਜ ${m(full.math)} ਹੁੰਦਾ।`),
    L(lang, `The actual interest is ${money(I)}, so the repayment saved ${m(`${tex(full.I)}-${tex(I)}=${tex(saved)}`)}.`, `वास्तविक ब्याज ${money(I)} है, इसलिए चुकौती से ${m(`${tex(full.I)}-${tex(I)}=${tex(saved)}`)} की बचत हुई।`, `ਅਸਲੀ ਵਿਆਜ ${money(I)} ਹੈ, ਇਸ ਲਈ ਅਦਾਇਗੀ ਨਾਲ ${m(`${tex(full.I)}-${tex(I)}=${tex(saved)}`)} ਦੀ ਬੱਚਤ ਹੋਈ।`),
    L(lang, `Repaying ${money(X)} saves ${m(`\\frac{${tex(X)}\\times ${tex(R)}}{100}=${tex(perYear)}`)} for every year it is repaid early.`, `${money(X)} चुकाने से जितने वर्ष पहले चुकाया, हर वर्ष ${m(`\\frac{${tex(X)}\\times ${tex(R)}}{100}=${tex(perYear)}`)} की बचत होती है।`, `${money(X)} ਚੁਕਾਉਣ ਨਾਲ ਜਿੰਨੇ ਸਾਲ ਪਹਿਲਾਂ ਚੁਕਾਇਆ, ਹਰ ਸਾਲ ${m(`\\frac{${tex(X)}\\times ${tex(R)}}{100}=${tex(perYear)}`)} ਦੀ ਬੱਚਤ ਹੁੰਦੀ ਹੈ।`),
    L(lang, `Years saved = ${m(`\\frac{${tex(saved)}}{${tex(perYear)}}=${tex(after)}`)}, so it was repaid after ${m(`${tex(total.v)}-${tex(after)}=${tex(at)}`)} ${yearsWord(lang, at)}.`, `बचे वर्ष = ${m(`\\frac{${tex(saved)}}{${tex(perYear)}}=${tex(after)}`)}, इसलिए चुकौती ${m(`${tex(total.v)}-${tex(after)}=${tex(at)}`)} ${yearsWord(lang, at)} बाद हुई।`, `ਬਚੇ ਸਾਲ = ${m(`\\frac{${tex(saved)}}{${tex(perYear)}}=${tex(after)}`)}, ਇਸ ਲਈ ਅਦਾਇਗੀ ${m(`${tex(total.v)}-${tex(after)}=${tex(at)}`)} ${yearsWord(lang, at)} ਬਾਅਦ ਹੋਈ।`)] };
};

/** QL-045: earlier or later repayment, difference in interest. */
const repaymentTiming: Mode = (c) => {
  const { lang, k } = c;
  const X = k.money[1], R = k.pct[0], tA = k.dur[1], tB = k.dur[2];
  if (!X || !R || !tA || !tB) return null;
  const gap = absF(sub(tB.v, tA.v)), save = div(mul(mul(X, R), gap), HUNDRED);
  return { answer: { kind: "money", v: save }, lines: [
    L(lang, "Only the repaid amount behaves differently in the two cases, so compare just that amount.", "दोनों स्थितियों में केवल चुकाई गई राशि का व्यवहार अलग है, इसलिए केवल उसी की तुलना करें।", "ਦੋਵਾਂ ਹਾਲਤਾਂ ਵਿੱਚ ਸਿਰਫ਼ ਚੁਕਾਈ ਰਕਮ ਦਾ ਵਿਹਾਰ ਵੱਖਰਾ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਉਸੇ ਦੀ ਤੁਲਨਾ ਕਰੋ।"),
    L(lang, `Repaying earlier removes the interest on ${money(X)} for ${yr(lang, gap)} (the gap between the two times).`, `पहले चुकाने से ${yr(lang, gap)} (दोनों समयों का अंतर) तक ${money(X)} पर लगने वाला ब्याज बच जाता है।`, `ਪਹਿਲਾਂ ਚੁਕਾਉਣ ਨਾਲ ${yr(lang, gap)} (ਦੋਵਾਂ ਸਮਿਆਂ ਦਾ ਫ਼ਰਕ) ਤੱਕ ${money(X)} ਉੱਤੇ ਲੱਗਣ ਵਾਲਾ ਵਿਆਜ ਬਚ ਜਾਂਦਾ ਹੈ।`),
    L(lang, `Saving = ${m(`\\frac{${tex(X)}\\times ${tex(R)}\\times ${tex(gap)}}{100}=${tex(save)}`)}.`, `बचत = ${m(`\\frac{${tex(X)}\\times ${tex(R)}\\times ${tex(gap)}}{100}=${tex(save)}`)}।`, `ਬੱਚਤ = ${m(`\\frac{${tex(X)}\\times ${tex(R)}\\times ${tex(gap)}}{100}=${tex(save)}`)}।`),
    L(lang, `So ${money(save)} less interest is paid.`, `अतः ${money(save)} कम ब्याज देना पड़ेगा।`, `ਇਸ ਲਈ ${money(save)} ਘੱਟ ਵਿਆਜ ਦੇਣਾ ਪਵੇਗਾ।`)] };
};

/** QL-046..049: borrow at one rate, lend at another. */
const borrowLend = (want: "gain" | "lendRate" | "principal" | "time"): Mode => (c) => {
  const { lang, k } = c;
  const lead = L(lang, "The gain is the lending interest minus the borrowing interest.", "लाभ = उधार देने का ब्याज − उधार लेने का ब्याज।", "ਲਾਭ = ਉਧਾਰ ਦੇਣ ਦਾ ਵਿਆਜ − ਉਧਾਰ ਲੈਣ ਦਾ ਵਿਆਜ।");
  if (want === "gain") {
    const P = k.money[0], R1 = k.pct[0], R2 = k.pct[1], d = k.dur[0];
    if (!P || !R1 || !R2 || !d) return null;
    const b = si(P, R1, d.v), l = si(P, R2, d.v), g = sub(l.I, b.I);
    return { answer: { kind: "money", v: g }, lines: [lead,
      L(lang, `Interest paid at ${pc(R1)}: ${m(b.math)}.`, `${pc(R1)} पर दिया ब्याज: ${m(b.math)}।`, `${pc(R1)} ਉੱਤੇ ਦਿੱਤਾ ਵਿਆਜ: ${m(b.math)}।`),
      L(lang, `Interest earned at ${pc(R2)}: ${m(l.math)}.`, `${pc(R2)} पर मिला ब्याज: ${m(l.math)}।`, `${pc(R2)} ਉੱਤੇ ਮਿਲਿਆ ਵਿਆਜ: ${m(l.math)}।`),
      L(lang, `Net gain = ${m(`${tex(l.I)}-${tex(b.I)}=${tex(g)}`)}, so ${money(g)}.`, `शुद्ध लाभ = ${m(`${tex(l.I)}-${tex(b.I)}=${tex(g)}`)}, यानी ${money(g)}।`, `ਸ਼ੁੱਧ ਲਾਭ = ${m(`${tex(l.I)}-${tex(b.I)}=${tex(g)}`)}, ਯਾਨੀ ${money(g)}।`)] };
  }
  if (want === "lendRate") {
    const P = k.money[0], g = k.money[1], R1 = k.pct[0], d = k.dur[0];
    if (!P || !g || !R1 || !d) return null;
    const gainYear = div(g, d.v), spreadPct = mul(div(gainYear, P), HUNDRED), R2 = add(R1, spreadPct);
    return { answer: { kind: "pct", v: R2 }, lines: [lead,
      L(lang, `Gain for 1 year = ${m(`\\frac{${tex(g)}}{${tex(d.v)}}=${tex(gainYear)}`)}, which is ${m(`\\frac{${tex(gainYear)}}{${tex(P)}}\\times 100=${tex(spreadPct)}\\%`)} of ${money(P)}.`, `1 वर्ष का लाभ = ${m(`\\frac{${tex(g)}}{${tex(d.v)}}=${tex(gainYear)}`)}, जो ${money(P)} का ${m(`\\frac{${tex(gainYear)}}{${tex(P)}}\\times 100=${tex(spreadPct)}\\%`)} है।`, `1 ਸਾਲ ਦਾ ਲਾਭ = ${m(`\\frac{${tex(g)}}{${tex(d.v)}}=${tex(gainYear)}`)}, ਜੋ ${money(P)} ਦਾ ${m(`\\frac{${tex(gainYear)}}{${tex(P)}}\\times 100=${tex(spreadPct)}\\%`)} ਹੈ।`),
      L(lang, `So the lending rate is ${pc(R1)} + ${pc(spreadPct)} = ${pc(R2)}.`, `इसलिए उधार देने की दर ${pc(R1)} + ${pc(spreadPct)} = ${pc(R2)} है।`, `ਇਸ ਲਈ ਉਧਾਰ ਦੇਣ ਦੀ ਦਰ ${pc(R1)} + ${pc(spreadPct)} = ${pc(R2)} ਹੈ।`)] };
  }
  if (want === "principal") {
    const g = k.money[0], R1 = k.pct[0], R2 = k.pct[1], d = k.dur[0];
    if (!g || !R1 || !R2 || !d) return null;
    const spread = sub(R2, R1), x = mul(spread, d.v), P = div(mul(g, HUNDRED), x);
    return { answer: { kind: "money", v: P }, lines: [lead,
      L(lang, `The gain each year is ${m(`${tex(R2)}-${tex(R1)}=${tex(spread)}\\%`)} of the sum, so in ${yr(lang, d.v)} it is ${m(`${tex(spread)}\\times ${tex(d.v)}=${tex(x)}\\%`)}.`, `हर वर्ष का लाभ राशि का ${m(`${tex(R2)}-${tex(R1)}=${tex(spread)}\\%`)} है, इसलिए ${yr(lang, d.v)} में ${m(`${tex(spread)}\\times ${tex(d.v)}=${tex(x)}\\%`)}।`, `ਹਰ ਸਾਲ ਦਾ ਲਾਭ ਰਕਮ ਦਾ ${m(`${tex(R2)}-${tex(R1)}=${tex(spread)}\\%`)} ਹੈ, ਇਸ ਲਈ ${yr(lang, d.v)} ਵਿੱਚ ${m(`${tex(spread)}\\times ${tex(d.v)}=${tex(x)}\\%`)}।`),
      L(lang, `${tex(x)}% of the sum = ${money(g)}, so the sum = ${m(`\\frac{${tex(g)}\\times 100}{${tex(x)}}=${tex(P)}`)}.`, `राशि का ${tex(x)}% = ${money(g)}, इसलिए राशि = ${m(`\\frac{${tex(g)}\\times 100}{${tex(x)}}=${tex(P)}`)}।`, `ਰਕਮ ਦਾ ${tex(x)}% = ${money(g)}, ਇਸ ਲਈ ਰਕਮ = ${m(`\\frac{${tex(g)}\\times 100}{${tex(x)}}=${tex(P)}`)}।`),
      L(lang, `The principal is ${money(P)}.`, `मूलधन ${money(P)} है।`, `ਮੂਲਧਨ ${money(P)} ਹੈ।`)] };
  }
  const P = k.money[0], g = k.money[1], R1 = k.pct[0], R2 = k.pct[1];
  if (!P || !g || !R1 || !R2) return null;
  const spread = sub(R2, R1), yearGain = div(mul(P, spread), HUNDRED), T = div(g, yearGain);
  return { answer: { kind: "years", v: T }, lines: [lead,
    L(lang, `Gain for 1 year = ${m(`\\frac{${tex(P)}\\times ${tex(spread)}}{100}=${tex(yearGain)}`)} (the rates differ by ${pc(spread)}).`, `1 वर्ष का लाभ = ${m(`\\frac{${tex(P)}\\times ${tex(spread)}}{100}=${tex(yearGain)}`)} (दरों का अंतर ${pc(spread)})।`, `1 ਸਾਲ ਦਾ ਲਾਭ = ${m(`\\frac{${tex(P)}\\times ${tex(spread)}}{100}=${tex(yearGain)}`)} (ਦਰਾਂ ਦਾ ਫ਼ਰਕ ${pc(spread)})।`),
    L(lang, `Time = ${m(`\\frac{${tex(g)}}{${tex(yearGain)}}=${tex(T)}`)} ${yearsWord(lang, T)}.`, `समय = ${m(`\\frac{${tex(g)}}{${tex(yearGain)}}=${tex(T)}`)} ${yearsWord(lang, T)}।`, `ਸਮਾਂ = ${m(`\\frac{${tex(g)}}{${tex(yearGain)}}=${tex(T)}`)} ${yearsWord(lang, T)}।`)] };
};

/** The stated year length in days: 360 or 365. */
const yearDays = (k: { num: readonly Fr[] }): Fr => k.num.find((n) => eq(n, fr(360)) || eq(n, fr(365))) ?? fr(365);

/** QL-050 / QL-051: interest or number of days with a stated 360- or 365-day year. */
const dayCount = (want: "interest" | "days"): Mode => (c) => {
  const { lang, k } = c;
  const P = k.money[0], R = k.pct[0];
  if (!P || !R) return null;
  const yd = yearDays(k), yds = tex(yd);
  const yearly = div(mul(P, R), HUNDRED);
  if (want === "interest") {
    const d = k.dur[0];
    if (!d || d.parts[0]?.unit !== "d") return null;
    const days = d.parts[0].n, I = mul(yearly, div(days, yd));
    return { answer: { kind: "money", v: I }, lines: [
      L(lang, `Interest for a full year = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}.`, `पूरे वर्ष का ब्याज = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}।`, `ਪੂਰੇ ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}।`),
      L(lang, `${tex(days)} days is ${m(`\\frac{${tex(days)}}{${yds}}`)} of a year (${yds}-day year).`, `${tex(days)} दिन = वर्ष का ${m(`\\frac{${tex(days)}}{${yds}}`)} (${yds} दिन का वर्ष)।`, `${tex(days)} ਦਿਨ = ਸਾਲ ਦਾ ${m(`\\frac{${tex(days)}}{${yds}}`)} (${yds} ਦਿਨਾਂ ਦਾ ਸਾਲ)।`),
      L(lang, `Interest = ${m(`${tex(yearly)}\\times \\frac{${tex(days)}}{${yds}}=${tex(I)}`)}, so ${money(I)}.`, `ब्याज = ${m(`${tex(yearly)}\\times \\frac{${tex(days)}}{${yds}}=${tex(I)}`)}, यानी ${money(I)}।`, `ਵਿਆਜ = ${m(`${tex(yearly)}\\times \\frac{${tex(days)}}{${yds}}=${tex(I)}`)}, ਯਾਨੀ ${money(I)}।`)] };
  }
  const I = k.money[1];
  if (!I) return null;
  const T = div(I, yearly), days = mul(T, yd);
  return { answer: { kind: "years", v: div(days, fr(365)) }, lines: [
    L(lang, `Interest for a full year = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}.`, `पूरे वर्ष का ब्याज = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}।`, `ਪੂਰੇ ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}।`),
    L(lang, `Fraction of the year = ${m(`\\frac{${tex(I)}}{${tex(yearly)}}=${tex(T)}`)}.`, `वर्ष का भाग = ${m(`\\frac{${tex(I)}}{${tex(yearly)}}=${tex(T)}`)}।`, `ਸਾਲ ਦਾ ਹਿੱਸਾ = ${m(`\\frac{${tex(I)}}{${tex(yearly)}}=${tex(T)}`)}।`),
    L(lang, `Days = ${m(`${tex(T)}\\times ${yds}=${tex(days)}`)}.`, `दिन = ${m(`${tex(T)}\\times ${yds}=${tex(days)}`)}।`, `ਦਿਨ = ${m(`${tex(T)}\\times ${yds}=${tex(days)}`)}।`),
    L(lang, `The money was deposited for ${tex(days)} days.`, `राशि ${tex(days)} दिन के लिए जमा थी।`, `ਰਕਮ ${tex(days)} ਦਿਨ ਲਈ ਜਮ੍ਹਾਂ ਸੀ।`)] };
};

/** QL-052: 360-day versus 365-day year. */
const dayYearGap: Mode = (c) => {
  const { lang, k } = c;
  const P = k.money[0], R = k.pct[0], d = k.dur[0];
  if (!P || !R || !d || d.parts[0]?.unit !== "d") return null;
  const days = d.parts[0].n, yearly = div(mul(P, R), HUNDRED);
  const i360 = mul(yearly, div(days, fr(360))), i365 = mul(yearly, div(days, fr(365))), gap = sub(i360, i365);
  return { answer: { kind: "money", v: gap }, lines: [
    L(lang, `Interest for a full year = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}.`, `पूरे वर्ष का ब्याज = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}।`, `ਪੂਰੇ ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(P)}\\times ${tex(R)}}{100}=${tex(yearly)}`)}।`),
    L(lang, `360-day year: ${m(`${tex(yearly)}\\times \\frac{${tex(days)}}{360}=${tex(i360)}`)}.`, `360 दिन का वर्ष: ${m(`${tex(yearly)}\\times \\frac{${tex(days)}}{360}=${tex(i360)}`)}।`, `360 ਦਿਨਾਂ ਦਾ ਸਾਲ: ${m(`${tex(yearly)}\\times \\frac{${tex(days)}}{360}=${tex(i360)}`)}।`),
    L(lang, `365-day year: ${m(`${tex(yearly)}\\times \\frac{${tex(days)}}{365}=${tex(i365)}`)}.`, `365 दिन का वर्ष: ${m(`${tex(yearly)}\\times \\frac{${tex(days)}}{365}=${tex(i365)}`)}।`, `365 ਦਿਨਾਂ ਦਾ ਸਾਲ: ${m(`${tex(yearly)}\\times \\frac{${tex(days)}}{365}=${tex(i365)}`)}।`),
    L(lang, `A shorter year makes each day count for more, so the 360-day interest is higher by ${m(`${tex(i360)}-${tex(i365)}=${tex(gap)}`)}.`, `छोटा वर्ष होने से हर दिन का ब्याज अधिक बैठता है, इसलिए 360 दिन वाले वर्ष में ब्याज ${m(`${tex(i360)}-${tex(i365)}=${tex(gap)}`)} अधिक है।`, `ਛੋਟਾ ਸਾਲ ਹੋਣ ਨਾਲ ਹਰ ਦਿਨ ਦਾ ਵਿਆਜ ਵੱਧ ਬਣਦਾ ਹੈ, ਇਸ ਲਈ 360 ਦਿਨਾਂ ਵਾਲੇ ਸਾਲ ਵਿੱਚ ਵਿਆਜ ${m(`${tex(i360)}-${tex(i365)}=${tex(gap)}`)} ਵੱਧ ਹੈ।`),
    L(lang, `The difference is ${money(gap)}.`, `अंतर ${money(gap)} है।`, `ਫ਼ਰਕ ${money(gap)} ਹੈ।`)] };
};

export const MODES_CP002: Readonly<Record<string, Mode>> = Object.freeze({
  "INT-QL-022": twoStages("interest"),
  "INT-QL-023": twoStages("amount"),
  "INT-QL-024": principalFromStages,
  "INT-QL-025": unknownSecondStage("rate"),
  "INT-QL-026": unknownSecondStage("time"),
  "INT-QL-027": planDifference,
  "INT-QL-028": combinedInterest,
  "INT-QL-029": combinedUnknown("principal"),
  "INT-QL-030": combinedUnknown("rate"),
  "INT-QL-031": combinedUnknown("time"),
  "INT-QL-032": combinedUnknown("commonRate"),
  "INT-QL-033": splitByInterest,
  "INT-QL-034": splitRatio,
  "INT-QL-035": equalInterest("principal2"),
  "INT-QL-036": equalInterest("rate2"),
  "INT-QL-037": equalInterest("time2"),
  "INT-QL-038": equalInterest("ratio"),
  "INT-QL-039": rateOrTimeChange("extra"),
  "INT-QL-040": rateOrTimeChange("oldRate"),
  "INT-QL-041": rateOrTimeChange("oldTime"),
  "INT-QL-042": repaymentTotal,
  "INT-QL-043": repaymentUnknown("amount"),
  "INT-QL-044": repaymentUnknown("time"),
  "INT-QL-045": repaymentTiming,
  "INT-QL-046": borrowLend("gain"),
  "INT-QL-047": borrowLend("lendRate"),
  "INT-QL-048": borrowLend("principal"),
  "INT-QL-049": borrowLend("time"),
  "INT-QL-050": dayCount("interest"),
  "INT-QL-051": dayCount("days"),
  "INT-QL-052": dayYearGap,
});
void isInt; void word; void lineIf; void texFrac;
