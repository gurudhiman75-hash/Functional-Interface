// Algebra pack 3: native en/hi/pa step explanations that show the arithmetic
// the frozen text skipped ("Exact evaluation gives P(-5) = -116", "Solving
// gives x = -7", "Eliminate x by combining the two equations"). Each builder
// reads the numbers from the question, does every product, sum and division
// in exact fractions, and returns null unless it lands on the frozen answer,
// so the caller keeps the source text on any mismatch. Where it helps, a
// "Quick" exam shortcut or a "Watch out" trap line is added.

export type NativeLanguageV2 = "en" | "hi" | "pa";
type Built = { steps: string[]; stem?: string };

export const ALGEBRA_NATIVE_EXPLANATIONS_V2_AUTHORITY =
  "ALGEBRA-NATIVE-STEP-EXPLANATIONS-V2-SHOWN-ARITHMETIC-SELF-CHECKED" as const;

function t(language: NativeLanguageV2, en: string, hi: string, pa: string): string {
  return language === "hi" ? hi : language === "pa" ? pa : en;
}

// ---------- exact fractions ----------
type Q = { n: number; d: number };
function gcd(a: number, b: number): number {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}
function q(n: number, d = 1): Q {
  if (d === 0) throw new Error("zero denominator");
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  const out = { n: n / g, d: d / g };
  if (!Number.isSafeInteger(out.n) || !Number.isSafeInteger(out.d)) throw new Error("overflow");
  return out;
}
const add = (a: Q, b: Q) => q(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Q, b: Q) => q(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Q, b: Q) => q(a.n * b.n, a.d * b.d);
const div = (a: Q, b: Q) => q(a.n * b.d, a.d * b.n);
const neg = (a: Q) => q(-a.n, a.d);
const isZero = (a: Q) => a.n === 0;
const eq = (a: Q, b: Q) => a.n === b.n && a.d === b.d;
function qs(value: Q): string {
  return value.d === 1 ? String(value.n) : `${value.n}/${value.d}`;
}
// value in brackets when negative or a fraction, for products like 2 × (-5)
function pq(value: Q): string {
  return value.n < 0 || value.d !== 1 ? `(${qs(value)})` : qs(value);
}
function parseQ(text: string): Q | null {
  const match = text.replace(/\s+/g, "").match(/^\(?([+-]?\d+)(?:\/(\d+))?\)?$/);
  return match ? q(Number(match[1]), match[2] ? Number(match[2]) : 1) : null;
}
function canonicalQ(source: any): Q | null {
  if (!source || source.numerator === undefined) return null;
  const n = Number(source.numerator);
  const d = Number(source.denominator);
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) return null;
  return q(n, d);
}
// "a + b - c" from a list of signed values: 9 + (-250) → "-250 + 100 + 25 + 9" style
function sumText(values: readonly Q[]): string {
  return values.map((value, index) => {
    if (index === 0) return qs(value);
    return value.n < 0 ? `- ${qs(neg(value))}` : `+ ${qs(value)}`;
  }).join(" ");
}
const sumOf = (values: readonly Q[]) => values.reduce((total, value) => add(total, value), q(0));

// ---------- linear-expression parsing ----------
// Terms like "-3x", "+ y", "(-7/2)x", "7(x + 4)", "39/4", "-12".
type Linear = { coefficients: Record<string, Q>; constant: Q; bracket?: { k: Q; inner: string; expanded: string } };
function parseLinearSide(text: string, variables: readonly string[]): Linear | null {
  const out: Linear = { coefficients: Object.fromEntries(variables.map((name) => [name, q(0)])), constant: q(0) };
  let rest = text.trim();
  const bracket = rest.match(/^([+-]?\d+)\(([^()]+)\)/);
  if (bracket) {
    const k = q(Number(bracket[1]));
    const inner = parseLinearSide(bracket[2]!, variables);
    if (!inner || inner.bracket) return null;
    for (const name of variables) out.coefficients[name] = mul(k, inner.coefficients[name]!);
    out.constant = mul(k, inner.constant);
    out.bracket = { k, inner: bracket[2]!, expanded: linearText(out.coefficients, out.constant, variables) };
    rest = rest.slice(bracket[0].length).trim();
  }
  const compact = rest.replace(/\s+/g, "");
  if (compact === "") return out;
  const tokens = compact.match(/[+-]?(?:\([+-]?\d+\/\d+\)|\d+(?:\/\d+)?)?[a-z]?/g)?.filter(Boolean) ?? [];
  if (tokens.join("") !== compact) return null;
  for (const token of tokens) {
    const match = token.match(/^([+-]?)(\([+-]?\d+\/\d+\)|\d+(?:\/\d+)?)?([a-z]?)$/);
    if (!match) return null;
    const sign = match[1] === "-" ? -1 : 1;
    const magnitude = match[2] ? parseQ(match[2]) : q(1);
    if (!magnitude) return null;
    const value = mul(q(sign), magnitude);
    if (match[3]) {
      if (!variables.includes(match[3])) return null;
      out.coefficients[match[3]] = add(out.coefficients[match[3]]!, value);
    } else {
      if (!match[2]) return null;
      out.constant = add(out.constant, value);
    }
  }
  return out;
}
function termText(coefficient: Q, name: string, first: boolean): string {
  const magnitude = coefficient.n < 0 ? neg(coefficient) : coefficient;
  const body = magnitude.n === 1 && magnitude.d === 1 ? name : magnitude.d === 1 ? `${magnitude.n}${name}` : `(${qs(magnitude)})${name}`;
  if (first && coefficient.d !== 1) return `(${qs(coefficient)})${name}`;
  if (first) return coefficient.n < 0 ? `-${body}` : body;
  return coefficient.n < 0 ? ` - ${body}` : ` + ${body}`;
}
function linearText(coefficients: Record<string, Q>, constant: Q, variables: readonly string[]): string {
  let out = "";
  for (const name of variables) {
    const coefficient = coefficients[name]!;
    if (isZero(coefficient)) continue;
    out += termText(coefficient, name, out === "");
  }
  if (!isZero(constant) || out === "") {
    out += out === "" ? qs(constant) : constant.n < 0 ? ` - ${qs(neg(constant))}` : ` + ${qs(constant)}`;
  }
  return out;
}
function coefficientProduct(coefficient: Q, value: Q): string {
  return `${qs(coefficient)} × ${pq(value)}`;
}

