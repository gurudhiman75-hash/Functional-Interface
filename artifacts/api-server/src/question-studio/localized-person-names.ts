/**
 * Hindi and Punjabi learners should read people's names in their own script, not as
 * Latin-script words dropped into the middle of a Devanagari/Gurmukhi sentence. The
 * engines keep one shared cast of first names; this maps them at the output boundary so
 * the stem, options, answer and explanation always stay consistent with each other.
 */
const PERSON_NAMES: Record<string, { hi: string; pa: string }> = {
  Aarav: { hi: "आरव", pa: "ਆਰਵ" },
  Aditi: { hi: "अदिति", pa: "ਅਦਿਤੀ" },
  Aman: { hi: "अमन", pa: "ਅਮਨ" },
  Anjali: { hi: "अंजलि", pa: "ਅੰਜਲੀ" },
  Arjun: { hi: "अर्जुन", pa: "ਅਰਜੁਨ" },
  Charan: { hi: "चरण", pa: "ਚਰਨ" },
  Deepak: { hi: "दीपक", pa: "ਦੀਪਕ" },
  Isha: { hi: "ईशा", pa: "ਈਸ਼ਾ" },
  Kabir: { hi: "कबीर", pa: "ਕਬੀਰ" },
  Karan: { hi: "करण", pa: "ਕਰਨ" },
  Kiran: { hi: "किरण", pa: "ਕਿਰਨ" },
  Mehak: { hi: "महक", pa: "ਮਹਿਕ" },
  Meera: { hi: "मीरा", pa: "ਮੀਰਾ" },
  Neha: { hi: "नेहा", pa: "ਨੇਹਾ" },
  Nisha: { hi: "निशा", pa: "ਨਿਸ਼ਾ" },
  Pooja: { hi: "पूजा", pa: "ਪੂਜਾ" },
  Rahul: { hi: "राहुल", pa: "ਰਾਹੁਲ" },
  Ravi: { hi: "रवि", pa: "ਰਵੀ" },
  Riya: { hi: "रिया", pa: "ਰੀਆ" },
  Rohan: { hi: "रोहन", pa: "ਰੋਹਨ" },
  Rohit: { hi: "रोहित", pa: "ਰੋਹਿਤ" },
  Simran: { hi: "सिमरन", pa: "ਸਿਮਰਨ" },
  Sonia: { hi: "सोनिया", pa: "ਸੋਨੀਆ" },
  Yash: { hi: "यश", pa: "ਯਸ਼" },
  Zoya: { hi: "ज़ोया", pa: "ਜ਼ੋਯਾ" },
};

const NAME_PATTERN = new RegExp(`(?<![A-Za-z])(${Object.keys(PERSON_NAMES).join("|")})(?![A-Za-z])`, "g");

export function localizePersonNamesInText(text: string, language: string): string {
  if (language !== "hi" && language !== "pa") return text;
  return text.replace(NAME_PATTERN, (name) => PERSON_NAMES[name]![language]);
}

/** Deep-maps every string in a generated question; non-strings are returned unchanged. */
export function localizePersonNames<T>(value: T, language: string): T {
  if (language !== "hi" && language !== "pa") return value;
  const visit = (node: unknown): unknown => {
    if (typeof node === "string") return localizePersonNamesInText(node, language);
    if (Array.isArray(node)) return node.map(visit);
    if (node && typeof node === "object") {
      return Object.fromEntries(Object.entries(node as Record<string, unknown>).map(([key, entry]) => [key, visit(entry)]));
    }
    return node;
  };
  return visit(value) as T;
}
