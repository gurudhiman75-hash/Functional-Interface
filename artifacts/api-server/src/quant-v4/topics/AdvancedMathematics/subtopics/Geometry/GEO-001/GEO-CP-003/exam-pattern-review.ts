export const CP003_EXTENSION_QLS = [
  { qlId: "GEO-QL-085", kind: "triangle-ratio", label: "Largest angle from a ratio", difficulty: "Medium" },
  { qlId: "GEO-QL-086", kind: "exterior-ratio", label: "Interior angle from an exterior angle and a ratio", difficulty: "Medium" },
  { qlId: "GEO-QL-087", kind: "integer-perimeter", label: "Maximum perimeter with integer sides", difficulty: "Medium" },
] as const;

export function generateCp003Extension(qlId: string, seed: string, language: "en" | "hi" | "pa") {
  const definition = CP003_EXTENSION_QLS.find(q => q.qlId === qlId);
  if (!definition) throw new Error("Unknown CP003 extension " + qlId);
  let hash = 2166136261;
  for (const ch of seed) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
  const caseIndex = (hash >>> 0) % 6;
  const { kind } = definition;
  const local = (en: string, hi: string, pa: string) => ({ en, hi, pa })[language];
  let stem: string, explanation: string, values: number[];
  const partLabel = local("One part","एक भाग","ਇੱਕ ਹਿੱਸਾ");
  if (kind === "triangle-ratio") {
    const [a,b,c] = ([[2,3,4],[2,3,5],[3,4,5],[2,5,8],[4,5,9],[3,7,10]] as const)[caseIndex]!;
    const ratio = [a,b,c].join(":");
    const part = 180/(a+b+c);
    stem = local(
      `The angles of a triangle are in the ratio ${ratio}. Find the largest angle.`,
      `एक त्रिभुज के कोणों का अनुपात ${ratio} है। सबसे बड़ा कोण ज्ञात कीजिए।`,
      `ਇੱਕ ਤਿਕੋਣ ਦੇ ਕੋਣਾਂ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ। ਸਭ ਤੋਂ ਵੱਡਾ ਕੋਣ ਪਤਾ ਕਰੋ।`);
    explanation = [local(
      "The three angles add up to 180°. Divide this sum in the given ratio.",
      "तीनों कोणों का योग 180° है। इसे दिए गए अनुपात में बाँटें।",
      "ਤਿੰਨਾਂ ਕੋਣਾਂ ਦਾ ਜੋੜ 180° ਹੈ। ਇਸ ਨੂੰ ਦਿੱਤੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੋ।"),
      `${partLabel} = 180° ÷ (${a} + ${b} + ${c}) = ${part}°`,
      `${local("Largest angle","सबसे बड़ा कोण","ਸਭ ਤੋਂ ਵੱਡਾ ਕੋਣ")} = ${c} × ${part}° = ${c*part}°`].join("\n");
    values = [c*part, a*part, b*part, part];
  } else if (kind === "exterior-ratio") {
    const [total,a,b] = ([[120,2,3],[105,3,4],[112,3,5],[135,4,5],[126,2,5],[110,5,6]] as const)[caseIndex]!;
    const ratio = a+":"+b;
    const part = total/(a+b);
    stem = local(
      `In triangle ABC, BC is extended through C to D. If ∠ACD = ${total}° and ∠A : ∠B = ${ratio}, find ∠B.`,
      `त्रिभुज ABC में BC को C से आगे D तक बढ़ाया गया है। यदि ∠ACD = ${total}° और ∠A : ∠B = ${ratio} है, तो ∠B ज्ञात कीजिए।`,
      `ਤਿਕੋਣ ABC ਵਿੱਚ BC ਨੂੰ C ਤੋਂ ਅੱਗੇ D ਤੱਕ ਵਧਾਇਆ ਗਿਆ ਹੈ। ਜੇ ∠ACD = ${total}° ਅਤੇ ∠A : ∠B = ${ratio} ਹੈ, ਤਾਂ ∠B ਪਤਾ ਕਰੋ।`);
    explanation = [local(
      "∠ACD is the exterior angle at C. It equals the sum of ∠A and ∠B.",
      "∠ACD शीर्ष C पर बना बाहरी कोण है। यह ∠A और ∠B के योग के बराबर है।",
      "∠ACD ਸਿਖਰ C ’ਤੇ ਬਣਿਆ ਬਾਹਰੀ ਕੋਣ ਹੈ। ਇਹ ∠A ਅਤੇ ∠B ਦੇ ਜੋੜ ਦੇ ਬਰਾਬਰ ਹੈ।"),
      `∠A + ∠B = ${total}°`, `${partLabel} = ${total}° ÷ (${a} + ${b}) = ${part}°`,
      `∠B = ${b} × ${part}° = ${b*part}°`].join("\n");
    values = [b*part, a*part, 180-total, part];
  } else {
    const [a,b] = ([[6,11],[7,12],[8,15],[9,14],[12,17],[13,20]] as const)[caseIndex]!;
    const sum = a+b;
    stem = local(
      `Two sides of a triangle measure ${a} cm and ${b} cm. If the third side measures a whole number of centimetres, what is the greatest possible perimeter?`,
      `एक त्रिभुज की दो भुजाएँ ${a} cm और ${b} cm हैं। तीसरी भुजा की लंबाई सेंटीमीटर में एक पूर्णांक है। त्रिभुज का अधिकतम परिमाप कितना हो सकता है?`,
      `ਇੱਕ ਤਿਕੋਣ ਦੀਆਂ ਦੋ ਭੁਜਾਵਾਂ ${a} cm ਅਤੇ ${b} cm ਹਨ। ਤੀਜੀ ਭੁਜਾ ਦੀ ਲੰਬਾਈ ਸੈਂਟੀਮੀਟਰਾਂ ਵਿੱਚ ਇੱਕ ਪੂਰਨ ਅੰਕ ਹੈ। ਤਿਕੋਣ ਦਾ ਵੱਧ ਤੋਂ ਵੱਧ ਘੇਰਾ ਕਿੰਨਾ ਹੋ ਸਕਦਾ ਹੈ?`);
    explanation = [local(
      `The third side must be shorter than ${a} + ${b} = ${sum} cm. At ${sum} cm the sides would lie flat, so the longest possible third side is ${sum-1} cm.`,
      `तीसरी भुजा ${a} + ${b} = ${sum} cm से छोटी होनी चाहिए। ${sum} cm लेने पर तीनों भुजाएँ एक सीध में होंगी। इसलिए तीसरी भुजा अधिक से अधिक ${sum-1} cm हो सकती है।`,
      `ਤੀਜੀ ਭੁਜਾ ${a} + ${b} = ${sum} cm ਤੋਂ ਛੋਟੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। ${sum} cm ਲੈਣ ’ਤੇ ਤਿੰਨੇ ਭੁਜਾਵਾਂ ਇੱਕ ਸਿੱਧੀ ਲਾਈਨ ਵਿੱਚ ਹੋਣਗੀਆਂ। ਇਸ ਲਈ ਤੀਜੀ ਭੁਜਾ ਵੱਧ ਤੋਂ ਵੱਧ ${sum-1} cm ਹੋ ਸਕਦੀ ਹੈ।`),
      `${local("Maximum perimeter","अधिकतम परिमाप","ਵੱਧ ਤੋਂ ਵੱਧ ਘੇਰਾ")} = ${a} + ${b} + ${sum-1} = ${2*sum-1} cm`].join("\n");
    // Include the straight-line boundary, the third side alone and the minimum perimeter.
    values = [2*sum-1, 2*sum, sum-1, 2*b+1];
  }
  const unit = kind === "integer-perimeter" ? " cm" : "°";
  if (new Set(values).size !== 4 || values.some(n => !Number.isInteger(n) || n <= 0 || n >= 180))
    throw new Error("Invalid CP003 choices for " + qlId);
  const correctIndex = (hash >>> 16) % 4;
  const options = values.map((_,i) => values[(i+4-correctIndex)%4]! + unit);
  return { definition, kind, caseIndex, language, cpId: "GEO-CP-003", reviewId: qlId+"-"+caseIndex,
    stem, explanation, options, correctIndex, answer: values[0]!+unit };
}
