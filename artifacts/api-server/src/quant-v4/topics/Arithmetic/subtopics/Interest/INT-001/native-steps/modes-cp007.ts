import { HUNDRED, L, ONE, add, dec, div, eq, fr, inr, lt, m, mul, pow, roundTo, sub, tex, type Fr, type Lang } from "./core";
import { factor } from "./compound-kit";
import type { Ctx, Mode } from "./types";

/* Simple interest against compound interest, CP-007: which plan ends higher, when compound
 * interest overtakes, and the borrow-at-SI / lend-at-CI gain. Plain decimals throughout; a
 * value that does not end within two places is shown rounded with ≈. */

const SIMPLE = /simple|साधारण|ਸਧਾਰਨ|ਸਧਾਰਣ/iu;
const COMPOUND = /compound|चक्रवृद्धि|ਮਿਸ਼ਰਤ|ਚੱਕਰਵੱਧੀ/iu;
const HALF = /half-yearly|अर्धवार्षिक|छमाही|ਅੱਧ-ਸਾਲਾਨਾ|ਛਿਮਾਹੀ/iu;

/** Is the first plan named in the stem the simple-interest one? null when the stem names neither. */
function simpleFirst(stem: string): boolean | null {
  const s = stem.search(SIMPLE), c = stem.search(COMPOUND);
  if (s < 0 || c < 0) return null;
  return s < c;
}
const shown = (v: Fr, places = 2): { rel: string; t: string } =>
  dec(v, places) !== null ? { rel: "=", t: tex(v, places) } : { rel: "\\approx", t: tex(roundTo(v, places), places) };
const stop = (lang: Lang) => L(lang, ".", "।", "।");
let enWord = "Scheme";
/** "Plan B" or "Scheme B", as the English stem calls it; योजना / ਯੋਜਨਾ in Hindi and Punjabi. */
const planName = (lang: Lang, p: "A" | "B") => L(lang, `${enWord} ${p}`, `योजना ${p}`, `ਯੋਜਨਾ ${p}`);

type Plans = Readonly<{ siPlan: "A" | "B"; ciPlan: "A" | "B"; si: Fr; ci: Fr }>;
function plans(c: Ctx): Plans | null {
  enWord = /\bPlan\b/u.test(c.stem) ? "Plan" : "Scheme";
  const first = simpleFirst(c.stem);
  if (first === null || c.k.pct.length < 2 || HALF.test(c.stem)) return null;
  const [r1, r2] = c.k.pct as [Fr, Fr];
  return first ? { siPlan: "A", ciPlan: "B", si: r1, ci: r2 } : { siPlan: "B", ciPlan: "A", si: r2, ci: r1 };
}

