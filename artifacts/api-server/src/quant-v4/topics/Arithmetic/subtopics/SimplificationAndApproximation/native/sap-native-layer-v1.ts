/**
 * SAP native layer v1 (exam-readiness pack 1).
 *
 * English side (called from the Question Studio adapter):
 *   - removes floating-point noise such as 1805074.0000000002 from stems/options;
 *   - repairs worked solutions whose later steps repeat one value (QL-015);
 *   - replaces CP-002 explanations with steps built from the shown fractions;
 *   - drops a duplicated conclusion line.
 * Hindi/Punjabi side (called from the localization runtime):
 *   - CP-002 explanations from the same builder, in natural hi/pa;
 *   - native stems for frames that leaked English or lost word order;
 *   - "।" instead of a Latin full stop at the end of hi/pa sentences.
 *
 * Every rewrite is self-checked against the frozen answer; on any mismatch the
 * existing text is kept.
 */
import { buildSapCp001NativeLines, localizeSapQl014Options } from "./sap-native-cp001-v1";
import { buildSapCp002NativeLines } from "./sap-native-cp002-v1";
import { buildSapCp003NativeLines } from "./sap-native-cp003-v1";
import { buildSapCp004NativeLines } from "./sap-native-cp004-v1";
import { buildSapCp005NativeLines } from "./sap-native-cp005-v1";
import { buildSapCp006NativeLines } from "./sap-native-cp006-v1";
import { buildSapCp007NativeLines } from "./sap-native-cp007-v1";
import { buildSapCp008NativeLines } from "./sap-native-cp008-v1";
import { SAP_CP009_NATIVE_QLS, buildSapCp009NativeLines } from "./sap-native-cp009-v1";
import { SAP_CP010_NATIVE_QLS, buildSapCp010NativeLines } from "./sap-native-cp010-v1";
import { SAP_CP011_012_NATIVE_QLS, buildSapCp011NativeLines } from "./sap-native-cp011-v1";
import {
  answerLine,
  evaluateWithSteps,
  emptyLines,
  eq,
  parseExpression,
  reduceOnce,
  renderNode,
  valueOf,
  type ExprNode,
  type SapLang,
} from "./sap-exact-stepper-v1";
import type { Rational } from "../shared/exact-rational";

export const SAP_NATIVE_LAYER_VERSION = "SAP-NATIVE-LAYER-V1" as const;

type Lines = readonly string[];

/* ------------------------------------------------------------------ */
/* Explanation builders                                                */
/* ------------------------------------------------------------------ */

export function buildSapNativeExplanationV1(
  qlId: string,
  stem: string,
  answer: string,
  options: Lines,
): Record<SapLang, string[]> | undefined {
  const n = Number(qlId.slice(-3));
  if (n >= 1 && n <= 16) return buildSapCp001NativeLines(qlId, stem, answer, options);
  if (n >= 17 && n <= 33) return buildSapCp002NativeLines(qlId, stem, answer, options);
  if (n >= 34 && n <= 52) return buildSapCp003NativeLines(qlId, stem, answer);
  if ((n >= 53 && n <= 71) || n === 183) return buildSapCp004NativeLines(qlId, stem, answer);
  if ((n >= 72 && n <= 91) || n === 184) return buildSapCp005NativeLines(qlId, stem, answer);
  if (n >= 92 && n <= 112) return buildSapCp006NativeLines(qlId, stem, answer);
  if ((n >= 113 && n <= 128) || n === 185) return buildSapCp007NativeLines(qlId, stem, answer, options);
  if (n >= 129 && n <= 146) return buildSapCp008NativeLines(qlId, stem, answer);
  if ((SAP_CP009_NATIVE_QLS as readonly number[]).includes(n)) return buildSapCp009NativeLines(qlId, stem, answer, options);
  if ((SAP_CP010_NATIVE_QLS as readonly number[]).includes(n)) return buildSapCp010NativeLines(qlId, stem, answer, options);
  if ((SAP_CP011_012_NATIVE_QLS as readonly number[]).includes(n)) return buildSapCp011NativeLines(qlId, stem, answer, options);
  return undefined;
}

