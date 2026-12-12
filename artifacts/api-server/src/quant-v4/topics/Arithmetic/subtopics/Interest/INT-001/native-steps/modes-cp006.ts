import { sameAnswer } from "./parse";
import { HUNDRED, L, ONE, add, div, eq, fr, inr, isZero, lt, m, mul, pct, pow, rootFr, sub, tex, texFrac, type Fr, type Lang } from "./core";
import { valueTex } from "./compound-kit";
import type { Mode } from "./types";

/* CI − SI, CP-006. The whole chapter rests on one idea: the extra in compound interest is interest earned on interest. */

const money = (v: Fr) => inr(v);
const pc = (a: Fr) => pct(a);
const ratio = (R: Fr) => div(R, HUNDRED);
const D2 = (P: Fr, R: Fr) => mul(P, pow(ratio(R), 2));
const D3 = (P: Fr, R: Fr) => mul(D2(P, R), add(fr(3), ratio(R)));
const rTex = (R: Fr) => `\\frac{${tex(R)}}{100}`;

const WHY2 = (lang: Lang) => L(lang,
  "For 2 years, compound interest is larger only because the first year's interest also earns interest in year 2. That extra is CI − SI.",
  "2 वर्ष में चक्रवृद्धि ब्याज अधिक इसलिए होता है कि पहले वर्ष का ब्याज भी दूसरे वर्ष में ब्याज कमाता है। यही अतिरिक्त भाग CI − SI है।",
  "2 ਸਾਲ ਵਿੱਚ ਮਿਸ਼ਰਤ ਵਿਆਜ ਵੱਧ ਇਸ ਲਈ ਹੁੰਦਾ ਹੈ ਕਿ ਪਹਿਲੇ ਸਾਲ ਦਾ ਵਿਆਜ ਵੀ ਦੂਜੇ ਸਾਲ ਵਿੱਚ ਵਿਆਜ ਕਮਾਉਂਦਾ ਹੈ। ਇਹੀ ਵਾਧੂ ਹਿੱਸਾ CI − SI ਹੈ।");

/** QL-096: two-year difference from principal and rate. */
const twoYearDifference: Mode = (c) => {
  const { lang, k } = c;
  const P = k.money[0], R = k.pct[0];
  if (!P || !R) return null;
  const I1 = mul(P, ratio(R)), d = mul(I1, ratio(R));
  return { answer: { kind: "money", v: d }, lines: [
    WHY2(lang),
    L(lang, `Interest of year 1 = ${pc(R)} of ${money(P)} = ${m(`${rTex(R)}\\times ${tex(P)}=${tex(I1)}`)}.`, `वर्ष 1 का ब्याज = ${money(P)} का ${pc(R)} = ${m(`${rTex(R)}\\times ${tex(P)}=${tex(I1)}`)}।`, `ਸਾਲ 1 ਦਾ ਵਿਆਜ = ${money(P)} ਦਾ ${pc(R)} = ${m(`${rTex(R)}\\times ${tex(P)}=${tex(I1)}`)}।`),
    L(lang, `This ${money(I1)} earns interest in year 2: ${pc(R)} of ${money(I1)} = ${m(`${rTex(R)}\\times ${tex(I1)}=${tex(d)}`)}.`, `यह ${money(I1)} वर्ष 2 में ब्याज कमाता है: ${money(I1)} का ${pc(R)} = ${m(`${rTex(R)}\\times ${tex(I1)}=${tex(d)}`)}।`, `ਇਹ ${money(I1)} ਸਾਲ 2 ਵਿੱਚ ਵਿਆਜ ਕਮਾਉਂਦਾ ਹੈ: ${money(I1)} ਦਾ ${pc(R)} = ${m(`${rTex(R)}\\times ${tex(I1)}=${tex(d)}`)}।`),
    L(lang, `So CI − SI = ${money(d)}.`, `अतः CI − SI = ${money(d)}।`, `ਇਸ ਲਈ CI − SI = ${money(d)}।`),
    L(lang, `Shortcut: ${m(`P\\left(\\frac{R}{100}\\right)^{2}=${tex(P)}\\times \\left(${rTex(R)}\\right)^{2}=${tex(d)}`)}.`, `शॉर्टकट: ${m(`P\\left(\\frac{R}{100}\\right)^{2}=${tex(P)}\\times \\left(${rTex(R)}\\right)^{2}=${tex(d)}`)}।`, `ਸ਼ਾਰਟਕੱਟ: ${m(`P\\left(\\frac{R}{100}\\right)^{2}=${tex(P)}\\times \\left(${rTex(R)}\\right)^{2}=${tex(d)}`)}।`),
  ] };
};

