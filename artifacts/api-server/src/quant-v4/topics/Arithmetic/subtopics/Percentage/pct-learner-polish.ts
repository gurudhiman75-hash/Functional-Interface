/**
 * Presentation-only clean-up for Percentage (PCT-001..007) questions, applied at
 * the Question Studio preview step. It never changes a number, an option order or
 * an answer, so saved seeds still replay to the same question.
 *
 *  - "Rs. 20000" becomes "₹20,000", and 5+ digit numbers use Indian grouping
 *    (inside formulas the comma is written as {,} so it does not add spacing).
 *  - "\Rightarrow =54\%" loses its stray "=", and bare words inside formulas are
 *    wrapped in \text{}.
 *  - A last line that only repeats the answer the line above already states is dropped.
 *  - Hindi/Punjabi: English formula labels, names and place words are written in the
 *    learner's own script.
 */
export type PctPolishLanguage = "en" | "hi" | "pa";

const NAMES: Record<"hi" | "pa", Record<string, string>> = {
  hi: { Aman: "अमन", Bharat: "भरत", Riya: "रिया", Karan: "करण", Charan: "चरण", Meera: "मीरा" },
  pa: { Aman: "ਅਮਨ", Bharat: "ਭਰਤ", Riya: "ਰੀਆ", Karan: "ਕਰਨ", Charan: "ਚਰਨ", Meera: "ਮੀਰਾ" },
};

/** Place and object words that precede a letter label ("Town A"). */
const NOUNS: Record<"hi" | "pa", Record<string, string>> = {
  hi: { Town: "नगर", Unit: "इकाई", Article: "वस्तु", Route: "मार्ग", Warehouse: "गोदाम", Product: "उत्पाद", Store: "दुकान", Section: "खंड", Block: "ब्लॉक", Candidate: "उम्मीदवार", Factory: "कारखाना" },
  pa: { Town: "ਸ਼ਹਿਰ", Unit: "ਇਕਾਈ", Article: "ਵਸਤੂ", Route: "ਰੂਟ", Warehouse: "ਗੋਦਾਮ", Product: "ਉਤਪਾਦ", Store: "ਦੁਕਾਨ", Section: "ਭਾਗ", Block: "ਬਲਾਕ", Candidate: "ਉਮੀਦਵਾਰ", Factory: "ਫੈਕਟਰੀ" },
};

/** English formula labels that reach Hindi/Punjabi explanations untranslated. */
const FORMULA_LABELS: Record<"hi" | "pa", Record<string, string>> = {
  hi: {
    "Acid": "अम्ल", "Alcohol": "अल्कोहल", "Alcohol added": "मिलाया गया अल्कोहल", "Dry solid": "शुष्क ठोस",
    "Dry weight": "सूखा भार", "Effective gap": "प्रभावी अंतर", "Final volume": "अंतिम मात्रा", "Fresh weight": "ताज़ा भार",
    "Known part": "ज्ञात भाग", "New base": "नया आधार", "Non-alcohol": "अल्कोहल रहित भाग", "Radius factor": "त्रिज्या का अनुपात",
    "Remaining": "शेष", "Remaining fraction": "शेष भिन्न", "Side factor": "भुजा का अनुपात", "Solid matter": "ठोस पदार्थ",
    "Solute added": "मिलाया गया विलेय", "Water": "जल",
  },
  pa: {
    "Acid": "ਤੇਜ਼ਾਬ", "Alcohol": "ਅਲਕੋਹਲ", "Alcohol added": "ਮਿਲਾਇਆ ਗਿਆ ਅਲਕੋਹਲ", "Dry solid": "ਸੁੱਕਾ ਠੋਸ",
    "Dry weight": "ਸੁੱਕਾ ਭਾਰ", "Effective gap": "ਅਸਰਦਾਰ ਅੰਤਰ", "Final volume": "ਅੰਤਿਮ ਮਾਤਰਾ", "Fresh weight": "ਤਾਜ਼ਾ ਭਾਰ",
    "Known part": "ਜਾਣਿਆ ਹਿੱਸਾ", "New base": "ਨਵਾਂ ਆਧਾਰ", "Non-alcohol": "ਗੈਰ-ਅਲਕੋਹਲ ਹਿੱਸਾ", "Radius factor": "ਅਰਧ-ਵਿਆਸ ਦਾ ਅਨੁਪਾਤ",
    "Remaining": "ਬਾਕੀ", "Remaining fraction": "ਬਾਕੀ ਭਿੰਨ", "Side factor": "ਭੁਜਾ ਦਾ ਅਨੁਪਾਤ", "Solid matter": "ਠੋਸ ਪਦਾਰਥ",
    "Solute added": "ਮਿਲਾਇਆ ਗਿਆ ਘੁਲਣਸ਼ੀਲ", "Water": "ਪਾਣੀ",
  },
};

/** 12000 -> 12,000; 120000 -> 1,20,000. */
function groupIndian(digits: string, separator: string): string {
  if (digits.length <= 3) return digits;
  const tail = digits.slice(-3);
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/gu, separator);
  return `${head}${separator}${tail}`;
}

/** Group whole numbers of five or more digits that are not already grouped. */
function groupNumbers(text: string, separator: string): string {
  return text.replace(/(?<![\d.])(\d{5,})(?!\d)(\.\d+)?/gu, (_m, digits: string, decimals?: string) =>
    `${groupIndian(digits, separator)}${decimals ?? ""}`);
}

const MATH_SEGMENT = /\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$[^$\n]*\$/gu;

