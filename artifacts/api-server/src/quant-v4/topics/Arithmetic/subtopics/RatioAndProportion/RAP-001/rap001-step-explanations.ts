/** Worked steps in all three languages. Keep the solver fallback if the answer differs. */
import { resolveRap001EntityVariables } from "./library";
import type { Rap001Parameters, Rap001SolverResult } from "./types";

type Lang = "en" | "hi" | "pa";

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
  local(en: string, hi: string, pa: string) {
    return this.lang === "en" ? en : this.t(hi, pa);
  }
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
    ? [c.local(
        `Both ratios give ${B} the same number of parts (${b1}). Write that number only once in the combined ratio.`,
        `दोनों अनुपातों में ${B} के हिस्से बराबर हैं। इसलिए बीच में ${b1} केवल एक बार लिखें।`,
        `ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${B} ਦੇ ਹਿੱਸੇ ਬਰਾਬਰ ਹਨ। ਇਸ ਲਈ ਵਿਚਕਾਰ ${b1} ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਲਿਖੋ।`,
      )]
    : [
        c.local(
          `${B} has ${b1} parts in the first ratio and ${b2} in the second. Scale each ratio so that ${B} has ${common} parts in both.`,
          `पहले अनुपात में ${B} के ${b1} हिस्से हैं और दूसरे में ${b2}। दोनों अनुपातों में ${B} के ${common} हिस्से बनाएँ।`,
          `ਪਹਿਲੇ ਅਨੁਪਾਤ ਵਿੱਚ ${B} ਦੇ ${b1} ਹਿੱਸੇ ਹਨ ਤੇ ਦੂਜੇ ਵਿੱਚ ${b2}। ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${B} ਦੇ ${common} ਹਿੱਸੇ ਬਣਾਓ।`,
        ),
        M(`(${a1}\\times${m1}):(${b1}\\times${m1})=${raw[0]}:${common}`),
        M(`(${b2}\\times${m2}):(${c2}\\times${m2})=${common}:${raw[2]}`),
      ];
  const result = chain.join(":");
  return [
    M(`${a1}:${b1}`),
    M(`${b2}:${c2}`),
    ...lines,
    ...(raw.join(":") === result ? [] : [
      c.local(`Divide all three numbers by ${gcdAll(raw)}.`, `तीनों संख्याओं को ${gcdAll(raw)} से भाग दें।`, `ਤਿੰਨੇ ਸੰਖਿਆਵਾਂ ਨੂੰ ${gcdAll(raw)} ਨਾਲ ਵੰਡੋ।`),
      M(`${raw.join(":")}=${result}`),
    ]),
    `${A}:${B}:${C} = $$${result}$$`,
  ];
}

function simplifyPair(c: Ctx, left: number, right: number, lines: string[]): string[] | null {
  const result = reduce([left, right]).join(":");
  if (!c.matches(result)) return null;
  const g = gcd(left, right);
  if (g > 1) {
    lines.push(
      c.local(`Divide both terms by ${g}.`, `दोनों संख्याओं को ${g} से भाग दें।`, `ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਦਿਓ।`),
      M(`(${left}\\div${g}):(${right}\\div${g})=${result}`),
    );
  }
  lines.push(c.local(
    `The simplest ratio is $$${result}$$.`,
    `सबसे सरल अनुपात ${result} है।`,
    `ਸਭ ਤੋਂ ਸਰਲ ਅਨੁਪਾਤ ${result} ਹੈ।`,
  ));
  return lines;
}

function ratioNormalization(c: Ctx): string[] | null {
  const n1 = c.n("numerator1"), d1 = c.n("denominator1"), n2 = c.n("numerator2"), d2 = c.n("denominator2");
  const factor = lcm(d1, d2);
  const left = n1 * (factor / d1), right = n2 * (factor / d2);
  return simplifyPair(c, left, right, [
    c.local(
      `Multiply both fractions by ${factor}. This clears both denominators and keeps the ratio the same.`,
      `दोनों भिन्नों को ${factor} से गुणा करें। दोनों हर कट जाएँगे और अनुपात वही रहेगा।`,
      `ਦੋਵਾਂ ਭਿੰਨਾਂ ਨੂੰ ${factor} ਨਾਲ ਗੁਣਾ ਕਰੋ। ਦੋਵੇਂ ਹਰ ਕੱਟ ਜਾਣਗੇ ਤੇ ਅਨੁਪਾਤ ਉਹੀ ਰਹੇਗਾ।`,
    ),
    M(`\\frac{${n1}}{${d1}}:\\frac{${n2}}{${d2}}`),
    M(`(\\frac{${n1}}{${d1}}\\times${factor}):(\\frac{${n2}}{${d2}}\\times${factor})=${left}:${right}`),
  ]);
}

