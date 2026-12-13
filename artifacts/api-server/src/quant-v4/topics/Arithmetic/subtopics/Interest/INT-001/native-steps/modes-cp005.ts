import { HUNDRED, L, ONE, dec, div, fr, lt, m, mul, pct, plain, roundTo, sub, tex, type Fr, type Lang } from "./core";
import type { Answer } from "./parse";
import type { Ctx, Mode } from "./types";

/* Different rate each year, CP-005: growth, depreciation, population and compound interest.
 * One idea runs through all of it: a rise of r% multiplies the value by (1 + r/100) and a fall of r%
 * multiplies it by (1 − r/100), so the years are taken one after another. */

type Noun = "value" | "amount" | "population";
type Dir = 1 | -1;

/** What the stem is about: a town's people, money invested at interest, or the value of a thing. */
function nounOf(stem: string): Noun {
  if (/population|people|जनसंख्या|ਆਬਾਦੀ/iu.test(stem)) return "population";
  if (/invest|interest|principal|निवेश|ब्याज|मूलधन|ਨਿਵੇਸ਼|ਵਿਆਜ|ਮੂਲਧਨ/iu.test(stem)) return "amount";
  return "value";
}

/** Money and population counts read alike from here on: v is the number, rupee says how to print it. */
type Q = Readonly<{ v: Fr; rupee: boolean }>;
function quantities(c: Ctx): Q[] {
  if (c.k.money.length) return c.k.money.map((v) => ({ v, rupee: true }));
  return c.k.num.filter((v) => !lt(v, fr(100))).map((v) => ({ v, rupee: false }));
}
const show = (q: Q): string => {
  const p = plain(q.v);
  if (p === null) throw new Error("non-terminating value");
  return q.rupee ? `₹${p}` : p;
};
const ans = (q: Q): Answer => ({ kind: q.rupee ? "money" : "mult", v: q.v });

/** A rise of r% multiplies by (100 + r)/100, a fall by (100 − r)/100. */
const factorOf = (r: Fr, d: Dir): Fr => div(fr(100n * r.d + BigInt(d) * r.n, r.d), HUNDRED);
const fTex = (f: Fr) => tex(f, 8);
/** A value inside maths; values that do not end within two places are shown rounded. */
const vTex = (v: Fr): { rel: string; t: string } => (dec(v, 2) !== null ? { rel: "=", t: tex(v) } : { rel: "\\approx", t: tex(roundTo(v, 2)) });

/** "Year 2, up 12%" in the question's language. */
function stepLabel(lang: Lang, year: number, r: Fr, d: Dir): string {
  return d === 1
    ? L(lang, `Year ${year}, up ${pct(r)}`, `वर्ष ${year}, ${pct(r)} वृद्धि`, `ਸਾਲ ${year}, ${pct(r)} ਵਾਧਾ`)
    : L(lang, `Year ${year}, down ${pct(r)}`, `वर्ष ${year}, ${pct(r)} कमी`, `ਸਾਲ ${year}, ${pct(r)} ਕਮੀ`);
}

const UPF = "1+\\frac{r}{100}", DOWNF = "1-\\frac{r}{100}";
/** The one idea, worded for rises only, falls only, or both. */
function idea(lang: Lang, dirs: readonly Dir[]): string {
  const up = dirs.includes(1), down = dirs.includes(-1);
  const rule = up && down
    ? L(lang, `a rise of r% multiplies by ${m(UPF)} and a fall of r% by ${m(DOWNF)}`, `r% वृद्धि पर ${m(UPF)} से और r% कमी पर ${m(DOWNF)} से गुणा करें`, `r% ਵਾਧੇ ਉੱਤੇ ${m(UPF)} ਨਾਲ ਅਤੇ r% ਕਮੀ ਉੱਤੇ ${m(DOWNF)} ਨਾਲ ਗੁਣਾ ਕਰੋ`)
    : up
      ? L(lang, `a rise of r% multiplies by ${m(UPF)}`, `r% वृद्धि पर ${m(UPF)} से गुणा करें`, `r% ਵਾਧੇ ਉੱਤੇ ${m(UPF)} ਨਾਲ ਗੁਣਾ ਕਰੋ`)
      : L(lang, `a fall of r% multiplies by ${m(DOWNF)}`, `r% कमी पर ${m(DOWNF)} से गुणा करें`, `r% ਕਮੀ ਉੱਤੇ ${m(DOWNF)} ਨਾਲ ਗੁਣਾ ਕਰੋ`);
  return L(lang,
    `The rate is different each year, so take one year at a time: ${rule}, and each year's result is the next year's starting value.`,
    `हर वर्ष दर अलग है, इसलिए एक-एक वर्ष लें: ${rule}। हर वर्ष का परिणाम अगले वर्ष का आरंभिक मान बनता है।`,
    `ਹਰ ਸਾਲ ਦਰ ਵੱਖਰੀ ਹੈ, ਇਸ ਲਈ ਇੱਕ-ਇੱਕ ਸਾਲ ਲਓ: ${rule}। ਹਰ ਸਾਲ ਦਾ ਨਤੀਜਾ ਅਗਲੇ ਸਾਲ ਦਾ ਸ਼ੁਰੂਆਤੀ ਮੁੱਲ ਬਣਦਾ ਹੈ।`);
}

