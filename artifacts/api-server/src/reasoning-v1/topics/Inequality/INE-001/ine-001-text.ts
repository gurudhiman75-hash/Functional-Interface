// INE-001 wording. Each language is written on its own (exam-paper Hindi and Punjabi), never
// translated word for word, and carries no English: only letters, roman numerals and signs.
import {
  renderChain, renderExpr, showRel, t,
  type Chain, type Derived, type Expr, type Judgement, type Lang, type Rel,
} from "./ine-001-core";

export const ROMAN = ["I", "II", "III"] as const;

export function shown(derived: Derived): string {
  return derived === "none" ? "" : showRel(derived);
}

export function statementsLine(lang: Lang, chains: readonly Chain[]): string {
  const body = chains.map(renderChain).join("; ");
  return chains.length > 1
    ? t(lang, `Statements: ${body}`, `कथन: ${body}`, `ਕਥਨ: ${body}`)
    : t(lang, `Statement: ${body}`, `कथन: ${body}`, `ਕਥਨ: ${body}`);
}

export function conclusionsBlock(lang: Lang, conclusions: readonly string[]): string {
  const head = t(lang, "Conclusions:", "निष्कर्ष:", "ਸਿੱਟੇ:");
  return [head, ...conclusions.map((text, i) => `${ROMAN[i]}. ${text}`)].join("\n");
}

export function whichConclusionsQuestion(lang: Lang): string {
  return t(lang,
    "Which of the given conclusions is/are definitely true?",
    "दिए गए निष्कर्षों में से कौन-सा/कौन-से निश्चित रूप से सत्य है/हैं?",
    "ਦਿੱਤੇ ਸਿੱਟਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ/ਕਿਹੜੇ ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ ਹੈ/ਹਨ?");
}

/** Banking order: Only I, Only II, Either, Neither, Both. */
export function twoConclusionOptions(lang: Lang): string[] {
  return [
    t(lang, "Only conclusion I is true", "केवल निष्कर्ष I सत्य है", "ਸਿਰਫ਼ ਸਿੱਟਾ I ਸਹੀ ਹੈ"),
    t(lang, "Only conclusion II is true", "केवल निष्कर्ष II सत्य है", "ਸਿਰਫ਼ ਸਿੱਟਾ II ਸਹੀ ਹੈ"),
    t(lang, "Either conclusion I or II is true", "या तो निष्कर्ष I या निष्कर्ष II सत्य है", "ਜਾਂ ਤਾਂ ਸਿੱਟਾ I ਜਾਂ ਸਿੱਟਾ II ਸਹੀ ਹੈ"),
    t(lang, "Neither conclusion I nor II is true", "न तो निष्कर्ष I और न ही निष्कर्ष II सत्य है", "ਨਾ ਸਿੱਟਾ I ਅਤੇ ਨਾ ਹੀ ਸਿੱਟਾ II ਸਹੀ ਹੈ"),
    t(lang, "Both conclusions I and II are true", "निष्कर्ष I और II दोनों सत्य हैं", "ਸਿੱਟੇ I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ"),
  ];
}

export const TWO_ONLY_I = 0;
export const TWO_ONLY_II = 1;
export const TWO_EITHER = 2;
export const TWO_NEITHER = 3;
export const TWO_BOTH = 4;

export function cannotBeDetermined(lang: Lang): string {
  return t(lang, "Cannot be determined", "निर्धारित नहीं किया जा सकता", "ਤੈਅ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ");
}

export function noneOfThese(lang: Lang): string {
  return t(lang, "None of these", "इनमें से कोई नहीं", "ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ");
}

export function answerLine(lang: Lang, label: string): string {
  return t(lang, `So the answer is: ${label}.`, `अतः सही विकल्प: ${label}`, `ਇਸ ਲਈ ਸਹੀ ਵਿਕਲਪ: ${label}`);
}

