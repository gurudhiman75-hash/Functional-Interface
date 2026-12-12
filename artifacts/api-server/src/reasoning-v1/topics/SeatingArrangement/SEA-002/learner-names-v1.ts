/**
 * SEA-002 CP-007/CP-008 serve Latin first names inside hi/pa text. This wrapper
 * writes the same names in the learner's script (word-for-word swap of names
 * only), in stems, options and explanations. Frozen sources are untouched and
 * the answer index never changes.
 */
const NAMES: Record<"hi" | "pa", Record<string, string>> = {
  hi: { Aarav: "आरव", Aditi: "अदिति", Kabir: "कबीर", Mehak: "महक", Rohan: "रोहन", Simran: "सिमरन", Arjun: "अर्जुन", Isha: "ईशा", Karan: "करण", Neha: "नेहा", Yash: "यश", Zoya: "ज़ोया" },
  pa: { Aarav: "ਆਰਵ", Aditi: "ਅਦਿਤੀ", Kabir: "ਕਬੀਰ", Mehak: "ਮਹਿਕ", Rohan: "ਰੋਹਨ", Simran: "ਸਿਮਰਨ", Arjun: "ਅਰਜੁਨ", Isha: "ਈਸ਼ਾ", Karan: "ਕਰਨ", Neha: "ਨੇਹਾ", Yash: "ਯਸ਼", Zoya: "ਜ਼ੋਇਆ" },
};

function swap(text: unknown, map: Record<string, string>): any {
  if (typeof text !== "string") return text;
  return text.replace(/\b[A-Z][a-z]+\b/g, (w) => map[w] ?? w);
}

export function localizeSea002Names<T extends Record<string, any>>(question: T): T {
  const lang = String(question?.language ?? "");
  if (lang !== "hi" && lang !== "pa") return question;
  const map = NAMES[lang];
  const out: Record<string, any> = { ...question };
  for (const key of ["stem", "text", "originalStem", "sharedPrompt", "explanation", "answer", "canonicalAnswer"]) {
    if (key in out) out[key] = swap(out[key], map);
  }
  if (Array.isArray(out.options)) out.options = out.options.map((o: unknown) => swap(o, map));
  return out as T;
}

export function localizeSea002Batch<T extends { questions?: any[] }>(batch: T): T {
  if (!batch || !Array.isArray(batch.questions)) return batch;
  return { ...batch, questions: batch.questions.map((q) => localizeSea002Names(q)) };
}
