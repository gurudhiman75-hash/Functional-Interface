export const REMAINING_EXTENSION_QLS = [
  { qlId: "GEO-QL-094", cpId: "GEO-CP-006", code: "CP006", kind: "median-difference", label: "Median from the difference of its segments", difficulty: "Medium" },
  { qlId: "GEO-QL-095", cpId: "GEO-CP-007", code: "CP007", kind: "right-median", label: "Median from the legs of a right triangle", difficulty: "Medium" },
  { qlId: "GEO-QL-096", cpId: "GEO-CP-008", code: "CP008", kind: "rhombus-perimeter", label: "Rhombus perimeter from both diagonals", difficulty: "Medium" },
  { qlId: "GEO-QL-097", cpId: "GEO-CP-009", code: "CP009", kind: "exterior-diagonals", label: "Diagonal count from a regular exterior angle", difficulty: "Medium" },
  { qlId: "GEO-QL-098", cpId: "GEO-CP-010", code: "CP010", kind: "chord-distance", label: "Distance from the centre to a chord", difficulty: "Medium" },
  { qlId: "GEO-QL-099", cpId: "GEO-CP-011", code: "CP011", kind: "cyclic-ratio", label: "Larger opposite angle from a ratio", difficulty: "Medium" },
  { qlId: "GEO-QL-100", cpId: "GEO-CP-012", code: "CP012", kind: "tangent-length", label: "Tangent length from the radius and centre distance", difficulty: "Medium" },
  { qlId: "GEO-QL-101", cpId: "GEO-CP-013", code: "CP013", kind: "inside-secant", label: "Internal segment from a tangent and external segment", difficulty: "Medium" },
  { qlId: "GEO-QL-102", cpId: "GEO-CP-014", code: "CP014", kind: "incircle-right", label: "Inradius from the legs of a right triangle", difficulty: "Medium" },
] as const;

// Even hypotenuses give whole-number medians and half-diagonals.
const triples = [[6,8,10],[10,24,26],[16,30,34],[14,48,50],[18,24,30],[12,16,20]] as const;
const ratios = [[2,3],[4,5],[3,7],[1,5],[1,4],[2,7]] as const;