// ---------- CP-001-003/004: value of an expression ----------
function substituteValue(stem: string, answer: any, language: NativeLanguageV2): Built | null {
  const given = [...stem.matchAll(/\b([xy]) = (-?\d+)/g)].map((match) => [match[1]!, q(Number(match[2]))] as const);
  const expressionText = stem.match(/Find(?: the value of)? (.+?)\.?$/)?.[1]
    ?? stem.match(/[।.]\s*(.+?) (?:का मान ज्ञात कीजिए|ज्ञात कीजिए|ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ|ਪਤਾ ਕਰੋ)/)?.[1];
  const expected = canonicalQ(answer?.value);
  if (!given.length || !expressionText || !expected) return null;
  const variables = given.map(([name]) => name);
  const expression = parseLinearSide(expressionText, variables);
  if (!expression || expression.bracket) return null;
  const values = Object.fromEntries(given);
  const parts: Q[] = [];
  const shown: string[] = [];
  for (const name of variables) {
    const coefficient = expression.coefficients[name]!;
    if (isZero(coefficient)) continue;
    const product = mul(coefficient, values[name]!);
    parts.push(product);
    shown.push(`${coefficientProduct(coefficient, values[name]!)} = ${qs(product)}`);
  }
  if (!isZero(expression.constant)) parts.push(expression.constant);
  const result = sumOf(parts);
  if (!eq(result, expected)) return null;
  const givenText = given.map(([name, value]) => `${name} = ${qs(value)}`).join(t(language, " and ", " और ", " ਅਤੇ "));
  const shownText = shown.join(t(language, " and ", " और ", " ਅਤੇ "));
  const steps = [
    t(language, `Put ${givenText} in ${expressionText}.`, `${expressionText} में ${givenText} रखें।`, `${expressionText} ਵਿੱਚ ${givenText} ਰੱਖੋ।`),
    t(language, `Multiply each term: ${shownText}.`, `हर पद का गुणा करें: ${shownText}।`, `ਹਰ ਪਦ ਦਾ ਗੁਣਾ ਕਰੋ: ${shownText}।`),
    t(language, `Add: ${sumText(parts)} = ${qs(result)}. Answer: ${qs(result)}.`, `जोड़ें: ${sumText(parts)} = ${qs(result)}। उत्तर: ${qs(result)}।`, `ਜੋੜੋ: ${sumText(parts)} = ${qs(result)}। ਉੱਤਰ: ${qs(result)}।`),
  ];
  const givenHi = given.map(([name, value]) => `${name} = ${qs(value)}`).join(" और ");
  const givenPa = given.map(([name, value]) => `${name} = ${qs(value)}`).join(" ਅਤੇ ");
  const stemOut = language === "en" ? undefined : t(language, "", `यदि ${givenHi} हो, तो ${expressionText} का मान ज्ञात कीजिए।`, `ਜੇ ${givenPa} ਹੋਵੇ, ਤਾਂ ${expressionText} ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`);
  if (given.some(([, value]) => value.n < 0)) {
    steps.push(t(language, "Watch out: keep a negative value in brackets, so a minus times a minus gives a plus.", "ध्यान दें: ऋणात्मक मान को कोष्ठक में रखें; ऋण × ऋण = धन।", "ਧਿਆਨ ਦਿਓ: ਰਿਣਾਤਮਕ ਮਾਨ ਨੂੰ ਬਰੈਕਟ ਵਿੱਚ ਰੱਖੋ; ਰਿਣ × ਰਿਣ = ਧਨ।"));
  }
  return { steps, stem: stemOut };
}

