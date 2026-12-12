import { L, ONE, add, div, eq, fr, mul, m, pct, pow, roundTo, sub, tex, texFrac, type Fr } from "./core";
import { factor } from "./compound-kit";
import { sameAnswer } from "./parse";
import { T, annuityFactor, approx, gTex, intsIn, isHalfYear, ledgerLine, moneyMatches, partsTex, per, rup, walk } from "./ledger-kit";
import type { Mode } from "./types";

/* Loans, instalments and sinking funds, CP-008. Idea used throughout: money paid later is worth less today,
   so a loan equals the "value today" of all its instalments. */

/** QL-116 (end of period) and QL-120 (start of period): equal instalment that clears a loan. */
const instalmentFromLoan = (start: boolean): Mode => (c) => {
  const { lang, k, frozen, stem } = c;
  const loan = k.money[0], R = k.pct[0];
  if (!loan || !R) return null;
  const half = isHalfYear(stem), g = factor(R);
  for (const n of intsIn(k.num)) {
    const { parts, sum } = annuityFactor(g, n, start);
    const X = div(loan, sum);
    if (!moneyMatches(X, frozen)) continue;
    const P = per(lang, half);
    return { answer: { kind: "money", v: X }, lines: [
      L(lang,
        start ? `Each payment is made at the start of a ${P}, before that ${P}'s interest. A payment made later is worth less today, so the loan equals the value today of all ${n} payments.` : `Each payment is made at the end of a ${P}. A payment made later is worth less today, so the loan equals the value today of all ${n} payments.`,
        start ? `हर भुगतान ${P} की शुरुआत में, उस ${P} का ब्याज लगने से पहले होता है। देर से दिया गया भुगतान आज कम मूल्य का होता है, इसलिए ऋण = सभी ${n} भुगतानों का आज का मूल्य।` : `हर भुगतान ${P} के अंत में होता है। देर से दिया गया भुगतान आज कम मूल्य का होता है, इसलिए ऋण = सभी ${n} भुगतानों का आज का मूल्य।`,
        start ? `ਹਰ ਭੁਗਤਾਨ ${P} ਦੀ ਸ਼ੁਰੂਆਤ ਵਿੱਚ, ਉਸ ${P} ਦਾ ਵਿਆਜ ਲੱਗਣ ਤੋਂ ਪਹਿਲਾਂ ਹੁੰਦਾ ਹੈ। ਦੇਰ ਨਾਲ ਦਿੱਤਾ ਭੁਗਤਾਨ ਅੱਜ ਘੱਟ ਮੁੱਲ ਦਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਕਰਜ਼ਾ = ਸਾਰੇ ${n} ਭੁਗਤਾਨਾਂ ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ।` : `ਹਰ ਭੁਗਤਾਨ ${P} ਦੇ ਅੰਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ। ਦੇਰ ਨਾਲ ਦਿੱਤਾ ਭੁਗਤਾਨ ਅੱਜ ਘੱਟ ਮੁੱਲ ਦਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਕਰਜ਼ਾ = ਸਾਰੇ ${n} ਭੁਗਤਾਨਾਂ ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ।`),
      L(lang, `With ${pct(R)} per ${P}, ₹1 grows to ${m(gTex(g))} each ${P}, so the value today of ₹1 paid later is divided by ${m(gTex(g))} for each ${P} of waiting.`, `${pct(R)} प्रति ${P} पर ₹1 हर ${P} ${m(gTex(g))} गुना हो जाता है, इसलिए जितने ${P} बाद ₹1 मिलता है, उतनी बार ${m(gTex(g))} से भाग देकर आज का मूल्य मिलता है।`, `${pct(R)} ਪ੍ਰਤੀ ${P} ਉੱਤੇ ₹1 ਹਰ ${P} ${m(gTex(g))} ਗੁਣਾ ਹੋ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਜਿੰਨੇ ${P} ਬਾਅਦ ₹1 ਮਿਲਦਾ ਹੈ, ਓਨੀ ਵਾਰ ${m(gTex(g))} ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਅੱਜ ਦਾ ਮੁੱਲ ਮਿਲਦਾ ਹੈ।`),
      L(lang, `Value today of ₹1 paid in each of the ${n} payments: ${m(`${partsTex(parts)}=${texFrac(sum)}`)}.`, `${n} भुगतानों में ₹1-₹1 देने का आज का कुल मूल्य: ${m(`${partsTex(parts)}=${texFrac(sum)}`)}।`, `${n} ਭੁਗਤਾਨਾਂ ਵਿੱਚ ₹1-₹1 ਦੇਣ ਦਾ ਅੱਜ ਦਾ ਕੁੱਲ ਮੁੱਲ: ${m(`${partsTex(parts)}=${texFrac(sum)}`)}।`),
      L(lang, `So ${m(`\\text{payment}\\times ${texFrac(sum)}=${T(loan)}`)}, giving payment = ${m(`${T(loan)}\\div ${texFrac(sum)}=${T(X)}`)}.`, `इसलिए ${m(`\\text{भुगतान}\\times ${texFrac(sum)}=${T(loan)}`)}, अतः भुगतान = ${m(`${T(loan)}\\div ${texFrac(sum)}=${T(X)}`)}।`, `ਇਸ ਲਈ ${m(`\\text{ਭੁਗਤਾਨ}\\times ${texFrac(sum)}=${T(loan)}`)}, ਅਤੇ ਭੁਗਤਾਨ = ${m(`${T(loan)}\\div ${texFrac(sum)}=${T(X)}`)}।`),
      L(lang, `Each payment is ${rup(X)}.`, `हर भुगतान ${rup(X)} है।`, `ਹਰ ਭੁਗਤਾਨ ${rup(X)} ਹੈ।`),
    ] };
  }
  return null;
};

