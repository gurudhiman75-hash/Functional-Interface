/**
 * Presentation-only clean-up applied to every Interest question at the final
 * admin-adapter step. It never changes a number, an option order or an answer,
 * so saved seeds still replay to the same question.
 */
import { rewriteExamStem } from "./int-001-exam-stem-rewrites";
import { cardStemToProse } from "./int-001-card-stem-prose";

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
  return text.replace(/₹(\d{4,})(?!\d|,\d)(\.\d+)?/gu, (_m, digits: string, decimals?: string) =>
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


/** `\(10\%\)` and `$2^{\text{nd}}$` are just a percentage / "2nd"; show them as plain text. */
export function unwrapPlainPercentAndOrdinals(text: string): string {
  return text
    .replace(/\\\(\s*(\d+(?:\.\d+)?)\\%\s*\\\)/gu, "$1%")
    .replace(/\$(\d+)\^\{\\text\{(st|nd|rd|th)\}\}\$/gu, "$1$2");
}

const ARTICLE_FIX: ReadonlyArray<readonly [RegExp, string]> = [[/\ba (investment|instalment|interest|amount)\b/gu, "an $1"]];
const WORDING_FIX: Record<InterestPolishLanguage, ReadonlyArray<readonly [RegExp, string]>> = {
  en: ARTICLE_FIX,
  hi: [
    [/पहला दिया गया वर्ष/gu, "पहला वर्ष"], [/पहले दिए गए वर्ष/gu, "पहले वर्ष"], [/बाद वाले दिए गए वर्ष/gu, "बाद वाले वर्ष"],
    [/\bCI\b/gu, "चक्रवृद्धि ब्याज"], [/\bSI\b/gu, "साधारण ब्याज"],
  ],
  pa: [
    [/ਪਹਿਲਾਂ ਦਿੱਤਾ ਸਾਲ/gu, "ਪਹਿਲਾ ਸਾਲ"], [/ਪਹਿਲਾਂ ਦਿੱਤੇ ਸਾਲ/gu, "ਪਹਿਲੇ ਸਾਲ"], [/ਬਾਅਦ ਵਾਲੇ ਦਿੱਤੇ ਸਾਲ/gu, "ਬਾਅਦ ਵਾਲੇ ਸਾਲ"],
    [/\bCI\b/gu, "ਮਿਸ਼ਰਤ ਵਿਆਜ"], [/\bSI\b/gu, "ਸਧਾਰਣ ਵਿਆਜ"],
  ],
};

function tableCells(line: string): string[] {
  return line.trim().replace(/^\|/u, "").replace(/\|$/u, "").split("|").map((cell) => cell.trim());
}

/**
 * A small "record" table (one row of data, or a two-column list) reads better as
 * a line of facts: `Principal: ₹80,000; Annual rate: 5%`. The cell that holds
 * "?" is dropped because the question line already says what to find. Real grids
 * (several rows and columns, such as year-by-year plans) are left as tables.
 */
const BELOW = /below|following|नीचे|निम्न|ਹੇਠਾਂ|ਹੇਠ/iu;
const STOP: Record<InterestPolishLanguage, string> = { en: ".", hi: "।", pa: "।" };

export function tablesToFactLines(stem: string, language: InterestPolishLanguage = "en"): string {
  const stop = STOP[language];
  const lines = stem.split("\n");
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    if (!/^\s*\|/u.test(lines[i]!)) { out.push(lines[i]!); i += 1; continue; }
    let j = i;
    while (j < lines.length && /^\s*\|/u.test(lines[j]!)) j += 1;
    const rows = lines.slice(i, j).map(tableCells).filter((cells) => !cells.every((c) => /^:?-{2,}:?$/u.test(c)));
    const header = rows[0]!;
    const data = rows.slice(1);
    let pairs: Array<[string, string]> | null = null;
    if (header.length === 2 && data.length >= 1) pairs = data.map((r) => [r[0]!, r[1]!] as [string, string]);
    else if (header.length >= 2 && data.length === 1) pairs = header.map((h, k) => [h, data[0]![k] ?? ""] as [string, string]);
    if (!pairs) { out.push(...lines.slice(i, j)); i = j; continue; }
    const known = pairs.filter(([, v]) => v !== "?" && v !== "");
    const short = known.filter(([, v]) => v.length <= 45).map(([k, v]) => `${k.charAt(0).toUpperCase()}${k.slice(1)}: ${v}`);
    const long = known.filter(([, v]) => v.length > 45).map(([k, v]) => `${k.charAt(0).toUpperCase()}${k.slice(1)}: ${v.replace(/[.।\s]+$/u, "")}${stop}`);
    const sentence = [short.length ? `${short.join("; ")}${stop}` : "", ...long].filter(Boolean).join(" ");
    // The sentence that only introduced the table ("...shown below.") has nothing left to introduce.
    let lead = out.length - 1;
    while (lead >= 0 && out[lead] === "") lead -= 1;
    if (lead >= 0 && BELOW.test(out[lead]!) && !/\d/u.test(out[lead]!)) out.splice(lead);
    while (out.length && out[out.length - 1] === "") out.pop();
    if (out.length) out.push("");
    out.push(sentence);
    i = j;
  }
  return out.join("\n").replace(/\n{3,}/gu, "\n\n").trim();
}

