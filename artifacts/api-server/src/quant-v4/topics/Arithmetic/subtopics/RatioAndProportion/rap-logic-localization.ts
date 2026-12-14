/**
 * RAP-002 comparison / equivalence / ordering questions answer with words ("Group D", "C > A > B", "Equivalent")
 * and use shared fallback options ("None of these"). Those came out in English (and wrapped in \text{}) for Hindi
 * and Punjabi. This presentation-only step localizes them after options are built.
 */
type Lang = "en" | "hi" | "pa";

const FIXED: Record<string, { hi: string; pa: string }> = {
  "One denominator is zero": { hi: "एक हर शून्य है", pa: "ਇੱਕ ਹਰ ਸਿਫ਼ਰ ਹੈ" },
  "Both are equal": { hi: "दोनों बराबर हैं", pa: "ਦੋਵੇਂ ਬਰਾਬਰ ਹਨ" },
  "None of these": { hi: "इनमें से कोई नहीं", pa: "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ" },
  "Cannot be determined": { hi: "निर्धारित नहीं किया जा सकता", pa: "ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ" },
  "Insufficient information": { hi: "जानकारी अपर्याप्त है", pa: "ਜਾਣਕਾਰੀ ਨਾਕਾਫ਼ੀ ਹੈ" },
  "Equivalent": { hi: "समतुल्य", pa: "ਸਮਤੁੱਲ" },
  "Not equivalent": { hi: "समतुल्य नहीं", pa: "ਸਮਤੁੱਲ ਨਹੀਂ" },
};

/** Hindi and Punjabi stems name the quantities with bare letters (A, B, C), so options do the same. */
const ENTITY_WORDS = /\b(?:Group|Team|Partner|Train|Runner|Cyclist|Car|Bus|Vehicle|Machine|Worker)\s+(?=[A-D]\b)/g;

/** Localizes one answer or option string; returns it unchanged when there is nothing English in it. */
export function localizeRapLogicOption(option: string, language: Lang): string {
  const lang = language;
  // Strip $$\text{...}$$ wrappers: these are words, not math.
  let out = option.replace(/^\s*\$\$\s*\\text\{([^}]*)\}\s*\$\$\s*$/u, "$1").replace(/\\text\{([^}]*)\}/gu, "$1").trim();
  if (language === "en") return out;
  const fixed = FIXED[out];
  if (fixed) return fixed[lang];
  return out.replace(ENTITY_WORDS, "");
}

export function polishRapPreview<T extends { options?: unknown; answer?: unknown; canonicalAnswer?: unknown }>(
  preview: T,
  packageId: unknown,
  language: unknown,
): T {
  if (String(packageId ?? "") !== "RAP-002" || (language !== "hi" && language !== "pa" && language !== "en")) return preview;
  const lang = language as Lang;
  const options = Array.isArray(preview.options) ? (preview.options as string[]).map((o) => localizeRapLogicOption(String(o), lang)) : preview.options;
  const answer = typeof preview.answer === "string" ? localizeRapLogicOption(preview.answer, lang) : preview.answer;
  const ca = preview.canonicalAnswer && typeof preview.canonicalAnswer === "object"
    ? Object.fromEntries(Object.entries(preview.canonicalAnswer as Record<string, unknown>).map(([k, v]) => [k, (k === "display" || k === "rendered" || k === "value") && typeof v === "string" ? localizeRapLogicOption(v, lang) : v]))
    : preview.canonicalAnswer;
  return { ...preview, options, answer, canonicalAnswer: ca };
}