/* ------------------------------------------------------------------ */
/* English repairs                                                     */
/* ------------------------------------------------------------------ */

const FLOAT_NOISE = /\d+\.\d*?(?:0{6,}|9{6,})\d{1,4}\b/gu;

/** 1805074.0000000002 -> 1805074, 180507.40000000002 -> 180507.4 */
export function sanitizeSapFloatText(value: string): string {
  return value.replace(FLOAT_NOISE, (match) => {
    const rounded = Number(Number(match).toFixed(6));
    return Number.isFinite(rounded) ? String(rounded) : match;
  });
}

export function sanitizeSapFloatPackage(stem: string, options: Lines, answer: string) {
  const next = {
    stem: sanitizeSapFloatText(stem),
    options: options.map(sanitizeSapFloatText),
    answer: sanitizeSapFloatText(answer),
  };
  if (new Set(next.options).size !== next.options.length) return { stem, options: [...options], answer };
  return next;
}


/**
 * QL-015: when a worked solution repeats the same final value on several
 * lines (e.g. "Step 2: 210 / Step 3: 210 / Step 4: 210"), continue the
 * student's working one operation per line instead. The first wrong step and
 * the answer stay exactly the same.
 */
export function repairSapRepeatedWorking(qlId: string, stem: string, answer: string): string {
  if (qlId !== "SAP-QL-015") return stem;
  const lines = stem.split("\n");
  const stepIdx = lines.map((line, index) => (/^Step \d+: /u.test(line) ? index : -1)).filter((i) => i >= 0);
  if (stepIdx.length < 3) return stem;
  const bodies = stepIdx.map((i) => lines[i]!.replace(/^Step \d+: /u, "").trim());
  const repeated = bodies.some((body, i) => i > 0 && body === bodies[i - 1]);
  if (!repeated) return stem;
  const headerExpr = /(?:simplifies|solution of|used for|solution for) (.+?)(?: as shown below)?:\s*$/u.exec(lines[0]!)?.[1];
  const original = headerExpr ? parseExpression(headerExpr) : undefined;
  if (!original) return stem;
  const trueValue = valueOf(original);
  // keep the lines up to (and including) the first line of each repeated run
  const kept: string[] = [];
  for (let i = 0; i < bodies.length; i += 1) {
    if (i > 0 && bodies[i] === bodies[i - 1]) break;
    kept.push(bodies[i]!);
  }
  // rebuild from the last expression line that still has an operation in it
  let anchor = kept.length - 1;
  while (anchor > 0 && /^-?\d+(?:\.\d+)?$/u.test(kept[anchor]!.replace(/[−]/gu, "-"))) anchor -= 1;
  let current = parseExpression(kept[anchor]!);
  if (!current) return stem;
  const rebuilt = kept.slice(0, anchor + 1);
  while (rebuilt.length < bodies.length) {
    const next = reduceOnce(current);
    if (!next) break;
    current = next;
    rebuilt.push(renderNode(current).replace(/^\((.*)\)$/u, "$1"));
  }
  if (rebuilt.length !== bodies.length) return stem;
  // the first step whose value differs from the original must stay the same step
  const firstWrong = (list: string[]) => {
    for (let i = 0; i < list.length; i += 1) {
      const node = parseExpression(list[i]!);
      if (!node) return -1;
      if (!eq(valueOf(node), trueValue)) return i + 1;
    }
    return 0;
  };
  const before = firstWrong(bodies);
  const after = firstWrong(rebuilt);
  if (before <= 0 || before !== after || `Step ${after}` !== answer.trim()) return stem;
  if (new Set(rebuilt).size !== rebuilt.length) return stem;
  const out = [...lines];
  stepIdx.forEach((lineIndex, k) => {
    out[lineIndex] = `Step ${k + 1}: ${rebuilt[k]}`;
  });
  return out.join("\n");
}

function conclusionCore(line: string) {
  return line.trim().replace(/\.$/u, "");
}

