/**
 * Hindi and Punjabi sentences end with the danda "।", not a Latin full stop. Several
 * engines emit "." after Devanagari/Gurmukhi text; this fixes it at the output boundary.
 * A full stop is only changed when it directly follows a Devanagari/Gurmukhi letter or
 * matra (optionally followed by closing brackets/quotes) and ends the sentence, so
 * decimals, Latin-script text and abbreviations before a number ("रु. 500") are untouched.
 */
const RANGES: Record<"hi" | "pa", string> = {
  hi: "\\u0901-\\u0963",
  pa: "\\u0A01-\\u0A76",
};

const PATTERNS = (Object.keys(RANGES) as Array<"hi" | "pa">).reduce(
  (acc, lang) => {
    acc[lang] = new RegExp(`([${RANGES[lang]}][)\\]"”’]*)\\.(?=$|\\s(?!\\d)|\\n)`, "g");
    return acc;
  },
  {} as Record<"hi" | "pa", RegExp>,
);

export function localizeSentenceEndsInText(text: string, language: string): string {
  if (language !== "hi" && language !== "pa") return text;
  return text.replace(PATTERNS[language], "$1।");
}

/** Deep-maps every string in a generated question; non-strings are returned unchanged. */
export function localizeSentenceEnds<T>(value: T, language: string): T {
  if (language !== "hi" && language !== "pa") return value;
  const visit = (node: unknown): unknown => {
    if (typeof node === "string") return localizeSentenceEndsInText(node, language);
    if (Array.isArray(node)) return node.map(visit);
    if (node && typeof node === "object") {
      return Object.fromEntries(Object.entries(node as Record<string, unknown>).map(([key, entry]) => [key, visit(entry)]));
    }
    return node;
  };
  return visit(value) as T;
}