/** QL-117: loan that equal instalments clear. */
const loanFromInstalments: Mode = (c) => {
  const { lang, k, frozen, stem } = c;
  const X = k.money[0], R = k.pct[0];
  if (!X || !R) return null;
  const half = isHalfYear(stem), g = factor(R), P = per(lang, half);
  for (const n of intsIn(k.num)) {
    const { parts, sum } = annuityFactor(g, n, false);
    const loan = mul(X, sum);
    if (!moneyMatches(loan, frozen)) continue;
    const each = parts.map((p) => mul(X, p));
    return { answer: { kind: "money", v: loan }, lines: [
      L(lang, `The amount financed equals the value today of all ${n} payments, because a payment made later is worth less today.`, `वित्तपोषित राशि = सभी ${n} भुगतानों का आज का मूल्य, क्योंकि देर से दिया भुगतान आज कम मूल्य का होता है।`, `ਵਿੱਤ ਕੀਤੀ ਰਕਮ = ਸਾਰੇ ${n} ਭੁਗਤਾਨਾਂ ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ, ਕਿਉਂਕਿ ਦੇਰ ਨਾਲ ਦਿੱਤਾ ਭੁਗਤਾਨ ਅੱਜ ਘੱਟ ਮੁੱਲ ਦਾ ਹੁੰਦਾ ਹੈ।`),
      L(lang, `At ${pct(R)} per ${P}, each ${P} of waiting divides by ${m(gTex(g))}. Value today of the payments: ${m(each.map((v, i) => `\\frac{${T(X)}}{${gTex(pow(g, i + 1))}}`).join("+"))}.`, `${pct(R)} प्रति ${P} पर हर ${P} की प्रतीक्षा पर ${m(gTex(g))} से भाग लगता है। भुगतानों का आज का मूल्य: ${m(each.map((v, i) => `\\frac{${T(X)}}{${gTex(pow(g, i + 1))}}`).join("+"))}।`, `${pct(R)} ਪ੍ਰਤੀ ${P} ਉੱਤੇ ਹਰ ${P} ਦੀ ਉਡੀਕ ਨਾਲ ${m(gTex(g))} ਨਾਲ ਭਾਗ ਲੱਗਦਾ ਹੈ। ਭੁਗਤਾਨਾਂ ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ: ${m(each.map((v, i) => `\\frac{${T(X)}}{${gTex(pow(g, i + 1))}}`).join("+"))}।`),
      L(lang, `These are ${m(each.map((v) => T(v)).join(",\\ "))}.`, `ये क्रमशः ${m(each.map((v) => T(v)).join(",\\ "))} हैं।`, `ਇਹ ਕ੍ਰਮਵਾਰ ${m(each.map((v) => T(v)).join(",\\ "))} ਹਨ।`),
      L(lang, `Add them: ${m(`${each.map((v) => T(v)).join("+")}=${T(loan)}`)}.`, `जोड़ने पर: ${m(`${each.map((v) => T(v)).join("+")}=${T(loan)}`)}।`, `ਜੋੜਨ ਤੇ: ${m(`${each.map((v) => T(v)).join("+")}=${T(loan)}`)}।`),
      L(lang, `The amount financed was ${rup(loan)}.`, `वित्तपोषित राशि ${rup(loan)} थी।`, `ਵਿੱਤ ਕੀਤੀ ਰਕਮ ${rup(loan)} ਸੀ।`),
    ] };
  }
  return null;
};