/** QL-109: which plan matures higher on the same principal. */
const higherPlan: Mode = (c) => {
  const { lang } = c;
  const p = plans(c), P = c.k.money[0];
  if (!p || !P || c.k.dur.length < 2) return null;
  const [tA, tB] = [c.k.dur[0]!.v, c.k.dur[1]!.v];
  const tSi = p.siPlan === "A" ? tA : tB, tCi = p.ciPlan === "A" ? tA : tB;
  if (tCi.d !== 1n || tCi.n < 1n || tCi.n > 10n) return null;
  const n = Number(tCi.n);
  const fSi = add(ONE, div(mul(tSi, p.si), HUNDRED)), fCi = pow(factor(p.ci), n);
  const aSi = mul(P, fSi), aCi = mul(P, fCi);
  const sSi = shown(aSi), sCi = shown(aCi), fc = shown(fCi, 8);
  const winner = eq(aSi, aCi) ? "same" : lt(aSi, aCi) ? p.ciPlan : p.siPlan;
  const siLine = L(lang,
    `${planName(lang, p.siPlan)}, simple interest: ${m(`${tex(P)}\\times\\left(1+\\frac{${tex(tSi)}\\times ${tex(p.si)}}{100}\\right)=${tex(P)}\\times ${tex(fSi, 8)}${sSi.rel}${sSi.t}`)}.`,
    `${planName(lang, p.siPlan)}, साधारण ब्याज: ${m(`${tex(P)}\\times\\left(1+\\frac{${tex(tSi)}\\times ${tex(p.si)}}{100}\\right)=${tex(P)}\\times ${tex(fSi, 8)}${sSi.rel}${sSi.t}`)}।`,
    `${planName(lang, p.siPlan)}, ਸਧਾਰਨ ਵਿਆਜ: ${m(`${tex(P)}\\times\\left(1+\\frac{${tex(tSi)}\\times ${tex(p.si)}}{100}\\right)=${tex(P)}\\times ${tex(fSi, 8)}${sSi.rel}${sSi.t}`)}।`);
  const ciMath = m(`${tex(P)}\\times\\left(1+\\frac{${tex(p.ci)}}{100}\\right)^{${n}}=${tex(P)}\\times ${fc.t}${sCi.rel}${sCi.t}`);
  const ciLine = L(lang, `${planName(lang, p.ciPlan)}, compound interest: ${ciMath}.`, `${planName(lang, p.ciPlan)}, चक्रवृद्धि ब्याज: ${ciMath}।`, `${planName(lang, p.ciPlan)}, ਮਿਸ਼ਰਤ ਵਿਆਜ: ${ciMath}।`);
  const end = winner === "same"
    ? L(lang, "So both schemes give the same amount.", "अतः दोनों योजनाओं में राशि बराबर है।", "ਇਸ ਲਈ ਦੋਵਾਂ ਯੋਜਨਾਵਾਂ ਵਿੱਚ ਰਕਮ ਬਰਾਬਰ ਹੈ।")
    : L(lang, `So ${planName(lang, winner)} gives the higher maturity amount.`, `अतः ${planName(lang, winner)} में परिपक्वता राशि अधिक है।`, `ਇਸ ਲਈ ${planName(lang, winner)} ਵਿੱਚ ਮਿਆਦ ਪੂਰੀ ਹੋਣ ਦੀ ਰਕਮ ਵੱਧ ਹੈ।`);
  return { answer: { kind: "plan", plan: winner }, lines: [
    L(lang, `Work out what ${inr(P)} becomes in each scheme and compare.`, `दोनों योजनाओं में ${inr(P)} कितना हो जाता है, यह निकालकर तुलना करें।`, `ਦੋਵਾਂ ਯੋਜਨਾਵਾਂ ਵਿੱਚ ${inr(P)} ਕਿੰਨਾ ਬਣਦਾ ਹੈ, ਇਹ ਕੱਢ ਕੇ ਤੁਲਨਾ ਕਰੋ।`),
    siLine, ciLine, end,
  ] };
};

