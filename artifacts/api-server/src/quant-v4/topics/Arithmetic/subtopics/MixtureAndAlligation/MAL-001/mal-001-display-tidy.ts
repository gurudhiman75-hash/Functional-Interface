/**
 * Display-only clean-up for MAL-001 explanation lines, applied after the
 * English release text and its Hindi/Punjabi rendering are built. It never
 * changes a number: every rule only rewrites notation or wording, and the
 * caller keeps the original line if a rewrite would change the numbers on it.
 *
 * Fixes found by the chapter audit (2026-12-09):
 * - "51 : 35 = 51 : 35" shown as a simplification when the ratio is already in lowest terms;
 * - slash fractions and mixed numbers inside formulas ("=64/125", "\frac{67 1/2}{120}");
 * - improper percents ("\frac{75}{2}\%" instead of 37 1/2 %);
 * - "3th root";
 * - bare TeX with no math delimiters;
 * - Latin full stops after Hindi/Punjabi words, and a few word-order slips.
 */
export type MalTidyLanguage = "en" | "hi" | "pa";

const INDIC = "\\u0900-\\u097F\\u0A00-\\u0A7F";

const SIMPLIFY_LABEL: Record<MalTidyLanguage, readonly [RegExp, string]> = {
  en: [/Form and simplify the original ratio:/u, "Form the original ratio (it is already in lowest terms):"],
  hi: [/मूल अनुपात बनाकर सरल करें:/u, "मूल अनुपात बनाएँ (यह पहले से सरलतम रूप में है):"],
  pa: [/ਮੂਲ ਅਨੁਪਾਤ ਬਣਾ ਕੇ ਸਰਲ ਕਰੋ:/u, "ਮੂਲ ਅਨੁਪਾਤ ਬਣਾਓ (ਇਹ ਪਹਿਲਾਂ ਹੀ ਸਰਲ ਰੂਪ ਵਿੱਚ ਹੈ):"],
};

const ORDINAL_ROOT: Record<string, string> = { "2": "square root", "3": "cube root" };

/** Rewrite only inside \( … \) and \[ … \] segments. */
function inMath(line: string, fn: (math: string) => string): string {
  return line.replace(/\\\((.*?)\\\)|\\\[(.*?)\\\]/gsu, (whole, inline?: string, display?: string) =>
    inline !== undefined ? `\\(${fn(inline)}\\)` : `\\[${fn(display ?? "")}\\]`,
  );
}

function mathFixes(math: string): string {
  return math
    // mixed number written as text inside a formula: 67 1/2 → 67\frac{1}{2}
    .replace(/(\d+) (\d+)\/(\d+)(?!\d)/gu, "$1\\frac{$2}{$3}")
    // slash fraction after "=" or at the start: =64/125 → =\frac{64}{125}
    .replace(/(^|[=(:\s])(\d+)\/(\d+)(?![\d}])/gu, "$1\\frac{$2}{$3}")
    // improper percent: \frac{75}{2}\% → 37\frac{1}{2}\%
    .replace(/\\frac\{(\d+)\}\{(\d+)\}\\%/gu, (whole, n: string, d: string) => {
      const N = Number(n), D = Number(d);
      if (N <= D) return whole;
      const w = Math.floor(N / D), r = N % D;
      return r === 0 ? `${w}\\%` : `${w}\\frac{${r}}{${D}}\\%`;
    })
    // the same ratio repeated as its own simplification: 51:35=51:35 → 51:35
    .replace(/(\d+)\s*:\s*(\d+)\s*=\s*\1\s*:\s*\2(?!\d)/gu, "$1:$2")
    // the same fraction restated: \frac{64}{125}=\frac{64}{125} → \frac{64}{125}
    .replace(/(\\frac\{\d+\}\{\d+\})=\1(?![\d{])/gu, "$1");
}

function tidyLine(line: string, language: MalTidyLanguage): string {
  if (typeof line !== "string" || line.startsWith("[[EXAMTREE_")) return line;
  let out = line;

  // Degenerate simplification outside math too ("Required ratio = 37 : 19 = 37 : 19.").
  const hadDegenerate = /(\d+)\s*:\s*(\d+)\s*=\s*\1\s*:\s*\2(?!\d)/u.test(out);
  out = out.replace(/(\d+)(\s*):(\s*)(\d+)\s*=\s*\1\s*:\s*\4(?!\d)/gu, "$1$2:$3$4");
  if (hadDegenerate) {
    const [pattern, replacement] = SIMPLIFY_LABEL[language];
    out = out.replace(pattern, replacement);
  }

  // Bare TeX after a label, e.g. "One-stage retained fraction: r=1-\frac{14}{120}=53/60".
  if (!/\\\(|\\\[/u.test(out) && /\\(?:frac|left|times|dfrac)\b/u.test(out)) {
    out = out.replace(/^(.*?:\s*)(.+?)\s*$/u, (_w, label: string, tex: string) => `${label}\\(${tex}\\)`);
  }

  out = inMath(out, mathFixes);

  out = out.replace(/\b(\d+)th root\b/gu, (whole, n: string) => ORDINAL_ROOT[n] ?? `${n}th root`);

  if (language !== "en") {
    // Latin full stop after an Indic word → danda.
    out = out.replace(new RegExp(`([${INDIC}])\\.(?=\\s|$)`, "gu"), "$1।");
    // A full stop closing a number or closing parenthesis at the very end of a Hindi/Punjabi line.
    if (new RegExp(`[${INDIC}]`, "u").test(out)) out = out.replace(/([\d)%])\.$/u, "$1।");
  }
  if (language === "hi") {
    out = out
      .replace(/\\text\{मात्रा जोड़ा\}/gu, "\\text{मिलाई गई मात्रा}")
      .replace(/\\text\{मात्रा को जोड़ें\}/gu, "\\text{जोड़ने वाली मात्रा}")
      .replace(/सरसों का तेल की/gu, "सरसों के तेल की")
      // "20% का (36 − x)" → "(36 − x) का 20%"
      .replace(/(\d+(?:\.\d+)?%) का (\([^)]*\)|[^\s+।,]+)/gu, "$2 का $1");
  }
  if (language === "pa") {
    out = out
      .replace(/ਸਰੋਂ ਦਾ ਤੇਲ ਦੀ/gu, "ਸਰੋਂ ਦੇ ਤੇਲ ਦੀ")
      .replace(/(\d+(?:\.\d+)?%) ਦਾ (\([^)]*\)|[^\s+।,]+)/gu, "$2 ਦਾ $1");
  }
  return out;
}