// ---------- CP-005-001/002/005/006: remainder and factor theorem ----------
function parseCubic(text: string): Q[] | null {
  const compact = text.replace(/\s+/g, "");
  const tokens = compact.match(/[+-]?\d*(?:x[³²]?)?/g)?.filter(Boolean) ?? [];
  if (tokens.join("") !== compact) return null;
  const coefficients = [q(0), q(0), q(0), q(0)]; // x³, x², x, constant
  for (const token of tokens) {
    const match = token.match(/^([+-]?)(\d*)(x[³²]?)?$/);
    if (!match) return null;
    const magnitude = match[2] ? Number(match[2]) : 1;
    if (!match[3] && !match[2]) return null;
    const value = q((match[1] === "-" ? -1 : 1) * magnitude);
    const index = match[3] === "x³" ? 0 : match[3] === "x²" ? 1 : match[3] === "x" ? 2 : 3;
    coefficients[index] = add(coefficients[index]!, value);
  }
  return coefficients;
}
function remainderTheorem(stem: string, answer: any, language: NativeLanguageV2, mode: "REMAINDER" | "FACTOR"): Built | null {
  const polyText = stem.match(/P\(x\) = ([^?]+?)(?: is divided| को | ਨੂੰ |\?| का गुणनखंड| ਦਾ ਗੁਣਨਖੰਡ)/)?.[1]?.trim();
  const divisorText = mode === "REMAINDER"
    ? stem.match(/divided by ([^.]+?)\.?$/)?.[1] ?? stem.match(/को (.+?) से भाग/)?.[1] ?? stem.match(/ਨੂੰ (.+?) ਨਾਲ ਭਾਗ/)?.[1]
    : stem.match(/^Is (.+?) a factor/)?.[1] ?? stem.match(/^(?:क्या|ਕੀ) (.+?),/)?.[1];
  if (!polyText || !divisorText) return null;
  const coefficients = parseCubic(polyText);
  const divisor = parseLinearSide(divisorText, ["x"]);
  if (!coefficients || !divisor || divisor.bracket || isZero(divisor.coefficients.x!)) return null;
  const a = divisor.coefficients.x!;
  const r = div(neg(divisor.constant), a);
  const powers = [mul(mul(r, r), r), mul(r, r), r, q(1)];
  const terms = coefficients.map((coefficient, index) => mul(coefficient, powers[index]!));
  const value = sumOf(terms);
  if (mode === "REMAINDER") {
    const expected = canonicalQ(answer?.value);
    if (!expected || !eq(expected, value)) return null;
  } else {
    if (answer?.kind !== "BOOLEAN" || Boolean(answer.value) !== isZero(value)) return null;
  }
  const P = `P(${qs(r)})`;
  const rootRaw = `${qs(neg(divisor.constant))}/${qs(a)}`;
  const rootLine = a.n === 1 && a.d === 1 || rootRaw === qs(r)
    ? t(language, `Set the divisor to zero: ${divisorText} = 0 gives x = ${qs(r)}.`, `भाजक को शून्य रखें: ${divisorText} = 0 से x = ${qs(r)}।`, `ਭਾਜਕ ਨੂੰ ਸਿਫ਼ਰ ਰੱਖੋ: ${divisorText} = 0 ਤੋਂ x = ${qs(r)}।`)
    : t(language, `Set the divisor to zero: ${divisorText} = 0 gives x = ${qs(neg(divisor.constant))}/${qs(a)} = ${qs(r)}.`, `भाजक को शून्य रखें: ${divisorText} = 0 से x = ${qs(neg(divisor.constant))}/${qs(a)} = ${qs(r)}।`, `ਭਾਜਕ ਨੂੰ ਸਿਫ਼ਰ ਰੱਖੋ: ${divisorText} = 0 ਤੋਂ x = ${qs(neg(divisor.constant))}/${qs(a)} = ${qs(r)}।`);
  const ruleLine = mode === "REMAINDER"
    ? t(language, `By the Remainder Theorem, the remainder is ${P}.`, `शेषफल प्रमेय से शेषफल ${P} है।`, `ਬਾਕੀ ਪ੍ਰਮੇਯ ਤੋਂ ਬਾਕੀ ${P} ਹੈ।`)
    : t(language, `By the Factor Theorem, ${divisorText} is a factor only if ${P} = 0.`, `गुणनखंड प्रमेय से ${divisorText} तभी गुणनखंड है जब ${P} = 0 हो।`, `ਗੁਣਨਖੰਡ ਪ੍ਰਮੇਯ ਤੋਂ ${divisorText} ਤਦ ਹੀ ਗੁਣਨਖੰਡ ਹੈ ਜਦੋਂ ${P} = 0 ਹੋਵੇ।`);
  const powerLine = t(language, `Powers: ${pq(r)}³ = ${qs(powers[0]!)} and ${pq(r)}² = ${qs(powers[1]!)}.`, `घात: ${pq(r)}³ = ${qs(powers[0]!)} और ${pq(r)}² = ${qs(powers[1]!)}।`, `ਘਾਤ: ${pq(r)}³ = ${qs(powers[0]!)} ਅਤੇ ${pq(r)}² = ${qs(powers[1]!)}।`);
  const shown: string[] = [];
  const parts: Q[] = [];
  coefficients.forEach((coefficient, index) => {
    if (isZero(coefficient)) return;
    parts.push(terms[index]!);
    if (index < 3) shown.push(`${qs(coefficient)} × ${pq(powers[index]!)} = ${qs(terms[index]!)}`);
  });
  const constant = coefficients[3]!;
  const termLine = t(
    language,
    `Term by term: ${shown.join(", ")}${isZero(constant) ? "" : `, and the constant is ${qs(constant)}`}.`,
    `हर पद अलग से: ${shown.join(", ")}${isZero(constant) ? "" : `, और अचर पद ${qs(constant)} है`}।`,
    `ਹਰ ਪਦ ਵੱਖਰਾ: ${shown.join(", ")}${isZero(constant) ? "" : `, ਅਤੇ ਅਚਲ ਪਦ ${qs(constant)} ਹੈ`}।`,
  );
  const sumLine = `${P} = ${sumText(parts)} = ${qs(value)}`;
  const conclusion = mode === "REMAINDER"
    ? t(language, `Add: ${sumLine}. Answer: the remainder is ${qs(value)}.`, `जोड़ें: ${sumLine}। उत्तर: शेषफल ${qs(value)} है।`, `ਜੋੜੋ: ${sumLine}। ਉੱਤਰ: ਬਾਕੀ ${qs(value)} ਹੈ।`)
    : isZero(value)
      ? t(language, `Add: ${sumLine}. Since ${P} = 0, ${divisorText} is a factor. Answer: Yes.`, `जोड़ें: ${sumLine}। ${P} = 0 है, इसलिए ${divisorText} गुणनखंड है। उत्तर: हाँ।`, `ਜੋੜੋ: ${sumLine}। ${P} = 0 ਹੈ, ਇਸ ਲਈ ${divisorText} ਗੁਣਨਖੰਡ ਹੈ। ਉੱਤਰ: ਹਾਂ।`)
      : t(language, `Add: ${sumLine}. Since ${P} ≠ 0, ${divisorText} is not a factor. Answer: No.`, `जोड़ें: ${sumLine}। ${P} ≠ 0 है, इसलिए ${divisorText} गुणनखंड नहीं है। उत्तर: नहीं।`, `ਜੋੜੋ: ${sumLine}। ${P} ≠ 0 ਹੈ, ਇਸ ਲਈ ${divisorText} ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ। ਉੱਤਰ: ਨਹੀਂ।`);
  const steps = [rootLine, ruleLine, powerLine, termLine, conclusion];
  if (!(a.n === 1 && a.d === 1)) {
    steps.push(t(language, `Watch out: for ${divisorText} use x = ${qs(r)}, not x = ${qs(neg(divisor.constant))}; divide by the coefficient of x.`, `ध्यान दें: ${divisorText} के लिए x = ${qs(r)} लें, x = ${qs(neg(divisor.constant))} नहीं; x के गुणांक से भाग दें।`, `ਧਿਆਨ ਦਿਓ: ${divisorText} ਲਈ x = ${qs(r)} ਲਓ, x = ${qs(neg(divisor.constant))} ਨਹੀਂ; x ਦੇ ਗੁਣਾਂਕ ਨਾਲ ਭਾਗ ਦਿਓ।`));
  } else if (r.n !== 0) {
    steps.push(t(language, `Watch out: the sign flips. For ${divisorText} put x = ${qs(r)}, not x = ${qs(neg(r))}.`, `ध्यान दें: चिह्न उलटता है। ${divisorText} के लिए x = ${qs(r)} रखें, x = ${qs(neg(r))} नहीं।`, `ਧਿਆਨ ਦਿਓ: ਚਿੰਨ੍ਹ ਉਲਟਦਾ ਹੈ। ${divisorText} ਲਈ x = ${qs(r)} ਰੱਖੋ, x = ${qs(neg(r))} ਨਹੀਂ।`));
  }
  const stemOut = language === "en" || mode === "FACTOR" || a.n === 1 && a.d === 1
    ? undefined
    : t(language, "", `P(x) = ${polyText} को ${divisorText} से भाग देने पर शेषफल ज्ञात कीजिए।`, `P(x) = ${polyText} ਨੂੰ ${divisorText} ਨਾਲ ਭਾਗ ਦੇਣ ਤੇ ਬਾਕੀ ਪਤਾ ਕਰੋ।`);
  return { steps, stem: stemOut };
}

