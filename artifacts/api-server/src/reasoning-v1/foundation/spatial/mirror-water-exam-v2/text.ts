// Learner text for the Mirror and Water Images exam runtime, written directly
// in English, Hindi and Punjabi (not machine-substituted boilerplate). Every
// sentence is built from the same facts the generator used to draw the
// question, so the three languages always explain the same picture.
import type { Cell, FigurePartKind } from "./figures";

export type ExamLanguage = "en" | "hi" | "pa";
export type Letter = "A" | "B" | "C" | "D";
export type Reflection = "MIRROR" | "WATER";
export type Placement = "RIGHT" | "LEFT" | "BELOW" | "NONE" | "WATER";
export type FlipAxis = "LEFT_RIGHT" | "TOP_BOTTOM";

export interface Explanation {
  observation: string;
  rule: string;
  application: string;
  check: string;
}

export interface LearnerText {
  stem: string;
  explanation: Explanation;
}

// ---------------------------------------------------------------- shared words

const CORNER: Record<ExamLanguage, Record<Cell, string>> = {
  en: { TL: "top-left", TR: "top-right", BL: "bottom-left", BR: "bottom-right" },
  hi: { TL: "ऊपर-बाएँ", TR: "ऊपर-दाएँ", BL: "नीचे-बाएँ", BR: "नीचे-दाएँ" },
  pa: { TL: "ਉੱਪਰ-ਖੱਬੇ", TR: "ਉੱਪਰ-ਸੱਜੇ", BL: "ਹੇਠਾਂ-ਖੱਬੇ", BR: "ਹੇਠਾਂ-ਸੱਜੇ" },
};

// Arrow directions in degrees, clockwise from "right" (screen y points down).
const DIRECTION: Record<ExamLanguage, Record<number, string>> = {
  en: { 0: "right", 45: "down-right", 90: "down", 135: "down-left", 180: "left", 225: "up-left", 270: "up", 315: "up-right" },
  hi: { 0: "दाईं ओर", 45: "नीचे-दाईं ओर", 90: "नीचे", 135: "नीचे-बाईं ओर", 180: "बाईं ओर", 225: "ऊपर-बाईं ओर", 270: "ऊपर", 315: "ऊपर-दाईं ओर" },
  pa: { 0: "ਸੱਜੇ", 45: "ਹੇਠਾਂ-ਸੱਜੇ", 90: "ਹੇਠਾਂ", 135: "ਹੇਠਾਂ-ਖੱਬੇ", 180: "ਖੱਬੇ", 225: "ਉੱਪਰ-ਖੱਬੇ", 270: "ਉੱਪਰ", 315: "ਉੱਪਰ-ਸੱਜੇ" },
};

type Gender = "m" | "f";

const PART: Record<ExamLanguage, Record<FigurePartKind, { name: string; gender: Gender }>> = {
  en: {
    ARROW: { name: "arrow", gender: "m" },
    FLAG: { name: "grey flag", gender: "m" },
    DOT: { name: "black dot", gender: "m" },
    RING: { name: "small circle", gender: "m" },
    TRIANGLE: { name: "grey right-angled triangle", gender: "m" },
    HOOK: { name: "L-shaped line", gender: "m" },
    STEPS: { name: "step-shaped line", gender: "m" },
    HALF_CIRCLE: { name: "black half circle", gender: "m" },
    KEY: { name: "key", gender: "m" },
  },
  hi: {
    ARROW: { name: "तीर", gender: "m" },
    FLAG: { name: "स्लेटी झंडा", gender: "m" },
    DOT: { name: "काला बिंदु", gender: "m" },
    RING: { name: "छोटा वृत्त", gender: "m" },
    TRIANGLE: { name: "स्लेटी समकोण त्रिभुज", gender: "m" },
    HOOK: { name: "L आकार की रेखा", gender: "f" },
    STEPS: { name: "सीढ़ीनुमा रेखा", gender: "f" },
    HALF_CIRCLE: { name: "काला अर्धवृत्त", gender: "m" },
    KEY: { name: "चाबी", gender: "f" },
  },
  pa: {
    ARROW: { name: "ਤੀਰ", gender: "m" },
    FLAG: { name: "ਸਲੇਟੀ ਝੰਡਾ", gender: "m" },
    DOT: { name: "ਕਾਲਾ ਬਿੰਦੂ", gender: "m" },
    RING: { name: "ਛੋਟਾ ਚੱਕਰ", gender: "m" },
    TRIANGLE: { name: "ਸਲੇਟੀ ਸਮਕੋਣ ਤਿਕੋਣ", gender: "m" },
    HOOK: { name: "L ਆਕਾਰ ਦੀ ਲਕੀਰ", gender: "f" },
    STEPS: { name: "ਪੌੜੀ ਵਰਗੀ ਲਕੀਰ", gender: "f" },
    HALF_CIRCLE: { name: "ਕਾਲਾ ਅੱਧਾ ਚੱਕਰ", gender: "m" },
    KEY: { name: "ਚਾਬੀ", gender: "f" },
  },
};

function g(gender: Gender, masculine: string, feminine: string): string {
  return gender === "m" ? masculine : feminine;
}

