export const CP002_EXTENSION_QLS = [
  { qlId: "GEO-QL-081", kind: "interior-ratio", label: "Same-side interior angles in a ratio", difficulty: "Medium" },
  { qlId: "GEO-QL-082", kind: "interior-difference", label: "Difference of same-side interior angles", difficulty: "Medium" },
  { qlId: "GEO-QL-083", kind: "corresponding-algebra", label: "Find an unknown using corresponding angles", difficulty: "Medium" },
  { qlId: "GEO-QL-084", kind: "alternate-algebra", label: "Find an alternate interior angle by substitution", difficulty: "Medium" },
] as const;

type Locale = "en" | "hi" | "pa";
const intro = {
  en: "A transversal cuts two parallel lines.",
  hi: "एक तिर्यक रेखा दो समांतर रेखाओं को काटती है।",
  pa: "ਇੱਕ ਤਿਰਛੀ ਰੇਖਾ ਦੋ ਸਮਾਂਤਰ ਰੇਖਾਵਾਂ ਨੂੰ ਕੱਟਦੀ ਹੈ।",
};
const sumRule = {
  en: "Interior angles on the same side of the transversal add up to 180°.",
  hi: "तिर्यक रेखा की एक ही ओर के अंतः कोणों का योग 180° होता है।",
  pa: "ਤਿਰਛੀ ਰੇਖਾ ਦੇ ਇੱਕੋ ਪਾਸੇ ਦੇ ਅੰਦਰੂਨੀ ਕੋਣਾਂ ਦਾ ਜੋੜ 180° ਹੁੰਦਾ ਹੈ।",
};