/** QL-097: three-year difference. */
const threeYearDifference: Mode = (c) => {
  const { lang, k } = c;
  const P = k.money[0], R = k.pct[0];
  if (!P || !R) return null;
  const d2 = D2(P, R), mult = add(fr(3), ratio(R)), d3 = mul(d2, mult);
  return { answer: { kind: "money", v: d3 }, lines: [
    L(lang, "Do it in two steps: first the 2-year difference, then the extra that the third year adds.", "दो चरणों में करें: पहले 2 वर्ष का अंतर, फिर तीसरे वर्ष से जुड़ने वाला अतिरिक्त भाग।", "ਦੋ ਪੜਾਵਾਂ ਵਿੱਚ ਕਰੋ: ਪਹਿਲਾਂ 2 ਸਾਲ ਦਾ ਫ਼ਰਕ, ਫਿਰ ਤੀਜੇ ਸਾਲ ਤੋਂ ਜੁੜਨ ਵਾਲਾ ਵਾਧੂ ਹਿੱਸਾ।"),
    L(lang, `2-year difference = ${m(`${tex(P)}\\times \\left(${rTex(R)}\\right)^{2}=${tex(d2)}`)}.`, `2 वर्ष का अंतर = ${m(`${tex(P)}\\times \\left(${rTex(R)}\\right)^{2}=${tex(d2)}`)}।`, `2 ਸਾਲ ਦਾ ਫ਼ਰਕ = ${m(`${tex(P)}\\times \\left(${rTex(R)}\\right)^{2}=${tex(d2)}`)}।`),
    L(lang, `For 3 years the difference is the 2-year difference × ${m(`\\left(3+\\frac{R}{100}\\right)`)}: ${m(`3+${rTex(R)}=${tex(mult)}`)}.`, `3 वर्ष का अंतर = 2 वर्ष का अंतर × ${m(`\\left(3+\\frac{R}{100}\\right)`)}: ${m(`3+${rTex(R)}=${tex(mult)}`)}।`, `3 ਸਾਲ ਦਾ ਫ਼ਰਕ = 2 ਸਾਲ ਦਾ ਫ਼ਰਕ × ${m(`\\left(3+\\frac{R}{100}\\right)`)}: ${m(`3+${rTex(R)}=${tex(mult)}`)}।`),
    L(lang, `CI − SI = ${m(`${tex(d2)}\\times ${tex(mult)}=${tex(d3)}`)}.`, `CI − SI = ${m(`${tex(d2)}\\times ${tex(mult)}=${tex(d3)}`)}।`, `CI − SI = ${m(`${tex(d2)}\\times ${tex(mult)}=${tex(d3)}`)}।`),
    L(lang, `So CI exceeds SI by ${money(d3)} over 3 years.`, `अतः 3 वर्ष में CI, SI से ${money(d3)} अधिक है।`, `ਇਸ ਲਈ 3 ਸਾਲ ਵਿੱਚ CI, SI ਨਾਲੋਂ ${money(d3)} ਵੱਧ ਹੈ।`),
  ] };
};

/** QL-098: principal from the 2-year difference and rate. */
const principalFromD2: Mode = (c) => {
  const { lang, k } = c;
  const d = k.money[0], R = k.pct[0];
  if (!d || !R) return null;
  const r2 = pow(ratio(R), 2), P = div(d, r2);
  return { answer: { kind: "money", v: P }, lines: [
    WHY2(lang),
    L(lang, `The difference is the principal × ${m(`\\left(${rTex(R)}\\right)^{2}=${tex(r2, 8)}`)}.`, `अंतर = मूलधन × ${m(`\\left(${rTex(R)}\\right)^{2}=${tex(r2, 8)}`)}।`, `ਫ਼ਰਕ = ਮੂਲਧਨ × ${m(`\\left(${rTex(R)}\\right)^{2}=${tex(r2, 8)}`)}।`),
    L(lang, `Principal = ${m(`\\frac{${tex(d)}}{${tex(r2, 8)}}=${tex(P)}`)}.`, `मूलधन = ${m(`\\frac{${tex(d)}}{${tex(r2, 8)}}=${tex(P)}`)}।`, `ਮੂਲਧਨ = ${m(`\\frac{${tex(d)}}{${tex(r2, 8)}}=${tex(P)}`)}।`),
    L(lang, `The principal is ${money(P)}.`, `मूलधन ${money(P)} है।`, `ਮੂਲਧਨ ${money(P)} ਹੈ।`),
  ] };
};

