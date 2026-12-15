const SINGULAR_UNITS: Record<string, string> = {
  litres: "litre",
  liters: "liter",
  years: "year",
  months: "month",
  hours: "hour",
  days: "day",
  votes: "vote",
  coins: "coin",
  workers: "worker",
  students: "student",
  metres: "metre",
  meters: "meter",
  kilometres: "kilometre",
  kilometers: "kilometer",
};

function capitalizeSentenceStarts(value: string) {
  return value
    .replace(/^([a-z])/, (match) => match.toUpperCase())
    .replace(/([.!?]\s+)([a-z])/g, (_match, punctuation: string, letter: string) => `${punctuation}${letter.toUpperCase()}`);
}

/** Applies small grammar corrections after variables have been rendered. */
const HI_QUESTION_WORD = /(?<![\u0900-\u097F])(?:कितन[ाीेों]*|क्या|कौन|कब|कहाँ|कहां)(?![\u0900-\u097F])/;
const PA_QUESTION_WORD = /(?<![\u0A00-\u0A7F])(?:ਕਿੰਨ[ਾੀੇਿਆਂ]*|ਕੀ|ਕੌਣ|ਕਦੋਂ|ਕਿੱਥੇ)(?![\u0A00-\u0A7F])/;

/** Hindi and Punjabi stems: ₹ instead of "Rs.", and a "?" at the end of every sentence that asks something. */
function polishLocalizedRapStem(stem: string, language: "hi" | "pa") {
  const question = language === "hi" ? HI_QUESTION_WORD : PA_QUESTION_WORD;
  return stem
    .replace(/Rs\.\s*(?=\d)/g, "₹")
    .split(/(?<=।)/)
    .map((sentence) => (question.test(sentence) && /।\s*$/.test(sentence) ? sentence.replace(/।(\s*)$/, "?$1") : sentence))
    .join("")
    .trim();
}

export function polishEnglishRapStem(stem: string, language: string) {
  if (language === "hi" || language === "pa") return polishLocalizedRapStem(stem, language);
  if (language !== "en") return stem;
  let result = stem.trim();

  result = result.replace(
    /(?<!₹)\b1\s+(litres|liters|years|months|hours|days|votes|coins|workers|students|metres|meters|kilometres|kilometers)\b/gi,
    (_match, unit: string) => `1 ${SINGULAR_UNITS[unit.toLowerCase()] ?? unit}`,
  );

  result = result.replace(/\b(\d+)\s+(Rs\.\s*\d+)\s+coin\b/g, (_match, countText: string, denomination: string) => {
    const count = Number(countText);
    return `${countText} ${denomination} ${count === 1 ? "coin" : "coins"}`;
  });
  result = result.replace(/(?<!₹)\b1\s+(Rs\.\s*\d+)\s+coin\b/g, "one $1 coin");

  result = result
    .replace(/^Class has\b/, "A class has")
    .replace(/^School has\b/, "A school has")
    .replace(/^Family has\b/, "A family has");

  return capitalizeSentenceStarts(result).replace(/\s{2,}/g, " ");
}
