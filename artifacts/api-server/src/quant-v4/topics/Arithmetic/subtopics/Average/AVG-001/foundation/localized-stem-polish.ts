import type { Avg001QuestionPackage } from "./types";
import { applyAvg001Cp005NativeStem } from "./cp005-native-stems";

/**
 * Grammar fixes for Hindi/Punjabi stems that the older localization templates produce.
 * Each rule fixes one pattern found in a full scan of the 425 QLs; numbers are never touched.
 */
type Rule = [RegExp, string | ((...groups: string[]) => string)];

const NUM = "(₹?-?[\\d,]+(?:\\.\\d+)?)";

// Named groups such as "टीम 1", "पहले लॉट", "सुबह की पाली".
const HI_GROUP = "(?:टीम|अनुभाग|विभाग|बैच|छात्रावास|गाँव) \\S+|(?:पहले|दूसरे) (?:लॉट|क्षेत्र|समूह)|(?:सुबह|शाम) की पाली";
const PA_GROUP = "(?:ਟੀਮ|ਭਾਗ|ਵਿਭਾਗ|ਬੈਚ|ਹੋਸਟਲ|ਪਿੰਡ) \\S+|(?:ਪਹਿਲੇ|ਦੂਜੇ) (?:ਲਾਟ|ਖੇਤਰ|ਸਮੂਹ)|(?:ਸਵੇਰ|ਸ਼ਾਮ) ਦੀ ਪਾਲੀ";

const HI: Rule[] = [
  // "अंक" is plural: "का औसत अंक 75 है" → "के औसत अंक 75 हैं".
  [new RegExp(`का औसत अंक ${NUM} है`, "gu"), "के औसत अंक $1 हैं"],
  [/(शेष|अंतिम) परीक्षा का अंक/gu, "$1 परीक्षा के अंक"],
  [new RegExp(`के औसत रन ${NUM} रन है`, "gu"), "के औसत रन $1 रन हैं"],
  // Feminine averages after the plural possessive.
  [/उनके औसत (आयु|बिक्री|उपज|कीमत)( क्रमशः [^।]*?) हैं।/gu, "उनकी औसत $1$2 है।"],
  [/उनके औसत (आयु|बिक्री|उपज|कीमत)/gu, "उनकी औसत $1"],
  // "28 टीम 1 के खिलाड़ी हैं" → "टीम 1 में 28 खिलाड़ी हैं".
  [new RegExp(`(^|। )(\\d+) (${HI_GROUP}) (?:के|की) ([^।]+?) हैं`, "gu"), "$1$3 में $2 $4 हैं"],
  [new RegExp(`इनके साथ (\\d+) (${HI_GROUP}) (के|की) `, "gu"), "इनके साथ $2 $3 $1 "],
  // "संख्याएँ" (feminine): first/last/biggest/smallest agree.
  [/(संख्याएँ हैं[^।]*?)पहला/gu, "$1पहली"],
  [/सबसे (बड़ा|छोटा) (सम|विषम) संख्या/gu, (_m, size: string, kind: string) => `सबसे ${size === "बड़ा" ? "बड़ी" : "छोटी"} ${kind} संख्या`],
  [/ऐसे पद की कुल संख्या/gu, "ऐसे पदों की कुल संख्या"],
  // "कार के लिए समान समय के दो चरणों की दरें क्रमशः X और Y हैं" → natural phrasing.
  [/^(\S+(?: \S+)?) के लिए समान समय के दो चरणों की दरें क्रमशः (.+?) और (.+?) हैं।/u, (_m, subject: string, a: string, b: string) =>
    `दो बराबर समय-अवधियों में ${subject} की ${/किमी\/घंटा/.test(a) ? "गति" : "दर"} क्रमशः ${a} और ${b} रहती है।`],
];

