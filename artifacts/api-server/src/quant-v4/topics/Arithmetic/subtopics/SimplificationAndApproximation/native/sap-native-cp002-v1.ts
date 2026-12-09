/**
 * SAP-CP-002 (fractions, QL-017..033): worked steps in en/hi/pa built from the
 * fractions shown in the stem. Returns undefined when the stem cannot be read
 * or the worked value does not match the frozen answer.
 */
import { addRational, divideRational, multiplyRational, subtractRational, type Rational } from "../shared/exact-rational";
import {
  R,
  additiveChain,
  answerLine,
  emptyLines,
  eq,
  evaluateExpressionText,
  fmt,
  isInt,
  lcm,
  parseExpression,
  parseRationalText,
  pushTri,
  tri,
  valueOf,
  type ExprNode,
  type Tri,
  type TriLines,
} from "./sap-exact-stepper-v1";

const EVALUATE_FRAMES: readonly RegExp[] = [
  /^What is the exact value of (.+)\? Give the answer in lowest terms\.?$/u,
  /^Simplify the following expression and give the answer in lowest terms: (.+?)\.?$/u,
  /^Evaluate (.+) using the correct fraction operations\.?$/u,
  /^Find the simplified value of the following fraction expression: (.+?)\.?$/u,
];

export function extractCp002Expression(stem: string): string | undefined {
  for (const frame of EVALUATE_FRAMES) {
    const m = frame.exec(stem.trim());
    if (m) return m[1]!.trim();
  }
  return undefined;
}