// ---------- CP-006-001..004: linear equation in x ----------
function solveLinearEquation(stem: string, answer: any, language: NativeLanguageV2): Built | null {
  const equation = stem.match(/:\s*(.+?)\s*[.।]?$/)?.[1];
  const expected = canonicalQ(answer?.value);
  if (!equation || !expected) return null;
  const [leftText, rightText, extra] = equation.split(" = ");
  if (!leftText || !rightText || extra !== undefined) return null;
  const left = parseLinearSide(leftText, ["x"]);
  const right = parseLinearSide(rightText, ["x"]);
  if (!left || !right || right.bracket) return null;
  const A = sub(left.coefficients.x!, right.coefficients.x!);
  const B = sub(right.constant, left.constant);
  if (isZero(A)) return null;
  const x = div(B, A);
  if (!eq(x, expected)) return null;
  const steps: string[] = [];
  if (left.bracket) {
    steps.push(t(language, `Open the bracket: ${left.bracket.k.n}(${left.bracket.inner}) = ${left.bracket.expanded}.`, `कोष्ठक खोलें: ${left.bracket.k.n}(${left.bracket.inner}) = ${left.bracket.expanded}।`, `ਬਰੈਕਟ ਖੋਲ੍ਹੋ: ${left.bracket.k.n}(${left.bracket.inner}) = ${left.bracket.expanded}।`));
  }
  const La = left.coefficients.x!;
  const Ra = right.coefficients.x!;
  const ax = termText(A, "x", true);
  if (isZero(Ra) && isZero(left.constant)) {
    // already ax = b
  } else if (isZero(Ra)) {
    steps.push(t(
      language,
      `Move ${qs(left.constant)} to the right side (its sign changes): ${termText(La, "x", true)} = ${qs(right.constant)} ${left.constant.n < 0 ? "+" : "-"} ${qs(left.constant.n < 0 ? neg(left.constant) : left.constant)} = ${qs(B)}.`,
      `${qs(left.constant)} को दाईं ओर ले जाएँ (चिह्न बदलता है): ${termText(La, "x", true)} = ${qs(right.constant)} ${left.constant.n < 0 ? "+" : "-"} ${qs(left.constant.n < 0 ? neg(left.constant) : left.constant)} = ${qs(B)}।`,
      `${qs(left.constant)} ਨੂੰ ਸੱਜੇ ਪਾਸੇ ਲਿਜਾਓ (ਚਿੰਨ੍ਹ ਬਦਲਦਾ ਹੈ): ${termText(La, "x", true)} = ${qs(right.constant)} ${left.constant.n < 0 ? "+" : "-"} ${qs(left.constant.n < 0 ? neg(left.constant) : left.constant)} = ${qs(B)}।`,
    ));
  } else {
    steps.push(t(
      language,
      `Bring the x-terms to the left and the numbers to the right: ${termText(La, "x", true)}${termText(neg(Ra), "x", false)} = ${qs(right.constant)}${isZero(left.constant) ? "" : ` ${left.constant.n < 0 ? "+" : "-"} ${qs(left.constant.n < 0 ? neg(left.constant) : left.constant)}`}, so ${ax} = ${qs(B)}.`,
      `x वाले पद बाईं ओर और संख्याएँ दाईं ओर लाएँ: ${termText(La, "x", true)}${termText(neg(Ra), "x", false)} = ${qs(right.constant)}${isZero(left.constant) ? "" : ` ${left.constant.n < 0 ? "+" : "-"} ${qs(left.constant.n < 0 ? neg(left.constant) : left.constant)}`}, यानी ${ax} = ${qs(B)}।`,
      `x ਵਾਲੇ ਪਦ ਖੱਬੇ ਪਾਸੇ ਅਤੇ ਸੰਖਿਆਵਾਂ ਸੱਜੇ ਪਾਸੇ ਲਿਆਓ: ${termText(La, "x", true)}${termText(neg(Ra), "x", false)} = ${qs(right.constant)}${isZero(left.constant) ? "" : ` ${left.constant.n < 0 ? "+" : "-"} ${qs(left.constant.n < 0 ? neg(left.constant) : left.constant)}`}, ਯਾਨੀ ${ax} = ${qs(B)}।`,
    ));
  }
  steps.push(A.d === 1
    ? t(language, `Divide both sides by ${qs(A)}: x = ${qs(B)} ÷ ${pq(A)} = ${qs(x)}.`, `दोनों पक्षों को ${qs(A)} से भाग दें: x = ${qs(B)} ÷ ${pq(A)} = ${qs(x)}।`, `ਦੋਵੇਂ ਪਾਸਿਆਂ ਨੂੰ ${qs(A)} ਨਾਲ ਭਾਗ ਦਿਓ: x = ${qs(B)} ÷ ${pq(A)} = ${qs(x)}।`)
    : t(language, `Multiply both sides by ${qs(div(q(1), A))}, the reciprocal of ${qs(A)}: x = ${pq(B)} × ${pq(div(q(1), A))} = ${qs(x)}.`, `दोनों पक्षों को ${qs(A)} के व्युत्क्रम ${qs(div(q(1), A))} से गुणा करें: x = ${pq(B)} × ${pq(div(q(1), A))} = ${qs(x)}।`, `ਦੋਵੇਂ ਪਾਸਿਆਂ ਨੂੰ ${qs(A)} ਦੇ ਉਲਟਕ੍ਰਮ ${qs(div(q(1), A))} ਨਾਲ ਗੁਣਾ ਕਰੋ: x = ${pq(B)} × ${pq(div(q(1), A))} = ${qs(x)}।`));
  const leftValue = add(mul(La, x), left.constant);
  const rightValue = add(mul(Ra, x), right.constant);
  if (!eq(leftValue, rightValue)) return null;
  steps.push(t(
    language,
    `Check: with x = ${qs(x)}, both sides equal ${qs(leftValue)}. Answer: x = ${qs(x)}.`,
    `जाँच: x = ${qs(x)} रखने पर दोनों पक्ष ${qs(leftValue)} हैं। उत्तर: x = ${qs(x)}।`,
    `ਜਾਂਚ: x = ${qs(x)} ਰੱਖਣ ਤੇ ਦੋਵੇਂ ਪਾਸੇ ${qs(leftValue)} ਹਨ। ਉੱਤਰ: x = ${qs(x)}।`,
  ));
  return { steps };
}