/** QL-099: rate from the 2-year difference and principal. */
const rateFromD2: Mode = (c) => {
  const { lang, k } = c;
  const a0 = k.money[0], b0 = k.money[1];
  if (!a0 || !b0) return null;
  const P = lt(a0, b0) ? b0 : a0, d = lt(a0, b0) ? a0 : b0;
  const r2 = div(d, P), r = rootFr(r2, 2);
  if (!r) return null;
  const R = mul(r, HUNDRED);
  return { answer: { kind: "pct", v: R }, lines: [
    WHY2(lang),
    L(lang, `The difference is the principal × ${m(`\\left(\\frac{R}{100}\\right)^{2}`)}, so ${m(`\\left(\\frac{R}{100}\\right)^{2}=\\frac{${tex(d)}}{${tex(P)}}=${tex(r2, 8)}`)}.`, `अंतर = मूलधन × ${m(`\\left(\\frac{R}{100}\\right)^{2}`)}, इसलिए ${m(`\\left(\\frac{R}{100}\\right)^{2}=\\frac{${tex(d)}}{${tex(P)}}=${tex(r2, 8)}`)}।`, `ਫ਼ਰਕ = ਮੂਲਧਨ × ${m(`\\left(\\frac{R}{100}\\right)^{2}`)}, ਇਸ ਲਈ ${m(`\\left(\\frac{R}{100}\\right)^{2}=\\frac{${tex(d)}}{${tex(P)}}=${tex(r2, 8)}`)}।`),
    L(lang, `Take the square root: ${m(`\\frac{R}{100}=\\sqrt{${tex(r2, 8)}}=${tex(r, 8)}`)}, so ${m(`R=${tex(R)}\\%`)}.`, `वर्गमूल लें: ${m(`\\frac{R}{100}=\\sqrt{${tex(r2, 8)}}=${tex(r, 8)}`)}, इसलिए ${m(`R=${tex(R)}\\%`)}।`, `ਵਰਗਮੂਲ ਲਓ: ${m(`\\frac{R}{100}=\\sqrt{${tex(r2, 8)}}=${tex(r, 8)}`)}, ਇਸ ਲਈ ${m(`R=${tex(R)}\\%`)}।`),
    L(lang, `The rate is ${pc(R)} per annum.`, `वार्षिक दर ${pc(R)} है।`, `ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`),
  ] };
};