function opener(qlId: string, node: ExprNode, value: Rational): Tri | undefined {
  const n = Number(qlId.slice(-3));
  if (n === 17 && node.k === "bin" && (node.op === "+" || node.op === "-")) {
    const a = valueOf(node.l);
    const b = valueOf(node.r);
    const L = lcm(a.denominator, b.denominator);
    const verbEn = node.op === "+" ? "add" : "subtract";
    const verbHi = node.op === "+" ? "जोड़िए" : "घटाइए";
    const verbPa = node.op === "+" ? "ਜੋੜੋ" : "ਘਟਾਓ";
    if (a.denominator === b.denominator) {
      return tri(
        `Both fractions already have denominator ${a.denominator}, so just ${verbEn} the numerators.`,
        `दोनों भिन्नों का हर पहले से ${a.denominator} है, इसलिए केवल अंशों को ${verbHi}।`,
        `ਦੋਵਾਂ ਭਿੰਨਾਂ ਦਾ ਹਰ ਪਹਿਲਾਂ ਹੀ ${a.denominator} ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਅੰਸ਼ਾਂ ਨੂੰ ${verbPa}।`,
      );
    }
    return tri(
      `The denominators ${a.denominator} and ${b.denominator} are different, so write both fractions over their LCM ${L}, then ${verbEn} the numerators.`,
      `हर ${a.denominator} और ${b.denominator} अलग हैं, इसलिए दोनों भिन्नों को ल.स.प. ${L} वाले हर में बदलिए, फिर अंशों को ${verbHi}।`,
      `ਹਰ ${a.denominator} ਅਤੇ ${b.denominator} ਵੱਖਰੇ ਹਨ, ਇਸ ਲਈ ਦੋਵਾਂ ਭਿੰਨਾਂ ਨੂੰ ਲ.ਸ.ਵ. ${L} ਵਾਲੇ ਹਰ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ਅੰਸ਼ਾਂ ਨੂੰ ${verbPa}।`,
    );
  }
  if (n === 18) {
    return tri(
      "When multiplying fractions, first cancel any factor shared by a numerator and a denominator; the numbers stay small.",
      "भिन्नों का गुणा करते समय पहले किसी अंश और किसी हर के उभयनिष्ठ गुणनखंड काटिए; इससे संख्याएँ छोटी रहती हैं।",
      "ਭਿੰਨਾਂ ਦਾ ਗੁਣਾ ਕਰਦੇ ਸਮੇਂ ਪਹਿਲਾਂ ਕਿਸੇ ਅੰਸ਼ ਅਤੇ ਕਿਸੇ ਹਰ ਦੇ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਕੱਟੋ; ਇਸ ਨਾਲ ਸੰਖਿਆਵਾਂ ਛੋਟੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ।",
    );
  }
  if (n === 19 && node.k === "bin" && node.op === "÷") {
    const b = valueOf(node.r);
    if (b.numerator === 0n) return undefined;
    const shown = fmt(b);
    const flipped = fmt(R(b.denominator * (b.numerator < 0n ? -1n : 1n), b.numerator < 0n ? -b.numerator : b.numerator));
    return tri(
      `Dividing by ${shown} is the same as multiplying by its reciprocal ${flipped}.`,
      `${shown} से भाग देना उसके व्युत्क्रम ${flipped} से गुणा करने के बराबर है।`,
      `${shown} ਨਾਲ ਭਾਗ ਕਰਨਾ ਉਸ ਦੇ ਉਲਟ ${flipped} ਨਾਲ ਗੁਣਾ ਕਰਨ ਦੇ ਬਰਾਬਰ ਹੈ।`,
    );
  }
  if (n === 20 && node.k === "bin" && node.op === "+" && node.r.k === "bin" && node.r.op === "×") {
    return tri(
      `BODMAS: do the multiplication ${fmt(valueOf(node.r.l))} × ${fmt(valueOf(node.r.r))} first, then add ${fmt(valueOf(node.l))}.`,
      `संक्रियाओं के क्रम के अनुसार पहले ${fmt(valueOf(node.r.l))} × ${fmt(valueOf(node.r.r))} का गुणा कीजिए, फिर ${fmt(valueOf(node.l))} जोड़िए।`,
      `ਕਿਰਿਆਵਾਂ ਦੇ ਕ੍ਰਮ ਅਨੁਸਾਰ ਪਹਿਲਾਂ ${fmt(valueOf(node.r.l))} × ${fmt(valueOf(node.r.r))} ਦਾ ਗੁਣਾ ਕਰੋ, ਫਿਰ ${fmt(valueOf(node.l))} ਜੋੜੋ।`,
    );
  }
  if (n === 21) {
    return tri(
      "Change each mixed number to an improper fraction first, then work with a common denominator.",
      "पहले हर मिश्र भिन्न को विषम भिन्न में बदलिए, फिर समान हर लेकर हल कीजिए।",
      "ਪਹਿਲਾਂ ਹਰ ਮਿਸ਼ਰਤ ਭਿੰਨ ਨੂੰ ਅਸ਼ੁੱਧ ਭਿੰਨ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ਸਾਂਝਾ ਹਰ ਲੈ ਕੇ ਹੱਲ ਕਰੋ।",
    );
  }
  if (n === 22 && node.k === "bin" && node.op === "of") {
    const f = fmt(valueOf(node.l));
    return tri(
      `"of" means multiply. Solve the bracket first, then take ${f} of the result.`,
      `"का" का अर्थ गुणा है। पहले कोष्ठक हल कीजिए, फिर परिणाम का ${f} लीजिए।`,
      `"ਦਾ" ਦਾ ਅਰਥ ਗੁਣਾ ਹੈ। ਪਹਿਲਾਂ ਬਰੈਕਟ ਹੱਲ ਕਰੋ, ਫਿਰ ਨਤੀਜੇ ਦਾ ${f} ਲਵੋ।`,
    );
  }
  if (n === 23) {
    return tri(
      "The long fraction bar groups everything above it and everything below it. Simplify the top and the bottom separately, then divide.",
      "लंबी भिन्न रेखा अपने ऊपर के पूरे भाग और नीचे के पूरे भाग को एक-एक समूह बनाती है। ऊपर और नीचे को अलग-अलग सरल कीजिए, फिर भाग दीजिए।",
      "ਲੰਮੀ ਭਿੰਨ ਰੇਖਾ ਆਪਣੇ ਉੱਪਰਲੇ ਪੂਰੇ ਹਿੱਸੇ ਅਤੇ ਹੇਠਲੇ ਪੂਰੇ ਹਿੱਸੇ ਨੂੰ ਇੱਕ-ਇੱਕ ਸਮੂਹ ਬਣਾਉਂਦੀ ਹੈ। ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਸਰਲ ਕਰੋ, ਫਿਰ ਭਾਗ ਕਰੋ।",
    );
  }
  if (n === 24) {
    let bracketValue: Rational | undefined;
    const findGroup = (x: ExprNode): void => {
      if (bracketValue) return;
      if (x.k === "grp") { bracketValue = valueOf(x.e); return; }
      if (x.k === "bin") { findGroup(x.l); findGroup(x.r); }
    };
    findGroup(node);
    if (bracketValue && bracketValue.numerator < 0n) {
      return tri(
        `Solve the bracket first. It comes out negative (${fmt(bracketValue)}), so keep the minus sign through the multiplication.`,
        `पहले कोष्ठक हल कीजिए। इसका मान ऋणात्मक (${fmt(bracketValue)}) आता है, इसलिए गुणा करते समय ऋण चिह्न बनाए रखिए।`,
        `ਪਹਿਲਾਂ ਬਰੈਕਟ ਹੱਲ ਕਰੋ। ਇਸ ਦਾ ਮੁੱਲ ਰਿਣਾਤਮਕ (${fmt(bracketValue)}) ਆਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਗੁਣਾ ਕਰਦੇ ਸਮੇਂ ਘਟਾਓ ਦਾ ਚਿੰਨ੍ਹ ਬਣਾਈ ਰੱਖੋ।`,
      );
    }
    return tri(
      "Solve the bracket first, multiply its value, and add the last fraction at the end.",
      "पहले कोष्ठक हल कीजिए, उसके मान का गुणा कीजिए और अंत में आखिरी भिन्न जोड़िए।",
      "ਪਹਿਲਾਂ ਬਰੈਕਟ ਹੱਲ ਕਰੋ, ਉਸ ਦੇ ਮੁੱਲ ਦਾ ਗੁਣਾ ਕਰੋ ਅਤੇ ਅੰਤ ਵਿੱਚ ਆਖ਼ਰੀ ਭਿੰਨ ਜੋੜੋ।",
    );
  }
  if (n === 26) {
    return tri(
      "1 over a bracket: add the fractions inside the bracket, then flip the result.",
      "1 बटा कोष्ठक: पहले कोष्ठक के अंदर की भिन्नें जोड़िए, फिर परिणाम को उलट दीजिए।",
      "1 ਬਟਾ ਬਰੈਕਟ: ਪਹਿਲਾਂ ਬਰੈਕਟ ਦੇ ਅੰਦਰ ਦੀਆਂ ਭਿੰਨਾਂ ਜੋੜੋ, ਫਿਰ ਨਤੀਜੇ ਨੂੰ ਉਲਟਾ ਦਿਓ।",
    );
  }
  if (n === 27) {
    return tri(
      "Find the total inside the bracket, then take it away from 1 whole.",
      "पहले कोष्ठक के अंदर का योग निकालिए, फिर उसे 1 पूर्ण में से घटाइए।",
      "ਪਹਿਲਾਂ ਬਰੈਕਟ ਦੇ ਅੰਦਰ ਦਾ ਜੋੜ ਕੱਢੋ, ਫਿਰ ਉਸ ਨੂੰ 1 ਪੂਰੇ ਵਿੱਚੋਂ ਘਟਾਓ।",
    );
  }
  if (n === 28) {
    return tri(
      "Continued fraction: start from the bottom-most fraction and work upward, flipping at every \"1 over\".",
      "सतत भिन्न: सबसे नीचे वाली भिन्न से शुरू करके ऊपर की ओर हल कीजिए और हर \"1 बटा\" पर मान उलटिए।",
      "ਲਗਾਤਾਰ ਭਿੰਨ: ਸਭ ਤੋਂ ਹੇਠਲੀ ਭਿੰਨ ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ ਉੱਪਰ ਵੱਲ ਹੱਲ ਕਰੋ ਅਤੇ ਹਰ \"1 ਬਟਾ\" ਉੱਤੇ ਮੁੱਲ ਉਲਟਾਓ।",
    );
  }
  void value;
  return undefined;
}

