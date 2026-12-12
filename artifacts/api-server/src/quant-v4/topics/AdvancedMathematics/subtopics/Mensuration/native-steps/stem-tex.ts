// Renders π = 22/7 and k√n in question stems as LaTeX. Text already inside $...$ is left alone.
const PI_TEX = "$\\pi = \\frac{22}{7}$";

function texifyPlain(text: string): string {
  return text
    .replace(/π\s*=\s*22\/7/g, PI_TEX)
    .replace(/π\s*=\s*3\.14/g, "$\\pi = 3.14$")
    .replace(/(\d+(?:\.\d+)?)?\s?√(\d+)/g, (_m, k: string | undefined, n: string) => `$${k ?? ""}\\sqrt{${n}}$`);
}

export function texifyStem(stem: string): string {
  return stem
    .split(/(\$[^$]*\$)/g)
    .map((part, i) => (i % 2 === 1 ? part : texifyPlain(part).replace(/\b([A-Za-z]{3,}) \1\b/g, "$1")))
    .join("");
}
