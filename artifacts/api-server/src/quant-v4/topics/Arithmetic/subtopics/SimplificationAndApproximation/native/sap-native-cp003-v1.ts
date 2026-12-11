/**
 * SAP-CP-003 (decimals, percentages and fractions, QL-034..052): worked steps
 * in en/hi/pa built from the stem's own numbers. Each builder recomputes the
 * value and returns undefined on any mismatch with the frozen answer.
 */
import { addRational, divideRational, multiplyRational, subtractRational, type Rational } from "../shared/exact-rational";
import {
  R,
  answerLine,
  emptyLines,
  eq,
  fmt,
  parseExpression,
  parseRationalText,
  pushTri,
  toDecimal,
  tri,
  valueOf,
  type Tri,
  type TriLines,
} from "./sap-exact-stepper-v1";
import { convertToAnswerForm, evaluateMixed, showDecimal } from "./sap-mixed-stepper-v1";

const LANGS = ["en", "hi", "pa"] as const;

function sameAnswer(value: Rational, answer: string): boolean {
  const target = parseRationalText(answer);
  return Boolean(target && eq(value, target));
}

function addAll(lines: TriLines, more: TriLines) {
  for (const lang of LANGS) lines[lang].push(...more[lang]);
}

/* ------------------------------------------------------------------ */
/* Evaluate types (QL-034..036, 038..047)                              */
/* ------------------------------------------------------------------ */

const EVALUATE = /^Evaluate (.+?)\.(?: Give the answer as an? (reduced fraction|decimal)\.)?$/u;

function sameBasePercentages(expression: string): { pcts: string[]; ops: string[]; base: string } | undefined {
  const terms = [...expression.matchAll(/(\d+(?:\.\d+)?)% of (\d+)/gu)];
  if (terms.length < 2) return undefined;
  const base = terms[0]![2]!;
  if (terms.some((t) => t[2] !== base)) return undefined;
  const rebuilt = expression.replace(/(\d+(?:\.\d+)?)% of \d+/gu, "T");
  if (!/^T(?: [+−] T)+$/u.test(rebuilt)) return undefined;
  const ops = [...rebuilt.matchAll(/[+−]/gu)].map((m) => m[0]);
  return { pcts: terms.map((t) => `${t[1]}%`), ops, base };
}

function equalPairNote(expression: string): Tri | undefined {
  const decimals = [...expression.matchAll(/(?<![\d/])(\d+\.\d+)(?![\d%])/gu)].map((m) => m[1]!);
  const fractions = [...expression.matchAll(/(?<![\d.])(\d+\/\d+)/gu)].map((m) => m[1]!);
  for (const d of decimals) {
    for (const f of fractions) {
      const dv = parseRationalText(d);
      const fv = parseRationalText(f);
      if (dv && fv && eq(dv, fv)) {
        return tri(
          `Notice that ${d} = ${f}: the same number written two ways.`,
          `ध्यान दीजिए कि ${d} = ${f}: एक ही संख्या दो तरह से लिखी है।`,
          `ਧਿਆਨ ਦਿਓ ਕਿ ${d} = ${f}: ਇੱਕੋ ਸੰਖਿਆ ਦੋ ਤਰ੍ਹਾਂ ਲਿਖੀ ਹੈ।`,
        );
      }
    }
  }
  return undefined;
}

