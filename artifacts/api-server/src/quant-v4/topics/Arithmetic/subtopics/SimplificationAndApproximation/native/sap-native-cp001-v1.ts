/**
 * SAP-CP-001 (order of operations, QL-001..016): worked steps in en/hi/pa
 * built from the numbers in the stem. Every builder recomputes the answer and
 * returns undefined on any mismatch, so the caller keeps the old text.
 */
import { subtractRational, type Rational } from "../shared/exact-rational";
import {
  answerLine,
  emptyLines,
  eq,
  evaluateExpressionText,
  factorial,
  fmt,
  parseExpression,
  parseRationalText,
  pushTri,
  reduceOnce,
  renderNode,
  superscript,
  tri,
  valueOf,
  type Tri,
  type TriLines,
} from "./sap-exact-stepper-v1";

const LANGS = ["en", "hi", "pa"] as const;

const EVALUATE_FRAMES: readonly RegExp[] = [
  /^Simplify: (.+?)\.?$/u,
  /^What is the exact value of (.+)\?$/u,
  /^Evaluate: (.+?)\.?$/u,
  /^Find the value of (.+?)\.?$/u,
];

function extract(stem: string, frames: readonly RegExp[]): string | undefined {
  for (const frame of frames) {
    const m = frame.exec(stem.trim());
    if (m) return m[1]!.trim();
  }
  return undefined;
}

/** "2^2" -> "2²" for display in explanation prose. */
function pretty(text: string): string {
  return text.replace(/\^(\d+)/gu, (_, n: string) => superscript(BigInt(n)));
}

function firstMatch(expression: string, re: RegExp): RegExpExecArray | null {
  return re.exec(expression);
}

/* ------------------------------------------------------------------ */
/* QL-001..011: evaluate                                               */
/* ------------------------------------------------------------------ */

