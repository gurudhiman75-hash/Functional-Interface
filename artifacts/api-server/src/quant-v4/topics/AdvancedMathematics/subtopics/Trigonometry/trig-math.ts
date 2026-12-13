// Keep formulae together. Ordinary quantities, units and diagram payloads stay plain.
const trig = "cosec|sec|sin|cos|tan|cot";
const token = new RegExp(
  String.raw`(?:${trig})(?![a-wyz])|[A-Z]{1,2}(?![a-zA-Z])|[abcdhklnopqrtuvwxy](?![a-zA-Z])|\d+(?:\.\d+)?|[θαβπ°√²³⁴₀₁₂₃₄₅₆₇₈₉()+−×·÷/=≠<>≤≥⇒∠\[\]-]`,
  "uy",
);

function formula(raw: string): string {
  let depth = 0,
    slash = -1;
  // Fraction bars bind whole products between additions or equality signs.
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i]!;
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth--;
    if (depth) continue;
    if (/[=<>≤≥≠⇒+−-]/.test(ch)) {
      const op: Record<string, string> = {
        "−": "-",
        "≤": "\\le ",
        "≥": "\\ge ",
        "≠": "\\ne ",
        "⇒": "\\Rightarrow ",
      };
      return (
        formula(raw.slice(0, i)) + (op[ch] ?? ch) + formula(raw.slice(i + 1))
      );
    }
    if (/[×·÷]/u.test(ch))
      return (
        formula(raw.slice(0, i)) +
        (ch === "×" ? "\\times " : ch === "·" ? "\\cdot " : "\\div ") +
        formula(raw.slice(i + 1))
      );
    if (ch === "/") slash = i;
  }
  if (slash > 0 && slash < raw.length - 1) {
    const part = (v: string) => formula(v.trim());
    return `\\frac{${part(raw.slice(0, slash))}}{${part(raw.slice(slash + 1))}}`;
  }
  const start = raw.indexOf("(");
  if (start >= 0) {
    let level = 0;
    for (let i = start; i < raw.length; i++) {
      if (raw[i] === "(") level++;
      if (raw[i] === ")" && --level === 0) {
        const root = raw[start - 1] === "√";
        const body = formula(raw.slice(start + 1, i));
        const group = root ? `\\sqrt{${body}}` : `\\left(${body}\\right)`;
        return (
          formula(raw.slice(0, root ? start - 1 : start)) +
          group +
          formula(raw.slice(i + 1))
        );
      }
    }
  }
  return raw
    .replace(/√(\d+(?:\.\d+)?|[a-z])/gu, "\\sqrt{$1}")
    .replace(/cosec|sec|sin|cos|tan|cot/g, (fn) =>
      fn === "cosec" ? "\\operatorname{cosec}" : `\\${fn} `,
    )
    .replace(
      /[₀-₉]+/gu,
      (v) => `_{${[...v].map((c) => c.charCodeAt(0) - 0x2080).join("")}}`,
    )
    .replace(/[²³⁴]/gu, (v) =>
      v === "²" ? "^{2}" : v === "³" ? "^{3}" : "^{4}",
    )
    .replace(/°/g, "^{\\circ}")
    .replace(/θ/g, "\\theta ")
    .replace(/α/g, "\\alpha ")
    .replace(/β/g, "\\beta ")
    .replace(/π/g, "\\pi ")
    .replace(/∠/g, "\\angle ")
    .replace(/·/g, "\\cdot ")
    .replace(/×/g, "\\times ")
    .replace(/÷/g, "\\div ")
    .replace(/−/g, "-");
}

function plain(line: string) {
  let out = "",
    i = 0;
  while (i < line.length) {
    if (
      /^[aA] +\d+°/u.test(line.slice(i)) ||
      (i > 0 && /[a-zA-Z]/.test(line[i - 1]!))
    ) {
      out += line[i++];
      continue;
    }
    let j = i,
      end = i,
      depth = 0;
    while (j < line.length) {
      token.lastIndex = j;
      const m = token.exec(line);
      if (!m) break;
      const t = m[0];
      if (t === "(" || t === "[") depth++;
      if (t === ")" || t === "]") depth--;
      if (depth < 0) break;
      j += t.length;
      if (!depth && !/^[=≠+−×·÷/<≥≤>⇒√∠-]$/.test(t)) end = j;
      while (line[j] === " ") j++;
    }
    if (end === i) {
      out += line[i++];
      continue;
    }
    const expr = line.slice(i, end);
    out +=
      /[θπαβ√°²³⁴₀-₉×·÷∠]|(?:sin|cos|tan|cot|sec)\s*[(A-Zx]|\d\s*\/|\/\s*\d/.test(
        expr,
      )
        ? `\\(${formula(expr).trim().replace(/ +/g, " ")}\\)`
        : expr;
    i = end;
  }
  return out;
}

export function trigMath(line: string): string {
  return line
    .split(/(\\\([\s\S]*?\\\)|\$[^$\n]+\$)/g)
    .map((part, i) => (i % 2 ? part : plain(part)))
    .join("");
}
