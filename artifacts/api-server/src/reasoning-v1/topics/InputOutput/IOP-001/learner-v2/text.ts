// IOP-001 learner layer v2: exam-style wording in English, Hindi and Punjabi.
//
// Machine tokens (the words and numbers on an input line) stay exactly as the
// machine prints them in every language, as in bilingual banking papers where
// the alphabetical order is the English one. Everything else is written in the
// learner's language.

export type IopLearnerLanguage = "en" | "hi" | "pa";
export type IopLearnerFormat = "NEW_INPUT" | "SAME_INPUT";
export type IopSide = "L" | "R";

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"] as const;

export function roman(value: number): string {
  const result = ROMAN[value];
  if (!result) throw new Error(`No Roman numeral for ${value}`);
  return result;
}

const EN_ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
const HI_ORD = ["", "पहला", "दूसरा", "तीसरा", "चौथा", "पाँचवाँ", "छठा", "सातवाँ", "आठवाँ", "नौवाँ", "दसवाँ", "ग्यारहवाँ", "बारहवाँ"];
const HI_ORD_OBL = ["", "पहले", "दूसरे", "तीसरे", "चौथे", "पाँचवें", "छठे", "सातवें", "आठवें", "नौवें", "दसवें", "ग्यारहवें", "बारहवें"];
const PA_ORD = ["", "ਪਹਿਲਾ", "ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ", "ਪੰਜਵਾਂ", "ਛੇਵਾਂ", "ਸੱਤਵਾਂ", "ਅੱਠਵਾਂ", "ਨੌਵਾਂ", "ਦਸਵਾਂ", "ਗਿਆਰ੍ਹਵਾਂ", "ਬਾਰ੍ਹਵਾਂ"];
const PA_ORD_OBL = ["", "ਪਹਿਲੇ", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ", "ਪੰਜਵੇਂ", "ਛੇਵੇਂ", "ਸੱਤਵੇਂ", "ਅੱਠਵੇਂ", "ਨੌਵੇਂ", "ਦਸਵੇਂ", "ਗਿਆਰ੍ਹਵੇਂ", "ਬਾਰ੍ਹਵੇਂ"];

function pick(table: readonly string[], value: number): string {
  const result = table[value];
  if (!result) throw new Error(`No ordinal for ${value}`);
  return result;
}

export function ordinal(language: IopLearnerLanguage, value: number, oblique = false): string {
  if (language === "hi") return pick(oblique ? HI_ORD_OBL : HI_ORD, value);
  if (language === "pa") return pick(oblique ? PA_ORD_OBL : PA_ORD, value);
  return pick(EN_ORD, value);
}

export function stepLabel(language: IopLearnerLanguage, step: number): string {
  if (step === 0) return inputLabel(language);
  if (language === "hi") return `चरण ${step}`;
  if (language === "pa") return `ਪੜਾਅ ${step}`;
  return `Step ${roman(step)}`;
}

export function inputLabel(language: IopLearnerLanguage): string {
  if (language === "hi") return "इनपुट";
  if (language === "pa") return "ਇਨਪੁੱਟ";
  return "Input";
}

export function newInputLabel(language: IopLearnerLanguage): string {
  if (language === "hi") return "नया इनपुट";
  if (language === "pa") return "ਨਵਾਂ ਇਨਪੁੱਟ";
  return "New input";
}

/** "the left end" / "बाएँ छोर" / "ਖੱਬੇ ਸਿਰੇ" */
export function endWord(language: IopLearnerLanguage, side: IopSide): string {
  if (language === "hi") return side === "L" ? "बाएँ छोर" : "दाएँ छोर";
  if (language === "pa") return side === "L" ? "ਖੱਬੇ ਸਿਰੇ" : "ਸੱਜੇ ਸਿਰੇ";
  return side === "L" ? "the left end" : "the right end";
}

/** Answer text for a position, e.g. "Third from the right end". */
export function positionAnswer(language: IopLearnerLanguage, side: IopSide, position: number): string {
  if (language === "hi") return `${endWord(language, side)} से ${ordinal(language, position)}`;
  if (language === "pa") return `${endWord(language, side)} ਤੋਂ ${ordinal(language, position)}`;
  const word = ordinal(language, position);
  return `${word[0]!.toUpperCase()}${word.slice(1)} from ${endWord(language, side)}`;
}

export function quote(token: string): string {
  return `'${token}'`;
}

export function listJoin(language: IopLearnerLanguage, items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  const and = language === "hi" ? "और" : language === "pa" ? "ਅਤੇ" : "and";
  return `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
}

export function answerLine(language: IopLearnerLanguage, answer: string): string {
  if (language === "hi") return `अतः उत्तर ${answer} है।`;
  if (language === "pa") return `ਇਸ ਲਈ ਉੱਤਰ ${answer} ਹੈ।`;
  return `So, the answer is ${answer}.`;
}

// ---------------------------------------------------------------------------
// Directions (the shared caselet text)
// ---------------------------------------------------------------------------

export type IopMachineShape = "WORDS" | "NUMBERS" | "MIXED" | "CHANGING_WORDS" | "CHANGING_NUMBERS" | "CHANGING_MIXED" | "BOXES";

export function directions(language: IopLearnerLanguage, shape: IopMachineShape, format: IopLearnerFormat): string {
  if (language === "hi") return directionsHi(shape, format);
  if (language === "pa") return directionsPa(shape, format);
  return directionsEn(shape, format);
}

function directionsEn(shape: IopMachineShape, format: IopLearnerFormat): string {
  const head = "Directions: Study the following information carefully and answer the questions given below.";
  if (shape === "BOXES") {
    return `${head}\nA number machine works on six boxes, numbered 1 to 6 from left to right, each holding two numbers. In each step it carries out a fixed operation on the numbers. The following is an illustration of an input and its steps.`;
  }
  const machine = shape === "WORDS" || shape === "CHANGING_WORDS"
    ? "word arrangement machine"
    : shape === "NUMBERS" || shape === "CHANGING_NUMBERS"
      ? "number arrangement machine"
      : "word and number arrangement machine";
  const line = shape === "WORDS" || shape === "CHANGING_WORDS"
    ? "an input line of words"
    : shape === "NUMBERS" || shape === "CHANGING_NUMBERS"
      ? "an input line of numbers"
      : "an input line of words and numbers";
  const verb = shape.startsWith("CHANGING") ? "rearranges and changes them" : "rearranges them";
  const tail = format === "NEW_INPUT"
    ? "The following is an illustration of input and rearrangement."
    : "The following is an input and the first steps of its rearrangement.";
  return `${head}\nWhen a ${machine} is given ${line}, it ${verb} following a particular rule in each step. ${tail}`;
}

function directionsHi(shape: IopMachineShape, format: IopLearnerFormat): string {
  const head = "निर्देश: नीचे दी गई जानकारी का ध्यानपूर्वक अध्ययन कीजिए और दिए गए प्रश्नों के उत्तर दीजिए।";
  if (shape === "BOXES") {
    return `${head}\nएक संख्या मशीन छह खानों पर काम करती है। खाने बाएँ से दाएँ 1 से 6 तक क्रमांकित हैं और हर खाने में दो संख्याएँ हैं। हर चरण में मशीन इन संख्याओं पर एक निश्चित क्रिया करती है। नीचे एक इनपुट और उसके चरणों का उदाहरण दिया गया है।`;
  }
  const machine = shape === "WORDS" || shape === "CHANGING_WORDS"
    ? "शब्द व्यवस्था मशीन"
    : shape === "NUMBERS" || shape === "CHANGING_NUMBERS"
      ? "संख्या व्यवस्था मशीन"
      : "शब्द और संख्या व्यवस्था मशीन";
  const line = shape === "WORDS" || shape === "CHANGING_WORDS"
    ? "शब्दों की एक इनपुट पंक्ति"
    : shape === "NUMBERS" || shape === "CHANGING_NUMBERS"
      ? "संख्याओं की एक इनपुट पंक्ति"
      : "शब्दों और संख्याओं की एक इनपुट पंक्ति";
  const verb = shape.startsWith("CHANGING") ? "उन्हें पुनर्व्यवस्थित करती है और बदलती है" : "उन्हें पुनर्व्यवस्थित करती है";
  const tail = format === "NEW_INPUT"
    ? "नीचे इनपुट और उसकी पुनर्व्यवस्था का एक उदाहरण दिया गया है।"
    : "नीचे एक इनपुट और उसकी पुनर्व्यवस्था के शुरुआती चरण दिए गए हैं।";
  return `${head}\nजब एक ${machine} को ${line} दी जाती है, तो वह हर चरण में एक विशेष नियम के अनुसार ${verb}। ${tail}`;
}

function directionsPa(shape: IopMachineShape, format: IopLearnerFormat): string {
  const head = "ਨਿਰਦੇਸ਼: ਹੇਠਾਂ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ ਅਤੇ ਦਿੱਤੇ ਗਏ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।";
  if (shape === "BOXES") {
    return `${head}\nਇੱਕ ਸੰਖਿਆ ਮਸ਼ੀਨ ਛੇ ਖਾਨਿਆਂ 'ਤੇ ਕੰਮ ਕਰਦੀ ਹੈ। ਖਾਨੇ ਖੱਬੇ ਤੋਂ ਸੱਜੇ 1 ਤੋਂ 6 ਤੱਕ ਨੰਬਰ ਕੀਤੇ ਹੋਏ ਹਨ ਅਤੇ ਹਰ ਖਾਨੇ ਵਿੱਚ ਦੋ ਸੰਖਿਆਵਾਂ ਹਨ। ਹਰ ਪੜਾਅ ਵਿੱਚ ਮਸ਼ੀਨ ਇਨ੍ਹਾਂ ਸੰਖਿਆਵਾਂ 'ਤੇ ਇੱਕ ਨਿਸ਼ਚਿਤ ਕਿਰਿਆ ਕਰਦੀ ਹੈ। ਹੇਠਾਂ ਇੱਕ ਇਨਪੁੱਟ ਅਤੇ ਉਸਦੇ ਪੜਾਵਾਂ ਦੀ ਉਦਾਹਰਨ ਦਿੱਤੀ ਗਈ ਹੈ।`;
  }
  const machine = shape === "WORDS" || shape === "CHANGING_WORDS"
    ? "ਸ਼ਬਦ ਤਰਤੀਬ ਮਸ਼ੀਨ"
    : shape === "NUMBERS" || shape === "CHANGING_NUMBERS"
      ? "ਸੰਖਿਆ ਤਰਤੀਬ ਮਸ਼ੀਨ"
      : "ਸ਼ਬਦ ਅਤੇ ਸੰਖਿਆ ਤਰਤੀਬ ਮਸ਼ੀਨ";
  const line = shape === "WORDS" || shape === "CHANGING_WORDS"
    ? "ਸ਼ਬਦਾਂ ਦੀ ਇੱਕ ਇਨਪੁੱਟ ਕਤਾਰ"
    : shape === "NUMBERS" || shape === "CHANGING_NUMBERS"
      ? "ਸੰਖਿਆਵਾਂ ਦੀ ਇੱਕ ਇਨਪੁੱਟ ਕਤਾਰ"
      : "ਸ਼ਬਦਾਂ ਅਤੇ ਸੰਖਿਆਵਾਂ ਦੀ ਇੱਕ ਇਨਪੁੱਟ ਕਤਾਰ";
  const verb = shape.startsWith("CHANGING") ? "ਉਨ੍ਹਾਂ ਨੂੰ ਮੁੜ ਤਰਤੀਬ ਦਿੰਦੀ ਹੈ ਅਤੇ ਬਦਲਦੀ ਹੈ" : "ਉਨ੍ਹਾਂ ਨੂੰ ਮੁੜ ਤਰਤੀਬ ਦਿੰਦੀ ਹੈ";
  const tail = format === "NEW_INPUT"
    ? "ਹੇਠਾਂ ਇਨਪੁੱਟ ਅਤੇ ਉਸਦੀ ਮੁੜ-ਤਰਤੀਬ ਦੀ ਇੱਕ ਉਦਾਹਰਨ ਦਿੱਤੀ ਗਈ ਹੈ।"
    : "ਹੇਠਾਂ ਇੱਕ ਇਨਪੁੱਟ ਅਤੇ ਉਸਦੀ ਮੁੜ-ਤਰਤੀਬ ਦੇ ਸ਼ੁਰੂਆਤੀ ਪੜਾਅ ਦਿੱਤੇ ਗਏ ਹਨ।";
  return `${head}\nਜਦੋਂ ਇੱਕ ${machine} ਨੂੰ ${line} ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਉਹ ਹਰ ਪੜਾਅ ਵਿੱਚ ਇੱਕ ਖਾਸ ਨਿਯਮ ਅਨੁਸਾਰ ${verb}। ${tail}`;
}

export function lastStepNote(language: IopLearnerLanguage, last: number): string {
  if (language === "hi") return `${stepLabel(language, last)} इस व्यवस्था का अंतिम चरण है।`;
  if (language === "pa") return `${stepLabel(language, last)} ਇਸ ਤਰਤੀਬ ਦਾ ਆਖਰੀ ਪੜਾਅ ਹੈ।`;
  return `${stepLabel(language, last)} is the last step of the above arrangement.`;
}

export function newInputLead(language: IopLearnerLanguage): string {
  if (language === "hi") return "ऊपर के चरणों में अपनाए गए नियम के अनुसार, नीचे दिए गए नए इनपुट के लिए प्रश्नों के उत्तर दीजिए।";
  if (language === "pa") return "ਉੱਪਰਲੇ ਪੜਾਵਾਂ ਵਿੱਚ ਵਰਤੇ ਗਏ ਨਿਯਮ ਅਨੁਸਾਰ, ਹੇਠਾਂ ਦਿੱਤੇ ਨਵੇਂ ਇਨਪੁੱਟ ਲਈ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।";
  return "As per the rule followed in the above steps, answer the questions for the new input given below.";
}

export function andSoOn(language: IopLearnerLanguage): string {
  if (language === "hi") return "इसी प्रकार व्यवस्था पूरी होने तक चरण चलते रहते हैं।";
  if (language === "pa") return "ਇਸੇ ਤਰ੍ਹਾਂ ਤਰਤੀਬ ਪੂਰੀ ਹੋਣ ਤੱਕ ਪੜਾਅ ਚੱਲਦੇ ਰਹਿੰਦੇ ਹਨ।";
  return "And so on, until the arrangement is complete.";
}

export function sameInputLead(language: IopLearnerLanguage): string {
  if (language === "hi") return "इसी नियम से व्यवस्था पूरी कीजिए और नीचे दिए गए प्रश्नों के उत्तर दीजिए।";
  if (language === "pa") return "ਇਸੇ ਨਿਯਮ ਨਾਲ ਤਰਤੀਬ ਪੂਰੀ ਕਰੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।";
  return "Follow the same rule to complete the arrangement and answer the questions given below.";
}

// ---------------------------------------------------------------------------
// Rules, written the way a teacher would say them
// ---------------------------------------------------------------------------

type RuleSet = Readonly<Record<IopLearnerLanguage, string>>;

const IN_PLACE: RuleSet = {
  en: "If the element to be moved is already in its place, it stays there and the machine goes on to the next one; this is not counted as a separate step.",
  hi: "यदि जिस तत्व की बारी है वह पहले से अपने स्थान पर है, तो वह वहीं रहता है और मशीन अगले तत्व पर चली जाती है; इसे अलग चरण नहीं गिना जाता।",
  pa: "ਜੇ ਜਿਸ ਤੱਤ ਦੀ ਵਾਰੀ ਹੈ ਉਹ ਪਹਿਲਾਂ ਹੀ ਆਪਣੀ ਥਾਂ 'ਤੇ ਹੈ, ਤਾਂ ਉਹ ਉੱਥੇ ਹੀ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਮਸ਼ੀਨ ਅਗਲੇ ਤੱਤ ਵੱਲ ਚਲੀ ਜਾਂਦੀ ਹੈ; ਇਸਨੂੰ ਵੱਖਰਾ ਪੜਾਅ ਨਹੀਂ ਗਿਣਿਆ ਜਾਂਦਾ।",
};

const RULES: Readonly<Record<string, RuleSet>> = {
  QL001_WORD_ALPHA_ASC_LEFT: {
    en: "In each step, the word that comes first in alphabetical order, among the words not yet arranged, moves to the left end, just after the words already arranged.",
    hi: "हर चरण में, अभी तक व्यवस्थित न हुए शब्दों में से जो शब्द अंग्रेज़ी वर्णमाला क्रम में सबसे पहले आता है, वह बाएँ छोर पर पहले से व्यवस्थित शब्दों के ठीक बाद आ जाता है।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ, ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਏ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਜਿਹੜਾ ਸ਼ਬਦ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ, ਉਹ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਸ਼ਬਦਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆ ਜਾਂਦਾ ਹੈ।",
  },
  QL001_WORD_ALPHA_DESC_RIGHT: {
    en: "In each step, the word that comes last in alphabetical order, among the words not yet arranged, moves to the right end, just before the words already arranged.",
    hi: "हर चरण में, अभी तक व्यवस्थित न हुए शब्दों में से जो शब्द अंग्रेज़ी वर्णमाला क्रम में सबसे बाद में आता है, वह दाएँ छोर पर पहले से व्यवस्थित शब्दों के ठीक पहले आ जाता है।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ, ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਏ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਜਿਹੜਾ ਸ਼ਬਦ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਬਾਅਦ ਵਿੱਚ ਆਉਂਦਾ ਹੈ, ਉਹ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਸ਼ਬਦਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਆ ਜਾਂਦਾ ਹੈ।",
  },
  QL001_NUMBER_ASC_LEFT: {
    en: "In each step, the smallest number not yet arranged moves to the left end, just after the numbers already arranged.",
    hi: "हर चरण में, अभी तक व्यवस्थित न हुई संख्याओं में से सबसे छोटी संख्या बाएँ छोर पर पहले से व्यवस्थित संख्याओं के ठीक बाद आ जाती है।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ, ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਈਆਂ ਸੰਖਿਆਵਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆ ਜਾਂਦੀ ਹੈ।",
  },
  QL001_WORD_LENGTH_ASC_LEFT: {
    en: "In each step, the shortest word (the one with the fewest letters) not yet arranged moves to the left end, just after the words already arranged.",
    hi: "हर चरण में, अभी तक व्यवस्थित न हुए शब्दों में से सबसे कम अक्षरों वाला शब्द बाएँ छोर पर पहले से व्यवस्थित शब्दों के ठीक बाद आ जाता है।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ, ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਏ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਘੱਟ ਅੱਖਰਾਂ ਵਾਲਾ ਸ਼ਬਦ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਸ਼ਬਦਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆ ਜਾਂਦਾ ਹੈ।",
  },
  QL001_NUMBER_DIGIT_SUM_ASC_LEFT: {
    en: "In each step, the number with the smallest sum of digits, among the numbers not yet arranged, moves to the left end, just after the numbers already arranged.",
    hi: "हर चरण में, अभी तक व्यवस्थित न हुई संख्याओं में से जिस संख्या के अंकों का योग सबसे कम है, वह बाएँ छोर पर पहले से व्यवस्थित संख्याओं के ठीक बाद आ जाती है।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ, ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚੋਂ ਜਿਸ ਸੰਖਿਆ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ਸਭ ਤੋਂ ਘੱਟ ਹੈ, ਉਹ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਈਆਂ ਸੰਖਿਆਵਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆ ਜਾਂਦੀ ਹੈ।",
  },
  QL001_WORD_LENGTH_DESC_RIGHT: {
    en: "In each step, the longest word (the one with the most letters) not yet arranged moves to the right end, just before the words already arranged.",
    hi: "हर चरण में, अभी तक व्यवस्थित न हुए शब्दों में से सबसे अधिक अक्षरों वाला शब्द दाएँ छोर पर पहले से व्यवस्थित शब्दों के ठीक पहले आ जाता है।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ, ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਏ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਵੱਧ ਅੱਖਰਾਂ ਵਾਲਾ ਸ਼ਬਦ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਸ਼ਬਦਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਆ ਜਾਂਦਾ ਹੈ।",
  },
  QL002_BLOCKED_001: {
    en: "First the numbers are arranged, one in each step: the smallest number not yet arranged moves to the left end, just after the elements already arranged. When all the numbers are done, the words are arranged in the same way: the word that comes first in alphabetical order moves to the left, just after the elements already arranged.",
    hi: "पहले संख्याएँ व्यवस्थित होती हैं, हर चरण में एक: अभी तक व्यवस्थित न हुई सबसे छोटी संख्या बाएँ छोर पर पहले से व्यवस्थित तत्वों के ठीक बाद आती है। सभी संख्याएँ हो जाने के बाद शब्द इसी तरह व्यवस्थित होते हैं: अंग्रेज़ी वर्णमाला क्रम में सबसे पहले आने वाला शब्द बाईं ओर पहले से व्यवस्थित तत्वों के ठीक बाद आता है।",
    pa: "ਪਹਿਲਾਂ ਸੰਖਿਆਵਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਉਂਦੀਆਂ ਹਨ, ਹਰ ਪੜਾਅ ਵਿੱਚ ਇੱਕ: ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆਉਂਦੀ ਹੈ। ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਹੋ ਜਾਣ ਤੋਂ ਬਾਅਦ ਸ਼ਬਦ ਇਸੇ ਤਰ੍ਹਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਉਂਦੇ ਹਨ: ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਆਉਣ ਵਾਲਾ ਸ਼ਬਦ ਖੱਬੇ ਪਾਸੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆਉਂਦਾ ਹੈ।",
  },
  QL002_BLOCKED_002: {
    en: "First the words are arranged, one in each step: the word that comes last in alphabetical order, among the words not yet arranged, moves to the right end, just before the elements already arranged. When all the words are done, the numbers are arranged: the smallest number not yet arranged moves to the left end, just after the elements already arranged.",
    hi: "पहले शब्द व्यवस्थित होते हैं, हर चरण में एक: अभी तक व्यवस्थित न हुए शब्दों में से अंग्रेज़ी वर्णमाला क्रम में सबसे बाद में आने वाला शब्द दाएँ छोर पर पहले से व्यवस्थित तत्वों के ठीक पहले आता है। सभी शब्द हो जाने के बाद संख्याएँ व्यवस्थित होती हैं: अभी तक व्यवस्थित न हुई सबसे छोटी संख्या बाएँ छोर पर पहले से व्यवस्थित तत्वों के ठीक बाद आती है।",
    pa: "ਪਹਿਲਾਂ ਸ਼ਬਦ ਤਰਤੀਬ ਵਿੱਚ ਆਉਂਦੇ ਹਨ, ਹਰ ਪੜਾਅ ਵਿੱਚ ਇੱਕ: ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਏ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਬਾਅਦ ਵਿੱਚ ਆਉਣ ਵਾਲਾ ਸ਼ਬਦ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ। ਸਾਰੇ ਸ਼ਬਦ ਹੋ ਜਾਣ ਤੋਂ ਬਾਅਦ ਸੰਖਿਆਵਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਉਂਦੀਆਂ ਹਨ: ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆਉਂਦੀ ਹੈ।",
  },
  QL002_BLOCKED_003: {
    en: "First the numbers are arranged, one in each step: the largest number not yet arranged moves to the right end, just before the elements already arranged. When all the numbers are done, the words are arranged: the word that comes first in alphabetical order moves to the left end, just after the elements already arranged.",
    hi: "पहले संख्याएँ व्यवस्थित होती हैं, हर चरण में एक: अभी तक व्यवस्थित न हुई सबसे बड़ी संख्या दाएँ छोर पर पहले से व्यवस्थित तत्वों के ठीक पहले आती है। सभी संख्याएँ हो जाने के बाद शब्द व्यवस्थित होते हैं: अंग्रेज़ी वर्णमाला क्रम में सबसे पहले आने वाला शब्द बाएँ छोर पर पहले से व्यवस्थित तत्वों के ठीक बाद आता है।",
    pa: "ਪਹਿਲਾਂ ਸੰਖਿਆਵਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਉਂਦੀਆਂ ਹਨ, ਹਰ ਪੜਾਅ ਵਿੱਚ ਇੱਕ: ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਆਉਂਦੀ ਹੈ। ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਹੋ ਜਾਣ ਤੋਂ ਬਾਅਦ ਸ਼ਬਦ ਤਰਤੀਬ ਵਿੱਚ ਆਉਂਦੇ ਹਨ: ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਆਉਣ ਵਾਲਾ ਸ਼ਬਦ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆਉਂਦਾ ਹੈ।",
  },
  QL003_SIMULTANEOUS_001: {
    en: "In each step two numbers move together: the smallest number not yet arranged goes to the left end, just after those already arranged there, and the largest number not yet arranged goes to the right end, just before those already arranged there.",
    hi: "हर चरण में दो संख्याएँ एक साथ हटती हैं: अभी तक व्यवस्थित न हुई सबसे छोटी संख्या बाएँ छोर पर वहाँ पहले से व्यवस्थित संख्याओं के ठीक बाद जाती है, और सबसे बड़ी संख्या दाएँ छोर पर वहाँ पहले से व्यवस्थित संख्याओं के ठीक पहले जाती है।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ ਦੋ ਸੰਖਿਆਵਾਂ ਇਕੱਠੀਆਂ ਹਿਲਦੀਆਂ ਹਨ: ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਈਆਂ ਸੰਖਿਆਵਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਈਆਂ ਸੰਖਿਆਵਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਜਾਂਦੀ ਹੈ।",
  },
  QL003_SIMULTANEOUS_002: {
    en: "In each step two elements move together: the smallest number not yet arranged goes to the left end, just after those already arranged there, and the word that comes last in alphabetical order, among the words not yet arranged, goes to the right end, just before those already arranged there.",
    hi: "हर चरण में दो तत्व एक साथ हटते हैं: अभी तक व्यवस्थित न हुई सबसे छोटी संख्या बाएँ छोर पर वहाँ पहले से व्यवस्थित तत्वों के ठीक बाद जाती है, और अभी तक व्यवस्थित न हुए शब्दों में से अंग्रेज़ी वर्णमाला क्रम में सबसे बाद में आने वाला शब्द दाएँ छोर पर वहाँ पहले से व्यवस्थित तत्वों के ठीक पहले जाता है।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ ਦੋ ਤੱਤ ਇਕੱਠੇ ਹਿਲਦੇ ਹਨ: ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਏ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਬਾਅਦ ਵਿੱਚ ਆਉਣ ਵਾਲਾ ਸ਼ਬਦ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਜਾਂਦਾ ਹੈ।",
  },
  QL003_SIMULTANEOUS_003: {
    en: "In each step two elements move together: the word that comes first in alphabetical order, among the words not yet arranged, goes to the left end, just after those already arranged there, and the largest number not yet arranged goes to the right end, just before those already arranged there.",
    hi: "हर चरण में दो तत्व एक साथ हटते हैं: अभी तक व्यवस्थित न हुए शब्दों में से अंग्रेज़ी वर्णमाला क्रम में सबसे पहले आने वाला शब्द बाएँ छोर पर वहाँ पहले से व्यवस्थित तत्वों के ठीक बाद जाता है, और अभी तक व्यवस्थित न हुई सबसे बड़ी संख्या दाएँ छोर पर वहाँ पहले से व्यवस्थित तत्वों के ठीक पहले जाती है।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ ਦੋ ਤੱਤ ਇਕੱਠੇ ਹਿਲਦੇ ਹਨ: ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਏ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਆਉਣ ਵਾਲਾ ਸ਼ਬਦ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਜਾਂਦੀ ਹੈ।",
  },
  QL004_ALTERNATING_001: {
    en: "The machine takes turns. In Steps I, III, V and so on, the smallest number not yet arranged moves to the left end, just after those already arranged there. In Steps II, IV, VI and so on, the largest number not yet arranged moves to the right end, just before those already arranged there.",
    hi: "मशीन बारी-बारी से काम करती है। चरण 1, 3, 5 आदि में अभी तक व्यवस्थित न हुई सबसे छोटी संख्या बाएँ छोर पर वहाँ पहले से व्यवस्थित संख्याओं के ठीक बाद आती है। चरण 2, 4, 6 आदि में अभी तक व्यवस्थित न हुई सबसे बड़ी संख्या दाएँ छोर पर वहाँ पहले से व्यवस्थित संख्याओं के ठीक पहले आती है।",
    pa: "ਮਸ਼ੀਨ ਵਾਰੀ-ਵਾਰੀ ਕੰਮ ਕਰਦੀ ਹੈ। ਪੜਾਅ 1, 3, 5 ਆਦਿ ਵਿੱਚ ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਈਆਂ ਸੰਖਿਆਵਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆਉਂਦੀ ਹੈ। ਪੜਾਅ 2, 4, 6 ਆਦਿ ਵਿੱਚ ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਈਆਂ ਸੰਖਿਆਵਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਆਉਂਦੀ ਹੈ।",
  },
  QL004_ALTERNATING_002: {
    en: "The machine takes turns. In Steps I, III, V and so on, the smallest number not yet arranged moves to the left end, just after those already arranged there. In Steps II, IV, VI and so on, the word that comes last in alphabetical order, among the words not yet arranged, moves to the right end, just before those already arranged there. Once one kind runs out, the other kind continues in the remaining steps.",
    hi: "मशीन बारी-बारी से काम करती है। चरण 1, 3, 5 आदि में अभी तक व्यवस्थित न हुई सबसे छोटी संख्या बाएँ छोर पर वहाँ पहले से व्यवस्थित तत्वों के ठीक बाद आती है। चरण 2, 4, 6 आदि में अभी तक व्यवस्थित न हुए शब्दों में से अंग्रेज़ी वर्णमाला क्रम में सबसे बाद में आने वाला शब्द दाएँ छोर पर वहाँ पहले से व्यवस्थित तत्वों के ठीक पहले आता है। जब एक प्रकार के तत्व खत्म हो जाते हैं, तो बाकी चरणों में दूसरे प्रकार के तत्व व्यवस्थित होते रहते हैं।",
    pa: "ਮਸ਼ੀਨ ਵਾਰੀ-ਵਾਰੀ ਕੰਮ ਕਰਦੀ ਹੈ। ਪੜਾਅ 1, 3, 5 ਆਦਿ ਵਿੱਚ ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆਉਂਦੀ ਹੈ। ਪੜਾਅ 2, 4, 6 ਆਦਿ ਵਿੱਚ ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਏ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਬਾਅਦ ਵਿੱਚ ਆਉਣ ਵਾਲਾ ਸ਼ਬਦ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ। ਜਦੋਂ ਇੱਕ ਕਿਸਮ ਦੇ ਤੱਤ ਖਤਮ ਹੋ ਜਾਂਦੇ ਹਨ, ਤਾਂ ਬਾਕੀ ਪੜਾਵਾਂ ਵਿੱਚ ਦੂਜੀ ਕਿਸਮ ਦੇ ਤੱਤ ਤਰਤੀਬ ਵਿੱਚ ਆਉਂਦੇ ਰਹਿੰਦੇ ਹਨ।",
  },
  QL004_ALTERNATING_003: {
    en: "The machine takes turns. In Steps I, III, V and so on, the word that comes first in alphabetical order, among the words not yet arranged, moves to the left end, just after those already arranged there. In Steps II, IV, VI and so on, the largest number not yet arranged moves to the right end, just before those already arranged there. Once one kind runs out, the other kind continues in the remaining steps.",
    hi: "मशीन बारी-बारी से काम करती है। चरण 1, 3, 5 आदि में अभी तक व्यवस्थित न हुए शब्दों में से अंग्रेज़ी वर्णमाला क्रम में सबसे पहले आने वाला शब्द बाएँ छोर पर वहाँ पहले से व्यवस्थित तत्वों के ठीक बाद आता है। चरण 2, 4, 6 आदि में अभी तक व्यवस्थित न हुई सबसे बड़ी संख्या दाएँ छोर पर वहाँ पहले से व्यवस्थित तत्वों के ठीक पहले आती है। जब एक प्रकार के तत्व खत्म हो जाते हैं, तो बाकी चरणों में दूसरे प्रकार के तत्व व्यवस्थित होते रहते हैं।",
    pa: "ਮਸ਼ੀਨ ਵਾਰੀ-ਵਾਰੀ ਕੰਮ ਕਰਦੀ ਹੈ। ਪੜਾਅ 1, 3, 5 ਆਦਿ ਵਿੱਚ ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਏ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਆਉਣ ਵਾਲਾ ਸ਼ਬਦ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਬਾਅਦ ਆਉਂਦਾ ਹੈ। ਪੜਾਅ 2, 4, 6 ਆਦਿ ਵਿੱਚ ਹਾਲੇ ਤੱਕ ਤਰਤੀਬ ਵਿੱਚ ਨਾ ਆਈ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਤਰਤੀਬ ਵਿੱਚ ਆਏ ਤੱਤਾਂ ਦੇ ਠੀਕ ਪਹਿਲਾਂ ਆਉਂਦੀ ਹੈ। ਜਦੋਂ ਇੱਕ ਕਿਸਮ ਦੇ ਤੱਤ ਖਤਮ ਹੋ ਜਾਂਦੇ ਹਨ, ਤਾਂ ਬਾਕੀ ਪੜਾਵਾਂ ਵਿੱਚ ਦੂਜੀ ਕਿਸਮ ਦੇ ਤੱਤ ਤਰਤੀਬ ਵਿੱਚ ਆਉਂਦੇ ਰਹਿੰਦੇ ਹਨ।",
  },
  QL005_NUM_PARITY_REVERSE_INCREMENT_TWO_ENDED: {
    en: "In each step the machine takes the smallest odd number and the smallest even number from the numbers of the input that have not been used yet. The odd number is written with its digits reversed and placed at the left end, before the results already there. The even number is increased by 1 and placed at the right end, after the results already there. The other numbers keep their order in the middle.",
    hi: "हर चरण में मशीन इनपुट की अभी तक उपयोग न हुई संख्याओं में से सबसे छोटी विषम संख्या और सबसे छोटी सम संख्या लेती है। विषम संख्या के अंक उलट दिए जाते हैं और वह बाएँ छोर पर वहाँ पहले से रखे परिणामों से पहले रखी जाती है। सम संख्या में 1 जोड़ा जाता है और वह दाएँ छोर पर वहाँ पहले से रखे परिणामों के बाद रखी जाती है। बाकी संख्याएँ बीच में अपने क्रम में रहती हैं।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ ਮਸ਼ੀਨ ਇਨਪੁੱਟ ਦੀਆਂ ਹਾਲੇ ਤੱਕ ਨਾ ਵਰਤੀਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਛੋਟੀ ਟਾਂਕ ਸੰਖਿਆ ਅਤੇ ਸਭ ਤੋਂ ਛੋਟੀ ਜਿਸਤ ਸੰਖਿਆ ਲੈਂਦੀ ਹੈ। ਟਾਂਕ ਸੰਖਿਆ ਦੇ ਅੰਕ ਉਲਟਾ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਉਹ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਰੱਖੇ ਨਤੀਜਿਆਂ ਤੋਂ ਪਹਿਲਾਂ ਰੱਖੀ ਜਾਂਦੀ ਹੈ। ਜਿਸਤ ਸੰਖਿਆ ਵਿੱਚ 1 ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਉਹ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ਉੱਥੇ ਪਹਿਲਾਂ ਰੱਖੇ ਨਤੀਜਿਆਂ ਤੋਂ ਬਾਅਦ ਰੱਖੀ ਜਾਂਦੀ ਹੈ। ਬਾਕੀ ਸੰਖਿਆਵਾਂ ਵਿਚਕਾਰ ਆਪਣੇ ਕ੍ਰਮ ਵਿੱਚ ਰਹਿੰਦੀਆਂ ਹਨ।",
  },
  QL006_TEXT_RBI_LASTLETTER_VOWELCOUNT_REMOVE_SORT_SHIFT: {
    en: "Step I arranges the words in alphabetical order of their last letters. Step II arranges them by the number of vowels, fewest first (words with the same number keep their Step I order). Step III removes every vowel (a, e, i, o, u) from each word. Step IV writes the letters of each word in alphabetical order. Step V replaces each letter by the letter two places before it in the alphabet (so b becomes z).",
    hi: "चरण 1 में शब्द अपने अंतिम अक्षर के अंग्रेज़ी वर्णमाला क्रम में लगाए जाते हैं। चरण 2 में शब्द स्वरों की संख्या के अनुसार लगाए जाते हैं, सबसे कम स्वर वाला पहले (बराबर स्वर वाले शब्द चरण 1 का क्रम रखते हैं)। चरण 3 में हर शब्द से सभी स्वर (a, e, i, o, u) हटा दिए जाते हैं। चरण 4 में हर शब्द के अक्षर वर्णमाला क्रम में लिखे जाते हैं। चरण 5 में हर अक्षर को वर्णमाला में उससे दो स्थान पहले वाले अक्षर से बदला जाता है (इसलिए b का z हो जाता है)।",
    pa: "ਪੜਾਅ 1 ਵਿੱਚ ਸ਼ਬਦ ਆਪਣੇ ਆਖਰੀ ਅੱਖਰ ਦੇ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਲਗਾਏ ਜਾਂਦੇ ਹਨ। ਪੜਾਅ 2 ਵਿੱਚ ਸ਼ਬਦ ਸਵਰਾਂ ਦੀ ਗਿਣਤੀ ਅਨੁਸਾਰ ਲਗਾਏ ਜਾਂਦੇ ਹਨ, ਸਭ ਤੋਂ ਘੱਟ ਸਵਰਾਂ ਵਾਲਾ ਪਹਿਲਾਂ (ਬਰਾਬਰ ਸਵਰਾਂ ਵਾਲੇ ਸ਼ਬਦ ਪੜਾਅ 1 ਵਾਲਾ ਕ੍ਰਮ ਰੱਖਦੇ ਹਨ)। ਪੜਾਅ 3 ਵਿੱਚ ਹਰ ਸ਼ਬਦ ਵਿੱਚੋਂ ਸਾਰੇ ਸਵਰ (a, e, i, o, u) ਹਟਾ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ। ਪੜਾਅ 4 ਵਿੱਚ ਹਰ ਸ਼ਬਦ ਦੇ ਅੱਖਰ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੇ ਜਾਂਦੇ ਹਨ। ਪੜਾਅ 5 ਵਿੱਚ ਹਰ ਅੱਖਰ ਨੂੰ ਵਰਣਮਾਲਾ ਵਿੱਚ ਉਸ ਤੋਂ ਦੋ ਥਾਂ ਪਹਿਲਾਂ ਵਾਲੇ ਅੱਖਰ ਨਾਲ ਬਦਲਿਆ ਜਾਂਦਾ ਹੈ (ਇਸ ਲਈ b ਦਾ z ਬਣ ਜਾਂਦਾ ਹੈ)।",
  },
  QL007_RBI2024_TRANSFORMED_PAIR: {
    en: "In each step the machine takes the word that comes first in alphabetical order and the smallest number, among those not yet used. In the word, every vowel is replaced by the next letter (a→b, e→f, i→j, o→p, u→v). The number is replaced by the sum of its digits. The new pair, number first and then word, is placed at the left end, before the pairs made earlier. The other elements keep their order.",
    hi: "हर चरण में मशीन अभी तक उपयोग न हुए तत्वों में से अंग्रेज़ी वर्णमाला क्रम में सबसे पहले आने वाला शब्द और सबसे छोटी संख्या लेती है। शब्द का हर स्वर अपने अगले अक्षर से बदल दिया जाता है (a→b, e→f, i→j, o→p, u→v)। संख्या की जगह उसके अंकों का योग लिखा जाता है। यह नया जोड़ा, पहले संख्या और फिर शब्द, बाएँ छोर पर पहले बने जोड़ों से पहले रखा जाता है। बाकी तत्व अपने क्रम में रहते हैं।",
    pa: "ਹਰ ਪੜਾਅ ਵਿੱਚ ਮਸ਼ੀਨ ਹਾਲੇ ਤੱਕ ਨਾ ਵਰਤੇ ਗਏ ਤੱਤਾਂ ਵਿੱਚੋਂ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਆਉਣ ਵਾਲਾ ਸ਼ਬਦ ਅਤੇ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਲੈਂਦੀ ਹੈ। ਸ਼ਬਦ ਦਾ ਹਰ ਸਵਰ ਆਪਣੇ ਅਗਲੇ ਅੱਖਰ ਨਾਲ ਬਦਲ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ (a→b, e→f, i→j, o→p, u→v)। ਸੰਖਿਆ ਦੀ ਥਾਂ ਉਸਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ। ਇਹ ਨਵਾਂ ਜੋੜਾ, ਪਹਿਲਾਂ ਸੰਖਿਆ ਅਤੇ ਫਿਰ ਸ਼ਬਦ, ਖੱਬੇ ਸਿਰੇ 'ਤੇ ਪਹਿਲਾਂ ਬਣੇ ਜੋੜਿਆਂ ਤੋਂ ਪਹਿਲਾਂ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ। ਬਾਕੀ ਤੱਤ ਆਪਣੇ ਕ੍ਰਮ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ।",
  },
  QL008_BOX_CROSS_MULTIPLY_COMBINE_DIVIDE_DIFFERENCE: {
    en: "Boxes are paired 1 with 4, 2 with 5 and 3 with 6. Step I: for each pair, multiply the first number of the left box by the second number of the right box, and the second number of the left box by the first number of the right box. Step II: for each pair, add the one-digit product and the tens digit of the two-digit product, then subtract the units digit of the two-digit product. Step III: divide the second Step II value by the first, and the third by the second, rounding to two decimal places. Step IV: subtract the smaller Step III value from the larger one.",
    hi: "खानों के जोड़े बनते हैं: 1 और 4, 2 और 5, 3 और 6। चरण 1: हर जोड़े में बाएँ खाने की पहली संख्या को दाएँ खाने की दूसरी संख्या से, और बाएँ खाने की दूसरी संख्या को दाएँ खाने की पहली संख्या से गुणा किया जाता है। चरण 2: हर जोड़े में एक अंक वाले गुणनफल में दो अंक वाले गुणनफल का दहाई का अंक जोड़ा जाता है और फिर उसका इकाई का अंक घटाया जाता है। चरण 3: चरण 2 के दूसरे मान को पहले से, और तीसरे मान को दूसरे से भाग दिया जाता है (दो दशमलव स्थानों तक)। चरण 4: चरण 3 के बड़े मान में से छोटा मान घटाया जाता है।",
    pa: "ਖਾਨਿਆਂ ਦੇ ਜੋੜੇ ਬਣਦੇ ਹਨ: 1 ਅਤੇ 4, 2 ਅਤੇ 5, 3 ਅਤੇ 6। ਪੜਾਅ 1: ਹਰ ਜੋੜੇ ਵਿੱਚ ਖੱਬੇ ਖਾਨੇ ਦੀ ਪਹਿਲੀ ਸੰਖਿਆ ਨੂੰ ਸੱਜੇ ਖਾਨੇ ਦੀ ਦੂਜੀ ਸੰਖਿਆ ਨਾਲ, ਅਤੇ ਖੱਬੇ ਖਾਨੇ ਦੀ ਦੂਜੀ ਸੰਖਿਆ ਨੂੰ ਸੱਜੇ ਖਾਨੇ ਦੀ ਪਹਿਲੀ ਸੰਖਿਆ ਨਾਲ ਗੁਣਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਪੜਾਅ 2: ਹਰ ਜੋੜੇ ਵਿੱਚ ਇੱਕ ਅੰਕ ਵਾਲੇ ਗੁਣਨਫਲ ਵਿੱਚ ਦੋ ਅੰਕਾਂ ਵਾਲੇ ਗੁਣਨਫਲ ਦਾ ਦਹਾਈ ਦਾ ਅੰਕ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਫਿਰ ਉਸਦਾ ਇਕਾਈ ਦਾ ਅੰਕ ਘਟਾਇਆ ਜਾਂਦਾ ਹੈ। ਪੜਾਅ 3: ਪੜਾਅ 2 ਦੇ ਦੂਜੇ ਮੁੱਲ ਨੂੰ ਪਹਿਲੇ ਨਾਲ, ਅਤੇ ਤੀਜੇ ਮੁੱਲ ਨੂੰ ਦੂਜੇ ਨਾਲ ਭਾਗ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ (ਦੋ ਦਸ਼ਮਲਵ ਥਾਵਾਂ ਤੱਕ)। ਪੜਾਅ 4: ਪੜਾਅ 3 ਦੇ ਵੱਡੇ ਮੁੱਲ ਵਿੱਚੋਂ ਛੋਟਾ ਮੁੱਲ ਘਟਾਇਆ ਜਾਂਦਾ ਹੈ।",
  },
};

const SELECT_AND_FIX = /^QL00[1-4]_/;

export function ruleText(language: IopLearnerLanguage, sourceModeId: string): string {
  const rule = RULES[sourceModeId];
  if (!rule) throw new Error(`No learner rule text for IOP source mode ${sourceModeId}`);
  const base = rule[language];
  return SELECT_AND_FIX.test(sourceModeId) ? `${base} ${IN_PLACE[language]}` : base;
}

export function ruleLead(language: IopLearnerLanguage): string {
  if (language === "hi") return "नियम";
  if (language === "pa") return "ਨਿਯਮ";
  return "Rule";
}

export const IOP_LEARNER_RULE_MODE_IDS = Object.freeze(Object.keys(RULES));