/** QL-100 / QL-101: SI and CI for 2 years are both given. */
const fromSiAndCi = (want: "rate" | "principal"): Mode => (c) => {
  const { lang, k } = c;
  const SI = k.money[0], CI = k.money[1];
  if (!SI || !CI) return null;
  const d = sub(CI, SI), R = div(mul(fr(200), d), SI), yearly = div(SI, fr(2)), P = div(mul(yearly, HUNDRED), R);
  const base: string[] = [
    L(lang, `Difference = CI − SI = ${m(`${tex(CI)}-${tex(SI)}=${tex(d)}`)}. This is the interest earned on year 1's interest.`, `अंतर = CI − SI = ${m(`${tex(CI)}-${tex(SI)}=${tex(d)}`)}। यह पहले वर्ष के ब्याज पर लगा ब्याज है।`, `ਫ਼ਰਕ = CI − SI = ${m(`${tex(CI)}-${tex(SI)}=${tex(d)}`)}। ਇਹ ਪਹਿਲੇ ਸਾਲ ਦੇ ਵਿਆਜ ਉੱਤੇ ਲੱਗਿਆ ਵਿਆਜ ਹੈ।`),
    L(lang, `Year 1's interest is half of the 2-year SI: ${m(`\\frac{${tex(SI)}}{2}=${tex(yearly)}`)}.`, `वर्ष 1 का ब्याज 2 वर्ष के SI का आधा है: ${m(`\\frac{${tex(SI)}}{2}=${tex(yearly)}`)}।`, `ਸਾਲ 1 ਦਾ ਵਿਆਜ 2 ਸਾਲ ਦੇ SI ਦਾ ਅੱਧਾ ਹੈ: ${m(`\\frac{${tex(SI)}}{2}=${tex(yearly)}`)}।`),
    L(lang, `${money(d)} is the interest on ${money(yearly)} for 1 year, so rate = ${m(`\\frac{${tex(d)}}{${tex(yearly)}}\\times 100=${tex(R)}\\%`)}.`, `${money(d)}, ${money(yearly)} पर 1 वर्ष का ब्याज है, इसलिए दर = ${m(`\\frac{${tex(d)}}{${tex(yearly)}}\\times 100=${tex(R)}\\%`)}।`, `${money(d)}, ${money(yearly)} ਉੱਤੇ 1 ਸਾਲ ਦਾ ਵਿਆਜ ਹੈ, ਇਸ ਲਈ ਦਰ = ${m(`\\frac{${tex(d)}}{${tex(yearly)}}\\times 100=${tex(R)}\\%`)}।`),
  ];
  if (want === "rate") {
    base.push(L(lang, `The rate is ${pc(R)} per annum.`, `वार्षिक दर ${pc(R)} है।`, `ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`));
    return { answer: { kind: "pct", v: R }, lines: base };
  }
  base.push(L(lang, `Year 1's interest ${money(yearly)} is ${pc(R)} of the principal, so principal = ${m(`\\frac{${tex(yearly)}\\times 100}{${tex(R)}}=${tex(P)}`)}.`, `वर्ष 1 का ब्याज ${money(yearly)}, मूलधन का ${pc(R)} है, इसलिए मूलधन = ${m(`\\frac{${tex(yearly)}\\times 100}{${tex(R)}}=${tex(P)}`)}।`, `ਸਾਲ 1 ਦਾ ਵਿਆਜ ${money(yearly)}, ਮੂਲਧਨ ਦਾ ${pc(R)} ਹੈ, ਇਸ ਲਈ ਮੂਲਧਨ = ${m(`\\frac{${tex(yearly)}\\times 100}{${tex(R)}}=${tex(P)}`)}।`));
  base.push(L(lang, `The principal is ${money(P)}.`, `मूलधन ${money(P)} है।`, `ਮੂਲਧਨ ${money(P)} ਹੈ।`));
  return { answer: { kind: "money", v: P }, lines: base };
};

