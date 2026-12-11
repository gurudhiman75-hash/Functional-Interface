import type { AlgebraCp016Question } from "./algebra-cp016-exam-gap-runtime";

// Wraps the maths in ALG-CP-016 text in \( ... \) so fractions, roots and powers render properly
// in Question Studio (for example 4/x becomes \(\frac{4}{x}\)). Only runs that contain a fraction are
// wrapped; everything else stays plain text, in every language.
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const GROUP = String.raw`(?:(?![A-Za-z]{4})[^()]|\((?:(?![A-Za-z]{4})[^()])*\))`;
const ATOM = String.raw`(?:\(${GROUP}*\)[${SUP}]*|√\((?:[^()])*\)|√(?:\d+(?:\.\d+)?|(?<![A-Za-z])[A-Za-z]{1,3}(?![A-Za-z]))[${SUP}]*|(?:\d+(?:\.\d+)?|(?<![A-Za-z])[A-Za-z]{1,3}(?![A-Za-z]))[${SUP}]*)`;
const TERM = String.raw`-?${ATOM}+`;
const RUN = new RegExp(String.raw`${TERM}(?:(?: [+\-−×÷=≥≤] |/)${TERM})*`, "gu");
const FRAC = new RegExp(String.raw`(${TERM})/(${TERM})`, "u");

const SUP_MAP: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };

function symbols(text: string): string {
  return text
    .replace(new RegExp(`([${SUP}]+)`, "gu"), (run) => `^{${[...run].map((ch) => SUP_MAP[ch]).join("")}}`)
    .replace(/√\(([^()]*)\)/gu, "\\sqrt{$1}")
    .replace(/√(\d+(?:\.\d+)?|[A-Za-z]+)/gu, "\\sqrt{$1}")
    .replace(/×/gu, "\\times")
    .replace(/÷/gu, "\\div")
    .replace(/−/gu, "-")
    .replace(/≥/gu, "\\ge")
    .replace(/≤/gu, "\\le");
}

function stripOuterParens(text: string): string {
  const match = /^\(((?:[^()]|\([^()]*\))*)\)$/u.exec(text);
  return match ? match[1]! : text;
}

function runToLatex(run: string): string {
  let current = run;
  let guard = 0;
  while (FRAC.test(current) && guard++ < 8) {
    current = current.replace(FRAC, (_m, top: string, bottom: string) =>
      `\u0001${symbols(stripOuterParens(top))}\u0002${symbols(stripOuterParens(bottom))}\u0003`);
  }
  // Everything outside the fraction markers still needs symbol conversion.
  const converted = current.split(/(\u0001[^\u0001\u0002\u0003]*\u0002[^\u0001\u0002\u0003]*\u0003)/u)
    .map((part) => (part.startsWith("\u0001") ? part : symbols(part))).join("");
  return `\\(${converted.replace(/\u0001/gu, "\\frac{").replace(/\u0002/gu, "}{").replace(/\u0003/gu, "}")}\\)`;
}

export function algebraToLatex(text: string): string { return algebraCp016ToLatex(text); }
export function algebraCp016ToLatex(text: string): string {
  const source = String(text ?? "");
  if (source.includes("\\(")) return source;
  return source.replace(RUN, (run) => (run.includes("/") ? runToLatex(run) : run));
}

export function algebraCp016LatexQuestion(question: AlgebraCp016Question) {
  return {
    stem: algebraCp016ToLatex(question.stem),
    options: question.options.map(algebraCp016ToLatex),
    answer: algebraCp016ToLatex(question.answer),
    steps: question.steps.map(algebraCp016ToLatex),
  };
}
