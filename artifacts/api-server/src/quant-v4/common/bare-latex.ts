/**
 * Some frozen packages (e.g. SRI-002) emit LaTeX commands with no math
 * delimiters, so a learner would see "\frac{3\sqrt{15}}{3\sqrt{5}}" verbatim.
 * These helpers add `\( ... \)` around such math without touching text that is
 * already delimited, and without touching the surrounding prose in any language.
 */

const DELIMITED = /(\$\$[\s\S]*?\$\$|\$[^$\n]*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/;
const COMMAND = /\\[A-Za-z]+/;

/** Index just after the balanced `{...}` group starting at `start`, or -1. */
function skipBraceGroup(text: string, start: number): number {
  if (text[start] !== "{") return -1;
  let depth = 0;
  for (let index = start; index < text.length; index += 1) {
    if (text[index] === "{") depth += 1;
    else if (text[index] === "}") {
      depth -= 1;
      if (depth === 0) return index + 1;
    }
  }
  return -1;
}

/** Skips `\name`, an optional `[...]` and any number of `{...}` groups. */
function skipCommand(text: string, start: number): number {
  const name = /^\\[A-Za-z]+/.exec(text.slice(start));
  if (!name) return start;
  let index = start + name[0].length;
  if (text[index] === "[") {
    const close = text.indexOf("]", index);
    if (close !== -1) index = close + 1;
  }
  for (;;) {
    const next = skipBraceGroup(text, index);
    if (next === -1) break;
    index = next;
  }
  return index;
}

const MATH_CHAR = /[0-9A-Za-z()^_+\-=*/.,'|!]/;

function wrapSegment(segment: string): string {
  if (!COMMAND.test(segment)) return segment;
  let output = "";
  let cursor = 0;
  while (cursor < segment.length) {
    const found = COMMAND.exec(segment.slice(cursor));
    if (!found) break;
    let start = cursor + found.index;
    // extend left over tightly attached math characters (no spaces)
    while (start > cursor && MATH_CHAR.test(segment[start - 1]!)) start -= 1;
    let end = skipCommand(segment, cursor + found.index);
    for (;;) {
      if (end >= segment.length) break;
      if (segment[end] === "\\" && COMMAND.test(segment.slice(end))) {
        end = skipCommand(segment, end);
        continue;
      }
      if (segment[end] === "{") {
        const next = skipBraceGroup(segment, end);
        if (next === -1) break;
        end = next;
        continue;
      }
      if (MATH_CHAR.test(segment[end]!)) {
        end += 1;
        continue;
      }
      // " + \sqrt{2}" style continuation across single spaces
      const spaced = /^\s[+\-=]\s(?=[\\0-9(])/.exec(segment.slice(end));
      if (spaced) {
        end += spaced[0].length;
        continue;
      }
      break;
    }
    // sentence punctuation is prose, not math
    while (end > start && /[.,;:?!']/.test(segment[end - 1]!)) end -= 1;
    output += `${segment.slice(cursor, start)}\\(${segment.slice(start, end)}\\)`;
    cursor = end;
  }
  return output + segment.slice(cursor);
}

// Plain-text exponents such as "(3^5 × 3^4)/3^1" or "8^(2/3)" (no LaTeX at all).
const EXP_ATOM = String.raw`(?:(?<![\d,.])\d{1,3}(?:,\d{2,3})+(?:\.\d+)?|(?<![\d,.])\d+(?:\.\d+)?|(?<![A-Za-z])[A-Za-z](?![A-Za-z]))`;
const EXP_GROUP = String.raw`\([0-9A-Za-z.+\-−×÷/^ ]*\)`;
const EXP_POWER = String.raw`\^(?:\([^()]*\)|-?${EXP_ATOM})`;
const EXP_UNIT = String.raw`(?:${EXP_GROUP}(?:${EXP_POWER})?|\(*${EXP_ATOM}(?:${EXP_POWER})?\)*)`;
const EXP_RUN = new RegExp(String.raw`${EXP_UNIT}(?:\s?[×÷+\-−=/]\s?${EXP_UNIT})*`, "g");

function exponentToLatex(exponent: string): string {
  const inner = exponent.startsWith("(") ? exponent.slice(1, -1) : exponent;
  const fraction = /^(-?\d+)\/(\d+)$/.exec(inner);
  return fraction ? `\\frac{${fraction[1]}}{${fraction[2]}}` : inner;
}

function plainExponentsInSegment(segment: string): string {
  if (!segment.includes("^")) return segment;
  return segment.replace(EXP_RUN, (run) => {
    if (!run.includes("^")) return run;
    const latex = run
      .replace(/\^(\([^()]*\)|-?[\w.]+)/g, (_m, exponent: string) => `^{${exponentToLatex(exponent)}}`)
      .replace(/×/g, "\\times")
      .replace(/÷/g, "\\div")
      .replace(/−/g, "-");
    return `\\(${latex}\\)`;
  });
}

/** Wraps bare LaTeX runs and plain-text exponents inside running text (stems, prose). */
export function wrapBareLatexInText(text: string): string {
  return String(text ?? "")
    .split(DELIMITED)
    .map((part, index) => (index % 2 === 1 ? part : wrapSegment(part)))
    .join("")
    .split(DELIMITED)
    .map((part, index) => (index % 2 === 1 ? part : plainExponentsInSegment(part)))
    .join("");
}

/** Wraps an entire answer/option when it contains undelimited LaTeX commands. */
export function wrapBareLatexOption(option: string): string {
  const value = String(option ?? "");
  const undelimited = value.split(DELIMITED).filter((_, index) => index % 2 === 0).join(" ");
  if (!COMMAND.test(undelimited)) return wrapBareLatexInText(value);
  return `\\(${value.trim()}\\)`;
}