/** Year-by-year lines from a starting value; returns the final value and the lines. */
function walkYears(lang: Lang, start: Fr, rates: readonly Fr[], dirs: readonly Dir[]): { end: Fr; lines: string[] } {
  let v = start;
  const lines: string[] = [];
  rates.forEach((r, i) => {
    const f = factorOf(r, dirs[i]!);
    const next = mul(v, f);
    const shown = vTex(next);
    lines.push(`${stepLabel(lang, i + 1, r, dirs[i]!)}: ${m(`${tex(v)}\\times ${fTex(f)}${shown.rel}${shown.t}`)}${L(lang, ".", "।", "।")}`);
    v = next;
  });
  return { end: v, lines };
}

const finalSentence = (lang: Lang, noun: Noun, q: Q) => (noun === "population"
  ? L(lang, `So the final population is ${show(q)}.`, `अतः अंतिम जनसंख्या ${show(q)} है।`, `ਇਸ ਲਈ ਅੰਤਿਮ ਆਬਾਦੀ ${show(q)} ਹੈ।`)
  : noun === "amount"
    ? L(lang, `So the final amount is ${show(q)}.`, `अतः अंतिम राशि ${show(q)} है।`, `ਇਸ ਲਈ ਅੰਤਿਮ ਰਕਮ ${show(q)} ਹੈ।`)
    : L(lang, `So the final value is ${show(q)}.`, `अतः अंतिम मूल्य ${show(q)} है।`, `ਇਸ ਲਈ ਅੰਤਿਮ ਮੁੱਲ ${show(q)} ਹੈ।`));

const startSentence = (lang: Lang, noun: Noun, q: Q) => (noun === "population"
  ? L(lang, `So the population at the start was ${show(q)}.`, `अतः आरंभिक जनसंख्या ${show(q)} थी।`, `ਇਸ ਲਈ ਸ਼ੁਰੂਆਤੀ ਆਬਾਦੀ ${show(q)} ਸੀ।`)
  : noun === "amount"
    ? L(lang, `So the principal was ${show(q)}.`, `अतः मूलधन ${show(q)} था।`, `ਇਸ ਲਈ ਮੂਲਧਨ ${show(q)} ਸੀ।`)
    : L(lang, `So the original value was ${show(q)}.`, `अतः आरंभिक मूल्य ${show(q)} था।`, `ਇਸ ਲਈ ਸ਼ੁਰੂਆਤੀ ਮੁੱਲ ${show(q)} ਸੀ।`));

