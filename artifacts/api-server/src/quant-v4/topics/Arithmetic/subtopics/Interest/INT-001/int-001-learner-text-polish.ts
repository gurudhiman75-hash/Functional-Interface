/**
 * Presentation-only clean-up applied to every Interest question at the final
 * admin-adapter step. It never changes a number, an option order or an answer,
 * so saved seeds still replay to the same question.
 */
export type InterestPolishLanguage = "en" | "hi" | "pa";

/** 12000 -> 12,000; 120000 -> 1,20,000 (Indian grouping). */
export function groupIndian(digits: string): string {
  if (digits.length <= 3) return digits;
  const tail = digits.slice(-3);
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${head},${tail}`;
}

/** ₹12000 -> ₹12,000. Already grouped amounts and decimals are kept as they are. */
export function groupRupeeAmounts(text: string): string {
  return text.replace(/₹(\d{4,})(?![\d,])(\.\d+)?/gu, (_m, digits: string, decimals?: string) =>
    `₹${groupIndian(digits)}${decimals ?? ""}`);
}

/** `$₹10,240$` and `$12.5\%$` carry no maths, so show them as plain text. */
export function unwrapPlainMathTokens(text: string): string {
  return text.replace(/\$\s*(₹?[\d,]+(?:\.\d+)?)(\\%)?\s*\$/gu, (_m, value: string, pct?: string) =>
    `${value}${pct ? "%" : ""}`);
}

const DAY_NOTE: Record<InterestPolishLanguage, string> = {
  en: " (using a 365-day year)",
  hi: " (365 दिन का वर्ष मानें)",
  pa: " (365 ਦਿਨਾਂ ਦਾ ਸਾਲ ਮੰਨੋ)",
};
const DAY_PATTERN: Record<InterestPolishLanguage, RegExp> = {
  en: /\b(\d+ days)\b(?!\s*\()/u,
  hi: /(\d+ दिन)(?!\s*\()/u,
  pa: /(\d+ ਦਿਨ)(?![ਾ-ੴ]*\s*\()/u,
};

/** A question that gives time in days must say which year length to use. */
export function addDayCountNote(stem: string, language: InterestPolishLanguage): string {
  if (/365|360/u.test(stem)) return stem;
  const pattern = DAY_PATTERN[language];
  const match = pattern.exec(stem);
  if (!match) return stem;
  const end = match.index + match[0].length;
  // Include a Punjabi plural ending such as "ਦਿਨਾਂ" before the note.
  let cut = end;
  if (language === "pa") {
    const rest = stem.slice(end);
    const suffix = /^[ਾ-ੴਂ]*/u.exec(rest)?.[0] ?? "";
    cut = end + suffix.length;
  }
  return `${stem.slice(0, cut)}${DAY_NOTE[language]}${stem.slice(cut)}`;
}

/** "X अज्ञात है। X ज्ञात कीजिए।" says the same thing twice; keep the instruction. */
const SAID_TWICE: Partial<Record<InterestPolishLanguage, readonly [RegExp, string]>> = {
  hi: [/([^।\n]+?) अज्ञात है। \1 ज्ञात कीजिए।/u, "$1 ज्ञात कीजिए।"],
  pa: [/([^।\n]+?) ਅਣਜਾਣ ਹੈ। \1 ਕੱਢੋ।/u, "$1 ਕੱਢੋ।"],
};

export function polishInterestStem(stem: string, language: InterestPolishLanguage): string {
  const rule = SAID_TWICE[language];
  const deduped = rule ? stem.replace(rule[0], rule[1]) : stem;
  return addDayCountNote(groupRupeeAmounts(unwrapPlainMathTokens(deduped)), language);
}

export function polishInterestOption(option: string): string {
  return groupRupeeAmounts(unwrapPlainMathTokens(option));
}

export function polishInterestExplanationLine(line: string): string {
  return groupRupeeAmounts(line);
}

/**
 * Many frozen explanations end with a bare answer line ("₹2,880") straight
 * after a sentence that already states it. Show the answer once.
 */
export function dropRepeatedAnswerLine(lines: readonly string[], answer: string): readonly string[] {
  const value = answer.trim();
  if (!value || lines.length < 2) return lines;
  const last = lines[lines.length - 1]!.trim();
  const before = lines[lines.length - 2]!;
  return last === value && before.includes(value) ? lines.slice(0, -1) : lines;
}
