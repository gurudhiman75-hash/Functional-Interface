/**
 * HIS-001 Hindi wording pass (24 Dec 2026).
 *
 * The chapter spelled the same word two ways (औजार / औज़ार, ताँबा / तांबा, खान / ख़ान). One spelling
 * is kept: no nuqta under क ख ग ज फ, and chandrabindu where Hindi exam papers use it.
 */
const SPELLINGS: ReadonlyArray<readonly [RegExp, string]> = [
  [/([कखगजफ])\u093C/gu, "$1"],
  [/तांब/gu, "ताँब"],
  [/सांची/gu, "साँची"],
  [/(?<![\u0900-\u097F])मांग/gu, "माँग"],
  [/चटगांव|चिटगाँव/gu, "चटगाँव"],
  [/महत्त्व/gu, "महत्व"],
  [/बिम्बिसार/gu, "बिंबिसार"],
  [/मैकॉले/gu, "मैकाले"],
  [/वेलजली/gu, "वेलेजली"],
  [/मुइनुद्दीन/gu, "मोइनुद्दीन"],
];

export function applyHisHindiWordingV1(text: string): string {
  return SPELLINGS.reduce((out, [pattern, to]) => out.replace(pattern, to), text.normalize("NFC"));
}