/** QL-102: 2-year difference from the 3-year difference. */
const d2FromD3: Mode = (c) => {
  const { lang, k, frozen } = c;
  const given = k.money[0], R = k.pct[0];
  if (!given || !R) return null;
  const mult = add(fr(3), ratio(R));
  const down = div(given, mult), up = mul(given, mult);
  const mx = `${m(`\\left(3+\\frac{R}{100}\\right)`)}`;
  const calc = `${m(`3+${rTex(R)}=${tex(mult)}`)}`;
  if (sameAnswer({ kind: "money", v: down }, frozen)) {
    return { answer: { kind: "money", v: down }, lines: [
      L(lang, `The 3-year difference is the 2-year difference × ${mx}.`, `3 वर्ष का अंतर = 2 वर्ष का अंतर × ${mx}।`, `3 ਸਾਲ ਦਾ ਫ਼ਰਕ = 2 ਸਾਲ ਦਾ ਫ਼ਰਕ × ${mx}।`),
      L(lang, `${calc}, so the 2-year difference = ${m(`\\frac{${tex(given)}}{${tex(mult)}}=${tex(down)}`)}.`, `${calc}, इसलिए 2 वर्ष का अंतर = ${m(`\\frac{${tex(given)}}{${tex(mult)}}=${tex(down)}`)}।`, `${calc}, ਇਸ ਲਈ 2 ਸਾਲ ਦਾ ਫ਼ਰਕ = ${m(`\\frac{${tex(given)}}{${tex(mult)}}=${tex(down)}`)}।`),
      L(lang, `The 2-year difference is ${money(down)}.`, `2 वर्ष का अंतर ${money(down)} है।`, `2 ਸਾਲ ਦਾ ਫ਼ਰਕ ${money(down)} ਹੈ।`),
    ] };
  }
  if (sameAnswer({ kind: "money", v: up }, frozen)) {
    return { answer: { kind: "money", v: up }, lines: [
      L(lang, `The 3-year difference is the 2-year difference × ${mx}.`, `3 वर्ष का अंतर = 2 वर्ष का अंतर × ${mx}।`, `3 ਸਾਲ ਦਾ ਫ਼ਰਕ = 2 ਸਾਲ ਦਾ ਫ਼ਰਕ × ${mx}।`),
      L(lang, `${calc}, so the 3-year difference = ${m(`${tex(given)}\\times ${tex(mult)}=${tex(up)}`)}.`, `${calc}, इसलिए 3 वर्ष का अंतर = ${m(`${tex(given)}\\times ${tex(mult)}=${tex(up)}`)}।`, `${calc}, ਇਸ ਲਈ 3 ਸਾਲ ਦਾ ਫ਼ਰਕ = ${m(`${tex(given)}\\times ${tex(mult)}=${tex(up)}`)}।`),
      L(lang, `The 3-year difference is ${money(up)}.`, `3 वर्ष का अंतर ${money(up)} है।`, `3 ਸਾਲ ਦਾ ਫ਼ਰਕ ${money(up)} ਹੈ।`),
    ] };
  }
  return null;
};

/** QL-103 / QL-104: rate (and principal) from the 2-year and 3-year differences. */
const fromTwoDifferences = (want: "rate" | "principal"): Mode => (c) => {
  const { lang, k } = c;
  const d2 = k.money[0], d3 = k.money[1];
  if (!d2 || !d3) return null;
  const q = div(d3, d2), r = sub(q, fr(3)), R = mul(r, HUNDRED);
  const lines: string[] = [
    L(lang, `The 3-year difference is the 2-year difference × ${m(`\\left(3+\\frac{R}{100}\\right)`)}, so ${m(`3+\\frac{R}{100}=\\frac{${tex(d3)}}{${tex(d2)}}=${tex(q)}`)}.`, `3 वर्ष का अंतर = 2 वर्ष का अंतर × ${m(`\\left(3+\\frac{R}{100}\\right)`)}, इसलिए ${m(`3+\\frac{R}{100}=\\frac{${tex(d3)}}{${tex(d2)}}=${tex(q)}`)}।`, `3 ਸਾਲ ਦਾ ਫ਼ਰਕ = 2 ਸਾਲ ਦਾ ਫ਼ਰਕ × ${m(`\\left(3+\\frac{R}{100}\\right)`)}, ਇਸ ਲਈ ${m(`3+\\frac{R}{100}=\\frac{${tex(d3)}}{${tex(d2)}}=${tex(q)}`)}।`),
    L(lang, `${m(`\\frac{R}{100}=${tex(q)}-3=${tex(r)}`)}, so the rate = ${m(`${tex(r)}\\times 100=${tex(R)}\\%`)}.`, `${m(`\\frac{R}{100}=${tex(q)}-3=${tex(r)}`)}, इसलिए दर = ${m(`${tex(r)}\\times 100=${tex(R)}\\%`)}।`, `${m(`\\frac{R}{100}=${tex(q)}-3=${tex(r)}`)}, ਇਸ ਲਈ ਦਰ = ${m(`${tex(r)}\\times 100=${tex(R)}\\%`)}।`),
  ];
  if (want === "rate") {
    lines.push(L(lang, `The rate is ${pc(R)} per annum.`, `वार्षिक दर ${pc(R)} है।`, `ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`));
    return { answer: { kind: "pct", v: R }, lines };
  }
  const P = div(d2, pow(r, 2));
  lines.push(L(lang, `The 2-year difference = principal × ${m(`\\left(\\frac{R}{100}\\right)^{2}`)}, so principal = ${m(`\\frac{${tex(d2)}}{${tex(pow(r, 2), 8)}}=${tex(P)}`)}.`, `2 वर्ष का अंतर = मूलधन × ${m(`\\left(\\frac{R}{100}\\right)^{2}`)}, इसलिए मूलधन = ${m(`\\frac{${tex(d2)}}{${tex(pow(r, 2), 8)}}=${tex(P)}`)}।`, `2 ਸਾਲ ਦਾ ਫ਼ਰਕ = ਮੂਲਧਨ × ${m(`\\left(\\frac{R}{100}\\right)^{2}`)}, ਇਸ ਲਈ ਮੂਲਧਨ = ${m(`\\frac{${tex(d2)}}{${tex(pow(r, 2), 8)}}=${tex(P)}`)}।`));
  lines.push(L(lang, `The principal is ${money(P)}.`, `मूलधन ${money(P)} है।`, `ਮੂਲਧਨ ${money(P)} ਹੈ।`));
  return { answer: { kind: "money", v: P }, lines };
};