/** QL-118: balance still due right after a given instalment. */
const balanceAfter: Mode = (c) => {
  const { lang, k, frozen, stem } = c;
  const loan = k.money[0], X = k.money[1], R = k.pct[0];
  if (!loan || !X || !R) return null;
  const half = isHalfYear(stem), g = factor(R);
  for (const p of intsIn(k.num)) {
    const bals = walk(loan, g, Array.from({ length: p }, () => X));
    if (!moneyMatches(bals[p - 1]!, frozen)) continue;
    const lines: string[] = [
      L(lang, `Each ${per(lang, half)}, interest is added first and then the instalment is subtracted: new balance = old balance × ${m(gTex(g))} − instalment.`, `हर ${per(lang, half)} पहले ब्याज जुड़ता है, फिर किस्त घटती है: नया शेष = पुराना शेष × ${m(gTex(g))} − किस्त।`, `ਹਰ ${per(lang, half)} ਪਹਿਲਾਂ ਵਿਆਜ ਜੁੜਦਾ ਹੈ, ਫਿਰ ਕਿਸ਼ਤ ਘਟਦੀ ਹੈ: ਨਵਾਂ ਬਕਾਇਆ = ਪੁਰਾਣਾ ਬਕਾਇਆ × ${m(gTex(g))} − ਕਿਸ਼ਤ।`),
    ];
    bals.forEach((after, i) => lines.push(ledgerLine(lang, i + 1, half, i === 0 ? loan : bals[i - 1]!, g, X, after)));
    lines.push(L(lang, `Right after instalment ${p}, ${rup(bals[p - 1]!)} is still due.`, `किस्त ${p} के तुरंत बाद ${rup(bals[p - 1]!)} बकाया है।`, `ਕਿਸ਼ਤ ${p} ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ${rup(bals[p - 1]!)} ਬਕਾਇਆ ਹੈ।`));
    return { answer: { kind: "money", v: bals[p - 1]! }, lines };
  }
  return null;
};

