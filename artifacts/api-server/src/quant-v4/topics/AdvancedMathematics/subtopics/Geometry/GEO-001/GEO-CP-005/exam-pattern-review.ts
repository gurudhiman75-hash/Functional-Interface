export const CP005_EXTENSION_QLS = [
  { qlId: "GEO-QL-091", kind: "perimeters-area", label: "Smaller area from a perimeter ratio and total area", difficulty: "Medium" },
  { qlId: "GEO-QL-092", kind: "altitude-area", label: "Area from corresponding heights", difficulty: "Medium" },
  { qlId: "GEO-QL-093", kind: "parallel-segment", label: "Remaining segment cut by a parallel line", difficulty: "Medium" },
] as const;

// a:b is a length ratio. One part of the squared ratio represents k square cm.
const ratios = [[2,3,5],[3,4,7],[3,5,4],[4,5,6],[4,7,5],[5,6,4]] as const;
const segments = [[4,10,15],[6,14,21],[5,12,24],[8,18,27],[9,21,28],[6,15,25]] as const;

export function generateCp005Extension(qlId: string, seed: string, language: "en" | "hi" | "pa") {
  const definition = CP005_EXTENSION_QLS.find(q => q.qlId === qlId);
  if (!definition) throw new Error("Unknown CP005 extension " + qlId);
  let hash = 2166136261;
  for (const ch of seed) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
  const caseIndex = (hash >>> 0) % ratios.length;
  const { kind } = definition;
  const local = (en: string, hi: string, pa: string) => ({ en, hi, pa })[language];
  const [a,b,k] = ratios[caseIndex]!;
  const small = a*a*k, large = b*b*k, total = small+large;
  let stem: string, explanation: string, values: number[];
  if (kind === "perimeters-area") {
    stem = local(
      `The perimeters of two similar triangles are in the ratio ${a}:${b}. Their areas add up to ${total} cm². Find the area of the smaller triangle.`,
      `दो समरूप त्रिभुजों के परिमापों का अनुपात ${a}:${b} है। उनके क्षेत्रफलों का योग ${total} cm² है। छोटे त्रिभुज का क्षेत्रफल ज्ञात कीजिए।`,
      `ਦੋ ਸਮਰੂਪ ਤਿਕੋਣਾਂ ਦੇ ਘੇਰਿਆਂ ਦਾ ਅਨੁਪਾਤ ${a}:${b} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਜੋੜ ${total} cm² ਹੈ। ਛੋਟੇ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`);
    explanation = [local(
      "The sides are in the same ratio as the perimeters. Square both terms to compare areas.",
      "भुजाओं का अनुपात परिमापों के अनुपात के बराबर है। क्षेत्रफलों के लिए दोनों संख्याओं का वर्ग करें।",
      "ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਘੇਰਿਆਂ ਦੇ ਅਨੁਪਾਤ ਦੇ ਬਰਾਬਰ ਹੈ। ਖੇਤਰਫਲਾਂ ਲਈ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਵਰਗ ਕਰੋ।"),
      `${a}² : ${b}² = ${a*a} : ${b*b}`,
      `${local("One part","एक भाग","ਇੱਕ ਹਿੱਸਾ")} = ${total} ÷ (${a*a} + ${b*b}) = ${k} cm²`,
      `${local("Smaller area","छोटे त्रिभुज का क्षेत्रफल","ਛੋਟੇ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ")} = ${a*a} × ${k} = ${small} cm²`].join("\n");
    // Larger area, difference of the areas, or just one ratio part.
    values = [small,large,large-small,k];
  } else if (kind === "altitude-area") {
    const h=2*a, H=2*b;
    stem = local(
      `The corresponding heights of two similar triangles are ${h} cm and ${H} cm. The smaller triangle has area ${small} cm². Find the area of the larger triangle.`,
      `दो समरूप त्रिभुजों की संगत ऊँचाइयाँ ${h} cm और ${H} cm हैं। छोटे त्रिभुज का क्षेत्रफल ${small} cm² है। बड़े त्रिभुज का क्षेत्रफल ज्ञात कीजिए।`,
      `ਦੋ ਸਮਰੂਪ ਤਿਕੋਣਾਂ ਦੀਆਂ ਸੰਗਤ ਉਚਾਈਆਂ ${h} cm ਅਤੇ ${H} cm ਹਨ। ਛੋਟੇ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ ${small} cm² ਹੈ। ਵੱਡੇ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`);
    explanation = [local(
      `Both the base and the height increase by the same factor, ${H}/${h} = ${b}/${a}.`,
      `आधार और ऊँचाई दोनों पहले के ${H}/${h} = ${b}/${a} गुने हो जाते हैं।`,
      `ਆਧਾਰ ਤੇ ਉਚਾਈ ਦੋਵੇਂ ਪਹਿਲਾਂ ਨਾਲੋਂ ${H}/${h} = ${b}/${a} ਗੁਣਾ ਹੋ ਜਾਂਦੇ ਹਨ।`),
      local("Multiply the area by this factor twice.","क्षेत्रफल को इसी अनुपात से दो बार गुणा करें।","ਖੇਤਰਫਲ ਨੂੰ ਇਸੇ ਅਨੁਪਾਤ ਨਾਲ ਦੋ ਵਾਰ ਗੁਣਾ ਕਰੋ।"),
      `${small} × ${b}/${a} × ${b}/${a} = ${large} cm²`].join("\n");
    // Apply the length scale once, report the increase, or assume equal areas.
    values = [large,a*b*k,large-small,small];
  } else {
    const [ad,ab,ac] = segments[caseIndex]!;
    const ae=ac*ad/ab;
    const data = `AD = ${ad} cm, AB = ${ab} cm, AC = ${ac} cm`;
    stem = local(
      `In triangle ABC, D lies on AB and E on AC. If DE ∥ BC and ${data}, find EC.`,
      `त्रिभुज ABC में D भुजा AB पर और E भुजा AC पर है। यदि DE ∥ BC और ${data} है, तो EC ज्ञात कीजिए।`,
      `ਤਿਕੋਣ ABC ਵਿੱਚ D ਭੁਜਾ AB ਉੱਤੇ ਤੇ E ਭੁਜਾ AC ਉੱਤੇ ਹੈ। ਜੇ DE ∥ BC ਅਤੇ ${data} ਹੈ, ਤਾਂ EC ਪਤਾ ਕਰੋ।`);
    explanation = [local(
      "Since DE ∥ BC, triangles ADE and ABC are similar. Compare each shorter side with the full side.",
      "DE ∥ BC है, इसलिए त्रिभुज ADE और ABC समरूप हैं। हर छोटी भुजा की तुलना पूरी भुजा से करें।",
      "DE ∥ BC ਹੈ, ਇਸ ਲਈ ਤਿਕੋਣ ADE ਤੇ ABC ਸਮਰੂਪ ਹਨ। ਹਰ ਛੋਟੀ ਭੁਜਾ ਦੀ ਤੁਲਨਾ ਪੂਰੀ ਭੁਜਾ ਨਾਲ ਕਰੋ।"),
      `AE/AC = AD/AB = ${ad}/${ab}`, `AE = ${ac} × ${ad}/${ab} = ${ae} cm`,
      `EC = AC − AE = ${ac} − ${ae} = ${ac-ae} cm`].join("\n");
    // Stop at AE, copy AD, or subtract AD from the wrong side.
    values = [ac-ae,ae,ad,ac-ad];
  }
  const unit = kind === "parallel-segment" ? " cm" : " cm²";
  if (new Set(values).size !== 4 || values.some(n=>!Number.isInteger(n) || n<=0))
    throw new Error("Invalid CP005 choices for " + qlId);
  const correctIndex = (hash >>> 16) % 4;
  const options = values.map((_,i)=>values[(i+4-correctIndex)%4]! + unit);
  return {definition,kind,caseIndex,language,cpId:"GEO-CP-005",reviewId:qlId+"-"+caseIndex,
    stem,explanation,options,correctIndex,answer:values[0]!+unit};
}