/** The multiset of numbers on a line, so a tidy rewrite can be checked to keep them all. */
function numberSignature(line: string): string {
  const expanded = line
    .replace(/(\d+)\\frac\{(\d+)\}\{(\d+)\}/gu, "$1 $2 $3")
    .replace(/\\frac\{(\d+)\}\{(\d+)\}/gu, "$1 $2")
    .replace(/(\d+)\/(\d+)/gu, "$1 $2");
  // Distinct numbers only: dropping a restated "= 64/125" or "= 51 : 35" keeps the line's values.
  return [...new Set(expanded.match(/\d+(?:\.\d+)?/gu) ?? [])].sort().join(",");
}

function numbersKept(before: string, after: string): boolean {
  if (before === after) return true;
  const deduped = before.replace(/(\d+)\s*:\s*(\d+)\s*=\s*\1\s*:\s*\2(?!\d)/gu, "$1:$2");
  const b = numberSignature(deduped), a = numberSignature(after);
  if (a === b) return true;
  // improper → mixed percent changes the digits but not the value; accept when that is the only change
  return numberSignature(deduped.replace(/\\frac\{(\d+)\}\{(\d+)\}\\%/gu, (w, n: string, d: string) => {
    const N = Number(n), D = Number(d);
    if (N <= D) return w;
    return N % D === 0 ? `${N / D}\\%` : `${Math.floor(N / D)}\\frac{${N % D}}{${D}}\\%`;
  })) === a;
}

export function tidyMal001ExplanationLines(lines: readonly unknown[], language: MalTidyLanguage): unknown[] {
  return lines.map((line) => {
    if (typeof line !== "string") return line;
    const tidied = tidyLine(line, language);
    return numbersKept(line, tidied) ? tidied : line;
  });
}

/** Apply the tidy pass to whichever explanation shape the CP uses. */
export function withTidyMal001Explanation<T>(question: T, language: MalTidyLanguage): T {
  const record = question as unknown as Record<string, any>;
  const explanation = record?.explanation;
  if (!explanation || typeof explanation !== "object") return question;
  const next: Record<string, unknown> = { ...explanation };
  if (Array.isArray(explanation.lines)) next.lines = tidyMal001ExplanationLines(explanation.lines, language);
  if (Array.isArray(explanation.visibleLines)) next.visibleLines = tidyMal001ExplanationLines(explanation.visibleLines, language);
  if (typeof explanation.answerLine === "string") next.answerLine = tidyMal001ExplanationLines([explanation.answerLine], language)[0];
  return { ...record, explanation: next } as unknown as T;
}
