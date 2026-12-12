// Counting words that the English answer carries inside \text{...} ("9 cuts"); hi/pa get native words.
const WORDS: Record<string, { hi: string; pa: string }> = {
  cuts: { hi: "कट", pa: "ਕੱਟ" },
  blocks: { hi: "ब्लॉक", pa: "ਬਲਾਕ" },
  bricks: { hi: "ईंटें", pa: "ਇੱਟਾਂ" },
  cubes: { hi: "घन", pa: "ਘਣ" },
  times: { hi: "गुना", pa: "ਗੁਣਾ" },
  litres: { hi: "लीटर", pa: "ਲੀਟਰ" },
  revolutions: { hi: "चक्कर", pa: "ਚੱਕਰ" },
  litre: { hi: "लीटर", pa: "ਲੀਟਰ" },
};
const RE = new RegExp(`\\\\text\\{(\\s*)(${Object.keys(WORDS).join("|")})\\}`, "g");

export function localizeUnitWords(text: string, language: "hi" | "pa"): string {
  return text.replace(RE, (_m, sp: string, w: string) => `\\text{${sp}${WORDS[w]![language]}}`);
}