/** QL-086 / 090: final value after a rise (or a fall) each year. QL-087: the compound interest only. */
const forward = (d: Dir, want: "final" | "interest" = "final"): Mode => (c) => {
  const { lang, stem } = c;
  const base = quantities(c)[0], rates = c.k.pct;
  if (!base || rates.length < 2 || rates.length > 5) return null;
  const dirs = rates.map(() => d);
  const { end, lines } = walkYears(lang, base.v, rates, dirs);
  const finalQ: Q = { v: end, rupee: base.rupee };
  if (want === "interest") {
    const I = sub(end, base.v), iq: Q = { v: I, rupee: true };
    return { answer: ans(iq), lines: [
      idea(lang, dirs), ...lines,
      L(lang, `Compound interest = final amount − principal = ${m(`${tex(end)}-${tex(base.v)}=${tex(I)}`)}.`, `चक्रवृद्धि ब्याज = अंतिम राशि − मूलधन = ${m(`${tex(end)}-${tex(base.v)}=${tex(I)}`)}।`, `ਮਿਸ਼ਰਤ ਵਿਆਜ = ਅੰਤਿਮ ਰਕਮ − ਮੂਲਧਨ = ${m(`${tex(end)}-${tex(base.v)}=${tex(I)}`)}।`),
      L(lang, `So the compound interest is ${show(iq)}.`, `अतः चक्रवृद्धि ब्याज ${show(iq)} है।`, `ਇਸ ਲਈ ਮਿਸ਼ਰਤ ਵਿਆਜ ${show(iq)} ਹੈ।`),
    ] };
  }
  return { answer: ans(finalQ), lines: [idea(lang, dirs), ...lines, finalSentence(lang, nounOf(stem), finalQ)] };
};

/** QL-092: rises and falls mixed; each rate's direction is read from the word right after it. */
const UP = /^(?:increase|rise|growth|वृद्धि|बढ़|ਵਾਧਾ|ਵਾਧੇ)/u;
const DOWN = /^(?:decrease|fall|drop|decline|कमी|घट|ਘਟਾਓ|ਕਮੀ|ਘਾਟਾ)/u;
const mixed: Mode = (c) => {
  const { lang, stem } = c;
  const base = quantities(c)[0];
  const pctToks = c.k.all.filter((t) => t.kind === "pct");
  if (!base || pctToks.length < 2) return null;
  const dirs: Dir[] = [];
  for (const t of pctToks) {
    const after = stem.slice(t.at).replace(/^[\d,.]+\s*%\s*/u, "");
    if (UP.test(after)) dirs.push(1); else if (DOWN.test(after)) dirs.push(-1); else return null;
  }
  const rates = pctToks.map((t) => (t as { v: Fr }).v);
  const { end, lines } = walkYears(lang, base.v, rates, dirs);
  const q: Q = { v: end, rupee: base.rupee };
  return { answer: ans(q), lines: [idea(lang, dirs), ...lines, finalSentence(lang, nounOf(stem), q)] };
};

/** QL-088 / 091: the starting value, working backwards from the final one. */
const backward = (d: Dir): Mode => (c) => {
  const { lang, stem } = c;
  const fin = quantities(c)[0], rates = c.k.pct;
  if (!fin || rates.length < 2 || rates.length > 5) return null;
  const fs = rates.map((r) => factorOf(r, d));
  const prod = fs.reduce((a, f) => mul(a, f), ONE);
  const start = div(fin.v, prod);
  const q: Q = { v: start, rupee: fin.rupee };
  const chain = fs.map(fTex).join("\\times ");
  const x = L(lang, "\\text{start}", "\\text{आरंभिक}", "\\text{ਸ਼ੁਰੂਆਤੀ}");
  return { answer: ans(q), lines: [
    idea(lang, rates.map(() => d)),
    L(lang, `Going forward, ${m(`${x}\\times ${chain}=${tex(fin.v)}`)}. So divide the final figure by their product.`,
      `आगे की ओर चलें तो ${m(`${x}\\times ${chain}=${tex(fin.v)}`)}। इसलिए अंतिम मान को इनके गुणनफल से भाग दें।`,
      `ਅੱਗੇ ਵੱਲ ਚੱਲੀਏ ਤਾਂ ${m(`${x}\\times ${chain}=${tex(fin.v)}`)}। ਇਸ ਲਈ ਅੰਤਿਮ ਮੁੱਲ ਨੂੰ ਇਨ੍ਹਾਂ ਦੇ ਗੁਣਨਫਲ ਨਾਲ ਭਾਗ ਦਿਓ।`),
    L(lang, `Their product is ${m(`${chain}=${fTex(prod)}`)}.`, `इनका गुणनफल ${m(`${chain}=${fTex(prod)}`)} है।`, `ਇਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ ${m(`${chain}=${fTex(prod)}`)} ਹੈ।`),
    `${m(`${x}=\\frac{${tex(fin.v)}}{${fTex(prod)}}=${tex(start)}`)}${L(lang, ".", "।", "।")}`,
    startSentence(lang, nounOf(stem), q),
  ] };
};