function evaluateOpener(n: number, expression: string): Tri {
  switch (n) {
    case 34:
      return tri(
        "Follow BODMAS with the decimals as they are: bracket first, then × or ÷, then + or −.",
        "दशमलव को जैसे हैं वैसे रखकर संक्रियाओं के क्रम से चलिए: पहले कोष्ठक, फिर × या ÷, फिर + या −।",
        "ਦਸ਼ਮਲਵ ਨੂੰ ਜਿਵੇਂ ਹਨ ਉਵੇਂ ਰੱਖ ਕੇ ਕ੍ਰਿਆਵਾਂ ਦੇ ਕ੍ਰਮ ਨਾਲ ਚੱਲੋ: ਪਹਿਲਾਂ ਬਰੈਕਟ, ਫਿਰ × ਜਾਂ ÷, ਫਿਰ + ਜਾਂ −।",
      );
    case 35:
      return tri(
        "A decimal and a fraction appear together, so write the decimal as a fraction first.",
        "दशमलव और भिन्न साथ में हैं, इसलिए पहले दशमलव को भिन्न में लिखिए।",
        "ਦਸ਼ਮਲਵ ਅਤੇ ਭਿੰਨ ਇਕੱਠੇ ਹਨ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਦਸ਼ਮਲਵ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ।",
      );
    case 36:
      return tri(
        "To multiply decimals, multiply the digits as whole numbers and then count the decimal places.",
        "दशमलव का गुणा करने के लिए अंकों को पूर्ण संख्याओं की तरह गुणा कीजिए, फिर दशमलव स्थान गिनिए।",
        "ਦਸ਼ਮਲਵ ਦਾ ਗੁਣਾ ਕਰਨ ਲਈ ਅੰਕਾਂ ਨੂੰ ਪੂਰੀਆਂ ਸੰਖਿਆਵਾਂ ਵਾਂਗ ਗੁਣਾ ਕਰੋ, ਫਿਰ ਦਸ਼ਮਲਵ ਸਥਾਨ ਗਿਣੋ।",
      );
    case 38:
      return tri(
        "To divide by a decimal, multiply both numbers by 10 or 100 so that the divisor becomes a whole number.",
        "दशमलव से भाग देने के लिए दोनों संख्याओं को 10 या 100 से गुणा कीजिए, ताकि भाजक पूर्ण संख्या बन जाए।",
        "ਦਸ਼ਮਲਵ ਨਾਲ ਭਾਗ ਕਰਨ ਲਈ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਨੂੰ 10 ਜਾਂ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ, ਤਾਂ ਜੋ ਭਾਜਕ ਪੂਰੀ ਸੰਖਿਆ ਬਣ ਜਾਵੇ।",
      );
    case 39:
    case 40:
      return tri(
        "Write the percentage as a simple fraction, find that part first, then finish the rest.",
        "प्रतिशत को सरल भिन्न में लिखिए, पहले वह भाग निकालिए, फिर बाकी गणना कीजिए।",
        "ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ ਸਰਲ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ, ਪਹਿਲਾਂ ਉਹ ਹਿੱਸਾ ਕੱਢੋ, ਫਿਰ ਬਾਕੀ ਗਣਨਾ ਕਰੋ।",
      );
    case 43:
      return tri(
        "Bring every term to fractions with one denominator, combine them, then write the result as a decimal.",
        "हर पद को एक ही हर वाली भिन्नों में बदलिए, उन्हें मिलाइए, फिर परिणाम को दशमलव में लिखिए।",
        "ਹਰ ਪਦ ਨੂੰ ਇੱਕੋ ਹਰ ਵਾਲੀਆਂ ਭਿੰਨਾਂ ਵਿੱਚ ਬਦਲੋ, ਉਨ੍ਹਾਂ ਨੂੰ ਮਿਲਾਓ, ਫਿਰ ਨਤੀਜੇ ਨੂੰ ਦਸ਼ਮਲਵ ਵਿੱਚ ਲਿਖੋ।",
      );
    case 44:
      return equalPairNote(expression) ?? tri(
        "Write each decimal as a fraction where it helps, then follow the order of operations.",
        "जहाँ आसान हो, दशमलव को भिन्न में लिखिए, फिर संक्रियाओं के क्रम से चलिए।",
        "ਜਿੱਥੇ ਸੌਖਾ ਹੋਵੇ, ਦਸ਼ਮਲਵ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ, ਫਿਰ ਕ੍ਰਿਆਵਾਂ ਦੇ ਕ੍ਰਮ ਨਾਲ ਚੱਲੋ।",
      );
    case 47:
      return tri(
        "Successive percentages multiply: write each one as a fraction and multiply.",
        "लगातार प्रतिशत आपस में गुणा होते हैं: हर एक को भिन्न में लिखकर गुणा कीजिए।",
        "ਲਗਾਤਾਰ ਪ੍ਰਤੀਸ਼ਤ ਆਪਸ ਵਿੱਚ ਗੁਣਾ ਹੁੰਦੇ ਹਨ: ਹਰ ਇੱਕ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਲਿਖ ਕੇ ਗੁਣਾ ਕਰੋ।",
      );
    default:
      return tri(
        "Write every percentage and decimal as a simple fraction, then follow the order of operations.",
        "हर प्रतिशत और दशमलव को सरल भिन्न में लिखिए, फिर संक्रियाओं के क्रम से चलिए।",
        "ਹਰ ਪ੍ਰਤੀਸ਼ਤ ਅਤੇ ਦਸ਼ਮਲਵ ਨੂੰ ਸਰਲ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ, ਫਿਰ ਕ੍ਰਿਆਵਾਂ ਦੇ ਕ੍ਰਮ ਨਾਲ ਚੱਲੋ।",
      );
  }
}

function sameBaseLines(info: { pcts: string[]; ops: string[]; base: string }, answer: string): TriLines | undefined {
  let total = parseRationalText(info.pcts[0]!)!;
  let shown = info.pcts[0]!;
  info.ops.forEach((op, i) => {
    const next = parseRationalText(info.pcts[i + 1]!)!;
    total = op === "+" ? addR(total, next) : subtractRational(total, next);
    shown += ` ${op} ${info.pcts[i + 1]}`;
  });
  const pct = multiplyRational(total, R(100n));
  const pctText = `${showDecimal(pct)}%`;
  const value = multiplyRational(total, parseRationalText(info.base)!);
  if (!sameAnswer(value, answer)) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    `Every term is a percentage of the same number ${info.base}, so combine the percentages first: ${shown} = ${pctText}.`,
    `हर पद उसी संख्या ${info.base} का प्रतिशत है, इसलिए पहले प्रतिशत मिलाइए: ${shown} = ${pctText}।`,
    `ਹਰ ਪਦ ਉਸੇ ਸੰਖਿਆ ${info.base} ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਪ੍ਰਤੀਸ਼ਤ ਮਿਲਾਓ: ${shown} = ${pctText}।`,
  ));
  const worked = evaluateMixed(`${pctText} of ${info.base}`);
  if (!worked || !eq(worked.value.v, value)) return undefined;
  addAll(lines, worked.lines);
  pushTri(lines, answerLine(answer));
  return lines;
}