function join(language: ExamLanguage, sentences: readonly string[]): string {
  return sentences.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

function list(language: ExamLanguage, items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  const and = language === "en" ? "and" : language === "hi" ? "और" : "ਅਤੇ";
  return `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
}

// ------------------------------------------------------------------ stems

export type StemSubject = "FIGURE" | "WORD" | "COMBINATION" | "NUMBER" | "CLOCK";

export function stemText(language: ExamLanguage, reflection: Reflection, placement: Placement, subject: StemSubject): string {
  if (language === "en") {
    const noun = { FIGURE: "figure", WORD: "word", COMBINATION: "letter-number combination", NUMBER: "number", CLOCK: "clock" }[subject];
    if (reflection === "WATER") return `Select the correct water image of the given ${noun}.`;
    if (placement === "NONE") {
      return subject === "CLOCK"
        ? "Select the correct mirror image of the given clock when a mirror is placed vertically to its right."
        : `Select the correct mirror image of the given ${noun} when a mirror is placed vertically to its right.`;
    }
    return `Select the correct mirror image of the given ${noun} when the mirror is placed at MN as shown.`;
  }
  if (language === "hi") {
    const noun = { FIGURE: "आकृति", WORD: "शब्द", COMBINATION: "अक्षर-अंक संयोजन", NUMBER: "संख्या", CLOCK: "घड़ी" }[subject];
    const given = subject === "WORD" || subject === "COMBINATION" ? "दिए गए" : "दी गई";
    if (reflection === "WATER") return `${given} ${noun} के सही जल प्रतिबिंब का चयन करें।`;
    if (placement === "NONE") return `${given} ${noun} के सही दर्पण प्रतिबिंब का चयन करें, जब दर्पण को उसके दाईं ओर लंबवत रखा जाता है।`;
    return `${given} ${noun} के सही दर्पण प्रतिबिंब का चयन करें, जब दर्पण को दर्शाए अनुसार MN पर रखा जाता है।`;
  }
  const noun = { FIGURE: "ਚਿੱਤਰ", WORD: "ਸ਼ਬਦ", COMBINATION: "ਅੱਖਰ-ਅੰਕ ਸੰਯੋਜਨ", NUMBER: "ਸੰਖਿਆ", CLOCK: "ਘੜੀ" }[subject];
  const given = subject === "NUMBER" || subject === "CLOCK" ? "ਦਿੱਤੀ ਗਈ" : "ਦਿੱਤੇ ਗਏ";
  const of = "ਦਾ"; // agrees with ਪ੍ਰਤੀਬਿੰਬ (masculine)
  if (reflection === "WATER") return `${given} ${noun} ${of} ਸਹੀ ਜਲ ਪ੍ਰਤੀਬਿੰਬ ਚੁਣੋ।`;
  if (placement === "NONE") return `${given} ${noun} ${of} ਸਹੀ ਦਰਪਣ ਪ੍ਰਤੀਬਿੰਬ ਚੁਣੋ, ਜਦੋਂ ਦਰਪਣ ਨੂੰ ਉਸ ਦੇ ਸੱਜੇ ਪਾਸੇ ਸਿੱਧਾ ਖੜ੍ਹਾ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ।`;
  return `${given} ${noun} ${of} ਸਹੀ ਦਰਪਣ ਪ੍ਰਤੀਬਿੰਬ ਚੁਣੋ, ਜਦੋਂ ਦਰਪਣ ਨੂੰ ਦਰਸਾਏ ਅਨੁਸਾਰ MN 'ਤੇ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ।`;
}

// ----------------------------------------------------------- observation lines

function placementObservation(language: ExamLanguage, placement: Placement, thing: "figure" | "WORD" | "COMBINATION" | "NUMBER"): string {
  const en = { figure: "figure", WORD: "word", COMBINATION: "combination", NUMBER: "number" }[thing];
  switch (language) {
    case "en":
      return {
        RIGHT: `The mirror MN stands on the right of the ${en}. So left and right swap, while top and bottom stay as they are.`,
        LEFT: `The mirror MN stands on the left of the ${en}. A standing mirror swaps left and right on whichever side it is placed; top and bottom stay as they are.`,
        BELOW: `The mirror MN lies below the ${en}. So top and bottom swap, while left and right stay as they are.`,
        NONE: `The mirror stands to the right of the ${en}. So left and right swap, while top and bottom stay as they are.`,
        WATER: `A water image is what you see in still water below the ${en}. Top and bottom swap, while left and right stay as they are.`,
      }[placement];
    case "hi":
      return {
        RIGHT: "दर्पण MN दाईं ओर खड़ा है। इसलिए बायाँ और दायाँ आपस में बदल जाते हैं, जबकि ऊपर और नीचे वैसे ही रहते हैं।",
        LEFT: "दर्पण MN बाईं ओर खड़ा है। खड़ा दर्पण किसी भी तरफ़ हो, बायाँ और दायाँ आपस में बदलता है; ऊपर और नीचे वैसे ही रहते हैं।",
        BELOW: "दर्पण MN नीचे की ओर रखा है। इसलिए ऊपर और नीचे आपस में बदल जाते हैं, जबकि बायाँ और दायाँ वैसे ही रहते हैं।",
        NONE: "दर्पण दाईं ओर खड़ा है। इसलिए बायाँ और दायाँ आपस में बदल जाते हैं, जबकि ऊपर और नीचे वैसे ही रहते हैं।",
        WATER: "जल प्रतिबिंब वह है जो नीचे शांत पानी में दिखता है। इसमें ऊपर और नीचे आपस में बदल जाते हैं, जबकि बायाँ और दायाँ वैसे ही रहते हैं।",
      }[placement];
    case "pa":
      return {
        RIGHT: "ਦਰਪਣ MN ਸੱਜੇ ਪਾਸੇ ਖੜ੍ਹਾ ਹੈ। ਇਸ ਲਈ ਖੱਬਾ ਅਤੇ ਸੱਜਾ ਆਪਸ ਵਿੱਚ ਬਦਲ ਜਾਂਦੇ ਹਨ, ਜਦਕਿ ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਉਵੇਂ ਹੀ ਰਹਿੰਦੇ ਹਨ।",
        LEFT: "ਦਰਪਣ MN ਖੱਬੇ ਪਾਸੇ ਖੜ੍ਹਾ ਹੈ। ਖੜ੍ਹਾ ਦਰਪਣ ਕਿਸੇ ਵੀ ਪਾਸੇ ਹੋਵੇ, ਖੱਬਾ ਅਤੇ ਸੱਜਾ ਆਪਸ ਵਿੱਚ ਬਦਲਦਾ ਹੈ; ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਉਵੇਂ ਹੀ ਰਹਿੰਦੇ ਹਨ।",
        BELOW: "ਦਰਪਣ MN ਹੇਠਾਂ ਪਿਆ ਹੈ। ਇਸ ਲਈ ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਆਪਸ ਵਿੱਚ ਬਦਲ ਜਾਂਦੇ ਹਨ, ਜਦਕਿ ਖੱਬਾ ਅਤੇ ਸੱਜਾ ਉਵੇਂ ਹੀ ਰਹਿੰਦੇ ਹਨ।",
        NONE: "ਦਰਪਣ ਸੱਜੇ ਪਾਸੇ ਖੜ੍ਹਾ ਹੈ। ਇਸ ਲਈ ਖੱਬਾ ਅਤੇ ਸੱਜਾ ਆਪਸ ਵਿੱਚ ਬਦਲ ਜਾਂਦੇ ਹਨ, ਜਦਕਿ ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਉਵੇਂ ਹੀ ਰਹਿੰਦੇ ਹਨ।",
        WATER: "ਜਲ ਪ੍ਰਤੀਬਿੰਬ ਉਹ ਹੈ ਜੋ ਹੇਠਾਂ ਸ਼ਾਂਤ ਪਾਣੀ ਵਿੱਚ ਦਿਸਦਾ ਹੈ। ਇਸ ਵਿੱਚ ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਆਪਸ ਵਿੱਚ ਬਦਲ ਜਾਂਦੇ ਹਨ, ਜਦਕਿ ਖੱਬਾ ਅਤੇ ਸੱਜਾ ਉਵੇਂ ਹੀ ਰਹਿੰਦੇ ਹਨ।",
      }[placement];
  }
}

// ------------------------------------------------------------------- figures

export type FigureTrap = "OTHER_AXIS" | "HALF_TURN" | "MOVED_NOT_FLIPPED" | "FLIPPED_NOT_MOVED" | "ORIGINAL" | "SLIP";

export interface FigureFacts {
  reflection: Reflection;
  placement: Placement;
  axis: FlipAxis;
  keyPart: {
    kind: FigurePartKind;
    from: Cell;
    to: Cell;
    arrowFrom?: number;
    arrowTo?: number;
    changesShape: boolean;
  };
  answer: Letter;
  traps: ReadonlyArray<{ letter: Letter; trap: FigureTrap; part?: FigurePartKind }>;
}

function figureRule(language: ExamLanguage, axis: FlipAxis): string {
  if (axis === "LEFT_RIGHT") {
    return {
      en: "Every part moves to the opposite side, left to right or right to left, and also turns to face the other way. Nothing moves up or down.",
      hi: "हर भाग बाएँ से दाएँ या दाएँ से बाएँ, उलटी तरफ़ चला जाता है और उसका मुँह भी दूसरी ओर हो जाता है। कोई भी भाग ऊपर या नीचे नहीं खिसकता।",
      pa: "ਹਰ ਹਿੱਸਾ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਜਾਂ ਸੱਜੇ ਤੋਂ ਖੱਬੇ, ਉਲਟੇ ਪਾਸੇ ਚਲਾ ਜਾਂਦਾ ਹੈ ਅਤੇ ਉਸ ਦਾ ਮੂੰਹ ਵੀ ਦੂਜੇ ਪਾਸੇ ਹੋ ਜਾਂਦਾ ਹੈ। ਕੋਈ ਵੀ ਹਿੱਸਾ ਉੱਪਰ ਜਾਂ ਹੇਠਾਂ ਨਹੀਂ ਖਿਸਕਦਾ।",
    }[language];
  }
  return {
    en: "Every part moves to the opposite level, top to bottom or bottom to top, and is also turned upside down. Nothing moves left or right.",
    hi: "हर भाग ऊपर से नीचे या नीचे से ऊपर, उलटे स्तर पर चला जाता है और उलटा भी हो जाता है। कोई भी भाग बाएँ या दाएँ नहीं खिसकता।",
    pa: "ਹਰ ਹਿੱਸਾ ਉੱਪਰ ਤੋਂ ਹੇਠਾਂ ਜਾਂ ਹੇਠਾਂ ਤੋਂ ਉੱਪਰ, ਉਲਟੇ ਪੱਧਰ 'ਤੇ ਚਲਾ ਜਾਂਦਾ ਹੈ ਅਤੇ ਉਲਟਾ ਵੀ ਹੋ ਜਾਂਦਾ ਹੈ। ਕੋਈ ਵੀ ਹਿੱਸਾ ਖੱਬੇ ਜਾਂ ਸੱਜੇ ਨਹੀਂ ਖਿਸਕਦਾ।",
  }[language];
}

function figureApplication(language: ExamLanguage, facts: FigureFacts): string {
  const part = facts.keyPart;
  const word = PART[language][part.kind];
  const from = CORNER[language][part.from];
  const to = CORNER[language][part.to];
  const sameCell = part.from === part.to;
  const lr = facts.axis === "LEFT_RIGHT";
  if (language === "en") {
    let detail = "";
    if (part.kind === "ARROW" && part.arrowFrom !== undefined && part.arrowTo !== undefined && part.arrowFrom !== part.arrowTo) {
      detail = ` and points ${DIRECTION.en[part.arrowTo]} instead of ${DIRECTION.en[part.arrowFrom]}`;
    } else if (part.kind === "FLAG" && part.changesShape) {
      detail = lr ? " and its cloth now flies the other way" : " and its cloth is now at the bottom end of the pole";
    } else if (part.changesShape) {
      detail = lr ? " and is turned to face the other way" : " and is turned upside down";
    }
    const move = sameCell ? `stays in the ${from} corner` : `moves to the ${to} corner`;
    return join(language, [
      `The ${word.name} in the ${from} corner ${move}${detail}.`,
      "Every other part changes in the same way.",
      `Only option ${facts.answer} shows all of this.`,
    ]);
  }
  if (language === "hi") {
    const goes = sameCell
      ? `${from} कोने में ही ${g(word.gender, "रहेगा", "रहेगी")}`
      : `${to} कोने में ${g(word.gender, "आ जाएगा", "आ जाएगी")}`;
    let detail = "";
    if (part.kind === "ARROW" && part.arrowFrom !== undefined && part.arrowTo !== undefined && part.arrowFrom !== part.arrowTo) {
      detail = ` और उसकी नोक ${DIRECTION.hi[part.arrowFrom]} के बजाय ${DIRECTION.hi[part.arrowTo]} होगी`;
    } else if (part.kind === "FLAG" && part.changesShape) {
      detail = lr ? " और उसका कपड़ा अब दूसरी ओर लहराएगा" : " और उसका कपड़ा अब डंडे के निचले सिरे पर होगा";
    } else if (part.changesShape) {
      detail = lr ? ` और उसका मुँह दूसरी ओर हो जाएगा` : ` और ${g(word.gender, "उलटा हो जाएगा", "उलटी हो जाएगी")}`;
    }
    return join(language, [
      `${from} कोने ${g(word.gender, "वाला", "वाली")} ${word.name} प्रतिबिंब में ${goes}${detail}।`,
      "बाकी भाग भी इसी तरह बदलेंगे।",
      `यह सब केवल विकल्प ${facts.answer} में सही है।`,
    ]);
  }
  const goes = sameCell
    ? `${from} ਕੋਨੇ ਵਿੱਚ ਹੀ ${g(word.gender, "ਰਹੇਗਾ", "ਰਹੇਗੀ")}`
    : `${to} ਕੋਨੇ ਵਿੱਚ ${g(word.gender, "ਆ ਜਾਵੇਗਾ", "ਆ ਜਾਵੇਗੀ")}`;
  let detail = "";
  if (part.kind === "ARROW" && part.arrowFrom !== undefined && part.arrowTo !== undefined && part.arrowFrom !== part.arrowTo) {
    detail = ` ਅਤੇ ਉਸ ਦੀ ਨੋਕ ${DIRECTION.pa[part.arrowFrom]} ਦੀ ਥਾਂ ${DIRECTION.pa[part.arrowTo]} ਵੱਲ ਹੋਵੇਗੀ`;
  } else if (part.kind === "FLAG" && part.changesShape) {
    detail = lr ? " ਅਤੇ ਉਸ ਦਾ ਕੱਪੜਾ ਹੁਣ ਦੂਜੇ ਪਾਸੇ ਲਹਿਰਾਏਗਾ" : " ਅਤੇ ਉਸ ਦਾ ਕੱਪੜਾ ਹੁਣ ਡੰਡੇ ਦੇ ਹੇਠਲੇ ਸਿਰੇ 'ਤੇ ਹੋਵੇਗਾ";
  } else if (part.changesShape) {
    detail = lr ? " ਅਤੇ ਉਸ ਦਾ ਮੂੰਹ ਦੂਜੇ ਪਾਸੇ ਹੋ ਜਾਵੇਗਾ" : ` ਅਤੇ ${g(word.gender, "ਉਲਟਾ ਹੋ ਜਾਵੇਗਾ", "ਉਲਟੀ ਹੋ ਜਾਵੇਗੀ")}`;
  }
  return join(language, [
    `${from} ਕੋਨੇ ${g(word.gender, "ਵਾਲਾ", "ਵਾਲੀ")} ${word.name} ਪ੍ਰਤੀਬਿੰਬ ਵਿੱਚ ${goes}${detail}।`,
    "ਬਾਕੀ ਹਿੱਸੇ ਵੀ ਇਸੇ ਤਰ੍ਹਾਂ ਬਦਲਣਗੇ।",
    `ਇਹ ਸਭ ਕੁਝ ਸਿਰਫ਼ ਵਿਕਲਪ ${facts.answer} ਵਿੱਚ ਸਹੀ ਹੈ।`,
  ]);
}

function figureTrap(language: ExamLanguage, reflection: Reflection, axis: FlipAxis, trap: FigureFacts["traps"][number]): string {
  const x = trap.letter;
  const otherIsWater = axis === "LEFT_RIGHT";
  switch (language) {
    case "en":
      switch (trap.trap) {
        case "OTHER_AXIS": return otherIsWater
          ? `Option ${x} turns the figure upside down, which is its water image.`
          : `Option ${x} swaps left and right, which is the image in a standing mirror.`;
        case "HALF_TURN": return `Option ${x} is the figure rotated through half a turn, not reflected.`;
        case "MOVED_NOT_FLIPPED": return `In option ${x} the parts change corners but do not turn around.`;
        case "FLIPPED_NOT_MOVED": return `In option ${x} the parts turn around but stay in their old corners.`;
        case "ORIGINAL": return `Option ${x} is the given figure itself, with nothing reflected.`;
        case "SLIP": return `Option ${x} is close, but the ${PART.en[trap.part!].name} has not been turned around.`;
      }
      break;
    case "hi":
      switch (trap.trap) {
        case "OTHER_AXIS": return otherIsWater
          ? `विकल्प ${x} में आकृति ऊपर-नीचे उलट गई है; यह उसका जल प्रतिबिंब है।`
          : `विकल्प ${x} में बायाँ-दायाँ बदल गया है; यह खड़े दर्पण वाला प्रतिबिंब है।`;
        case "HALF_TURN": return `विकल्प ${x} में आकृति को आधा चक्कर घुमाया गया है, उसका प्रतिबिंब नहीं बनाया गया।`;
        case "MOVED_NOT_FLIPPED": return `विकल्प ${x} में भागों ने कोने तो बदले हैं, पर उनकी दिशा नहीं बदली।`;
        case "FLIPPED_NOT_MOVED": return `विकल्प ${x} में भागों की दिशा तो बदली है, पर वे अपने पुराने कोनों में ही हैं।`;
        case "ORIGINAL": return `विकल्प ${x} दी गई आकृति ही है; उसमें कुछ भी नहीं बदला।`;
        case "SLIP": return `विकल्प ${x} लगभग सही है, पर उसमें ${PART.hi[trap.part!].name} की दिशा नहीं बदली गई।`;
      }
      break;
    case "pa":
      switch (trap.trap) {
        case "OTHER_AXIS": return otherIsWater
          ? `ਵਿਕਲਪ ${x} ਵਿੱਚ ਚਿੱਤਰ ਉੱਪਰ-ਹੇਠਾਂ ਉਲਟ ਗਿਆ ਹੈ; ਇਹ ਉਸ ਦਾ ਜਲ ਪ੍ਰਤੀਬਿੰਬ ਹੈ।`
          : `ਵਿਕਲਪ ${x} ਵਿੱਚ ਖੱਬਾ-ਸੱਜਾ ਬਦਲ ਗਿਆ ਹੈ; ਇਹ ਖੜ੍ਹੇ ਦਰਪਣ ਵਾਲਾ ਪ੍ਰਤੀਬਿੰਬ ਹੈ।`;
        case "HALF_TURN": return `ਵਿਕਲਪ ${x} ਵਿੱਚ ਚਿੱਤਰ ਨੂੰ ਅੱਧਾ ਚੱਕਰ ਘੁਮਾਇਆ ਗਿਆ ਹੈ, ਉਸ ਦਾ ਪ੍ਰਤੀਬਿੰਬ ਨਹੀਂ ਬਣਾਇਆ ਗਿਆ।`;
        case "MOVED_NOT_FLIPPED": return `ਵਿਕਲਪ ${x} ਵਿੱਚ ਹਿੱਸਿਆਂ ਨੇ ਕੋਨੇ ਤਾਂ ਬਦਲੇ ਹਨ, ਪਰ ਉਨ੍ਹਾਂ ਦੀ ਦਿਸ਼ਾ ਨਹੀਂ ਬਦਲੀ।`;
        case "FLIPPED_NOT_MOVED": return `ਵਿਕਲਪ ${x} ਵਿੱਚ ਹਿੱਸਿਆਂ ਦੀ ਦਿਸ਼ਾ ਤਾਂ ਬਦਲੀ ਹੈ, ਪਰ ਉਹ ਆਪਣੇ ਪੁਰਾਣੇ ਕੋਨਿਆਂ ਵਿੱਚ ਹੀ ਹਨ।`;
        case "ORIGINAL": return `ਵਿਕਲਪ ${x} ਦਿੱਤਾ ਗਿਆ ਚਿੱਤਰ ਹੀ ਹੈ; ਉਸ ਵਿੱਚ ਕੁਝ ਵੀ ਨਹੀਂ ਬਦਲਿਆ।`;
        case "SLIP": return `ਵਿਕਲਪ ${x} ਲਗਭਗ ਸਹੀ ਹੈ, ਪਰ ਉਸ ਵਿੱਚ ${PART.pa[trap.part!].name} ਦੀ ਦਿਸ਼ਾ ਨਹੀਂ ਬਦਲੀ ਗਈ।`;
      }
      break;
  }
  throw new Error(`Unknown figure trap ${trap.trap}`);
}

export function figureText(language: ExamLanguage, facts: FigureFacts): LearnerText {
  return {
    stem: stemText(language, facts.reflection, facts.placement, "FIGURE"),
    explanation: {
      observation: placementObservation(language, facts.placement, "figure"),
      rule: figureRule(language, facts.axis),
      application: figureApplication(language, facts),
      check: join(language, facts.traps.map((trap) => figureTrap(language, facts.reflection, facts.axis, trap))),
    },
  };
}

// ------------------------------------------------------------------- strings

export type StringTrap = "OTHER_AXIS" | "HALF_TURN" | "REVERSED_ONLY" | "FLIPPED_ONLY" | "WRONG_FLIP" | "SLIP" | "SWAP_PAIR" | "REVERSED_AND_FLIPPED";

export interface StringFacts {
  reflection: Reflection;
  placement: Placement;
  axis: FlipAxis;
  subject: "WORD" | "COMBINATION" | "NUMBER";
  text: string;
  /** Characters in the text that look the same after this flip. */
  unchanged: readonly string[];
  /** A character that visibly changes, used as the worked example. */
  example: string;
  answer: Letter;
  traps: ReadonlyArray<{ letter: Letter; trap: StringTrap; chars?: readonly string[] }>;
}

/** English name for one character of the string: letter, digit, or letter or digit. */
function unitEn(subject: StringFacts["subject"], plural = false): string {
  if (subject === "WORD") return plural ? "letters" : "letter";
  if (subject === "NUMBER") return plural ? "digits" : "digit";
  return plural ? "letters and digits" : "letter or digit";
}

function stringRule(language: ExamLanguage, facts: StringFacts): string {
  const lr = facts.axis === "LEFT_RIGHT";
  const same = facts.unchanged.length ? list(language, facts.unchanged) : "";
  if (language === "en") {
    const base = lr
      ? `In a mirror image the order is reversed, so the last ${unitEn(facts.subject)} comes first, and every ${unitEn(facts.subject)} is flipped left to right.`
      : `Here every ${unitEn(facts.subject)} stays in its own place, so the order does not change, but each one is flipped top to bottom.`;
    const note = same ? ` In this ${facts.subject === "WORD" ? "word" : facts.subject === "NUMBER" ? "number" : "combination"}, ${same} ${facts.unchanged.length === 1 ? "looks" : "look"} the same after the flip.` : "";
    return base + note;
  }
  if (language === "hi") {
    const base = lr
      ? "दर्पण प्रतिबिंब में क्रम उलट जाता है, यानी आखिरी चिह्न सबसे पहले आता है, और हर अक्षर या अंक बाएँ-दाएँ पलट जाता है।"
      : "यहाँ हर अक्षर या अंक अपनी जगह पर ही रहता है, यानी क्रम नहीं बदलता, पर हर एक ऊपर-नीचे पलट जाता है।";
    const note = same ? ` यहाँ ${same} पलटने के बाद भी ${facts.unchanged.length === 1 ? "वैसा ही दिखता है" : "वैसे ही दिखते हैं"}।` : "";
    return base + note;
  }
  const base = lr
    ? "ਦਰਪਣ ਪ੍ਰਤੀਬਿੰਬ ਵਿੱਚ ਕ੍ਰਮ ਉਲਟ ਜਾਂਦਾ ਹੈ, ਯਾਨੀ ਆਖਰੀ ਚਿੰਨ੍ਹ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ, ਅਤੇ ਹਰ ਅੱਖਰ ਜਾਂ ਅੰਕ ਖੱਬੇ-ਸੱਜੇ ਪਲਟ ਜਾਂਦਾ ਹੈ।"
    : "ਇੱਥੇ ਹਰ ਅੱਖਰ ਜਾਂ ਅੰਕ ਆਪਣੀ ਥਾਂ 'ਤੇ ਹੀ ਰਹਿੰਦਾ ਹੈ, ਯਾਨੀ ਕ੍ਰਮ ਨਹੀਂ ਬਦਲਦਾ, ਪਰ ਹਰ ਇੱਕ ਉੱਪਰ-ਹੇਠਾਂ ਪਲਟ ਜਾਂਦਾ ਹੈ।";
  const note = same ? ` ਇੱਥੇ ${same} ਪਲਟਣ ਤੋਂ ਬਾਅਦ ਵੀ ${facts.unchanged.length === 1 ? "ਉਵੇਂ ਹੀ ਦਿਸਦਾ ਹੈ" : "ਉਵੇਂ ਹੀ ਦਿਸਦੇ ਹਨ"}।` : "";
  return base + note;
}

function stringApplication(language: ExamLanguage, facts: StringFacts): string {
  const first = facts.text[0]!;
  const last = facts.text[facts.text.length - 1]!;
  const ex = facts.example;
  if (facts.axis === "LEFT_RIGHT") {
    if (language === "en") {
      return `So ${facts.text} is read from the right: ${last} comes first and ${first} comes last, and a ${unitEn(facts.subject)} such as ${ex} faces the other way. Option ${facts.answer} shows exactly this.`;
    }
    if (language === "hi") {
      return `इसलिए ${facts.text} को दाईं ओर से पढ़ें: ${last} सबसे पहले और ${first} सबसे आखिर में आएगा, और ${ex} जैसे चिह्न का मुँह दूसरी ओर हो जाएगा। विकल्प ${facts.answer} में ठीक यही है।`;
    }
    return `ਇਸ ਲਈ ${facts.text} ਨੂੰ ਸੱਜੇ ਪਾਸਿਓਂ ਪੜ੍ਹੋ: ${last} ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ${first} ਸਭ ਤੋਂ ਅਖੀਰ ਵਿੱਚ ਆਵੇਗਾ, ਅਤੇ ${ex} ਵਰਗੇ ਚਿੰਨ੍ਹ ਦਾ ਮੂੰਹ ਦੂਜੇ ਪਾਸੇ ਹੋ ਜਾਵੇਗਾ। ਵਿਕਲਪ ${facts.answer} ਵਿੱਚ ਬਿਲਕੁਲ ਇਹੀ ਹੈ।`;
  }
  if (language === "en") {
    return `So the order stays the same, starting with ${first} and ending with ${last}, but each ${unitEn(facts.subject)} is drawn upside down; for example, ${ex} is flipped top to bottom. Option ${facts.answer} shows exactly this.`;
  }
  if (language === "hi") {
    return `इसलिए क्रम वही रहेगा, यानी शुरुआत ${first} से और अंत ${last} पर होगा, पर हर चिह्न उलटा बनेगा; जैसे ${ex} ऊपर-नीचे पलट जाएगा। विकल्प ${facts.answer} में ठीक यही है।`;
  }
  return `ਇਸ ਲਈ ਕ੍ਰਮ ਉਹੀ ਰਹੇਗਾ, ਯਾਨੀ ਸ਼ੁਰੂਆਤ ${first} ਤੋਂ ਅਤੇ ਅੰਤ ${last} 'ਤੇ ਹੋਵੇਗਾ, ਪਰ ਹਰ ਚਿੰਨ੍ਹ ਉਲਟਾ ਬਣੇਗਾ; ਜਿਵੇਂ ${ex} ਉੱਪਰ-ਹੇਠਾਂ ਪਲਟ ਜਾਵੇਗਾ। ਵਿਕਲਪ ${facts.answer} ਵਿੱਚ ਬਿਲਕੁਲ ਇਹੀ ਹੈ।`;
}

function stringTrap(language: ExamLanguage, facts: StringFacts, trap: StringFacts["traps"][number]): string {
  const x = trap.letter;
  const lr = facts.axis === "LEFT_RIGHT";
  const chars = trap.chars ?? [];
  switch (language) {
    case "en":
      switch (trap.trap) {
        case "OTHER_AXIS": return lr
          ? `Option ${x} turns every ${unitEn(facts.subject)} upside down, which is the water image.`
          : `Option ${x} reverses the order and flips the ${unitEn(facts.subject, true)} left to right, which is the image in a standing mirror.`;
        case "HALF_TURN": return `Option ${x} is the whole ${facts.subject === "NUMBER" ? "number" : facts.subject === "WORD" ? "word" : "combination"} rotated through half a turn, not reflected.`;
        case "REVERSED_ONLY": return `Option ${x} only reverses the order; the ${unitEn(facts.subject, true)} themselves are not flipped.`;
        case "FLIPPED_ONLY": return `In option ${x} each ${unitEn(facts.subject)} is flipped left to right, but the order is not reversed.`;
        case "WRONG_FLIP": return `In option ${x} the ${unitEn(facts.subject, true)} are flipped left to right instead of top to bottom.`;
        case "REVERSED_AND_FLIPPED": return `Option ${x} also reverses the order, which this reflection does not do.`;
        case "SLIP": return `Option ${x} is close, but ${chars[0]} has not been flipped.`;
        case "SWAP_PAIR": return `Option ${x} is close, but ${chars[0]} and ${chars[1]} have changed places.`;
      }
      break;
    case "hi":
      switch (trap.trap) {
        case "OTHER_AXIS": return lr
          ? `विकल्प ${x} में हर चिह्न ऊपर-नीचे उलट गया है; यह जल प्रतिबिंब है।`
          : `विकल्प ${x} में क्रम उलटा है और चिह्न बाएँ-दाएँ पलटे हैं; यह खड़े दर्पण वाला प्रतिबिंब है।`;
        case "HALF_TURN": return `विकल्प ${x} में ${facts.subject === "NUMBER" ? "पूरी संख्या" : facts.subject === "WORD" ? "पूरे शब्द" : "पूरे संयोजन"} को आधा चक्कर घुमाया गया है, उसका प्रतिबिंब नहीं बनाया गया।`;
        case "REVERSED_ONLY": return `विकल्प ${x} में केवल क्रम उलटा गया है; चिह्नों को पलटा नहीं गया।`;
        case "FLIPPED_ONLY": return `विकल्प ${x} में चिह्न बाएँ-दाएँ पलटे हैं, पर क्रम उलटा नहीं किया गया।`;
        case "WRONG_FLIP": return `विकल्प ${x} में चिह्नों को ऊपर-नीचे के बजाय बाएँ-दाएँ पलटा गया है।`;
        case "REVERSED_AND_FLIPPED": return `विकल्प ${x} में क्रम भी उलट दिया गया है, जो इस प्रतिबिंब में नहीं होता।`;
        case "SLIP": return `विकल्प ${x} लगभग सही है, पर उसमें ${chars[0]} को पलटा नहीं गया।`;
        case "SWAP_PAIR": return `विकल्प ${x} लगभग सही है, पर उसमें ${chars[0]} और ${chars[1]} की जगह आपस में बदल गई है।`;
      }
      break;
    case "pa":
      switch (trap.trap) {
        case "OTHER_AXIS": return lr
          ? `ਵਿਕਲਪ ${x} ਵਿੱਚ ਹਰ ਚਿੰਨ੍ਹ ਉੱਪਰ-ਹੇਠਾਂ ਉਲਟ ਗਿਆ ਹੈ; ਇਹ ਜਲ ਪ੍ਰਤੀਬਿੰਬ ਹੈ।`
          : `ਵਿਕਲਪ ${x} ਵਿੱਚ ਕ੍ਰਮ ਉਲਟਾ ਹੈ ਅਤੇ ਚਿੰਨ੍ਹ ਖੱਬੇ-ਸੱਜੇ ਪਲਟੇ ਹਨ; ਇਹ ਖੜ੍ਹੇ ਦਰਪਣ ਵਾਲਾ ਪ੍ਰਤੀਬਿੰਬ ਹੈ।`;
        case "HALF_TURN": return `ਵਿਕਲਪ ${x} ਵਿੱਚ ${facts.subject === "NUMBER" ? "ਪੂਰੀ ਸੰਖਿਆ" : facts.subject === "WORD" ? "ਪੂਰੇ ਸ਼ਬਦ" : "ਪੂਰੇ ਸੰਯੋਜਨ"} ਨੂੰ ਅੱਧਾ ਚੱਕਰ ਘੁਮਾਇਆ ਗਿਆ ਹੈ, ਉਸ ਦਾ ਪ੍ਰਤੀਬਿੰਬ ਨਹੀਂ ਬਣਾਇਆ ਗਿਆ।`;
        case "REVERSED_ONLY": return `ਵਿਕਲਪ ${x} ਵਿੱਚ ਸਿਰਫ਼ ਕ੍ਰਮ ਉਲਟਾਇਆ ਗਿਆ ਹੈ; ਚਿੰਨ੍ਹਾਂ ਨੂੰ ਪਲਟਿਆ ਨਹੀਂ ਗਿਆ।`;
        case "FLIPPED_ONLY": return `ਵਿਕਲਪ ${x} ਵਿੱਚ ਚਿੰਨ੍ਹ ਖੱਬੇ-ਸੱਜੇ ਪਲਟੇ ਹਨ, ਪਰ ਕ੍ਰਮ ਨਹੀਂ ਉਲਟਾਇਆ ਗਿਆ।`;
        case "WRONG_FLIP": return `ਵਿਕਲਪ ${x} ਵਿੱਚ ਚਿੰਨ੍ਹਾਂ ਨੂੰ ਉੱਪਰ-ਹੇਠਾਂ ਦੀ ਥਾਂ ਖੱਬੇ-ਸੱਜੇ ਪਲਟਿਆ ਗਿਆ ਹੈ।`;
        case "REVERSED_AND_FLIPPED": return `ਵਿਕਲਪ ${x} ਵਿੱਚ ਕ੍ਰਮ ਵੀ ਉਲਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ, ਜੋ ਇਸ ਪ੍ਰਤੀਬਿੰਬ ਵਿੱਚ ਨਹੀਂ ਹੁੰਦਾ।`;
        case "SLIP": return `ਵਿਕਲਪ ${x} ਲਗਭਗ ਸਹੀ ਹੈ, ਪਰ ਉਸ ਵਿੱਚ ${chars[0]} ਨੂੰ ਪਲਟਿਆ ਨਹੀਂ ਗਿਆ।`;
        case "SWAP_PAIR": return `ਵਿਕਲਪ ${x} ਲਗਭਗ ਸਹੀ ਹੈ, ਪਰ ਉਸ ਵਿੱਚ ${chars[0]} ਅਤੇ ${chars[1]} ਦੀ ਥਾਂ ਆਪਸ ਵਿੱਚ ਬਦਲ ਗਈ ਹੈ।`;
      }
      break;
  }
  throw new Error(`Unknown string trap ${trap.trap}`);
}

export function stringText(language: ExamLanguage, facts: StringFacts): LearnerText {
  return {
    stem: stemText(language, facts.reflection, facts.placement, facts.subject),
    explanation: {
      observation: placementObservation(language, facts.placement, facts.subject),
      rule: stringRule(language, facts),
      application: stringApplication(language, facts),
      check: join(language, facts.traps.map((trap) => stringTrap(language, facts, trap))),
    },
  };
}

// -------------------------------------------------------------------- clocks

export type ClockTrap = "OTHER_AXIS" | "HALF_TURN" | "ORIGINAL" | "SWAPPED_HANDS" | "HOUR_SLIP";

export interface ClockFacts {
  reflection: Reflection;
  hour: number;
  minute: number;
  /** Angles in degrees clockwise from 12. */
  hourAngle: number;
  minuteAngle: number;
  imageHourAngle: number;
  imageMinuteAngle: number;
  answer: Letter;
  traps: ReadonlyArray<{ letter: Letter; trap: ClockTrap }>;
}

function mark(angle: number): number {
  const value = Math.round((((angle % 360) + 360) % 360) / 30) % 12;
  return value === 0 ? 12 : value;
}

function hourHandPhrase(language: ExamLanguage, angle: number): string {
  const normal = ((angle % 360) + 360) % 360;
  const steps = normal / 30;
  const lower = Math.floor(steps + 1e-9);
  const fraction = steps - lower;
  const name = (value: number) => { const v = ((value % 12) + 12) % 12; return v === 0 ? 12 : v; };
  const a = name(lower);
  const b = name(lower + 1);
  if (fraction < 0.02) return { en: `exactly at ${a}`, hi: `ठीक ${a} पर`, pa: `ਠੀਕ ${a} 'ਤੇ` }[language];
  if (fraction > 0.98) return { en: `exactly at ${b}`, hi: `ठीक ${b} पर`, pa: `ਠੀਕ ${b} 'ਤੇ` }[language];
  if (fraction < 0.4) return { en: `just past ${a}`, hi: `${a} से थोड़ा आगे`, pa: `${a} ਤੋਂ ਥੋੜ੍ਹਾ ਅੱਗੇ` }[language];
  if (fraction <= 0.6) return { en: `halfway between ${a} and ${b}`, hi: `${a} और ${b} के बीच में`, pa: `${a} ਅਤੇ ${b} ਦੇ ਵਿਚਕਾਰ` }[language];
  return { en: `just before ${b}`, hi: `${b} से थोड़ा पहले`, pa: `${b} ਤੋਂ ਥੋੜ੍ਹਾ ਪਹਿਲਾਂ` }[language];
}

function clockTime(hour: number, minute: number): string {
  return `${hour}:${String(minute).padStart(2, "0")}`;
}

export function mirrorTime(hour: number, minute: number): { hour: number; minute: number } {
  const total = ((hour % 12) * 60 + minute) % 720;
  const image = (720 - total) % 720;
  const h = Math.floor(image / 60);
  return { hour: h === 0 ? 12 : h, minute: image % 60 };
}

export function clockText(language: ExamLanguage, facts: ClockFacts): LearnerText {
  const water = facts.reflection === "WATER";
  const stem = stemText(language, facts.reflection, "NONE", "CLOCK");
  const time = clockTime(facts.hour, facts.minute);
  const minuteFrom = mark(facts.minuteAngle);
  const minuteTo = mark(facts.imageMinuteAngle);
  const hourFrom = hourHandPhrase(language, facts.hourAngle);
  const hourTo = hourHandPhrase(language, facts.imageHourAngle);
  const traps = facts.traps.map((trap) => clockTrap(language, facts, trap.letter, trap.trap));

  if (!water) {
    const image = mirrorTime(facts.hour, facts.minute);
    const imageTime = clockTime(image.hour, image.minute);
    const shortcut = `${facts.hour === 12 ? "12:60" : "11:60"} − ${time} = ${imageTime}`;
    const observation = {
      en: `The clock shows ${time}. A standing mirror swaps left and right, so 12 and 6 stay where they are while 1↔11, 2↔10, 3↔9, 4↔8 and 5↔7 swap.`,
      hi: `घड़ी ${time} बजा रही है। खड़ा दर्पण बायाँ और दायाँ बदल देता है, इसलिए 12 और 6 अपनी जगह रहते हैं, जबकि 1↔11, 2↔10, 3↔9, 4↔8 और 5↔7 आपस में बदल जाते हैं।`,
      pa: `ਘੜੀ ${time} ਵਜਾ ਰਹੀ ਹੈ। ਖੜ੍ਹਾ ਦਰਪਣ ਖੱਬਾ ਅਤੇ ਸੱਜਾ ਬਦਲ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ 12 ਅਤੇ 6 ਆਪਣੀ ਥਾਂ ਰਹਿੰਦੇ ਹਨ, ਜਦਕਿ 1↔11, 2↔10, 3↔9, 4↔8 ਅਤੇ 5↔7 ਆਪਸ ਵਿੱਚ ਬਦਲ ਜਾਂਦੇ ਹਨ।`,
    }[language];
    const rule = {
      en: "Quick method: the time seen in the mirror is 11:60 minus the actual time (for times between 12:00 and 1:00, subtract from 12:60 instead).",
      hi: "आसान तरीका: दर्पण में दिखने वाला समय = 11:60 में से असली समय घटाएँ (12:00 से 1:00 के बीच के समय के लिए 12:60 में से घटाएँ)।",
      pa: "ਆਸਾਨ ਤਰੀਕਾ: ਦਰਪਣ ਵਿੱਚ ਦਿਸਣ ਵਾਲਾ ਸਮਾਂ = 11:60 ਵਿੱਚੋਂ ਅਸਲ ਸਮਾਂ ਘਟਾਓ (12:00 ਤੋਂ 1:00 ਦੇ ਵਿਚਕਾਰ ਦੇ ਸਮੇਂ ਲਈ 12:60 ਵਿੱਚੋਂ ਘਟਾਓ)।",
    }[language];
    const application = {
      en: `${shortcut}. So in the image the minute hand points at ${minuteTo} and the hour hand is ${hourTo}. Option ${facts.answer} shows this.`,
      hi: `${shortcut}। इसलिए प्रतिबिंब में मिनट की सुई ${minuteTo} पर होगी और घंटे की सुई ${hourTo} होगी। विकल्प ${facts.answer} में यही दिखाया गया है।`,
      pa: `${shortcut}। ਇਸ ਲਈ ਪ੍ਰਤੀਬਿੰਬ ਵਿੱਚ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ${minuteTo} 'ਤੇ ਹੋਵੇਗੀ ਅਤੇ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ${hourTo} ਹੋਵੇਗੀ। ਵਿਕਲਪ ${facts.answer} ਵਿੱਚ ਇਹੀ ਦਿਖਾਇਆ ਗਿਆ ਹੈ।`,
    }[language];
    return { stem, explanation: { observation, rule, application, check: join(language, traps) } };
  }

  const observation = {
    en: `In the given clock the minute hand points at ${minuteFrom} and the hour hand is ${hourFrom}. In a water image top and bottom swap, while left and right stay.`,
    hi: `दी गई घड़ी में मिनट की सुई ${minuteFrom} पर है और घंटे की सुई ${hourFrom} है। जल प्रतिबिंब में ऊपर और नीचे आपस में बदल जाते हैं, जबकि बायाँ और दायाँ वैसे ही रहते हैं।`,
    pa: `ਦਿੱਤੀ ਗਈ ਘੜੀ ਵਿੱਚ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ${minuteFrom} 'ਤੇ ਹੈ ਅਤੇ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ${hourFrom} ਹੈ। ਜਲ ਪ੍ਰਤੀਬਿੰਬ ਵਿੱਚ ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਆਪਸ ਵਿੱਚ ਬਦਲ ਜਾਂਦੇ ਹਨ, ਜਦਕਿ ਖੱਬਾ ਅਤੇ ਸੱਜਾ ਉਵੇਂ ਹੀ ਰਹਿੰਦੇ ਹਨ।`,
  }[language];
  const rule = {
    en: "In the water image 3 and 9 stay where they are, while 12↔6, 1↔5, 2↔4, 7↔11 and 8↔10 swap. Move each hand by this rule.",
    hi: "जल प्रतिबिंब में 3 और 9 अपनी जगह रहते हैं, जबकि 12↔6, 1↔5, 2↔4, 7↔11 और 8↔10 आपस में बदल जाते हैं। हर सुई को इसी नियम से बदलें।",
    pa: "ਜਲ ਪ੍ਰਤੀਬਿੰਬ ਵਿੱਚ 3 ਅਤੇ 9 ਆਪਣੀ ਥਾਂ ਰਹਿੰਦੇ ਹਨ, ਜਦਕਿ 12↔6, 1↔5, 2↔4, 7↔11 ਅਤੇ 8↔10 ਆਪਸ ਵਿੱਚ ਬਦਲ ਜਾਂਦੇ ਹਨ। ਹਰ ਸੂਈ ਨੂੰ ਇਸੇ ਨਿਯਮ ਨਾਲ ਬਦਲੋ।",
  }[language];
  const application = {
    en: `So in the image the minute hand points at ${minuteTo} and the hour hand is ${hourTo}. Option ${facts.answer} shows this.`,
    hi: `इसलिए प्रतिबिंब में मिनट की सुई ${minuteTo} पर होगी और घंटे की सुई ${hourTo} होगी। विकल्प ${facts.answer} में यही दिखाया गया है।`,
    pa: `ਇਸ ਲਈ ਪ੍ਰਤੀਬਿੰਬ ਵਿੱਚ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ${minuteTo} 'ਤੇ ਹੋਵੇਗੀ ਅਤੇ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ${hourTo} ਹੋਵੇਗੀ। ਵਿਕਲਪ ${facts.answer} ਵਿੱਚ ਇਹੀ ਦਿਖਾਇਆ ਗਿਆ ਹੈ।`,
  }[language];
  return { stem, explanation: { observation, rule, application, check: join(language, traps) } };
}

function clockTrap(language: ExamLanguage, facts: ClockFacts, x: Letter, trap: ClockTrap): string {
  const water = facts.reflection === "WATER";
  switch (language) {
    case "en":
      return {
        OTHER_AXIS: water ? `Option ${x} is the mirror image, with left and right swapped instead.` : `Option ${x} is the water image, with top and bottom swapped instead.`,
        HALF_TURN: `Option ${x} is the clock rotated through half a turn, not reflected.`,
        ORIGINAL: `Option ${x} is the given clock itself.`,
        SWAPPED_HANDS: `In option ${x} the long and short hands have changed places.`,
        HOUR_SLIP: `In option ${x} the minute hand is right, but the hour hand is on the wrong side of its hour mark.`,
      }[trap];
    case "hi":
      return {
        OTHER_AXIS: water ? `विकल्प ${x} दर्पण प्रतिबिंब है, जिसमें बायाँ-दायाँ बदला गया है।` : `विकल्प ${x} जल प्रतिबिंब है, जिसमें ऊपर-नीचे बदला गया है।`,
        HALF_TURN: `विकल्प ${x} में घड़ी को आधा चक्कर घुमाया गया है, उसका प्रतिबिंब नहीं बनाया गया।`,
        ORIGINAL: `विकल्प ${x} दी गई घड़ी ही है।`,
        SWAPPED_HANDS: `विकल्प ${x} में बड़ी और छोटी सुई ने आपस में जगह बदल ली है।`,
        HOUR_SLIP: `विकल्प ${x} में मिनट की सुई सही है, पर घंटे की सुई अपने घंटे के निशान के गलत तरफ़ है।`,
      }[trap];
    case "pa":
      return {
        OTHER_AXIS: water ? `ਵਿਕਲਪ ${x} ਦਰਪਣ ਪ੍ਰਤੀਬਿੰਬ ਹੈ, ਜਿਸ ਵਿੱਚ ਖੱਬਾ-ਸੱਜਾ ਬਦਲਿਆ ਗਿਆ ਹੈ।` : `ਵਿਕਲਪ ${x} ਜਲ ਪ੍ਰਤੀਬਿੰਬ ਹੈ, ਜਿਸ ਵਿੱਚ ਉੱਪਰ-ਹੇਠਾਂ ਬਦਲਿਆ ਗਿਆ ਹੈ।`,
        HALF_TURN: `ਵਿਕਲਪ ${x} ਵਿੱਚ ਘੜੀ ਨੂੰ ਅੱਧਾ ਚੱਕਰ ਘੁਮਾਇਆ ਗਿਆ ਹੈ, ਉਸ ਦਾ ਪ੍ਰਤੀਬਿੰਬ ਨਹੀਂ ਬਣਾਇਆ ਗਿਆ।`,
        ORIGINAL: `ਵਿਕਲਪ ${x} ਦਿੱਤੀ ਗਈ ਘੜੀ ਹੀ ਹੈ।`,
        SWAPPED_HANDS: `ਵਿਕਲਪ ${x} ਵਿੱਚ ਵੱਡੀ ਅਤੇ ਛੋਟੀ ਸੂਈ ਨੇ ਆਪਸ ਵਿੱਚ ਥਾਂ ਬਦਲ ਲਈ ਹੈ।`,
        HOUR_SLIP: `ਵਿਕਲਪ ${x} ਵਿੱਚ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਸਹੀ ਹੈ, ਪਰ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਆਪਣੇ ਘੰਟੇ ਦੇ ਨਿਸ਼ਾਨ ਦੇ ਗਲਤ ਪਾਸੇ ਹੈ।`,
      }[trap];
  }
}