/** Where the unknown rate sits in the list: "x%" after polishing, or a bare "?". */
function missingAt(stem: string): number {
  const x = /(?<![\p{L}\d])x\s*%/u.exec(stem);
  if (x) return x.index;
  const q = /\s\?(?=[,.\s।])/u.exec(stem);
  return q ? q.index + 1 : -1;
}

/** QL-089: one year's rate is missing; the principal and the final amount are known. */
const missingRate: Mode = (c) => {
  const { lang, stem } = c;
  const qs = quantities(c);
  const pos = missingAt(stem);
  if (qs.length < 2 || pos < 0) return null;
  const a = qs[0]!, b = qs[1]!;
  const P = lt(a.v, b.v) ? a : b, A = lt(a.v, b.v) ? b : a;
  const toks = c.k.all.filter((t) => t.kind === "pct") as Array<{ v: Fr; at: number }>;
  const idx = toks.filter((t) => t.at < pos).length;
  const known = toks.map((t) => t.v);
  const n = known.length + 1;
  if (n < 2 || n > 5) return null;
  const fs = known.map((r) => factorOf(r, 1));
  const prodKnown = fs.reduce((acc, f) => mul(acc, f), ONE);
  const PK = mul(P.v, prodKnown);
  const g = div(A.v, PK);
  const R = mul(sub(g, ONE), HUNDRED);
  if (lt(R, fr(0))) return null;
  const parts = [...fs.map(fTex)];
  parts.splice(idx, 0, "\\left(1+\\frac{x}{100}\\right)");
  const full = `${tex(P.v)}\\times ${parts.join("\\times ")}=${tex(A.v)}`;
  const knownChain = fs.map(fTex).join("\\times ");
  return { answer: { kind: "pct", v: R }, lines: [
    L(lang, `Let the missing rate be x%. Each year multiplies the amount by ${m("1+\\frac{r}{100}")}, where r is that year's rate, so ${m(full)}.`,
      `मान लें लुप्त दर x% है। हर वर्ष राशि ${m("1+\\frac{r}{100}")} से गुणा होती है, जहाँ r उस वर्ष की दर है, इसलिए ${m(full)}।`,
      `ਮੰਨ ਲਓ ਗੁੰਮ ਦਰ x% ਹੈ। ਹਰ ਸਾਲ ਰਕਮ ${m("1+\\frac{r}{100}")} ਨਾਲ ਗੁਣਾ ਹੁੰਦੀ ਹੈ, ਜਿੱਥੇ r ਉਸ ਸਾਲ ਦੀ ਦਰ ਹੈ, ਇਸ ਲਈ ${m(full)}।`),
    L(lang, `The known years give ${m(`${tex(P.v)}\\times ${knownChain}=${tex(PK)}`)}.`, `ज्ञात वर्षों से ${m(`${tex(P.v)}\\times ${knownChain}=${tex(PK)}`)}।`, `ਜਾਣੇ ਸਾਲਾਂ ਤੋਂ ${m(`${tex(P.v)}\\times ${knownChain}=${tex(PK)}`)}।`),
    L(lang, `So ${m(`1+\\frac{x}{100}=\\frac{${tex(A.v)}}{${tex(PK)}}=${fTex(g)}`)}, which gives ${m(`x=${tex(R)}`)}.`,
      `इसलिए ${m(`1+\\frac{x}{100}=\\frac{${tex(A.v)}}{${tex(PK)}}=${fTex(g)}`)}, अतः ${m(`x=${tex(R)}`)}।`,
      `ਇਸ ਲਈ ${m(`1+\\frac{x}{100}=\\frac{${tex(A.v)}}{${tex(PK)}}=${fTex(g)}`)}, ਇਸ ਤੋਂ ${m(`x=${tex(R)}`)}।`),
    L(lang, `So the missing rate is ${pct(R)}.`, `अतः लुप्त दर ${pct(R)} है।`, `ਇਸ ਲਈ ਗੁੰਮ ਦਰ ${pct(R)} ਹੈ।`),
  ] };
};