/** QL-105 / QL-106: consecutive years' interest. */
const fromYearlyInterests = (want: "rate" | "principal"): Mode => (c) => {
  const { lang, k } = c;
  const a = k.money[0], b = k.money[1];
  if (!a || !b) return null;
  const r = div(sub(b, a), a), R = mul(r, HUNDRED);
  const lines: string[] = [
    L(lang, "In compound interest each year's interest is the previous year's interest grown by the rate.", "चक्रवृद्धि ब्याज में हर वर्ष का ब्याज, पिछले वर्ष के ब्याज में दर के अनुसार वृद्धि करने पर मिलता है।", "ਮਿਸ਼ਰਤ ਵਿਆਜ ਵਿੱਚ ਹਰ ਸਾਲ ਦਾ ਵਿਆਜ, ਪਿਛਲੇ ਸਾਲ ਦੇ ਵਿਆਜ ਵਿੱਚ ਦਰ ਅਨੁਸਾਰ ਵਾਧਾ ਕਰਨ ਨਾਲ ਮਿਲਦਾ ਹੈ।"),
    L(lang, `Increase = ${m(`${tex(b)}-${tex(a)}=${tex(sub(b, a))}`)}, so rate = ${m(`\\frac{${tex(sub(b, a))}}{${tex(a)}}\\times 100=${tex(R)}\\%`)}.`, `वृद्धि = ${m(`${tex(b)}-${tex(a)}=${tex(sub(b, a))}`)}, इसलिए दर = ${m(`\\frac{${tex(sub(b, a))}}{${tex(a)}}\\times 100=${tex(R)}\\%`)}।`, `ਵਾਧਾ = ${m(`${tex(b)}-${tex(a)}=${tex(sub(b, a))}`)}, ਇਸ ਲਈ ਦਰ = ${m(`\\frac{${tex(sub(b, a))}}{${tex(a)}}\\times 100=${tex(R)}\\%`)}।`),
  ];
  if (want === "rate") {
    lines.push(L(lang, `The rate is ${pc(R)} per annum.`, `वार्षिक दर ${pc(R)} है।`, `ਸਾਲਾਨਾ ਦਰ ${pc(R)} ਹੈ।`));
    return { answer: { kind: "pct", v: R }, lines };
  }
  // the first of the two given years is year n; walk back to year 1 using the year number in the stem
  let n = 0, first = a, P = a;
  for (let t = 1; t <= 12; t += 1) {
    const f = div(a, pow(add(ONE, r), t - 1)), p = div(f, r);
    if (sameAnswer({ kind: "money", v: p }, c.frozen)) { n = t; first = f; P = p; break; }
  }
  if (!n) return null;
  if (n > 1) lines.push(L(lang, `Year ${n}'s interest ${money(a)} is year 1's interest grown ${n - 1 === 1 ? "once" : `${n - 1} times`} by ${m(`\\left(1+${rTex(R)}\\right)`)}: year 1 interest = ${m(`\\frac{${tex(a)}}{${valueTex(pow(add(ONE, r), n - 1))}}=${tex(first)}`)}.`, `वर्ष ${n} का ब्याज ${money(a)}, वर्ष 1 के ब्याज को ${n - 1} बार ${m(`\\left(1+${rTex(R)}\\right)`)} से गुणा करने पर बना है: वर्ष 1 का ब्याज = ${m(`\\frac{${tex(a)}}{${valueTex(pow(add(ONE, r), n - 1))}}=${tex(first)}`)}।`, `ਸਾਲ ${n} ਦਾ ਵਿਆਜ ${money(a)}, ਸਾਲ 1 ਦੇ ਵਿਆਜ ਨੂੰ ${n - 1} ਵਾਰ ${m(`\\left(1+${rTex(R)}\\right)`)} ਨਾਲ ਗੁਣਾ ਕਰਨ ਨਾਲ ਬਣਿਆ ਹੈ: ਸਾਲ 1 ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(a)}}{${valueTex(pow(add(ONE, r), n - 1))}}=${tex(first)}`)}।`));
  lines.push(L(lang, `Year 1's interest is ${pc(R)} of the principal: principal = ${m(`\\frac{${tex(first)}\\times 100}{${tex(R)}}=${tex(P)}`)}.`, `वर्ष 1 का ब्याज मूलधन का ${pc(R)} है: मूलधन = ${m(`\\frac{${tex(first)}\\times 100}{${tex(R)}}=${tex(P)}`)}।`, `ਸਾਲ 1 ਦਾ ਵਿਆਜ ਮੂਲਧਨ ਦਾ ${pc(R)} ਹੈ: ਮੂਲਧਨ = ${m(`\\frac{${tex(first)}\\times 100}{${tex(R)}}=${tex(P)}`)}।`));
  lines.push(L(lang, `The principal is ${money(P)}.`, `मूलधन ${money(P)} है।`, `ਮੂਲਧਨ ${money(P)} ਹੈ।`));
  return { answer: { kind: "money", v: P }, lines };
};