export function ruleLine(lang: Lang): string {
  return t(lang,
    "Rule: to compare two letters, read the signs on the path between them. If all the signs point the same way ('=' can be ignored), the letters can be compared: one strict sign (> or <) on the path makes the result strict, otherwise it is ≥ or ≤. If the signs point opposite ways, no definite relation follows.",
    "नियम: दो अक्षरों की तुलना के लिए उनके बीच के रास्ते के चिह्न पढ़ें। यदि सभी चिह्न एक ही दिशा में हों ('=' को छोड़ दें), तो तुलना हो सकती है: रास्ते में एक भी > या < हो तो परिणाम भी > या < होगा, नहीं तो ≥ या ≤। यदि चिह्न विपरीत दिशाओं में हों, तो कोई निश्चित संबंध नहीं निकलता।",
    "ਨਿਯਮ: ਦੋ ਅੱਖਰਾਂ ਦੀ ਤੁਲਨਾ ਲਈ ਉਹਨਾਂ ਦੇ ਵਿਚਕਾਰ ਰਾਹ ਦੇ ਚਿੰਨ੍ਹ ਪੜ੍ਹੋ। ਜੇ ਸਾਰੇ ਚਿੰਨ੍ਹ ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਹੋਣ ('=' ਨੂੰ ਛੱਡ ਦਿਓ), ਤਾਂ ਤੁਲਨਾ ਹੋ ਸਕਦੀ ਹੈ: ਰਾਹ ਵਿੱਚ ਇੱਕ ਵੀ > ਜਾਂ < ਹੋਵੇ ਤਾਂ ਨਤੀਜਾ ਵੀ > ਜਾਂ < ਹੋਵੇਗਾ, ਨਹੀਂ ਤਾਂ ≥ ਜਾਂ ≤। ਜੇ ਚਿੰਨ੍ਹ ਉਲਟ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਹੋਣ, ਤਾਂ ਕੋਈ ਯਕੀਨੀ ਸੰਬੰਧ ਨਹੀਂ ਨਿਕਲਦਾ।");
}

function pathText(judgement: Judgement): string {
  return renderChain(judgement.path);
}

/** "Path from H to W: H ≥ K > R = W." plus what that path gives (or why it gives nothing). */
export function reasonText(lang: Lang, judgement: Judgement): string {
  const { expr, derived, pivot } = judgement;
  const x = expr.left;
  const y = expr.right;
  const path = pathText(judgement);
  const pathPart = t(lang, `Path from ${x} to ${y}: ${path}.`, `${x} से ${y} तक का रास्ता: ${path}।`, `${x} ਤੋਂ ${y} ਤੱਕ ਦਾ ਰਾਹ: ${path}।`);
  const d = `${x} ${shown(derived)} ${y}`;
  if (derived === "none") {
    return `${pathPart} ` + t(lang,
      `The signs change direction at ${pivot}, so ${x} and ${y} cannot be compared.`,
      `${pivot} पर चिह्नों की दिशा बदल जाती है, इसलिए ${x} और ${y} की तुलना नहीं हो सकती।`,
      `${pivot} 'ਤੇ ਚਿੰਨ੍ਹਾਂ ਦੀ ਦਿਸ਼ਾ ਬਦਲ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ${x} ਅਤੇ ${y} ਦੀ ਤੁਲਨਾ ਨਹੀਂ ਹੋ ਸਕਦੀ।`);
  }
  if (judgement.verdict === "unknown") {
    const strictAsked = expr.rel === ">" || expr.rel === "<";
    const alt = strictAsked ? "equal" : derived === ">=" ? "greater" : "smaller";
    return `${pathPart} ` + (alt === "equal"
      ? t(lang, `This gives only ${d}, so ${x} may also be equal to ${y}.`,
        `इससे केवल ${d} मिलता है, यानी ${x}, ${y} के बराबर भी हो सकता है।`,
        `ਇਸ ਤੋਂ ਸਿਰਫ਼ ${d} ਮਿਲਦਾ ਹੈ, ਯਾਨੀ ${x}, ${y} ਦੇ ਬਰਾਬਰ ਵੀ ਹੋ ਸਕਦਾ ਹੈ।`)
      : alt === "greater"
        ? t(lang, `This gives only ${d}, so ${x} may also be greater than ${y}.`,
          `इससे केवल ${d} मिलता है, यानी ${x}, ${y} से बड़ा भी हो सकता है।`,
          `ਇਸ ਤੋਂ ਸਿਰਫ਼ ${d} ਮਿਲਦਾ ਹੈ, ਯਾਨੀ ${x}, ${y} ਤੋਂ ਵੱਡਾ ਵੀ ਹੋ ਸਕਦਾ ਹੈ।`)
        : t(lang, `This gives only ${d}, so ${x} may also be smaller than ${y}.`,
          `इससे केवल ${d} मिलता है, यानी ${x}, ${y} से छोटा भी हो सकता है।`,
          `ਇਸ ਤੋਂ ਸਿਰਫ਼ ${d} ਮਿਲਦਾ ਹੈ, ਯਾਨੀ ${x}, ${y} ਤੋਂ ਛੋਟਾ ਵੀ ਹੋ ਸਕਦਾ ਹੈ।`));
  }
  return `${pathPart} ` + t(lang, `This gives ${d}.`, `इससे ${d} मिलता है।`, `ਇਸ ਤੋਂ ${d} ਮਿਲਦਾ ਹੈ।`);
}

