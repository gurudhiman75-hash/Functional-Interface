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

const NATIVE_LETTER: Record<"hi" | "pa", RegExp> = {
  hi: /[अ-ह]/,
  pa: /[ਅ-ਹ]/,
};

/**
 * A sentence in a Hindi/Punjabi line can also end in a number, symbol or Latin word
 * ("... 3(x - 1) = 2x - 11." / "... 42 cm."). Those full stops become a danda too when the
 * line is native-script text and the stop closes the line or is followed by more native
 * text. List markers such as "1." at the start of a line are left alone.
 */
function fixLatinTailStops(text: string, language: "hi" | "pa"): string {
  const nativeAfter = language === "hi" ? "\\u0905-\\u0939" : "\\u0A05-\\u0A39";
  const pattern = new RegExp(`([0-9A-Za-z)\\]π%])\\.(?=[ \\t]*$|[ \\t]+[${nativeAfter}])`, "gm");
  return text
    .split("\n")
    .map((line) => {
      if (!NATIVE_LETTER[language].test(line)) return line;
      return line.replace(pattern, (match, last: string, offset: number) => {
        const head = line.slice(0, offset + 1);
        if (/^\s*\(?[0-9A-Za-z]{1,3}$/.test(head)) return match;
        return `${last}।`;
      });
    })
    .join("\n");
}

export function localizeSentenceEndsInText(text: string, language: string): string {
  if (language !== "hi" && language !== "pa") return text;
  return fixLatinTailStops(text.replace(PATTERNS[language], "$1।"), language);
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