/** QL-114: the first whole year in which compound interest is ahead of simple interest. */
const overtakeYear: Mode = (c) => {
  const { lang } = c;
  const p = plans(c);
  if (!p) return null;
  const f = factor(p.ci);
  const siAt = (k: number) => add(HUNDRED, mul(fr(k), p.si));
  const ciAt = (k: number) => mul(HUNDRED, pow(f, k));
  let n = 0;
  for (let k = 1; k <= 30; k += 1) if (lt(siAt(k), ciAt(k))) { n = k; break; }
  if (n === 0) return null;
  const from = Math.max(1, n - 3);
  const rows: string[] = [];
  for (let k = from; k <= n; k += 1) {
    const s = siAt(k), cv = shown(ciAt(k)), ahead = lt(s, ciAt(k));
    const tag = ahead
      ? L(lang, `${planName(lang, p.ciPlan)} ahead`, `${planName(lang, p.ciPlan)} आगे है`, `${planName(lang, p.ciPlan)} ਅੱਗੇ ਹੈ`)
      : L(lang, `${planName(lang, p.ciPlan)} not ahead yet`, `${planName(lang, p.ciPlan)} अभी आगे नहीं है`, `${planName(lang, p.ciPlan)} ਅਜੇ ਅੱਗੇ ਨਹੀਂ ਹੈ`);
    rows.push(`${L(lang, `After ${k} ${k === 1 ? "year" : "years"}`, `${k} वर्ष बाद`, `${k} ਸਾਲ ਬਾਅਦ`)}: ${m(`${tex(s)}`)} ${L(lang, "against", "बनाम", "ਬਨਾਮ")} ${m(`${cv.rel === "=" ? "" : "\\approx "}${cv.t}`)} (${tag})${stop(lang)}`);
  }
  const ft = tex(f, 8);
  return { answer: { kind: "years", v: fr(n) }, lines: [
    L(lang, `Follow ₹100 in each ${enWord.toLowerCase()}. Simple interest adds ₹${tex(p.si)} every year, so after $k$ years it is ${m(`100+${tex(p.si)}k`)}. Compound interest multiplies by ${m(ft)} every year, so it is ${m(`100\\times ${ft}^{k}`)}.`,
      `हर योजना में ₹100 लें। साधारण ब्याज में हर वर्ष ₹${tex(p.si)} जुड़ते हैं, इसलिए $k$ वर्ष बाद ${m(`100+${tex(p.si)}k`)}। चक्रवृद्धि ब्याज में हर वर्ष ${m(ft)} से गुणा होता है, इसलिए ${m(`100\\times ${ft}^{k}`)}।`,
      `ਹਰ ਯੋਜਨਾ ਵਿੱਚ ₹100 ਲਓ। ਸਧਾਰਨ ਵਿਆਜ ਵਿੱਚ ਹਰ ਸਾਲ ₹${tex(p.si)} ਜੁੜਦੇ ਹਨ, ਇਸ ਲਈ $k$ ਸਾਲ ਬਾਅਦ ${m(`100+${tex(p.si)}k`)}। ਮਿਸ਼ਰਤ ਵਿਆਜ ਵਿੱਚ ਹਰ ਸਾਲ ${m(ft)} ਨਾਲ ਗੁਣਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ${m(`100\\times ${ft}^{k}`)}।`),
    L(lang, `Compare year by year (${planName(lang, p.siPlan)} first, then ${planName(lang, p.ciPlan)}):`, `वर्ष-दर-वर्ष तुलना करें (पहले ${planName(lang, p.siPlan)}, फिर ${planName(lang, p.ciPlan)}):`, `ਸਾਲ-ਦਰ-ਸਾਲ ਤੁਲਨਾ ਕਰੋ (ਪਹਿਲਾਂ ${planName(lang, p.siPlan)}, ਫਿਰ ${planName(lang, p.ciPlan)}):`),
    ...rows,
    L(lang, `So ${planName(lang, p.ciPlan)} is first ahead after ${n} complete years.`, `अतः ${planName(lang, p.ciPlan)} पहली बार ${n} पूरे वर्षों बाद आगे होती है।`, `ਇਸ ਲਈ ${planName(lang, p.ciPlan)} ਪਹਿਲੀ ਵਾਰ ${n} ਪੂਰੇ ਸਾਲਾਂ ਬਾਅਦ ਅੱਗੇ ਹੁੰਦੀ ਹੈ।`),
  ] };
};