/** QL-025: (x + y) × (x − y) = x² − y². */
function conjugateLines(node: ExprNode): TriLines | undefined {
  if (node.k !== "bin" || node.op !== "×" || node.l.k !== "grp" || node.r.k !== "grp") return undefined;
  const left = node.l.e;
  const right = node.r.e;
  if (left.k !== "bin" || right.k !== "bin" || left.op !== "+" || right.op !== "-") return undefined;
  const a = valueOf(left.l);
  const b = valueOf(left.r);
  if (!eq(a, valueOf(right.l)) || !eq(b, valueOf(right.r))) return undefined;
  const a2 = multiplyRational(a, a);
  const b2 = multiplyRational(b, b);
  const lines = emptyLines();
  pushTri(lines, tri(
    `Shortcut: (x + y) × (x − y) = x² − y², with x = ${fmt(a)} and y = ${fmt(b)}.`,
    `शॉर्टकट सूत्र: (x + y) × (x − y) = x² − y², यहाँ x = ${fmt(a)} और y = ${fmt(b)}।`,
    `ਛੋਟਾ ਤਰੀਕਾ: (x + y) × (x − y) = x² − y², ਇੱਥੇ x = ${fmt(a)} ਅਤੇ y = ${fmt(b)}।`,
  ));
  pushTri(lines, tri(
    `x² = ${fmt(a)} × ${fmt(a)} = ${fmt(a2)} and y² = ${fmt(b)} × ${fmt(b)} = ${fmt(b2)}.`,
    `x² = ${fmt(a)} × ${fmt(a)} = ${fmt(a2)} और y² = ${fmt(b)} × ${fmt(b)} = ${fmt(b2)}।`,
    `x² = ${fmt(a)} × ${fmt(a)} = ${fmt(a2)} ਅਤੇ y² = ${fmt(b)} × ${fmt(b)} = ${fmt(b2)}।`,
  ));
  const { chain, lcm: L } = additiveChain(a2, b2, "-");
  pushTri(lines, L
    ? tri(`Subtract using the LCM ${L}: ${chain}.`, `ल.स.प. ${L} लेकर घटाइए: ${chain}।`, `ਲ.ਸ.ਵ. ${L} ਲੈ ਕੇ ਘਟਾਓ: ${chain}।`)
    : tri(`Subtract: ${chain}.`, `घटाइए: ${chain}।`, `ਘਟਾਓ: ${chain}।`));
  return lines;
}