/** Stems whose numbers fit simple interest as well as compound interest unless the stem says "compounded". */
const NEEDS_COMPOUND_STATEMENT = new Set(["INT-QL-055", "INT-QL-057", "INT-QL-058", "INT-QL-061", "INT-QL-062", "INT-QL-064", "INT-QL-065", "INT-QL-066"]);
const COMPOUND_MARK: Record<InterestPolishLanguage, RegExp> = {
  en: /compound/iu, hi: /चक्रवृद्धि|जोड़/u, pa: /ਮਿਸ਼ਰਤ|ਜੋੜ/u,
};
const COMPOUND_SENTENCE: Record<InterestPolishLanguage, string> = {
  en: "Interest is compounded annually.",
  hi: "ब्याज हर वर्ष चक्रवृद्धि होता है।",
  pa: "ਵਿਆਜ ਹਰ ਸਾਲ ਮਿਸ਼ਰਤ ਹੁੰਦਾ ਹੈ।",
};

/** QL-066: a four-cell card (earlier year, its interest, rate, later year) reads better as two sentences. */
function rewriteTwoYearCard(text: string, language: InterestPolishLanguage): string {
  if (language === "en") {
    return text.replace(/Earlier year: ([^;]+); Interest in that year: ([^;]+); Annual rate: ([^;]+); Later year: ([^.\n]+)\./u,
      "The interest earned in the $1 year is $2. The annual compound interest rate is $3.");
  }
  if (language === "hi") {
    const card = /पहला वर्ष: ([^;]+); पहले वर्ष का ब्याज: ([^;]+); वार्षिक दर: ([^;]+); बाद वाला वर्ष: ([^।\n]+)।/u.exec(text);
    if (!card) return text;
    return text.replace(card[0], `${card[1]} का ब्याज ${card[2]} है। वार्षिक चक्रवृद्धि दर ${card[3]} है।`)
      .replace("बाद वाले वर्ष का ब्याज", `${card[4]} का ब्याज`);
  }
  const card = /ਪਹਿਲਾ ਸਾਲ: ([^;]+); ਪਹਿਲੇ ਸਾਲ ਦਾ ਵਿਆਜ: ([^;]+); ਸਾਲਾਨਾ ਦਰ: ([^;]+); ਬਾਅਦ ਵਾਲਾ ਸਾਲ: ([^।\n]+)।/u.exec(text);
  if (!card) return text;
  return text.replace(card[0], `${card[1]} ਦਾ ਵਿਆਜ ${card[2]} ਹੈ। ਸਾਲਾਨਾ ਮਿਸ਼ਰਤ ਦਰ ${card[3]} ਹੈ।`)
    .replace("ਬਾਅਦ ਵਾਲੇ ਸਾਲ ਦਾ ਵਿਆਜ", `${card[4]} ਦਾ ਵਿਆਜ`);
}

const DURATION_KEYS: Partial<Record<InterestPolishLanguage, ReadonlyArray<readonly [RegExp, string]>>> = {
  hi: [[/पहला वर्ष: (\d+ वर्ष)/gu, "पहली अवधि: $1"], [/बाद वाला वर्ष: (\d+ वर्ष)/gu, "बाद की अवधि: $1"]],
  pa: [[/ਪਹਿਲਾ ਸਾਲ: (\d+ ਸਾਲ)/gu, "ਪਹਿਲੀ ਮਿਆਦ: $1"], [/ਬਾਅਦ ਵਾਲਾ ਸਾਲ: (\d+ ਸਾਲ)/gu, "ਬਾਅਦ ਦੀ ਮਿਆਦ: $1"]],
};

export function polishInterestStem(stem: string, language: InterestPolishLanguage, qlId?: string): string {
  const rule = SAID_TWICE[language];
  const deduped = rule ? stem.replace(rule[0], rule[1]) : stem;
  const plain = unwrapPlainPercentAndOrdinals(tablesToFactLines(deduped, language));
  const worded = WORDING_FIX[language].reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), plain);
  const durations = (DURATION_KEYS[language] ?? []).reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), worded);
  const rewritten = rewriteTwoYearCard(durations, language);
  const clear = qlId && NEEDS_COMPOUND_STATEMENT.has(qlId) && !COMPOUND_MARK[language].test(rewritten)
    ? `${COMPOUND_SENTENCE[language]} ${rewritten}`
    : rewritten;
  const exam = rewriteExamStem(addDayCountNote(groupRupeeAmounts(unwrapPlainMathTokens(clear)), language), language, qlId);
  const prose = cardStemToProse(exam, language, qlId);
  return language === "en" ? fixEnglishArticles(prose) : prose;
}

/** "A investment", "An balance", "a outstanding balance": the frozen templates picked the article before the noun. */
export function fixEnglishArticles(text: string): string {
  return text
    .replace(/\b([Aa]) (investment|outstanding|initial|original|amount|account|annual|equal|unknown)\b/gu, "$1n $2")
    .replace(/\b([Aa])n (balance|sum|loan|deposit|principal|borrower|fund|financed)\b/gu, "$1 $2");
}

const THIRDS: Readonly<Record<string, string>> = { "33": "\\frac{1}{3}", "67": "\\frac{2}{3}", "17": "\\frac{1}{6}", "83": "\\frac{5}{6}" };

/**
 * A percentage the frozen generator rounded to two places (33.33%, 16.67%, 2.67%) is really a
 * third or a sixth. Show it the way exam papers do: 33 1/3 %, as a mixed fraction in LaTeX.
 */
export function roundedPercentAsMixedFraction(option: string): string {
  const mt = /^(\\\()?(\d+)\.(33|67|17|83)\s*\\?%(\\\))?$/u.exec(option.trim());
  if (!mt) return option;
  const whole = mt[2] === "0" ? "" : mt[2];
  const body = `${whole}${THIRDS[mt[3]!]}\\%`;
  return mt[1] ? `\\(${body}\\)` : `$${body}$`;
}

export function polishInterestOption(option: string): string {
  return roundedPercentAsMixedFraction(groupRupeeAmounts(unwrapPlainMathTokens(option)));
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