export function generateRemainingExtension(qlId: string, seed: string, language: "en" | "hi" | "pa") {
  const definition = REMAINING_EXTENSION_QLS.find(q => q.qlId === qlId);
  if (!definition) throw new Error("Unknown Geometry extension " + qlId);
  let hash = 2166136261;
  for (const ch of seed) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
  const caseIndex = (hash >>> 0) % triples.length;
  const { kind, cpId } = definition;
  const local = (en: string, hi: string, pa: string) => ({ en, hi, pa })[language];
  const [a,b,c] = triples[caseIndex]!;
  const legs = `AB = ${a} cm, AC = ${b} cm`;
  const hypotenuse = `BC = √(${a}² + ${b}²) = ${c} cm`;
  let stem: string, lines: string[], values: number[], unit = " cm";
  switch (kind) {
    case "median-difference": {
      const d = caseIndex + 3;
      stem = local(
        `G is the centroid of triangle ABC. On median AM, AG is ${d} cm longer than GM. Find AM.`,
        `G त्रिभुज ABC का केन्द्रक है। माध्यिका AM पर AG की लंबाई GM से ${d} cm अधिक है। AM ज्ञात कीजिए।`,
        `G ਤਿਕੋਣ ABC ਦਾ ਕੇਂਦਰਕ ਹੈ। ਮੱਧਿਕਾ AM ਉੱਤੇ AG ਦੀ ਲੰਬਾਈ GM ਤੋਂ ${d} cm ਵੱਧ ਹੈ। AM ਪਤਾ ਕਰੋ।`);
      lines = [local("The centroid divides the median in the ratio AG : GM = 2 : 1. The difference is one part.",
        "केन्द्रक माध्यिका को AG : GM = 2 : 1 में बाँटता है। दोनों का अंतर एक हिस्सा है।",
        "ਕੇਂਦਰਕ ਮੱਧਿਕਾ ਨੂੰ AG : GM = 2 : 1 ਵਿੱਚ ਵੰਡਦਾ ਹੈ। ਦੋਵਾਂ ਦਾ ਫ਼ਰਕ ਇੱਕ ਹਿੱਸਾ ਹੈ।"),
        `GM = ${d} cm, AG = ${2*d} cm`, `AM = ${2*d} + ${d} = ${3*d} cm`];
      values = [3*d,2*d,d,4*d];
      break;
    }
    case "right-median":
      stem = local(`In triangle ABC, ∠A = 90°, ${legs}. M is the midpoint of BC. Find AM.`,
        `त्रिभुज ABC में ∠A = 90°, ${legs} है। M भुजा BC का मध्यबिंदु है। AM ज्ञात कीजिए।`,
        `ਤਿਕੋਣ ABC ਵਿੱਚ ∠A = 90°, ${legs} ਹੈ। M ਭੁਜਾ BC ਦਾ ਮੱਧ ਬਿੰਦੂ ਹੈ। AM ਪਤਾ ਕਰੋ।`);
      lines = [hypotenuse,local("The midpoint of the hypotenuse is equally far from all three vertices.",
        "कर्ण का मध्यबिंदु तीनों शीर्षों से समान दूरी पर है।","ਕਰਨ ਦਾ ਮੱਧ ਬਿੰਦੂ ਤਿੰਨਾਂ ਸਿਖਰਾਂ ਤੋਂ ਬਰਾਬਰ ਦੂਰੀ ਉੱਤੇ ਹੈ।"),
        `AM = BM = BC ÷ 2 = ${c/2} cm`];
      values = [c/2,c,a,b];
      break;
    case "rhombus-perimeter":
      stem = local(`The diagonals of a rhombus measure ${a} cm and ${b} cm. Find its perimeter.`,
        `एक समचतुर्भुज के विकर्ण ${a} cm और ${b} cm लंबे हैं। इसका परिमाप ज्ञात कीजिए।`,
        `ਇੱਕ ਸਮਚਤੁਰਭੁਜ ਦੇ ਵਿਕਰਨ ${a} cm ਅਤੇ ${b} cm ਲੰਮੇ ਹਨ। ਇਸ ਦਾ ਘੇਰਾ ਪਤਾ ਕਰੋ।`);
      lines = [local("The diagonals bisect each other at right angles. Half of each diagonal forms a leg of a right triangle.",
        "विकर्ण एक दूसरे को समकोण पर आधा करते हैं। दोनों आधे विकर्ण समकोण त्रिभुज की दो भुजाएँ हैं।",
        "ਵਿਕਰਨ ਇੱਕ ਦੂਜੇ ਨੂੰ ਸਮਕੋਣ ਉੱਤੇ ਅੱਧਾ ਕਰਦੇ ਹਨ। ਦੋਵੇਂ ਅੱਧੇ ਵਿਕਰਨ ਸਮਕੋਣ ਤਿਕੋਣ ਦੀਆਂ ਦੋ ਭੁਜਾਵਾਂ ਹਨ।"),
        local("Side","भुजा","ਭੁਜਾ") + ` = √(${a/2}² + ${b/2}²) = ${c/2} cm`,
        local("Perimeter","परिमाप","ਘੇਰਾ") + ` = 4 × ${c/2} = ${2*c} cm`];
      values = [2*c,c,4*c,a+b];
      break;
    case "exterior-diagonals": {
      const n = [8,9,10,12,15,18][caseIndex]!;
      unit = "";
      stem = local(`Each exterior angle of a regular polygon is ${360/n}°. How many diagonals does it have?`,
        `एक समबहुभुज का प्रत्येक बाहरी कोण ${360/n}° है। इसमें कितने विकर्ण हैं?`,
        `ਇੱਕ ਨਿਯਮਿਤ ਬਹੁਭੁਜ ਦਾ ਹਰੇਕ ਬਾਹਰੀ ਕੋਣ ${360/n}° ਹੈ। ਇਸ ਦੇ ਕਿੰਨੇ ਵਿਕਰਨ ਹਨ?`);
      lines = [local("Number of sides","भुजाओं की संख्या","ਭੁਜਾਵਾਂ ਦੀ ਗਿਣਤੀ") + ` = 360° ÷ ${360/n}° = ${n}`,
        local("Skip the vertex itself and its two neighbours. Divide by two because both ends count the same diagonal.",
          "हर शीर्ष से खुद को और दोनों पड़ोसी शीर्षों को छोड़ें। हर विकर्ण दोनों सिरों से गिना गया है, इसलिए दो से भाग दें।",
          "ਹਰ ਸਿਖਰ ਤੋਂ ਉਸ ਨੂੰ ਤੇ ਉਸ ਦੇ ਦੋਵੇਂ ਗੁਆਂਢੀ ਸਿਖਰਾਂ ਨੂੰ ਛੱਡੋ। ਹਰ ਵਿਕਰਨ ਦੋਵਾਂ ਸਿਰਿਆਂ ਤੋਂ ਗਿਣਿਆ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਦੋ ਨਾਲ ਭਾਗ ਦਿਓ।"),
        `${n} × (${n} − 3) ÷ 2 = ${n*(n-3)/2}`];
      values = [n*(n-3)/2,n-3,n*(n-3),n*(n-1)/2];
      break;
    }
    case "chord-distance":
      stem = local(`A circle of radius ${c} cm has a chord AB of length ${2*b} cm. How far is AB from the centre O?`,
        `एक वृत्त की त्रिज्या ${c} cm और जीवा AB की लंबाई ${2*b} cm है। केंद्र O से AB की दूरी ज्ञात कीजिए।`,
        `ਇੱਕ ਚੱਕਰ ਦਾ ਅਰਧ ਵਿਆਸ ${c} cm ਅਤੇ ਜੀਵਾ AB ਦੀ ਲੰਬਾਈ ${2*b} cm ਹੈ। ਕੇਂਦਰ O ਤੋਂ AB ਦੀ ਦੂਰੀ ਪਤਾ ਕਰੋ।`);
      lines = [local("Draw OM perpendicular to AB. It bisects the chord, and OA is the hypotenuse.",
        "AB पर लंब OM खींचें। यह जीवा को आधा करता है और OA कर्ण है।",
        "AB ਉੱਤੇ ਲੰਬ OM ਖਿੱਚੋ। ਇਹ ਜੀਵਾ ਨੂੰ ਅੱਧਾ ਕਰਦਾ ਹੈ ਤੇ OA ਕਰਨ ਹੈ।"),
        `AM = ${2*b} ÷ 2 = ${b} cm`, `OM = √(${c}² − ${b}²) = ${a} cm`];
      values = [a,b,c-b,c-a];
      break;
    case "cyclic-ratio": {
      const [m,n] = ratios[caseIndex]!;
      const part = 180/(m+n);
      unit = "°";
      stem = local(`In cyclic quadrilateral ABCD, ∠A : ∠C = ${m} : ${n}. Find ∠C.`,
        `चक्रीय चतुर्भुज ABCD में ∠A : ∠C = ${m} : ${n} है। ∠C ज्ञात कीजिए।`,
        `ਚੱਕਰੀ ਚਤੁਰਭੁਜ ABCD ਵਿੱਚ ∠A : ∠C = ${m} : ${n} ਹੈ। ∠C ਪਤਾ ਕਰੋ।`);
      lines = [local("A and C are opposite vertices of a cyclic quadrilateral, so their angles add to 180°.",
        "चक्रीय चतुर्भुज में A और C आमने-सामने हैं, इसलिए इनके कोणों का योग 180° है।",
        "ਚੱਕਰੀ ਚਤੁਰਭੁਜ ਵਿੱਚ A ਤੇ C ਆਹਮੋ-ਸਾਹਮਣੇ ਹਨ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਦੇ ਕੋਣਾਂ ਦਾ ਜੋੜ 180° ਹੈ।"),
        local("One part","एक हिस्सा","ਇੱਕ ਹਿੱਸਾ") + ` = 180° ÷ (${m} + ${n}) = ${part}°`,
        `∠C = ${n} × ${part}° = ${n*part}°`];
      values = [n*part,m*part,90,n*part/2];
      break;
    }
    case "tangent-length":
      stem = local(`PT touches a circle with centre O at T. If OP = ${c} cm and OT = ${a} cm, find PT.`,
        `PT केंद्र O वाले वृत्त को T पर स्पर्श करती है। यदि OP = ${c} cm और OT = ${a} cm है, तो PT ज्ञात कीजिए।`,
        `PT ਕੇਂਦਰ O ਵਾਲੇ ਚੱਕਰ ਨੂੰ T ਉੱਤੇ ਛੂੰਹਦੀ ਹੈ। ਜੇ OP = ${c} cm ਅਤੇ OT = ${a} cm ਹੈ, ਤਾਂ PT ਪਤਾ ਕਰੋ।`);
      lines = [local("The radius OT is perpendicular to PT. In right triangle OTP, OP is the hypotenuse.",
        "त्रिज्या OT स्पर्श रेखा PT पर लंब है। समकोण त्रिभुज OTP में OP कर्ण है।",
        "ਅਰਧ ਵਿਆਸ OT ਸਪਰਸ਼ ਰੇਖਾ PT ਉੱਤੇ ਲੰਬ ਹੈ। ਸਮਕੋਣ ਤਿਕੋਣ OTP ਵਿੱਚ OP ਕਰਨ ਹੈ।"),
        `PT² = OP² − OT² = ${c}² − ${a}² = ${b*b}`, `PT = √${b*b} = ${b} cm`];
      values = [b,c-a,a,c];
      break;
    case "inside-secant": {
      const [pt,pa] = [[6,2],[12,9],[10,4],[15,9],[18,12],[20,16]][caseIndex]!;
      const pb = pt*pt/pa;
      stem = local(`From P, tangent PT is ${pt} cm long. A secant from P meets the circle first at A and then at B. If PA = ${pa} cm, find AB.`,
        `P से खींची गई स्पर्श रेखा PT की लंबाई ${pt} cm है। P से खींची गई छेदक वृत्त को पहले A और फिर B पर काटती है। यदि PA = ${pa} cm है, तो AB ज्ञात कीजिए।`,
        `P ਤੋਂ ਖਿੱਚੀ ਸਪਰਸ਼ ਰੇਖਾ PT ਦੀ ਲੰਬਾਈ ${pt} cm ਹੈ। P ਤੋਂ ਖਿੱਚੀ ਛੇਦਕ ਚੱਕਰ ਨੂੰ ਪਹਿਲਾਂ A ਤੇ ਫਿਰ B ਉੱਤੇ ਕੱਟਦੀ ਹੈ। ਜੇ PA = ${pa} cm ਹੈ, ਤਾਂ AB ਪਤਾ ਕਰੋ।`);
      lines = [local("Use the whole length PB in the product. Subtract the outside part PA at the end.",
        "गुणनफल में पूरी लंबाई PB लें। अंत में बाहरी हिस्सा PA घटाएँ।","ਗੁਣਨਫਲ ਵਿੱਚ ਪੂਰੀ ਲੰਬਾਈ PB ਲਓ। ਅਖੀਰ ਵਿੱਚ ਬਾਹਰਲਾ ਹਿੱਸਾ PA ਘਟਾਓ।"),
        `PT² = PA × PB. PB = ${pt}² ÷ ${pa} = ${pb} cm`, `AB = ${pb} − ${pa} = ${pb-pa} cm`];
      values = [pb-pa,pb,pt-pa,pt+pa];
      break;
    }
    case "incircle-right":
      stem = local(`In triangle ABC, ∠A = 90°, ${legs}. Find the radius of the circle inscribed in the triangle.`,
        `त्रिभुज ABC में ∠A = 90°, ${legs} है। इसके अंतःवृत्त की त्रिज्या ज्ञात कीजिए।`,
        `ਤਿਕੋਣ ABC ਵਿੱਚ ∠A = 90°, ${legs} ਹੈ। ਇਸ ਦੀਆਂ ਤਿੰਨਾਂ ਭੁਜਾਵਾਂ ਨੂੰ ਅੰਦਰੋਂ ਛੂਹਣ ਵਾਲੇ ਚੱਕਰ ਦਾ ਅਰਧ ਵਿਆਸ ਪਤਾ ਕਰੋ।`);
      lines = [hypotenuse,local("Join the incentre to all three vertices. The three triangles have the same height r, so the total area is r times the semiperimeter.",
        "अंतःकेंद्र को तीनों शीर्षों से मिलाएँ। तीनों त्रिभुजों की ऊँचाई r है, इसलिए कुल क्षेत्रफल अर्धपरिमाप का r गुना है।",
        "ਚੱਕਰ ਦੇ ਕੇਂਦਰ ਨੂੰ ਤਿੰਨਾਂ ਸਿਖਰਾਂ ਨਾਲ ਮਿਲਾਓ। ਤਿੰਨਾਂ ਤਿਕੋਣਾਂ ਦੀ ਉਚਾਈ r ਹੈ, ਇਸ ਲਈ ਕੁੱਲ ਖੇਤਰਫਲ ਅੱਧੇ ਘੇਰੇ ਦਾ r ਗੁਣਾ ਹੈ।"),
        `r = (${a} × ${b} ÷ 2) ÷ ((${a} + ${b} + ${c}) ÷ 2) = ${a*b/2} ÷ ${(a+b+c)/2} = ${(a+b-c)/2} cm`];
      values = [(a+b-c)/2,c/2,a+b-c,a/2];
      break;
  }
  if (new Set(values).size !== 4 || values.some(n => !Number.isInteger(n) || n <= 0))
    throw new Error(`Invalid choices for ${qlId} case ${caseIndex}`);
  const correctIndex = (hash >>> 16) % 4;
  const options = values.map((_,i) => values[(i+4-correctIndex)%4]! + unit);
  return {definition,kind,caseIndex,language,cpId,reviewId:qlId+"-"+caseIndex,
    stem,explanation:lines.join("\n"),options,correctIndex,answer:values[0]!+unit};
}
