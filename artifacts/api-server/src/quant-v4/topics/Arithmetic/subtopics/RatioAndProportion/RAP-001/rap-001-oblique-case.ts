/**
 * Hindi and Punjabi need the oblique case before a postposition ("2 रुपये के सिक्के का वजन",
 * "ਅਧਿਆਪਕਾਂ ਵਿੱਚ"). The shared entity library stores one nominative form, so this corrects the coin and
 * group phrases after the stem or explanation line has been filled in.
 */
type Language = "en" | "hi" | "pa";

const HI_POST = "(?:का|के|की|से|में|को|ने|पर)";
const PA_POST = "(?:ਦਾ|ਦੇ|ਦੀ|ਦੀਆਂ|ਤੋਂ|ਵਿੱਚ|ਨੂੰ|ਨੇ|ਉੱਤੇ)";

/** Repeats a replacement until a list of bare denominations all agree with its final, already-inflected item. */
function agreeList(text: string, pattern: RegExp, replacement: string): string {
  let out = text;
  for (let i = 0; i < 4; i += 1) {
    const next = out.replace(pattern, replacement);
    if (next === out) break;
    out = next;
  }
  return out;
}

function fixHindi(text: string): string {
  let out = text;
  // "एक 2 रुपये का सिक्का का वजन" -> "एक 2 रुपये के सिक्के का वजन"
  out = out.replace(new RegExp(`(एक \\d+ रुपये) का सिक्का(?= ${HI_POST}(?![\\u0900-\\u097F]))`, "g"), "$1 के सिक्के");
  // "3 5 रुपये का सिक्का और ... का" : count + denomination -> plural
  out = out.replace(new RegExp(`(\\b\\d+ \\d+ रुपये) का सिक्का(?= ${HI_POST}(?![\\u0900-\\u097F]))`, "g"), "$1 के सिक्कों");
  out = out.replace(/(\b\d+ \d+ रुपये) का सिक्का/g, "$1 के सिक्के");
  // bare denominations in a list: "5 रुपये का सिक्का और 1 रुपये का सिक्का के वजन"
  out = out.replace(new RegExp(`((?<!एक )\\b\\d+ रुपये) का सिक्का(?= ${HI_POST}(?![\\u0900-\\u097F]))`, "g"), "$1 के सिक्कों");
  out = agreeList(out, /(?<!\d )(\d+ रुपये) का सिक्का(?=(?:, | और )(?:\d+ रुपये का सिक्का(?:, | और ))*\d+ रुपये के सिक्कों)/g, "$1 के सिक्कों");
  out = out.replace(new RegExp(`(और (?:शिक्षक|अध्यापक))(?= (?:में|का|के|की|से|को)(?![\\u0900-\\u097F]))`, "g"), (_m, g1: string) => g1 + "ों");
  return out;
}

function fixPunjabi(text: string): string {
  let out = text;
  out = out.replace(new RegExp(`(ਇੱਕ \\d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ(?= ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "$1 ਦੇ ਸਿੱਕੇ");
  out = out.replace(new RegExp(`(\\b\\d+ \\d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ(?= ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "$1 ਦੇ ਸਿੱਕਿਆਂ");
  out = out.replace(/(\b\d+ \d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ/g, "$1 ਦੇ ਸਿੱਕੇ");
  out = out.replace(new RegExp(`((?<!ਇੱਕ )\\b\\d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ(?= ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "$1 ਦੇ ਸਿੱਕਿਆਂ");
  out = agreeList(out, /(?<!\d )(\d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ(?=(?:, | ਅਤੇ )(?:\d+ ਰੁਪਏ ਦਾ ਸਿੱਕਾ(?:, | ਅਤੇ ))*\d+ ਰੁਪਏ ਦੇ ਸਿੱਕਿਆਂ)/g, "$1 ਦੇ ਸਿੱਕਿਆਂ");
  out = out.replace(new RegExp(`(ਅਤੇ ਅਧਿਆਪਕ)(?= ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "$1ਾਂ");
  return out;
}

export function fixRap001ObliqueCase(text: string, language: Language): string {
  if (language === "hi") return fixHindi(text);
  if (language === "pa") return fixPunjabi(text);
  return text;
}

export function fixRap001ObliqueCaseDeep<T>(value: T, language: Language): T {
  if (language === "en") return value;
  if (typeof value === "string") return fixRap001ObliqueCase(value, language) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => fixRap001ObliqueCaseDeep(v, language)) as unknown as T;
  return value;
}