/** QL-093: same rate every year; count whole years until a threshold is first crossed. */
const yearsToThreshold: Mode = (c) => {
  const { lang } = c;
  const qs = quantities(c), R = c.k.pct[0];
  if (qs.length < 2 || !R) return null;
  const start = qs[0]!, limit = qs[1]!;
  const d: Dir = lt(start.v, limit.v) ? 1 : -1;
  const f = factorOf(R, d);
  const crossed = (v: Fr) => (d === 1 ? !lt(v, limit.v) : !lt(limit.v, v));
  const steps: string[] = [];
  let v = start.v, n = 0;
  while (!crossed(v)) {
    n += 1;
    if (n > 6) return null;
    const next = mul(v, f), shown = vTex(next), done = crossed(next);
    const note = done
      ? (d === 1 ? L(lang, "first at or above the target", "पहली बार लक्ष्य के बराबर या अधिक", "ਪਹਿਲੀ ਵਾਰ ਟੀਚੇ ਦੇ ਬਰਾਬਰ ਜਾਂ ਵੱਧ") : L(lang, "first at or below the limit", "पहली बार सीमा के बराबर या कम", "ਪਹਿਲੀ ਵਾਰ ਹੱਦ ਦੇ ਬਰਾਬਰ ਜਾਂ ਘੱਟ"))
      : (d === 1 ? L(lang, "not there yet", "अभी कम है", "ਅਜੇ ਘੱਟ ਹੈ") : L(lang, "still above", "अभी अधिक है", "ਅਜੇ ਵੱਧ ਹੈ"));
    steps.push(`${L(lang, `After ${n} ${n === 1 ? "year" : "years"}`, `${n} वर्ष बाद`, `${n} ਸਾਲ ਬਾਅਦ`)}: ${m(`${tex(v)}\\times ${fTex(f)}${shown.rel}${shown.t}`)} (${note})${L(lang, ".", "।", "।")}`);
    v = next;
  }
  if (n === 0) return null;
  const rate = pct(R);
  return { answer: { kind: "years", v: fr(n) }, lines: [
    d === 1
      ? L(lang, `A ${rate} rise each year multiplies by ${m(`1+\\frac{${tex(R)}}{100}=${fTex(f)}`)}. Multiply year by year and stop the first time it reaches ${show(limit)}.`, `हर वर्ष ${rate} वृद्धि का अर्थ है ${m(`1+\\frac{${tex(R)}}{100}=${fTex(f)}`)} से गुणा। वर्ष-दर-वर्ष गुणा करें और पहली बार ${show(limit)} तक पहुँचते ही रुकें।`, `ਹਰ ਸਾਲ ${rate} ਵਾਧੇ ਦਾ ਅਰਥ ਹੈ ${m(`1+\\frac{${tex(R)}}{100}=${fTex(f)}`)} ਨਾਲ ਗੁਣਾ। ਸਾਲ-ਦਰ-ਸਾਲ ਗੁਣਾ ਕਰੋ ਅਤੇ ਪਹਿਲੀ ਵਾਰ ${show(limit)} ਤੱਕ ਪਹੁੰਚਦੇ ਹੀ ਰੁਕੋ।`)
      : L(lang, `A ${rate} fall each year multiplies by ${m(`1-\\frac{${tex(R)}}{100}=${fTex(f)}`)}. Multiply year by year and stop the first time it is ${show(limit)} or less.`, `हर वर्ष ${rate} कमी का अर्थ है ${m(`1-\\frac{${tex(R)}}{100}=${fTex(f)}`)} से गुणा। वर्ष-दर-वर्ष गुणा करें और पहली बार ${show(limit)} या उससे कम होते ही रुकें।`, `ਹਰ ਸਾਲ ${rate} ਕਮੀ ਦਾ ਅਰਥ ਹੈ ${m(`1-\\frac{${tex(R)}}{100}=${fTex(f)}`)} ਨਾਲ ਗੁਣਾ। ਸਾਲ-ਦਰ-ਸਾਲ ਗੁਣਾ ਕਰੋ ਅਤੇ ਪਹਿਲੀ ਵਾਰ ${show(limit)} ਜਾਂ ਘੱਟ ਹੁੰਦੇ ਹੀ ਰੁਕੋ।`),
    ...steps,
    L(lang, `So it takes ${n} complete ${n === 1 ? "year" : "years"}.`, `अतः ${n} पूरे वर्ष लगते हैं।`, `ਇਸ ਲਈ ${n} ਪੂਰੇ ਸਾਲ ਲੱਗਦੇ ਹਨ।`),
  ] };
};