function addR(a: Rational, b: Rational): Rational {
  return addRational(a, b);
}

/** "0.83̅ (3 recurring)" -> 5/6 with the conversion line. */
function recurringToFraction(text: string): { fraction: string; line: Tri; value: Rational } | undefined {
  const m = /^(\d+)\.(\d+?)̅?((?:\d̅)*) \((\d+) recurring\)$/u.exec(text.trim());
  if (!m) return undefined;
  const whole = m[1]!;
  const digits = text.trim().split(" ")[0]!.split(".")[1]!.replace(/̅/gu, "");
  const rep = m[4]!;
  if (!digits.endsWith(rep)) return undefined;
  const nonRep = digits.slice(0, digits.length - rep.length);
  if (whole !== "0") return undefined;
  const all = BigInt(digits);
  const head = nonRep ? BigInt(nonRep) : 0n;
  const den = BigInt("9".repeat(rep.length) + "0".repeat(nonRep.length));
  const num = all - head;
  const value = R(num, den);
  const shown = text.trim().split(" ")[0]!;
  const rawText = nonRep ? `(${digits} − ${nonRep})/${den} = ${num}/${den}` : `${num}/${den}`;
  const chain = `${shown} = ${rawText}${fmt(value) !== `${num}/${den}` ? ` = ${fmt(value)}` : ""}`;
  const line = nonRep
    ? tri(
      `Recurring decimal to fraction (all digits minus the non-repeating part, over ${"9".repeat(rep.length)} followed by ${nonRep.length} zero${nonRep.length > 1 ? "s" : ""}): ${chain}.`,
      `आवर्ती दशमलव को भिन्न में बदलिए (सभी अंक घटा न दोहराने वाला भाग, हर में ${"9".repeat(rep.length)} के बाद ${nonRep.length} शून्य): ${chain}।`,
      `ਆਵਰਤੀ ਦਸ਼ਮਲਵ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਬਦਲੋ (ਸਾਰੇ ਅੰਕ ਘਟਾ ਨਾ ਦੁਹਰਾਉਣ ਵਾਲਾ ਹਿੱਸਾ, ਹਰ ਵਿੱਚ ${"9".repeat(rep.length)} ਤੋਂ ਬਾਅਦ ${nonRep.length} ਸਿਫ਼ਰ): ${chain}।`,
    )
    : tri(
      `Recurring decimal to fraction (repeating digits over the same number of 9s): ${chain}.`,
      `आवर्ती दशमलव को भिन्न में बदलिए (दोहराने वाले अंक, हर में उतने ही 9): ${chain}।`,
      `ਆਵਰਤੀ ਦਸ਼ਮਲਵ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਬਦਲੋ (ਦੁਹਰਾਉਣ ਵਾਲੇ ਅੰਕ, ਹਰ ਵਿੱਚ ਓਨੇ ਹੀ 9): ${chain}।`,
    );
  return { fraction: fmt(value), line, value };
}