/** QL-107: first whole year when CI − SI reaches a target. */
const yearsUntilDifference: Mode = (c) => {
  const { lang, k } = c;
  const P = k.money[0], target = k.money[1], R = k.pct[0];
  if (!P || !target || !R) return null;
  const r = ratio(R);
  const rows: string[] = [];
  for (let n = 1; n <= 12; n += 1) {
    const ci = sub(mul(P, pow(add(ONE, r), n)), P), si = mul(mul(P, r), fr(n)), d = sub(ci, si);
    rows.push(`${n}: ${tex(d, 8)}`);
    if (!lt(d, target)) {
      return { answer: { kind: "years", v: fr(n) }, lines: [
        L(lang, `Compare CI − SI year by year. CI = ${m(`P\\left(1+${rTex(R)}\\right)^{n}-P`)}, SI = ${m(`\\frac{P\\times ${tex(R)}\\times n}{100}`)}.`, `साल दर साल CI − SI की तुलना करें। CI = ${m(`P\\left(1+${rTex(R)}\\right)^{n}-P`)}, SI = ${m(`\\frac{P\\times ${tex(R)}\\times n}{100}`)}।`, `ਸਾਲ ਦਰ ਸਾਲ CI − SI ਦੀ ਤੁਲਨਾ ਕਰੋ। CI = ${m(`P\\left(1+${rTex(R)}\\right)^{n}-P`)}, SI = ${m(`\\frac{P\\times ${tex(R)}\\times n}{100}`)}।`),
        L(lang, `CI − SI for n = 1, 2, … : ${m(rows.join(",\\ "))} (year : difference).`, `n = 1, 2, … के लिए CI − SI : ${m(rows.join(",\\ "))} (वर्ष : अंतर)।`, `n = 1, 2, … ਲਈ CI − SI : ${m(rows.join(",\\ "))} (ਸਾਲ : ਫ਼ਰਕ)।`),
        L(lang, `The difference first reaches ${money(target)} in year ${n}.`, `अंतर पहली बार ${money(target)} तक वर्ष ${n} में पहुँचता है।`, `ਫ਼ਰਕ ਪਹਿਲੀ ਵਾਰ ${money(target)} ਤੱਕ ਸਾਲ ${n} ਵਿੱਚ ਪਹੁੰਚਦਾ ਹੈ।`),
        L(lang, `So ${n} complete years are needed.`, `अतः ${n} पूरे वर्ष चाहिए।`, `ਇਸ ਲਈ ${n} ਪੂਰੇ ਸਾਲ ਚਾਹੀਦੇ ਹਨ।`),
      ] };
    }
  }
  return null;
};