/** QL-095: two plans with a rate table (Year | Plan A | Plan B); difference of the final amounts. */
const twoPlans: Mode = (c) => {
  const { lang } = c;
  const P = c.k.money[0], rates = c.k.pct;
  if (!P || rates.length < 4 || rates.length % 2 !== 0) return null;
  const ra = rates.filter((_, i) => i % 2 === 0), rb = rates.filter((_, i) => i % 2 === 1);
  const fa = ra.map((r) => factorOf(r, 1)), fb = rb.map((r) => factorOf(r, 1));
  const A = fa.reduce((acc, f) => mul(acc, f), P), B = fb.reduce((acc, f) => mul(acc, f), P);
  const hi = lt(A, B) ? B : A, lo = lt(A, B) ? A : B, D = sub(hi, lo);
  const plan = (name: string, fs: Fr[], v: Fr) => L(lang,
    `Plan ${name}: ${m(`${tex(P)}\\times ${fs.map(fTex).join("\\times ")}=${tex(v)}`)}.`,
    `योजना ${name}: ${m(`${tex(P)}\\times ${fs.map(fTex).join("\\times ")}=${tex(v)}`)}।`,
    `ਯੋਜਨਾ ${name}: ${m(`${tex(P)}\\times ${fs.map(fTex).join("\\times ")}=${tex(v)}`)}।`);
  const dq: Q = { v: D, rupee: true };
  return { answer: ans(dq), lines: [
    L(lang, `Grow the same principal under each plan, multiplying by ${m(UPF)} for each year's rate, then subtract the smaller final amount from the larger.`,
      `दोनों योजनाओं में एक ही मूलधन को हर वर्ष की दर r% के लिए ${m(UPF)} से गुणा करें, फिर बड़ी अंतिम राशि में से छोटी घटाएँ।`,
      `ਦੋਵਾਂ ਯੋਜਨਾਵਾਂ ਵਿੱਚ ਇੱਕੋ ਮੂਲਧਨ ਨੂੰ ਹਰ ਸਾਲ ਦੀ ਦਰ r% ਲਈ ${m(UPF)} ਨਾਲ ਗੁਣਾ ਕਰੋ, ਫਿਰ ਵੱਡੀ ਅੰਤਿਮ ਰਕਮ ਵਿੱਚੋਂ ਛੋਟੀ ਘਟਾਓ।`),
    plan("A", fa, A), plan("B", fb, B),
    L(lang, `Difference = ${m(`${tex(hi)}-${tex(lo)}=${tex(D)}`)}.`, `अंतर = ${m(`${tex(hi)}-${tex(lo)}=${tex(D)}`)}।`, `ਅੰਤਰ = ${m(`${tex(hi)}-${tex(lo)}=${tex(D)}`)}।`),
    L(lang, `So the final amounts differ by ${show(dq)}.`, `अतः दोनों अंतिम राशियों में ${show(dq)} का अंतर है।`, `ਇਸ ਲਈ ਦੋਵਾਂ ਅੰਤਿਮ ਰਕਮਾਂ ਵਿੱਚ ${show(dq)} ਦਾ ਅੰਤਰ ਹੈ।`),
  ] };
};

export const MODES_CP005: Readonly<Record<string, Mode>> = Object.freeze({
  "INT-QL-086": forward(1),
  "INT-QL-087": forward(1, "interest"),
  "INT-QL-088": backward(1),
  "INT-QL-089": missingRate,
  "INT-QL-090": forward(-1),
  "INT-QL-091": backward(-1),
  "INT-QL-092": mixed,
  "INT-QL-093": yearsToThreshold,
  "INT-QL-095": twoPlans,
});