function evaluateLines(n: number, stem: string, answer: string): TriLines | undefined {
  const m = EVALUATE.exec(stem.trim());
  if (!m) return undefined;
  let expression = m[1]!.trim();
  const wantsFraction = m[2] === "reduced fraction";
  const lines = emptyLines();
  if (n === 45) {
    pushTri(lines, tri(
      "Change each recurring decimal into a fraction first, then simplify.",
      "पहले हर आवर्ती दशमलव को भिन्न में बदलिए, फिर सरल कीजिए।",
      "ਪਹਿਲਾਂ ਹਰ ਆਵਰਤੀ ਦਸ਼ਮਲਵ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ਸਰਲ ਕਰੋ।",
    ));
    const recurring = [...expression.matchAll(/\d+\.[\d̅]+ \(\d+ recurring\)/gu)].map((x) => x[0]);
    if (recurring.length === 0) return undefined;
    for (const r of recurring) {
      const conv = recurringToFraction(r);
      if (!conv) return undefined;
      pushTri(lines, conv.line);
      expression = expression.replace(r, conv.fraction);
    }
    const cancel = /^\((\d+\/\d+) \+ (\d+\/\d+)\) − (\d+\/\d+)$/u.exec(expression);
    if (cancel && cancel[2] === cancel[3]) {
      const v = parseRationalText(cancel[1]!)!;
      pushTri(lines, tri(
        `+ ${cancel[2]} and − ${cancel[3]} cancel, so the value is ${cancel[1]}.`,
        `+ ${cancel[2]} और − ${cancel[3]} कट जाते हैं, इसलिए मान ${cancel[1]} है।`,
        `+ ${cancel[2]} ਅਤੇ − ${cancel[3]} ਕੱਟ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਮੁੱਲ ${cancel[1]} ਹੈ।`,
      ));
      if (!sameAnswer(v, answer)) return undefined;
      pushTri(lines, answerLine(answer));
      return lines;
    }
  } else if (n === 46) {
    const info = sameBasePercentages(expression);
    if (info) return sameBaseLines(info, answer);
    pushTri(lines, evaluateOpener(n, expression));
  } else {
    pushTri(lines, evaluateOpener(n, expression));
  }
  const worked = evaluateMixed(expression, { preferFraction: wantsFraction });
  if (!worked || !sameAnswer(worked.value.v, answer)) return undefined;
  addAll(lines, worked.lines);
  const convert = convertToAnswerForm(worked.value, answer);
  if (convert) pushTri(lines, convert);
  pushTri(lines, answerLine(answer));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-037: ÷ 10, 100, 1000                                             */
/* ------------------------------------------------------------------ */

function ql037(stem: string, answer: string): TriLines | undefined {
  const m = /(\d+(?:\.\d+)?) ÷ (10+)\b/u.exec(stem);
  if (!m) return undefined;
  const a = parseRationalText(m[1]!)!;
  const zeros = m[2]!.length - 1;
  const value = divideRational(a, parseRationalText(m[2]!)!);
  if (!sameAnswer(value, answer)) return undefined;
  const lines = emptyLines();
  const places = zeros === 1 ? "1 place" : `${zeros} places`;
  const placesHi = `${zeros} स्थान`;
  const placesPa = `${zeros} ਸਥਾਨ`;
  pushTri(lines, tri(
    `${m[2]} has ${zeros} zero${zeros > 1 ? "s" : ""}, so move the decimal point ${places} to the left.`,
    `${m[2]} में ${zeros} शून्य हैं, इसलिए दशमलव बिंदु को ${placesHi} बाईं ओर खिसकाइए।`,
    `${m[2]} ਵਿੱਚ ${zeros} ਸਿਫ਼ਰ ਹਨ, ਇਸ ਲਈ ਦਸ਼ਮਲਵ ਬਿੰਦੂ ਨੂੰ ${placesPa} ਖੱਬੇ ਪਾਸੇ ਖਿਸਕਾਓ।`,
  ));
  const c = `${m[1]} ÷ ${m[2]} = ${showDecimal(value)}`;
  pushTri(lines, tri(`${c}.`, `${c}।`, `${c}।`));
  pushTri(lines, answerLine(answer));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-048: missing decimal                                             */
/* ------------------------------------------------------------------ */

function ql048(stem: string, answer: string): TriLines | undefined {
  const m = /^Find the value of □: (.+) = (.+?)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const lhs = m[1]!.trim();
  const c = m[2]!.trim();
  const cv = parseRationalText(c);
  if (!cv) return undefined;
  const wrapC = c.startsWith("−") || c.startsWith("-") ? `(${c})` : c;
  let source: string;
  let rule: Tri;
  let x = /^(.+) ([+−×]) □$/u.exec(lhs);
  if (x) {
    const a = x[1]!;
    if (x[2] === "+") {
      source = `${wrapC} − ${a}`;
      rule = tri(`Move ${a} to the other side: □ = ${c} − ${a}.`, `${a} को दूसरी ओर ले जाइए: □ = ${c} − ${a}।`, `${a} ਨੂੰ ਦੂਜੇ ਪਾਸੇ ਲੈ ਜਾਓ: □ = ${c} − ${a}।`);
    } else if (x[2] === "−") {
      source = `${a} − ${wrapC}`;
      rule = tri(`□ is what you take from ${a} to get ${c}: □ = ${a} − ${wrapC}.`, `${a} में से □ घटाने पर ${c} मिलता है: □ = ${a} − ${wrapC}।`, `${a} ਵਿੱਚੋਂ □ ਘਟਾਉਣ ਉੱਤੇ ${c} ਮਿਲਦਾ ਹੈ: □ = ${a} − ${wrapC}।`);
    } else {
      source = `${wrapC} ÷ ${a}`;
      rule = tri(`Divide both sides by ${a}: □ = ${c} ÷ ${a}.`, `दोनों ओर ${a} से भाग दीजिए: □ = ${c} ÷ ${a}।`, `ਦੋਵੇਂ ਪਾਸੇ ${a} ਨਾਲ ਭਾਗ ਕਰੋ: □ = ${c} ÷ ${a}।`);
    }
  } else {
    x = /^□ ([+−×]) (.+)$/u.exec(lhs);
    if (!x) return undefined;
    const a = x[2]!;
    if (x[1] === "+") {
      source = `${wrapC} − ${a}`;
      rule = tri(`Move ${a} to the other side: □ = ${c} − ${a}.`, `${a} को दूसरी ओर ले जाइए: □ = ${c} − ${a}।`, `${a} ਨੂੰ ਦੂਜੇ ਪਾਸੇ ਲੈ ਜਾਓ: □ = ${c} − ${a}।`);
    } else if (x[1] === "−") {
      source = `${wrapC} + ${a}`;
      rule = tri(`Add ${a} back: □ = ${c} + ${a}.`, `${a} वापस जोड़िए: □ = ${c} + ${a}।`, `${a} ਵਾਪਸ ਜੋੜੋ: □ = ${c} + ${a}।`);
    } else {
      source = `${wrapC} ÷ ${a}`;
      rule = tri(`Divide both sides by ${a}: □ = ${c} ÷ ${a}.`, `दोनों ओर ${a} से भाग दीजिए: □ = ${c} ÷ ${a}।`, `ਦੋਵੇਂ ਪਾਸੇ ${a} ਨਾਲ ਭਾਗ ਕਰੋ: □ = ${c} ÷ ${a}।`);
    }
  }
  const worked = evaluateMixed(source);
  if (!worked || !sameAnswer(worked.value.v, answer)) return undefined;
  const lines = emptyLines();
  pushTri(lines, rule);
  addAll(lines, worked.lines);
  const check = `${lhs.replace("□", answer.trim())} = ${c}`;
  const checkNode = parseExpression(lhs.replace("□", answer.trim().startsWith("-") ? `(${answer.trim()})` : answer.trim()));
  if (!checkNode || !eq(valueOf(checkNode), cv)) return undefined;
  pushTri(lines, tri(`Check: ${check}.`, `जाँच: ${check}।`, `ਜਾਂਚ: ${check}।`));
  pushTri(lines, answerLine(answer));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-049: missing percentage                                          */
/* ------------------------------------------------------------------ */

function ql049(stem: string, answer: string): TriLines | undefined {
  const m = /^Find the percentage represented by □: (.+) = (\d+(?:\.\d+)?)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const lhs = m[1]!.trim();
  const c = m[2]!;
  const cv = parseRationalText(c)!;
  const block = /□% of (\(\d+ [+−] \d+\)|\d+)/u.exec(lhs);
  if (!block) return undefined;
  const baseText = block[1]!;
  const baseNode = parseExpression(baseText);
  if (!baseNode) return undefined;
  const base = valueOf(baseNode);
  const rest = lhs.replace(block[0], "P");
  const N = block[0].replace(" of ", " × ");
  let part: Rational;
  let isolate: Tri | undefined;
  let k: RegExpExecArray | null;
  if (rest === "P") {
    part = cv;
  } else if ((k = /^(\d+(?:\.\d+)?) − P$/u.exec(rest))) {
    part = subtractRational(parseRationalText(k[1]!)!, cv);
    isolate = tri(`${block[0]} = ${k[1]} − ${c} = ${showDecimal(part)}.`, `${N} = ${k[1]} − ${c} = ${showDecimal(part)}।`, `${N} = ${k[1]} − ${c} = ${showDecimal(part)}।`);
  } else if ((k = /^(\d+(?:\.\d+)?) \+ P$/u.exec(rest))) {
    part = subtractRational(cv, parseRationalText(k[1]!)!);
    isolate = tri(`${block[0]} = ${c} − ${k[1]} = ${showDecimal(part)}.`, `${N} = ${c} − ${k[1]} = ${showDecimal(part)}।`, `${N} = ${c} − ${k[1]} = ${showDecimal(part)}।`);
  } else if ((k = /^P − (\d+(?:\.\d+)?)$/u.exec(rest))) {
    part = addR(cv, parseRationalText(k[1]!)!);
    isolate = tri(`${block[0]} = ${c} + ${k[1]} = ${showDecimal(part)}.`, `${N} = ${c} + ${k[1]} = ${showDecimal(part)}।`, `${N} = ${c} + ${k[1]} = ${showDecimal(part)}।`);
  } else if ((k = /^P \+ (\d+(?:\.\d+)?)$/u.exec(rest))) {
    part = subtractRational(cv, parseRationalText(k[1]!)!);
    isolate = tri(`${block[0]} = ${c} − ${k[1]} = ${showDecimal(part)}.`, `${N} = ${c} − ${k[1]} = ${showDecimal(part)}।`, `${N} = ${c} − ${k[1]} = ${showDecimal(part)}।`);
  } else {
    return undefined;
  }
  const fraction = divideRational(part, base);
  const pct = multiplyRational(fraction, R(100n));
  const target = parseRationalText(answer);
  if (!target || !eq(target, fraction)) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    `First find how much ${block[0]} must be, then divide by ${baseText} and turn the result into a percentage.`,
    `पहले निकालिए कि ${N} कितना होना चाहिए, फिर ${baseText} से भाग देकर परिणाम को प्रतिशत में बदलिए।`,
    `ਪਹਿਲਾਂ ਕੱਢੋ ਕਿ ${N} ਕਿੰਨਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਫਿਰ ${baseText} ਨਾਲ ਭਾਗ ਕਰਕੇ ਨਤੀਜੇ ਨੂੰ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਬਦਲੋ।`,
  ));
  if (baseText.startsWith("(")) {
    const b = `${baseText.slice(1, -1)} = ${fmt(base)}`;
    pushTri(lines, tri(`In the bracket: ${b}.`, `कोष्ठक में: ${b}।`, `ਬਰੈਕਟ ਵਿੱਚ: ${b}।`));
  }
  if (isolate) pushTri(lines, isolate);
  const raw = `${showDecimal(part)}/${fmt(base)}`;
  const frac = fmt(fraction) === raw ? raw : `${raw} = ${fmt(fraction)}`;
  const pctLine = `${fmt(fraction)} × 100% = ${showDecimal(pct)}%`;
  pushTri(lines, tri(
    `□% = ${frac}, and ${pctLine}.`,
    `□% = ${frac}, और ${pctLine}।`,
    `□% = ${frac}, ਅਤੇ ${pctLine}।`,
  ));
  pushTri(lines, answerLine(answer));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-050: compare A and B                                             */
/* ------------------------------------------------------------------ */

function relation(a: Rational, b: Rational) {
  const d = subtractRational(a, b).numerator;
  return d > 0n ? "A > B" : d < 0n ? "A < B" : "A = B";
}

function ql050(stem: string, answer: string): TriLines | undefined {
  const symbolic = /^A = (\d+\/\d+) of [a-z] and B = (\d+(?:\.\d+)?%) of [a-z], where/u.exec(stem.trim());
  const lines = emptyLines();
  if (symbolic) {
    if (answer.trim() !== "Cannot be determined") return undefined;
    const f = symbolic[1]!;
    const p = symbolic[2]!;
    const same = eq(parseRationalText(f)!, parseRationalText(p)!);
    pushTri(lines, same
      ? tri(
        `${f} and ${p} are the same fraction, but A takes it of one number and B takes it of a different unknown number.`,
        `${f} और ${p} एक ही भिन्न हैं, पर A एक संख्या का यह भाग है और B किसी दूसरी अज्ञात संख्या का।`,
        `${f} ਅਤੇ ${p} ਇੱਕੋ ਭਿੰਨ ਹਨ, ਪਰ A ਇੱਕ ਸੰਖਿਆ ਦਾ ਇਹ ਹਿੱਸਾ ਹੈ ਅਤੇ B ਕਿਸੇ ਹੋਰ ਅਣਜਾਣ ਸੰਖਿਆ ਦਾ।`,
      )
      : tri(
        `${f} and ${p} are applied to two different unknown numbers.`,
        `${f} और ${p} दो अलग अज्ञात संख्याओं पर लगे हैं।`,
        `${f} ਅਤੇ ${p} ਦੋ ਵੱਖਰੀਆਂ ਅਣਜਾਣ ਸੰਖਿਆਵਾਂ ਉੱਤੇ ਲੱਗੇ ਹਨ।`,
      ));
    pushTri(lines, tri(
      "Those two numbers can be anything positive, so A can be bigger, smaller or equal to B. No fixed relation follows.",
      "वे दोनों संख्याएँ कोई भी धनात्मक संख्या हो सकती हैं, इसलिए A, B से बड़ा, छोटा या बराबर कुछ भी हो सकता है। कोई निश्चित संबंध नहीं बनता।",
      "ਉਹ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਕੋਈ ਵੀ ਧਨਾਤਮਕ ਸੰਖਿਆ ਹੋ ਸਕਦੀਆਂ ਹਨ, ਇਸ ਲਈ A, B ਤੋਂ ਵੱਡਾ, ਛੋਟਾ ਜਾਂ ਬਰਾਬਰ ਕੁਝ ਵੀ ਹੋ ਸਕਦਾ ਹੈ। ਕੋਈ ਪੱਕਾ ਸੰਬੰਧ ਨਹੀਂ ਬਣਦਾ।",
    ));
    pushTri(lines, tri(
      `Answer: ${answer.trim()}.`,
      "अतः उत्तर: निर्धारित नहीं किया जा सकता।",
      "ਇਸ ਲਈ ਉੱਤਰ: ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।",
    ));
    return lines;
  }
  const m = /^A = (.+?); B = (.+?)\. Which relation is correct\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const a = evaluateMixed(m[1]!);
  const b = evaluateMixed(m[2]!);
  if (!a || !b) return undefined;
  const rel = relation(a.value.v, b.value.v);
  if (rel !== answer.trim()) return undefined;
  const f = /^(\d+\/\d+) × \d+$/u.exec(m[1]!)?.[1];
  const p = /^(\d+(?:\.\d+)?%) of/u.exec(m[2]!)?.[1];
  if (f && p && eq(parseRationalText(f)!, parseRationalText(p)!)) {
    pushTri(lines, tri(
      `${f} = ${p}, so both start from the same part of the same number. Only the extra term can make a difference.`,
      `${f} = ${p}, इसलिए दोनों एक ही संख्या का एक ही भाग लेते हैं। अंतर केवल अतिरिक्त पद से आ सकता है।`,
      `${f} = ${p}, ਇਸ ਲਈ ਦੋਵੇਂ ਇੱਕੋ ਸੰਖਿਆ ਦਾ ਇੱਕੋ ਹਿੱਸਾ ਲੈਂਦੇ ਹਨ। ਫ਼ਰਕ ਸਿਰਫ਼ ਵਾਧੂ ਪਦ ਨਾਲ ਆ ਸਕਦਾ ਹੈ।`,
    ));
  }
  for (const lang of LANGS) {
    lines[lang].push(...a.lines[lang].map((line) => `A: ${line}`));
    lines[lang].push(...b.lines[lang].map((line) => `B: ${line}`));
  }
  const av = a.value.text;
  const bv = b.value.text;
  pushTri(lines, tri(
    `A = ${av} and B = ${bv}, so ${rel}.`,
    `A = ${av} और B = ${bv}, इसलिए ${rel}।`,
    `A = ${av} ਅਤੇ B = ${bv}, ਇਸ ਲਈ ${rel}।`,
  ));
  pushTri(lines, answerLine(answer));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-051: placing the decimal point                                   */
/* ------------------------------------------------------------------ */

function ql051(stem: string, answer: string): TriLines | undefined {
  const m = /^Ignoring decimal points, (\d+) × (\d+) = (\d+)\. .*?(\d+\.\d+|\d+) × (\d+\.\d+|\d+)[?.]$/u.exec(stem.trim());
  if (!m) return undefined;
  const [, p, q, prod, x, y] = m as unknown as [string, string, string, string, string, string];
  if (BigInt(p) * BigInt(q) !== BigInt(prod)) return undefined;
  const dx = x.includes(".") ? x.split(".")[1]!.length : 0;
  const dy = y.includes(".") ? y.split(".")[1]!.length : 0;
  const k = dx + dy;
  const value = multiplyRational(parseRationalText(x)!, parseRationalText(y)!);
  if (!sameAnswer(value, answer)) return undefined;
  const placed = R(BigInt(prod), 10n ** BigInt(k));
  if (!eq(placed, value)) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    `${x} has ${dx} decimal place${dx === 1 ? "" : "s"} and ${y} has ${dy}, so the product has ${dx} + ${dy} = ${k} decimal places.`,
    `${x} में ${dx} दशमलव स्थान हैं और ${y} में ${dy}, इसलिए गुणनफल में ${dx} + ${dy} = ${k} दशमलव स्थान होंगे।`,
    `${x} ਵਿੱਚ ${dx} ਦਸ਼ਮਲਵ ਸਥਾਨ ਹਨ ਅਤੇ ${y} ਵਿੱਚ ${dy}, ਇਸ ਲਈ ਗੁਣਨਫਲ ਵਿੱਚ ${dx} + ${dy} = ${k} ਦਸ਼ਮਲਵ ਸਥਾਨ ਹੋਣਗੇ।`,
  ));
  const digits = prod.padStart(k + 1, "0");
  const raw = `${digits.slice(0, digits.length - k)}.${digits.slice(digits.length - k)}`;
  const dec = toDecimal(value)!;
  const shown = raw === dec ? raw : `${raw} = ${dec}`;
  pushTri(lines, tri(
    `Count ${k} places from the right in ${prod}: ${shown}.`,
    `${prod} में दाईं ओर से ${k} स्थान गिनिए: ${shown}।`,
    `${prod} ਵਿੱਚ ਸੱਜੇ ਪਾਸਿਓਂ ${k} ਸਥਾਨ ਗਿਣੋ: ${shown}।`,
  ));
  pushTri(lines, answerLine(answer));
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-052: first wrong step                                            */
/* ------------------------------------------------------------------ */

function valueOfText(text: string): Rational | undefined {
  const node = parseExpression(text.trim());
  if (!node) return undefined;
  try { return valueOf(node); } catch { return undefined; }
}

function ql052(stem: string, answer: string): TriLines | undefined {
  const steps = [...stem.matchAll(/^Step (\d+): (.+) = (.+)$/gmu)].map((s) => ({ k: Number(s[1]), left: s[2]!.trim(), right: s[3]!.trim() }));
  if (steps.length < 2) return undefined;
  const lines = emptyLines();
  const original = valueOfText(steps[0]!.left);
  if (!original) return undefined;
  pushTri(lines, tri(
    "Check each equality in turn. The first one where the two sides are not equal is the error.",
    "हर समानता को क्रम से जाँचिए। जहाँ पहली बार दोनों पक्ष बराबर नहीं हैं, वही गलती है।",
    "ਹਰ ਸਮਾਨਤਾ ਨੂੰ ਕ੍ਰਮ ਨਾਲ ਜਾਂਚੋ। ਜਿੱਥੇ ਪਹਿਲੀ ਵਾਰ ਦੋਵੇਂ ਪਾਸੇ ਬਰਾਬਰ ਨਹੀਂ ਹਨ, ਉਹੀ ਗਲਤੀ ਹੈ।",
  ));
  let wrong: number | undefined;
  for (const step of steps) {
    const right = valueOfText(step.right);
    const left = valueOfText(step.left);
    if (!right || !left) return undefined;
    const ok = eq(left, original) && eq(right, original);
    const truth = /\./u.test(step.right) ? showDecimal(original) : fmt(original);
    if (!ok) {
      wrong = step.k;
      const lt = step.left.split(" + ");
      const rt = step.right.split(" + ");
      const badTerm = lt.length === 2 && rt.length === 2 && eq(left, original)
        ? [0, 1].find((i) => {
          const x = valueOfText(lt[i]!);
          const y = valueOfText(rt[i]!);
          return x && y && !eq(x, y);
        })
        : undefined;
      if (badTerm !== undefined) {
        const term = lt[badTerm]!;
        const correct = fmt(valueOfText(term)!);
        pushTri(lines, tri(
          `Step ${step.k}: ${term} = ${correct}, not ${rt[badTerm]}. This is the first wrong step.`,
          `चरण ${step.k}: ${term} = ${correct}, ${rt[badTerm]} नहीं। यही पहला गलत चरण है।`,
          `ਕਦਮ ${step.k}: ${term} = ${correct}, ${rt[badTerm]} ਨਹੀਂ। ਇਹੀ ਪਹਿਲਾ ਗਲਤ ਕਦਮ ਹੈ।`,
        ));
        break;
      }
      const why = eq(left, original)
        ? tri(
          `Step ${step.k}: ${step.left} = ${truth}, not ${step.right}. This is the first wrong step.`,
          `चरण ${step.k}: ${step.left} = ${truth}, ${step.right} नहीं। यही पहला गलत चरण है।`,
          `ਕਦਮ ${step.k}: ${step.left} = ${truth}, ${step.right} ਨਹੀਂ। ਇਹੀ ਪਹਿਲਾ ਗਲਤ ਕਦਮ ਹੈ।`,
        )
        : tri(
          `Step ${step.k}: ${step.left} does not equal the starting value ${fmt(original)}. This is the first wrong step.`,
          `चरण ${step.k}: ${step.left} शुरुआती मान ${fmt(original)} के बराबर नहीं है। यही पहला गलत चरण है।`,
          `ਕਦਮ ${step.k}: ${step.left} ਸ਼ੁਰੂਆਤੀ ਮੁੱਲ ${fmt(original)} ਦੇ ਬਰਾਬਰ ਨਹੀਂ ਹੈ। ਇਹੀ ਪਹਿਲਾ ਗਲਤ ਕਦਮ ਹੈ।`,
        );
      pushTri(lines, why);
      break;
    }
    pushTri(lines, tri(
      `Step ${step.k}: ${step.left} = ${step.right} is correct (both equal ${fmt(original)}).`,
      `चरण ${step.k}: ${step.left} = ${step.right} सही है (दोनों ${fmt(original)} के बराबर)।`,
      `ਕਦਮ ${step.k}: ${step.left} = ${step.right} ਸਹੀ ਹੈ (ਦੋਵੇਂ ${fmt(original)} ਦੇ ਬਰਾਬਰ)।`,
    ));
  }
  if (wrong === undefined) {
    if (answer.trim() !== "No error") return undefined;
    pushTri(lines, tri(`Answer: No error.`, "अतः उत्तर: कोई त्रुटि नहीं।", "ਇਸ ਲਈ ਉੱਤਰ: ਕੋਈ ਗਲਤੀ ਨਹੀਂ।"));
    return lines;
  }
  if (`Step ${wrong}` !== answer.trim()) return undefined;
  pushTri(lines, tri(`Answer: Step ${wrong}.`, `अतः उत्तर चरण ${wrong} है।`, `ਇਸ ਲਈ ਉੱਤਰ ਕਦਮ ${wrong} ਹੈ।`));
  return lines;
}

export function buildSapCp003NativeLines(qlId: string, stem: string, answer: string): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  if (n < 34 || n > 52) return undefined;
  try {
    if (n === 37) return ql037(stem, answer);
    if (n === 48) return ql048(stem, answer);
    if (n === 49) return ql049(stem, answer);
    if (n === 50) return ql050(stem, answer);
    if (n === 51) return ql051(stem, answer);
    if (n === 52) return ql052(stem, answer);
    return evaluateLines(n, stem, answer);
  } catch {
    return undefined;
  }
}
