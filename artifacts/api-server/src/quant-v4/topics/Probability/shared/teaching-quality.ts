import { rational, rationalText } from "./rational";

const labels = {
  en: ["Method", "Step", "Answer"],
  hi: ["विधि", "चरण", "उत्तर"],
  pa: ["ਵਿਧੀ", "ਕਦਮ", "ਉੱਤਰ"],
} as const;
type Language = keyof typeof labels;
const plain = (s: string) =>
  s
    .replace(/\\[()]/g, "")
    .replace(/\\frac\{(\d+)\}\{(\d+)\}/g, "$1/$2")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷");
const numbers = (s: string) => s.match(/\d+(?:\/\d+)?/g) ?? [];
const body = (line: string) => line.substring(line.indexOf(" — ") + 3).trim();
const signature = (line: string) =>
  (plain(body(line)).match(/\d+(?:\/\d+)?|×|÷|(?<=\d) [+-] (?=\d)/g) ?? [])
    .sort()
    .join("|");

// Compare adjacent numeric sides of a displayed equality with exact fractions.
// Leave symbolic expressions, lists and factorials to the topic-specific checks.
function badEquality(line: string) {
  const sides = line
    .split(" — ")
    .at(-1)!
    .split("=")
    .map((side) => side.trim().replace(/[.।]$/, "").trim());
  let previous: string | undefined;
  for (const side of sides) {
    if (!/^\d+(?:\/\d+)?(?:\s*[+×÷-]\s*\d+(?:\/\d+)?)*$/.test(side)) {
      previous = undefined;
      continue;
    }
    const terms = side.match(/\d+(?:\/\d+)?|[+×÷-]/g)!;
    let sum = 0n,
      den = 1n,
      top = 1n,
      bottom = 1n;
    for (let i = 0; i < terms.length; i += 2) {
      const op = terms[i - 1];
      const [a, b = "1"] = terms[i]!.split("/");
      if (op === "+" || op === "-") {
        sum = sum * bottom + top * den;
        den *= bottom;
        top = op === "-" ? -1n : 1n;
        bottom = 1n;
      }
      top *= BigInt(op === "÷" ? b : a!);
      bottom *= BigInt(op === "÷" ? a! : b);
      if (!bottom) return true;
    }
    const value = rationalText(
      rational(sum * bottom + top * den, den * bottom),
    );
    if (previous !== undefined && previous !== value) return true;
    previous = value;
  }
  return false;
}

export function teachingIssues(
  lines: readonly string[],
  answer: string,
  language: Language = "en",
  english?: readonly string[],
) {
  const [method, step, final] = labels[language];
  const issues: string[] = [];
  const first = lines[0] ?? "",
    last = lines.at(-1) ?? "";
  const sentences = body(first).split(/[.।]\s+/);
  const script = { en: /[a-z]/i, hi: /[\u0900-\u097f]/, pa: /[\u0a00-\u0a7f]/ }[
    language
  ];
  if (
    !first.startsWith(method + " — ") ||
    sentences.length !== 2 ||
    sentences.some((s) => !script.test(s)) ||
    new Set(sentences.map((s) => s.replace(/[.।]$/, "").trim())).size !== 2 ||
    (language === "en" &&
      !/\b(?:count|divide|add|subtract|multiply|find|use|look|choose|each|only|first|start|chance|need|remove|leave|number|one|order|probability|equal|all|both)\b/i.test(
        first,
      ))
  )
    issues.push("method");
  if (
    /\b(?:limits?|reaching|inclusion.exclusion|restricted sample space|intersection cardinality|typed event|apply the formula|use the formula)\b|सीमा तक|ਸੀਮਾ ਤੱਕ|संदर्भ को|ਸੰਦਰਭ ਬਣਾਈ/i.test(
      lines.join(" "),
    )
  )
    issues.push("terminology");
  const steps = lines.slice(1, -1);
  if (
    steps.length < 2 ||
    steps.some(
      (line, i) =>
        !line.startsWith(step + " " + (i + 1) + " — ") || !body(line),
    ) ||
    new Set(steps.map(body)).size !== steps.length
  )
    issues.push("steps");
  const working = steps.map((line) => plain(body(line)));
  if (
    !working.slice(0, -1).some((s) => /\d/.test(s) && script.test(s)) ||
    !working.some((s) => /[=×÷]|\d+\/\d+/.test(s))
  )
    issues.push("grounding");
  if (working.some((s) => s.includes("=") && badEquality(s)))
    issues.push("arithmetic");
  // The result should use a count shown in the working. When the last
  // step reports a product, its factors can appear on the preceding line.
  const earlier = working.slice(0, -1).join(" ");
  const known = new Set(earlier.match(/\d+/g) ?? []);
  const result = working.at(-1) ?? "";
  if (
    !(result.match(/\d+/g) ?? []).some((value) => known.has(value)) &&
    !/\d+\s*[×÷]\s*\d+/.test(working.at(-2) ?? "")
  )
    issues.push("unexplained-result");
  const expected = plain(answer);
  const [n, d = "1"] = expected.split("/");
  if (
    !/^\d+(?:\/\d+)?$/.test(expected) ||
    BigInt(d) === 0n ||
    rationalText(rational(BigInt(n!), BigInt(d))) !== expected
  )
    issues.push("simplification");
  if (numbers(result).at(-1) !== expected || !script.test(result))
    issues.push("calculation");
  if (
    /(?:^|\s)-\d/.test(body(last)) ||
    !last.startsWith(final + " — ") ||
    numbers(plain(body(last))).join("|") !== expected
  )
    issues.push("answer");
  if (
    english &&
    (lines.length !== english.length ||
      lines.some((line, i) => signature(line) !== signature(english[i] ?? "")))
  )
    issues.push("translation");
  return issues;
}