/** QL-134: borrow at simple interest, lend the same sum at compound interest; the gain gives the sum. */
const borrowLendGain: Mode = (c) => {
  const { lang, stem } = c;
  const first = simpleFirst(stem);
  const G = c.k.money[0], t = c.k.dur[0]?.v;
  if (first === null || !G || !t || c.k.pct.length < 2) return null;
  const [r1, r2] = c.k.pct as [Fr, Fr];
  const si = first ? r1 : r2, ci = first ? r2 : r1;
  const perYear = HALF.test(stem) ? 2 : 1;
  const k = mul(t, fr(perYear));
  if (k.d !== 1n || k.n < 1n || k.n > 20n) return null;
  const n = Number(k.n);
  const rp = div(ci, fr(perYear));
  const siAmt = add(HUNDRED, div(mul(mul(HUNDRED, si), t), HUNDRED));
  const ciAmt = mul(HUNDRED, pow(factor(rp), n));
  const d = sub(ciAmt, siAmt);
  if (!lt(fr(0), d)) return null;
  const P = div(mul(G, HUNDRED), d);
  const half = perYear === 2
    ? L(lang, ` Half-yearly compounding means ${tex(rp)}% for each of ${n} half-years.`, ` छमाही चक्रवृद्धि का अर्थ है ${n} छमाहियों में से हर एक के लिए ${tex(rp)}%।`, ` ਛਿਮਾਹੀ ਮਿਸ਼ਰਨ ਦਾ ਅਰਥ ਹੈ ${n} ਛਿਮਾਹੀਆਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਲਈ ${tex(rp)}%।`)
    : "";
  const sa = shown(siAmt, 8), ca = shown(ciAmt, 8), dd = shown(d, 8);
  const siMath = m(`100+\\frac{100\\times ${tex(si)}\\times ${tex(t)}}{100}${sa.rel}${sa.t}`);
  const ciMath = m(`100\\times\\left(1+\\frac{${tex(rp)}}{100}\\right)^{${n}}${ca.rel}${ca.t}`);
  const Pm = m(`\\frac{${tex(G)}\\times 100}{${dd.t}}=${tex(P)}`);
  const Pp = inr(P);
  return { answer: { kind: "money", v: P }, lines: [
    L(lang, `Work it out on ₹100 first, then scale up.${half}`, `पहले ₹100 पर निकालें, फिर अनुपात से बढ़ाएँ।${half}`, `ਪਹਿਲਾਂ ₹100 ਉੱਤੇ ਕੱਢੋ, ਫਿਰ ਅਨੁਪਾਤ ਨਾਲ ਵਧਾਓ।${half}`),
    L(lang, `Amount owed at simple interest: ${siMath}.`, `साधारण ब्याज पर चुकाई जाने वाली राशि: ${siMath}।`, `ਸਧਾਰਨ ਵਿਆਜ 'ਤੇ ਮੋੜਨ ਵਾਲੀ ਰਕਮ: ${siMath}।`),
    L(lang, `Amount received at compound interest: ${ciMath}.`, `चक्रवृद्धि ब्याज पर मिलने वाली राशि: ${ciMath}।`, `ਮਿਸ਼ਰਤ ਵਿਆਜ 'ਤੇ ਮਿਲਣ ਵਾਲੀ ਰਕਮ: ${ciMath}।`),
    L(lang, `Gain on ₹100 = ${m(`${ca.t}-${sa.t}${dd.rel}${dd.t}`)}.`, `₹100 पर लाभ = ${m(`${ca.t}-${sa.t}${dd.rel}${dd.t}`)}।`, `₹100 ਉੱਤੇ ਲਾਭ = ${m(`${ca.t}-${sa.t}${dd.rel}${dd.t}`)}।`),
    L(lang, `The actual gain is ${inr(G)}, so the sum is ${Pm}.`, `वास्तविक लाभ ${inr(G)} है, इसलिए राशि ${Pm} है।`, `ਅਸਲ ਲਾਭ ${inr(G)} ਹੈ, ਇਸ ਲਈ ਰਕਮ ${Pm} ਹੈ।`),
    L(lang, `So the sum is ${Pp}.`, `अतः राशि ${Pp} है।`, `ਇਸ ਲਈ ਰਕਮ ${Pp} ਹੈ।`),
  ] };
};


export const MODES_CP007: Readonly<Record<string, Mode>> = Object.freeze({
  "INT-QL-109": higherPlan,
  "INT-QL-114": overtakeYear,
  "INT-QL-134": borrowLendGain,
});
