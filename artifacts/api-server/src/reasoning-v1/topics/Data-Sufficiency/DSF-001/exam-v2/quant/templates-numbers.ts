/** Quant scenarios: two-digit numbers, two numbers, money shared in a ratio, percentages, votes, linear algebra. */

import type { Lang, Rng } from "../core.ts";
import { pickNames, type Person } from "../names.ts";
import type { Form, QuantFact, QuantScenario, QuantTemplate, Vals } from "./engine.ts";
import { F, T, V, isWhole, num, ratio, rupees } from "./kit.ts";

const g = (person: Person, m: string, f: string) => (person.g === "f" ? f : m);

// ---------------------------------------------------------------- two-digit number

export const digitsTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const t = rng.int(1, 9);
  const u = rng.int(1, 9);
  if (t === u) return undefined;
  const n = 10 * t + u;
  const d = Math.abs(t - u);
  const facts: QuantFact[] = [
    F("sum", { t: 1, u: 1 },
      T(`The sum of the digits of the number is ${t + u}.`, `संख्या के अंकों का योग ${t + u} है।`, `ਸੰਖਿਆ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ${t + u} ਹੈ।`),
      `t + u = ${t + u}`),
    t > u
      ? F("reverse", { t: 9, u: -9 },
        T(`The number is ${9 * d} more than the number formed by reversing its digits.`, `यह संख्या, इसके अंकों को उलटने से बनी संख्या से ${9 * d} अधिक है।`, `ਇਹ ਸੰਖਿਆ, ਇਸ ਦੇ ਅੰਕਾਂ ਨੂੰ ਉਲਟਾਉਣ ਨਾਲ ਬਣੀ ਸੰਖਿਆ ਤੋਂ ${9 * d} ਵੱਧ ਹੈ।`),
        `(10t + u) − (10u + t) = ${9 * d}`)
      : F("reverse", { u: 9, t: -9 },
        T(`The number is ${9 * d} less than the number formed by reversing its digits.`, `यह संख्या, इसके अंकों को उलटने से बनी संख्या से ${9 * d} कम है।`, `ਇਹ ਸੰਖਿਆ, ਇਸ ਦੇ ਅੰਕਾਂ ਨੂੰ ਉਲਟਾਉਣ ਨਾਲ ਬਣੀ ਸੰਖਿਆ ਤੋਂ ${9 * d} ਘੱਟ ਹੈ।`),
        `(10u + t) − (10t + u) = ${9 * d}`),
    t > u
      ? F("tensMore", { t: 1, u: -1 },
        T(`The tens digit of the number is ${d} more than its units digit.`, `संख्या का दहाई का अंक उसके इकाई के अंक से ${d} अधिक है।`, `ਸੰਖਿਆ ਦਾ ਦਹਾਈ ਦਾ ਅੰਕ ਉਸ ਦੇ ਇਕਾਈ ਦੇ ਅੰਕ ਤੋਂ ${d} ਵੱਧ ਹੈ।`),
        `t − u = ${d}`)
      : F("unitsMore", { u: 1, t: -1 },
        T(`The units digit of the number is ${d} more than its tens digit.`, `संख्या का इकाई का अंक उसके दहाई के अंक से ${d} अधिक है।`, `ਸੰਖਿਆ ਦਾ ਇਕਾਈ ਦਾ ਅੰਕ ਉਸ ਦੇ ਦਹਾਈ ਦੇ ਅੰਕ ਤੋਂ ${d} ਵੱਧ ਹੈ।`),
        `u − t = ${d}`),
    F("units", { u: 1 },
      T(`The units digit of the number is ${u}.`, `संख्या का इकाई का अंक ${u} है।`, `ਸੰਖਿਆ ਦਾ ਇਕਾਈ ਦਾ ਅੰਕ ${u} ਹੈ।`),
      `u = ${u}`),
  ];
  if (t % u === 0 && t / u >= 2) {
    const k = t / u;
    facts.push(F("times", { t: 1, u: -k },
      T(`The tens digit of the number is ${k} times its units digit.`, `संख्या का दहाई का अंक उसके इकाई के अंक का ${k} गुना है।`, `ਸੰਖਿਆ ਦਾ ਦਹਾਈ ਦਾ ਅੰਕ ਉਸ ਦੇ ਇਕਾਈ ਦੇ ਅੰਕ ਤੋਂ ${k} ਗੁਣਾ ਹੈ।`),
      `t = ${k}u`));
  } else if (u % t === 0 && u / t >= 2) {
    const k = u / t;
    facts.push(F("times", { u: 1, t: -k },
      T(`The units digit of the number is ${k} times its tens digit.`, `संख्या का इकाई का अंक उसके दहाई के अंक का ${k} गुना है।`, `ਸੰਖਿਆ ਦਾ ਇਕਾਈ ਦਾ ਅੰਕ ਉਸ ਦੇ ਦਹਾਈ ਦੇ ਅੰਕ ਤੋਂ ${k} ਗੁਣਾ ਹੈ।`),
      `u = ${k}t`));
  }
  const k = n / (t + u);
  if (isWhole(k)) {
    facts.push(F("kSum", { t: 10 - k, u: 1 - k },
      T(`The number is ${k} times the sum of its digits.`, `यह संख्या अपने अंकों के योग की ${k} गुनी है।`, `ਇਹ ਸੰਖਿਆ ਆਪਣੇ ਅੰਕਾਂ ਦੇ ਜੋੜ ਤੋਂ ${k} ਗੁਣਾ ਹੈ।`),
      `10t + u = ${k}(t + u)`));
  }
  return {
    familyId: "NUM-TWO-DIGIT",
    vars: [V("t", "t", true, 1, 9), V("u", "u", true, 1, 9)],
    truth: { t, u },
    intro: T("A two-digit number has no zero among its digits.", "दो अंकों की एक संख्या के किसी भी अंक में शून्य नहीं है।", "ਦੋ ਅੰਕਾਂ ਵਾਲੀ ਇੱਕ ਸੰਖਿਆ ਦੇ ਕਿਸੇ ਵੀ ਅੰਕ ਵਿੱਚ ਸਿਫ਼ਰ ਨਹੀਂ ਹੈ।"),
    question: T("What is the number?", "वह संख्या क्या है?", "ਉਹ ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ?"),
    lead: T("Let the tens digit be t and the units digit be u, so the number is 10t + u.", "मान लीजिए दहाई का अंक t और इकाई का अंक u है, तो संख्या 10t + u है।", "ਮੰਨ ਲਓ ਦਹਾਈ ਦਾ ਅੰਕ t ਅਤੇ ਇਕਾਈ ਦਾ ਅੰਕ u ਹੈ, ਤਾਂ ਸੰਖਿਆ 10t + u ਹੈ।"),
    facts,
    target: { value: (x) => 10 * x.t! + x.u!, needed: [{ t: 10, u: 1 }], giveaway: [{ t: 10, u: 1 }], name: T("the number", "संख्या", "ਸੰਖਿਆ"), show: (v) => num(v) },
    world: (x) => String(10 * x.t! + x.u!),
    worldShowsAnswer: true,
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- two numbers

export const twoNumbersTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const y = rng.int(4, 40);
  const x = y + rng.int(2, 30);
  const facts: QuantFact[] = [
    F("sum", { x: 1, y: 1 },
      T(`The sum of the two numbers is ${x + y}.`, `दोनों संख्याओं का योग ${x + y} है।`, `ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ ${x + y} ਹੈ।`),
      `x + y = ${x + y}`),
    F("diff", { x: 1, y: -1 },
      T(`The difference between the two numbers is ${x - y}.`, `दोनों संख्याओं का अंतर ${x - y} है।`, `ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਫ਼ਰਕ ${x - y} ਹੈ।`),
      `x − y = ${x - y}`),
  ];
  const [p, q] = ratio(x, y);
  if (p <= 12) {
    facts.push(F("ratio", { x: q, y: -p },
      T(`The two numbers are in the ratio ${p} : ${q}.`, `दोनों संख्याओं का अनुपात ${p} : ${q} है।`, `ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਅਨੁਪਾਤ ${p} : ${q} ਹੈ।`),
      `x : y = ${p} : ${q}`));
  }
  const pct = ((x - y) * 100) / y;
  if (isWhole(pct)) {
    facts.push(F("pct", { x: 1, y: -(100 + pct) / 100 },
      T(`The larger number is ${pct}% more than the smaller number.`, `बड़ी संख्या छोटी संख्या से ${pct}% अधिक है।`, `ਵੱਡੀ ਸੰਖਿਆ ਛੋਟੀ ਸੰਖਿਆ ਤੋਂ ${pct}% ਵੱਧ ਹੈ।`),
      `x = ${num((100 + pct) / 100)}y`));
  }
  const m = rng.pick([2, 3]);
  const gap = m * y - x;
  if (gap !== 0) {
    const times = { en: m === 2 ? "Twice" : "Three times", hi: m === 2 ? "दोगुना" : "तीन गुना", pa: m === 2 ? "ਦੁੱਗਣਾ" : "ਤਿੰਨ ਗੁਣਾ" };
    const more = gap > 0;
    facts.push(F("mult", { y: m, x: -1 },
      T(`${times.en} the smaller number is ${Math.abs(gap)} ${more ? "more" : "less"} than the larger number.`,
        `छोटी संख्या का ${times.hi} बड़ी संख्या से ${Math.abs(gap)} ${more ? "अधिक" : "कम"} है।`,
        `ਛੋਟੀ ਸੰਖਿਆ ਦਾ ${times.pa} ਵੱਡੀ ਸੰਖਿਆ ਤੋਂ ${Math.abs(gap)} ${more ? "ਵੱਧ" : "ਘੱਟ"} ਹੈ।`),
      `${m}y − x = ${gap}`));
  }
  const askProduct = rng.chance(0.4);
  return {
    familyId: askProduct ? "NUM-TWO-NUMBERS-PRODUCT" : "NUM-TWO-NUMBERS-LARGER",
    vars: [V("x", "x", true, 1, 500), V("y", "y", true, 1, 500)],
    truth: { x, y },
    intro: T("Two different positive whole numbers are given.", "दो भिन्न धनात्मक पूर्ण संख्याएँ दी गई हैं।", "ਦੋ ਵੱਖ-ਵੱਖ ਧਨਾਤਮਕ ਪੂਰਨ ਸੰਖਿਆਵਾਂ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ।"),
    question: askProduct
      ? T("What is the product of the two numbers?", "दोनों संख्याओं का गुणनफल क्या है?", "ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਗੁਣਨਫਲ ਕੀ ਹੈ?")
      : T("What is the larger number?", "बड़ी संख्या क्या है?", "ਵੱਡੀ ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ?"),
    lead: T("Let the larger number be x and the smaller number be y.", "मान लीजिए बड़ी संख्या x और छोटी संख्या y है।", "ਮੰਨ ਲਓ ਵੱਡੀ ਸੰਖਿਆ x ਅਤੇ ਛੋਟੀ ਸੰਖਿਆ y ਹੈ।"),
    facts,
    target: askProduct
      ? { value: (v) => v.x! * v.y!, needed: [{ x: 1 }, { y: 1 }], giveaway: [], name: T("the product", "गुणनफल", "ਗੁਣਨਫਲ"), show: (v) => num(v) }
      : { value: (v) => v.x!, needed: [{ x: 1 }], giveaway: [{ x: 1 }], name: T("the larger number", "बड़ी संख्या", "ਵੱਡੀ ਸੰਖਿਆ"), show: (v) => num(v) },
    valid: (v) => v.x! > v.y!,
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- money shared in a ratio

export const sharesTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const [X, Y] = pickNames(rng, 2) as [Person, Person];
  const unit = rng.pick([50, 100, 200, 250, 500]);
  const a = rng.int(1, 9);
  const b = rng.int(1, 9);
  if (a === b) return undefined;
  const [p, q] = ratio(a, b);
  const x = p * unit * rng.int(1, 3);
  const y = (x / p) * q;
  const facts: QuantFact[] = [
    F("ratio", { x: q, y: -p },
      T(`The amounts received by ${X.en} and ${Y.en} are in the ratio ${p} : ${q}.`, `${X.hi} और ${Y.hi} को मिली राशियों का अनुपात ${p} : ${q} है।`, `${X.pa} ਅਤੇ ${Y.pa} ਨੂੰ ਮਿਲੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ${p} : ${q} ਹੈ।`),
      `x : y = ${p} : ${q}`),
    F("total", { x: 1, y: 1 },
      T(`The total amount shared is ${rupees(x + y)}.`, `बाँटी गई कुल राशि ${rupees(x + y)} है।`, `ਵੰਡੀ ਗਈ ਕੁੱਲ ਰਕਮ ${rupees(x + y)} ਹੈ।`),
      `x + y = ${x + y}`),
  ];
  const [hi, lo, hiP, loP] = x > y ? ["x", "y", X, Y] as const : ["y", "x", Y, X] as const;
  const d = Math.abs(x - y);
  facts.push(rng.chance(0.5)
    ? F("more", { [hi]: 1, [lo]: -1 },
      T(`${hiP.en} gets ${rupees(d)} more than ${loP.en}.`, `${hiP.hi} को ${loP.hi} से ${rupees(d)} अधिक मिलते हैं।`, `${hiP.pa} ਨੂੰ ${loP.pa} ਨਾਲੋਂ ${rupees(d)} ਵੱਧ ਮਿਲਦੇ ਹਨ।`),
      `${hi} − ${lo} = ${d}`)
    : F("give", { [hi]: 1, [lo]: -1 },
      T(`If ${hiP.en} gives ${rupees(d / 2)} to ${loP.en}, both will have equal amounts.`, `यदि ${hiP.hi} ${loP.hi} को ${rupees(d / 2)} दे, तो दोनों के पास बराबर राशि हो जाएगी।`, `ਜੇ ${hiP.pa} ${loP.pa} ਨੂੰ ${rupees(d / 2)} ਦੇਵੇ, ਤਾਂ ਦੋਵਾਂ ਕੋਲ ਬਰਾਬਰ ਰਕਮ ਹੋ ਜਾਵੇਗੀ।`),
      `${hi} − ${d / 2} = ${lo} + ${d / 2}`));
  const add = rng.pick([100, 200, 300, 500]);
  const [p2, q2] = ratio(x + add, y + add);
  if (p2 <= 20 && q2 <= 20) {
    facts.push(F("add", { x: q2, y: -p2 },
      T(`If each of them gets ${rupees(add)} more, the ratio of the amounts of ${X.en} and ${Y.en} becomes ${p2} : ${q2}.`, `यदि दोनों को ${rupees(add)} और मिलें, तो ${X.hi} और ${Y.hi} की राशियों का अनुपात ${p2} : ${q2} हो जाएगा।`, `ਜੇ ਦੋਵਾਂ ਨੂੰ ${rupees(add)} ਹੋਰ ਮਿਲਣ, ਤਾਂ ${X.pa} ਅਤੇ ${Y.pa} ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ${p2} : ${q2} ਹੋ ਜਾਵੇਗਾ।`),
      `(x + ${add}) : (y + ${add}) = ${p2} : ${q2}`));
  }
  const share = (x * 100) / (x + y);
  if (isWhole(share * 2)) {
    facts.push(F("pct", { x: 1 - share / 100, y: -share / 100 },
      T(`${X.en} receives ${num(share)}% of the total amount.`, `${X.hi} को कुल राशि का ${num(share)}% मिलता है।`, `${X.pa} ਨੂੰ ਕੁੱਲ ਰਕਮ ਦਾ ${num(share)}% ਮਿਲਦਾ ਹੈ।`),
      T(`x = ${num(share)}% of (x + y)`, `x = (x + y) का ${num(share)}%`, `x = (x + y) ਦਾ ${num(share)}%`)));
  }
  return {
    familyId: "RATIO-SHARES",
    vars: [V("x", "x", true, 1, 100000), V("y", "y", true, 1, 100000)],
    truth: { x, y },
    intro: T(`A sum of money is divided between ${X.en} and ${Y.en}.`, `एक राशि ${X.hi} और ${Y.hi} के बीच बाँटी जाती है।`, `ਇੱਕ ਰਕਮ ${X.pa} ਅਤੇ ${Y.pa} ਵਿਚਕਾਰ ਵੰਡੀ ਜਾਂਦੀ ਹੈ।`),
    question: T(`How much does ${Y.en} get?`, `${Y.hi} को कितनी राशि मिलती है?`, `${Y.pa} ਨੂੰ ਕਿੰਨੀ ਰਕਮ ਮਿਲਦੀ ਹੈ?`),
    lead: T(`Let ${X.en} get ₹x and ${Y.en} get ₹y.`, `मान लीजिए ${X.hi} को ₹x और ${Y.hi} को ₹y मिलते हैं।`, `ਮੰਨ ਲਓ ${X.pa} ਨੂੰ ₹x ਅਤੇ ${Y.pa} ਨੂੰ ₹y ਮਿਲਦੇ ਹਨ।`),
    facts,
    target: { value: (v) => v.y!, needed: [{ y: 1 }], giveaway: [{ y: 1 }], name: T(`${Y.en}'s share`, `${Y.hi} का हिस्सा`, `${Y.pa} ਦਾ ਹਿੱਸਾ`), show: (v) => rupees(v) },
    valid: (v) => isWhole(v.x! / 10) && isWhole(v.y! / 10),
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- percentage: students

export const studentsTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const N = rng.int(2, 8) * 20;
  const P = rng.pick([25, 30, 35, 40, 45, 55, 60, 65, 70, 75]);
  const gl = (N * P) / 100;
  const by = N - gl;
  if (!isWhole(gl)) return undefined;
  const facts: QuantFact[] = [
    F("pct", { g: 1 - P / 100, b: -P / 100 },
      T(`${P}% of the students in the class are girls.`, `कक्षा के ${P}% विद्यार्थी लड़कियाँ हैं।`, `ਜਮਾਤ ਦੇ ${P}% ਵਿਦਿਆਰਥੀ ਕੁੜੀਆਂ ਹਨ।`),
      T(`g = ${P}% of (g + b)`, `g = (g + b) का ${P}%`, `g = (g + b) ਦਾ ${P}%`)),
    F("total", { g: 1, b: 1 },
      T(`There are ${N} students in the class.`, `कक्षा में ${N} विद्यार्थी हैं।`, `ਜਮਾਤ ਵਿੱਚ ${N} ਵਿਦਿਆਰਥੀ ਹਨ।`),
      `g + b = ${N}`),
    by > gl
      ? F("moreBoys", { b: 1, g: -1 },
        T(`There are ${by - gl} more boys than girls in the class.`, `कक्षा में लड़कियों से ${by - gl} अधिक लड़के हैं।`, `ਜਮਾਤ ਵਿੱਚ ਕੁੜੀਆਂ ਨਾਲੋਂ ${by - gl} ਵੱਧ ਮੁੰਡੇ ਹਨ।`),
        `b − g = ${by - gl}`)
      : F("moreGirls", { g: 1, b: -1 },
        T(`There are ${gl - by} more girls than boys in the class.`, `कक्षा में लड़कों से ${gl - by} अधिक लड़कियाँ हैं।`, `ਜਮਾਤ ਵਿੱਚ ਮੁੰਡਿਆਂ ਨਾਲੋਂ ${gl - by} ਵੱਧ ਕੁੜੀਆਂ ਹਨ।`),
        `g − b = ${gl - by}`),
  ];
  const k = (by * 100) / gl;
  if (isWhole(k)) {
    facts.push(F("boysPct", { b: 1, g: -k / 100 },
      T(`The number of boys is ${k}% of the number of girls.`, `लड़कों की संख्या लड़कियों की संख्या का ${k}% है।`, `ਮੁੰਡਿਆਂ ਦੀ ਗਿਣਤੀ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ${k}% ਹੈ।`),
      `b = ${num(k / 100)}g`));
  }
  const askGirls = rng.chance(0.5);
  return {
    familyId: askGirls ? "PCT-STUDENTS-GIRLS" : "PCT-STUDENTS-BOYS",
    vars: [V("g", "g", true, 1, 1000), V("b", "b", true, 1, 1000)],
    truth: { g: gl, b: by },
    question: askGirls
      ? T("How many girls are there in the class?", "कक्षा में कितनी लड़कियाँ हैं?", "ਜਮਾਤ ਵਿੱਚ ਕਿੰਨੀਆਂ ਕੁੜੀਆਂ ਹਨ?")
      : T("How many boys are there in the class?", "कक्षा में कितने लड़के हैं?", "ਜਮਾਤ ਵਿੱਚ ਕਿੰਨੇ ਮੁੰਡੇ ਹਨ?"),
    lead: T("Let there be g girls and b boys in the class.", "मान लीजिए कक्षा में g लड़कियाँ और b लड़के हैं।", "ਮੰਨ ਲਓ ਜਮਾਤ ਵਿੱਚ g ਕੁੜੀਆਂ ਅਤੇ b ਮੁੰਡੇ ਹਨ।"),
    facts,
    target: askGirls
      ? { value: (v) => v.g!, needed: [{ g: 1 }], giveaway: [{ g: 1 }], name: T("the number of girls", "लड़कियों की संख्या", "ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ"), show: (v) => num(v) }
      : { value: (v) => v.b!, needed: [{ b: 1 }], giveaway: [{ b: 1 }], name: T("the number of boys", "लड़कों की संख्या", "ਮੁੰਡਿਆਂ ਦੀ ਗਿਣਤੀ"), show: (v) => num(v) },
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- percentage: election

export const votesTemplate: QuantTemplate = (rng: Rng): QuantScenario | undefined => {
  const [X, Y] = pickNames(rng, 2) as [Person, Person];
  const N = rng.int(4, 40) * 250;
  const P = rng.pick([52, 54, 55, 56, 58, 60, 62, 64, 65, 70]);
  const x = (N * P) / 100;
  const y = N - x;
  if (!isWhole(x)) return undefined;
  const facts: QuantFact[] = [
    F("pct", { x: 1 - P / 100, y: -P / 100 },
      T(`${X.en} got ${P}% of the votes polled.`, `${X.hi} को डाले गए मतों का ${P}% मिला।`, `${X.pa} ਨੂੰ ਪਈਆਂ ਵੋਟਾਂ ਦਾ ${P}% ਮਿਲਿਆ।`),
      T(`x = ${P}% of (x + y)`, `x = (x + y) का ${P}%`, `x = (x + y) ਦਾ ${P}%`)),
    F("margin", { x: 1, y: -1 },
      T(`${X.en} won by ${x - y} votes.`, `${X.hi} ${x - y} मतों से ${g(X, "जीता", "जीती")}।`, `${X.pa} ${x - y} ਵੋਟਾਂ ਨਾਲ ${g(X, "ਜਿੱਤਿਆ", "ਜਿੱਤੀ")}।`),
      `x − y = ${x - y}`),
    F("total", { x: 1, y: 1 },
      T(`A total of ${N} votes were polled.`, `कुल ${N} मत डाले गए।`, `ਕੁੱਲ ${N} ਵੋਟਾਂ ਪਈਆਂ।`),
      `x + y = ${N}`),
    F("loserPct", { y: P / 100, x: -(100 - P) / 100 },
      T(`${Y.en} got ${100 - P}% of the votes polled.`, `${Y.hi} को डाले गए मतों का ${100 - P}% मिला।`, `${Y.pa} ਨੂੰ ਪਈਆਂ ਵੋਟਾਂ ਦਾ ${100 - P}% ਮਿਲਿਆ।`),
      T(`y = ${100 - P}% of (x + y)`, `y = (x + y) का ${100 - P}%`, `y = (x + y) ਦਾ ${100 - P}%`)),
  ];
  return {
    familyId: "PCT-ELECTION",
    vars: [V("x", "x", true, 1, 100000), V("y", "y", true, 1, 100000)],
    truth: { x, y },
    intro: T(`In an election between two candidates, ${X.en} and ${Y.en}, every vote polled was valid.`, `दो उम्मीदवारों ${X.hi} और ${Y.hi} के बीच हुए एक चुनाव में डाला गया हर मत वैध था।`, `ਦੋ ਉਮੀਦਵਾਰਾਂ ${X.pa} ਅਤੇ ${Y.pa} ਵਿਚਕਾਰ ਹੋਈ ਇੱਕ ਚੋਣ ਵਿੱਚ ਪਈ ਹਰ ਵੋਟ ਜਾਇਜ਼ ਸੀ।`),
    question: T(`How many votes did ${Y.en} get?`, `${Y.hi} को कितने मत मिले?`, `${Y.pa} ਨੂੰ ਕਿੰਨੀਆਂ ਵੋਟਾਂ ਮਿਲੀਆਂ?`),
    lead: T(`Let ${X.en} get x votes and ${Y.en} get y votes.`, `मान लीजिए ${X.hi} को x मत और ${Y.hi} को y मत मिले।`, `ਮੰਨ ਲਓ ${X.pa} ਨੂੰ x ਵੋਟਾਂ ਅਤੇ ${Y.pa} ਨੂੰ y ਵੋਟਾਂ ਮਿਲੀਆਂ।`),
    facts,
    target: { value: (v) => v.y!, needed: [{ y: 1 }], giveaway: [{ y: 1 }], name: T(`the number of votes ${Y.en} got`, `${Y.hi} को मिले मतों की संख्या`, `${Y.pa} ਨੂੰ ਮਿਲੀਆਂ ਵੋਟਾਂ ਦੀ ਗਿਣਤੀ`), show: (v) => num(v) },
    valid: (v) => v.x! > v.y!,
  } satisfies QuantScenario;
};

// ---------------------------------------------------------------- linear algebra

const SYMS = ["x", "y", "z"] as const;

/** "3x − 2y + z = 7" */
export function linearText(form: Form, rhs: number): string {
  const parts: string[] = [];
  for (const sym of SYMS) {
    const c = form[sym] ?? 0;
    if (c === 0) continue;
    const abs = Math.abs(c);
    const term = `${abs === 1 ? "" : num(abs)}${sym}`;
    if (!parts.length) parts.push(c < 0 ? `−${term}` : term);
    else parts.push(c < 0 ? `− ${term}` : `+ ${term}`);
  }
  return `${parts.join(" ")} = ${rhs < 0 ? `−${num(-rhs)}` : num(rhs)}`;
}

function randomForm(rng: Rng, syms: readonly string[]): Form {
  for (;;) {
    const form: Record<string, number> = {};
    for (const sym of syms) {
      const c = rng.int(-4, 5);
      if (c !== 0) form[sym] = c;
    }
    if (Object.keys(form).length >= 2) return form;
  }
}

function addForms(a: Form, b: Form, k = 1): Form {
  const out: Record<string, number> = {};
  for (const sym of SYMS) {
    const c = (a[sym] ?? 0) + k * (b[sym] ?? 0);
    if (c !== 0) out[sym] = c;
  }
  return out;
}

function scale(a: Form, k: number): Form {
  const out: Record<string, number> = {};
  for (const [sym, c] of Object.entries(a)) out[sym] = c * k;
  return out;
}

function algebraScenario(rng: Rng, syms: readonly ("x" | "y" | "z")[], familyId: string): QuantScenario | undefined {
  const truth: Record<string, number> = {};
  for (const sym of syms) truth[sym] = rng.int(-6, 12);
  if (new Set(Object.values(truth)).size < syms.length) return undefined;
  const evalF = (form: Form) => Object.entries(form).reduce((s, [k, c]) => s + c * truth[k]!, 0);
  const targetForm: Form = rng.chance(0.5)
    ? { [syms[0]!]: 1 }
    : syms.length === 2 ? (rng.chance(0.5) ? { x: 1, y: 1 } : { x: 2, y: 3 }) : (rng.chance(0.5) ? { x: 1, y: 1, z: 1 } : { x: 1, z: 1 });
  const f1 = randomForm(rng, syms);
  const f2 = addForms(targetForm, f1, -1);
  if (Object.keys(f2).length === 0) return undefined;
  const f3 = scale(targetForm, rng.pick([2, 3, 4]));
  const f4 = randomForm(rng, syms);
  const f5 = scale(f1, rng.pick([2, 3]));
  const forms: { id: string; form: Form; derived: boolean }[] = [
    { id: "f1", form: f1, derived: false },
    { id: "f2", form: f2, derived: false },
    { id: "f3", form: f3, derived: Object.keys(targetForm).length > 1 },
    { id: "f4", form: f4, derived: false },
    { id: "f5", form: f5, derived: false },
  ];
  if (syms.length === 3) forms.push({ id: "f6", form: randomForm(rng, syms), derived: false });
  const facts: QuantFact[] = forms.map(({ id, form: raw, derived }) => {
    // Print an equation whose coefficients are all negative the other way round: −4y = −16 reads as 4y = 16.
    const form = Object.values(raw).every((c) => c < 0) ? scale(raw, -1) : raw;
    const text = linearText(form, evalF(form));
    return F(id, form, T(text, text, text), text, derived);
  });
  const targetText = linearText(targetForm, 0).replace(/ = 0$/, "");
  const symList = syms.join(", ").replace(/, ([^,]*)$/, " and $1");
  const symListHi = syms.join(", ").replace(/, ([^,]*)$/, " और $1");
  const symListPa = syms.join(", ").replace(/, ([^,]*)$/, " ਅਤੇ $1");
  return {
    familyId,
    vars: syms.map((sym) => V(sym, sym, true, -60, 60)),
    truth,
    intro: T(`It is given that ${symList} are real numbers.`, `${symListHi} वास्तविक संख्याएँ हैं।`, `${symListPa} ਵਾਸਤਵਿਕ ਸੰਖਿਆਵਾਂ ਹਨ।`),
    factJoin: ", ",
    question: T(`What is the value of ${targetText}?`, `${targetText} का मान क्या है?`, `${targetText} ਦਾ ਮੁੱਲ ਕੀ ਹੈ?`),
    facts,
    target: {
      value: (v: Vals) => Object.entries(targetForm).reduce((s, [k, c]) => s + c * v[k]!, 0),
      needed: [targetForm],
      giveaway: [targetForm],
      name: T(`the value of ${targetText}`, `${targetText} का मान`, `${targetText} ਦਾ ਮੁੱਲ`),
      show: (v: number) => (v < 0 ? `−${num(-v)}` : num(v)),
    },
  };
}

export const algebraTwoTemplate: QuantTemplate = (rng: Rng) => algebraScenario(rng, ["x", "y"], "ALG-LINEAR-TWO");
export const algebraThreeTemplate: QuantTemplate = (rng: Rng) => algebraScenario(rng, ["x", "y", "z"], "ALG-LINEAR-THREE");

// keep the language type in use for templates that only need it in signatures
export type { Lang };
