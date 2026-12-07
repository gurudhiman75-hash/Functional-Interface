/**
 * RAP-001 step-by-step explanations in Hindi and Punjabi.
 *
 * English explanations already read well; the Hindi and Punjabi ones were built from English
 * solver strings ("setup", "calculation", "use unchanged components as pivot"). These builders write
 * one worked explanation per question style from the question's own numbers, in plain words.
 *
 * Names (girls, father, milk ...) are written once per sentence in their stem form and always as
 * "name: value" or "name = value", so no case ending is needed. Every builder re-derives the answer
 * and returns null when it disagrees with the solver, so the older explanation is kept in that case.
 */
import { resolveRap001EntityVariables } from "./library";
import type { Rap001Parameters, Rap001SolverResult } from "./types";

type Lang = "hi" | "pa";

const M = (math: string) => `$$\\Rightarrow ${math}$$`;
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const lcm = (a: number, b: number) => Math.abs(a * b) / gcd(a, b);
const gcdAll = (values: readonly number[]) => values.reduce((acc, value) => gcd(acc, value), 0) || 1;
const round4 = (value: number) => Math.round(value * 10000) / 10000;
const fmt = (value: number) => (Number.isInteger(value) ? String(value) : String(round4(value)));
const reduce = (values: readonly number[]) => {
  const g = gcdAll(values);
  return values.map((value) => value / g);
};

class Ctx {
  private readonly names: Record<string, string | number>;
  constructor(readonly p: Rap001Parameters, readonly s: Rap001SolverResult, readonly lang: Lang) {
    this.names = resolveRap001EntityVariables(p.variables, lang, p.entityReferences);
  }
  n(key: string): number {
    const value = this.p.variables[key];
    if (value === undefined) throw new Error(`missing ${key}`);
    return Number(value);
  }
  name(key: string): string {
    return String(this.names[key] ?? this.p.variables[key]);
  }
  t(hi: string, pa: string) { return this.lang === "hi" ? hi : pa; }
  part(count: number) { return this.t(`${count} भाग`, `${count} ਭਾਗ`); }
  /** Does `value` equal the solver answer (number or ratio text)? */
  matches(value: number | string): boolean {
    const answer = this.s.answerValue;
    if (typeof value === "string") return String(answer).replace(/\s/g, "") === value.replace(/\s/g, "");
    return Math.abs(Number(answer) - value) < 1e-3;
  }
}

/* ---------- ratio linking and normalising ---------- */

function simpleLinkage(c: Ctx): string[] | null {
  const a1 = c.n("ratioA1"), b1 = c.n("ratioB1"), b2 = c.n("ratioB2"), c2 = c.n("ratioC2");
  const [A, B, C] = [c.name("personA"), c.name("personB"), c.name("personC")];
  const common = lcm(b1, b2);
  const m1 = common / b1, m2 = common / b2;
  const raw = [a1 * m1, common, c2 * m2];
  const chain = reduce(raw);
  if (!c.matches(chain.join(":"))) return null;
  const lines = b1 === b2
    ? [c.t(
        `${B} दोनों अनुपातों में ${b1} है: ${A}:${B} = ${a1}:${b1} और ${B}:${C} = ${b2}:${c2}। इसलिए इन्हें सीधे जोड़ सकते हैं।`,
        `${B} ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${b1} ਹੈ: ${A}:${B} = ${a1}:${b1} ਅਤੇ ${B}:${C} = ${b2}:${c2}। ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਨੂੰ ਸਿੱਧਾ ਜੋੜ ਸਕਦੇ ਹਾਂ।`,
      )]
    : [
        c.t(
          `${B} दोनों अनुपातों में है: ${A}:${B} = ${a1}:${b1} और ${B}:${C} = ${b2}:${c2}। ${B} को बराबर करने के लिए ${b1} और ${b2} का ल.स. ${common} लेते हैं।`,
          `${B} ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਹੈ: ${A}:${B} = ${a1}:${b1} ਅਤੇ ${B}:${C} = ${b2}:${c2}। ${B} ਨੂੰ ਬਰਾਬਰ ਕਰਨ ਲਈ ${b1} ਅਤੇ ${b2} ਦਾ ਲ.ਸ.ਵ. ${common} ਲੈਂਦੇ ਹਾਂ।`,
        ),
        M(`${a1}:${b1}=${a1}\\times${m1}:${b1}\\times${m1}=${raw[0]}:${common}`),
        M(`${b2}:${c2}=${b2}\\times${m2}:${c2}\\times${m2}=${common}:${raw[2]}`),
      ];
  return [
    ...lines,
    M(raw.join(":") === chain.join(":") ? chain.join(":") : `${raw.join(":")}=${chain.join(":")}`),
    c.t(`इसलिए ${A}:${B}:${C} = ${chain.join(":")} है।`, `ਇਸ ਲਈ ${A}:${B}:${C} = ${chain.join(":")} ਹੈ।`),
  ];
}

function ratioNormalization(c: Ctx): string[] | null {
  const n1 = c.n("numerator1"), d1 = c.n("denominator1"), n2 = c.n("numerator2"), d2 = c.n("denominator2");
  const left = n1 * d2, right = d1 * n2;
  const red = reduce([left, right]);
  if (!c.matches(red.join(":"))) return null;
  const g = gcd(left, right);
  return [
    c.t(`भिन्नों को अनुपात के रूप में लिखें: ${n1}/${d1} : ${n2}/${d2}।`, `ਭਿੰਨਾਂ ਨੂੰ ਅਨੁਪਾਤ ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖੋ: ${n1}/${d1} : ${n2}/${d2}।`),
    c.t(`हर हटाने के लिए तिरछा गुणा करें।`, `ਹਰ ਹਟਾਉਣ ਲਈ ਤਿਰਛਾ ਗੁਣਾ ਕਰੋ।`),
    M(`${n1}\\times${d2}:${d1}\\times${n2}=${left}:${right}`),
    g > 1
      ? c.t(`दोनों पदों को उनके म.स. ${g} से भाग दें।`, `ਦੋਵਾਂ ਪਦਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ${g} ਨਾਲ ਭਾਗ ਦਿਓ।`)
      : c.t(`${left} और ${right} का कोई सामान्य गुणनखंड नहीं है, इसलिए अनुपात सरल है।`, `${left} ਅਤੇ ${right} ਦਾ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਅਨੁਪਾਤ ਸਰਲ ਹੈ।`),
    ...(g > 1 ? [M(`${left}\\div${g}:${right}\\div${g}=${red.join(":")}`)] : []),
    c.t(`इसलिए सबसे सरल पूर्ण-संख्या अनुपात ${red.join(":")} है।`, `ਇਸ ਲਈ ਸਭ ਤੋਂ ਸਰਲ ਪੂਰਨ-ਸੰਖਿਆ ਅਨੁਪਾਤ ${red.join(":")} ਹੈ।`),
  ];
}

