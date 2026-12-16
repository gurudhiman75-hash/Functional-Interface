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

/** Fixed answer phrases that the shared option builder writes in English. */
const FIXED_PHRASES: Record<"hi" | "pa", ReadonlyArray<readonly [RegExp, string]>> = {
  hi: [[/\bCannot be determined\b/gu, "निर्धारित नहीं किया जा सकता"], [/\bBoth are equal\b/gu, "दोनों बराबर हैं"], [/\bNone of these\b/gu, "इनमें से कोई नहीं"]],
  pa: [[/\bCannot be determined\b/gu, "ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ"], [/\bBoth are equal\b/gu, "ਦੋਵੇਂ ਬਰਾਬਰ ਹਨ"], [/\bNone of these\b/gu, "ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ"]],
};

/** "उत्पादन उत्पादन बैच" -> "उत्पादन बैच": a label repeats the word the item already starts with. */
function collapseRepeatedWords(text: string): string {
  return text.replace(/(^|[\s(])([\u0900-\u097F\u0A00-\u0A7F]{3,})\s+\2(?=[\s,.?।)]|$)/gu, "$1$2");
}

function translateLabels(text: string, language: PctPolishLanguage): string {
  if (language === "en") return text;
  const labels = FORMULA_LABELS[language];
  text = collapseRepeatedWords(FIXED_PHRASES[language].reduce((t, [re, to]) => t.replace(re, to), text));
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

// Applied after labels are translated, so these see the finished Hindi/Punjabi words.
const POST_FIXES: Record<PctPolishLanguage, ReadonlyArray<readonly [RegExp, string]>> = {
  en: [],
  hi: [
    [/(पहला|दूसरा|तीसरा|चौथा) (भाग|हिस्सा|उम्मीदवार|समूह|वर्ग|व्यक्ति) (के हिस्से का|का|के|की|को|से|ने)/gu,
      (_m: string, a: string, b: string, c: string) => `${a.slice(0, -1)}े ${b} ${c === "के हिस्से का" ? "का" : c}`] as never,
    [/का मूल्य (में|को)/gu, "के मूल्य $1"],
    [/किराया (पर|का|की|के|में|से)/gu, "किराये $1"],
    [/ना बिका का प्रतिशत/gu, "न बिके हुए भाग का प्रतिशत"],
    [/(शेष|अन्य[^।?]*?) का शेष प्रतिशत/gu, "$1 का प्रतिशत"],
  ],
  pa: [
    [/(ਪਹਿਲਾ|ਦੂਜਾ|ਤੀਜਾ|ਚੌਥਾ) (ਭਾਗ|ਹਿੱਸਾ|ਉਮੀਦਵਾਰ|ਸਮੂਹ|ਵਰਗ|ਵਿਅਕਤੀ) (ਦੇ ਹਿੱਸੇ ਦਾ|ਨਾਲ ਸੰਬੰਧਿਤ|ਦਾ|ਦੇ|ਦੀ|ਨੂੰ|ਤੋਂ|ਨੇ)/gu,
      (_m: string, a: string, b: string, c: string) =>
        `${a.slice(0, -1)}ੇ ${b} ${c === "ਦੇ ਹਿੱਸੇ ਦਾ" ? "ਦਾ" : c === "ਨਾਲ ਸੰਬੰਧਿਤ" ? "ਦਾ" : c}`] as never,
    [/ਕਿਰਾਇਆ (ਉੱਤੇ|ਤੇ|ਦਾ|ਦੀ|ਦੇ|ਵਿੱਚ)/gu, "ਕਿਰਾਏ $1"],
    [/ਨਾ ਵਿਕਿਆ ਦਾ ਪ੍ਰਤੀਸ਼ਤ/gu, "ਨਾ ਵਿਕੇ ਹੋਏ ਹਿੱਸੇ ਦਾ ਪ੍ਰਤੀਸ਼ਤ"],
  ],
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
  const named0 = translateLabels(agreeGrammar(fixed, language), language);
  const named = POST_FIXES[language].reduce((text, [pattern, replacement]) => text.replace(pattern, replacement as string), named0);
  return mapSegments(rupees(named), (s) => groupNumbers(s, ","), (m) => groupNumbers(m, "{,}"));
}

export function polishPctOption(option: string, language: PctPolishLanguage): string {
  const named = translateLabels(agreeGrammar(optionPhrase(trimFloatNoise(option), language), language), language);
  return mapSegments(rupees(named), (s) => groupNumbers(s, ","), (m) => groupNumbers(m, "{,}"));
}


// ---------------------------------------------------------------------------
// Hindi/Punjabi grammar: oblique plurals and feminine agreement.
// Labels and templates are shared across many nouns, so agreement is applied
// to the finished prose (never to formulas).
// ---------------------------------------------------------------------------
const HI_OBLIQUE: Record<string, string> = {
  "छात्र": "छात्रों", "विद्यार्थी": "विद्यार्थियों", "लोग": "लोगों", "कर्मचारी": "कर्मचारियों", "यात्री": "यात्रियों",
  "श्रमिक": "श्रमिकों", "उत्तरदाता": "उत्तरदाताओं", "निवासी": "निवासियों", "आवेदक": "आवेदकों",
  "उपयोगकर्ता": "उपयोगकर्ताओं", "लड़के": "लड़कों", "लड़कियां": "लड़कियों", "लड़कियाँ": "लड़कियों", "बच्चे": "बच्चों",
  "पुरुष": "पुरुषों", "महिलाएं": "महिलाओं", "महिलाएँ": "महिलाओं", "मतदाता": "मतदाताओं", "डिब्बे": "डिब्बों",
  "इकाइयाँ": "इकाइयों", "वस्तुएँ": "वस्तुओं", "परिवार": "परिवारों", "प्रतिक्रियाएँ": "प्रतिक्रियाओं",
  "प्रतिक्रियाएं": "प्रतिक्रियाओं", "बोरियां": "बोरियों", "अभ्यर्थी": "अभ्यर्थियों", "सदस्य": "सदस्यों", "किसान": "किसानों",
};
const PA_OBLIQUE: Record<string, string> = {
  "ਵਿਦਿਆਰਥੀ": "ਵਿਦਿਆਰਥੀਆਂ", "ਕਰਮਚਾਰੀ": "ਕਰਮਚਾਰੀਆਂ", "ਯਾਤਰੀ": "ਯਾਤਰੀਆਂ", "ਮਜ਼ਦੂਰ": "ਮਜ਼ਦੂਰਾਂ", "ਲੋਕ": "ਲੋਕਾਂ",
  "ਲੜਕੇ": "ਲੜਕਿਆਂ", "ਬੱਚੇ": "ਬੱਚਿਆਂ", "ਮਰਦ": "ਮਰਦਾਂ", "ਮਤਦਾਤਾ": "ਮਤਦਾਤਿਆਂ", "ਨਿਵਾਸੀ": "ਨਿਵਾਸੀਆਂ",
  "ਵਰਤੋਂਕਾਰ": "ਵਰਤੋਂਕਾਰਾਂ", "ਉੱਤਰਦਾਤਾ": "ਉੱਤਰਦਾਤਿਆਂ", "ਅਰਜ਼ੀਕਾਰ": "ਅਰਜ਼ੀਕਾਰਾਂ", "ਡੱਬੇ": "ਡੱਬਿਆਂ", "ਪਰਿਵਾਰ": "ਪਰਿਵਾਰਾਂ",
};
const HI_FEM = "जनसंख्या|संख्या|आय|आमदनी|बिक्री|उपस्थिति|खपत|उपज|वर्षा|जमा|राशि|मांग|क्षमता|वसूली|मात्रा|बचत";
const PA_FEM = "ਤਨਖ਼ਾਹ|ਤਨਖਾਹ|ਆਮਦਨ|ਆਬਾਦੀ|ਵਿਕਰੀ|ਹਾਜ਼ਰੀ|ਗਿਣਤੀ|ਖਪਤ|ਵਰਖਾ|ਕੀਮਤ|ਰਕਮ|ਮੰਗ|ਸਮਰੱਥਾ|ਵਸੂਲੀ|ਮਾਤਰਾ|ਬਚਤ";
const HI_W = "[\\u0900-\\u0963\\u0966-\\u097f]";
const PA_W = "[\\u0a00-\\u0a7f]";

function obliquePlural(text: string, table: Record<string, string>, word: string, post: string, guard: string[], same: [string, string]): string {
  const nouns = Object.keys(table).sort((a, b) => b.length - a.length).join("|");
  const re = new RegExp(`(?<!${word})((?:${guard.join("|")}|${same[0]})\\s+)?(${nouns})(?=\\s+(?:${post})(?!${word}))`, "gu");
  return text.replace(re, (match, lead: string | undefined, noun: string) => {
    if (!lead) return table[noun]!;
    const lw = lead.trim();
    return lw === same[0] ? `${same[1]} ${table[noun]}` : match;
  });
}

function agreeHindi(text: string): string {
  let t = obliquePlural(text, HI_OBLIQUE, HI_W, "में से|में|की|का|के|को|से|पर|ने", ["एक", "प्रत्येक", "हर", "किसी", "कोई", "इस", "उस"], ["उसी", "उन्हीं"]);
  const fem = `(?<!${HI_W})(?:${HI_FEM})(?!${HI_W})`;
  t = t.replace(new RegExp(`(नया|पुराना) ((?:${HI_W}+ ){0,2}?)(${HI_FEM})(?!${HI_W})`, "gu"), (_m, a: string, mid: string, n: string) => `${a === "नया" ? "नई" : "पुरानी"} ${mid}${n}`);
  t = t.replace(new RegExp(`(${fem})(?:,| )\\s*(?:अपने )?(?:मूल )?(?:मान )?(?:का|के) (\\d[\\d,.]*%) (हो जाता|रह जाता|होता)`, "gu"),
    (m, n: string, pct: string, v: string) => m.replace(v, v.replace("ता", "ती")));
  t = t.replace(new RegExp(`(${fem}) ((?:₹)?[\\d,.]+) (था|हो जाता|रह जाता)(?!${HI_W})`, "gu"),
    (m, _n: string, _v: string, verb: string) => m.replace(new RegExp(`${verb}$`, "u"), verb === "था" ? "थी" : verb.replace("ता", "ती")));
  t = t.replace(new RegExp(`(${fem}) (को (?:[^।]{0,30}?))(बढ़ाया|घटाया) गया`, "gu"), (_m, n: string, mid: string, v: string) => `${n} ${mid}${v === "बढ़ाया" ? "बढ़ाई" : "घटाई"} गई`);
  return t;
}

function agreePunjabi(text: string): string {
  let t = obliquePlural(text, PA_OBLIQUE, PA_W, "ਵਿੱਚੋਂ|ਵਿੱਚ|ਦੀ|ਦਾ|ਦੇ|ਨੂੰ|ਤੋਂ|ਤੇ|ਨੇ", ["ਇੱਕ", "ਹਰ", "ਕਿਸੇ", "ਕੋਈ", "ਇਸ", "ਉਸ"], ["ਉਸੇ", "ਉਹਨਾਂ"]);
  const fem = `(?<!${PA_W})(?:${PA_FEM})(?!${PA_W})`;
  t = t.replace(new RegExp(`(ਨਵਾਂ|ਪੁਰਾਣਾ) ((?:${PA_W}+ ){0,2}?)(${PA_FEM})(?!${PA_W})`, "gu"), (_m, a: string, mid: string, n: string) => `${a === "ਨਵਾਂ" ? "ਨਵੀਂ" : "ਪੁਰਾਣੀ"} ${mid}${n}`);
  t = t.replace(new RegExp(`(${fem}) ((?:₹)?[\\d,.]+) (ਹੋ ਜਾਂਦਾ|ਰਹਿ ਜਾਂਦਾ)(?!${PA_W})`, "gu"), (m, _n: string, _v: string, verb: string) => m.replace(verb, verb.replace("ਦਾ", "ਦੀ")));
  t = t.replace(new RegExp(`(${fem})(?:,| )\\s*(?:ਆਪਣੇ )?(?:ਮੂਲ )?(?:ਮੁੱਲ )?(?:ਦਾ|ਦੇ) (\\d[\\d,.]*%) (ਹੋ ਜਾਂਦਾ|ਰਹਿ ਜਾਂਦਾ|ਹੁੰਦਾ)`, "gu"), (m, _n: string, _p: string, v: string) => m.replace(v, v.replace("ਦਾ", "ਦੀ")));
  return t;
}

// "₹750 राशि से अधिक" -> "₹750 से अधिक": the unit word adds nothing after a currency amount.
function optionPhrase(text: string, language: PctPolishLanguage): string {
  if (language === "hi") return text.replace(/(₹\s?[\d,.]+|Rs\.\s?[\d,.]+) राशि (से|के)/gu, "$1 $2").replace(/, (₹|Rs\.)/gu, " $1");
  if (language === "pa") return text.replace(/(₹\s?[\d,.]+|Rs\.\s?[\d,.]+) ਰਕਮ (ਨਾਲ|ਦੇ)/gu, "$1 $2").replace(/, (₹|Rs\.)/gu, " $1");
  return text;
}

function agreeGrammar(text: string, language: PctPolishLanguage): string {
  if (language === "en") return text;
  const fix = language === "hi" ? agreeHindi : agreePunjabi;
  return mapSegments(text, fix, (m) => m);
}

function polishLine(line: string, language: PctPolishLanguage): string {
  const labelled = translateLabels(agreeGrammar(line, language), language);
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
