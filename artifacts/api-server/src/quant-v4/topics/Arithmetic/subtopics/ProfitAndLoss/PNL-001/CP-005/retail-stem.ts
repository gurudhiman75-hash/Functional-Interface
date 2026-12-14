// Quantities for small sales are already computed in thousandths of a kg or litre.
// Apply the same units to canonical stems, alternate wordings and native prompts.
export function retailStem(id: string, stem: string): string {
  const n = Number(id.slice(-3));
  if (n === 124 || n === 128) {
    return stem.replace(/\blitres?\b/g, "ml").replace(/लीटर/g, "मिलीलीटर").replace(/ਲੀਟਰ/g, "ਮਿਲੀਲੀਟਰ");
  }
  if (![121,122,123,127,129,130,131,135,136,146,147].includes(n)) return stem;
  return stem.replace(/\b(?:kg|kilograms?)\b/g, "g")
    .replace(/किलोग्राम|किलो|किग्रा/g, "ग्राम")
    .replace(/ਕਿਲੋਗ੍ਰਾਮ|ਕਿਲੋ|ਕਿਗ੍ਰਾ/g, "ਗ੍ਰਾਮ")
    .replace(/1000 g\b/g, "1 kg (1000 g)")
    .replace(/1000 ग्राम/g, "1 किलो (1000 ग्राम)")
    .replace(/1000 ਗ੍ਰਾਮ/g, "1 ਕਿਲੋ (1000 ਗ੍ਰਾਮ)");
}