/** QL-119: the last, smaller payment that clears the account. */
const finalBalancingPayment: Mode = (c) => {
  const { lang, k, frozen, stem } = c;
  const open = k.money[0], X = k.money[1], R = k.pct[0];
  if (!open || !X || !R) return null;
  const half = isHalfYear(stem), g = factor(R), P = per(lang, half);
  for (const p of intsIn(k.num)) {
    const bals = walk(open, g, Array.from({ length: p }, () => X));
    const last = mul(bals[p - 1]!, g);
    if (!moneyMatches(last, frozen)) continue;
    const lines: string[] = [
      L(lang, `Each ${P}, interest is added first and then the payment is made. Follow the account through the ${p} regular payments of ${rup(X)}.`, `हर ${P} पहले ब्याज जुड़ता है, फिर भुगतान होता है। ${rup(X)} के ${p} नियमित भुगतानों तक खाते को देखें।`, `ਹਰ ${P} ਪਹਿਲਾਂ ਵਿਆਜ ਜੁੜਦਾ ਹੈ, ਫਿਰ ਭੁਗਤਾਨ ਹੁੰਦਾ ਹੈ। ${rup(X)} ਦੇ ${p} ਨਿਯਮਿਤ ਭੁਗਤਾਨਾਂ ਤੱਕ ਖਾਤੇ ਨੂੰ ਵੇਖੋ।`),
    ];
    bals.forEach((after, i) => lines.push(ledgerLine(lang, i + 1, half, i === 0 ? open : bals[i - 1]!, g, X, after)));
    lines.push(L(lang, `One more ${P}: interest is added, so the account holds ${m(`${T(bals[p - 1]!)}\\times ${gTex(g)}${approx(last)}${T(last)}`)}.`, `एक और ${P}: ब्याज जुड़ता है, इसलिए खाते में ${m(`${T(bals[p - 1]!)}\\times ${gTex(g)}${approx(last)}${T(last)}`)} हो जाता है।`, `ਇੱਕ ਹੋਰ ${P}: ਵਿਆਜ ਜੁੜਦਾ ਹੈ, ਇਸ ਲਈ ਖਾਤੇ ਵਿੱਚ ${m(`${T(bals[p - 1]!)}\\times ${gTex(g)}${approx(last)}${T(last)}`)} ਹੋ ਜਾਂਦਾ ਹੈ।`));
    lines.push(L(lang, `Paying exactly ${rup(last)} at the end clears the account.`, `अंत में ठीक ${rup(last)} देने से खाता शून्य हो जाता है।`, `ਅੰਤ ਵਿੱਚ ਬਿਲਕੁਲ ${rup(last)} ਦੇਣ ਨਾਲ ਖਾਤਾ ਸਿਫ਼ਰ ਹੋ ਜਾਂਦਾ ਹੈ।`));
    return { answer: { kind: "money", v: roundTo(last, 2) }, lines };
  }
  return null;
};

/** QL-121: rate at which equal instalments clear the loan. */
const rateFromInstalments: Mode = (c) => {
  const { lang, k, frozen, stem } = c;
  const loan = k.money[0], X = k.money[1];
  if (!loan || !X) return null;
  const half = isHalfYear(stem), P = per(lang, half);
  for (const n of intsIn(k.num)) {
    for (let r2 = 1; r2 <= 120; r2 += 1) {
      const R = fr(r2, 2), g = factor(R), bals = walk(loan, g, Array.from({ length: n }, () => X));
      if (!eq(bals[n - 1]!, fr(0)) || !sameAnswer({ kind: "pct", v: R }, frozen)) continue;
      const lines: string[] = [
        L(lang, `The rate is unknown, so test a rate and see whether the loan of ${rup(loan)} is cleared by ${n} payments of ${rup(X)}. Try ${pct(R)}: each ${P} the balance becomes old balance × ${m(gTex(g))} − ${rup(X)}.`, `दर नहीं दी है, इसलिए एक दर आज़माकर देखें कि ${rup(loan)} का ऋण ${rup(X)} के ${n} भुगतानों से चुकता होता है या नहीं। ${pct(R)} आज़माएँ: हर ${P} नया शेष = पुराना शेष × ${m(gTex(g))} − ${rup(X)}।`, `ਦਰ ਨਹੀਂ ਦਿੱਤੀ, ਇਸ ਲਈ ਇੱਕ ਦਰ ਅਜ਼ਮਾ ਕੇ ਵੇਖੋ ਕਿ ${rup(loan)} ਦਾ ਕਰਜ਼ਾ ${rup(X)} ਦੇ ${n} ਭੁਗਤਾਨਾਂ ਨਾਲ ਮੁੱਕਦਾ ਹੈ ਜਾਂ ਨਹੀਂ। ${pct(R)} ਅਜ਼ਮਾਓ: ਹਰ ${P} ਨਵਾਂ ਬਕਾਇਆ = ਪੁਰਾਣਾ ਬਕਾਇਆ × ${m(gTex(g))} − ${rup(X)}।`),
      ];
      bals.forEach((after, i) => lines.push(ledgerLine(lang, i + 1, half, i === 0 ? loan : bals[i - 1]!, g, X, after)));
      lines.push(L(lang, `The balance is exactly ₹0 after the last payment, so the rate is ${pct(R)} per ${P}.`, `अंतिम भुगतान के बाद शेष ठीक ₹0 है, इसलिए दर ${pct(R)} प्रति ${P} है।`, `ਆਖਰੀ ਭੁਗਤਾਨ ਤੋਂ ਬਾਅਦ ਬਕਾਇਆ ਬਿਲਕੁਲ ₹0 ਹੈ, ਇਸ ਲਈ ਦਰ ${pct(R)} ਪ੍ਰਤੀ ${P} ਹੈ।`));
      return { answer: { kind: "pct", v: R }, lines };
    }
  }
  return null;
};