function evaluateType(qlId: string, stem: string, answer: string): TriLines | undefined {
  const expression = extractCp002Expression(stem);
  if (!expression) return undefined;
  const worked = evaluateExpressionText(expression);
  const target = parseRationalText(answer);
  if (!worked || !target || !eq(worked.value, target)) return undefined;
  const lines = emptyLines();
  if (qlId === "SAP-QL-025") {
    const conj = conjugateLines(worked.node);
    if (!conj) return undefined;
    for (const lang of ["en", "hi", "pa"] as const) lines[lang].push(...conj[lang]);
  } else {
    const first = opener(qlId, worked.node, worked.value);
    if (first) pushTri(lines, first);
    for (const lang of ["en", "hi", "pa"] as const) lines[lang].push(...worked.lines[lang]);
  }
  pushTri(lines, answerLine(answer));
  return lines;
}

/** QL-029: missing numerator or denominator in X + Y = Z. */
function missingPartLines(stem: string, answer: string): TriLines | undefined {
  const m = /(\d+|□)\/(\d+|□) \+ (\d+\/\d+|\d+) = (-?\d+(?:\/\d+)?)\s*$/u.exec(stem.trim());
  if (!m) return undefined;
  const known = parseRationalText(m[3]!);
  const total = parseRationalText(m[4]!);
  if (!known || !total) return undefined;
  const target = subtractRational(total, known);
  const { chain } = additiveChain(total, known, "-", m[4], m[3]);
  const lines = emptyLines();
  const blankTop = m[1] === "□";
  const fixed = BigInt(blankTop ? m[2]! : m[1]!);
  let blank: Rational;
  if (blankTop) {
    blank = multiplyRational(target, R(fixed));
    if (!isInt(blank)) return undefined;
  } else {
    if (target.numerator === 0n) return undefined;
    blank = divideRational(R(fixed), target);
    if (!isInt(blank)) return undefined;
  }
  if (!eq(blank, parseRationalText(answer) ?? R(-999999))) return undefined;
  const blankFrac = blankTop ? `□/${fixed}` : `${fixed}/□`;
  pushTri(lines, tri(
    `Move ${m[3]} to the other side: ${blankFrac} = ${m[4]} − ${m[3]}.`,
    `${m[3]} को दूसरी ओर ले जाइए: ${blankFrac} = ${m[4]} − ${m[3]}।`,
    `${m[3]} ਨੂੰ ਦੂਜੇ ਪਾਸੇ ਲੈ ਜਾਓ: ${blankFrac} = ${m[4]} − ${m[3]}।`,
  ));
  pushTri(lines, tri(`${chain}.`, `${chain}।`, `${chain}।`));
  if (blankTop) {
    const scaled = `${fmt(blank)}/${fixed}`;
    pushTri(lines, tri(
      `Write ${fmt(target)} with denominator ${fixed}: ${fmt(target)} = ${scaled}, so □ = ${fmt(blank)}.`,
      `${fmt(target)} को हर ${fixed} वाली भिन्न में लिखिए: ${fmt(target)} = ${scaled}, इसलिए □ = ${fmt(blank)}।`,
      `${fmt(target)} ਨੂੰ ਹਰ ${fixed} ਵਾਲੀ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ: ${fmt(target)} = ${scaled}, ਇਸ ਲਈ □ = ${fmt(blank)}।`,
    ));
  } else {
    pushTri(lines, tri(
      `${fixed}/□ = ${fmt(target)}, so □ = ${fixed} ÷ ${fmt(target, true)} = ${fmt(blank)}.`,
      `${fixed}/□ = ${fmt(target)}, इसलिए □ = ${fixed} ÷ ${fmt(target, true)} = ${fmt(blank)}।`,
      `${fixed}/□ = ${fmt(target)}, ਇਸ ਲਈ □ = ${fixed} ÷ ${fmt(target, true)} = ${fmt(blank)}।`,
    ));
  }
  const checkFrac = blankTop ? `${fmt(blank)}/${fixed}` : `${fixed}/${fmt(blank)}`;
  pushTri(lines, tri(
    `Check: ${checkFrac} + ${m[3]} = ${m[4]}.`,
    `जाँच: ${checkFrac} + ${m[3]} = ${m[4]}।`,
    `ਜਾਂਚ: ${checkFrac} + ${m[3]} = ${m[4]}।`,
  ));
  pushTri(lines, answerLine(answer));
  return lines;
}