function evaluateOpener(n: number, expression: string): Tri | undefined {
  const e = pretty(expression);
  if (n === 1) {
    const m = firstMatch(expression, /(\d+) × (\d+)/u);
    if (!m) return undefined;
    return tri(
      `In ${e}, multiplication comes before + and −, so work out ${m[1]} × ${m[2]} first.`,
      `${e} में गुणा, जोड़ और घटाव से पहले होता है, इसलिए पहले ${m[1]} × ${m[2]} निकालिए।`,
      `${e} ਵਿੱਚ ਗੁਣਾ, ਜੋੜ ਅਤੇ ਘਟਾਓ ਤੋਂ ਪਹਿਲਾਂ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ${m[1]} × ${m[2]} ਕੱਢੋ।`,
    );
  }
  if (n === 2) {
    const m = firstMatch(expression, /(\d+) ([×÷]) (\d+)/u);
    if (!m) return undefined;
    return tri(
      `÷ and × have the same priority, so go from left to right: ${m[1]} ${m[2]} ${m[3]} comes first.`,
      `÷ और × का क्रम बराबर है, इसलिए बाएँ से दाएँ चलिए: पहले ${m[1]} ${m[2]} ${m[3]}।`,
      `÷ ਅਤੇ × ਦਾ ਦਰਜਾ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਚੱਲੋ: ਪਹਿਲਾਂ ${m[1]} ${m[2]} ${m[3]}।`,
    );
  }
  if (n === 3) {
    const m = firstMatch(expression, /(\d+) ([+−]) (\d+)/u);
    if (!m) return undefined;
    return tri(
      `+ and − have the same priority, so go from left to right: ${m[1]} ${m[2]} ${m[3]} comes first.`,
      `+ और − का क्रम बराबर है, इसलिए बाएँ से दाएँ चलिए: पहले ${m[1]} ${m[2]} ${m[3]}।`,
      `+ ਅਤੇ − ਦਾ ਦਰਜਾ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਚੱਲੋ: ਪਹਿਲਾਂ ${m[1]} ${m[2]} ${m[3]}।`,
    );
  }
  if (n === 4) {
    const inner = [...expression.matchAll(/[({[](\d+ [+−] \d+)[)}\]]/gu)].map((x) => x[1]!);
    if (inner.length === 0) return undefined;
    if (inner.length >= 2) {
      const both = inner.map((x) => `(${x})`).join(" और ");
      const bothEn = inner.map((x) => `(${x})`).join(" and ");
      const bothPa = inner.map((x) => `(${x})`).join(" ਅਤੇ ");
      return tri(
        `Solve each bracket first, ${bothEn}, then combine the results.`,
        `पहले हर कोष्ठक हल कीजिए, ${both}, फिर परिणामों को मिलाइए।`,
        `ਪਹਿਲਾਂ ਹਰ ਬਰੈਕਟ ਹੱਲ ਕਰੋ, ${bothPa}, ਫਿਰ ਨਤੀਜਿਆਂ ਨੂੰ ਮਿਲਾਓ।`,
      );
    }
    const m = ["", inner[0]!];
    return tri(
      `Start with the innermost bracket (${m[1]}) and work outwards. The extra outer brackets do not change the value.`,
      `सबसे भीतरी कोष्ठक (${m[1]}) से शुरू करके बाहर की ओर चलिए। बाहर के अतिरिक्त कोष्ठक मान नहीं बदलते।`,
      `ਸਭ ਤੋਂ ਅੰਦਰਲੀ ਬਰੈਕਟ (${m[1]}) ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ ਬਾਹਰ ਵੱਲ ਚੱਲੋ। ਬਾਹਰਲੀਆਂ ਵਾਧੂ ਬਰੈਕਟਾਂ ਮੁੱਲ ਨਹੀਂ ਬਦਲਦੀਆਂ।`,
    );
  }
  if (n === 5) {
    const m = /^−(\d+) \+ (\d+) × (\d+)$/u.exec(expression);
    if (!m) return undefined;
    return tri(
      `The minus sign belongs to ${m[1]}, so the first term is −${m[1]}. Multiply ${m[2]} × ${m[3]} before adding.`,
      `ऋण चिह्न ${m[1]} के साथ है, इसलिए पहला पद −${m[1]} है। जोड़ने से पहले ${m[2]} × ${m[3]} कीजिए।`,
      `ਘਟਾਓ ਦਾ ਚਿੰਨ੍ਹ ${m[1]} ਨਾਲ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾ ਪਦ −${m[1]} ਹੈ। ਜੋੜਨ ਤੋਂ ਪਹਿਲਾਂ ${m[2]} × ${m[3]} ਕਰੋ।`,
    );
  }
  if (n === 6) {
    const m = /^[{([](\d+) − (\d+)[})\]]/u.exec(expression);
    if (!m) return undefined;
    if (BigInt(m[1]!) >= BigInt(m[2]!)) {
      return tri(
        `Solve the bracket ${m[1]} − ${m[2]} first, then multiply, then add.`,
        `पहले कोष्ठक ${m[1]} − ${m[2]} हल कीजिए, फिर गुणा, फिर जोड़।`,
        `ਪਹਿਲਾਂ ਬਰੈਕਟ ${m[1]} − ${m[2]} ਹੱਲ ਕਰੋ, ਫਿਰ ਗੁਣਾ, ਫਿਰ ਜੋੜ।`,
      );
    }
    return tri(
      `Solve the bracket first. ${m[1]} − ${m[2]} is negative, so keep the minus sign when you multiply.`,
      `पहले कोष्ठक हल कीजिए। ${m[1]} − ${m[2]} ऋणात्मक है, इसलिए गुणा करते समय ऋण चिह्न बनाए रखिए।`,
      `ਪਹਿਲਾਂ ਬਰੈਕਟ ਹੱਲ ਕਰੋ। ${m[1]} − ${m[2]} ਰਿਣਾਤਮਕ ਹੈ, ਇਸ ਲਈ ਗੁਣਾ ਕਰਦੇ ਸਮੇਂ ਘਟਾਓ ਦਾ ਚਿੰਨ੍ਹ ਰੱਖੋ।`,
    );
  }
  if (n === 7) {
    return tri(
      `"of" means multiply, and it is done before ×, ÷, + and −. Solve the bracket first, then "of", then the subtraction.`,
      `"का" का अर्थ गुणा है, और यह ×, ÷, + और − से पहले होता है। पहले कोष्ठक, फिर "का", फिर घटाव कीजिए।`,
      `"ਦਾ" ਦਾ ਅਰਥ ਗੁਣਾ ਹੈ, ਅਤੇ ਇਹ ×, ÷, + ਅਤੇ − ਤੋਂ ਪਹਿਲਾਂ ਹੁੰਦਾ ਹੈ। ਪਹਿਲਾਂ ਬਰੈਕਟ, ਫਿਰ "ਦਾ", ਫਿਰ ਘਟਾਓ ਕਰੋ।`,
    );
  }
  if (n === 8) {
    const m = /^(\d+)([{([])(.+?)([})\]])/u.exec(expression);
    if (!m) return undefined;
    const shown = `${m[1]}${m[2]}${m[3]}${m[4]}`;
    return tri(
      `A number written right before a bracket multiplies the whole bracket: ${shown} means ${m[1]} × (${m[3]}).`,
      `कोष्ठक से ठीक पहले लिखी संख्या पूरे कोष्ठक से गुणा होती है: ${shown} का अर्थ ${m[1]} × (${m[3]}) है।`,
      `ਬਰੈਕਟ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਲਿਖੀ ਸੰਖਿਆ ਪੂਰੀ ਬਰੈਕਟ ਨਾਲ ਗੁਣਾ ਹੁੰਦੀ ਹੈ: ${shown} ਦਾ ਅਰਥ ${m[1]} × (${m[3]}) ਹੈ।`,
    );
  }
  if (n === 9) {
    const m = /⟦(.+?)⟧⁄⟦(.+?)⟧/u.exec(expression);
    if (!m) return undefined;
    return tri(
      `The fraction bar groups the whole top and the whole bottom: find ${m[1]} and ${m[2]} first, then divide.`,
      `भिन्न की रेखा पूरे ऊपरी भाग और पूरे निचले भाग को एक समूह बनाती है: पहले ${m[1]} और ${m[2]} निकालिए, फिर भाग दीजिए।`,
      `ਭਿੰਨ ਦੀ ਲਕੀਰ ਪੂਰੇ ਉੱਪਰਲੇ ਹਿੱਸੇ ਅਤੇ ਪੂਰੇ ਹੇਠਲੇ ਹਿੱਸੇ ਨੂੰ ਇੱਕ ਸਮੂਹ ਬਣਾਉਂਦੀ ਹੈ: ਪਹਿਲਾਂ ${m[1]} ਅਤੇ ${m[2]} ਕੱਢੋ, ਫਿਰ ਭਾਗ ਕਰੋ।`,
    );
  }
  if (n === 10) {
    const m = /(\d+)\^(\d+)/u.exec(expression);
    if (!m) return undefined;
    const p = `${m[1]}${superscript(BigInt(m[2]!))}`;
    return tri(
      `A power comes before ×, ÷, + and −, so find ${p} first.`,
      `घात ×, ÷, + और − से पहले आती है, इसलिए पहले ${p} निकालिए।`,
      `ਘਾਤ ×, ÷, + ਅਤੇ − ਤੋਂ ਪਹਿਲਾਂ ਆਉਂਦੀ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ${p} ਕੱਢੋ।`,
    );
  }
  if (n === 11) {
    const m = /(\d+)!/u.exec(expression);
    if (!m) return undefined;
    const k = BigInt(m[1]!);
    if (k < 2n || k > 8n) return undefined;
    const chain = Array.from({ length: Number(k) }, (_, i) => String(Number(k) - i)).join(" × ");
    return tri(
      `Factorial comes first: ${k}! = ${chain} = ${factorial(k)}.`,
      `क्रमगुणित सबसे पहले: ${k}! = ${chain} = ${factorial(k)}।`,
      `ਕ੍ਰਮਗੁਣਿਤ ਸਭ ਤੋਂ ਪਹਿਲਾਂ: ${k}! = ${chain} = ${factorial(k)}।`,
    );
  }
  return undefined;
}