/** QL-122: value of a fund built by equal deposits. */
const fundFromDeposits: Mode = (c) => {
  const { lang, k, frozen, stem } = c;
  const X = k.money.find((v) => v.n !== 0n), R = k.pct[0];
  if (!X || !R) return null;
  const half = isHalfYear(stem), g = factor(R), P = per(lang, half);
  for (const n of intsIn(k.num)) {
    let f = fr(0);
    const vals: Fr[] = [];
    for (let i = 0; i < n; i += 1) { f = add(mul(f, g), X); vals.push(f); }
    if (!moneyMatches(f, frozen)) continue;
    const lines: string[] = [
      L(lang, `Each ${P} the fund first earns interest, then the new deposit of ${rup(X)} is added: new fund = old fund × ${m(gTex(g))} + ${rup(X)}.`, `हर ${P} फंड पहले ब्याज कमाता है, फिर ${rup(X)} की नई जमा जुड़ती है: नया फंड = पुराना फंड × ${m(gTex(g))} + ${rup(X)}।`, `ਹਰ ${P} ਫੰਡ ਪਹਿਲਾਂ ਵਿਆਜ ਕਮਾਉਂਦਾ ਹੈ, ਫਿਰ ${rup(X)} ਦੀ ਨਵੀਂ ਜਮ੍ਹਾਂ ਜੁੜਦੀ ਹੈ: ਨਵਾਂ ਫੰਡ = ਪੁਰਾਣਾ ਫੰਡ × ${m(gTex(g))} + ${rup(X)}।`),
      L(lang, `After deposit 1 the fund is ${rup(X)}.`, `जमा 1 के बाद फंड ${rup(X)} है।`, `ਜਮ੍ਹਾਂ 1 ਤੋਂ ਬਾਅਦ ਫੰਡ ${rup(X)} ਹੈ।`),
    ];
    for (let i = 1; i < n; i += 1) lines.push(L(lang, `Deposit ${i + 1}: ${m(`${T(vals[i - 1]!)}\\times ${gTex(g)}+${T(X)}${approx(vals[i]!)}${T(vals[i]!)}`)}.`, `जमा ${i + 1}: ${m(`${T(vals[i - 1]!)}\\times ${gTex(g)}+${T(X)}${approx(vals[i]!)}${T(vals[i]!)}`)}।`, `ਜਮ੍ਹਾਂ ${i + 1}: ${m(`${T(vals[i - 1]!)}\\times ${gTex(g)}+${T(X)}${approx(vals[i]!)}${T(vals[i]!)}`)}।`));
    lines.push(L(lang, `Right after the last deposit, the fund is ${rup(f)}.`, `अंतिम जमा के तुरंत बाद फंड ${rup(f)} है।`, `ਆਖਰੀ ਜਮ੍ਹਾਂ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਫੰਡ ${rup(f)} ਹੈ।`));
    return { answer: { kind: "money", v: roundTo(f, 2) }, lines };
  }
  return null;
};