const LEAD = /^(?:Therefore|Hence|So|Answer)[,:]?\s*(?:the\s+(?:required\s+|correct\s+|exact\s+)?(?:answer|value|choice|exact value)\s+is\s+)?/iu;

/**
 * Two adjacent conclusion lines that say the same thing: drop the first.
 * "Therefore ? = 11² = 121." followed by "Therefore, the answer is 121.":
 * keep the working but start it with "So".
 */
export function dropDuplicateConclusion(lines: Lines, answer: string): string[] {
  const shownAnswer = answer.trim();
  const out: string[] = [];
  const isConclusion = (line: string) => /^(?:Therefore|Hence|So|Answer|The equivalent|The correct)\b/u.test(line.trim());
  const endsWithAnswer = (line: string) => !!shownAnswer && conclusionCore(line).endsWith(shownAnswer);
  for (let i = 0; i < lines.length; i += 1) {
    const current = lines[i]!;
    const next = lines[i + 1];
    if (next !== undefined && isConclusion(current) && isConclusion(next) && endsWithAnswer(current) && endsWithAnswer(next)) {
      const a = conclusionCore(current).replace(LEAD, "");
      const b = conclusionCore(next).replace(LEAD, "");
      if (a === b || /^The (?:equivalent|correct)\b/u.test(next.trim()) || a.length <= b.length) continue;
      if (/^Therefore\b/u.test(current) && /^Therefore\b/u.test(next)) {
        out.push(current.replace(/^Therefore,?\s*/u, "So "));
        continue;
      }
    }
    if (i > 0 && current === lines[i - 1]) continue;
    out.push(current);
  }
  return out;
}

export function applySapNativeEnglishExplanationV1(
  qlId: string,
  stem: string,
  answer: string,
  options: Lines,
  currentLines: Lines,
): string[] {
  const native = buildSapNativeExplanationV1(qlId, stem, answer, options);
  if (native) return native.en;
  return dropDuplicateConclusion(currentLines, answer);
}

/* ------------------------------------------------------------------ */
/* Hindi / Punjabi stems                                               */
/* ------------------------------------------------------------------ */

type Lang = "hi" | "pa";

/** "A of B" (English) reads "B का A" in Hindi and "B ਦਾ A" in Punjabi. */
export function localizeOfExpression(expression: string, lang: Lang): string {
  const word = lang === "hi" ? "का" : "ਦਾ";
  const idx = expression.indexOf(" of ");
  if (idx < 0) return expression;
  const before = expression.slice(0, idx);
  const after = expression.slice(idx + 4);
  const closers: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  let leftStart: number;
  const lastChar = before[before.length - 1]!;
  if (closers[lastChar]) {
    let depth = 0;
    leftStart = -1;
    for (let i = before.length - 1; i >= 0; i -= 1) {
      const c = before[i]!;
      if (c === lastChar) depth += 1;
      if (c === closers[lastChar]) depth -= 1;
      if (depth === 0) { leftStart = i; break; }
    }
    if (leftStart < 0) return expression;
  } else {
    leftStart = before.lastIndexOf(" ") + 1;
  }
  const leftOperand = before.slice(leftStart);
  let rightEnd: number;
  const firstChar = after[0]!;
  const openers: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
  if (openers[firstChar]) {
    let depth = 0;
    rightEnd = -1;
    for (let i = 0; i < after.length; i += 1) {
      const c = after[i]!;
      if (c === firstChar) depth += 1;
      if (c === openers[firstChar]) depth -= 1;
      if (depth === 0) { rightEnd = i + 1; break; }
    }
    if (rightEnd < 0) return expression;
  } else {
    const space = after.indexOf(" ");
    rightEnd = space < 0 ? after.length : space;
  }
  const rightOperand = after.slice(0, rightEnd);
  const rebuilt = `${before.slice(0, leftStart)}${rightOperand} ${word} ${leftOperand}${after.slice(rightEnd)}`;
  return localizeOfExpression(rebuilt, lang);
}

const STEP_WORD: Record<Lang, string> = { hi: "चरण", pa: "ਕਦਮ" };