// ---------- CP-006-007: (k ± m)x ± c = d with x given ----------
function parameterFromRoot(stem: string, answer: any, language: NativeLanguageV2): Built | null {
  const x0 = parseQ(stem.match(/x = (-?\d+)/)?.[1] ?? "");
  const match = stem.match(/\(k ([+-]) (\d+)\)x(?: ([+-]) (\d+))? = (-?\d+)/);
  const expected = canonicalQ(answer?.value);
  if (!x0 || !match || !expected || isZero(x0)) return null;
  const m = q((match[1] === "-" ? -1 : 1) * Number(match[2]));
  const c = match[3] ? q((match[3] === "-" ? -1 : 1) * Number(match[4])) : q(0);
  const d = q(Number(match[5]));
  const product = sub(d, c);
  const inner = div(product, x0);
  const k = sub(inner, m);
  if (!eq(k, expected)) return null;
  const bracket = `(k ${match[1]} ${match[2]})`;
  const steps = [
    t(language, `Put x = ${qs(x0)}: ${bracket} × ${pq(x0)}${isZero(c) ? "" : ` ${match[3]} ${match[4]}`} = ${qs(d)}.`, `x = ${qs(x0)} रखें: ${bracket} × ${pq(x0)}${isZero(c) ? "" : ` ${match[3]} ${match[4]}`} = ${qs(d)}।`, `x = ${qs(x0)} ਰੱਖੋ: ${bracket} × ${pq(x0)}${isZero(c) ? "" : ` ${match[3]} ${match[4]}`} = ${qs(d)}।`),
  ];
  if (!isZero(c)) {
    steps.push(t(language, `Move ${qs(c)} across: ${bracket} × ${pq(x0)} = ${qs(d)} ${c.n < 0 ? "+" : "-"} ${qs(c.n < 0 ? neg(c) : c)} = ${qs(product)}.`, `${qs(c)} को दूसरी ओर ले जाएँ: ${bracket} × ${pq(x0)} = ${qs(d)} ${c.n < 0 ? "+" : "-"} ${qs(c.n < 0 ? neg(c) : c)} = ${qs(product)}।`, `${qs(c)} ਨੂੰ ਦੂਜੇ ਪਾਸੇ ਲਿਜਾਓ: ${bracket} × ${pq(x0)} = ${qs(d)} ${c.n < 0 ? "+" : "-"} ${qs(c.n < 0 ? neg(c) : c)} = ${qs(product)}।`));
  }
  steps.push(t(language, `Divide by ${qs(x0)}: ${bracket.slice(1, -1)} = ${qs(product)} ÷ ${pq(x0)} = ${qs(inner)}.`, `${qs(x0)} से भाग दें: ${bracket.slice(1, -1)} = ${qs(product)} ÷ ${pq(x0)} = ${qs(inner)}।`, `${qs(x0)} ਨਾਲ ਭਾਗ ਦਿਓ: ${bracket.slice(1, -1)} = ${qs(product)} ÷ ${pq(x0)} = ${qs(inner)}।`));
  steps.push(t(language, `So k = ${qs(inner)} ${m.n < 0 ? "+" : "-"} ${qs(m.n < 0 ? neg(m) : m)} = ${qs(k)}. Answer: k = ${qs(k)}.`, `इसलिए k = ${qs(inner)} ${m.n < 0 ? "+" : "-"} ${qs(m.n < 0 ? neg(m) : m)} = ${qs(k)}। उत्तर: k = ${qs(k)}।`, `ਇਸ ਲਈ k = ${qs(inner)} ${m.n < 0 ? "+" : "-"} ${qs(m.n < 0 ? neg(m) : m)} = ${qs(k)}। ਉੱਤਰ: k = ${qs(k)}।`));
  return { steps };
}

