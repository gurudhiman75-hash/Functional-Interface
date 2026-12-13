export const CP004_EXTENSION_QLS = [
  { qlId: "GEO-QL-088", kind: "matched-angle", label: "Find an angle by matching vertices", difficulty: "Medium" },
  { qlId: "GEO-QL-089", kind: "asa-side", label: "Use ASA to find a corresponding side", difficulty: "Medium" },
  { qlId: "GEO-QL-090", kind: "matched-perimeter", label: "Perimeter from corresponding sides", difficulty: "Medium" },
] as const;

// Each row specifies the vertices corresponding to A, B, C in that order.
const orders = ["QRP","RPQ","RQP","PRQ","QPR","PQR"] as const;
const sides = [[5,6,7],[7,9,12],[8,11,13],[9,10,14],[6,8,9],[11,13,15]] as const;
const angles = [[45,65],[52,60],[38,72],[75,48],[64,42],[47,55]] as const;

export function generateCp004Extension(qlId: string, seed: string, language: "en" | "hi" | "pa") {
  const definition = CP004_EXTENSION_QLS.find(q => q.qlId === qlId);
  if (!definition) throw new Error("Unknown CP004 extension " + qlId);
  let hash = 2166136261;
  for (const ch of seed) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
  const caseIndex = (hash >>> 0) % orders.length;
  const order = orders[caseIndex]!;
  const [u,v,w] = order;
  const { kind } = definition;
  const local = (en: string, hi: string, pa: string) => ({ en, hi, pa })[language];
  const congruence = `△ABC ≅ △${order}`;
  const [a,b,c] = sides[caseIndex]!;
  const [alpha,beta] = angles[caseIndex]!;
  const gamma = 180-alpha-beta;
  let stem: string, explanation: string, values: number[];
  if (kind === "matched-angle") {
    stem = local(
      `If ${congruence}, ∠A = ${alpha}° and ∠B = ${beta}°, find ∠${w}.`,
      `यदि ${congruence}, ∠A = ${alpha}° और ∠B = ${beta}° है, तो ∠${w} ज्ञात कीजिए।`,
      `ਜੇ ${congruence}, ∠A = ${alpha}° ਅਤੇ ∠B = ${beta}° ਹੈ, ਤਾਂ ∠${w} ਪਤਾ ਕਰੋ।`);
    explanation = [local(
      `Read the vertices in order. C and ${w} come third, so ∠${w} = ∠C.`,
      `दोनों त्रिभुजों के नामों में C और ${w} तीसरे स्थान पर हैं। इसलिए ∠${w} = ∠C।`,
      `ਦੋਵਾਂ ਤਿਕੋਣਾਂ ਦੇ ਨਾਵਾਂ ਵਿੱਚ C ਅਤੇ ${w} ਤੀਜੇ ਥਾਂ ’ਤੇ ਹਨ। ਇਸ ਲਈ ∠${w} = ∠C।`),
      local("The three angles of ABC add up to 180°.","त्रिभुज ABC के तीनों कोणों का योग 180° है।","ਤਿਕੋਣ ABC ਦੇ ਤਿੰਨਾਂ ਕੋਣਾਂ ਦਾ ਜੋੜ 180° ਹੈ।"),
      `∠${w} = ∠C = 180° − (${alpha}° + ${beta}°) = ${gamma}°`].join("\n");
    values = [gamma,alpha,beta,alpha+beta];
  } else if (kind === "asa-side") {
    const data = `∠A = ∠${u}, ∠B = ∠${v}, AB = ${u}${v} = ${a} cm, AC = ${c} cm`;
    stem = local(
      `In triangles ABC and PQR, ${data}. The perimeter of ABC is ${a+b+c} cm. Find ${v}${w}.`,
      `त्रिभुज ABC और PQR में ${data} है। त्रिभुज ABC का परिमाप ${a+b+c} cm है। ${v}${w} की लंबाई ज्ञात कीजिए।`,
      `ਤਿਕੋਣਾਂ ABC ਅਤੇ PQR ਵਿੱਚ ${data} ਹੈ। ਤਿਕੋਣ ABC ਦਾ ਘੇਰਾ ${a+b+c} cm ਹੈ। ${v}${w} ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`);
    explanation = [local(
      `The equal sides AB and ${u}${v} lie between the two pairs of equal angles. By ASA, ${congruence}.`,
      `बराबर भुजाएँ AB और ${u}${v} दिए गए बराबर कोणों के बीच हैं। इसलिए ASA से ${congruence}।`,
      `ਬਰਾਬਰ ਭੁਜਾਵਾਂ AB ਅਤੇ ${u}${v} ਦਿੱਤੇ ਹੋਏ ਬਰਾਬਰ ਕੋਣਾਂ ਦੇ ਵਿਚਕਾਰ ਹਨ। ਇਸ ਲਈ ASA ਅਨੁਸਾਰ ${congruence}।`),
      local(`B matches ${v} and C matches ${w}.`,`B का संगत शीर्ष ${v} है और C का ${w}।`,`B ਦਾ ਸੰਗਤ ਸਿਖਰ ${v} ਹੈ ਤੇ C ਦਾ ${w}।`),
      `${v}${w} = BC = ${a+b+c} − ${a} − ${c} = ${b} cm`].join("\n");
    // Copying either known length or subtracting only AB from the perimeter.
    values = [b,a,c,b+c];
  } else {
    const data = `${congruence}, AB = ${a} cm, ${v}${w} = ${b} cm, AC = ${c} cm`;
    stem = local(
      `Given ${data}, find the perimeter of triangle ${order}.`,
      `दिया है कि ${data}। त्रिभुज ${order} का परिमाप ज्ञात कीजिए।`,
      `ਦਿੱਤਾ ਹੈ ਕਿ ${data}। ਤਿਕੋਣ ${order} ਦਾ ਘੇਰਾ ਪਤਾ ਕਰੋ।`);
    explanation = [local(
      `Match the vertices in order. ${u}${v} = AB = ${a} cm and ${u}${w} = AC = ${c} cm.`,
      `शीर्षों को क्रम से मिलाएँ। ${u}${v} = AB = ${a} cm और ${u}${w} = AC = ${c} cm।`,
      `ਸਿਖਰਾਂ ਨੂੰ ਕ੍ਰਮ ਅਨੁਸਾਰ ਮਿਲਾਓ। ${u}${v} = AB = ${a} cm ਅਤੇ ${u}${w} = AC = ${c} cm।`),
      `${local("Perimeter","परिमाप","ਘੇਰਾ")} = ${u}${v} + ${v}${w} + ${u}${w} = ${a} + ${b} + ${c} = ${a+b+c} cm`].join("\n");
    // Count a known side twice or add the perimeters of both triangles.
    values = [a+b+c,2*a+c,2*c+a,2*(a+b+c)];
  }
  const unit = kind === "matched-angle" ? "°" : " cm";
  if (new Set(values).size !== 4 || values.some(n => !Number.isInteger(n) || n <= 0 || n >= 180))
    throw new Error("Invalid CP004 choices for " + qlId);
  const correctIndex = (hash >>> 16) % 4;
  const options = values.map((_,i) => values[(i+4-correctIndex)%4]! + unit);
  return { definition, kind, caseIndex, language, cpId: "GEO-CP-004", reviewId: qlId+"-"+caseIndex,
    stem, explanation, options, correctIndex, answer: values[0]!+unit };
}