function localizeStepLine(line: string, lang: Lang) {
  const m = /^Step (\d+): (.+)$/u.exec(line.trim());
  if (!m) return undefined;
  const body = /^reduce the preceding fraction\.?$/iu.test(m[2]!.trim())
    ? (lang === "hi" ? "पिछली भिन्न को सरल कीजिए।" : "ਪਿਛਲੀ ਭਿੰਨ ਨੂੰ ਸਰਲ ਕਰੋ।")
    : m[2]!;
  return `${STEP_WORD[lang]} ${m[1]}: ${body}`;
}

type Frame = readonly [RegExp, (lang: Lang, ...groups: string[]) => string];

const SIMPLIFY: Frame[1] = (lang, e) => (lang === "hi" ? `सरल कीजिए: ${localizeOfExpression(e, lang)}` : `ਸਰਲ ਕਰੋ: ${localizeOfExpression(e, lang)}`);
const SIMPLIFY_LOWEST: Frame[1] = (lang, e) => (lang === "hi"
  ? `सरल कीजिए और उत्तर न्यूनतम रूप में लिखिए: ${localizeOfExpression(e, lang)}`
  : `ਸਰਲ ਕਰੋ ਅਤੇ ਉੱਤਰ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖੋ: ${localizeOfExpression(e, lang)}`);
const BLANK: Frame[1] = (lang, e) => (lang === "hi" ? `□ का मान ज्ञात कीजिए: ${e}` : `□ ਦਾ ਮੁੱਲ ਕੱਢੋ: ${e}`);

const CP001_FRAMES: readonly Frame[] = [
  [/^Simplify: (.+)$/u, SIMPLIFY],
  [/^What is the exact value of (.+)\?$/u, SIMPLIFY],
  [/^Evaluate: (.+)$/u, SIMPLIFY],
  [/^Find the value of (.+?)\.?$/u, SIMPLIFY],
];

const QL013_FRAMES: readonly Frame[] = [
  /^Select the bracketed form that is exactly equal to (.+?)\.?$/u,
  /^Choose the expression that preserves the value of (.+?)\.?$/u,
  /^Which grouped expression is equivalent to (.+)\?$/u,
  /^Which option shows the correct grouping of (.+)\?$/u,
].map((re) => [re, (lang: Lang, e: string) => (lang === "hi"
  ? `${e} के बराबर सही कोष्ठक वाला रूप चुनिए।`
  : `${e} ਦੇ ਬਰਾਬਰ ਸਹੀ ਬਰੈਕਟ ਵਾਲਾ ਰੂਪ ਚੁਣੋ।`)] as const);

const QL014_FRAMES: readonly Frame[] = [
  /^Which option correctly begins the solution of (.+)\?$/u,
  /^Which of the following is a valid first step in simplifying (.+)\?$/u,
  /^What should be done first to simplify (.+)\?$/u,
  /^Choose the correct first simplification step for (.+?)\.?$/u,
].map((re) => [re, (lang: Lang, e: string) => (lang === "hi"
  ? `${e} को सरल करने का सही पहला चरण कौन-सा है?`
  : `${e} ਨੂੰ ਸਰਲ ਕਰਨ ਦਾ ਸਹੀ ਪਹਿਲਾ ਕਦਮ ਕਿਹੜਾ ਹੈ?`)] as const);

const CP002_EVALUATE_FRAMES: readonly Frame[] = [
  [/^What is the exact value of (.+)\? Give the answer in lowest terms\.?$/u, SIMPLIFY_LOWEST],
  [/^Simplify the following expression and give the answer in lowest terms: (.+?)\.?$/u, SIMPLIFY_LOWEST],
  [/^Evaluate (.+) using the correct fraction operations\.?$/u, SIMPLIFY_LOWEST],
  [/^Find the simplified value of the following fraction expression: (.+?)\.?$/u, SIMPLIFY_LOWEST],
];