function decimalNormalization(c: Ctx): string[] | null {
  const a = c.n("decimalA"), b = c.n("decimalB");
  const places = Math.max(...[a, b].map((v) => (String(v).split(".")[1] ?? "").length));
  const factor = 10 ** places;
  const left = Math.round(a * factor), right = Math.round(b * factor);
  if (factor === 1) {
    return simplifyPair(c, left, right, [
      c.local("Both terms are already whole numbers.", "दोनों संख्याएँ पूर्ण हैं।", "ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਪੂਰਨ ਹਨ।"),
      M(`${left}:${right}`),
      M(`\\gcd(${left},${right})=${gcd(left, right)}`),
    ]);
  }
  return simplifyPair(c, left, right, [
    c.local(
      `Multiply both numbers by ${factor} to remove the decimals.`,
      `दशमलव हटाने के लिए दोनों संख्याओं को ${factor} से गुणा करें।`,
      `ਦਸ਼ਮਲਵ ਹਟਾਉਣ ਲਈ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ${factor} ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
    ),
    M(`${fmt(a)}:${fmt(b)}`),
    M(`(${fmt(a)}\\times${factor}):(${fmt(b)}\\times${factor})=${left}:${right}`),
  ]);
}

function ratioTree(c: Ctx): string[] | null {
  const [A, B, C, D] = [c.name("personA"), c.name("personB"), c.name("personC"), c.name("personD")];
  const a = c.n("ratioA"), b = c.n("ratioB"), b2 = c.n("ratioB_prime"), c1 = c.n("ratioC"), c2 = c.n("ratioC_prime"), d = c.n("ratioD");
  const result = reduce([a * b2 * c2, b * c1 * d]).join(":");
  if (!c.matches(result)) return null;
  const aligned = b === b2 && c1 === c2;
  return [
    M(`${a}:${b}\\quad ${b2}:${c1}\\quad ${c2}:${d}`),
    aligned
      ? c.local(
          `The parts for ${B} and ${C} already match in adjacent ratios. Write each shared term once.`,
          `${B} और ${C} के हिस्से अपने दोनों अनुपातों में बराबर हैं। इन्हें एक-एक बार लिखें।`,
          `${B} ਅਤੇ ${C} ਦੇ ਹਿੱਸੇ ਆਪਣੇ ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਬਰਾਬਰ ਹਨ। ਇਨ੍ਹਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਵਾਰ ਲਿਖੋ।`,
        )
      : c.local(
          `Multiply the three fractions. The terms for ${B} and ${C} cancel.`,
          `तीनों भिन्नों को गुणा करने पर ${B} और ${C} कट जाते हैं।`,
          `ਤਿੰਨਾਂ ਭਿੰਨਾਂ ਨੂੰ ਗੁਣਾ ਕਰਨ ਨਾਲ ${B} ਅਤੇ ${C} ਕੱਟ ਜਾਂਦੇ ਹਨ।`,
        ),
    aligned
      ? M(`${a}:${b}:${c1}:${d}\\quad\\Rightarrow\\quad ${a}:${d}`)
      : M(`\\frac{${a}}{${b}}\\times\\frac{${b2}}{${c1}}\\times\\frac{${c2}}{${d}}=\\frac{${a*b2*c2}}{${b*c1*d}}`),
    `${A}:${D} = $$${result}$$`,
  ];
}

function scaling(c: Ctx): string[] | null {
  const [A, B] = [c.name("personA"), c.name("personB")];
  const a = c.n("ratioA"), b = c.n("ratioB"), known = c.n("valueA");
  const unit = known / a, result = b * unit;
  if (!c.matches(result)) return null;
  return [
    c.local(`The ratio is $$${a}:${b}$$, so ${a} ${a === 1 ? "part represents" : "parts represent"} ${known} ${A}.`, `${A} = ${known}, यानी ${a} भाग।`, `${A} = ${known}, ਭਾਵ ${a} ${a === 1 ? "ਹਿੱਸਾ" : "ਹਿੱਸੇ"}।`),
    c.local("Value of one part", "एक भाग का मान", "ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ"),
    M(`${known}\\div${a}=${fmt(unit)}`),
    c.local(`Number of ${B} (${b} ${b === 1 ? "part" : "parts"})`, `${B} (${b} भाग)`, `${B} (${b} ${b === 1 ? "ਹਿੱਸਾ" : "ਹਿੱਸੇ"})`),
    M(`${b}\\times${fmt(unit)}=${fmt(result)}`),
  ];
}

function splitTotal(c: Ctx, total: number, parts: number[]) {
  const sum = parts.reduce((x, y) => x + y, 0);
  const unit = total / sum;
  return {
    unit,
    lines: [
      c.local(
        "Add the terms of the ratio to find how many equal parts make up the total.",
        "कुल कितने बराबर भाग हैं, यह जानने के लिए अनुपात की संख्याएँ जोड़ें।",
        "ਕੁੱਲ ਕਿੰਨੇ ਬਰਾਬਰ ਹਿੱਸੇ ਹਨ, ਇਹ ਜਾਣਨ ਲਈ ਅਨੁਪਾਤ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਜੋੜੋ।",
      ),
      M(`${parts.join("+")}=${sum}`),
      c.local(
        `Divide ₹${total} by ${sum} to find the value of one part.`,
        `एक भाग की राशि निकालने के लिए ₹${total} को ${sum} से भाग दें।`,
        `ਇੱਕ ਹਿੱਸੇ ਦੀ ਰਕਮ ਪਤਾ ਕਰਨ ਲਈ ₹${total} ਨੂੰ ${sum} ਨਾਲ ਭਾਗ ਦਿਓ।`,
      ),
      M(`${total}\\div${sum}=${unit}`),
    ],
  };
}

function basicPartition(c: Ctx): string[] | null {
  const parts = [c.n("ratioA"), c.n("ratioB"), c.n("ratioC")];
  const index = ["personA", "personB", "personC"].findIndex(
    key => c.p.variables[key] === c.p.variables.targetPerson,
  );
  if (index < 0) return null;
  const { lines, unit } = splitTotal(c, c.n("totalAmount"), parts);
  const count = parts[index]!;
  const result = count * unit;
  if (!c.matches(result)) return null;
  const name = c.name("targetPerson");
  return [
    ...lines,
    c.local(
      `${name} receives ${count} ${count === 1 ? "part" : "parts"} of ₹${unit} each.`,
      `${name} को ${count} ${count === 1 ? "भाग मिलता है" : "भाग मिलते हैं"}। हर भाग ₹${unit} का है।`,
      `ਅਨੁਪਾਤ ਅਨੁਸਾਰ ${name} ਨੂੰ ${count} ${count === 1 ? "ਹਿੱਸਾ ਮਿਲਦਾ ਹੈ" : "ਹਿੱਸੇ ਮਿਲਦੇ ਹਨ"}। ਹਰ ਹਿੱਸਾ ₹${unit} ਦਾ ਹੈ।`,
    ),
    M(`${count}\\times${unit}=${result}`),
    c.local(`${name} receives ₹${result}.`, `${name} को ₹${result} मिले।`, `${name} ਨੂੰ ₹${result} ਮਿਲੇ।`),
  ];
}

function differenceInParts(c: Ctx, a: number, last: number) {
  const firstName = c.name("personA"), lastName = c.name("personC");
  return [
    c.local(
      `The ratio gives ${a} parts to ${firstName} and ${last} to ${lastName}. Subtract to find the extra parts.`,
      `अनुपात में ${firstName} के लिए ${a} भाग और ${lastName} के लिए ${last} भाग हैं। दोनों का अंतर निकालें।`,
      `ਅਨੁਪਾਤ ਵਿੱਚ ${firstName} ਲਈ ${a} ਅਤੇ ${lastName} ਲਈ ${last} ਹਿੱਸੇ ਹਨ। ਵਾਧੂ ਹਿੱਸਿਆਂ ਦੀ ਗਿਣਤੀ ਪਤਾ ਕਰਨ ਲਈ ਘਟਾਓ।`,
    ),
    M(`${a}-${last}=${a - last}`),
  ];
}

function shareDifference(c: Ctx): string[] | null {
  const a = c.n("ratioA"), b = c.n("ratioB"), last = c.n("ratioC");
  const { lines, unit } = splitTotal(c, c.n("totalAmount"), [a, b, last]);
  const result = (a - last) * unit;
  if (!c.matches(result)) return null;
  const firstName = c.name("personA"), lastName = c.name("personC");
  return [
    ...lines,
    ...differenceInParts(c, a, last),
    c.local(
      `Each extra part is worth ₹${unit}.`,
      `हर अतिरिक्त भाग की राशि ₹${unit} है।`,
      `ਹਰ ਵਾਧੂ ਹਿੱਸਾ ₹${unit} ਦਾ ਹੈ।`,
    ),
    M(`${a - last}\\times${unit}=${result}`),
    c.local(
      `${firstName} receives ₹${result} more than ${lastName}.`,
      `${firstName} को ${lastName} से ₹${result} अधिक मिले।`,
      `${firstName} ਨੂੰ ${lastName} ਨਾਲੋਂ ₹${result} ਵੱਧ ਮਿਲੇ।`,
    ),
  ];
}

function reversePartition(c: Ctx): string[] | null {
  const a = c.n("ratioA"), b = c.n("ratioB"), last = c.n("ratioC");
  const diff = c.n("shareDifference"), gap = a - last;
  const unit = diff / gap, sum = a + b + last, result = unit * sum;
  if (!c.matches(result)) return null;
  return [
    ...differenceInParts(c, a, last),
    c.local(
      `The difference of ₹${diff} represents ${gap} ${gap === 1 ? "part" : "parts"}. Divide by ${gap} to find one part.`,
      `₹${diff} का अंतर ${gap} भाग के बराबर है। एक भाग की राशि निकालने के लिए ${gap} से भाग दें।`,
      `₹${diff} ਦਾ ਫ਼ਰਕ ${gap} ${gap === 1 ? "ਹਿੱਸੇ" : "ਹਿੱਸਿਆਂ"} ਦੇ ਬਰਾਬਰ ਹੈ। ਇੱਕ ਹਿੱਸੇ ਦੀ ਰਕਮ ਪਤਾ ਕਰਨ ਲਈ ${gap} ਨਾਲ ਭਾਗ ਦਿਓ।`,
    ),
    M(`${diff}\\div${gap}=${unit}`),
    c.local(
      "Add all three terms to count the parts in the full amount.",
      "कुल भाग जानने के लिए अनुपात की तीनों संख्याएँ जोड़ें।",
      "ਕੁੱਲ ਹਿੱਸੇ ਪਤਾ ਕਰਨ ਲਈ ਅਨੁਪਾਤ ਦੀਆਂ ਤਿੰਨੋਂ ਸੰਖਿਆਵਾਂ ਜੋੜੋ।",
    ),
    M(`${a}+${b}+${last}=${sum}`),
    c.local(
      `There are ${sum} parts worth ₹${unit} each.`,
      `कुल ${sum} भाग हैं और हर भाग ₹${unit} का है।`,
      `ਕੁੱਲ ${sum} ਹਿੱਸੇ ਹਨ ਅਤੇ ਹਰ ਹਿੱਸਾ ₹${unit} ਦਾ ਹੈ।`,
    ),
    M(`${sum}\\times${unit}=${result}`),
    c.local(`The total was ₹${result}.`, `कुल ₹${result} बाँटे गए थे।`, `ਕੁੱਲ ₹${result} ਵੰਡੇ ਗਏ ਸਨ।`),
  ];
}

function salary(c: Ctx): string[] | null {
  const exp = c.n("ratioExp"), sav = c.n("ratioSav");
  const { lines, unit } = splitTotal(c, c.n("totalSalary"), [exp, sav]);
  const result = sav * unit;
  if (!c.matches(result)) return null;
  return [
    c.local(
      "The salary is split between expenses and savings, so both count towards the total.",
      "वेतन का एक हिस्सा खर्च होता है और बाकी बचता है। इसलिए खर्च और बचत को मिलाकर पूरा वेतन मिलता है।",
      "ਤਨਖ਼ਾਹ ਵਿੱਚੋਂ ਕੁਝ ਰਕਮ ਖ਼ਰਚ ਹੁੰਦੀ ਹੈ ਤੇ ਬਾਕੀ ਬਚ ਜਾਂਦੀ ਹੈ। ਇਸ ਲਈ ਖ਼ਰਚਾ ਅਤੇ ਬੱਚਤ ਮਿਲਾ ਕੇ ਪੂਰੀ ਤਨਖ਼ਾਹ ਬਣਦੀ ਹੈ।",
    ),
    ...lines,
    c.local(
      `Savings come second in the ratio, so use ${sav} ${sav === 1 ? "part" : "parts"}.`,
      `अनुपात में दूसरी संख्या बचत दिखाती है। इसलिए बचत के लिए ${sav} भाग लें।`,
      `ਅਨੁਪਾਤ ਵਿੱਚ ਦੂਜੀ ਸੰਖਿਆ ਬੱਚਤ ਨੂੰ ਦਰਸਾਉਂਦੀ ਹੈ। ਇਸ ਲਈ ਬੱਚਤ ਲਈ ${sav} ${sav === 1 ? "ਹਿੱਸਾ" : "ਹਿੱਸੇ"} ਲਓ।`,
    ),
    M(`${sav}\\times${unit}=${result}`),
    c.local(`Monthly savings are ₹${result}.`, `हर महीने ₹${result} की बचत होती है।`, `ਹਰ ਮਹੀਨੇ ₹${result} ਦੀ ਬੱਚਤ ਹੁੰਦੀ ਹੈ।`),
  ];
}

/* ---------- changes in ratios ---------- */

function classChange(c: Ctx): string[] | null {
  const joining = c.p.taskKind === "twoStateAddition";
  const change = c.n(joining ? "addedCount" : "removedCount");
  const a = c.n("ratioA"), b = c.n("ratioB");
  const fa = c.n("finalRatioA"), fb = c.n("finalRatioB");
  const common = lcm(b, fb);
  const before = a * (common / b), after = fa * (common / fb);
  const gap = joining ? after - before : before - after;
  const unit = change / gap;
  const target = joining ? before : before + common;
  const result = target * unit;
  if (gap <= 0 || !Number.isInteger(unit) || !c.matches(result)) return null;

  const lines = [c.local(
    "Only the number of boys changed. The girls must represent the same number of parts in both ratios.",
    "केवल लड़कों की संख्या बदली है। लड़कियों की संख्या वही है, इसलिए दोनों अनुपातों में लड़कियों के भाग बराबर करें।",
    "ਸਿਰਫ਼ ਲੜਕਿਆਂ ਦੀ ਗਿਣਤੀ ਬਦਲੀ ਹੈ। ਲੜਕੀਆਂ ਦੀ ਗਿਣਤੀ ਪਹਿਲਾਂ ਜਿੰਨੀ ਹੀ ਹੈ, ਇਸ ਲਈ ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਲੜਕੀਆਂ ਦੇ ਹਿੱਸੇ ਬਰਾਬਰ ਕਰੋ।",
  )];
  if (b !== fb) {
    lines.push(c.local(
      `Use ${common}, the smallest multiple of both ${b} and ${fb}, for the girls.`,
      `${b} और ${fb} का सबसे छोटा साझा गुणज ${common} है। लड़कियों के लिए ${common} भाग लें।`,
      `${b} ਅਤੇ ${fb} ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਸਾਂਝਾ ਗੁਣਜ ${common} ਹੈ। ਲੜਕੀਆਂ ਲਈ ${common} ਹਿੱਸੇ ਲਓ।`,
    ));
    for (const [left, right] of [[a, b], [fa, fb]] as const) {
      const factor = common / right;
      if (factor > 1) lines.push(M(`${left}:${right}=(${left}\\times${factor}):(${right}\\times${factor})=${left * factor}:${common}`));
    }
  }
  lines.push(
    c.local(
      `The boys' share changed from ${before} to ${after} ${after===1?"part":"parts"}. Find the difference.`,
      `लड़कों के भाग पहले ${before} थे और अब ${after} हैं। इनका अंतर निकालें।`,
      `ਲੜਕਿਆਂ ਦੇ ਹਿੱਸੇ ਪਹਿਲਾਂ ${before} ਸਨ ਤੇ ਹੁਣ ${after} ਹਨ। ਇਨ੍ਹਾਂ ਦਾ ਫ਼ਰਕ ਕੱਢੋ।`,
    ),
    M(`${Math.max(before, after)}-${Math.min(before, after)}=${gap}`),
    c.local(
      `This change of ${gap} ${gap === 1 ? "part" : "parts"} represents ${change} boys. Find the number of students per part.`,
      `${gap} भाग का अंतर ${change} लड़कों के बराबर है। एक भाग में विद्यार्थियों की संख्या निकालें।`,
      `${gap} ${gap === 1 ? "ਹਿੱਸੇ" : "ਹਿੱਸਿਆਂ"} ਦਾ ਫ਼ਰਕ ${change} ਲੜਕਿਆਂ ਦੇ ਬਰਾਬਰ ਹੈ। ਹੁਣ ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਪਤਾ ਕਰੋ।`,
    ),
    M(`${change}\\div${gap}=${unit}`),
    joining ? c.local(
      `Originally, the boys accounted for ${before} ${before===1?"part":"parts"}.`,
      `शुरू में लड़कों के लिए ${before} भाग थे।`,
      `ਸ਼ੁਰੂ ਵਿੱਚ ਲੜਕਿਆਂ ਲਈ ${before} ਹਿੱਸੇ ਸਨ।`,
    ) : c.local(
      "The original total includes both boys and girls. Add their original parts.",
      "शुरू में कुल विद्यार्थी जानने के लिए लड़कों और लड़कियों के मूल भाग जोड़ें।",
      "ਸ਼ੁਰੂ ਵਿੱਚ ਕੁੱਲ ਵਿਦਿਆਰਥੀ ਪਤਾ ਕਰਨ ਲਈ ਲੜਕਿਆਂ ਅਤੇ ਲੜਕੀਆਂ ਦੇ ਪਹਿਲਾਂ ਵਾਲੇ ਹਿੱਸੇ ਜੋੜੋ।",
    ),
    M(`${joining ? before : `(${before}+${common})`}\\times${unit}=${result}`),
    joining ? c.local(
      `There were originally ${result} boys.`,
      `शुरू में ${result} लड़के थे।`,
      `ਸ਼ੁਰੂ ਵਿੱਚ ${result} ਲੜਕੇ ਸਨ।`,
    ) : c.local(
      `There were originally ${result} students in all.`,
      `शुरू में कुल ${result} विद्यार्थी थे।`,
      `ਸ਼ੁਰੂ ਵਿੱਚ ਕੁੱਲ ${result} ਵਿਦਿਆਰਥੀ ਸਨ।`,
    ),
  );
  return lines;
}

// (ax + u) : (bx + v) = m : n. Keep the larger coefficient first
// when collecting terms so students can work with positive numbers.
function solveChangedRatio(c: Ctx, a: number, b: number, u: number, v: number, m: number, n: number) {
  const signed = (value: number) => value > 0 ? `+${value}` : String(value);
  const left = `${a}x${signed(u)}`, right = `${b}x${signed(v)}`;
  const coefficient = Math.abs(b * m - a * n);
  const amount = Math.abs(n * u - m * v);
  const x = (n * u - m * v) / (b * m - a * n);
  return {
    x,
    lines: [
      M(`\\frac{${left}}{${right}}=\\frac{${m}}{${n}}`),
      c.local(
        "Multiply each numerator by the opposite denominator. The two products are equal.",
        "हर भिन्न के अंश को दूसरी भिन्न के हर से गुणा करें। दोनों गुणनफल बराबर होंगे।",
        "ਹਰੇਕ ਭਿੰਨ ਦੇ ਅੰਸ਼ ਨੂੰ ਦੂਜੀ ਭਿੰਨ ਦੇ ਹਰ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਦੋਵੇਂ ਗੁਣਨਫਲ ਬਰਾਬਰ ਹੋਣਗੇ।",
      ),
      M(`${n}(${left})=${m}(${right})`),
      M(`${n*a}x${signed(n*u)}=${m*b}x${signed(m*v)}`),
      c.local(
        "Collect the terms containing x on one side and the numbers on the other.",
        "x वाले पद एक तरफ और संख्याएँ दूसरी तरफ रखें।",
        "x ਵਾਲੇ ਪਦ ਇੱਕ ਪਾਸੇ ਅਤੇ ਸੰਖਿਆਵਾਂ ਦੂਜੇ ਪਾਸੇ ਲਿਆਓ।",
      ),
      M(coefficient === 1 ? `x=${amount}` : `${coefficient}x=${amount}\\Rightarrow x=\\frac{${amount}}{${coefficient}}=${fmt(x)}`),
    ],
  };
}

function equalAddition(c: Ctx): string[] | null {
  const a = c.n("ratioA"), b = c.n("ratioB"), add = c.n("transferredCount");
  const { x, lines } = solveChangedRatio(c, a, b, add, add, c.n("finalRatioA"), c.n("finalRatioB"));
  const larger = Math.max(a, b), result = larger * x;
  if (!(x > 0) || !c.matches(result)) return null;
  const boxes = c.p.questionLanguageId === "RAP-QL-214";
  return [
    boxes ? c.local(
      `Let one part be x pens. The boxes originally contained ${a}x and ${b}x pens.`,
      `मान लें कि एक भाग में x पेन हैं। शुरू में दोनों डिब्बों में ${a}x और ${b}x पेन थे।`,
      `ਮੰਨ ਲਓ ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ x ਪੈੱਨ ਹਨ। ਸ਼ੁਰੂ ਵਿੱਚ ਦੋਵਾਂ ਡੱਬਿਆਂ ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${a}x ਅਤੇ ${b}x ਪੈੱਨ ਸਨ।`,
    ) : c.local(
      `Let one part be x. The original numbers are ${a}x and ${b}x.`,
      `एक भाग को x मानें। मूल संख्याएँ ${a}x और ${b}x हैं।`,
      `ਇੱਕ ਹਿੱਸਾ x ਮੰਨ ਲਓ। ਪਹਿਲੀਆਂ ਦੋ ਸੰਖਿਆਵਾਂ ${a}x ਅਤੇ ${b}x ਹਨ।`,
    ),
    c.local(
      `Add ${add} to both values and use the new ratio.`,
      `दोनों में ${add} जोड़कर नया अनुपात लिखें।`,
      `ਦੋਵਾਂ ਵਿੱਚ ${add} ਜੋੜ ਕੇ ਨਵਾਂ ਅਨੁਪਾਤ ਲਿਖੋ।`,
    ),
    ...lines,
    c.local(
      `Use the larger original term, ${larger}x, before adding ${add}.`,
      `हमें ${add} जोड़ने से पहले की बड़ी संख्या ${larger}x चाहिए।`,
      `ਸਾਨੂੰ ${add} ਜੋੜਨ ਤੋਂ ਪਹਿਲਾਂ ਵਾਲੀ ਵੱਡੀ ਸੰਖਿਆ ${larger}x ਚਾਹੀਦੀ ਹੈ।`,
    ),
    M(`${larger}\\times${fmt(x)}=${result}`),
    ...(boxes ? [c.local(`That box originally held ${result} red pens.`, `उस डिब्बे में शुरू में ${result} लाल पेन थे।`, `ਉਸ ਡੱਬੇ ਵਿੱਚ ਸ਼ੁਰੂ ਵਿੱਚ ${result} ਲਾਲ ਪੈੱਨ ਸਨ।`)] : []),
  ];
}

function schoolChange(c: Ctx): string[] | null {
  const a = c.n("ratioA"), b = c.n("ratioB"), add = c.n("addedCount"), leave = c.n("removedCount");
  const { x, lines } = solveChangedRatio(c, a, b, add, -leave, c.n("finalRatioA"), c.n("finalRatioB"));
  const result = b * x;
  if (!(x > 0) || !c.matches(result)) return null;
  return [
    c.local(
      `Let one part be x students. There were originally ${a}x boys and ${b}x girls.`,
      `एक भाग में x विद्यार्थी मानें। शुरू में ${a}x लड़के और ${b}x लड़कियाँ थीं।`,
      `ਮੰਨ ਲਓ ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ x ਵਿਦਿਆਰਥੀ ਹਨ। ਸ਼ੁਰੂ ਵਿੱਚ ${a}x ਲੜਕੇ ਅਤੇ ${b}x ਲੜਕੀਆਂ ਸਨ।`,
    ),
    c.local(
      `Add ${add} to the boys' count and subtract ${leave} from the girls' count to form the new ratio.`,
      `नए अनुपात में लड़कों की संख्या में ${add} जोड़ें और लड़कियों की संख्या में से ${leave} घटाएँ।`,
      `ਨਵਾਂ ਅਨੁਪਾਤ ਲਿਖਣ ਲਈ ਲੜਕਿਆਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ${add} ਜੋੜੋ ਅਤੇ ਲੜਕੀਆਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚੋਂ ${leave} ਘਟਾਓ।`,
    ),
    ...lines,
    c.local(
      `The original number of girls was ${b}x, before ${leave} left.`,
      `${leave} लड़कियों के जाने से पहले लड़कियों की संख्या ${b}x थी।`,
      `${leave} ਲੜਕੀਆਂ ਦੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਲੜਕੀਆਂ ਦੀ ਗਿਣਤੀ ${b}x ਸੀ।`,
    ),
    M(`${b}\\times${x}=${result}`),
  ];
}

function incomeExpenditure(c: Ctx): string[] | null {
  const A = c.name("personA"), B = c.name("personB");
  const p = c.n("incomeRatioA"), q = c.n("incomeRatioB"), savings = c.n("savingsAmount");
  const { x, lines } = solveChangedRatio(c, p, q, -savings, -savings, c.n("expRatioA"), c.n("expRatioB"));
  const result = p * x;
  if (!(q * x > savings) || !c.matches(result)) return null;
  return [
    c.local(
      `Let one part of the income ratio be x rupees. Then ${A} earns ${p}x and ${B} earns ${q}x each month.`,
      `आय के अनुपात में एक भाग को x रुपये मानें। तब ${A} की मासिक आय ${p}x रुपये और ${B} की ${q}x रुपये है।`,
      `ਆਮਦਨ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਇੱਕ ਹਿੱਸਾ x ਰੁਪਏ ਮੰਨ ਲਓ। ਫਿਰ ${A} ਦੀ ਮਹੀਨਾਵਾਰ ਆਮਦਨ ${p}x ਰੁਪਏ ਅਤੇ ${B} ਦੀ ${q}x ਰੁਪਏ ਹੈ।`,
    ),
    c.local(
      `Each saves ₹${savings}. Subtract ₹${savings} from each income to get the expenses, then use the given expense ratio.`,
      `हर महीने दोनों में से प्रत्येक ₹${savings} बचाता है। दोनों की आय में से अलग-अलग ₹${savings} घटाकर खर्च का अनुपात लिखें।`,
      `ਹਰੇਕ ਦੀ ਬੱਚਤ ₹${savings} ਹੈ। ਖ਼ਰਚਾ ਪਤਾ ਕਰਨ ਲਈ ਹਰੇਕ ਦੀ ਆਮਦਨ ਵਿੱਚੋਂ ₹${savings} ਘਟਾਓ। ਹੁਣ ਖ਼ਰਚਿਆਂ ਦਾ ਅਨੁਪਾਤ ਲਿਖੋ।`,
    ),
    ...lines,
    c.local(`${A}'s income corresponds to ${p} parts.`, `${A} की आय के लिए ${p} भाग लें।`, `${A} ਦੀ ਆਮਦਨ ਲਈ ${p} ਹਿੱਸੇ ਲਓ।`),
    M(`${p}\\times${x}=${result}`),
    c.local(`${A} earns ₹${result} per month.`, `${A} की मासिक आय ₹${result} है।`, `${A} ਦੀ ਮਹੀਨਾਵਾਰ ਆਮਦਨ ₹${result} ਹੈ।`),
  ];
}

/* ---------- number relations ---------- */

function proportional(c: Ctx): string[] | null {
  const a = c.n("numA"), b = c.n("numB");
  if (c.p.taskKind === "meanProportional") {
    const product = a * b, result = Math.sqrt(product);
    if (!c.matches(result)) return null;
    if (c.p.questionLanguageId === "RAP-QL-217") {
      return [
        c.local(
          "Multiply the two side lengths to find the rectangle's area in square centimetres.",
          "आयत का क्षेत्रफल निकालने के लिए दोनों भुजाओं की लंबाइयों को गुणा करें।",
          "ਆਇਤ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰਨ ਲਈ ਦੋਵਾਂ ਭੁਜਾਵਾਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਨੂੰ ਗੁਣਾ ਕਰੋ।",
        ),
        M(`${a}\\times${b}=${product}`),
        c.local(
          `The square also has area ${product} cm². If its side is x cm, its area is x times x.`,
          `वर्ग का क्षेत्रफल भी ${product} वर्ग सेमी है। यदि भुजा x सेमी है, तो क्षेत्रफल x × x होगा।`,
          `ਵਰਗ ਦਾ ਖੇਤਰਫਲ ਵੀ ${product} ਵਰਗ ਸੈਂਟੀਮੀਟਰ ਹੈ। ਜੇ ਭੁਜਾ x ਸੈਂਟੀਮੀਟਰ ਹੈ ਤਾਂ ਖੇਤਰਫਲ x × x ਹੋਵੇਗਾ।`,
        ),
        M(`x^2=${product}`),
        c.local("Take the positive square root to find the length.", "लंबाई के लिए धनात्मक वर्गमूल लें।", "ਲੰਬਾਈ ਪਤਾ ਕਰਨ ਲਈ ਧਨਾਤਮਕ ਵਰਗਮੂਲ ਲਓ।"),
        M(`x=\\sqrt{${product}}=${result}`),
        c.local(`Each side is ${result} cm long.`, `वर्ग की भुजा ${result} सेमी है।`, `ਵਰਗ ਦੀ ਭੁਜਾ ${result} ਸੈਂਟੀਮੀਟਰ ਹੈ।`),
      ];
    }
    return [
      c.local(
        `Let the mean proportional be x. Put x between ${a} and ${b} so the two ratios are equal.`,
        `मध्यानुपाती को x मानें। इसे ${a} और ${b} के बीच इस तरह रखें कि दोनों अनुपात बराबर हों।`,
        `ਮੱਧ ਅਨੁਪਾਤੀ x ਮੰਨ ਲਓ। ${a} ਅਤੇ ${b} ਵਿਚਕਾਰ x ਇਸ ਤਰ੍ਹਾਂ ਰੱਖੋ ਕਿ ਦੋਵੇਂ ਅਨੁਪਾਤ ਬਰਾਬਰ ਹੋਣ।`,
      ),
      M(`${a}:x=x:${b}`),
      c.local(
        "The product of the two middle terms equals the product of the two outer terms.",
        "बीच के दोनों पदों का गुणनफल बाहरी दोनों पदों के गुणनफल के बराबर होता है।",
        "ਵਿਚਕਾਰਲੇ ਦੋਵਾਂ ਪਦਾਂ ਦਾ ਗੁਣਨਫਲ ਬਾਹਰਲੇ ਦੋਵਾਂ ਪਦਾਂ ਦੇ ਗੁਣਨਫਲ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ।",
      ),
      M(`x^2=${a}\\times${b}=${product}`),
      c.local("Take the positive square root.", "धनात्मक वर्गमूल लें।", "ਧਨਾਤਮਕ ਵਰਗਮੂਲ ਲਓ।"),
      M(`x=\\sqrt{${product}}=${result}`),
    ];
  }

  const third = c.p.taskKind === "thirdProportional";
  const next = third ? b : c.n("numC");
  const result = b * next / a;
  if (!c.matches(result)) return null;
  if (c.p.questionLanguageId === "RAP-QL-219") {
    const factor = next / a;
    return [
      c.local(
        `On this map, ${a} cm represents ${b} km. Let x be the actual distance in kilometres. Compare the two map distances.`,
        `नक्शे पर ${a} सेमी की दूरी ${b} किमी दर्शाती है। वास्तविक दूरी x किमी मानकर नक्शे की दोनों दूरियों की तुलना करें।`,
        `ਨਕਸ਼ੇ ਉੱਤੇ ${a} ਸੈਂਟੀਮੀਟਰ ਦੀ ਦੂਰੀ ${b} ਕਿਲੋਮੀਟਰ ਦਰਸਾਉਂਦੀ ਹੈ। ਅਸਲ ਦੂਰੀ x ਕਿਲੋਮੀਟਰ ਮੰਨ ਕੇ ਨਕਸ਼ੇ ਦੀਆਂ ਦੋਵਾਂ ਦੂਰੀਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।`,
      ),
      M(`${a}:${b}=${next}:x`),
      M(`${next}\\div${a}=${factor}`),
      c.local(
        `The scale stays the same, so multiply the actual distance by ${factor} too.`,
        `नक्शे का पैमाना वही है, इसलिए वास्तविक दूरी को भी ${factor} से गुणा करें।`,
        `ਨਕਸ਼ੇ ਦਾ ਪੈਮਾਨਾ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਅਸਲ ਦੂਰੀ ਨੂੰ ਵੀ ${factor} ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
      ),
      M(`${b}\\times${factor}=${result}`),
      c.local(`The towns are ${result} km apart.`, `वास्तविक दूरी ${result} किमी है।`, `ਅਸਲ ਦੂਰੀ ${result} ਕਿਲੋਮੀਟਰ ਹੈ।`),
    ];
  }
  return [
    third ? c.local(
      `Let x be the third proportional. The second number, ${b}, appears in both ratios.`,
      `तृतीय समानुपाती को x मानें। दूसरी संख्या ${b} दोनों अनुपातों में आती है।`,
      `ਤੀਜਾ ਅਨੁਪਾਤੀ x ਮੰਨ ਲਓ। ਦੂਜੀ ਸੰਖਿਆ ${b} ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਆਉਂਦੀ ਹੈ।`,
    ) : c.local(
      "Write the three given numbers in order and put x in the fourth position.",
      "तीनों संख्याएँ दिए गए क्रम में लिखें और चौथे स्थान पर x रखें।",
      "ਤਿੰਨੋਂ ਸੰਖਿਆਵਾਂ ਦਿੱਤੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ ਅਤੇ ਚੌਥੀ ਥਾਂ ਉੱਤੇ x ਰੱਖੋ।",
    ),
    M(`${a}:${b}=${next}:x`),
    c.local(
      "Multiply the two middle terms. Their product equals the first term times x.",
      "बीच के दोनों पदों का गुणनफल पहले पद और x के गुणनफल के बराबर है।",
      "ਵਿਚਕਾਰਲੇ ਦੋਵਾਂ ਪਦਾਂ ਦਾ ਗੁਣਨਫਲ ਪਹਿਲੇ ਪਦ ਅਤੇ x ਦੇ ਗੁਣਨਫਲ ਦੇ ਬਰਾਬਰ ਹੈ।",
    ),
    M(`${a}\\times x=${b}\\times${next}=${b*next}`),
    c.local(`Divide both sides by ${a} to find x.`, `x निकालने के लिए दोनों पक्षों को ${a} से भाग दें।`, `x ਦਾ ਮੁੱਲ ਪਤਾ ਕਰਨ ਲਈ ਦੋਵਾਂ ਪਾਸਿਆਂ ਨੂੰ ${a} ਨਾਲ ਭਾਗ ਦਿਓ।`),
    M(`x=\\frac{${b*next}}{${a}}=${result}`),
  ];
}

function variation(c: Ctx): string[] | null {
  const x = c.name("varX"), y = c.name("varY");
  const x1 = c.n("varX1"), y1 = c.n("varY1"), x2 = c.n("varX2");
  if (c.p.taskKind === "directVariation") {
    const rate = y1 / x1, result = rate * x2;
    if (!c.matches(result)) return null;
    return [
      c.local(
        `In direct proportion, ${y} divided by ${x} stays the same. Find the value of ${y} for one unit of ${x}.`,
        `सीधे अनुपात में ${y} को ${x} से भाग देने पर हमेशा एक ही मान मिलता है। पहले ${x} = 1 के लिए ${y} का मान निकालें।`,
        `ਸਿੱਧੇ ਅਨੁਪਾਤ ਵਿੱਚ ${y} ਨੂੰ ${x} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਹਮੇਸ਼ਾ ਇੱਕੋ ਮੁੱਲ ਮਿਲਦਾ ਹੈ। ਪਹਿਲਾਂ ${x} = 1 ਲਈ ${y} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
      ),
      M(`\\frac{${y}}{${x}}=\\frac{${y1}}{${x1}}=${rate}`),
      c.local(
        `For each unit of ${x}, there are ${rate} units of ${y}.`,
        `${x} की हर इकाई के लिए ${y} की ${rate} इकाइयाँ हैं।`,
        `${x} ਦੀ ਹਰ ਇਕਾਈ ਲਈ ${y} ਦੀਆਂ ${rate} ਇਕਾਈਆਂ ਹਨ।`,
      ),
      M(`${y}=${rate}\\times ${x}`),
      c.local(`Now put ${x} = ${x2}.`, `अब ${x} की जगह ${x2} रखें।`, `ਹੁਣ ${x} ਦੀ ਥਾਂ ${x2} ਰੱਖੋ।`),
      M(`${y}=${rate}\\times${x2}=${result}`),
    ];
  }
  const product = x1 * y1, result = product / x2;
  if (!c.matches(result)) return null;
  return [
    c.local(
      `In inverse proportion, when one quantity increases, the other decreases so that their product stays the same.`,
      "व्युत्क्रमानुपात में एक राशि बढ़ती है तो दूसरी घटती है। दोनों का गुणनफल हमेशा समान रहता है।",
      "ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਇੱਕ ਰਾਸ਼ੀ ਵਧਦੀ ਹੈ ਤਾਂ ਦੂਜੀ ਘਟਦੀ ਹੈ। ਦੋਵਾਂ ਦਾ ਗੁਣਨਫਲ ਹਮੇਸ਼ਾ ਇੱਕੋ ਰਹਿੰਦਾ ਹੈ।",
    ),
    M(`${x}\\times ${y}=${x1}\\times${y1}=${product}`),
    c.local(
      `When ${x} = ${x2}, the product must still be ${product}.`,
      `${x} का मान ${x2} होने पर भी गुणनफल ${product} रहेगा।`,
      `${x} ਦਾ ਮੁੱਲ ${x2} ਹੋਣ ’ਤੇ ਵੀ ਗੁਣਨਫਲ ${product} ਹੀ ਰਹੇਗਾ।`,
    ),
    M(`${x2}\\times ${y}=${product}`),
    c.local(`Divide ${product} by ${x2} to find ${y}.`, `${y} निकालने के लिए ${product} को ${x2} से भाग दें।`, `${y} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰਨ ਲਈ ${product} ਨੂੰ ${x2} ਨਾਲ ਭਾਗ ਦਿਓ।`),
    M(`${y}=\\frac{${product}}{${x2}}=${result}`),
  ];
}

/* ---------- coins, weights and marks ---------- */

function coinAnswer(c: Ctx, denomination: number, count: number) {
  return c.local(
    `There ${count === 1 ? "is" : "are"} ${count} ₹${denomination} ${count === 1 ? "coin" : "coins"}.`,
    `₹${denomination} के सिक्कों की संख्या ${count} है।`,
    `₹${denomination} ਦੇ ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ${count} ਹੈ।`,
  );
}

function coinCounting(c: Ctx): string[] | null {
  const ratios = [c.n("ratio1"), c.n("ratio2"), c.n("ratio3")];
  const denoms = [c.n("denom1"), c.n("denom2"), c.n("denom3")];
  const total = c.n("totalValue"), target = c.n("targetDenom");
  const index = denoms.indexOf(target);
  if (index < 0) return null;
  const values = ratios.map((count, i) => count * denoms[i]!);
  const perGroup = values.reduce((x, y) => x + y, 0);
  const groups = total / perGroup;
  const count = ratios[index]!, result = count * groups;
  if (!c.matches(result)) return null;
  const coins = denoms.map((d, i) => `₹${d} × ${ratios[i]}`).join(", ");
  return [
    c.local(
      `The ratio gives coin counts. Take one group in that ratio (${coins}).`,
      `अनुपात सिक्कों की संख्या का है। इसी अनुपात में सिक्कों का एक समूह बनाइए (${coins})।`,
      `ਦਿੱਤਾ ਅਨੁਪਾਤ ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਹੈ। ਇਸ ਅਨੁਪਾਤ ਅਨੁਸਾਰ ਸਿੱਕਿਆਂ ਦਾ ਇੱਕ ਸਮੂਹ ਬਣਾਓ (${coins})।`,
    ),
    c.local(
      "Multiply each coin's value by its count, then add the three amounts.",
      "हर प्रकार के सिक्के के मूल्य को उसकी संख्या से गुणा करें और तीनों राशियाँ जोड़ें।",
      "ਹਰ ਕਿਸਮ ਦੇ ਇੱਕ ਸਿੱਕੇ ਦੇ ਮੁੱਲ ਨੂੰ ਉਸ ਕਿਸਮ ਦੇ ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਫਿਰ ਤਿੰਨੋਂ ਰਕਮਾਂ ਜੋੜੋ।",
    ),
    M(`${denoms.map((d, i) => `${d}\\times${ratios[i]}`).join("+")}=${values.join("+")}=${perGroup}`),
    c.local(
      `One group is worth ₹${perGroup}. Divide ₹${total} by ₹${perGroup} to count the groups.`,
      `एक समूह का मूल्य ₹${perGroup} है। समूहों की संख्या जानने के लिए ₹${total} को ₹${perGroup} से भाग दें।`,
      `ਇੱਕ ਸਮੂਹ ਦਾ ਮੁੱਲ ₹${perGroup} ਹੈ। ਸਮੂਹਾਂ ਦੀ ਗਿਣਤੀ ਪਤਾ ਕਰਨ ਲਈ ₹${total} ਨੂੰ ₹${perGroup} ਨਾਲ ਭਾਗ ਦਿਓ।`,
    ),
    M(`${total}\\div${perGroup}=${groups}`),
    c.local(
      `Each group contains ${count} ₹${target} ${count === 1 ? "coin" : "coins"}.`,
      `हर समूह में ₹${target} के सिक्कों की संख्या ${count} है।`,
      `ਹਰ ਸਮੂਹ ਵਿੱਚ ₹${target} ਦੇ ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ${count} ਹੈ।`,
    ),
    M(`${count}\\times${groups}=${result}`),
    coinAnswer(c, target, result),
  ];
}

function multiDenomination(c: Ctx): string[] | null {
  const denoms = [c.n("denom1"), c.n("denom2"), c.n("denom3"), c.n("denom4")];
  const vals = [c.n("valRatio1"), c.n("valRatio2"), c.n("valRatio3"), c.n("valRatio4")];
  const total = c.n("totalCoins"), target = c.n("targetDenom");
  const index = denoms.indexOf(target);
  if (index < 0) return null;
  const scale = denoms.map((d, i) => d / gcd(d, vals[i]!)).reduce(lcm);
  const parts = reduce(vals.map((value, i) => value * scale / denoms[i]!));
  const sum = parts.reduce((x, y) => x + y, 0);
  const unit = total / sum, result = parts[index]! * unit;
  if (!c.matches(result)) return null;
  return [
    c.local(
      "The ratio compares amounts of money. To get the ratio of coin counts, divide each term by the value of one coin of that kind.",
      "दिया गया अनुपात कुल राशियों का है। सिक्कों की संख्या का अनुपात निकालने के लिए हर पद को उस प्रकार के एक सिक्के के मूल्य से भाग दें।",
      "ਦਿੱਤਾ ਅਨੁਪਾਤ ਰਕਮਾਂ ਦਾ ਹੈ। ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰਨ ਲਈ ਹਰ ਪਦ ਨੂੰ ਉਸ ਕਿਸਮ ਦੇ ਇੱਕ ਸਿੱਕੇ ਦੇ ਮੁੱਲ ਨਾਲ ਭਾਗ ਦਿਓ।",
    ),
    M(vals.map((v, i) => `\\frac{${v}}{${denoms[i]}}`).join(":")),
    ...(scale > 1 ? [c.local(
      `Multiply every term by ${scale} to clear the fractions, then simplify.`,
      `भिन्न हटाने के लिए हर पद को ${scale} से गुणा करें और अनुपात सरल करें।`,
      `ਭਿੰਨਾਂ ਹਟਾਉਣ ਲਈ ਹਰ ਪਦ ਨੂੰ ${scale} ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਅਨੁਪਾਤ ਸਰਲ ਕਰੋ।`,
    )] : []),
    c.local(
      `The coin counts are in the ratio ${parts.join(":")}. Add the parts.`,
      `सिक्कों की संख्या का अनुपात ${parts.join(":")} है। कुल भाग निकालें।`,
      `ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${parts.join(":")} ਹੈ। ਹੁਣ ਸਾਰੇ ਹਿੱਸੇ ਜੋੜੋ।`,
    ),
    M(`${parts.join("+")}=${sum}`),
    c.local(
      `Divide the ${total} coins into ${sum} equal parts to find the number of coins per part.`,
      `एक भाग में सिक्कों की संख्या जानने के लिए ${total} को ${sum} से भाग दें।`,
      `ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ਪਤਾ ਕਰਨ ਲਈ ${total} ਨੂੰ ${sum} ਨਾਲ ਭਾਗ ਦਿਓ।`,
    ),
    M(`${total}\\div${sum}=${unit}`),
    c.local(
      `The term for ₹${target} coins is ${parts[index]}.`,
      `अनुपात में ₹${target} के सिक्कों का पद ${parts[index]} है।`,
      `ਅਨੁਪਾਤ ਵਿੱਚ ₹${target} ਦੇ ਸਿੱਕਿਆਂ ਲਈ ${parts[index]} ${parts[index] === 1 ? "ਹਿੱਸਾ ਹੈ" : "ਹਿੱਸੇ ਹਨ"}।`,
    ),
    M(`${parts[index]}\\times${unit}=${result}`),
    coinAnswer(c, target, result),
  ];
}

function weighted(c: Ctx): string[] | null {
  const coins = c.p.taskKind === "weightedMapping";
  const ratios = coins ? [c.n("ratioA"), c.n("ratioB"), c.n("ratioC")] : [c.n("ratio1"), c.n("ratio2"), c.n("ratio3")];
  const multipliers = coins ? [c.n("countA"), c.n("countB"), c.n("countC")] : [c.n("w1"), c.n("w2"), c.n("w3")];
  const total = c.n(coins ? "totalWeight" : "totalScore");
  const name = c.name(coins ? "itemA" : "sub1");
  const terms = ratios.map((r, i) => r * multipliers[i]!);
  const sum = terms.reduce((x, y) => x + y, 0);
  const unit = total / sum, result = ratios[0]! * unit;
  if (!c.matches(result)) return null;
  const first = ratios[0]!;
  return [
    coins ? c.local(
      "The ratio gives the weight of one coin of each kind in parts. Multiply each term by the number of coins of that kind, then add.",
      "अनुपात में हर पद उस प्रकार के एक सिक्के का वजन बताता है। हर पद को उस प्रकार के सिक्कों की संख्या से गुणा करके जोड़ें।",
      "ਅਨੁਪਾਤ ਦਾ ਹਰ ਪਦ ਉਸ ਕਿਸਮ ਦੇ ਇੱਕ ਸਿੱਕੇ ਦਾ ਭਾਰ ਦਰਸਾਉਂਦਾ ਹੈ। ਹਰ ਪਦ ਨੂੰ ਉਸ ਕਿਸਮ ਦੇ ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਜੋੜੋ।",
    ) : c.local(
      "Multiply each term of the marks ratio by the corresponding subject multiplier. Add the results to find how many parts make up the final score.",
      "हर विषय के लिए अनुपात के पद को दिए गए गुणक से गुणा करें। तीनों गुणनफल जोड़ने से कुल अंक के भाग मिलेंगे।",
      "ਹਰ ਵਿਸ਼ੇ ਲਈ ਅਨੁਪਾਤ ਦੇ ਪਦ ਨੂੰ ਉਸ ਵਿਸ਼ੇ ਦੇ ਦਿੱਤੇ ਗੁਣਕ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਤਿੰਨੋਂ ਗੁਣਨਫਲ ਜੋੜ ਕੇ ਕੁੱਲ ਹਿੱਸੇ ਪਤਾ ਕਰੋ।",
    ),
    M(`${ratios.map((r, i) => `${r}\\times${multipliers[i]}`).join("+")}=${terms.join("+")}=${sum}`),
    coins ? c.local(
      `These ${sum} parts weigh ${total} g. Find the weight of one part in grams.`,
      `${sum} भागों का वजन ${total} ग्राम है। एक भाग का वजन निकालें।`,
      `${sum} ਹਿੱਸਿਆਂ ਦਾ ਭਾਰ ${total} ਗ੍ਰਾਮ ਹੈ। ਇੱਕ ਹਿੱਸੇ ਦਾ ਭਾਰ ਪਤਾ ਕਰੋ।`,
    ) : c.local(
      `The final score of ${total} corresponds to ${sum} parts. Find the marks per part.`,
      `${sum} भागों का कुल योग ${total} है। एक भाग के अंक निकालें।`,
      `${sum} ਹਿੱਸਿਆਂ ਦਾ ਜੋੜ ${total} ਹੈ। ਹੁਣ ਇੱਕ ਹਿੱਸੇ ਦੇ ਅੰਕ ਪਤਾ ਕਰੋ।`,
    ),
    M(`${total}\\div${sum}=${unit}`),
    coins ? c.local(
      `The first term, ${first}, gives the number of parts for one ₹${name} coin.`,
      `अनुपात का पहला पद ${first} है। यह ₹${name} के एक सिक्के के वजन के भाग बताता है।`,
      `ਅਨੁਪਾਤ ਦਾ ਪਹਿਲਾ ਪਦ ${first} ਹੈ। ਇਹ ₹${name} ਦੇ ਇੱਕ ਸਿੱਕੇ ਦੇ ਭਾਰ ਦੇ ਹਿੱਸੇ ਦਰਸਾਉਂਦਾ ਹੈ।`,
    ) : c.local(
      `The question asks for the original marks in ${name}. Use the first term of the original ratio, ${first}.`,
      `${name} के मूल अंक पूछे गए हैं। इसलिए मूल अनुपात का पहला पद ${first} लें।`,
      `${name} ਦੇ ਅਸਲ ਅੰਕ ਪੁੱਛੇ ਗਏ ਹਨ। ਇਸ ਲਈ ਪਹਿਲੇ ਅਨੁਪਾਤ ਦਾ ਪਹਿਲਾ ਪਦ ${first} ਲਓ।`,
    ),
    M(`${first}\\times${unit}=${result}`),
    coins
      ? c.local(`One ₹${name} coin weighs ${result} g.`, `₹${name} के एक सिक्के का वजन ${result} ग्राम है।`, `₹${name} ਦੇ ਇੱਕ ਸਿੱਕੇ ਦਾ ਭਾਰ ${result} ਗ੍ਰਾਮ ਹੈ।`)
      : c.local(`The student scored ${result} in ${name}.`, `${name} में ${result} अंक मिले।`, `${name} ਵਿੱਚ ${result} ਅੰਕ ਮਿਲੇ।`),
  ];
}

/* ---------- mixtures ---------- */

// Express both ratios in equal-sized parts using an unchanged liquid.
function addedLiquid(c: Ctx): string[] | null {
  const three = c.p.taskKind === "threeComponentMixture";
  const old = [c.n("ratio1"), c.n("ratio2")], now = [c.n("finalRatio1"), c.n("finalRatio2")];
  if (three) {
    old.push(c.n("ratio3"));
    now.push(c.n("finalRatio3"));
  }
  const fixed = three ? 0 : 1, changed = 1 - fixed;
  const A = c.name(three ? "liquid1" : "liquid2"), B = c.name(three ? "liquid2" : "liquid1");
  const common = lcm(old[fixed]!, now[fixed]!);
  const before = old.map(n => n * common / old[fixed]!);
  const after = now.map(n => n * common / now[fixed]!);
  const extra = c.n("addedAmount"), diff = after[changed]! - before[changed]!;
  const unit = extra / diff, parts = three ? before.reduce((a, b) => a + b) : common;
  const result = parts * unit;
  if (diff <= 0 || (three && before[2] !== after[2]) || !c.matches(result)) return null;
  return [
    c.local(`Only ${B} was added. Since the amount of ${A} stayed the same, use ${common} parts for ${A} in both ratios.`,
      `केवल ${B} मिलाया गया था। ${A} की मात्रा वही रही, इसलिए दोनों अनुपातों में ${A} के ${common} भाग रखें।`,
      `ਸਿਰਫ਼ ${B} ਹੋਰ ਮਿਲਾਇਆ ਗਿਆ ਸੀ। ${A} ਦੀ ਮਾਤਰਾ ਉਹੀ ਰਹੀ, ਇਸ ਲਈ ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${A} ਦੇ ${common} ਹਿੱਸੇ ਰੱਖੋ।`),
    ...[[old, before], [now, after]].map(([ratio, scaled], i) => {
      const factor = common / ratio![fixed]!;
      const label = i === 0 ? c.local("Initially", "शुरू में", "ਸ਼ੁਰੂ ਵਿੱਚ") : c.local("After adding", "मिलाने के बाद", "ਮਿਲਾਉਣ ਮਗਰੋਂ");
      return factor === 1 ? `${label} — ${ratio!.join(":")}` :
        `${label} — ${ratio!.join(":")} → ${ratio!.map(n => n + " × " + factor).join(" : ")} = ${scaled!.join(":")}`;
    }),
    c.local(`The increase in parts of ${B} accounts for the ${extra} L added.`,
      `${B} के जितने भाग बढ़े हैं, वे मिलाए गए ${extra} लीटर के बराबर हैं।`,
      `${B} ਦੇ ਜਿੰਨੇ ਹਿੱਸੇ ਵਧੇ ਹਨ, ਉਹ ਮਿਲਾਏ ਗਏ ${extra} ਲੀਟਰ ਦੇ ਬਰਾਬਰ ਹਨ।`),
    M(`${after[changed]}-${before[changed]}=${diff}`),
    c.local("Divide the added volume by the number of extra parts to find the litres in one part.",
      "एक भाग की मात्रा जानने के लिए मिलाए गए लीटर को बढ़े हुए भागों की संख्या से भाग दें।",
      "ਇੱਕ ਹਿੱਸੇ ਦੀ ਮਾਤਰਾ ਪਤਾ ਕਰਨ ਲਈ ਮਿਲਾਏ ਗਏ ਲੀਟਰਾਂ ਨੂੰ ਵਧੇ ਹੋਏ ਹਿੱਸਿਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਵੰਡੋ।"),
    M(`${extra}\\div ${diff}=${fmt(unit)}`),
    three ? c.local("Count all three liquids in the original mixture.", "शुरू में तीनों के भाग जोड़ें।", "ਸ਼ੁਰੂ ਵਿੱਚ ਤਿੰਨਾਂ ਦੇ ਹਿੱਸੇ ਜੋੜੋ।")
      : c.local(`Originally, ${A} accounted for ${common} parts.`, `शुरू में ${A} के ${common} भाग थे।`, `ਸ਼ੁਰੂ ਵਿੱਚ ${A} ਦੇ ${common} ਹਿੱਸੇ ਸਨ।`),
    M(`${three ? "(" + before.join("+") + ")" : parts}\\times ${fmt(unit)}=${fmt(result)}`),
    three ? c.local(`The original mixture totalled ${fmt(result)} litres.`, `शुरू में कुल ${fmt(result)} लीटर मिश्रण था।`, `ਸ਼ੁਰੂ ਵਿੱਚ ਕੁੱਲ ${fmt(result)} ਲੀਟਰ ਮਿਸ਼ਰਣ ਸੀ।`)
      : c.local(`There were ${fmt(result)} litres of ${A} originally.`, `शुरू में ${fmt(result)} लीटर ${A} था।`, `ਸ਼ੁਰੂ ਵਿੱਚ ${fmt(result)} ਲੀਟਰ ${A} ਸੀ।`),
  ];
}

function mixtureComponent(c: Ctx): string[] | null {
  const A = c.name("liquid1"), B = c.name("liquid2");
  const total = c.n("totalVolume"), r = c.n("ratio1"), s = c.n("ratio2"), f = c.n("finalRatio1"), g = c.n("finalRatio2");
  const unit = total / (r + s), a = r * unit, b = s * unit, target = a * g / f, result = target - b;
  if (!c.matches(result)) return null;
  return [
    c.local(`The original ${total} litres make up ${r + s} equal parts. Find the volume of one part.`,
      `शुरू में ${total} लीटर के ${r + s} बराबर भाग हैं। पहले एक भाग की मात्रा निकालें।`,
      `ਸ਼ੁਰੂ ਵਿੱਚ ${total} ਲੀਟਰ ਦੇ ${r + s} ਬਰਾਬਰ ਹਿੱਸੇ ਹਨ। ਪਹਿਲਾਂ ਇੱਕ ਹਿੱਸੇ ਦੀ ਮਾਤਰਾ ਕੱਢੋ।`),
    M(`${total}\\div(${r}+${s})=${unit}`),
    c.local(`Find the original amounts of ${A} and ${B}, in litres.`, `शुरू में ${A} और ${B} की मात्रा लीटर में निकालें।`, `ਸ਼ੁਰੂ ਵਿੱਚ ${A} ਅਤੇ ${B} ਦੀ ਮਾਤਰਾ ਲੀਟਰਾਂ ਵਿੱਚ ਕੱਢੋ।`),
    M(`${r}\\times ${unit}=${a},\\quad ${s}\\times ${unit}=${b}`),
    c.local(`The ${a} litres of ${A} now represent ${f} ${f===1?"part":"parts"}. Find the volume of the ${g} ${g===1?"part":"parts"} of ${B}.`,
      `${A} की मात्रा ${a} लीटर ही रहेगी। नए अनुपात में ये ${f} भाग हैं। इसी आधार पर ${B} के ${g} भागों की मात्रा निकालें।`,
      `${A} ਦੀ ਮਾਤਰਾ ${a} ਲੀਟਰ ਹੀ ਰਹੇਗੀ। ਨਵੇਂ ਅਨੁਪਾਤ ਵਿੱਚ ਇਹ ${f} ਹਿੱਸੇ ਹਨ। ਇਸੇ ਹਿਸਾਬ ਨਾਲ ${B} ਦੇ ${g} ਹਿੱਸਿਆਂ ਦੀ ਮਾਤਰਾ ਕੱਢੋ।`),
    M(`${a}\\div ${f}\\times ${g}=${target}`),
    c.local(`Subtract the ${b} litres of ${B} already present.`, `इसमें से पहले से मौजूद ${b} लीटर ${B} घटाएँ।`, `ਇਸ ਵਿੱਚੋਂ ਪਹਿਲਾਂ ਹੀ ਮੌਜੂਦ ${b} ਲੀਟਰ ${B} ਘਟਾਓ।`),
    M(`${target}-${b}=${result}`),
    c.local(`Add ${result} ${result === 1 ? "litre" : "litres"} of ${B}.`, `${result} लीटर ${B} और मिलाना होगा।`, `${result} ਲੀਟਰ ${B} ਹੋਰ ਮਿਲਾਉਣਾ ਪਵੇਗਾ।`),
  ];
}

function replacement(c: Ctx): string[] | null {
  const A = c.name("liquidA"), B = c.name("liquidB");
  const v = c.n("initialVolume"), x = c.n("removedVolume1"), y = c.n("removedVolume2");
  const [a, total] = reduce([(v - x) * (v - y), v * v]) as [number, number];
  const ratio = `${a}:${total - a}`;
  if (!c.matches(ratio)) return null;
  return [
    c.local(`After the first refill the volume is back to ${v} litres. Find how many litres of ${A} remain.`,
      `पहली बार ${B} डालने पर कुल मात्रा फिर ${v} लीटर हो जाती है। देखें कि कितने लीटर ${A} बचा।`,
      `ਪਹਿਲੀ ਵਾਰ ${B} ਪਾਉਣ ਨਾਲ ਕੁੱਲ ਮਾਤਰਾ ਮੁੜ ${v} ਲੀਟਰ ਹੋ ਜਾਂਦੀ ਹੈ। ਵੇਖੋ ਕਿੰਨੇ ਲੀਟਰ ${A} ਬਚਿਆ।`),
    M(`${v}-${x}=${v-x}`),
    c.local(`The second withdrawal takes out both liquids together. Find the fraction of the mixture left in the vessel.`,
      `दूसरी बार दोनों तरल साथ निकलते हैं। देखें कि मिश्रण का कितना हिस्सा बचा।`,
      `ਦੂਜੀ ਵਾਰ ਦੋਵੇਂ ਤਰਲ ਇਕੱਠੇ ਨਿਕਲਦੇ ਹਨ। ਵੇਖੋ ਮਿਸ਼ਰਣ ਦਾ ਕਿੰਨਾ ਹਿੱਸਾ ਬਚਿਆ।`),
    M(`\\frac{${v}-${y}}{${v}}=\\frac{${v-y}}{${v}}`),
    c.local(`Since the mixture was stirred, ${v-y}/${v} of each liquid remains. Only ${B} is added back, so the final fraction of ${A} is`,
      `अच्छी तरह मिलाने से दोनों तरल एक ही अनुपात में निकलते हैं। हर तरल का ${v-y}/${v} हिस्सा बचता है। फिर केवल ${B} डाला जाता है, इसलिए पूरे मिश्रण में ${A} का अंश है`,
      `ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਲਾਉਣ ਕਰਕੇ ਦੋਵੇਂ ਤਰਲ ਇੱਕੋ ਅਨੁਪਾਤ ਵਿੱਚ ਨਿਕਲਦੇ ਹਨ। ਹਰੇਕ ਦਾ ${v-y}/${v} ਹਿੱਸਾ ਬਚਦਾ ਹੈ। ਫਿਰ ਸਿਰਫ਼ ${B} ਪਾਇਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਪੂਰੇ ਮਿਸ਼ਰਣ ਵਿੱਚ ${A} ਦਾ ਹਿੱਸਾ ਹੈ`),
    M(`\\frac{${v-x}}{${v}}\\times\\frac{${v-y}}{${v}}=\\frac{${a}}{${total}}`),
    c.local(`Of ${total} equal parts, ${a} are ${A}. The rest are ${B}.`, `कुल ${total} भागों में से ${a} भाग ${A} के हैं। बाकी भाग ${B} के हैं।`, `ਕੁੱਲ ${total} ਹਿੱਸਿਆਂ ਵਿੱਚੋਂ ${a} ਹਿੱਸੇ ${A} ਦੇ ਹਨ। ਬਾਕੀ ਹਿੱਸੇ ${B} ਦੇ ਹਨ।`),
    M(`${total}-${a}=${total-a}`),
    c.local(`The final ratio of ${A} to ${B} is ${ratio}.`, `अंत में ${A} और ${B} का अनुपात ${ratio} है।`, `ਅੰਤ ਵਿੱਚ ${A} ਅਤੇ ${B} ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ।`),
  ];
}

function acid(c: Ctx): string[] | null {
  const a = c.n("acidVolume"), w = c.n("waterVolume"), total = a + w, result = a * 100 / total;
  const [n, d] = reduce([a, total]) as [number, number];
  if (!c.matches(result)) return null;
  return [
    c.local("Add the volumes of acid and water to find the total volume in litres.", "घोल की कुल मात्रा के लिए अम्ल और पानी की मात्रा जोड़ें।", "ਘੋਲ ਦੀ ਕੁੱਲ ਮਾਤਰਾ ਲਈ ਤੇਜ਼ਾਬ ਅਤੇ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਜੋੜੋ।"),
    M(`${a}+${w}=${total}`),
    c.local(`Compare the ${a} litres of acid with all ${total} litres of solution.`, `${a} लीटर अम्ल की तुलना पूरे ${total} लीटर घोल से करें।`, `${a} ਲੀਟਰ ਤੇਜ਼ਾਬ ਦੀ ਤੁਲਨਾ ਪੂਰੇ ${total} ਲੀਟਰ ਘੋਲ ਨਾਲ ਕਰੋ।`),
    M(`${a}\\div ${total}=\\frac{${n}}{${d}}`),
    c.local("Multiply this fraction by 100 to find the percentage.", "प्रतिशत निकालने के लिए इस भिन्न को 100 से गुणा करें।", "ਪ੍ਰਤੀਸ਼ਤ ਕੱਢਣ ਲਈ ਇਸ ਭਿੰਨ ਨੂੰ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
    M(`\\frac{${n}}{${d}}\\times100${round4(result) === result ? "=" : "\\approx "}${fmt(result)}\\%`),
    c.local(`Acid makes up ${fmt(result)}% of the solution.`, `घोल में ${fmt(result)}% अम्ल है।`, `ਘੋਲ ਵਿੱਚ ${fmt(result)}% ਤੇਜ਼ਾਬ ਹੈ।`),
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
  twoStateAddition: classChange,
  twoStateSubtraction: classChange,
  twoStateTransfer: equalAddition,
  multiStageTransformation: schoolChange,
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
  binaryMixture: addedLiquid,
  mixtureComponentFinding: mixtureComponent,
  threeComponentMixture: addedLiquid,
  variableReplacementRatio: replacement,
  acidConcentration: acid,
};

/** Worked steps for RAP-001, or null when not covered or the answer does not re-derive. */
export function buildRap001StepExplanation(parameters: Rap001Parameters, solver: Rap001SolverResult): string[] | null {
  const builder = BUILDERS[parameters.taskKind];
  if (!builder) return null;
  try {
    const lines = builder(new Ctx(parameters, solver, parameters.language));
    return lines && lines.every((line) => line.trim().length > 0) ? lines : null;
  } catch {
    return null;
  }
}