const PA: Rule[] = [
  [/(ਬਾਕੀ|ਆਖਰੀ) ਪ੍ਰੀਖਿਆ ਦਾ ਅੰਕ/gu, "$1 ਪ੍ਰੀਖਿਆ ਦੇ ਅੰਕ"],
  [new RegExp(`ਦੀਆਂ ਔਸਤ ਦੌੜਾਂ ${NUM} ਦੌੜਾਂ ਹੈ`, "gu"), "ਦੀਆਂ ਔਸਤ ਦੌੜਾਂ $1 ਦੌੜਾਂ ਹਨ"],
  [/ਉਨ੍ਹਾਂ ਦੇ ਔਸਤ (ਉਮਰ|ਵਿਕਰੀ|ਤਨਖਾਹ|ਕੀਮਤ|ਪੈਦਾਵਾਰ)( ਕ੍ਰਮਵਾਰ [^।]*?) ਹਨ।/gu, "ਉਨ੍ਹਾਂ ਦੀ ਔਸਤ $1$2 ਹੈ।"],
  [new RegExp(`(^|। )(\\d+) (${PA_GROUP}) (?:ਦੇ|ਦੀ|ਦੀਆਂ) ([^।]+?) ਹਨ`, "gu"), "$1$3 ਵਿੱਚ $2 $4 ਹਨ"],
  [new RegExp(`ਇਨ੍ਹਾਂ ਦੇ ਨਾਲ (\\d+) (${PA_GROUP}) (ਦੇ|ਦੀ|ਦੀਆਂ) `, "gu"), "ਇਨ੍ਹਾਂ ਦੇ ਨਾਲ $2 $3 $1 "],
  [/(ਸੰਖਿਆਵਾਂ ਹਨ[^।]*?)ਪਹਿਲਾ/gu, "$1ਪਹਿਲੀ"],
  [/ਸਭ ਤੋਂ (ਵੱਡਾ|ਛੋਟਾ) (ਸਮ|ਵਿਸ਼ਮ) ਸੰਖਿਆ/gu, (_m, size: string, kind: string) => `ਸਭ ਤੋਂ ${size === "ਵੱਡਾ" ? "ਵੱਡੀ" : "ਛੋਟੀ"} ${kind} ਸੰਖਿਆ`],
  [/ਅਜਿਹੇ ਪਦ ਦੀ ਕੁੱਲ ਗਿਣਤੀ/gu, "ਅਜਿਹੇ ਪਦਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ"],
  [/^ਕਾਮਾ ਲਈ/u, "ਕਾਮੇ ਲਈ"],
  [/^(\S+(?: \S+)?) ਲਈ ਬਰਾਬਰ ਸਮੇਂ ਦੇ ਦੋ ਪੜਾਵਾਂ ਦੀਆਂ ਦਰਾਂ ਕ੍ਰਮਵਾਰ (.+?) ਅਤੇ (.+?) ਹਨ।/u, (_m, subject: string, a: string, b: string) =>
    `ਦੋ ਬਰਾਬਰ ਸਮਾਂ-ਮਿਆਦਾਂ ਵਿੱਚ ${subject.replace(/^ਕਾਮਾ$/u, "ਕਾਮੇ")} ਦੀ ${/ਕਿਮੀ\/ਘੰਟਾ/.test(a) ? "ਗਤੀ" : "ਦਰ"} ਕ੍ਰਮਵਾਰ ${a} ਅਤੇ ${b} ਰਹਿੰਦੀ ਹੈ।`],
];

export function polishAvg001LocalizedStem(stem: string, language: string): string {
  const rules = language === "hi" ? HI : language === "pa" ? PA : [];
  let out = stem;
  for (const [pattern, replacement] of rules) out = out.replace(pattern, replacement as never);
  return out;
}

export function applyAvg001LocalizedStemPolish(pkg: Avg001QuestionPackage): Avg001QuestionPackage {
  if (pkg.language === "en") return pkg;
  const stem = polishAvg001LocalizedStem(pkg.stem, pkg.language);
  return stem === pkg.stem ? pkg : { ...pkg, stem };
}

/** Every stem-only presentation step, in order: native CP-005 stems, then hi/pa grammar fixes. */
export function applyAvg001StemPresentation(pkg: Avg001QuestionPackage): Avg001QuestionPackage {
  return applyAvg001LocalizedStemPolish(applyAvg001Cp005NativeStem(pkg));
}