const CP002_BLANK_FRAMES: readonly Frame[] = [
  [/^Determine the missing value in (.+?)\.?$/u, BLANK],
  [/^Find the value of the blank: (.+?)\.?$/u, BLANK],
  [/^Which value makes the following fraction equality true\? (.+?)\.?$/u, BLANK],
  [/^Complete the exact fraction equality: (.+?)\.?$/u, BLANK],
];

const QL031_FRAMES: readonly Frame[] = [
  [/^A = (.+?); B = (.+?)\. Choose the correct relation between A and B\.?$/u, (lang, a, b) => (lang === "hi"
    ? `A = ${a}; B = ${b}। A और B के बीच सही संबंध चुनिए।`
    : `A = ${a}; B = ${b}। A ਅਤੇ B ਵਿਚਕਾਰ ਸਹੀ ਸੰਬੰਧ ਚੁਣੋ।`)],
];

const QL032_FRAMES: readonly Frame[] = [
  /^Evaluate (.+) and select the equivalent fraction in lowest terms\.?$/u,
  /^Which option is the reduced value of (.+)\?$/u,
  /^Select the fraction in lowest terms that is equal to (.+?)\.?$/u,
  /^Find the exact value of (.+) and choose its lowest-term form\.?$/u,
].map((re) => [re, (lang: Lang, e: string) => (lang === "hi"
  ? `${e} का मान निकालिए और न्यूनतम रूप वाली बराबर भिन्न चुनिए।`
  : `${e} ਦਾ ਮੁੱਲ ਕੱਢੋ ਅਤੇ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਾਲੀ ਬਰਾਬਰ ਭਿੰਨ ਚੁਣੋ।`)] as const);

const QL064_FRAMES: readonly Frame[] = [
  /^Expand and calculate (\d+)!\.?$/u,
  /^Evaluate (\d+)!\.?$/u,
  /^Find the exact value of (\d+) factorial\.?$/u,
  /^What is the product represented by (\d+)!\?$/u,
].map((re) => [re, (lang: Lang, n: string) => (lang === "hi"
  ? `${n}! का मान ज्ञात कीजिए।`
  : `${n}! ਦਾ ਮੁੱਲ ਕੱਢੋ।`)] as const);

function matchFrames(frames: readonly Frame[], line: string, lang: Lang) {
  for (const [re, render] of frames) {
    const m = re.exec(line.trim());
    if (m) return render(lang, ...m.slice(1).map((g) => g.trim()));
  }
  return undefined;
}

/** Worked-solution stems: header line, Step lines, closing question. */
function workedSolutionStem(
  enStem: string,
  lang: Lang,
  headerRe: readonly RegExp[],
  header: (lang: Lang, e: string) => string,
  closing: Record<Lang, string>,
  closingRe: RegExp,
) {
  const lines = enStem.split("\n").map((line) => line.trim()).filter(Boolean);
  const out: string[] = [];
  for (const line of lines) {
    const step = localizeStepLine(line, lang);
    if (step) { out.push(step); continue; }
    if (closingRe.test(line)) { out.push(closing[lang]); continue; }
    let matched = false;
    for (const re of headerRe) {
      const m = re.exec(line);
      if (m) {
        out.push(header(lang, m[1]!.trim()));
        matched = true;
        break;
      }
    }
    if (!matched) return undefined;
  }
  return out.join("\n");
}

const FIRST_WRONG_CLOSING = /^(?:Which is the first incorrect step\?|At which step does the first error occur\?|Identify the earliest incorrect step\.|Which step is incorrect first\?)$/u;

const QL016_FRAMES: readonly Frame[] = [
  [/^In (.+), use (.+) = (.+?)\. Find the final value\.?$/u, (l, e, x, v) => sub016(l, e, x, v)],
  [/^Complete the simplification of (.+), using (.+) = (.+?)\.?$/u, (l, e, x, v) => sub016(l, e, x, v)],
  [/^After replacing (.+) by (.+) in (.+), what value is obtained\?$/u, (l, x, v, e) => sub016(l, e, x, v)],
  [/^Evaluate (.+?),? given that (.+) = (.+?)\.?$/u, (l, e, x, v) => sub016(l, e, x, v)],
];