/** QL-030: a + □ = c or a − □ = c. */
function missingOperandLines(stem: string, answer: string): TriLines | undefined {
  const m = /(\d+\/\d+|\d+) ([+−-]) □ = (-?\d+(?:\/\d+)?)\s*$/u.exec(stem.trim());
  if (!m) return undefined;
  const a = parseRationalText(m[1]!);
  const c = parseRationalText(m[3]!);
  if (!a || !c) return undefined;
  const plus = m[2] === "+";
  const { chain, result } = plus ? additiveChain(c, a, "-", m[3], m[1]) : additiveChain(a, c, "-", m[1], m[3]);
  if (!eq(result, parseRationalText(answer) ?? R(-999999))) return undefined;
  const shownC = fmt(c);
  const lines = emptyLines();
  if (plus) {
    pushTri(lines, tri(
      `□ is added to ${m[1]}, so undo it by subtracting: □ = ${shownC} − ${m[1]}.`,
      `□ को ${m[1]} में जोड़ा गया है, इसलिए उल्टा करके घटाइए: □ = ${shownC} − ${m[1]}।`,
      `□ ਨੂੰ ${m[1]} ਵਿੱਚ ਜੋੜਿਆ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਉਲਟਾ ਕਰਕੇ ਘਟਾਓ: □ = ${shownC} − ${m[1]}।`,
    ));
  } else {
    pushTri(lines, tri(
      `□ is taken away from ${m[1]}, so □ = ${m[1]} − ${fmt(c, true)} (not the other way round).`,
      `□ को ${m[1]} में से घटाया गया है, इसलिए □ = ${m[1]} − ${fmt(c, true)} (उल्टा नहीं)।`,
      `□ ਨੂੰ ${m[1]} ਵਿੱਚੋਂ ਘਟਾਇਆ ਗਿਆ ਹੈ, ਇਸ ਲਈ □ = ${m[1]} − ${fmt(c, true)} (ਉਲਟ ਨਹੀਂ)।`,
    ));
  }
  pushTri(lines, tri(`${chain}.`, `${chain}।`, `${chain}।`));
  const check = `${m[1]} ${plus ? "+" : "−"} ${fmt(result, true)} = ${shownC}`;
  pushTri(lines, tri(`Check: ${check}.`, `जाँच: ${check}।`, `ਜਾਂਚ: ${check}।`));
  pushTri(lines, answerLine(answer));
  return lines;
}