/** A full paragraph for one numbered conclusion. */
export function conclusionParagraph(lang: Lang, index: number, judgement: Judgement, written?: string): string {
  const roman = ROMAN[index]!;
  const text = written ?? renderExpr(judgement.expr);
  const head = t(lang, `Conclusion ${roman}: ${text}`, `निष्कर्ष ${roman}: ${text}`, `ਸਿੱਟਾ ${roman}: ${text}`);
  const asked = renderExpr(judgement.expr);
  const rewrite = written && written !== asked
    ? t(lang, ` (that is, ${asked})`, ` (अर्थात् ${asked})`, ` (ਯਾਨੀ ${asked})`)
    : "";
  const verdict = judgement.verdict === "true"
    ? t(lang, `So conclusion ${roman} is true.`, `अतः निष्कर्ष ${roman} सत्य है।`, `ਇਸ ਲਈ ਸਿੱਟਾ ${roman} ਸਹੀ ਹੈ।`)
    : judgement.verdict === "false"
      ? t(lang, `So conclusion ${roman} is false.`, `अतः निष्कर्ष ${roman} असत्य है।`, `ਇਸ ਲਈ ਸਿੱਟਾ ${roman} ਗ਼ਲਤ ਹੈ।`)
      : t(lang, `So conclusion ${roman} is not definitely true.`, `अतः निष्कर्ष ${roman} निश्चित रूप से सत्य नहीं है।`, `ਇਸ ਲਈ ਸਿੱਟਾ ${roman} ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ ਨਹੀਂ ਹੈ।`);
  return `${head}${rewrite}\n${reasonText(lang, judgement)} ${verdict}`;
}

/**
 * Either–or paragraph. `a` and `b` are the two conclusions already turned to read in the same
 * direction (left letter first); `known` is what the statements give for that pair.
 */
export function eitherOrParagraph(lang: Lang, labels: readonly [string, string], a: Expr, b: Expr, known: Derived): string {
  const x = a.left;
  const y = a.right;
  const ra = `${x} ${showRel(a.rel)} ${y}`;
  const rb = `${x} ${showRel(b.rel)} ${y}`;
  const [l1, l2] = labels;
  const basis = known === "none"
    ? t(lang,
      `${x} and ${y} cannot be compared, so either ${ra} or ${rb}.`,
      `${x} और ${y} की तुलना नहीं हो सकती, इसलिए या तो ${ra} होगा या ${rb}।`,
      `${x} ਅਤੇ ${y} ਦੀ ਤੁਲਨਾ ਨਹੀਂ ਹੋ ਸਕਦੀ, ਇਸ ਲਈ ਜਾਂ ਤਾਂ ${ra} ਹੋਵੇਗਾ ਜਾਂ ${rb}।`)
    : t(lang,
      `Since ${x} ${shown(known)} ${y}, only two cases are possible: ${ra} or ${rb}.`,
      `क्योंकि ${x} ${shown(known)} ${y}, केवल दो ही स्थितियाँ संभव हैं: ${ra} या ${rb}।`,
      `ਕਿਉਂਕਿ ${x} ${shown(known)} ${y}, ਸਿਰਫ਼ ਦੋ ਹਾਲਤਾਂ ਸੰਭਵ ਹਨ: ${ra} ਜਾਂ ${rb}।`);
  return t(lang,
    `Neither conclusion ${l1} nor ${l2} is definite on its own, but both compare the same two letters. ${basis} Conclusions ${l1} and ${l2} are exactly these two cases, so one of them must be true: either ${l1} or ${l2}.`,
    `निष्कर्ष ${l1} और ${l2} में से कोई भी अकेले निश्चित नहीं है, पर दोनों में वही दो अक्षर हैं। ${basis} निष्कर्ष ${l1} और ${l2} ठीक यही दो स्थितियाँ हैं, इसलिए इनमें से एक अवश्य सत्य है: या तो ${l1} या ${l2}।`,
    `ਸਿੱਟੇ ${l1} ਅਤੇ ${l2} ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਇਕੱਲਾ ਯਕੀਨੀ ਨਹੀਂ ਹੈ, ਪਰ ਦੋਵਾਂ ਵਿੱਚ ਉਹੀ ਦੋ ਅੱਖਰ ਹਨ। ${basis} ਸਿੱਟੇ ${l1} ਅਤੇ ${l2} ਬਿਲਕੁਲ ਇਹੀ ਦੋ ਹਾਲਤਾਂ ਹਨ, ਇਸ ਲਈ ਇਹਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਜ਼ਰੂਰ ਸਹੀ ਹੈ: ਜਾਂ ਤਾਂ ${l1} ਜਾਂ ${l2}।`);
}