/** QL-108: first-year interest from how much the second year's interest exceeds it. */
const firstYearFromExcess: Mode = (c) => {
  const { lang, k } = c;
  const excess = k.money[0], R = k.pct[0];
  if (!excess || !R) return null;
  const I1 = div(excess, ratio(R));
  return { answer: { kind: "money", v: I1 }, lines: [
    L(lang, "The second year's interest is the first year's interest plus interest on that first-year interest.", "दूसरे वर्ष का ब्याज = पहले वर्ष का ब्याज + उस ब्याज पर लगा ब्याज।", "ਦੂਜੇ ਸਾਲ ਦਾ ਵਿਆਜ = ਪਹਿਲੇ ਸਾਲ ਦਾ ਵਿਆਜ + ਉਸ ਵਿਆਜ ਉੱਤੇ ਲੱਗਿਆ ਵਿਆਜ।"),
    L(lang, `So the excess ${money(excess)} is ${pc(R)} of the first year's interest.`, `इसलिए अधिक ${money(excess)}, पहले वर्ष के ब्याज का ${pc(R)} है।`, `ਇਸ ਲਈ ਵੱਧ ${money(excess)}, ਪਹਿਲੇ ਸਾਲ ਦੇ ਵਿਆਜ ਦਾ ${pc(R)} ਹੈ।`),
    L(lang, `First year's interest = ${m(`\\frac{${tex(excess)}\\times 100}{${tex(R)}}=${tex(I1)}`)}.`, `पहले वर्ष का ब्याज = ${m(`\\frac{${tex(excess)}\\times 100}{${tex(R)}}=${tex(I1)}`)}।`, `ਪਹਿਲੇ ਸਾਲ ਦਾ ਵਿਆਜ = ${m(`\\frac{${tex(excess)}\\times 100}{${tex(R)}}=${tex(I1)}`)}।`),
    L(lang, `The first-year interest is ${money(I1)}.`, `पहले वर्ष का ब्याज ${money(I1)} है।`, `ਪਹਿਲੇ ਸਾਲ ਦਾ ਵਿਆਜ ${money(I1)} ਹੈ।`),
  ] };
};

const RAW_CP006: Record<string, Mode> = {
  "INT-QL-096": twoYearDifference,
  "INT-QL-097": threeYearDifference,
  "INT-QL-098": principalFromD2,
  "INT-QL-099": rateFromD2,
  "INT-QL-100": fromSiAndCi("rate"),
  "INT-QL-101": fromSiAndCi("principal"),
  "INT-QL-102": d2FromD3,
  "INT-QL-103": fromTwoDifferences("rate"),
  "INT-QL-104": fromTwoDifferences("principal"),
  "INT-QL-105": fromYearlyInterests("rate"),
  "INT-QL-106": fromYearlyInterests("principal"),
  "INT-QL-107": yearsUntilDifference,
  "INT-QL-108": firstYearFromExcess,
};
void isZero; void texFrac; void eq;

/** hi/pa prose spells the two interests out in words: CI and SI are English abbreviations. */
const nativeWords = (lang: Lang, line: string): string => {
  if (lang === "hi") return line.replace(/CI\s*[−-]\s*SI/g, "चक्रवृद्धि ब्याज − साधारण ब्याज").replace(/\bCI\b/g, "चक्रवृद्धि ब्याज").replace(/\bSI\b/g, "साधारण ब्याज");
  if (lang === "pa") return line.replace(/CI\s*[−-]\s*SI/g, "ਮਿਸ਼ਰਤ ਵਿਆਜ − ਸਧਾਰਣ ਵਿਆਜ").replace(/\bCI\b/g, "ਮਿਸ਼ਰਤ ਵਿਆਜ").replace(/\bSI\b/g, "ਸਧਾਰਣ ਵਿਆਜ");
  return line;
};
const wrap = (mode: Mode): Mode => (c) => {
  const out = mode(c);
  return out ? { answer: out.answer, lines: out.lines.map((l) => nativeWords(c.lang, l)) } : null;
};

export const MODES_CP006: Readonly<Record<string, Mode>> = Object.freeze(
  Object.fromEntries(Object.entries(RAW_CP006).map(([id, mode]) => [id, wrap(mode)])),
);