function relationOf(a: Rational, b: Rational) {
  const d = subtractRational(a, b).numerator;
  return d > 0n ? ">" : d < 0n ? "<" : "=";
}

/** QL-031: A = p + q; B = x + y − y. */
function compareLines(stem: string, answer: string): TriLines | undefined {
  const m = /^A = (.+?); B = (.+?)\. Choose the correct relation between A and B\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const aWork = evaluateExpressionText(m[1]!);
  const bNode = parseExpression(m[2]!);
  if (!aWork || !bNode) return undefined;
  const bValue = valueOf(bNode);
  const rel = relationOf(aWork.value, bValue);
  if (rel !== answer.trim()) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    "Simplify A and B separately, then compare them over one common denominator.",
    "A और B को अलग-अलग सरल कीजिए, फिर एक ही हर पर लाकर तुलना कीजिए।",
    "A ਅਤੇ B ਨੂੰ ਵੱਖ-ਵੱਖ ਸਰਲ ਕਰੋ, ਫਿਰ ਇੱਕੋ ਹਰ ਉੱਤੇ ਲਿਆ ਕੇ ਤੁਲਨਾ ਕਰੋ।",
  ));
  for (const lang of ["en", "hi", "pa"] as const) {
    lines[lang].push(...aWork.lines[lang].map((line) => `A: ${line}`));
  }
  const cancel = /^(.+) \+ (\d+\/\d+) − (\d+\/\d+)$/u.exec(m[2]!.trim());
  if (cancel && cancel[2] === cancel[3]) {
    pushTri(lines, tri(
      `B: + ${cancel[2]} and − ${cancel[3]} cancel each other, so B = ${cancel[1]}.`,
      `B: + ${cancel[2]} और − ${cancel[3]} एक-दूसरे को काट देते हैं, इसलिए B = ${cancel[1]}।`,
      `B: + ${cancel[2]} ਅਤੇ − ${cancel[3]} ਇੱਕ-ਦੂਜੇ ਨੂੰ ਕੱਟ ਦਿੰਦੇ ਹਨ, ਇਸ ਲਈ B = ${cancel[1]}।`,
    ));
  } else {
    pushTri(lines, tri(`B = ${fmt(bValue)}.`, `B = ${fmt(bValue)}।`, `B = ${fmt(bValue)}।`));
  }
  const L = lcm(aWork.value.denominator, bValue.denominator);
  const an = aWork.value.numerator * (L / aWork.value.denominator);
  const bn = bValue.numerator * (L / bValue.denominator);
  const cmp = `A = ${an}/${L}, B = ${bn}/${L}`;
  pushTri(lines, tri(
    `Over the common denominator ${L}: ${cmp}. Since ${an} ${rel} ${bn}, A ${rel} B.`,
    `समान हर ${L} पर: ${cmp}। क्योंकि ${an} ${rel} ${bn}, इसलिए A ${rel} B।`,
    `ਸਾਂਝੇ ਹਰ ${L} ਉੱਤੇ: ${cmp}। ਕਿਉਂਕਿ ${an} ${rel} ${bn}, ਇਸ ਲਈ A ${rel} B।`,
  ));
  pushTri(lines, answerLine(answer));
  return lines;
}