/** Same pair, neither definite, but the two do not cover every case: either–or does not apply. */
export function notEitherOrParagraph(lang: Lang, labels: readonly [string, string], x: string, y: string, missing: string): string {
  const [l1, l2] = labels;
  return t(lang,
    `Conclusions ${l1} and ${l2} compare the same two letters, but together they do not cover every case: ${x} ${missing} ${y} is also possible. So 'either–or' does not apply.`,
    `निष्कर्ष ${l1} और ${l2} में वही दो अक्षर हैं, पर मिलकर भी ये सभी स्थितियाँ नहीं ढकते: ${x} ${missing} ${y} भी संभव है। इसलिए 'या तो–या' लागू नहीं होता।`,
    `ਸਿੱਟੇ ${l1} ਅਤੇ ${l2} ਵਿੱਚ ਉਹੀ ਦੋ ਅੱਖਰ ਹਨ, ਪਰ ਮਿਲ ਕੇ ਵੀ ਇਹ ਸਾਰੀਆਂ ਹਾਲਤਾਂ ਨਹੀਂ ਢਕਦੇ: ${x} ${missing} ${y} ਵੀ ਸੰਭਵ ਹੈ। ਇਸ ਲਈ 'ਜਾਂ ਤਾਂ–ਜਾਂ' ਲਾਗੂ ਨਹੀਂ ਹੁੰਦਾ।`);
}

export type ExprStatus = "true" | "false" | "unknown";

/** One line in an option-by-option check (QL-005): "H > W: path … gives … So it is definitely true." */
export function optionCheckLine(lang: Lang, judgement: Judgement): string {
  const text = renderExpr(judgement.expr);
  const verdict = judgement.verdict === "true"
    ? t(lang, "Definitely true.", "निश्चित रूप से सत्य।", "ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ।")
    : judgement.verdict === "false"
      ? t(lang, "Definitely false.", "निश्चित रूप से असत्य।", "ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਗ਼ਲਤ।")
      : t(lang, "Not certain.", "निश्चित नहीं।", "ਯਕੀਨੀ ਨਹੀਂ।");
  return `${text}: ${reasonText(lang, judgement)} ${verdict}`;
}

// ---------- coded inequality ----------

export function codedMeaning(lang: Lang, rel: Rel): string {
  if (rel === ">=") return t(lang, "P is not smaller than Q", "P, Q से छोटा नहीं है", "P, Q ਤੋਂ ਛੋਟਾ ਨਹੀਂ ਹੈ");
  if (rel === "<=") return t(lang, "P is not greater than Q", "P, Q से बड़ा नहीं है", "P, Q ਤੋਂ ਵੱਡਾ ਨਹੀਂ ਹੈ");
  if (rel === ">") return t(lang, "P is neither smaller than nor equal to Q", "P न तो Q से छोटा है और न ही Q के बराबर है", "P ਨਾ ਤਾਂ Q ਤੋਂ ਛੋਟਾ ਹੈ ਅਤੇ ਨਾ ਹੀ Q ਦੇ ਬਰਾਬਰ ਹੈ");
  if (rel === "<") return t(lang, "P is neither greater than nor equal to Q", "P न तो Q से बड़ा है और न ही Q के बराबर है", "P ਨਾ ਤਾਂ Q ਤੋਂ ਵੱਡਾ ਹੈ ਅਤੇ ਨਾ ਹੀ Q ਦੇ ਬਰਾਬਰ ਹੈ");
  return t(lang, "P is neither greater than nor smaller than Q", "P न तो Q से बड़ा है और न ही Q से छोटा है", "P ਨਾ ਤਾਂ Q ਤੋਂ ਵੱਡਾ ਹੈ ਅਤੇ ਨਾ ਹੀ Q ਤੋਂ ਛੋਟਾ ਹੈ");
}

