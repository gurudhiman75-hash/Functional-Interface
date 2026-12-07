/**
 * Hindi and Punjabi need the oblique case before a postposition ("2 रुपये के सिक्के का वजन",
 * "ਅਧਿਆਪਕਾਂ ਵਿੱਚ"). The shared entity library stores one nominative form, so this corrects the coin and
 * group phrases after the stem or explanation line has been filled in.
 */
type Language = "en" | "hi" | "pa";

const HI_POST = "(?:का|के|की|से|में|को|ने|पर)";
const HI_PLURALS: ReadonlyArray<readonly [string, string]> = [
  ["लड़कियां", "लड़कियों"],
  ["लड़के", "लड़कों"],
  ["महिलाएं", "महिलाओं"],
  ["बच्चे", "बच्चों"],
];
const HI_OBLIQUE_ENDINGS = "(?:लड़कियों|लड़कों|महिलाओं|बच्चों|शिक्षकों|अध्यापकों)";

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
  // plural nouns before a postposition take the oblique plural: "लड़कियां का अनुपात" -> "लड़कियों का अनुपात"
  for (const [plain, oblique] of HI_PLURALS) {
    out = out.replace(new RegExp(`${plain}(?= ${HI_POST}(?![\\u0900-\\u097F]))`, "g"), oblique);
    out = agreeList(out, new RegExp(`${plain}(?=(?:, | और )(?:[\\u0900-\\u097F]+(?:, | और ))*[\\u0900-\\u097F]*ों ${HI_POST}(?![\\u0900-\\u097F]))`, "g"), oblique);
    out = agreeList(out, new RegExp(`${plain}(?=(?:, | और )(?:[\\u0900-\\u097F]+(?:, | और ))*${HI_OBLIQUE_ENDINGS} ${HI_POST}(?![\\u0900-\\u097F]))`, "g"), oblique);
    out = out.replace(new RegExp(`(\\b(?:[2-9]|\\d{2,}) )${plain}(?= (?:के|की|का|से|को|में)(?![\\u0900-\\u097F]))`, "g"), `$1${oblique}`);
  }
  // "3 2 रुपये के सिक्के" reads better as "2 रुपये के 3 सिक्के"
  out = out.replace(/(\b\d+) (\d+ रुपये) के (सिक्कों|सिक्के)/g, "$2 के $1 $3");
  return out;
}

function fixPunjabi(text: string): string {
  let out = text;
  out = out.replace(new RegExp(`(ਇੱਕ \\d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ(?= ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "$1 ਦੇ ਸਿੱਕੇ");
  out = out.replace(new RegExp(`(\\b\\d+ \\d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ(?= ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "$1 ਦੇ ਸਿੱਕਿਆਂ");
  out = out.replace(/(\b\d+ \d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ/g, "$1 ਦੇ ਸਿੱਕੇ");
  out = out.replace(new RegExp(`((?<!ਇੱਕ )\\b\\d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ(?= ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "$1 ਦੇ ਸਿੱਕਿਆਂ");
  out = agreeList(out, /(?<!\d )(\d+ ਰੁਪਏ) ਦਾ ਸਿੱਕਾ(?=(?:, | ਅਤੇ )(?:\d+ ਰੁਪਏ ਦਾ ਸਿੱਕਾ(?:, | ਅਤੇ ))*\d+ ਰੁਪਏ ਦੇ ਸਿੱਕਿਆਂ)/g, "$1 ਦੇ ਸਿੱਕਿਆਂ");
  out = out.replace(/(\b\d+) (\d+ ਰੁਪਏ) ਦੇ (ਸਿੱਕਿਆਂ|ਸਿੱਕੇ)/g, "$2 ਦੇ $1 $3");
  out = out.replace(new RegExp(`(ਅਤੇ ਅਧਿਆਪਕ)(?= ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "$1ਾਂ");
  // "ਲੜਕੇ" before a postposition, in a list that ends in an oblique plural, or after a count of 2 or more takes "ਲੜਕਿਆਂ"
  out = out.replace(new RegExp(`ਲੜਕੇ(?= ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "ਲੜਕਿਆਂ");
  out = agreeList(out, new RegExp(`ਲੜਕੇ(?=(?:, | ਅਤੇ )(?:[\\u0A00-\\u0A7F]+(?:, | ਅਤੇ ))*[\\u0A00-\\u0A7F]*(?:ਆਂ|ਾਂ) ${PA_POST}(?![\\u0A00-\\u0A7F]))`, "g"), "ਲੜਕਿਆਂ");
  out = out.replace(new RegExp(`(\\b(?:[2-9]|\\d{2,}) )ਲੜਕੇ(?= (?:ਦੇ|ਦੀ|ਦਾ|ਤੋਂ|ਨੂੰ|ਵਿੱਚ)(?![\\u0A00-\\u0A7F]))`, "g"), "$1ਲੜਕਿਆਂ");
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
