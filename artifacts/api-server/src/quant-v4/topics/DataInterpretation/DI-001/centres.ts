// Real exam-centre towns, written separately in each language. A set's English
// row names decide which list the Hindi and Punjabi tables use.
export type Di001CentreLang = "en" | "hi" | "pa";
export const DI001_CENTRE_SETS: readonly Readonly<Record<Di001CentreLang, readonly string[]>>[] = [
  { en: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"], hi: ["लुधियाना", "अमृतसर", "जालंधर", "पटियाला", "बठिंडा"], pa: ["ਲੁਧਿਆਣਾ", "ਅੰਮ੍ਰਿਤਸਰ", "ਜਲੰਧਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"] },
  { en: ["Lucknow", "Kanpur", "Agra", "Varanasi", "Meerut"], hi: ["लखनऊ", "कानपुर", "आगरा", "वाराणसी", "मेरठ"], pa: ["ਲਖਨਊ", "ਕਾਨਪੁਰ", "ਆਗਰਾ", "ਵਾਰਾਣਸੀ", "ਮੇਰਠ"] },
  { en: ["Jaipur", "Jodhpur", "Kota", "Ajmer", "Bikaner"], hi: ["जयपुर", "जोधपुर", "कोटा", "अजमेर", "बीकानेर"], pa: ["ਜੈਪੁਰ", "ਜੋਧਪੁਰ", "ਕੋਟਾ", "ਅਜਮੇਰ", "ਬੀਕਾਨੇਰ"] },
  { en: ["Indore", "Bhopal", "Gwalior", "Jabalpur", "Ujjain"], hi: ["इंदौर", "भोपाल", "ग्वालियर", "जबलपुर", "उज्जैन"], pa: ["ਇੰਦੌਰ", "ਭੋਪਾਲ", "ਗਵਾਲੀਅਰ", "ਜਬਲਪੁਰ", "ਉੱਜੈਨ"] },
  { en: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga"], hi: ["पटना", "गया", "भागलपुर", "मुज़फ़्फ़रपुर", "दरभंगा"], pa: ["ਪਟਨਾ", "ਗਯਾ", "ਭਾਗਲਪੁਰ", "ਮੁਜ਼ੱਫ਼ਰਪੁਰ", "ਦਰਭੰਗਾ"] },
];
export function di001CentreName(englishRowNames: readonly string[], index: number, lang: Di001CentreLang): string {
  const set = DI001_CENTRE_SETS.find((s) => s.en.includes(englishRowNames[0]!)) ?? DI001_CENTRE_SETS[0]!;
  return set[lang][index]!;
}