export function generateCp002Extension(qlId: string, seed: string, language: Locale) {
  const definition = CP002_EXTENSION_QLS.find(q => q.qlId === qlId);
  if (!definition) throw new Error("Unknown CP002 extension " + qlId);
  let hash = 2166136261;
  for (const ch of seed) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
  const caseIndex = (hash >>> 0) % 6;
  const { kind } = definition;
  const local = (en: string, hi: string, pa: string) => ({ en, hi, pa })[language];
  let prompt: string, explanation: string, value: number, wrong: number[];
  let unit = "°";
  if (kind === "interior-ratio") {
    const [a,b] = ([[2,3],[3,7],[4,5],[5,7],[5,13],[7,11]] as const)[caseIndex]!;
    const part = 180 / (a+b);
    value = a * part;
    const ratio = a + ":" + b;
    prompt = local(
      `Two interior angles on the same side of the transversal are in the ratio ${ratio}. Find the smaller angle.`,
      `तिर्यक रेखा की एक ही ओर के अंतः कोणों का अनुपात ${ratio} है। छोटा कोण ज्ञात कीजिए।`,
      `ਤਿਰਛੀ ਰੇਖਾ ਦੇ ਇੱਕੋ ਪਾਸੇ ਦੇ ਅੰਦਰੂਨੀ ਕੋਣਾਂ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ। ਛੋਟਾ ਕੋਣ ਪਤਾ ਕਰੋ।`);
    explanation = [sumRule[language],
      local(`Of the ${a+b} equal parts, ${a} make up the smaller angle.`,
        `कुल ${a+b} भाग हैं। छोटे कोण के लिए ${a} भाग लें।`,
        `ਕੁੱਲ ${a+b} ਹਿੱਸੇ ਹਨ। ਛੋਟਾ ਕੋਣ ਕੱਢਣ ਲਈ ${a} ਹਿੱਸੇ ਲਓ।`),
      `${local("One part","एक भाग","ਇੱਕ ਹਿੱਸਾ")} = 180° ÷ (${a} + ${b}) = ${part}°`,
      `${local("Smaller angle","छोटा कोण","ਛੋਟਾ ਕੋਣ")} = ${a} × ${part}° = ${value}°`].join("\n");
    // Larger angle, a single part, or an equal split that ignores the ratio.
    wrong = [180-value, part, 90];
  } else if (kind === "interior-difference") {
    const d = [20,32,48,54,64,76][caseIndex]!;
    value = (180+d)/2;
    prompt = local(
      `The two interior angles on the same side of the transversal differ by ${d}°. Find the larger angle.`,
      `तिर्यक रेखा की एक ही ओर के अंतः कोणों का अंतर ${d}° है। बड़ा कोण ज्ञात कीजिए।`,
      `ਤਿਰਛੀ ਰੇਖਾ ਦੇ ਇੱਕੋ ਪਾਸੇ ਦੇ ਅੰਦਰੂਨੀ ਕੋਣਾਂ ਦਾ ਅੰਤਰ ${d}° ਹੈ। ਵੱਡਾ ਕੋਣ ਪਤਾ ਕਰੋ।`);
    explanation = [sumRule[language],local(
      `Let the larger angle be x°. The smaller angle is (x − ${d})°.`,
      `बड़ा कोण x° मान लें। छोटा कोण (x − ${d})° होगा।`,
      `ਵੱਡਾ ਕੋਣ x° ਮੰਨ ਲਓ। ਛੋਟਾ ਕੋਣ (x − ${d})° ਹੋਵੇਗਾ।`),
      `x + (x − ${d}) = 180\n2x = 180 + ${d} = ${180+d}\nx = ${180+d} ÷ 2 = ${value}`,
      local(`The larger angle is ${value}°.`,`बड़ा कोण ${value}° है।`,`ਵੱਡਾ ਕੋਣ ${value}° ਹੈ।`)].join("\n");
    // Smaller angle, full difference added to the mean, or mean alone.
    wrong = [180-value,90+d,90];
  } else {
    const corresponding = kind === "corresponding-algebra";
    const x = [14,18,22,25,28,32][caseIndex]!;
    const k = [8,12,10,15,16,14][caseIndex]!;
    const m = corresponding ? 2 : 3;
    const b = 2*x-k;
    const angles = `(${m}x + ${b})°`;
    const other = `(${m+2}x − ${k})°`;
    const pair = corresponding
      ? local("Corresponding angles","संगत कोण","ਸੰਗਤ ਕੋਣ")
      : local("Alternate interior angles","एकांतर अंतः कोण","ਇੱਕਾਂਤਰ ਅੰਦਰੂਨੀ ਕੋਣ");
    prompt = local(
      `${pair} measure ${angles} and ${other}. ${corresponding ? "Find x." : "Find the measure of each angle."}`,
      `दो ${pair} ${angles} और ${other} हैं। ${corresponding ? "x का मान ज्ञात कीजिए।" : "प्रत्येक कोण का मान ज्ञात कीजिए।"}`,
      `ਦੋ ${pair} ${angles} ਅਤੇ ${other} ਹਨ। ${corresponding ? "x ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।" : "ਹਰੇਕ ਕੋਣ ਦਾ ਮਾਪ ਪਤਾ ਕਰੋ।"}`);
    explanation = [local(`The lines are parallel, so these ${pair.toLowerCase()} are equal.`,
      `रेखाएँ समांतर हैं, इसलिए दोनों ${pair} बराबर हैं।`,
      `ਰੇਖਾਵਾਂ ਸਮਾਂਤਰ ਹਨ, ਇਸ ਲਈ ਦੋਵੇਂ ${pair} ਬਰਾਬਰ ਹਨ।`),
      `${m}x + ${b} = ${m+2}x − ${k}\n${m+2}x − ${m}x = ${b} + ${k}\n2x = ${2*x}\nx = ${2*x} ÷ 2 = ${x}`].join("\n");
    const angle = m*x+b;
    if (corresponding) {
      unit = "";
      value = x;
      // Sign error, stopping at 2x, or reporting the angle instead of x.
      wrong = [x-k,2*x,angle];
    } else {
      value = angle;
      explanation += "\n" + local(
        "Substitute x into the first expression to find the angle.",
        "अब पहले कोण के लिए x का मान रखें।",
        "ਹੁਣ ਪਹਿਲੇ ਕੋਣ ਲਈ x ਦਾ ਮੁੱਲ ਰੱਖੋ।");
      explanation += `\n${local("Each angle","प्रत्येक कोण","ਹਰੇਕ ਕੋਣ")} = (${m} × ${x} + ${b})° = ${angle}°`;
      // Stopping at x, using the supplement, or omitting the constant.
      wrong = [x,180-angle,m*x];
    }
  }
  const values = [value,...wrong];
  if (new Set(values).size !== 4 || values.some(n => !Number.isInteger(n) || n <= 0 || n >= 180))
    throw new Error("Invalid CP002 options for " + qlId);
  const correctIndex = (hash >>> 16) % 4;
  const options = values.map((_,i) => values[(i+4-correctIndex)%4]! + unit);
  return { definition, kind, caseIndex, language, cpId: "GEO-CP-002", reviewId: qlId+"-"+caseIndex,
    stem: intro[language]+" "+prompt, explanation, options, correctIndex, answer: value+unit };
}
