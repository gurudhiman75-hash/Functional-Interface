// Number instructions that lead into arithmetic. Keep conclusions and standalone
// equations in their original positions so the reader can follow each operation.
export function workedSteps(lines: string[], language: "en" | "hi" | "pa"): string[] {
  const cleaned = lines.map(line => line.replace(/\$\$\\Rightarrow\s+/g, () => "$$"));
  const startsStep = cleaned.map((line, i) => {
    const text = line.trim();
    if (!text || !/^\p{L}/u.test(text)) return false;
    if (/^(?:so,|therefore,|hence,|the answer is)/i.test(text)) return false;
    return /[=×÷]/.test(text) || text.includes("\n\n$$") || cleaned[i + 1]?.trimStart().startsWith("$$");
  });
  if (startsStep.filter(Boolean).length < 2) return cleaned;

  const label = { en: "Step", hi: "चरण", pa: "ਪੜਾਅ" }[language];
  let number = 0;
  return cleaned.map((line, i) => startsStep[i] ? `**${label} ${++number}** · ${line}` : line);
}