function evaluateLines(n: number, stem: string, answer: string): TriLines | undefined {
  const expression = extract(stem, EVALUATE_FRAMES);
  if (!expression) return undefined;
  const worked = evaluateExpressionText(expression);
  const target = parseRationalText(answer);
  if (!worked || !target || !eq(worked.value, target)) return undefined;
  const opener = evaluateOpener(n, expression);
  if (!opener) return undefined;
  const lines = emptyLines();
  pushTri(lines, opener);
  // QL-011: the opener already shows the factorial, so skip the stepper's factorial line.
  for (const lang of LANGS) {
    const steps = n === 11 ? worked.lines[lang].slice(1) : worked.lines[lang];
    lines[lang].push(...steps);
  }
  pushTri(lines, answerLine(answer));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-012: compare Left and Right                                      */
/* ------------------------------------------------------------------ */

const COMPARE_FRAMES: readonly RegExp[] = [
  /^Which relation correctly compares Left = (.+) with Right = (.+)\?$/u,
  /^Evaluate both expressions and compare them: Left = (.+); Right = (.+?)\.?$/u,
  /^Compare the values of Left = (.+) and Right = (.+?)\.?$/u,
  /^Without changing the grouping, compare (.+) and (.+?)\.?$/u,
];

const RELATION_LABEL: Record<">" | "<" | "=", Tri> = {
  ">": tri("Left expression > Right expression", "बायाँ व्यंजक > दायाँ व्यंजक", "ਖੱਬਾ ਵਿਆੰਜਕ > ਸੱਜਾ ਵਿਆੰਜਕ"),
  "<": tri("Left expression < Right expression", "बायाँ व्यंजक < दायाँ व्यंजक", "ਖੱਬਾ ਵਿਆੰਜਕ < ਸੱਜਾ ਵਿਆੰਜਕ"),
  "=": tri("Left expression = Right expression", "बायाँ व्यंजक = दायाँ व्यंजक", "ਖੱਬਾ ਵਿਆੰਜਕ = ਸੱਜਾ ਵਿਆੰਜਕ"),
};

function relationOf(a: Rational, b: Rational): ">" | "<" | "=" {
  const d = subtractRational(a, b).numerator;
  return d > 0n ? ">" : d < 0n ? "<" : "=";
}

function compareLines(stem: string, answer: string): TriLines | undefined {
  let pair: [string, string] | undefined;
  for (const frame of COMPARE_FRAMES) {
    const m = frame.exec(stem.trim());
    if (m) { pair = [m[1]!.trim(), m[2]!.trim()]; break; }
  }
  if (!pair) return undefined;
  const left = evaluateExpressionText(pair[0]);
  const right = evaluateExpressionText(pair[1]);
  if (!left || !right) return undefined;
  const rel = relationOf(left.value, right.value);
  const label = RELATION_LABEL[rel];
  if (label.en !== answer.trim()) return undefined;
  const lines = emptyLines();
  const hasMinus = /−/u.test(pair[0]) || /−/u.test(pair[1]);
  if (hasMinus) {
    const sub = [pair[0], pair[1]].find((x) => /^\d+ − [[({]\d+ \+ \d+[\])}]$/u.test(x));
    const add = [pair[0], pair[1]].find((x) => x !== sub);
    const m = sub ? /^(\d+) − [[({](\d+) \+ (\d+)[\])}]$/u.exec(sub) : null;
    if (!m || !add) return undefined;
    pushTri(lines, tri(
      `Brackets matter with subtraction: ${sub} takes away both ${m[2]} and ${m[3]}, but ${add} adds ${m[3]} back. Work out each side separately.`,
      `घटाव में कोष्ठक का स्थान मायने रखता है: ${sub} में ${m[2]} और ${m[3]} दोनों घटते हैं, पर ${add} में ${m[3]} वापस जुड़ता है। दोनों पक्ष अलग-अलग निकालिए।`,
      `ਘਟਾਓ ਵਿੱਚ ਬਰੈਕਟ ਦੀ ਥਾਂ ਮਾਇਨੇ ਰੱਖਦੀ ਹੈ: ${sub} ਵਿੱਚ ${m[2]} ਅਤੇ ${m[3]} ਦੋਵੇਂ ਘਟਦੇ ਹਨ, ਪਰ ${add} ਵਿੱਚ ${m[3]} ਵਾਪਸ ਜੁੜਦਾ ਹੈ। ਦੋਵੇਂ ਪਾਸੇ ਵੱਖ-ਵੱਖ ਕੱਢੋ।`,
    ));
  } else {
    pushTri(lines, tri(
      "With only addition, changing the brackets never changes the value. Still, check both sides.",
      "केवल जोड़ होने पर कोष्ठक बदलने से मान नहीं बदलता। फिर भी दोनों पक्ष जाँचिए।",
      "ਸਿਰਫ਼ ਜੋੜ ਹੋਣ ਉੱਤੇ ਬਰੈਕਟ ਬਦਲਣ ਨਾਲ ਮੁੱਲ ਨਹੀਂ ਬਦਲਦਾ। ਫਿਰ ਵੀ ਦੋਵੇਂ ਪਾਸੇ ਜਾਂਚੋ।",
    ));
  }
  const side = { en: ["Left", "Right"], hi: ["बायाँ", "दायाँ"], pa: ["ਖੱਬਾ", "ਸੱਜਾ"] } as const;
  for (const lang of LANGS) {
    lines[lang].push(...left.lines[lang].map((line) => `${side[lang][0]}: ${line}`));
    lines[lang].push(...right.lines[lang].map((line) => `${side[lang][1]}: ${line}`));
  }
  const l = fmt(left.value);
  const r = fmt(right.value);
  pushTri(lines, tri(
    `Left = ${l} and Right = ${r}, so ${label.en}.`,
    `बायाँ = ${l} और दायाँ = ${r}, इसलिए ${label.hi}।`,
    `ਖੱਬਾ = ${l} ਅਤੇ ਸੱਜਾ = ${r}, ਇਸ ਲਈ ${label.pa}।`,
  ));
  pushTri(lines, tri(`Answer: ${label.en}.`, `अतः उत्तर: ${label.hi}।`, `ਇਸ ਲਈ ਉੱਤਰ: ${label.pa}।`));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-013: equivalent grouping of a − b + c                            */
/* ------------------------------------------------------------------ */

const GROUPING_FRAMES: readonly RegExp[] = [
  /^Select the bracketed form that is exactly equal to (.+?)\.?$/u,
  /^Choose the expression that preserves the value of (.+?)\.?$/u,
  /^Which grouped expression is equivalent to (.+)\?$/u,
  /^Which option shows the correct grouping of (.+)\?$/u,
];

function groupingLines(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const expression = extract(stem, GROUPING_FRAMES);
  if (!expression) return undefined;
  const m = /^(\d+) − (\d+) \+ (\d+)$/u.exec(expression);
  if (!m) return undefined;
  const [a, b, c] = [BigInt(m[1]!), BigInt(m[2]!), BigInt(m[3]!)];
  const value = a - b + c;
  const chosen = parseExpression(answer.trim());
  if (!chosen || !eq(valueOf(chosen), parseRationalText(String(value))!)) return undefined;
  const flat = answer.trim().replace(/[{[]/gu, "(").replace(/[}\]]/gu, ")");
  if (flat !== `(${a} − ${b}) + ${c}`) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    `+ and − have the same priority, so ${expression} is worked left to right: first ${a} − ${b} = ${a - b}, then + ${c} = ${value}.`,
    `+ और − का क्रम बराबर है, इसलिए ${expression} बाएँ से दाएँ हल होता है: पहले ${a} − ${b} = ${a - b}, फिर + ${c} = ${value}।`,
    `+ ਅਤੇ − ਦਾ ਦਰਜਾ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ${expression} ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਹੱਲ ਹੁੰਦਾ ਹੈ: ਪਹਿਲਾਂ ${a} − ${b} = ${a - b}, ਫਿਰ + ${c} = ${value}।`,
  ));
  pushTri(lines, tri(
    `So the bracket must go around ${a} − ${b}: ${answer.trim()} = ${value}.`,
    `इसलिए कोष्ठक ${a} − ${b} के चारों ओर लगेगा: ${answer.trim()} = ${value}।`,
    `ਇਸ ਲਈ ਬਰੈਕਟ ${a} − ${b} ਦੇ ਦੁਆਲੇ ਲੱਗੇਗੀ: ${answer.trim()} = ${value}।`,
  ));
  const trap = options.find((option) => {
    const f = option.trim().replace(/[{[]/gu, "(").replace(/[}\]]/gu, ")");
    return f === `${a} − (${b} + ${c})`;
  });
  if (trap) {
    const trapValue = a - (b + c);
    const tv = fmt(parseRationalText(String(trapValue))!);
    if (trapValue !== value) {
      pushTri(lines, tri(
        `${trap.trim()} = ${tv}, which is different, because it subtracts ${c} instead of adding it.`,
        `${trap.trim()} = ${tv}, जो अलग है, क्योंकि इसमें ${c} जुड़ने की बजाय घट जाता है।`,
        `${trap.trim()} = ${tv}, ਜੋ ਵੱਖਰਾ ਹੈ, ਕਿਉਂਕਿ ਇਸ ਵਿੱਚ ${c} ਜੁੜਨ ਦੀ ਥਾਂ ਘਟ ਜਾਂਦਾ ਹੈ।`,
      ));
    }
  }
  pushTri(lines, answerLine(answer));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-014: correct first step                                          */
/* ------------------------------------------------------------------ */

const FIRST_STEP_FRAMES: readonly RegExp[] = [
  /^Choose the correct first simplification step for (.+?)\.?$/u,
  /^What should be done first to simplify (.+)\?$/u,
  /^Which of the following is a valid first step in simplifying (.+)\?$/u,
  /^Which option correctly begins the solution of (.+)\?$/u,
];

function firstStepLines(stem: string, answer: string): TriLines | undefined {
  const expression = extract(stem, FIRST_STEP_FRAMES);
  if (!expression) return undefined;
  const node = parseExpression(expression);
  const worked = evaluateExpressionText(expression);
  if (!node || !worked) return undefined;
  const reduced = reduceOnce(node);
  if (!reduced || !eq(valueOf(reduced), valueOf(node))) return undefined;
  const rest = renderNode(reduced);
  const e = pretty(expression);
  let rule: Tri;
  let step: string;
  const grouped = /^[{([](\d+) \+ (\d+)[})\]]/u.exec(expression);
  const fact = /(\d+)!/u.exec(expression);
  const power = /(\d+)\^(\d+)/u.exec(expression);
  const product = /(\d+) × (\d+)/u.exec(expression);
  if (grouped) {
    const v = BigInt(grouped[1]!) + BigInt(grouped[2]!);
    step = `${grouped[1]} + ${grouped[2]} = ${v}`;
    rule = tri(
      `In ${e}, the bracket comes before everything else, so the first step is ${step}.`,
      `${e} में कोष्ठक सबसे पहले हल होता है, इसलिए पहला कदम ${step} है।`,
      `${e} ਵਿੱਚ ਬਰੈਕਟ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਹੱਲ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾ ਕਦਮ ${step} ਹੈ।`,
    );
  } else if (fact) {
    const k = BigInt(fact[1]!);
    step = `${k}! = ${factorial(k)}`;
    rule = tri(
      `In ${e}, the factorial comes before ÷ and +, so the first step is ${step}.`,
      `${e} में क्रमगुणित ÷ और + से पहले होता है, इसलिए पहला कदम ${step} है।`,
      `${e} ਵਿੱਚ ਕ੍ਰਮਗੁਣਿਤ ÷ ਅਤੇ + ਤੋਂ ਪਹਿਲਾਂ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾ ਕਦਮ ${step} ਹੈ।`,
    );
  } else if (power) {
    const b = BigInt(power[1]!);
    const p = BigInt(power[2]!);
    step = `${b}${superscript(p)} = ${b ** p}`;
    rule = tri(
      `In ${e}, the power comes before ÷ and +, so the first step is ${step}. Dividing ${b} first would be wrong.`,
      `${e} में घात ÷ और + से पहले आती है, इसलिए पहला कदम ${step} है। पहले ${b} को भाग देना गलत होगा।`,
      `${e} ਵਿੱਚ ਘਾਤ ÷ ਅਤੇ + ਤੋਂ ਪਹਿਲਾਂ ਆਉਂਦੀ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾ ਕਦਮ ${step} ਹੈ। ਪਹਿਲਾਂ ${b} ਨੂੰ ਭਾਗ ਕਰਨਾ ਗਲਤ ਹੋਵੇਗਾ।`,
    );
  } else if (product) {
    const v = BigInt(product[1]!) * BigInt(product[2]!);
    step = `${product[1]} × ${product[2]} = ${v}`;
    rule = tri(
      `In ${e}, multiplication comes before + and −, so the first step is ${step}.`,
      `${e} में गुणा, जोड़ और घटाव से पहले होता है, इसलिए पहला कदम ${step} है।`,
      `${e} ਵਿੱਚ ਗੁਣਾ, ਜੋੜ ਅਤੇ ਘਟਾਓ ਤੋਂ ਪਹਿਲਾਂ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾ ਕਦਮ ${step} ਹੈ।`,
    );
  } else {
    return undefined;
  }
  // The correct option must name the same calculation.
  const optionCalc = answer.replace(/\^(\d+)/gu, (_, d: string) => superscript(BigInt(d)));
  if (!optionCalc.includes(step)) return undefined;
  const lines = emptyLines();
  pushTri(lines, rule);
  pushTri(lines, tri(
    `After this step the expression becomes ${pretty(rest)}, which still equals ${fmt(worked.value)}.`,
    `इस कदम के बाद व्यंजक ${pretty(rest)} बनता है, जिसका मान अब भी ${fmt(worked.value)} है।`,
    `ਇਸ ਕਦਮ ਤੋਂ ਬਾਅਦ ਵਿਆੰਜਕ ${pretty(rest)} ਬਣਦਾ ਹੈ, ਜਿਸ ਦਾ ਮੁੱਲ ਹੁਣ ਵੀ ${fmt(worked.value)} ਹੈ।`,
  ));
  const hiOption = localizeSapQl014Option(answer, "hi");
  const paOption = localizeSapQl014Option(answer, "pa");
  pushTri(lines, tri(
    `Answer: ${answer.trim()}.`,
    hiOption ? `अतः उत्तर: ${hiOption}।` : `अतः सही विकल्प वह है जो पहले ${step} करता है।`,
    paOption ? `ਇਸ ਲਈ ਉੱਤਰ: ${paOption}।` : `ਇਸ ਲਈ ਸਹੀ ਵਿਕਲਪ ਉਹ ਹੈ ਜੋ ਪਹਿਲਾਂ ${step} ਕਰਦਾ ਹੈ।`,
  ));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-015: first wrong step in a worked solution                       */
/* ------------------------------------------------------------------ */

function stepValue(text: string): Rational | undefined {
  const node = parseExpression(text.trim().replace(/\.$/u, ""));
  if (!node) return undefined;
  try {
    return valueOf(node);
  } catch {
    return undefined;
  }
}

function firstWrongStepLines(stem: string, answer: string): TriLines | undefined {
  const head = stem.trim().split("\n")[0]!;
  const m = /(?:simplifies|solution of|solution for|used for|working for|simplification of|steps for) (.+?)(?: as shown below)?:$/u.exec(head);
  if (!m) return undefined;
  const expression = m[1]!.trim();
  const correct = evaluateExpressionText(expression);
  if (!correct) return undefined;
  const steps = [...stem.matchAll(/^Step (\d+): (.+)$/gmu)].map((s) => ({ k: Number(s[1]), text: s[2]!.trim() }));
  if (steps.length < 2) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    `First find the true value of ${expression}, then check each step against it. The first step whose value changes is the error.`,
    `पहले ${expression} का सही मान निकालिए, फिर हर चरण को उससे मिलाइए। जिस पहले चरण में मान बदलता है, वही गलती है।`,
    `ਪਹਿਲਾਂ ${expression} ਦਾ ਸਹੀ ਮੁੱਲ ਕੱਢੋ, ਫਿਰ ਹਰ ਕਦਮ ਨੂੰ ਉਸ ਨਾਲ ਮਿਲਾਓ। ਜਿਸ ਪਹਿਲੇ ਕਦਮ ਵਿੱਚ ਮੁੱਲ ਬਦਲਦਾ ਹੈ, ਉਹੀ ਗਲਤੀ ਹੈ।`,
  ));
  for (const lang of LANGS) lines[lang].push(...correct.lines[lang]);
  const original = correct.value;
  let wrong: number | undefined;
  for (const step of steps) {
    const value = stepValue(step.text);
    if (!value) return undefined;
    const shown = /^[−-]?\d+(?:\/\d+)?$/u.test(step.text) ? step.text : `${step.text} = ${fmt(value)}`;
    if (!eq(value, original)) {
      wrong = step.k;
      pushTri(lines, tri(
        `Step ${step.k}: ${shown}, which is not ${fmt(original)}. The value changes here, so Step ${step.k} is the first wrong step.`,
        `चरण ${step.k}: ${shown}, जो ${fmt(original)} नहीं है। मान यहीं बदलता है, इसलिए चरण ${step.k} पहला गलत चरण है।`,
        `ਕਦਮ ${step.k}: ${shown}, ਜੋ ${fmt(original)} ਨਹੀਂ ਹੈ। ਮੁੱਲ ਇੱਥੇ ਹੀ ਬਦਲਦਾ ਹੈ, ਇਸ ਲਈ ਕਦਮ ${step.k} ਪਹਿਲਾ ਗਲਤ ਕਦਮ ਹੈ।`,
      ));
      break;
    }
    pushTri(lines, tri(
      `Step ${step.k}: ${shown}, still correct.`,
      `चरण ${step.k}: ${shown}, अभी तक सही।`,
      `ਕਦਮ ${step.k}: ${shown}, ਹੁਣ ਤੱਕ ਸਹੀ।`,
    ));
  }
  if (wrong === undefined || `Step ${wrong}` !== answer.trim()) return undefined;
  pushTri(lines, tri(`Answer: Step ${wrong}.`, `अतः उत्तर चरण ${wrong} है।`, `ਇਸ ਲਈ ਉੱਤਰ ਕਦਮ ${wrong} ਹੈ।`));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-016: substitute a given value, then finish                       */
/* ------------------------------------------------------------------ */

const SUBSTITUTION_FRAMES: ReadonlyArray<{ re: RegExp; e: number; s: number; v: number }> = [
  { re: /^After replacing (.+?) by (.+?) in (.+), what value is obtained\?$/u, e: 3, s: 1, v: 2 },
  { re: /^Complete the simplification of (.+), using (.+?) = (.+?)\.$/u, e: 1, s: 2, v: 3 },
  { re: /^Evaluate (.+), given that (.+?) = (.+?)\.$/u, e: 1, s: 2, v: 3 },
  { re: /^In (.+), use (.+?) = (.+?)\. Find the final value\.?$/u, e: 1, s: 2, v: 3 },
];

function substitutionLines(stem: string, answer: string): TriLines | undefined {
  let parts: { e: string; s: string; v: string } | undefined;
  for (const frame of SUBSTITUTION_FRAMES) {
    const m = frame.re.exec(stem.trim());
    if (m) { parts = { e: m[frame.e]!.trim(), s: m[frame.s]!.trim(), v: m[frame.v]!.trim() }; break; }
  }
  if (!parts || !parts.e.includes(parts.s)) return undefined;
  const subNode = parseExpression(parts.s);
  const given = parseRationalText(parts.v.replace(/^-/u, "−"));
  if (!subNode || !given || !eq(valueOf(subNode), given)) return undefined;
  const shownValue = fmt(given, true);
  const substituted = parts.e.replace(parts.s, shownValue);
  const worked = evaluateExpressionText(substituted);
  const target = parseRationalText(answer);
  const full = evaluateExpressionText(parts.e);
  if (!worked || !target || !full || !eq(worked.value, target) || !eq(full.value, target)) return undefined;
  const s = pretty(parts.s);
  const lines = emptyLines();
  pushTri(lines, tri(
    `Put ${fmt(given)} in place of ${s}: ${pretty(parts.e)} becomes ${substituted}.`,
    `${s} की जगह ${fmt(given)} रखिए: ${pretty(parts.e)} बदलकर ${substituted} हो जाता है।`,
    `${s} ਦੀ ਥਾਂ ${fmt(given)} ਰੱਖੋ: ${pretty(parts.e)} ਬਦਲ ਕੇ ${substituted} ਬਣ ਜਾਂਦਾ ਹੈ।`,
  ));
  for (const lang of LANGS) lines[lang].push(...worked.lines[lang]);
  pushTri(lines, answerLine(answer));
  return lines;
}

export function buildSapCp001NativeLines(
  qlId: string,
  stem: string,
  answer: string,
  options: readonly string[],
): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  if (n < 1 || n > 16) return undefined;
  try {
    if (n <= 11) return evaluateLines(n, stem, answer);
    if (n === 12) return compareLines(stem, answer);
    if (n === 13) return groupingLines(stem, answer, options);
    if (n === 14) return firstStepLines(stem, answer);
    if (n === 15) return firstWrongStepLines(stem, answer);
    if (n === 16) return substitutionLines(stem, answer);
  } catch {
    return undefined;
  }
  return undefined;
}