/** Apply `plain` to ordinary text and `math` to formula segments. */
function mapSegments(text: string, plain: (s: string) => string, math: (s: string) => string): string {
  let out = "";
  let last = 0;
  for (const match of text.matchAll(MATH_SEGMENT)) {
    const start = match.index ?? 0;
    out += plain(text.slice(last, start)) + math(match[0]);
    last = start + match[0].length;
  }
  return out + plain(text.slice(last));
}

/** Words inside a formula that are not wrapped in \text{} (e.g. "boys=35\%" or "लड़के=55\%"). */
function wrapBareWords(math: string): string {
  const indic = /[\u0900-\u097F\u0A00-\u0A7F]+/gu;
  return math
    .replace(/Rs\.\s*/gu, "\\text{₹}")
    .split(/(\\text\{[^}]*\})/gu)
    .map((part) => (part.startsWith("\\text{")
      ? part
      : part.replace(/(?<![\\A-Za-z])([A-Za-z]{3,})(?![A-Za-z])/gu, "\\text{$1}").replace(indic, (word) => `\\text{${word}}`)))
    .join("");
}

function translateLabels(text: string, language: PctPolishLanguage): string {
  if (language === "en") return text;
  const labels = FORMULA_LABELS[language];
  let out = text.replace(/\\text\{\s*of\s*\}/gu, "\\times ");
  out = out.replace(/\\text\{([^}]*)\}/gu, (whole, label: string) => (labels[label] ? `\\text{${labels[label]}}` : whole));
  const nouns = NOUNS[language];
  out = out.replace(/\b(Town|Unit|Article|Route|Warehouse|Product|Store|Section|Block|Candidate|Factory)\b/gu, (_m, noun: string) => nouns[noun]!);
  const names = NAMES[language];
  return out.replace(/\b(Aman|Bharat|Riya|Karan|Charan|Meera)\b/gu, (_m, name: string) => names[name]!);
}

function rupees(text: string): string {
  return text
    .replace(/\bRs\.\s*(\d[\d,]*(?:\.\d+)?)/gu, "₹$1")
    .replace(/\bRs\.\s*/gu, "₹");
}

const FIXES: Record<PctPolishLanguage, ReadonlyArray<readonly [RegExp, string]>> = {
  en: [[/\b[Ff]ind the remaining percentage for (?:the )?remaining\b/gu, "Find the remaining percentage"]],
  hi: [[/शेष के लिए शेष प्रतिशत ज्ञात कीजिए/gu, "शेष प्रतिशत ज्ञात कीजिए"]],
  pa: [[/ਬਾਕੀ ਲਈ ਬਚਿਆ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ/gu, "ਬਚਿਆ ਹੋਇਆ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ"]],
};

// Floating-point noise such as 5560.000000000002 must never reach a learner.
function trimFloatNoise(text: string): string {
  return text.replace(/(?<![\d.])(\d+)\.(\d{7,})(?!\d)/gu, (match) => {
    const rounded = Math.round(Number(match) * 10000) / 10000;
    return Number.isFinite(rounded) ? String(rounded) : match;
  });
}

export function polishPctStem(stem: string, language: PctPolishLanguage): string {
  const fixed = FIXES[language].reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), trimFloatNoise(stem));
  const named = translateLabels(fixed, language);
  return mapSegments(rupees(named), (s) => groupNumbers(s, ","), (m) => groupNumbers(m, "{,}"));
}

export function polishPctOption(option: string, language: PctPolishLanguage): string {
  const named = translateLabels(trimFloatNoise(option), language);
  return mapSegments(rupees(named), (s) => groupNumbers(s, ","), (m) => groupNumbers(m, "{,}"));
}

function polishLine(line: string, language: PctPolishLanguage): string {
  const labelled = translateLabels(line, language);
  const cleaned = mapSegments(
    rupees(labelled),
    (s) => groupNumbers(s, ","),
    (m) => groupNumbers(wrapBareWords(m.replace(/\\Rightarrow\s*=\s*/gu, "\\Rightarrow ")), "{,}"),
  );
  return cleaned;
}

/** The numeric value a formula line ends with ("... = 15\%" -> "15"). */
function finalValue(mathOnlyLine: string): string | null {
  const body = mathOnlyLine.replace(/^\s*(\$\$|\\\[)/u, "").replace(/(\$\$|\\\])\s*$/u, "");
  if (!/\\text\{[^}]*\}\s*=/u.test(body)) return null;
  const match = /=\s*(-?[\d{},.]+)(?:\\%|\\text\{[^}]*\})?\s*$/u.exec(body);
  return match ? match[1]!.replace(/\{,\}|,/gu, "") : null;
}

const MATH_ONLY = /^\s*(?:\$\$[\s\S]*\$\$|\\\[[\s\S]*\\\])\s*$/u;

export function polishPctExplanationLines(lines: readonly string[], language: PctPolishLanguage): string[] {
  const polished = lines.map((line) => polishLine(trimFloatNoise(String(line ?? "")), language));
  const last = polished[polished.length - 1];
  const before = polished[polished.length - 2];
  if (polished.length >= 2 && last && before && MATH_ONLY.test(last) && !MATH_ONLY.test(before)) {
    const value = finalValue(last);
    const stated = before.replace(/\{,\}|,/gu, "");
    if (value && new RegExp(`(?<![\\d.])${value.replace(/\./gu, "\\.")}(?!\\d|\\.\\d)`, "u").test(stated)) return polished.slice(0, -1);
  }
  return polished;
}