function sub016(lang: Lang, e: string, x: string, v: string) {
  return lang === "hi"
    ? `${e} में ${x} = ${v} रखकर अंतिम मान ज्ञात कीजिए।`
    : `${e} ਵਿੱਚ ${x} = ${v} ਰੱਖ ਕੇ ਅੰਤਿਮ ਮੁੱਲ ਕੱਢੋ।`;
}

export function buildSapNativeStemV1(qlId: string, enStem: string, lang: Lang): string | undefined {
  const n = Number(qlId.slice(-3));
  const single = enStem.includes("\n") ? undefined : enStem;
  if (n === 16 && single) return matchFrames(QL016_FRAMES, single, lang);
  if (n >= 1 && n <= 11 && single) return matchFrames(CP001_FRAMES, single, lang);
  if (n === 13 && single) return matchFrames(QL013_FRAMES, single, lang);
  if (n === 14 && single) return matchFrames(QL014_FRAMES, single, lang);
  if (n === 15) {
    return workedSolutionStem(
      enStem,
      lang,
      [
        /^A student simplifies (.+?) as shown below:$/u,
        /^Study the solution of (.+?):$/u,
        /^The following steps were used for (.+?):$/u,
        /^Check the worked solution for (.+?):$/u,
      ],
      (l, e) => (l === "hi" ? `एक विद्यार्थी ने ${e} को इस प्रकार हल किया:` : `ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ${e} ਨੂੰ ਇਸ ਤਰ੍ਹਾਂ ਹੱਲ ਕੀਤਾ:`),
      { hi: "पहला गलत चरण कौन-सा है?", pa: "ਪਹਿਲਾ ਗਲਤ ਕਦਮ ਕਿਹੜਾ ਹੈ?" },
      FIRST_WRONG_CLOSING,
    );
  }
  if (n >= 17 && n <= 28 && single) return matchFrames(CP002_EVALUATE_FRAMES, single, lang);
  if ((n === 29 || n === 30) && single) return matchFrames(CP002_BLANK_FRAMES, single, lang);
  if (n === 31 && single) return matchFrames(QL031_FRAMES, single, lang);
  if (n === 32 && single) return matchFrames(QL032_FRAMES, single, lang);
  if (n === 33) {
    const lines = enStem.split("\n").map((line) => line.trim()).filter(Boolean);
    const head = lines[0] ?? "";
    if (!/^(?:Which is the first step that changes the value of the expression\?|At which step does the fraction simplification first become incorrect\?|Review the solution and choose the earliest invalid step\.|Identify the first incorrect step in the worked solution below\.)$/u.test(head)) return undefined;
    const steps = lines.slice(1).map((line) => localizeStepLine(line, lang));
    if (steps.some((s) => !s)) return undefined;
    return [
      lang === "hi" ? "नीचे दिए हल में वह पहला चरण चुनिए जहाँ व्यंजक का मान बदल जाता है:" : "ਹੇਠਾਂ ਦਿੱਤੇ ਹੱਲ ਵਿੱਚ ਉਹ ਪਹਿਲਾ ਕਦਮ ਚੁਣੋ ਜਿੱਥੇ ਵਿਆੰਜਕ ਦਾ ਮੁੱਲ ਬਦਲ ਜਾਂਦਾ ਹੈ:",
      ...(steps as string[]),
    ].join("\n");
  }
  if (n === 52) {
    return workedSolutionStem(
      enStem,
      lang,
      [
        /^A student records the following working for (.+?)\.$/u,
        /^Consider the displayed calculation for (.+?)\.$/u,
        /^Examine the following solution for (.+?)\.$/u,
        /^Review this three-step solution for (.+?)\.$/u,
      ],
      (l, e) => (l === "hi" ? `${e} के लिए नीचे दिया गया हल देखिए:` : `${e} ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਹੱਲ ਵੇਖੋ:`),
      { hi: "पहला गलत चरण कौन-सा है?", pa: "ਪਹਿਲਾ ਗਲਤ ਕਦਮ ਕਿਹੜਾ ਹੈ?" },
      FIRST_WRONG_CLOSING,
    );
  }
  if (n === 64 && single) return matchFrames(QL064_FRAMES, single, lang);
  return undefined;
}