// ---------- CP-007-001..004: two linear equations ----------
type Eq2 = { a: Q; b: Q; c: Q; text: string };
function parseEquation2(text: string): Eq2 | null {
  const [leftText, rightText] = text.split(" = ");
  if (!leftText || !rightText) return null;
  const left = parseLinearSide(leftText, ["x", "y"]);
  const right = parseQ(rightText);
  if (!left || left.bracket || !right || !isZero(left.constant)) return null;
  return { a: left.coefficients.x!, b: left.coefficients.y!, c: right, text };
}
function scaledText(equation: Eq2, factor: Q): string {
  return `${linearText({ x: mul(equation.a, factor), y: mul(equation.b, factor) }, q(0), ["x", "y"])} = ${qs(mul(equation.c, factor))}`;
}
function linearSystem(stem: string, answer: any, language: NativeLanguageV2, target: "PAIR" | "SUM" | "DIFF" | "X"): Built | null {
  const match = stem.match(/^(.+? = -?\d+) (?:and|और|ਅਤੇ) (.+? = -?\d+)[.।]/);
  if (!match) return null;
  const e1 = parseEquation2(match[1]!);
  const e2 = parseEquation2(match[2]!);
  if (!e1 || !e2 || e1.a.d !== 1 || e2.a.d !== 1 || (isZero(e1.a) && isZero(e2.a))) return null;
  const steps: string[] = [];
  const one = (value: Q) => value.n === 1 && value.d === 1;
  let y: Q;
  // The equation used to find x after y is known.
  let back: Eq2;
  let check: Eq2;
  if (isZero(e1.a) || isZero(e2.a)) {
    const yOnly = isZero(e1.a) ? e1 : e2;
    back = isZero(e1.a) ? e2 : e1;
    check = yOnly;
    if (isZero(yOnly.b)) return null;
    y = div(yOnly.c, yOnly.b);
    steps.push(t(
      language,
      `${yOnly.text} has no x, so y = ${qs(yOnly.c)} ÷ ${pq(yOnly.b)} = ${qs(y)}.`,
      `${yOnly.text} में x नहीं है, इसलिए y = ${qs(yOnly.c)} ÷ ${pq(yOnly.b)} = ${qs(y)}।`,
      `${yOnly.text} ਵਿੱਚ x ਨਹੀਂ ਹੈ, ਇਸ ਲਈ y = ${qs(yOnly.c)} ÷ ${pq(yOnly.b)} = ${qs(y)}।`,
    ));
  } else {
    back = e1;
    check = e2;
    // Multiply (1) by |a2|/g and (2) by |a1|/g, then add or subtract to remove x.
    const g = gcd(e1.a.n, e2.a.n);
    const m1 = q(Math.abs(e2.a.n) / g);
    const m2 = q(Math.abs(e1.a.n) / g);
    const sameSign = Math.sign(e1.a.n) === Math.sign(e2.a.n);
    const combine = (u: Q, v: Q) => sameSign ? sub(u, v) : add(u, v);
    const yCoefficient = combine(mul(e1.b, m1), mul(e2.b, m2));
    const yConstant = combine(mul(e1.c, m1), mul(e2.c, m2));
    if (isZero(yCoefficient)) return null;
    y = div(yConstant, yCoefficient);
    if (!one(m1) || !one(m2)) {
      const parts: string[] = [];
      if (!one(m1)) parts.push(`(1) × ${qs(m1)}: ${scaledText(e1, m1)}`);
      if (!one(m2)) parts.push(`(2) × ${qs(m2)}: ${scaledText(e2, m2)}`);
      steps.push(t(language, `Make the x-coefficients match. ${parts.join("; ")}.`, `x के गुणांक बराबर करें। ${parts.join("; ")}।`, `x ਦੇ ਗੁਣਾਂਕ ਬਰਾਬਰ ਕਰੋ। ${parts.join("; ")}।`));
    }
    const yTerm = termText(yCoefficient, "y", true);
    const yDivide = one(yCoefficient) ? "" : ` ÷ ${pq(yCoefficient)}`;
    steps.push(sameSign
      ? t(language, `Subtract the second from the first; x cancels: ${yTerm} = ${qs(yConstant)}, so y = ${qs(yConstant)}${yDivide} = ${qs(y)}.`, `पहले में से दूसरा घटाएँ; x कट जाता है: ${yTerm} = ${qs(yConstant)}, इसलिए y = ${qs(yConstant)}${yDivide} = ${qs(y)}।`, `ਪਹਿਲੇ ਵਿੱਚੋਂ ਦੂਜਾ ਘਟਾਓ; x ਕੱਟ ਜਾਂਦਾ ਹੈ: ${yTerm} = ${qs(yConstant)}, ਇਸ ਲਈ y = ${qs(yConstant)}${yDivide} = ${qs(y)}।`)
      : t(language, `Add the two; x cancels: ${yTerm} = ${qs(yConstant)}, so y = ${qs(yConstant)}${yDivide} = ${qs(y)}.`, `दोनों को जोड़ें; x कट जाता है: ${yTerm} = ${qs(yConstant)}, इसलिए y = ${qs(yConstant)}${yDivide} = ${qs(y)}।`, `ਦੋਵਾਂ ਨੂੰ ਜੋੜੋ; x ਕੱਟ ਜਾਂਦਾ ਹੈ: ${yTerm} = ${qs(yConstant)}, ਇਸ ਲਈ y = ${qs(yConstant)}${yDivide} = ${qs(y)}।`));
  }
  const ax = sub(back.c, mul(back.b, y));
  const x = div(ax, back.a);
  if (!eq(add(mul(e1.a, x), mul(e1.b, y)), e1.c) || !eq(add(mul(e2.a, x), mul(e2.b, y)), e2.c)) return null;
  const byTerm = mul(back.b, y);
  const xDivide = one(back.a) ? "" : one(neg(back.a)) ? `, so x = ${qs(x)}` : `, so x = ${qs(ax)} ÷ ${pq(back.a)} = ${qs(x)}`;
  const xDivideHi = one(back.a) ? "" : one(neg(back.a)) ? `, इसलिए x = ${qs(x)}` : `, इसलिए x = ${qs(ax)} ÷ ${pq(back.a)} = ${qs(x)}`;
  const xDividePa = one(back.a) ? "" : one(neg(back.a)) ? `, ਇਸ ਲਈ x = ${qs(x)}` : `, ਇਸ ਲਈ x = ${qs(ax)} ÷ ${pq(back.a)} = ${qs(x)}`;
  const moved = isZero(byTerm) ? qs(back.c) : `${qs(back.c)} ${byTerm.n < 0 ? "+" : "-"} ${qs(byTerm.n < 0 ? neg(byTerm) : byTerm)} = ${qs(ax)}`;
  steps.push(t(
    language,
    `Put y = ${qs(y)} in ${back.text}: ${termText(back.a, "x", true)} = ${moved}${xDivide}.`,
    `${back.text} में y = ${qs(y)} रखें: ${termText(back.a, "x", true)} = ${moved}${xDivideHi}।`,
    `${back.text} ਵਿੱਚ y = ${qs(y)} ਰੱਖੋ: ${termText(back.a, "x", true)} = ${moved}${xDividePa}।`,
  ));
  let result: Q | null = null;
  if (target === "PAIR") {
    const ex = canonicalQ(answer?.x);
    const ey = canonicalQ(answer?.y);
    if (!ex || !ey || !eq(ex, x) || !eq(ey, y)) return null;
  } else {
    result = target === "SUM" ? add(x, y) : target === "DIFF" ? sub(x, y) : x;
    const expected = canonicalQ(answer?.value);
    if (!expected || !eq(expected, result)) return null;
  }
  if (target === "PAIR") {
    steps.push(t(language, `Check in ${check.text}: both values fit. Answer: x = ${qs(x)}, y = ${qs(y)}.`, `${check.text} में जाँच करें: दोनों मान ठीक बैठते हैं। उत्तर: x = ${qs(x)}, y = ${qs(y)}।`, `${check.text} ਵਿੱਚ ਜਾਂਚ ਕਰੋ: ਦੋਵੇਂ ਮਾਨ ਠੀਕ ਬੈਠਦੇ ਹਨ। ਉੱਤਰ: x = ${qs(x)}, y = ${qs(y)}।`));
  } else if (target === "SUM") {
    steps.push(t(language, `So x + y = ${qs(x)} + ${pq(y)} = ${qs(result!)}. Answer: ${qs(result!)}.`, `इसलिए x + y = ${qs(x)} + ${pq(y)} = ${qs(result!)}। उत्तर: ${qs(result!)}।`, `ਇਸ ਲਈ x + y = ${qs(x)} + ${pq(y)} = ${qs(result!)}। ਉੱਤਰ: ${qs(result!)}।`));
  } else if (target === "DIFF") {
    steps.push(t(language, `So x - y = ${qs(x)} - ${pq(y)} = ${qs(result!)}. Answer: ${qs(result!)}.`, `इसलिए x - y = ${qs(x)} - ${pq(y)} = ${qs(result!)}। उत्तर: ${qs(result!)}।`, `ਇਸ ਲਈ x - y = ${qs(x)} - ${pq(y)} = ${qs(result!)}। ਉੱਤਰ: ${qs(result!)}।`));
  } else {
    steps.push(t(language, `Answer: x = ${qs(x)}.`, `उत्तर: x = ${qs(x)}।`, `ਉੱਤਰ: x = ${qs(x)}।`));
  }
  if (target === "PAIR") steps.push(t(language, "Quick: in the exam, check each option in both equations; only the right pair fits both.", "शॉर्टकट: परीक्षा में हर विकल्प को दोनों समीकरणों में रखकर देखें; सही युग्म दोनों में बैठता है।", "ਸ਼ਾਰਟਕੱਟ: ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਹਰ ਵਿਕਲਪ ਨੂੰ ਦੋਵੇਂ ਸਮੀਕਰਨਾਂ ਵਿੱਚ ਰੱਖ ਕੇ ਵੇਖੋ; ਸਹੀ ਜੋੜਾ ਦੋਵਾਂ ਵਿੱਚ ਠੀਕ ਬੈਠਦਾ ਹੈ।"));
  return { steps };
}