function decimalNormalization(c: Ctx): string[] | null {
  const a = c.n("decimalA"), b = c.n("decimalB");
  const places = Math.max(...[a, b].map((v) => (String(v).split(".")[1] ?? "").length));
  const factor = 10 ** places;
  const left = Math.round(a * factor), right = Math.round(b * factor);
  const red = reduce([left, right]);
  if (!c.matches(red.join(":"))) return null;
  const g = gcd(left, right);
  return [
    c.t(`दशमलव हटाने के लिए दोनों पदों को ${factor} से गुणा करें।`, `ਦਸ਼ਮਲਵ ਹਟਾਉਣ ਲਈ ਦੋਵਾਂ ਪਦਾਂ ਨੂੰ ${factor} ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
    M(`${fmt(a)}\\times${factor}:${fmt(b)}\\times${factor}=${left}:${right}`),
    g > 1
      ? c.t(`दोनों पदों को उनके म.स. ${g} से भाग दें।`, `ਦੋਵਾਂ ਪਦਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ${g} ਨਾਲ ਭਾਗ ਦਿਓ।`)
      : c.t(`${left} और ${right} का कोई सामान्य गुणनखंड नहीं है।`, `${left} ਅਤੇ ${right} ਦਾ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ।`),
    ...(g > 1 ? [M(`${left}\\div${g}:${right}\\div${g}=${red.join(":")}`)] : []),
    c.t(`इसलिए सबसे सरल पूर्ण-संख्या अनुपात ${red.join(":")} है।`, `ਇਸ ਲਈ ਸਭ ਤੋਂ ਸਰਲ ਪੂਰਨ-ਸੰਖਿਆ ਅਨੁਪਾਤ ${red.join(":")} ਹੈ।`),
  ];
}

function ratioTree(c: Ctx): string[] | null {
  const [A, B, C, D] = [c.name("personA"), c.name("personB"), c.name("personC"), c.name("personD")];
  const a = c.n("ratioA"), b = c.n("ratioB"), b2 = c.n("ratioB_prime"), c1 = c.n("ratioC"), c2 = c.n("ratioC_prime"), d = c.n("ratioD");
  const num = a * b2 * c2, den = b * c1 * d;
  const red = reduce([num, den]);
  if (!c.matches(red.join(":"))) return null;
  return [
    c.t(
      `तीनों अनुपातों को भिन्न की तरह लिखें: ${A}:${B} = ${a}/${b}, ${B}:${C} = ${b2}/${c1}, ${C}:${D} = ${c2}/${d}।`,
      `ਤਿੰਨੋਂ ਅਨੁਪਾਤਾਂ ਨੂੰ ਭਿੰਨ ਵਾਂਗ ਲਿਖੋ: ${A}:${B} = ${a}/${b}, ${B}:${C} = ${b2}/${c1}, ${C}:${D} = ${c2}/${d}।`,
    ),
    c.t(`इन्हें गुणा करने पर ${B} और ${C} कट जाते हैं, और ${A}:${D} बचता है।`, `ਇਨ੍ਹਾਂ ਨੂੰ ਗੁਣਾ ਕਰਨ ਨਾਲ ${B} ਅਤੇ ${C} ਕੱਟ ਜਾਂਦੇ ਹਨ, ਅਤੇ ${A}:${D} ਬਚਦਾ ਹੈ।`),
    M(`\\frac{${a}}{${b}}\\times\\frac{${b2}}{${c1}}\\times\\frac{${c2}}{${d}}=\\frac{${num}}{${den}}`),
    M(gcd(num, den) > 1 ? `${num}:${den}=${red.join(":")}` : `${num}:${den}`),
    c.t(`इसलिए ${A}:${D} = ${red.join(":")} है।`, `ਇਸ ਲਈ ${A}:${D} = ${red.join(":")} ਹੈ।`),
  ];
}

/* ---------- sharing in a ratio ---------- */

function scaling(c: Ctx): string[] | null {
  const [A, B] = [c.name("personA"), c.name("personB")];
  const a = c.n("ratioA"), b = c.n("ratioB"), known = c.n("valueA");
  const unit = known / a, result = b * unit;
  if (!c.matches(result)) return null;
  return [
    a === 1
      ? c.t(`${A}: 1 भाग = ${fmt(known)}।`, `${A}: 1 ਭਾਗ = ${fmt(known)}।`)
      : c.t(`${A}: ${c.part(a)} = ${fmt(known)}, इसलिए 1 भाग = ${fmt(known)} ÷ ${a} = ${fmt(unit)}।`, `${A}: ${c.part(a)} = ${fmt(known)}, ਇਸ ਲਈ 1 ਭਾਗ = ${fmt(known)} ÷ ${a} = ${fmt(unit)}।`),
    ...(a === 1 ? [] : [M(`${fmt(known)}\\div${a}=${fmt(unit)}`)]),
    c.t(`${B}: ${c.part(b)}।`, `${B}: ${c.part(b)}।`),
    M(`${b}\\times${fmt(unit)}=${fmt(result)}`),
    c.t(`इसलिए ${B} = ${fmt(result)} है।`, `ਇਸ ਲਈ ${B} = ${fmt(result)} ਹੈ।`),
  ];
}

function unitLine(c: Ctx, total: number, parts: readonly number[]): { lines: string[]; unit: number; sum: number } {
  const sum = parts.reduce((x, y) => x + y, 0);
  const unit = total / sum;
  return {
    sum, unit,
    lines: [
      c.t(`कुल भाग = ${parts.join(" + ")} = ${sum}। 1 भाग = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}।`, `ਕੁੱਲ ਭਾਗ = ${parts.join(" + ")} = ${sum}। 1 ਭਾਗ = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}।`),
      M(`${fmt(total)}\\div${sum}=${fmt(unit)}`),
    ],
  };
}

function basicPartition(c: Ctx): string[] | null {
  const keys = ["personA", "personB", "personC"];
  const parts = [c.n("ratioA"), c.n("ratioB"), c.n("ratioC")];
  const target = String(c.p.variables.targetPerson);
  const index = keys.findIndex((key) => String(c.p.variables[key]) === target);
  if (index < 0) return null;
  const { lines, unit } = unitLine(c, c.n("totalAmount"), parts);
  const result = parts[index]! * unit;
  if (!c.matches(result)) return null;
  const name = c.name(keys[index]!);
  return [
    ...lines,
    c.t(`${name}: ${c.part(parts[index]!)}।`, `${name}: ${c.part(parts[index]!)}।`),
    M(`${parts[index]}\\times${fmt(unit)}=${fmt(result)}`),
    c.t(`इसलिए ${name} का हिस्सा ${fmt(result)} है।`, `ਇਸ ਲਈ ${name} ਦਾ ਹਿੱਸਾ ${fmt(result)} ਹੈ।`),
  ];
}

function shareDifference(c: Ctx): string[] | null {
  const [A, C] = [c.name("personA"), c.name("personC")];
  const a = c.n("ratioA"), b = c.n("ratioB"), cc = c.n("ratioC");
  const { lines, unit } = unitLine(c, c.n("totalAmount"), [a, b, cc]);
  const result = (a - cc) * unit;
  if (!c.matches(result)) return null;
  return [
    ...lines,
    c.t(`${A} और ${C} के भागों का अंतर = ${a} − ${cc} = ${a - cc} भाग।`, `${A} ਅਤੇ ${C} ਦੇ ਭਾਗਾਂ ਦਾ ਅੰਤਰ = ${a} − ${cc} = ${a - cc} ਭਾਗ।`),
    M(`${a - cc}\\times${fmt(unit)}=${fmt(result)}`),
    c.t(`इसलिए अंतर ${fmt(result)} है।`, `ਇਸ ਲਈ ਅੰਤਰ ${fmt(result)} ਹੈ।`),
  ];
}

function reversePartition(c: Ctx): string[] | null {
  const [A, C] = [c.name("personA"), c.name("personC")];
  const a = c.n("ratioA"), b = c.n("ratioB"), cc = c.n("ratioC"), diff = c.n("shareDifference");
  const unit = diff / (a - cc), sum = a + b + cc, result = unit * sum;
  if (!c.matches(result)) return null;
  return [
    c.t(`${A} और ${C} के भागों का अंतर = ${a} − ${cc} = ${a - cc} भाग = ${fmt(diff)}।`, `${A} ਅਤੇ ${C} ਦੇ ਭਾਗਾਂ ਦਾ ਅੰਤਰ = ${a} − ${cc} = ${a - cc} ਭਾਗ = ${fmt(diff)}।`),
    c.t(`इसलिए 1 भाग = ${fmt(diff)} ÷ ${a - cc} = ${fmt(unit)}।`, `ਇਸ ਲਈ 1 ਭਾਗ = ${fmt(diff)} ÷ ${a - cc} = ${fmt(unit)}।`),
    c.t(`कुल भाग = ${a} + ${b} + ${cc} = ${sum}।`, `ਕੁੱਲ ਭਾਗ = ${a} + ${b} + ${cc} = ${sum}।`),
    M(`${sum}\\times${fmt(unit)}=${fmt(result)}`),
    c.t(`इसलिए कुल राशि ${fmt(result)} है।`, `ਇਸ ਲਈ ਕੁੱਲ ਰਾਸ਼ੀ ${fmt(result)} ਹੈ।`),
  ];
}

function salary(c: Ctx): string[] | null {
  const exp = c.n("ratioExp"), sav = c.n("ratioSav");
  const { lines, unit } = unitLine(c, c.n("totalSalary"), [exp, sav]);
  const result = sav * unit;
  if (!c.matches(result)) return null;
  return [
    c.t(`वेतन = खर्च + बचत, इसलिए खर्च और बचत के भाग मिलाकर वेतन के भाग बनते हैं।`, `ਤਨਖਾਹ = ਖਰਚ + ਬੱਚਤ, ਇਸ ਲਈ ਖਰਚ ਅਤੇ ਬੱਚਤ ਦੇ ਭਾਗ ਮਿਲਾ ਕੇ ਤਨਖਾਹ ਦੇ ਭਾਗ ਬਣਦੇ ਹਨ।`),
    ...lines,
    M(`${sav}\\times${fmt(unit)}=${fmt(result)}`),
    c.t(`इसलिए बचत ${fmt(result)} है।`, `ਇਸ ਲਈ ਬੱਚਤ ${fmt(result)} ਹੈ।`),
  ];
}

/* ---------- ratio changes solved with one unknown ---------- */

function twoState(c: Ctx): string[] | null {
  const kind = c.p.taskKind;
  const a = c.n("ratioA"), b = c.n("ratioB"), fa = c.n("finalRatioA"), fb = c.n("finalRatioB");
  let x: number, result: number, setup: string[], solve: string[], tail: string;
  const [GA, GB] = kind === "twoStateTransfer" ? ["", ""] : [c.name("groupA"), c.name("groupB")];
  if (kind === "twoStateAddition") {
    const p = c.n("addedCount");
    const coef = fa * b - fb * a, rhs = fb * p;
    x = rhs / coef; result = a * x;
    setup = [
      c.t(`मान लें शुरुआत में ${GA} = ${a}x और ${GB} = ${b}x है। ${GA} में ${p} बढ़ने पर:`, `ਮੰਨ ਲਓ ਸ਼ੁਰੂ ਵਿੱਚ ${GA} = ${a}x ਅਤੇ ${GB} = ${b}x ਹੈ। ${GA} ਵਿੱਚ ${p} ਵਧਣ ਤੇ:`),
      M(`\\frac{${a}x+${p}}{${b}x}=\\frac{${fa}}{${fb}}`),
    ];
    solve = [
      c.t(`तिरछा गुणा करें।`, `ਤਿਰਛਾ ਗੁਣਾ ਕਰੋ।`),
      M(`${fb}(${a}x+${p})=${fa}\\times${b}x`),
      M(`${fb * a}x+${fb * p}=${fa * b}x\\Rightarrow ${coef}x=${rhs}\\Rightarrow x=${fmt(x)}`),
    ];
    tail = c.t(`शुरुआत में ${GA} = ${a} × ${fmt(x)} = ${fmt(result)} था।`, `ਸ਼ੁਰੂ ਵਿੱਚ ${GA} = ${a} × ${fmt(x)} = ${fmt(result)} ਸੀ।`);
  } else if (kind === "twoStateSubtraction") {
    const p = c.n("removedCount");
    const coef = a * fb - b * fa, rhs = fb * p;
    x = rhs / coef; result = (a + b) * x;
    setup = [
      c.t(`मान लें शुरुआत में ${GA} = ${a}x और ${GB} = ${b}x है। ${GA} में से ${p} घटने पर:`, `ਮੰਨ ਲਓ ਸ਼ੁਰੂ ਵਿੱਚ ${GA} = ${a}x ਅਤੇ ${GB} = ${b}x ਹੈ। ${GA} ਵਿੱਚੋਂ ${p} ਘਟਣ ਤੇ:`),
      M(`\\frac{${a}x-${p}}{${b}x}=\\frac{${fa}}{${fb}}`),
    ];
    solve = [
      c.t(`तिरछा गुणा करें।`, `ਤਿਰਛਾ ਗੁਣਾ ਕਰੋ।`),
      M(`${fb}(${a}x-${p})=${fa}\\times${b}x`),
      M(`${fb * a}x-${fb * p}=${fa * b}x\\Rightarrow ${coef}x=${rhs}\\Rightarrow x=${fmt(x)}`),
    ];
    tail = c.t(`शुरुआत में कुल = (${a} + ${b}) × ${fmt(x)} = ${fmt(result)} था।`, `ਸ਼ੁਰੂ ਵਿੱਚ ਕੁੱਲ = (${a} + ${b}) × ${fmt(x)} = ${fmt(result)} ਸੀ।`);
  } else if (kind === "twoStateTransfer") {
    const p = c.n("transferredCount");
    const coef = b * fa - a * fb, rhs = p * (fb - fa);
    x = rhs / coef; result = Math.max(a, b) * x;
    setup = [
      c.t(`मान लें संख्याएं ${a}x और ${b}x हैं। दोनों में ${p} जोड़ने पर:`, `ਮੰਨ ਲਓ ਸੰਖਿਆਵਾਂ ${a}x ਅਤੇ ${b}x ਹਨ। ਦੋਵਾਂ ਵਿੱਚ ${p} ਜੋੜਨ ਤੇ:`),
      M(`\\frac{${a}x+${p}}{${b}x+${p}}=\\frac{${fa}}{${fb}}`),
    ];
    solve = [
      c.t(`तिरछा गुणा करें।`, `ਤਿਰਛਾ ਗੁਣਾ ਕਰੋ।`),
      M(`${fb}(${a}x+${p})=${fa}(${b}x+${p})`),
      M(`${fb * a}x+${fb * p}=${fa * b}x+${fa * p}\\Rightarrow ${coef}x=${rhs}\\Rightarrow x=${fmt(x)}`),
    ];
    tail = c.t(`बड़ी संख्या = ${Math.max(a, b)} × ${fmt(x)} = ${fmt(result)} है।`, `ਵੱਡੀ ਸੰਖਿਆ = ${Math.max(a, b)} × ${fmt(x)} = ${fmt(result)} ਹੈ।`);
  } else {
    const add = c.n("addedCount"), rem = c.n("removedCount");
    const coef = b * fa - a * fb, rhs = fb * add + fa * rem;
    x = rhs / coef; result = b * x;
    setup = [
      c.t(`मान लें शुरुआत में पहला और दूसरा समूह ${a}x और ${b}x हैं। ${add} जुड़ने और ${rem} घटने पर:`, `ਮੰਨ ਲਓ ਸ਼ੁਰੂ ਵਿੱਚ ਪਹਿਲਾ ਅਤੇ ਦੂਜਾ ਸਮੂਹ ${a}x ਅਤੇ ${b}x ਹਨ। ${add} ਜੁੜਨ ਅਤੇ ${rem} ਘਟਣ ਤੇ:`),
      M(`\\frac{${a}x+${add}}{${b}x-${rem}}=\\frac{${fa}}{${fb}}`),
    ];
    solve = [
      c.t(`तिरछा गुणा करें।`, `ਤਿਰਛਾ ਗੁਣਾ ਕਰੋ।`),
      M(`${fb}(${a}x+${add})=${fa}(${b}x-${rem})`),
      M(`${fb * a}x+${fb * add}=${fa * b}x-${fa * rem}\\Rightarrow ${coef}x=${rhs}\\Rightarrow x=${fmt(x)}`),
    ];
    tail = c.t(`दूसरे समूह की शुरुआती संख्या = ${b} × ${fmt(x)} = ${fmt(result)} थी।`, `ਦੂਜੇ ਸਮੂਹ ਦੀ ਸ਼ੁਰੂਆਤੀ ਗਿਣਤੀ = ${b} × ${fmt(x)} = ${fmt(result)} ਸੀ।`);
  }
  if (!Number.isFinite(x) || x <= 0 || !c.matches(result)) return null;
  return [...setup, ...solve, tail, c.t(`इसलिए उत्तर ${fmt(result)} है।`, `ਇਸ ਲਈ ਉੱਤਰ ${fmt(result)} ਹੈ।`)];
}

function incomeExpenditure(c: Ctx): string[] | null {
  const [A, B] = [c.name("personA"), c.name("personB")];
  const p = c.n("incomeRatioA"), q = c.n("incomeRatioB"), m = c.n("expRatioA"), n = c.n("expRatioB"), s = c.n("savingsAmount");
  const coef = p * n - q * m, rhs = (n - m) * s;
  const x = rhs / coef, result = p * x;
  if (!Number.isFinite(x) || !c.matches(result)) return null;
  return [
    c.t(`मान लें आय ${A} = ${p}x, ${B} = ${q}x है और खर्च ${A} = ${m}y, ${B} = ${n}y है।`, `ਮੰਨ ਲਓ ਆਮਦਨ ${A} = ${p}x, ${B} = ${q}x ਹੈ ਅਤੇ ਖਰਚ ${A} = ${m}y, ${B} = ${n}y ਹੈ।`),
    c.t(`बचत = आय − खर्च, और दोनों की बचत ${fmt(s)} है।`, `ਬੱਚਤ = ਆਮਦਨ − ਖਰਚ, ਅਤੇ ਦੋਵਾਂ ਦੀ ਬੱਚਤ ${fmt(s)} ਹੈ।`),
    M(`${p}x-${m}y=${fmt(s)},\\ \\ ${q}x-${n}y=${fmt(s)}`),
    c.t(`y हटाने के लिए पहले समीकरण को ${n} से और दूसरे को ${m} से गुणा करके घटाएं।`, `y ਹਟਾਉਣ ਲਈ ਪਹਿਲੀ ਸਮੀਕਰਨ ਨੂੰ ${n} ਨਾਲ ਅਤੇ ਦੂਜੀ ਨੂੰ ${m} ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਘਟਾਓ।`),
    M(`${p * n}x-${q * m}x=${fmt(s * n)}-${fmt(s * m)}\\Rightarrow ${coef}x=${fmt(rhs)}\\Rightarrow x=${fmt(x)}`),
    c.t(`${A} की आय = ${p} × ${fmt(x)}।`, `${A} ਦੀ ਆਮਦਨ = ${p} × ${fmt(x)}।`),
    M(`${p}\\times${fmt(x)}=${fmt(result)}`),
    c.t(`इसलिए ${A} की आय ${fmt(result)} है।`, `ਇਸ ਲਈ ${A} ਦੀ ਆਮਦਨ ${fmt(result)} ਹੈ।`),
  ];
}

/* ---------- number relations ---------- */

function proportional(c: Ctx): string[] | null {
  const kind = c.p.taskKind;
  if (kind === "meanProportional") {
    const a = c.n("numA"), b = c.n("numB"), product = a * b, result = Math.sqrt(product);
    if (!c.matches(result)) return null;
    return [
      c.t(`${a} और ${b} का मध्य अनुपाती x हो, तो ${a}:x = x:${b}, यानी x² = ${a} × ${b}।`, `${a} ਅਤੇ ${b} ਦਾ ਮੱਧ ਅਨੁਪਾਤੀ x ਹੋਵੇ, ਤਾਂ ${a}:x = x:${b}, ਯਾਨੀ x² = ${a} × ${b}।`),
      M(`x^2=${a}\\times${b}=${product}`),
      M(`x=\\sqrt{${product}}=${fmt(result)}`),
      c.t(`इसलिए मध्य अनुपाती ${fmt(result)} है।`, `ਇਸ ਲਈ ਮੱਧ ਅਨੁਪਾਤੀ ${fmt(result)} ਹੈ।`),
    ];
  }
  if (kind === "thirdProportional") {
    const a = c.n("numA"), b = c.n("numB"), result = b * b / a;
    if (!c.matches(result)) return null;
    return [
      c.t(`${a} और ${b} का तीसरा अनुपाती x हो, तो ${a}:${b} = ${b}:x।`, `${a} ਅਤੇ ${b} ਦਾ ਤੀਜਾ ਅਨੁਪਾਤੀ x ਹੋਵੇ, ਤਾਂ ${a}:${b} = ${b}:x।`),
      c.t(`तिरछा गुणा करने पर ${a} × x = ${b} × ${b}।`, `ਤਿਰਛਾ ਗੁਣਾ ਕਰਨ ਤੇ ${a} × x = ${b} × ${b}।`),
      M(`x=\\frac{${b}\\times${b}}{${a}}=${fmt(result)}`),
      c.t(`इसलिए तीसरा अनुपाती ${fmt(result)} है।`, `ਇਸ ਲਈ ਤੀਜਾ ਅਨੁਪਾਤੀ ${fmt(result)} ਹੈ।`),
    ];
  }
  const a = c.n("numA"), b = c.n("numB"), cc = c.n("numC"), result = b * cc / a;
  if (!c.matches(result)) return null;
  return [
    c.t(`${a}, ${b} और ${cc} का चौथा अनुपाती x हो, तो ${a}:${b} = ${cc}:x।`, `${a}, ${b} ਅਤੇ ${cc} ਦਾ ਚੌਥਾ ਅਨੁਪਾਤੀ x ਹੋਵੇ, ਤਾਂ ${a}:${b} = ${cc}:x।`),
    c.t(`तिरछा गुणा करने पर ${a} × x = ${b} × ${cc}।`, `ਤਿਰਛਾ ਗੁਣਾ ਕਰਨ ਤੇ ${a} × x = ${b} × ${cc}।`),
    M(`x=\\frac{${b}\\times${cc}}{${a}}=${fmt(result)}`),
    c.t(`इसलिए चौथा अनुपाती ${fmt(result)} है।`, `ਇਸ ਲਈ ਚੌਥਾ ਅਨੁਪਾਤੀ ${fmt(result)} ਹੈ।`),
  ];
}

function variation(c: Ctx): string[] | null {
  const x = c.name("varX"), y = c.name("varY");
  const x1 = c.n("varX1"), y1 = c.n("varY1"), x2 = c.n("varX2");
  if (c.p.taskKind === "directVariation") {
    const k = y1 / x1, result = y1 * x2 / x1;
    if (!c.matches(result)) return null;
    return [
      c.t(`${y} सीधे ${x} के अनुपात में है, इसलिए ${y} ÷ ${x} सदा समान रहता है।`, `${y} ਸਿੱਧੇ ${x} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ${y} ÷ ${x} ਹਮੇਸ਼ਾ ਇੱਕੋ ਰਹਿੰਦਾ ਹੈ।`),
      M(`\\frac{${y}}{${x}}=\\frac{${fmt(y1)}}{${fmt(x1)}}=${fmt(k)}`),
      M(`${y}=${fmt(k)}\\times${fmt(x2)}=${fmt(result)}`),
      c.t(`इसलिए ${y} = ${fmt(result)} है।`, `ਇਸ ਲਈ ${y} = ${fmt(result)} ਹੈ।`),
    ];
  }
  const k = y1 * x1, result = k / x2;
  if (!c.matches(result)) return null;
  return [
    c.t(`${y}, ${x} के उल्टे अनुपात में है, इसलिए ${x} × ${y} सदा समान रहता है।`, `${y}, ${x} ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ${x} × ${y} ਹਮੇਸ਼ਾ ਇੱਕੋ ਰਹਿੰਦਾ ਹੈ।`),
    M(`${fmt(x1)}\\times${fmt(y1)}=${fmt(k)}`),
    M(`${y}=\\frac{${fmt(k)}}{${fmt(x2)}}=${fmt(result)}`),
    c.t(`इसलिए ${y} = ${fmt(result)} है।`, `ਇਸ ਲਈ ${y} = ${fmt(result)} ਹੈ।`),
  ];
}

/* ---------- coins, weights and marks ---------- */

function coinCounting(c: Ctx): string[] | null {
  const ratios = [c.n("ratio1"), c.n("ratio2"), c.n("ratio3")];
  const denoms = [c.n("denom1"), c.n("denom2"), c.n("denom3")];
  const values = ratios.map((r, i) => r * denoms[i]!);
  const per = values.reduce((x, y) => x + y, 0);
  const unit = c.n("totalValue") / per;
  const target = denoms.indexOf(c.n("targetDenom"));
  if (target < 0) return null;
  const result = ratios[target]! * unit;
  if (!c.matches(result)) return null;
  return [
    c.t(`सिक्कों की संख्या ${ratios.join(":")} के अनुपात में है। हर तरह के सिक्कों का मूल्य = संख्या × सिक्के का मूल्य।`, `ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ${ratios.join(":")} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ। ਹਰ ਕਿਸਮ ਦੇ ਸਿੱਕਿਆਂ ਦਾ ਮੁੱਲ = ਗਿਣਤੀ × ਸਿੱਕੇ ਦਾ ਮੁੱਲ।`),
    M(`${ratios.map((r, i) => `${r}\\times${denoms[i]}`).join("+")}=${values.join("+")}=${per}`),
    c.t(`${per} भाग का कुल मूल्य ${fmt(c.n("totalValue"))} है, इसलिए 1 भाग = ${fmt(c.n("totalValue"))} ÷ ${per} = ${fmt(unit)}।`, `${per} ਭਾਗ ਦਾ ਕੁੱਲ ਮੁੱਲ ${fmt(c.n("totalValue"))} ਹੈ, ਇਸ ਲਈ 1 ਭਾਗ = ${fmt(c.n("totalValue"))} ÷ ${per} = ${fmt(unit)}।`),
    M(`${ratios[target]}\\times${fmt(unit)}=${fmt(result)}`),
    c.t(`इसलिए ${fmt(denoms[target]!)} वाले सिक्के ${fmt(result)} हैं।`, `ਇਸ ਲਈ ${fmt(denoms[target]!)} ਵਾਲੇ ਸਿੱਕੇ ${fmt(result)} ਹਨ।`),
  ];
}

function multiDenomination(c: Ctx): string[] | null {
  const denoms = [c.n("denom1"), c.n("denom2"), c.n("denom3"), c.n("denom4")];
  const vals = [c.n("valRatio1"), c.n("valRatio2"), c.n("valRatio3"), c.n("valRatio4")];
  const weights = [1, 2, 3, 4].map((i) => Number(c.s.workingValues?.[`countWeight${i}`]));
  if (weights.some((w) => !Number.isFinite(w))) return null;
  const sum = weights.reduce((x, y) => x + y, 0);
  const unit = c.n("totalCoins") / sum;
  const target = denoms.indexOf(c.n("targetDenom"));
  if (target < 0) return null;
  const result = weights[target]! * unit;
  if (!c.matches(result)) return null;
  return [
    c.t(`सिक्कों की संख्या = मूल्य ÷ सिक्के का मूल्य, इसलिए संख्याओं का अनुपात ${vals.map((v, i) => `${v}/${denoms[i]}`).join(" : ")}।`, `ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ = ਮੁੱਲ ÷ ਸਿੱਕੇ ਦਾ ਮੁੱਲ, ਇਸ ਲਈ ਗਿਣਤੀਆਂ ਦਾ ਅਨੁਪਾਤ ${vals.map((v, i) => `${v}/${denoms[i]}`).join(" : ")}।`),
    c.t(`भिन्न हटाकर सरल करने पर संख्याओं का अनुपात ${weights.join(":")} है।`, `ਭਿੰਨ ਹਟਾ ਕੇ ਸਰਲ ਕਰਨ ਤੇ ਗਿਣਤੀਆਂ ਦਾ ਅਨੁਪਾਤ ${weights.join(":")} ਹੈ।`),
    c.t(`कुल भाग = ${weights.join(" + ")} = ${sum}। 1 भाग = ${fmt(c.n("totalCoins"))} ÷ ${sum} = ${fmt(unit)}।`, `ਕੁੱਲ ਭਾਗ = ${weights.join(" + ")} = ${sum}। 1 ਭਾਗ = ${fmt(c.n("totalCoins"))} ÷ ${sum} = ${fmt(unit)}।`),
    M(`${weights[target]}\\times${fmt(unit)}=${fmt(result)}`),
    c.t(`इसलिए ${fmt(denoms[target]!)} वाले सिक्के ${fmt(result)} हैं।`, `ਇਸ ਲਈ ${fmt(denoms[target]!)} ਵਾਲੇ ਸਿੱਕੇ ${fmt(result)} ਹਨ।`),
  ];
}

function weighted(c: Ctx): string[] | null {
  const mapping = c.p.taskKind === "weightedMapping";
  const ratios = mapping ? [c.n("ratioA"), c.n("ratioB"), c.n("ratioC")] : [c.n("ratio1"), c.n("ratio2"), c.n("ratio3")];
  const mult = mapping ? [c.n("countA"), c.n("countB"), c.n("countC")] : [c.n("w1"), c.n("w2"), c.n("w3")];
  const total = mapping ? c.n("totalWeight") : c.n("totalScore");
  const names = mapping ? [c.name("itemA"), c.name("itemB"), c.name("itemC")] : [c.name("sub1"), c.name("sub2"), c.name("sub3")];
  const terms = ratios.map((r, i) => r * mult[i]!);
  const sum = terms.reduce((x, y) => x + y, 0);
  const unit = total / sum, result = ratios[0]! * unit;
  if (!c.matches(result)) return null;
  const what = mapping
    ? c.t("सिक्कों की संख्या × भाग", "ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ × ਭਾਗ")
    : c.t("अंक के भाग × भार", "ਅੰਕ ਦੇ ਭਾਗ × ਭਾਰ");
  return [
    c.t(`हर चीज़ का योगदान = ${what}: ${names.join(", ")}।`, `ਹਰ ਚੀਜ਼ ਦਾ ਯੋਗਦਾਨ = ${what}: ${names.join(", ")}।`),
    M(`${ratios.map((r, i) => `${r}\\times${mult[i]}`).join("+")}=${terms.join("+")}=${sum}`),
    c.t(`${sum} भाग = ${fmt(total)}, इसलिए 1 भाग = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}।`, `${sum} ਭਾਗ = ${fmt(total)}, ਇਸ ਲਈ 1 ਭਾਗ = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}।`),
    c.t(`${names[0]}: ${c.part(ratios[0]!)}।`, `${names[0]}: ${c.part(ratios[0]!)}।`),
    M(`${ratios[0]}\\times${fmt(unit)}=${fmt(result)}`),
    mapping
      ? c.t(`इसलिए ${names[0]} का वजन ${fmt(result)} है।`, `ਇਸ ਲਈ ${names[0]} ਦਾ ਵਜ਼ਨ ${fmt(result)} ਹੈ।`)
      : c.t(`इसलिए ${names[0]} में ${fmt(result)} अंक मिले।`, `ਇਸ ਲਈ ${names[0]} ਵਿੱਚ ${fmt(result)} ਅੰਕ ਮਿਲੇ।`),
  ];
}

/* ---------- mixtures ---------- */

function binaryMixture(c: Ctx): string[] | null {
  const [L1, L2] = [c.name("liquid1"), c.name("liquid2")];
  const r1 = c.n("ratio1"), r2 = c.n("ratio2"), a = c.n("addedAmount"), f1 = c.n("finalRatio1"), f2 = c.n("finalRatio2");
  const coef = r2 * f1 - r1 * f2, rhs = a * f2;
  const x = rhs / coef, result = r2 * x;
  if (!Number.isFinite(x) || x <= 0 || !c.matches(result)) return null;
  return [
    c.t(`मान लें शुरुआत में ${L1} = ${r1}x और ${L2} = ${r2}x है। ${L1} में ${a} मिलाने पर:`, `ਮੰਨ ਲਓ ਸ਼ੁਰੂ ਵਿੱਚ ${L1} = ${r1}x ਅਤੇ ${L2} = ${r2}x ਹੈ। ${L1} ਵਿੱਚ ${a} ਮਿਲਾਉਣ ਤੇ:`),
    M(`\\frac{${r1}x+${a}}{${r2}x}=\\frac{${f1}}{${f2}}`),
    c.t(`तिरछा गुणा करें।`, `ਤਿਰਛਾ ਗੁਣਾ ਕਰੋ।`),
    M(`${f2}(${r1}x+${a})=${f1}\\times${r2}x`),
    M(`${f2 * r1}x+${f2 * a}=${f1 * r2}x\\Rightarrow ${coef}x=${rhs}\\Rightarrow x=${fmt(x)}`),
    M(`${r2}\\times${fmt(x)}=${fmt(result)}`),
    c.t(`इसलिए शुरुआत में ${L2} = ${fmt(result)} था।`, `ਇਸ ਲਈ ਸ਼ੁਰੂ ਵਿੱਚ ${L2} = ${fmt(result)} ਸੀ।`),
  ];
}

function mixtureComponent(c: Ctx): string[] | null {
  const [L1, L2] = [c.name("liquid1"), c.name("liquid2")];
  const total = c.n("totalVolume"), r1 = c.n("ratio1"), r2 = c.n("ratio2"), f1 = c.n("finalRatio1"), f2 = c.n("finalRatio2");
  const i1 = total * r1 / (r1 + r2), i2 = total * r2 / (r1 + r2);
  const newSecond = i1 * f2 / f1, result = newSecond - i2;
  if (!c.matches(result)) return null;
  return [
    c.t(`कुल ${fmt(total)} को ${r1}:${r2} में बांटें। 1 भाग = ${fmt(total)} ÷ ${r1 + r2} = ${fmt(total / (r1 + r2))}।`, `ਕੁੱਲ ${fmt(total)} ਨੂੰ ${r1}:${r2} ਵਿੱਚ ਵੰਡੋ। 1 ਭਾਗ = ${fmt(total)} ÷ ${r1 + r2} = ${fmt(total / (r1 + r2))}।`),
    c.t(`${L1} = ${fmt(i1)}, ${L2} = ${fmt(i2)}।`, `${L1} = ${fmt(i1)}, ${L2} = ${fmt(i2)}।`),
    c.t(`${L1} नहीं बदलता, इसलिए ${fmt(i1)} : नया ${L2} = ${f1} : ${f2}।`, `${L1} ਨਹੀਂ ਬਦਲਦਾ, ਇਸ ਲਈ ${fmt(i1)} : ਨਵਾਂ ${L2} = ${f1} : ${f2}।`),
    M(`${fmt(i1)}\\times\\frac{${f2}}{${f1}}=${fmt(newSecond)}`),
    c.t(`${L2} मिलाना है = ${fmt(newSecond)} − ${fmt(i2)} = ${fmt(result)}।`, `${L2} ਮਿਲਾਉਣਾ ਹੈ = ${fmt(newSecond)} − ${fmt(i2)} = ${fmt(result)}।`),
    c.t(`इसलिए ${fmt(result)} और मिलाना होगा।`, `ਇਸ ਲਈ ${fmt(result)} ਹੋਰ ਮਿਲਾਉਣਾ ਹੋਵੇਗਾ।`),
  ];
}

function threeComponent(c: Ctx): string[] | null {
  const [L1, L2] = [c.name("liquid1"), c.name("liquid2")];
  const r1 = c.n("ratio1"), r2 = c.n("ratio2"), r3 = c.n("ratio3"), a = c.n("addedAmount"), f1 = c.n("finalRatio1"), f2 = c.n("finalRatio2");
  const coef = r1 * f2 - r2 * f1, rhs = f1 * a;
  const x = rhs / coef, result = x * (r1 + r2 + r3);
  if (!Number.isFinite(x) || x <= 0 || !c.matches(result)) return null;
  return [
    c.t(`मान लें शुरुआत में तीनों ${r1}x, ${r2}x, ${r3}x हैं। ${L2} में ${a} मिलाने पर केवल ${L2} बदलता है।`, `ਮੰਨ ਲਓ ਸ਼ੁਰੂ ਵਿੱਚ ਤਿੰਨੋਂ ${r1}x, ${r2}x, ${r3}x ਹਨ। ${L2} ਵਿੱਚ ${a} ਮਿਲਾਉਣ ਤੇ ਸਿਰਫ਼ ${L2} ਬਦਲਦਾ ਹੈ।`),
    c.t(`${L1} नहीं बदलता, इसलिए ${L2}:${L1} की तुलना करें: नया ${L2} : ${L1} = ${f2} : ${f1}।`, `${L1} ਨਹੀਂ ਬਦਲਦਾ, ਇਸ ਲਈ ${L2}:${L1} ਦੀ ਤੁਲਨਾ ਕਰੋ: ਨਵਾਂ ${L2} : ${L1} = ${f2} : ${f1}।`),
    M(`\\frac{${r2}x+${a}}{${r1}x}=\\frac{${f2}}{${f1}}`),
    M(`${f1}(${r2}x+${a})=${f2}\\times${r1}x`),
    M(`${f1 * r2}x+${f1 * a}=${f2 * r1}x\\Rightarrow ${coef}x=${rhs}\\Rightarrow x=${fmt(x)}`),
    c.t(`शुरुआती कुल = (${r1} + ${r2} + ${r3}) × ${fmt(x)}।`, `ਸ਼ੁਰੂਆਤੀ ਕੁੱਲ = (${r1} + ${r2} + ${r3}) × ${fmt(x)}।`),
    M(`${r1 + r2 + r3}\\times${fmt(x)}=${fmt(result)}`),
    c.t(`इसलिए शुरुआती कुल मात्रा ${fmt(result)} थी।`, `ਇਸ ਲਈ ਸ਼ੁਰੂਆਤੀ ਕੁੱਲ ਮਾਤਰਾ ${fmt(result)} ਸੀ।`),
  ];
}

function replacement(c: Ctx): string[] | null {
  const [A, B] = [c.name("liquidA"), c.name("liquidB")];
  const v = c.n("initialVolume"), r1 = c.n("removedVolume1"), r2 = c.n("removedVolume2");
  const keep = (v - r1) * (v - r2), rest = v * v - keep;
  const red = reduce([keep, rest]);
  if (!c.matches(red.join(":"))) return null;
  return [
    c.t(`हर बार निकालने पर ${A} का वही अंश बचता है जो ${v} में से बचा।`, `ਹਰ ਵਾਰ ਕੱਢਣ ਤੇ ${A} ਦਾ ਉਹੀ ਅੰਸ਼ ਬਚਦਾ ਹੈ ਜੋ ${v} ਵਿੱਚੋਂ ਬਚਿਆ।`),
    c.t(`पहली बार: ${v} में से ${r1} निकाला, बचा ${A} का अंश = (${v} − ${r1})/${v}।`, `ਪਹਿਲੀ ਵਾਰ: ${v} ਵਿੱਚੋਂ ${r1} ਕੱਢਿਆ, ਬਚਿਆ ${A} ਦਾ ਅੰਸ਼ = (${v} − ${r1})/${v}।`),
    c.t(`दूसरी बार: ${v} में से ${r2} निकाला, बचा अंश = (${v} − ${r2})/${v}।`, `ਦੂਜੀ ਵਾਰ: ${v} ਵਿੱਚੋਂ ${r2} ਕੱਢਿਆ, ਬਚਿਆ ਅੰਸ਼ = (${v} − ${r2})/${v}।`),
    M(`\\frac{${v - r1}}{${v}}\\times\\frac{${v - r2}}{${v}}=\\frac{${keep}}{${v * v}}`),
    c.t(`${A} का भाग ${keep}, बाकी (${B}) = ${v * v} − ${keep} = ${rest}।`, `${A} ਦਾ ਭਾਗ ${keep}, ਬਾਕੀ (${B}) = ${v * v} − ${keep} = ${rest}।`),
    M(gcd(keep, rest) > 1 ? `${keep}:${rest}=${red.join(":")}` : `${keep}:${rest}`),
    c.t(`इसलिए ${A}:${B} = ${red.join(":")} है।`, `ਇਸ ਲਈ ${A}:${B} = ${red.join(":")} ਹੈ।`),
  ];
}

function acid(c: Ctx): string[] | null {
  const a = c.n("acidVolume"), w = c.n("waterVolume"), total = a + w, result = a * 100 / total;
  if (!c.matches(result)) return null;
  return [
    c.t(`घोल की कुल मात्रा = ${fmt(a)} + ${fmt(w)} = ${fmt(total)}।`, `ਘੋਲ ਦੀ ਕੁੱਲ ਮਾਤਰਾ = ${fmt(a)} + ${fmt(w)} = ${fmt(total)}।`),
    c.t(`प्रतिशत = (एसिड ÷ कुल घोल) × 100।`, `ਪ੍ਰਤੀਸ਼ਤ = (ਐਸਿਡ ÷ ਕੁੱਲ ਘੋਲ) × 100।`),
    M(`\\frac{${fmt(a)}}{${fmt(total)}}\\times100=${fmt(result)}\\%`),
    c.t(`इसलिए एसिड का प्रतिशत ${fmt(result)}% है।`, `ਇਸ ਲਈ ਐਸਿਡ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ${fmt(result)}% ਹੈ।`),
  ];
}

const BUILDERS: Partial<Record<string, (c: Ctx) => string[] | null>> = {
  simpleLinkage,
  ratioNormalization,
  decimalNormalization,
  ratioTreeLinkage: ratioTree,
  scalingByComponent: scaling,
  basicPartition,
  shareDifference,
  reversePartition,
  salaryDistribution: salary,
  twoStateAddition: twoState,
  twoStateSubtraction: twoState,
  twoStateTransfer: twoState,
  multiStageTransformation: twoState,
  incomeExpenditureSystem: incomeExpenditure,
  meanProportional: proportional,
  thirdProportional: proportional,
  fourthProportional: proportional,
  directVariation: variation,
  inverseVariation: variation,
  coinCounting,
  multiDenominationMapping: multiDenomination,
  weightedMapping: weighted,
  weightedMarks: weighted,
  binaryMixture,
  mixtureComponentFinding: mixtureComponent,
  threeComponentMixture: threeComponent,
  variableReplacementRatio: replacement,
  acidConcentration: acid,
};

/** Hindi/Punjabi step lines for RAP-001, or null when not covered or the answer does not re-derive. */
export function buildRap001StepExplanation(parameters: Rap001Parameters, solver: Rap001SolverResult): string[] | null {
  if (parameters.language !== "hi" && parameters.language !== "pa") return null;
  const builder = BUILDERS[parameters.taskKind];
  if (!builder) return null;
  try {
    const lines = builder(new Ctx(parameters, solver, parameters.language));
    return lines && lines.every((line) => line.trim().length > 0) ? lines : null;
  } catch {
    return null;
  }
}