/* ------------------------------------------------------------------ */
/* QL-014 option text in hi/pa                                         */
/* ------------------------------------------------------------------ */

type OptionRule = { re: RegExp; hi: (m: RegExpExecArray) => string; pa: (m: RegExpExecArray) => string };

const QL014_OPTIONS: readonly OptionRule[] = [
  { re: /^Add (.+) first, then multiply by (\d+)$/u, hi: (m) => `पहले ${m[1]} जोड़िए, फिर ${m[2]} से गुणा कीजिए`, pa: (m) => `ਪਹਿਲਾਂ ${m[1]} ਜੋੜੋ, ਫਿਰ ${m[2]} ਨਾਲ ਗੁਣਾ ਕਰੋ` },
  { re: /^Subtract (.+) first inside the product$/u, hi: (m) => `गुणनफल के भीतर पहले ${m[1]} घटाइए`, pa: (m) => `ਗੁਣਨਫਲ ਦੇ ਅੰਦਰ ਪਹਿਲਾਂ ${m[1]} ਘਟਾਓ` },
  { re: /^Calculate (\d+ × \d+ = \d+): (.+)$/u, hi: (m) => `पहले ${m[1]} निकालिए: ${m[2]}`, pa: (m) => `ਪਹਿਲਾਂ ${m[1]} ਕੱਢੋ: ${m[2]}` },
  { re: /^Drop the final − (\d+) term after multiplying$/u, hi: (m) => `गुणा के बाद अंतिम पद − ${m[1]} हटा दीजिए`, pa: (m) => `ਗੁਣਾ ਤੋਂ ਬਾਅਦ ਆਖਰੀ ਪਦ − ${m[1]} ਹਟਾ ਦਿਓ` },
  { re: /^Divide (\d+) by (\d+) before applying the square$/u, hi: (m) => `वर्ग करने से पहले ${m[1]} को ${m[2]} से भाग दीजिए`, pa: (m) => `ਵਰਗ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ${m[1]} ਨੂੰ ${m[2]} ਨਾਲ ਭਾਗ ਕਰੋ` },
  { re: /^Add (.+) before applying the square$/u, hi: (m) => `वर्ग करने से पहले ${m[1]} जोड़िए`, pa: (m) => `ਵਰਗ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ${m[1]} ਜੋੜੋ` },
  { re: /^Evaluate the square and omit division by (\d+)$/u, hi: (m) => `वर्ग निकालिए और ${m[1]} से भाग छोड़ दीजिए`, pa: (m) => `ਵਰਗ ਕੱਢੋ ਅਤੇ ${m[1]} ਨਾਲ ਭਾਗ ਛੱਡ ਦਿਓ` },
  { re: /^Calculate (.+) before division$/u, hi: (m) => `भाग से पहले ${m[1]} निकालिए`, pa: (m) => `ਭਾਗ ਤੋਂ ਪਹਿਲਾਂ ${m[1]} ਕੱਢੋ` },
  { re: /^Divide (\d+) by (\d+) first, then apply factorial$/u, hi: (m) => `पहले ${m[1]} को ${m[2]} से भाग दीजिए, फिर क्रमगुणित लगाइए`, pa: (m) => `ਪਹਿਲਾਂ ${m[1]} ਨੂੰ ${m[2]} ਨਾਲ ਭਾਗ ਕਰੋ, ਫਿਰ ਕ੍ਰਮਗੁਣਿਤ ਲਗਾਓ` },
  { re: /^Increase the factorial operand to (\d+) before applying factorial$/u, hi: (m) => `क्रमगुणित लगाने से पहले संख्या को बढ़ाकर ${m[1]} कर दीजिए`, pa: (m) => `ਕ੍ਰਮਗੁਣਿਤ ਲਗਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਸੰਖਿਆ ਨੂੰ ਵਧਾ ਕੇ ${m[1]} ਕਰ ਦਿਓ` },
  { re: /^Treat (\d+!) as (.+) and omit the divisor$/u, hi: (m) => `${m[1]} को ${m[2]} मानिए और भाजक छोड़ दीजिए`, pa: (m) => `${m[1]} ਨੂੰ ${m[2]} ਮੰਨੋ ਅਤੇ ਭਾਜਕ ਛੱਡ ਦਿਓ` },
  { re: /^Multiply (.+) before resolving the bracket$/u, hi: (m) => `कोष्ठक हल करने से पहले ${m[1]} गुणा कीजिए`, pa: (m) => `ਬਰੈਕਟ ਹੱਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ${m[1]} ਗੁਣਾ ਕਰੋ` },
  { re: /^Calculate the grouped sum (.+) first$/u, hi: (m) => `पहले कोष्ठक का योग ${m[1]} निकालिए`, pa: (m) => `ਪਹਿਲਾਂ ਬਰੈਕਟ ਦਾ ਜੋੜ ${m[1]} ਕੱਢੋ` },
  { re: /^Subtract (.+) before multiplying$/u, hi: (m) => `गुणा करने से पहले ${m[1]} घटाइए`, pa: (m) => `ਗੁਣਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ${m[1]} ਘਟਾਓ` },
  { re: /^Change the grouped addition to subtraction$/u, hi: () => "कोष्ठक के जोड़ को घटाव में बदल दीजिए", pa: () => "ਬਰੈਕਟ ਦੇ ਜੋੜ ਨੂੰ ਘਟਾਓ ਵਿੱਚ ਬਦਲ ਦਿਓ" },
];

/** Native hi/pa text for one QL-014 option, or undefined if the English is unknown. */
export function localizeSapQl014Option(english: string, lang: "hi" | "pa"): string | undefined {
  const text = english.trim();
  for (const rule of QL014_OPTIONS) {
    const m = rule.re.exec(text);
    if (m) return rule[lang](m);
  }
  return undefined;
}

/** All four options, or undefined unless every option is known and distinct. */
export function localizeSapQl014Options(options: readonly string[], lang: "hi" | "pa"): string[] | undefined {
  const out = options.map((option) => localizeSapQl014Option(option, lang));
  if (out.some((x) => x === undefined)) return undefined;
  if (new Set(out).size !== out.length) return undefined;
  return out as string[];
}