/** QL-123: extra to add at the end when an instalment is missed. */
const missedInstalment: Mode = (c) => {
  const { lang, k, frozen, stem } = c;
  const X = k.money[0], R = k.pct[0];
  if (!X || !R) return null;
  const half = isHalfYear(stem), g = factor(R), P = per(lang, half);
  const ints = intsIn(k.num);
  for (const n of ints) for (const miss of ints) {
    if (miss >= n) continue;
    const gap = n - miss, extra = mul(X, pow(g, gap));
    if (!moneyMatches(extra, frozen)) continue;
    return { answer: { kind: "money", v: roundTo(extra, 2) }, lines: [
      L(lang, `A missed instalment is still owed, and it keeps earning interest until the last due date.`, `छूटी हुई किस्त फिर भी देय रहती है और अंतिम देय तिथि तक उस पर ब्याज लगता रहता है।`, `ਛੁੱਟੀ ਹੋਈ ਕਿਸ਼ਤ ਫਿਰ ਵੀ ਦੇਣੀ ਹੁੰਦੀ ਹੈ ਅਤੇ ਆਖਰੀ ਤਾਰੀਖ਼ ਤੱਕ ਉਸ ਉੱਤੇ ਵਿਆਜ ਲੱਗਦਾ ਰਹਿੰਦਾ ਹੈ।`),
      L(lang, `The missed ${rup(X)} was due after ${P} ${miss}; the last instalment is after ${P} ${n}. That is ${gap} ${P}${gap === 1 ? "" : "s"} of interest at ${pct(R)}.`, `छूटी हुई ${rup(X)} की किस्त ${P} ${miss} के अंत में देय थी; अंतिम किस्त ${P} ${n} के अंत में है। यानी ${pct(R)} पर ${gap} ${P} का ब्याज।`, `ਛੁੱਟੀ ਹੋਈ ${rup(X)} ਦੀ ਕਿਸ਼ਤ ${P} ${miss} ਦੇ ਅੰਤ ਵਿੱਚ ਬਣਦੀ ਸੀ; ਆਖਰੀ ਕਿਸ਼ਤ ${P} ${n} ਦੇ ਅੰਤ ਵਿੱਚ ਹੈ। ਯਾਨੀ ${pct(R)} ਉੱਤੇ ${gap} ${P} ਦਾ ਵਿਆਜ।`),
      L(lang, `Each ${P} multiplies it by ${m(gTex(g))}: ${m(`${T(X)}\\times ${gap === 1 ? gTex(g) : `${gTex(g)}^{${gap}}`}${approx(extra)}${T(extra)}`)}.`, `हर ${P} यह ${m(gTex(g))} गुना होता है: ${m(`${T(X)}\\times ${gap === 1 ? gTex(g) : `${gTex(g)}^{${gap}}`}${approx(extra)}${T(extra)}`)}।`, `ਹਰ ${P} ਇਹ ${m(gTex(g))} ਗੁਣਾ ਹੁੰਦਾ ਹੈ: ${m(`${T(X)}\\times ${gap === 1 ? gTex(g) : `${gTex(g)}^{${gap}}`}${approx(extra)}${T(extra)}`)}।`),
      L(lang, `So ${rup(extra)} must be added to the final instalment.`, `इसलिए अंतिम किस्त में ${rup(extra)} और जोड़ना होगा।`, `ਇਸ ਲਈ ਆਖਰੀ ਕਿਸ਼ਤ ਵਿੱਚ ${rup(extra)} ਹੋਰ ਜੋੜਨੇ ਪੈਣਗੇ।`),
    ] };
  }
  return null;
};