// ---------- CP-012-001/002: ax + b (<, ≤, >, ≥) 0 ----------
const FLIP: Record<string, string> = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
function linearInequality(stem: string, answer: any, language: NativeLanguageV2): Built | null {
  const match = stem.match(/(-?\d*)x ([+-]) (\d+) ([<>≤≥]) 0/);
  if (!match || answer?.kind !== "INTERVAL_SET" || !Array.isArray(answer.value) || answer.value.length !== 1) return null;
  const a = q(match[1] === "" ? 1 : match[1] === "-" ? -1 : Number(match[1]));
  const b = q((match[2] === "-" ? -1 : 1) * Number(match[3]));
  const op = match[4]!;
  const boundary = div(neg(b), a);
  const finalOp = a.n < 0 ? FLIP[op]! : op;
  const closed = finalOp === "≤" || finalOp === "≥";
  const interval = finalOp === "<" || finalOp === "≤"
    ? `(-∞, ${qs(boundary)}${closed ? "]" : ")"}`
    : `${closed ? "[" : "("}${qs(boundary)}, ∞)`;
  const part = answer.value[0];
  const lower = part.lower ? canonicalQ(part.lower) : null;
  const upper = part.upper ? canonicalQ(part.upper) : null;
  const ok = finalOp === "<" || finalOp === "≤"
    ? !part.lower && upper && eq(upper, boundary) && Boolean(part.upperClosed) === closed
    : !part.upper && lower && eq(lower, boundary) && Boolean(part.lowerClosed) === closed;
  if (!ok) return null;
  const ax = termText(a, "x", true);
  const steps = [
    t(language, `Move ${qs(b)} to the right side: ${ax} ${op} ${qs(neg(b))}.`, `${qs(b)} को दाईं ओर ले जाएँ: ${ax} ${op} ${qs(neg(b))}।`, `${qs(b)} ਨੂੰ ਸੱਜੇ ਪਾਸੇ ਲਿਜਾਓ: ${ax} ${op} ${qs(neg(b))}।`),
    a.n < 0
      ? t(language, `Divide by ${qs(a)}. It is negative, so the sign flips from ${op} to ${finalOp}: x ${finalOp} ${qs(neg(b))} ÷ ${pq(a)} = ${qs(boundary)}.`, `${qs(a)} से भाग दें। यह ऋणात्मक है, इसलिए चिह्न ${op} से ${finalOp} हो जाता है: x ${finalOp} ${qs(neg(b))} ÷ ${pq(a)} = ${qs(boundary)}।`, `${qs(a)} ਨਾਲ ਭਾਗ ਦਿਓ। ਇਹ ਰਿਣਾਤਮਕ ਹੈ, ਇਸ ਲਈ ਚਿੰਨ੍ਹ ${op} ਤੋਂ ${finalOp} ਹੋ ਜਾਂਦਾ ਹੈ: x ${finalOp} ${qs(neg(b))} ÷ ${pq(a)} = ${qs(boundary)}।`)
      : t(language, `Divide by ${qs(a)}. It is positive, so the sign stays ${op}: x ${finalOp} ${qs(neg(b))} ÷ ${qs(a)} = ${qs(boundary)}.`, `${qs(a)} से भाग दें। यह धनात्मक है, इसलिए चिह्न ${op} ही रहता है: x ${finalOp} ${qs(neg(b))} ÷ ${qs(a)} = ${qs(boundary)}।`, `${qs(a)} ਨਾਲ ਭਾਗ ਦਿਓ। ਇਹ ਧਨਾਤਮਕ ਹੈ, ਇਸ ਲਈ ਚਿੰਨ੍ਹ ${op} ਹੀ ਰਹਿੰਦਾ ਹੈ: x ${finalOp} ${qs(neg(b))} ÷ ${qs(a)} = ${qs(boundary)}।`),
    closed
      ? t(language, `The sign includes equality, so ${qs(boundary)} is included (square bracket). Answer: ${interval}.`, `चिह्न में बराबर भी शामिल है, इसलिए ${qs(boundary)} शामिल है (वर्ग कोष्ठक)। उत्तर: ${interval}।`, `ਚਿੰਨ੍ਹ ਵਿੱਚ ਬਰਾਬਰ ਵੀ ਸ਼ਾਮਲ ਹੈ, ਇਸ ਲਈ ${qs(boundary)} ਸ਼ਾਮਲ ਹੈ (ਵਰਗ ਬਰੈਕਟ)। ਉੱਤਰ: ${interval}।`)
      : t(language, `The sign is strict, so ${qs(boundary)} itself is left out (round bracket). Answer: ${interval}.`, `चिह्न सख़्त है, इसलिए ${qs(boundary)} स्वयं शामिल नहीं है (गोल कोष्ठक)। उत्तर: ${interval}।`, `ਚਿੰਨ੍ਹ ਸਖ਼ਤ ਹੈ, ਇਸ ਲਈ ${qs(boundary)} ਆਪ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ (ਗੋਲ ਬਰੈਕਟ)। ਉੱਤਰ: ${interval}।`),
  ];
  if (a.n < 0) {
    steps.push(t(language, "Watch out: forgetting to flip the sign after dividing by a negative number gives the opposite interval, which is a common wrong option.", "ध्यान दें: ऋणात्मक संख्या से भाग देकर चिह्न न उलटने पर उल्टा अंतराल मिलता है, जो एक आम गलत विकल्प है।", "ਧਿਆਨ ਦਿਓ: ਰਿਣਾਤਮਕ ਸੰਖਿਆ ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਚਿੰਨ੍ਹ ਨਾ ਉਲਟਾਉਣ ਤੇ ਉਲਟਾ ਅੰਤਰਾਲ ਮਿਲਦਾ ਹੈ, ਜੋ ਇੱਕ ਆਮ ਗਲਤ ਵਿਕਲਪ ਹੈ।"));
  }
  return { steps };
}