/** QL-032: evaluate and pick the lowest-terms option. */
function reducedOptionLines(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = /^(?:Evaluate (.+) and select the equivalent fraction in lowest terms|Which option is the reduced value of (.+)\?|Select the fraction in lowest terms that is equal to (.+?)|Find the exact value of (.+) and choose its lowest-term form)\.?$/u.exec(stem.trim());
  const expression = m?.slice(1).find(Boolean);
  if (!expression) return undefined;
  const worked = evaluateExpressionText(expression);
  const target = parseRationalText(answer);
  if (!worked || !target || !eq(worked.value, target)) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    "Add first, then reduce until the numerator and denominator share no common factor.",
    "पहले जोड़िए, फिर तब तक सरल कीजिए जब तक अंश और हर में कोई उभयनिष्ठ गुणनखंड न बचे।",
    "ਪਹਿਲਾਂ ਜੋੜੋ, ਫਿਰ ਤਦ ਤੱਕ ਸਰਲ ਕਰੋ ਜਦ ਤੱਕ ਅੰਸ਼ ਅਤੇ ਹਰ ਵਿੱਚ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਾ ਬਚੇ।",
  ));
  for (const lang of ["en", "hi", "pa"] as const) lines[lang].push(...worked.lines[lang]);
  const unreduced = options.find((option) => {
    const value = parseRationalText(option);
    return option.trim() !== answer.trim() && value && eq(value, target);
  });
  if (unreduced) {
    pushTri(lines, tri(
      `${unreduced.trim()} has the same value but is not in lowest terms, so it is not the answer.`,
      `${unreduced.trim()} का मान बराबर है, पर वह न्यूनतम रूप में नहीं है, इसलिए वह उत्तर नहीं है।`,
      `${unreduced.trim()} ਦਾ ਮੁੱਲ ਬਰਾਬਰ ਹੈ, ਪਰ ਉਹ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਉਹ ਉੱਤਰ ਨਹੀਂ ਹੈ।`,
    ));
  }
  pushTri(lines, answerLine(answer));
  return lines;
}

function stepValue(text: string, previous: Rational | undefined): Rational | undefined {
  const body = text.trim().replace(/\.$/u, "");
  if (/^reduce the preceding fraction$/iu.test(body)) return previous;
  const bar = /^\((.+)\)\/(\d+)$/u.exec(body);
  const source = bar ? `⟦${bar[1]}⟧⁄⟦${bar[2]}⟧` : body;
  const node = parseExpression(source);
  if (!node) return undefined;
  try {
    return valueOf(node);
  } catch {
    return undefined;
  }
}