export function codedDefinitionLine(lang: Lang, token: string, rel: Rel): string {
  const meaning = codedMeaning(lang, rel);
  return t(lang, `'P ${token} Q' means '${meaning}'.`, `'P ${token} Q' का अर्थ है '${meaning}'।`, `'P ${token} Q' ਦਾ ਅਰਥ ਹੈ '${meaning}'।`);
}

export function codedIntro(lang: Lang, tokens: readonly string[]): string {
  const list = tokens.slice(0, -1).join(", ");
  const last = tokens[tokens.length - 1];
  return t(lang,
    `In the following question, the symbols ${list} and ${last} are used with the meanings given below:`,
    `निम्नलिखित प्रश्न में चिह्न ${list} और ${last} नीचे दिए गए अर्थों में प्रयोग किए गए हैं:`,
    `ਹੇਠ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਚਿੰਨ੍ਹ ${list} ਅਤੇ ${last} ਹੇਠਾਂ ਦਿੱਤੇ ਅਰਥਾਂ ਵਿੱਚ ਵਰਤੇ ਗਏ ਹਨ:`);
}

// ---------- three conclusions ----------

export interface ThreePattern {
  readonly definite: readonly number[]; // 0-based, sorted
  readonly either?: readonly [number, number];
}

export function patternKey(pattern: ThreePattern): string {
  return `${pattern.definite.join("")}|${pattern.either?.join("") ?? ""}`;
}

export function threePatternLabel(lang: Lang, pattern: ThreePattern): string {
  const names = pattern.definite.map((i) => ROMAN[i]!);
  const either = pattern.either ? [ROMAN[pattern.either[0]]!, ROMAN[pattern.either[1]]!] as const : undefined;
  const join = (list: readonly string[]) => list.length === 1 ? list[0]! : `${list.slice(0, -1).join(", ")} ${t(lang, "and", "और", "ਅਤੇ")} ${list[list.length - 1]}`;
  if (!either) {
    if (!names.length) return t(lang, "None is true", "कोई भी सत्य नहीं है", "ਕੋਈ ਵੀ ਸਹੀ ਨਹੀਂ ਹੈ");
    if (names.length === 3) return t(lang, "All are true", "सभी सत्य हैं", "ਸਾਰੇ ਸਹੀ ਹਨ");
    if (names.length === 1) return t(lang, `Only ${names[0]} is true`, `केवल ${names[0]} सत्य है`, `ਸਿਰਫ਼ ${names[0]} ਸਹੀ ਹੈ`);
    return t(lang, `Only ${join(names)} are true`, `केवल ${join(names)} सत्य हैं`, `ਸਿਰਫ਼ ${join(names)} ਸਹੀ ਹਨ`);
  }
  const [e1, e2] = either;
  if (!names.length) {
    return t(lang, `Either ${e1} or ${e2} is true`, `या तो ${e1} या ${e2} सत्य है`, `ਜਾਂ ਤਾਂ ${e1} ਜਾਂ ${e2} ਸਹੀ ਹੈ`);
  }
  return t(lang,
    `Only ${join(names)} and either ${e1} or ${e2} are true`,
    `केवल ${join(names)} तथा या तो ${e1} या ${e2} सत्य हैं`,
    `ਸਿਰਫ਼ ${join(names)} ਅਤੇ ਜਾਂ ਤਾਂ ${e1} ਜਾਂ ${e2} ਸਹੀ ਹਨ`);
}

export function chainList(chains: readonly Chain[]): string {
  return chains.map(renderChain).join("; ");
}
