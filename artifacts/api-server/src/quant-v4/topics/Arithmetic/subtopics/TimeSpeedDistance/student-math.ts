// Only format arithmetic in worked steps. Names, units, clock times and
// previously delimited TeX stay outside the expression parser.
const number = String.raw`(?:\d+ +\d+/\d+|\d+(?:\.\d+)?)`;
const variable = String.raw`(?:[A-Zadknprtuvxyz](?:[₁₂₃²³])?)(?![a-zA-Z])`;
const factor = String.raw`(?:${number}(?:${variable}|[²³])?%?|${variable})`;
const op = String.raw`(?:[+−×÷=≤≥<>:*/-])`;
const group = String.raw`\([−-]?√?${factor}(?:\s*${op}\s*√?${factor})*\)`;
const atom = String.raw`(?:√?(?:${group}(?:${variable})?|${factor}))`;
const arithmetic = new RegExp(
  String.raw`(?<![A-Za-z0-9_])(?:[−-]?\d+/\d+|[−-]?${atom})(?:\s*${op}\s*[−-]?${atom})*`,
  "gu",
);
const protectedText =
  /(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\$[^$\n]*\$|\b\d{1,2}:\d\d(?::\d\d)?(?:\s*[AP]M)?\b(?=\s*[AP]M|:\d\d)|\b\d{1,2}:\d\d:\d\d\b|\b\d{1,2}:\d\d\s*[AP]M\b|\b(?:m|km|steps|rev|laps)\/(?:s|min|h)\b)/gi;
function latex(expr: string) {
  const tex = expr
    .replace(/([a-z])\/√\(([^()]+)\)/g, "\\frac{$1}{\\sqrt{$2}}")
    .replace(/√\(([^()]+)\)\/(\d+)/g, "\\frac{\\sqrt{$1}}{$2}")
    .replace(/√\((\d+) : (\d+)\)/g, "√$1 : √$2")
    .replace(/(\d+) +(\d+)\/(\d+)/g, "$1\\,\\frac{$2}{$3}")
    .replace(
      /(\([^()]+\)|\d+(?:\.\d+)?[a-z]?|[a-zA-Z])\/(\([^()]+\)|\d+(?:\.\d+)?[a-z]?|[a-zA-Z])/g,
      (_, a, b) =>
        `\\frac{${a.replace(/^\((.*)\)$/, "$1")}}{${b.replace(/^\((.*)\)$/, "$1")}}`,
    )
    .replace(
      /√\(([^()]+)\)|√(\d+(?:\.\d+)?)/g,
      (_, a, b) => `\\sqrt{${a ?? b}}`,
    )
    .replace(/[×*]/g, "\\times ")
    .replace(/÷/g, "\\div ")
    .replace(/−/g, "-")
    .replace(/≤/g, "\\le ")
    .replace(/≥/g, "\\ge ")
    .replace(/%/g, "\\%")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/₁/g, "_1")
    .replace(/₂/g, "_2")
    .replace(/₃/g, "_3");
  return `\\(${tex.replace(/ +/g, " ")}\\)`;
}
export function studentMath(line: string): string {
  return line
    .split(protectedText)
    .map((part, i) =>
      i % 2
        ? part
        : part.replace(arithmetic, (expr) => {
            if (
              (!/\d/.test(expr) && !/[a-z]\s*[÷×]\s*[a-z]/.test(expr)) ||
              !/[−×÷=≤≥:*/√²³+-]/.test(expr)
            )
              return expr;
            return latex(expr);
          }),
    )
    .join("")
    .replace(/\\\)\\\(/g, " ");
}