/** QL-124: how much the instalment differs between two rates. */
const twoRateInstalments: Mode = (c) => {
  const { lang, k, frozen, stem } = c;
  const loan = k.money[0], R1 = k.pct[0], R2 = k.pct[1];
  if (!loan || !R1 || !R2) return null;
  const half = isHalfYear(stem), P = per(lang, half);
  for (const n of intsIn(k.num)) {
    const one = (R: Fr) => div(loan, annuityFactor(factor(R), n, false).sum);
    const X1 = one(R1), X2 = one(R2), d = sub(X2, X1);
    const diff = d.n < 0n ? sub(X1, X2) : d;
    if (!moneyMatches(diff, frozen)) continue;
    const s1 = annuityFactor(factor(R1), n, false).sum, s2 = annuityFactor(factor(R2), n, false).sum;
    return { answer: { kind: "money", v: roundTo(diff, 2) }, lines: [
      L(lang, `For each rate, the loan equals the value today of the ${n} equal instalments. So instalment = loan ÷ (value today of ₹1 paid in each of the ${n} ${P}s).`, `हर दर के लिए ऋण = ${n} बराबर किस्तों का आज का मूल्य। अतः किस्त = ऋण ÷ (${n} ${P} में ₹1-₹1 देने का आज का मूल्य)।`, `ਹਰ ਦਰ ਲਈ ਕਰਜ਼ਾ = ${n} ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ। ਇਸ ਲਈ ਕਿਸ਼ਤ = ਕਰਜ਼ਾ ÷ (${n} ${P} ਵਿੱਚ ₹1-₹1 ਦੇਣ ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ)।`),
      L(lang, `At ${pct(R1)}: value today of ₹1 each ${P} = ${m(texFrac(s1))}, so instalment = ${m(`${T(loan)}\\div ${texFrac(s1)}${approx(X1)}${T(X1)}`)}.`, `${pct(R1)} पर: हर ${P} ₹1 का आज का मूल्य = ${m(texFrac(s1))}, अतः किस्त = ${m(`${T(loan)}\\div ${texFrac(s1)}${approx(X1)}${T(X1)}`)}।`, `${pct(R1)} ਉੱਤੇ: ਹਰ ${P} ₹1 ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ = ${m(texFrac(s1))}, ਇਸ ਲਈ ਕਿਸ਼ਤ = ${m(`${T(loan)}\\div ${texFrac(s1)}${approx(X1)}${T(X1)}`)}।`),
      L(lang, `At ${pct(R2)}: value today of ₹1 each ${P} = ${m(texFrac(s2))}, so instalment = ${m(`${T(loan)}\\div ${texFrac(s2)}${approx(X2)}${T(X2)}`)}.`, `${pct(R2)} पर: हर ${P} ₹1 का आज का मूल्य = ${m(texFrac(s2))}, अतः किस्त = ${m(`${T(loan)}\\div ${texFrac(s2)}${approx(X2)}${T(X2)}`)}।`, `${pct(R2)} ਉੱਤੇ: ਹਰ ${P} ₹1 ਦਾ ਅੱਜ ਦਾ ਮੁੱਲ = ${m(texFrac(s2))}, ਇਸ ਲਈ ਕਿਸ਼ਤ = ${m(`${T(loan)}\\div ${texFrac(s2)}${approx(X2)}${T(X2)}`)}।`),
      L(lang, `Difference of the exact (unrounded) instalments: ${m(`X_{2}-X_{1}\\approx ${T(diff)}`)}. Subtract before rounding, because rounding each instalment first can change the last paisa.`, `बिना पूर्णांकन की सटीक किस्तों का अंतर: ${m(`X_{2}-X_{1}\\approx ${T(diff)}`)}। घटाना पूर्णांकन से पहले करें, क्योंकि पहले हर किस्त को पूर्णांकित करने से अंतिम पैसा बदल सकता है।`, `ਬਿਨਾਂ ਗੋਲ ਕੀਤੀਆਂ ਸਹੀ ਕਿਸ਼ਤਾਂ ਦਾ ਫ਼ਰਕ: ${m(`X_{2}-X_{1}\\approx ${T(diff)}`)}। ਘਟਾਉਣਾ ਗੋਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਰੋ, ਕਿਉਂਕਿ ਪਹਿਲਾਂ ਹਰ ਕਿਸ਼ਤ ਨੂੰ ਗੋਲ ਕਰਨ ਨਾਲ ਆਖਰੀ ਪੈਸਾ ਬਦਲ ਸਕਦਾ ਹੈ।`),
      L(lang, `The instalments differ by ${rup(diff)}.`, `किस्तों का अंतर ${rup(diff)} है।`, `ਕਿਸ਼ਤਾਂ ਦਾ ਫ਼ਰਕ ${rup(diff)} ਹੈ।`),
    ] };
  }
  return null;
};

void ONE; void tex;

export const MODES_CP008: Readonly<Record<string, Mode>> = Object.freeze({
  "INT-QL-116": instalmentFromLoan(false),
  "INT-QL-117": loanFromInstalments,
  "INT-QL-118": balanceAfter,
  "INT-QL-119": finalBalancingPayment,
  "INT-QL-120": instalmentFromLoan(true),
  "INT-QL-121": rateFromInstalments,
  "INT-QL-122": fundFromDeposits,
  "INT-QL-123": missedInstalment,
  "INT-QL-124": twoRateInstalments,
});