/* ------------------------------------------------------------------ */
/* Punctuation                                                         */
/* ------------------------------------------------------------------ */

/** Replace a Latin full stop that ends a hi/pa sentence with "।". */
export function nativeFullStop(line: string): string {
  return line.replace(/(?<!\d)\.\s*$/u, "।").replace(/(\d)\.\s*$/u, "$1।").replace(/\.\s+(?=[ऀ-ॿ਀-੿])/gu, "। ");
}

function fixPunjabiStemDuplicates(stem: string) {
  return stem
    .replace(/ਸਟੀਕ ਮੁੱਲ ਕੱਢੋ: ਕੱਢੋ ਸਟੀਕ ਮੁੱਲ ਦਾ /gu, "ਸਟੀਕ ਮੁੱਲ ਕੱਢੋ: ")
    .replace(/ਉੱਤਰ ਨੂੰ ਸਰਲ ਭਿੰਨ ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖੋ[.।]\s*ਉੱਤਰ ਨੂੰ ਸਭ ਤੋਂ ਸਰਲ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ।/gu, "ਉੱਤਰ ਨੂੰ ਸਭ ਤੋਂ ਸਰਲ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ।");
}

/* ------------------------------------------------------------------ */
/* Localized package overlay                                           */
/* ------------------------------------------------------------------ */

export function applySapNativeLocalizedV1<T extends { stem?: unknown; explanation?: unknown }>(
  base: { questionLanguageId?: unknown; stem?: unknown; answer?: unknown; options?: unknown },
  localized: T,
  language: Lang,
): T {
  const qlId = String(base.questionLanguageId ?? "");
  const enStem = String(base.stem ?? "");
  const answer = String(base.answer ?? "");
  const options = Array.isArray(base.options) ? base.options.map(String) : [];
  const native = buildSapNativeExplanationV1(qlId, enStem, answer, options);
  const currentLines = Array.isArray((localized.explanation as { lines?: unknown })?.lines)
    ? ((localized.explanation as { lines: unknown[] }).lines).map(String)
    : [];
  const nativeLines = native ? [...native[language]] : currentLines;
  const localizedAnswer = String((localized as { answer?: unknown }).answer ?? "");
  if (native && localizedAnswer && localizedAnswer !== answer && nativeLines[nativeLines.length - 1] === answerLine(answer)[language]) {
    // text answers (e.g. "units digit (0)") end with the localized option wording
    nativeLines[nativeLines.length - 1] = language === "hi" ? `अतः सही विकल्प: ${localizedAnswer}।` : `ਇਸ ਲਈ ਸਹੀ ਵਿਕਲਪ: ${localizedAnswer}।`;
  }
  const lines = nativeLines.map(nativeFullStop);
  const nativeStem = buildSapNativeStemV1(qlId, enStem, language);
  let stem = nativeStem ?? String(localized.stem ?? "");
  if (language === "pa") stem = fixPunjabiStemDuplicates(stem);
  stem = stem.split("\n").map(nativeFullStop).join("\n");
  const extra: Record<string, unknown> = {};
  if (qlId === "SAP-QL-014") {
    const nativeOptions = localizeSapQl014Options(options, language);
    const current = (localized as { options?: unknown }).options;
    if (nativeOptions && Array.isArray(current) && current.length === nativeOptions.length) {
      extra.options = Object.freeze([...nativeOptions]);
      const oldAnswer = (localized as { answer?: unknown }).answer;
      const at = current.map(String).indexOf(String(oldAnswer));
      if (at >= 0) extra.answer = nativeOptions[at];
    }
  }
  return Object.freeze({
    ...localized,
    ...extra,
    stem,
    explanation: Object.freeze({ ...(localized.explanation as object ?? {}), lines: Object.freeze(lines) }),
  });
}

void emptyLines;
void evaluateWithSteps;