export function buildNativeAlgebraExplanationV2(input: {
  prototypeId: string;
  language: NativeLanguageV2;
  stem: string;
  canonicalAnswer: any;
}): Built | null {
  const { prototypeId, language, stem, canonicalAnswer: answer } = input;
  try {
    switch (prototypeId) {
      case "ALG-CP001-CAND-003":
      case "ALG-CP001-CAND-004": return substituteValue(stem, answer, language);
      case "ALG-CP005-CAND-001":
      case "ALG-CP005-CAND-002":
      case "ALG-CP005-CAND-005": return remainderTheorem(stem, answer, language, "REMAINDER");
      case "ALG-CP005-CAND-006": return remainderTheorem(stem, answer, language, "FACTOR");
      case "ALG-CP006-CAND-001":
      case "ALG-CP006-CAND-002":
      case "ALG-CP006-CAND-003":
      case "ALG-CP006-CAND-004": return solveLinearEquation(stem, answer, language);
      case "ALG-CP006-CAND-007": return parameterFromRoot(stem, answer, language);
      case "ALG-CP007-CAND-001": return linearSystem(stem, answer, language, "PAIR");
      case "ALG-CP007-CAND-002": return linearSystem(stem, answer, language, "SUM");
      case "ALG-CP007-CAND-003": return linearSystem(stem, answer, language, "DIFF");
      case "ALG-CP007-CAND-004": return linearSystem(stem, answer, language, "X");
      case "ALG-CP012-CAND-001":
      case "ALG-CP012-CAND-002": return linearInequality(stem, answer, language);
      default: return null;
    }
  } catch {
    return null;
  }
}

export const ALGEBRA_NATIVE_EXPLANATION_V2_PROTOTYPES = Object.freeze([
  "ALG-CP001-CAND-003", "ALG-CP001-CAND-004",
  "ALG-CP005-CAND-001", "ALG-CP005-CAND-002", "ALG-CP005-CAND-005", "ALG-CP005-CAND-006",
  "ALG-CP006-CAND-001", "ALG-CP006-CAND-002", "ALG-CP006-CAND-003", "ALG-CP006-CAND-004", "ALG-CP006-CAND-007",
  "ALG-CP007-CAND-001", "ALG-CP007-CAND-002", "ALG-CP007-CAND-003", "ALG-CP007-CAND-004",
  "ALG-CP012-CAND-001", "ALG-CP012-CAND-002",
] as const);
