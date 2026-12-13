/** Quant scenarios: profit and discount, simple interest, time and work, pipes, mixtures, mensuration. */

import type { Lang, Rng } from "../core.ts";
import { pickNames, type Person } from "../names.ts";
import type { QuantFact, QuantScenario, QuantTemplate, Vals } from "./engine.ts";
import { F, T, V, UNIT, gcdN, isWhole, num, ratio, rupees } from "./kit.ts";

const g = (person: Person, m: string, f: string) => (person.g === "f" ? f : m);

// ---------------------------------------------------------------- profit, loss and discount

export const profitTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const C = rng.int(4, 40) * 50;
  const p = rng.pick([10, 12.5, 15, 20, 25, 30, 40]);
  const S = (C * (100 + p)) / 100;
  const d = rng.pick([5, 10, 12.5, 15, 20, 25]);
  const M = (S * 100) / (100 - d);
  if (!isWhole(S) || !isWhole(M)) return undefined;
  const facts: QuantFact[] = [
    F("profitPct", { S: 1, C: -(100 + p) / 100 },
      T(`The article was sold at a profit of ${p}%.`, `वस्तु को ${p}% लाभ पर बेचा गया।`, `ਵਸਤੂ ${p}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚੀ ਗਈ।`),
      `S = ${num((100 + p) / 100)}C`),
    F("discount", { S: 1, M: -(100 - d) / 100 },
      T(`A discount of ${d}% was given on the marked price.`, `अंकित मूल्य पर ${d}% की छूट दी गई।`, `ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ${d}% ਛੋਟ ਦਿੱਤੀ ਗਈ।`),
      `S = ${num((100 - d) / 100)}M`),
    F("sp", { S: 1 },
      T(`The selling price of the article was ${rupees(S)}.`, `वस्तु का विक्रय मूल्य ${rupees(S)} था।`, `ਵਸਤੂ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ${rupees(S)} ਸੀ।`),
      `S = ${S}`),
    F("mp", { M: 1 },
      T(`The marked price of the article was ${rupees(M)}.`, `वस्तु का अंकित मूल्य ${rupees(M)} था।`, `ਵਸਤੂ ਦਾ ਅੰਕਿਤ ਮੁੱਲ ${rupees(M)} ਸੀ।`),
      `M = ${M}`),
    F("markup", { M: 1, C: -1 },
      T(`The marked price was ${rupees(M - C)} more than the cost price.`, `अंकित मूल्य क्रय मूल्य से ${rupees(M - C)} अधिक था।`, `ਅੰਕਿਤ ਮੁੱਲ ਖ਼ਰੀਦ ਮੁੱਲ ਤੋਂ ${rupees(M - C)} ਵੱਧ ਸੀ।`),
      `M − C = ${M - C}`),
    F("profitAmt", { S: 1, C: -1 },
      T(`The profit earned on the article was ${rupees(S - C)}.`, `वस्तु पर ${rupees(S - C)} का लाभ हुआ।`, `ਵਸਤੂ 'ਤੇ ${rupees(S - C)} ਦਾ ਮੁਨਾਫ਼ਾ ਹੋਇਆ।`),
      `S − C = ${S - C}`),
  ];
  const m = ((M - C) * 100) / C;
  if (isWhole(m * 2) && m > 0 && m <= 100) {
    facts.push(F("markupPct", { M: 1, C: -(100 + m) / 100 },
      T(`The article was marked ${num(m)}% above its cost price.`, `वस्तु का अंकित मूल्य उसके क्रय मूल्य से ${num(m)}% अधिक रखा गया।`, `ਵਸਤੂ ਦਾ ਅੰਕਿਤ ਮੁੱਲ ਉਸ ਦੇ ਖ਼ਰੀਦ ਮੁੱਲ ਤੋਂ ${num(m)}% ਵੱਧ ਰੱਖਿਆ ਗਿਆ।`),
      `M = ${num((100 + m) / 100)}C`));
  }
  const ask = rng.pick(["cost", "cost", "percent", "sell"] as const);
  const target = ask === "cost"
    ? { value: (x: Vals) => x.C!, needed: [{ C: 1 }], giveaway: [{ C: 1 }], name: T("the cost price", "क्रय मूल्य", "ਖ਼ਰੀਦ ਮੁੱਲ"), show: (n: number) => rupees(n) }
    : ask === "sell"
      ? { value: (x: Vals) => x.S!, needed: [{ S: 1 }], giveaway: [{ S: 1 }], name: T("the selling price", "विक्रय मूल्य", "ਵਿਕਰੀ ਮੁੱਲ"), show: (n: number) => rupees(n) }
      : { value: (x: Vals) => Math.round(((x.S! - x.C!) * 100 * 1e6) / x.C!) / 1e6, needed: [{ S: 1, C: -S / C }], giveaway: [{ S: 1, C: -S / C }], name: T("the profit per cent", "लाभ प्रतिशत", "ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ"), show: (n: number) => `${num(n)}%` };
  return {
    familyId: ask === "percent" ? "PNL-PROFIT-PERCENT" : ask === "sell" ? "PNL-SELLING-PRICE" : "PNL-COST-PRICE",
    vars: [V("C", "C", true, 50, 20000), V("M", "M", true, 50, 30000), V("S", "S", true, 50, 30000)],
    truth: { C, M, S },
    intro: T("A shopkeeper marks an article above its cost price and sells it after a discount.", "एक दुकानदार किसी वस्तु पर उसके क्रय मूल्य से अधिक मूल्य अंकित करता है और छूट देकर उसे बेचता है।", "ਇੱਕ ਦੁਕਾਨਦਾਰ ਕਿਸੇ ਵਸਤੂ 'ਤੇ ਉਸ ਦੇ ਖ਼ਰੀਦ ਮੁੱਲ ਤੋਂ ਵੱਧ ਮੁੱਲ ਅੰਕਿਤ ਕਰਦਾ ਹੈ ਅਤੇ ਛੋਟ ਦੇ ਕੇ ਉਸ ਨੂੰ ਵੇਚਦਾ ਹੈ।"),
    question: ask === "cost"
      ? T("What is the cost price of the article?", "वस्तु का क्रय मूल्य क्या है?", "ਵਸਤੂ ਦਾ ਖ਼ਰੀਦ ਮੁੱਲ ਕੀ ਹੈ?")
      : ask === "sell"
        ? T("What is the selling price of the article?", "वस्तु का विक्रय मूल्य क्या है?", "ਵਸਤੂ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਕੀ ਹੈ?")
        : T("What is the profit per cent on the article?", "वस्तु पर लाभ प्रतिशत कितना है?", "ਵਸਤੂ 'ਤੇ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?"),
    lead: T("Let the cost price, marked price and selling price be ₹C, ₹M and ₹S.", "मान लीजिए क्रय मूल्य ₹C, अंकित मूल्य ₹M और विक्रय मूल्य ₹S है।", "ਮੰਨ ਲਓ ਖ਼ਰੀਦ ਮੁੱਲ ₹C, ਅੰਕਿਤ ਮੁੱਲ ₹M ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ₹S ਹੈ।"),
    facts,
    target,
    valid: (x) => x.M! > x.S! && x.S! > x.C! && (ask !== "percent" || isWhole(((x.S! - x.C!) * 200) / x.C!)),
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- simple interest

export const interestTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const P = rng.int(4, 40) * 500;
  const r = rng.pick([4, 5, 6, 8, 10, 12, 12.5, 15]);
  const I = (P * r) / 100;
  if (!isWhole(I)) return undefined;
  const years = rng.shuffle([2, 3, 4, 5, 6, 8]);
  const [n, n1, n2, N] = years as [number, number, number, number];
  const facts: QuantFact[] = [
    F("rate", { I: 1, P: -r / 100 },
      T(`The rate of simple interest is ${r}% per annum.`, `साधारण ब्याज की दर ${r}% वार्षिक है।`, `ਸਧਾਰਨ ਵਿਆਜ ਦੀ ਦਰ ${r}% ਸਾਲਾਨਾ ਹੈ।`),
      `I = ${num(r / 100)}P`),
    F("si", { I: n },
      T(`The simple interest on the sum for ${n} years is ${rupees(n * I)}.`, `इस राशि पर ${n} वर्ष का साधारण ब्याज ${rupees(n * I)} है।`, `ਇਸ ਰਕਮ 'ਤੇ ${n} ਸਾਲਾਂ ਦਾ ਸਧਾਰਨ ਵਿਆਜ ${rupees(n * I)} ਹੈ।`),
      `${n}I = ${n * I}`),
    F("amt1", { P: 1, I: n1 },
      T(`The sum amounts to ${rupees(P + n1 * I)} in ${n1} years.`, `यह राशि ${n1} वर्ष में ${rupees(P + n1 * I)} हो जाती है।`, `ਇਹ ਰਕਮ ${n1} ਸਾਲਾਂ ਵਿੱਚ ${rupees(P + n1 * I)} ਹੋ ਜਾਂਦੀ ਹੈ।`),
      `P + ${n1}I = ${P + n1 * I}`),
    F("amt2", { P: 1, I: n2 },
      T(`The sum amounts to ${rupees(P + n2 * I)} in ${n2} years.`, `यह राशि ${n2} वर्ष में ${rupees(P + n2 * I)} हो जाती है।`, `ਇਹ ਰਕਮ ${n2} ਸਾਲਾਂ ਵਿੱਚ ${rupees(P + n2 * I)} ਹੋ ਜਾਂਦੀ ਹੈ।`),
      `P + ${n2}I = ${P + n2 * I}`),
  ];
  const k = P / I;
  if (isWhole(k) && k <= 25) {
    facts.push(F("doubles", { P: 1, I: -k },
      T(`The sum doubles itself in ${k} years.`, `यह राशि ${k} वर्ष में दोगुनी हो जाती है।`, `ਇਹ ਰਕਮ ${k} ਸਾਲਾਂ ਵਿੱਚ ਦੁੱਗਣੀ ਹੋ ਜਾਂਦੀ ਹੈ।`),
      `${k}I = P`));
  }
  const ask = rng.pick(["principal", "principal", "rate", "amount"] as const);
  const target = ask === "principal"
    ? { value: (x: Vals) => x.P!, needed: [{ P: 1 }], giveaway: [{ P: 1 }], name: T("the principal", "मूलधन", "ਮੂਲਧਨ"), show: (v: number) => rupees(v) }
    : ask === "rate"
      ? { value: (x: Vals) => Math.round((x.I! * 100 * 1e6) / x.P!) / 1e6, needed: [{ I: 1, P: -I / P }], giveaway: [{ I: 1, P: -I / P }], name: T("the rate of interest", "ब्याज की दर", "ਵਿਆਜ ਦੀ ਦਰ"), show: (v: number) => `${num(v)}%` }
      : { value: (x: Vals) => x.P! + N * x.I!, needed: [{ P: 1, I: N }], giveaway: [{ P: 1, I: N }], name: T(`the amount after ${N} years`, `${N} वर्ष बाद मिश्रधन`, `${N} ਸਾਲਾਂ ਬਾਅਦ ਮਿਸ਼ਰਧਨ`), show: (v: number) => rupees(v) };
  return {
    familyId: ask === "rate" ? "SI-RATE" : ask === "amount" ? "SI-AMOUNT" : "SI-PRINCIPAL",
    vars: [V("P", "P", true, 100, 200000), V("I", "I", false, 1, 50000)],
    truth: { P, I },
    intro: T("A sum of money is lent at simple interest.", "एक राशि साधारण ब्याज पर उधार दी गई है।", "ਇੱਕ ਰਕਮ ਸਧਾਰਨ ਵਿਆਜ 'ਤੇ ਉਧਾਰ ਦਿੱਤੀ ਗਈ ਹੈ।"),
    question: ask === "principal"
      ? T("What is the sum lent?", "उधार दी गई राशि कितनी है?", "ਉਧਾਰ ਦਿੱਤੀ ਗਈ ਰਕਮ ਕਿੰਨੀ ਹੈ?")
      : ask === "rate"
        ? T("What is the rate of interest per annum?", "ब्याज की वार्षिक दर कितनी है?", "ਵਿਆਜ ਦੀ ਸਾਲਾਨਾ ਦਰ ਕਿੰਨੀ ਹੈ?")
        : T(`What will the sum amount to in ${N} years?`, `${N} वर्ष में यह राशि कितनी हो जाएगी?`, `${N} ਸਾਲਾਂ ਵਿੱਚ ਇਹ ਰਕਮ ਕਿੰਨੀ ਹੋ ਜਾਵੇਗੀ?`),
    lead: T("Let the sum be ₹P and the simple interest on it for one year be ₹I.", "मान लीजिए राशि ₹P है और उस पर एक वर्ष का साधारण ब्याज ₹I है।", "ਮੰਨ ਲਓ ਰਕਮ ₹P ਹੈ ਅਤੇ ਉਸ 'ਤੇ ਇੱਕ ਸਾਲ ਦਾ ਸਧਾਰਨ ਵਿਆਜ ₹I ਹੈ।"),
    facts,
    target,
    valid: (x) => isWhole(x.I!) && isWhole((x.I! * 200) / x.P!) && (x.I! * 100) / x.P! <= 30,
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- time and work, pipes

interface WorkWords {
  readonly unit: (n: number, lang: Lang) => string;
  readonly alone: (who: string, w: Person | undefined, n: number, lang: Lang) => string;
  readonly together: (a: string, b: string, n: number, lang: Lang) => string;
  readonly leave: (a: string, aw: Person | undefined, b: string, bw: Person | undefined, d1: number, d2: number, lang: Lang) => string;
  readonly ratio: (a: string, b: string, p: number, q: number, lang: Lang) => string;
  readonly lead: (a: string, b: string, lang: Lang) => string;
  readonly askAlone: (b: string, bw: Person | undefined, lang: Lang) => string;
  readonly askTogether: (a: string, b: string, lang: Lang) => string;
  readonly nameAlone: (b: string, lang: Lang) => string;
  readonly nameTogether: (lang: Lang) => string;
  readonly intro?: (lang: Lang) => string;
}

const WORK: WorkWords = {
  unit: UNIT.days,
  alone: (who, w, n, lang) => lang === "en" ? `${who} alone can finish the work in ${n} days.`
    : lang === "hi" ? `${who} अकेले उस काम को ${n} दिन में पूरा कर ${g(w!, "सकता", "सकती")} है।`
      : `${who} ${g(w!, "ਇਕੱਲਾ", "ਇਕੱਲੀ")} ਉਸ ਕੰਮ ਨੂੰ ${n} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰ ${g(w!, "ਸਕਦਾ", "ਸਕਦੀ")} ਹੈ।`,
  together: (a, b, n, lang) => lang === "en" ? `${a} and ${b} together can finish the work in ${n} days.`
    : lang === "hi" ? `${a} और ${b} मिलकर उस काम को ${n} दिन में पूरा कर सकते हैं।` : `${a} ਅਤੇ ${b} ਮਿਲ ਕੇ ਉਸ ਕੰਮ ਨੂੰ ${n} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰ ਸਕਦੇ ਹਨ।`,
  leave: (a, aw, b, bw, d1, d2, lang) => lang === "en" ? `${a} works on it for ${d1} days and leaves; ${b} finishes the remaining work in ${d2} days.`
    : lang === "hi" ? `${a} ${d1} दिन काम करके छोड़ ${g(aw!, "देता", "देती")} है; बचा हुआ काम ${b} ${d2} दिन में पूरा ${g(bw!, "करता", "करती")} है।`
      : `${a} ${d1} ਦਿਨ ਕੰਮ ਕਰ ਕੇ ਛੱਡ ${g(aw!, "ਦਿੰਦਾ", "ਦਿੰਦੀ")} ਹੈ; ਬਾਕੀ ਕੰਮ ${b} ${d2} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ${g(bw!, "ਕਰਦਾ", "ਕਰਦੀ")} ਹੈ।`,
  ratio: (a, b, p, q, lang) => lang === "en" ? `The ratio of the efficiencies of ${a} and ${b} is ${p} : ${q}.`
    : lang === "hi" ? `${a} और ${b} की कार्यक्षमता का अनुपात ${p} : ${q} है।` : `${a} ਅਤੇ ${b} ਦੀ ਕਾਰਜ-ਕੁਸ਼ਲਤਾ ਦਾ ਅਨੁਪਾਤ ${p} : ${q} ਹੈ।`,
  lead: (a, b, lang) => lang === "en" ? `Let the whole work be W units, and let ${a} and ${b} do a and b units of it a day.`
    : lang === "hi" ? `मान लीजिए पूरा काम W इकाई है और ${a} तथा ${b} प्रतिदिन क्रमशः a और b इकाई काम करते हैं।`
      : `ਮੰਨ ਲਓ ਪੂਰਾ ਕੰਮ W ਇਕਾਈਆਂ ਹੈ ਅਤੇ ${a} ਤੇ ${b} ਹਰ ਰੋਜ਼ ਕ੍ਰਮਵਾਰ a ਅਤੇ b ਇਕਾਈਆਂ ਕੰਮ ਕਰਦੇ ਹਨ।`,
  askAlone: (b, bw, lang) => lang === "en" ? `In how many days can ${b} alone finish the work?`
    : lang === "hi" ? `${b} अकेले उस काम को कितने दिन में पूरा कर ${g(bw!, "सकता", "सकती")} है?` : `${b} ${g(bw!, "ਇਕੱਲਾ", "ਇਕੱਲੀ")} ਉਸ ਕੰਮ ਨੂੰ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰ ${g(bw!, "ਸਕਦਾ", "ਸਕਦੀ")} ਹੈ?`,
  askTogether: (a, b, lang) => lang === "en" ? `In how many days can ${a} and ${b} together finish the work?`
    : lang === "hi" ? `${a} और ${b} मिलकर उस काम को कितने दिन में पूरा कर सकते हैं?` : `${a} ਅਤੇ ${b} ਮਿਲ ਕੇ ਉਸ ਕੰਮ ਨੂੰ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰ ਸਕਦੇ ਹਨ?`,
  nameAlone: (b, lang) => lang === "en" ? `the time ${b} alone takes` : lang === "hi" ? `${b} द्वारा अकेले लिया गया समय` : `${b} ਵੱਲੋਂ ਇਕੱਲੇ ਲਿਆ ਗਿਆ ਸਮਾਂ`,
  nameTogether: (lang) => lang === "en" ? "the time they take together" : lang === "hi" ? "दोनों द्वारा मिलकर लिया गया समय" : "ਦੋਵਾਂ ਵੱਲੋਂ ਮਿਲ ਕੇ ਲਿਆ ਗਿਆ ਸਮਾਂ",
};

const PIPES: WorkWords = {
  unit: UNIT.hours,
  alone: (who, _w, n, lang) => lang === "en" ? `Pipe ${who} alone can fill the tank in ${n} hours.`
    : lang === "hi" ? `पाइप ${who} अकेले टंकी को ${n} घंटे में भर सकता है।` : `ਪਾਈਪ ${who} ਇਕੱਲੀ ਟੈਂਕੀ ਨੂੰ ${n} ਘੰਟਿਆਂ ਵਿੱਚ ਭਰ ਸਕਦੀ ਹੈ।`,
  together: (a, b, n, lang) => lang === "en" ? `Pipes ${a} and ${b} together can fill the tank in ${n} hours.`
    : lang === "hi" ? `पाइप ${a} और ${b} मिलकर टंकी को ${n} घंटे में भर सकते हैं।` : `ਪਾਈਪਾਂ ${a} ਅਤੇ ${b} ਮਿਲ ਕੇ ਟੈਂਕੀ ਨੂੰ ${n} ਘੰਟਿਆਂ ਵਿੱਚ ਭਰ ਸਕਦੀਆਂ ਹਨ।`,
  leave: (a, _aw, b, _bw, d1, d2, lang) => lang === "en" ? `Pipe ${a} is opened alone for ${d1} hours and then closed; pipe ${b} fills the rest of the tank in ${d2} hours.`
    : lang === "hi" ? `पाइप ${a} को अकेले ${d1} घंटे खोलकर बंद कर दिया जाता है; टंकी का बाकी भाग पाइप ${b} ${d2} घंटे में भरता है।`
      : `ਪਾਈਪ ${a} ਨੂੰ ਇਕੱਲੇ ${d1} ਘੰਟੇ ਖੋਲ੍ਹ ਕੇ ਬੰਦ ਕਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ; ਟੈਂਕੀ ਦਾ ਬਾਕੀ ਹਿੱਸਾ ਪਾਈਪ ${b} ${d2} ਘੰਟਿਆਂ ਵਿੱਚ ਭਰਦੀ ਹੈ।`,
  ratio: (a, b, p, q, lang) => lang === "en" ? `The rates at which pipes ${a} and ${b} fill the tank are in the ratio ${p} : ${q}.`
    : lang === "hi" ? `पाइप ${a} और ${b} के टंकी भरने की दरों का अनुपात ${p} : ${q} है।` : `ਪਾਈਪਾਂ ${a} ਅਤੇ ${b} ਦੀਆਂ ਟੈਂਕੀ ਭਰਨ ਦੀਆਂ ਦਰਾਂ ਦਾ ਅਨੁਪਾਤ ${p} : ${q} ਹੈ।`,
  lead: (a, b, lang) => lang === "en" ? `Let the tank hold W units, and let pipes ${a} and ${b} fill a and b units an hour.`
    : lang === "hi" ? `मान लीजिए टंकी की क्षमता W इकाई है और पाइप ${a} तथा ${b} प्रति घंटे क्रमशः a और b इकाई भरते हैं।`
      : `ਮੰਨ ਲਓ ਟੈਂਕੀ ਦੀ ਸਮਰੱਥਾ W ਇਕਾਈਆਂ ਹੈ ਅਤੇ ਪਾਈਪਾਂ ${a} ਤੇ ${b} ਹਰ ਘੰਟੇ ਕ੍ਰਮਵਾਰ a ਅਤੇ b ਇਕਾਈਆਂ ਭਰਦੀਆਂ ਹਨ।`,
  askAlone: (b, _bw, lang) => lang === "en" ? `In how many hours can pipe ${b} alone fill the tank?`
    : lang === "hi" ? `पाइप ${b} अकेले टंकी को कितने घंटे में भर सकता है?` : `ਪਾਈਪ ${b} ਇਕੱਲੀ ਟੈਂਕੀ ਨੂੰ ਕਿੰਨੇ ਘੰਟਿਆਂ ਵਿੱਚ ਭਰ ਸਕਦੀ ਹੈ?`,
  askTogether: (a, b, lang) => lang === "en" ? `In how many hours can pipes ${a} and ${b} together fill the tank?`
    : lang === "hi" ? `पाइप ${a} और ${b} मिलकर टंकी को कितने घंटे में भर सकते हैं?` : `ਪਾਈਪਾਂ ${a} ਅਤੇ ${b} ਮਿਲ ਕੇ ਟੈਂਕੀ ਨੂੰ ਕਿੰਨੇ ਘੰਟਿਆਂ ਵਿੱਚ ਭਰ ਸਕਦੀਆਂ ਹਨ?`,
  nameAlone: (b, lang) => lang === "en" ? `the time pipe ${b} alone takes` : lang === "hi" ? `पाइप ${b} द्वारा अकेले लिया गया समय` : `ਪਾਈਪ ${b} ਵੱਲੋਂ ਇਕੱਲੇ ਲਿਆ ਗਿਆ ਸਮਾਂ`,
  nameTogether: (lang) => lang === "en" ? "the time both pipes take together" : lang === "hi" ? "दोनों पाइपों द्वारा मिलकर लिया गया समय" : "ਦੋਵਾਂ ਪਾਈਪਾਂ ਵੱਲੋਂ ਮਿਲ ਕੇ ਲਿਆ ਗਿਆ ਸਮਾਂ",
};

const TIMES = [6, 8, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60];

export const workTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const pipes = rng.chance(0.4);
  const words = pipes ? PIPES : WORK;
  const x = rng.pick(TIMES);
  const y = rng.pick(TIMES);
  if (x === y) return undefined;
  const t = (x * y) / (x + y);
  if (!isWhole(t)) return undefined;
  const W = (x * y) / gcdN(x, y);
  const a = W / x;
  const b = W / y;
  const people = pipes ? undefined : (pickNames(rng, 2) as [Person, Person]);
  const nameA = (lang: Lang) => (people ? people[0][lang] : "A");
  const nameB = (lang: Lang) => (people ? people[1][lang] : "B");
  const tr = (fn: (lang: Lang) => string) => T(fn("en"), fn("hi"), fn("pa"));
  const facts: QuantFact[] = [
    F("aAlone", { W: 1, a: -x }, tr((lang) => words.alone(nameA(lang), people?.[0], x, lang)), `W = ${x}a`),
    F("together", { W: 1, a: -t, b: -t }, tr((lang) => words.together(nameA(lang), nameB(lang), t, lang)), `W = ${t}(a + b)`),
  ];
  const [p, q] = ratio(a, b);
  if (p <= 9 && q <= 9) facts.push(F("ratio", { a: q, b: -p }, tr((lang) => words.ratio(nameA(lang), nameB(lang), p, q, lang)), `a : b = ${p} : ${q}`));
  for (let d1 = 2; d1 < x; d1 += 1) {
    const d2 = (W - d1 * a) / b;
    if (isWhole(d2) && d2 >= 2 && rng.chance(0.5)) {
      facts.push(F("leave", { W: 1, a: -d1, b: -d2 }, tr((lang) => words.leave(nameA(lang), people?.[0], nameB(lang), people?.[1], d1, d2, lang)), `${d1}a + ${d2}b = W`));
      break;
    }
  }
  const askAlone = rng.chance(0.65);
  const world = (vals: Vals, lang: Lang) => {
    const da = num(vals.W! / vals.a!);
    const db = num(vals.W! / vals.b!);
    return `(${nameA(lang)} ${words.unit(Number(da), lang)}, ${nameB(lang)} ${words.unit(Number(db), lang)})`;
  };
  return {
    familyId: `${pipes ? "PIPES" : "WORK"}-${askAlone ? "ALONE" : "TOGETHER"}`,
    vars: [V("W", "W", false, 0.001, 1e9), V("a", "a", false, 0.001, 1e9), V("b", "b", false, 0.001, 1e9)],
    truth: { W, a, b },
    question: tr((lang) => (askAlone ? words.askAlone(nameB(lang), people?.[1], lang) : words.askTogether(nameA(lang), nameB(lang), lang))),
    lead: tr((lang) => words.lead(nameA(lang), nameB(lang), lang)),
    facts,
    target: askAlone
      ? { value: (v: Vals) => v.W! / v.b!, needed: [{ W: 1, b: -y }], giveaway: [{ W: 1, b: -y }], name: tr((lang) => words.nameAlone(nameB(lang), lang)), show: (n: number, lang: Lang) => words.unit(Number(num(n)), lang) }
      : { value: (v: Vals) => v.W! / (v.a! + v.b!), needed: [{ W: 1, a: -t, b: -t }], giveaway: [{ W: 1, a: -t, b: -t }], name: tr((lang) => words.nameTogether(lang)), show: (n: number, lang: Lang) => words.unit(Number(num(n)), lang) },
    valid: (v) => {
      const da = v.W! / v.a!;
      const db = v.W! / v.b!;
      return isWhole(da) && isWhole(db) && da >= 2 && db >= 2 && da <= 120 && db <= 120 && isWhole(v.W! / (v.a! + v.b!) * 2);
    },
    world,
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- mixtures

export const mixtureTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const [p, q] = ratio(rng.int(1, 9), rng.int(1, 9));
  const k = rng.int(2, 12);
  const m = p * k;
  const w = q * k;
  if (m + w < 12 || m + w > 150 || m === w) return undefined;
  const facts: QuantFact[] = [
    F("ratio", { m: q, w: -p },
      T(`Milk and water in the mixture are in the ratio ${p} : ${q}.`, `मिश्रण में दूध और पानी का अनुपात ${p} : ${q} है।`, `ਮਿਸ਼ਰਣ ਵਿੱਚ ਦੁੱਧ ਅਤੇ ਪਾਣੀ ਦਾ ਅਨੁਪਾਤ ${p} : ${q} ਹੈ।`),
      `m : w = ${p} : ${q}`),
    F("total", { m: 1, w: 1 },
      T(`The vessel contains ${m + w} litres of the mixture.`, `बर्तन में ${m + w} लीटर मिश्रण है।`, `ਭਾਂਡੇ ਵਿੱਚ ${m + w} ਲੀਟਰ ਮਿਸ਼ਰਣ ਹੈ।`),
      `m + w = ${m + w}`),
  ];
  const d = Math.abs(m - w);
  if (m > w) {
    facts.push(rng.chance(0.5)
      ? F("more", { m: 1, w: -1 },
        T(`The mixture has ${d} litres more milk than water.`, `मिश्रण में पानी से ${d} लीटर अधिक दूध है।`, `ਮਿਸ਼ਰਣ ਵਿੱਚ ਪਾਣੀ ਨਾਲੋਂ ${d} ਲੀਟਰ ਵੱਧ ਦੁੱਧ ਹੈ।`),
        `m − w = ${d}`)
      : F("equal", { m: 1, w: -1 },
        T(`If ${d} litres of water is added, the mixture will have equal amounts of milk and water.`, `यदि ${d} लीटर पानी मिलाया जाए, तो मिश्रण में दूध और पानी बराबर हो जाएँगे।`, `ਜੇ ${d} ਲੀਟਰ ਪਾਣੀ ਮਿਲਾਇਆ ਜਾਵੇ, ਤਾਂ ਮਿਸ਼ਰਣ ਵਿੱਚ ਦੁੱਧ ਅਤੇ ਪਾਣੀ ਬਰਾਬਰ ਹੋ ਜਾਣਗੇ।`),
        `m = w + ${d}`));
  } else {
    facts.push(F("moreWater", { w: 1, m: -1 },
      T(`The mixture has ${d} litres more water than milk.`, `मिश्रण में दूध से ${d} लीटर अधिक पानी है।`, `ਮਿਸ਼ਰਣ ਵਿੱਚ ਦੁੱਧ ਨਾਲੋਂ ${d} ਲੀਟਰ ਵੱਧ ਪਾਣੀ ਹੈ।`),
      `w − m = ${d}`));
  }
  const add = rng.int(2, 12);
  const [p2, q2] = ratio(m, w + add);
  if (q2 <= 15 && p2 <= 15) {
    facts.push(F("addWater", { m: q2, w: -p2 },
      T(`If ${add} litres of water is added, the ratio of milk to water becomes ${p2} : ${q2}.`, `यदि ${add} लीटर पानी मिलाया जाए, तो दूध और पानी का अनुपात ${p2} : ${q2} हो जाता है।`, `ਜੇ ${add} ਲੀਟਰ ਪਾਣੀ ਮਿਲਾਇਆ ਜਾਵੇ, ਤਾਂ ਦੁੱਧ ਅਤੇ ਪਾਣੀ ਦਾ ਅਨੁਪਾਤ ${p2} : ${q2} ਹੋ ਜਾਂਦਾ ਹੈ।`),
      `m : (w + ${add}) = ${p2} : ${q2}`));
  }
  const pct = (m * 100) / (m + w);
  if (isWhole(pct * 2)) {
    facts.push(F("pct", { m: 1 - pct / 100, w: -pct / 100 },
      T(`Milk makes up ${num(pct)}% of the mixture.`, `मिश्रण में ${num(pct)}% दूध है।`, `ਮਿਸ਼ਰਣ ਵਿੱਚ ${num(pct)}% ਦੁੱਧ ਹੈ।`),
      T(`m = ${num(pct)}% of (m + w)`, `m = (m + w) का ${num(pct)}%`, `m = (m + w) ਦਾ ${num(pct)}%`)));
  }
  const askWater = rng.chance(0.5);
  return {
    familyId: askWater ? "MIX-WATER" : "MIX-MILK",
    vars: [V("m", "m", true, 1, 400), V("w", "w", true, 1, 400)],
    truth: { m, w },
    intro: T("A vessel contains a mixture of milk and water.", "एक बर्तन में दूध और पानी का मिश्रण है।", "ਇੱਕ ਭਾਂਡੇ ਵਿੱਚ ਦੁੱਧ ਅਤੇ ਪਾਣੀ ਦਾ ਮਿਸ਼ਰਣ ਹੈ।"),
    question: askWater
      ? T("How much water does the mixture contain?", "मिश्रण में कितना पानी है?", "ਮਿਸ਼ਰਣ ਵਿੱਚ ਕਿੰਨਾ ਪਾਣੀ ਹੈ?")
      : T("How much milk does the mixture contain?", "मिश्रण में कितना दूध है?", "ਮਿਸ਼ਰਣ ਵਿੱਚ ਕਿੰਨਾ ਦੁੱਧ ਹੈ?"),
    lead: T("Let the mixture contain m litres of milk and w litres of water.", "मान लीजिए मिश्रण में m लीटर दूध और w लीटर पानी है।", "ਮੰਨ ਲਓ ਮਿਸ਼ਰਣ ਵਿੱਚ m ਲੀਟਰ ਦੁੱਧ ਅਤੇ w ਲੀਟਰ ਪਾਣੀ ਹੈ।"),
    facts,
    target: askWater
      ? { value: (v: Vals) => v.w!, needed: [{ w: 1 }], giveaway: [{ w: 1 }], name: T("the quantity of water", "पानी की मात्रा", "ਪਾਣੀ ਦੀ ਮਾਤਰਾ"), show: (n: number, lang: Lang) => UNIT.litres(n, lang) }
      : { value: (v: Vals) => v.m!, needed: [{ m: 1 }], giveaway: [{ m: 1 }], name: T("the quantity of milk", "दूध की मात्रा", "ਦੁੱਧ ਦੀ ਮਾਤਰਾ"), show: (n: number, lang: Lang) => UNIT.litres(n, lang) },
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- mensuration

export const rectangleTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const b = rng.int(4, 30);
  const l = b + rng.int(2, 30);
  const P = 2 * (l + b);
  const facts: QuantFact[] = [
    F("perimeter", { l: 2, b: 2 },
      T(`The perimeter of the rectangle is ${P} m.`, `आयत का परिमाप ${P} मीटर है।`, `ਆਇਤ ਦਾ ਘੇਰਾ ${P} ਮੀਟਰ ਹੈ।`),
      `2(l + b) = ${P}`),
    F("diff", { l: 1, b: -1 },
      T(`The length of the rectangle is ${l - b} m more than its breadth.`, `आयत की लंबाई उसकी चौड़ाई से ${l - b} मीटर अधिक है।`, `ਆਇਤ ਦੀ ਲੰਬਾਈ ਉਸ ਦੀ ਚੌੜਾਈ ਤੋਂ ${l - b} ਮੀਟਰ ਵੱਧ ਹੈ।`),
      `l − b = ${l - b}`),
    F("breadth", { b: 1 },
      T(`The breadth of the rectangle is ${b} m.`, `आयत की चौड़ाई ${b} मीटर है।`, `ਆਇਤ ਦੀ ਚੌੜਾਈ ${b} ਮੀਟਰ ਹੈ।`),
      `b = ${b}`),
  ];
  const [p, q] = ratio(l, b);
  if (q === 1) {
    facts.push(F("times", { l: 1, b: -p },
      T(`The length of the rectangle is ${p} times its breadth.`, `आयत की लंबाई उसकी चौड़ाई की ${p} गुनी है।`, `ਆਇਤ ਦੀ ਲੰਬਾਈ ਉਸ ਦੀ ਚੌੜਾਈ ਤੋਂ ${p} ਗੁਣਾ ਹੈ।`),
      `l = ${p}b`));
  } else if (p <= 12) {
    facts.push(F("ratio", { l: q, b: -p },
      T(`The length and breadth of the rectangle are in the ratio ${p} : ${q}.`, `आयत की लंबाई और चौड़ाई का अनुपात ${p} : ${q} है।`, `ਆਇਤ ਦੀ ਲੰਬਾਈ ਅਤੇ ਚੌੜਾਈ ਦਾ ਅਨੁਪਾਤ ${p} : ${q} ਹੈ।`),
      `l : b = ${p} : ${q}`));
  }
  const rate = rng.pick([5, 10, 12, 15, 20, 25]);
  facts.push(F("fence", { l: 2 * rate, b: 2 * rate },
    T(`Fencing the rectangle at ₹${rate} per metre costs ${rupees(rate * P)}.`, `₹${rate} प्रति मीटर की दर से आयत के चारों ओर बाड़ लगाने का खर्च ${rupees(rate * P)} है।`, `₹${rate} ਪ੍ਰਤੀ ਮੀਟਰ ਦੀ ਦਰ ਨਾਲ ਆਇਤ ਦੇ ਦੁਆਲੇ ਵਾੜ ਲਾਉਣ ਦਾ ਖ਼ਰਚ ${rupees(rate * P)} ਹੈ।`),
    `${rate} × 2(l + b) = ${rate * P}`, true));
  const askArea = rng.chance(0.7);
  return {
    familyId: askArea ? "MEN-RECT-AREA" : "MEN-RECT-LENGTH",
    vars: [V("l", "l", true, 1, 200), V("b", "b", true, 1, 200)],
    truth: { l, b },
    question: askArea
      ? T("What is the area of the rectangle?", "आयत का क्षेत्रफल कितना है?", "ਆਇਤ ਦਾ ਖੇਤਰਫਲ ਕਿੰਨਾ ਹੈ?")
      : T("What is the length of the rectangle?", "आयत की लंबाई कितनी है?", "ਆਇਤ ਦੀ ਲੰਬਾਈ ਕਿੰਨੀ ਹੈ?"),
    lead: T("Let the length and breadth of the rectangle be l m and b m.", "मान लीजिए आयत की लंबाई l मीटर और चौड़ाई b मीटर है।", "ਮੰਨ ਲਓ ਆਇਤ ਦੀ ਲੰਬਾਈ l ਮੀਟਰ ਅਤੇ ਚੌੜਾਈ b ਮੀਟਰ ਹੈ।"),
    facts,
    target: askArea
      ? { value: (v: Vals) => v.l! * v.b!, needed: [{ l: 1 }, { b: 1 }], giveaway: [], name: T("the area of the rectangle", "आयत का क्षेत्रफल", "ਆਇਤ ਦਾ ਖੇਤਰਫਲ"), show: (n: number, lang: Lang) => UNIT.sqm(n, lang) }
      : { value: (v: Vals) => v.l!, needed: [{ l: 1 }], giveaway: [{ l: 1 }], name: T("the length of the rectangle", "आयत की लंबाई", "ਆਇਤ ਦੀ ਲੰਬਾਈ"), show: (n: number, lang: Lang) => UNIT.metres(n, lang) },
    valid: (v) => v.l! > v.b!,
  } satisfies QuantScenario;
};

export const cuboidTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const b = rng.int(3, 15);
  const l = b + rng.int(1, 12);
  const h = rng.int(3, 12);
  const facts: QuantFact[] = [
    F("base", { l: 2, b: 2 },
      T(`The perimeter of the base of the box is ${2 * (l + b)} cm.`, `डिब्बे के आधार का परिमाप ${2 * (l + b)} सेमी है।`, `ਡੱਬੇ ਦੇ ਅਧਾਰ ਦਾ ਘੇਰਾ ${2 * (l + b)} ਸੈ.ਮੀ. ਹੈ।`),
      `2(l + b) = ${2 * (l + b)}`),
    F("walls", { l: 2 * h, b: 2 * h },
      T(`The area of the four side faces of the box is ${2 * h * (l + b)} sq cm.`, `डिब्बे के चारों पार्श्व फलकों का क्षेत्रफल ${2 * h * (l + b)} वर्ग सेमी है।`, `ਡੱਬੇ ਦੇ ਚਾਰੇ ਪਾਸੇ ਵਾਲੇ ਫਲਕਾਂ ਦਾ ਖੇਤਰਫਲ ${2 * h * (l + b)} ਵਰਗ ਸੈ.ਮੀ. ਹੈ।`),
      `2 × ${h}(l + b) = ${2 * h * (l + b)}`, true),
    F("diff", { l: 1, b: -1 },
      T(`The length of the box is ${l - b} cm more than its breadth.`, `डिब्बे की लंबाई उसकी चौड़ाई से ${l - b} सेमी अधिक है।`, `ਡੱਬੇ ਦੀ ਲੰਬਾਈ ਉਸ ਦੀ ਚੌੜਾਈ ਤੋਂ ${l - b} ਸੈ.ਮੀ. ਵੱਧ ਹੈ।`),
      `l − b = ${l - b}`),
    F("breadth", { b: 1 },
      T(`The breadth of the box is ${b} cm.`, `डिब्बे की चौड़ाई ${b} सेमी है।`, `ਡੱਬੇ ਦੀ ਚੌੜਾਈ ${b} ਸੈ.ਮੀ. ਹੈ।`),
      `b = ${b}`),
  ];
  const [p, q] = ratio(l, b);
  if (p <= 12) {
    facts.push(F("ratio", { l: q, b: -p },
      T(`The length and breadth of the box are in the ratio ${p} : ${q}.`, `डिब्बे की लंबाई और चौड़ाई का अनुपात ${p} : ${q} है।`, `ਡੱਬੇ ਦੀ ਲੰਬਾਈ ਅਤੇ ਚੌੜਾਈ ਦਾ ਅਨੁਪਾਤ ${p} : ${q} ਹੈ।`),
      `l : b = ${p} : ${q}`));
  }
  const cm3 = (n: number, lang: Lang) => (lang === "en" ? `${n} cubic cm` : lang === "hi" ? `${n} घन सेमी` : `${n} ਘਣ ਸੈ.ਮੀ.`);
  return {
    familyId: "MEN-CUBOID-VOLUME",
    vars: [V("l", "l", true, 1, 100), V("b", "b", true, 1, 100)],
    truth: { l, b },
    intro: T(`A box is in the shape of a cuboid of height ${h} cm.`, `एक डिब्बा ${h} सेमी ऊँचाई वाले घनाभ के आकार का है।`, `ਇੱਕ ਡੱਬਾ ${h} ਸੈ.ਮੀ. ਉਚਾਈ ਵਾਲੇ ਘਣਾਭ ਦੇ ਆਕਾਰ ਦਾ ਹੈ।`),
    question: T("What is the volume of the box?", "डिब्बे का आयतन कितना है?", "ਡੱਬੇ ਦਾ ਆਇਤਨ ਕਿੰਨਾ ਹੈ?"),
    lead: T("Let the length and breadth of the box be l cm and b cm.", "मान लीजिए डिब्बे की लंबाई l सेमी और चौड़ाई b सेमी है।", "ਮੰਨ ਲਓ ਡੱਬੇ ਦੀ ਲੰਬਾਈ l ਸੈ.ਮੀ. ਅਤੇ ਚੌੜਾਈ b ਸੈ.ਮੀ. ਹੈ।"),
    facts,
    target: { value: (v: Vals) => v.l! * v.b! * h, needed: [{ l: 1 }, { b: 1 }], giveaway: [], name: T("the volume of the box", "डिब्बे का आयतन", "ਡੱਬੇ ਦਾ ਆਇਤਨ"), show: cm3 },
    valid: (v) => v.l! > v.b!,
  } satisfies QuantScenario;
};