/** QL-033: first step that changes the value. */
function firstWrongStepLines(stem: string, answer: string): TriLines | undefined {
  const steps = [...stem.matchAll(/^Step (\d+): (.+)$/gmu)].map((m) => ({ k: Number(m[1]), text: m[2]!.trim() }));
  if (steps.length < 3) return undefined;
  const original = stepValue(steps[0]!.text, undefined);
  if (!original) return undefined;
  const correct = evaluateExpressionText(steps[0]!.text);
  if (!correct) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    `Work out the true value of ${steps[0]!.text} first, then check each step against it. The first step whose value changes is the error.`,
    `पहले ${steps[0]!.text} का सही मान निकालिए, फिर हर चरण को उससे मिलाइए। जिस पहले चरण में मान बदलता है, वही गलती है।`,
    `ਪਹਿਲਾਂ ${steps[0]!.text} ਦਾ ਸਹੀ ਮੁੱਲ ਕੱਢੋ, ਫਿਰ ਹਰ ਕਦਮ ਨੂੰ ਉਸ ਨਾਲ ਮਿਲਾਓ। ਜਿਸ ਪਹਿਲੇ ਕਦਮ ਵਿੱਚ ਮੁੱਲ ਬਦਲਦਾ ਹੈ, ਉਹੀ ਗਲਤੀ ਹੈ।`,
  ));
  for (const lang of ["en", "hi", "pa"] as const) lines[lang].push(...correct.lines[lang]);
  let previous: Rational | undefined = original;
  let wrongStep: number | undefined;
  for (const step of steps.slice(1)) {
    const value = stepValue(step.text, previous);
    if (!value) return undefined;
    const isReduce = /^reduce the preceding fraction\.?$/iu.test(step.text);
    if (!eq(value, original)) {
      wrongStep = step.k;
      const shown = isReduce ? fmt(value) : `${step.text} = ${fmt(value)}`;
      pushTri(lines, tri(
        `Step ${step.k}: ${shown}, which is not ${fmt(original)}. The value changes here, so Step ${step.k} is the first wrong step.`,
        `चरण ${step.k}: ${shown}, जो ${fmt(original)} नहीं है। मान यहीं बदलता है, इसलिए चरण ${step.k} पहला गलत चरण है।`,
        `ਕਦਮ ${step.k}: ${shown}, ਜੋ ${fmt(original)} ਨਹੀਂ ਹੈ। ਮੁੱਲ ਇੱਥੇ ਹੀ ਬਦਲਦਾ ਹੈ, ਇਸ ਲਈ ਕਦਮ ${step.k} ਪਹਿਲਾ ਗਲਤ ਕਦਮ ਹੈ।`,
      ));
      break;
    }
    const shown = isReduce ? `reducing keeps ${fmt(value)}` : `${step.text} = ${fmt(value)}`;
    pushTri(lines, tri(
      `Step ${step.k}: ${shown}, still correct.`,
      `चरण ${step.k}: ${isReduce ? `सरल करने पर भी ${fmt(value)} ही रहता है` : shown}, अभी तक सही।`,
      `ਕਦਮ ${step.k}: ${isReduce ? `ਸਰਲ ਕਰਨ ਉੱਤੇ ਵੀ ${fmt(value)} ਹੀ ਰਹਿੰਦਾ ਹੈ` : shown}, ਹੁਣ ਤੱਕ ਸਹੀ।`,
    ));
    previous = value;
  }
  if (wrongStep === undefined || `Step ${wrongStep}` !== answer.trim()) return undefined;
  pushTri(lines, tri(`Answer: Step ${wrongStep}.`, `अतः उत्तर चरण ${wrongStep} है।`, `ਇਸ ਲਈ ਉੱਤਰ ਕਦਮ ${wrongStep} ਹੈ।`));
  return lines;
}

export function buildSapCp002NativeLines(
  qlId: string,
  stem: string,
  answer: string,
  options: readonly string[],
): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  if (n < 17 || n > 33) return undefined;
  try {
    if (n <= 28) return evaluateType(qlId, stem, answer);
    if (n === 29) return missingPartLines(stem, answer);
    if (n === 30) return missingOperandLines(stem, answer);
    if (n === 31) return compareLines(stem, answer);
    if (n === 32) return reducedOptionLines(stem, answer, options);
    if (n === 33) return firstWrongStepLines(stem, answer);
  } catch {
    return undefined;
  }
  return undefined;
}

void addRational;
