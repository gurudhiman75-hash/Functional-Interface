// GEO-CP-015: on-request exam-gap checkpoint for Geometry. It is never part of the default chapter mix
// and it does not touch the 102 default GEO-001 QLs. Nine question types that SSC / banking / Punjab
// practice can use. Every answer is computed from the stated
// numbers and is re-derived independently in the test file.

export const GEO_CP015_ID = "GEO-CP-015" as const;
export const GEO_CP015_PACKAGE_ID = "GEO-003" as const;
export const GEO_CP015_RELEASE = "GEO-CP015-exam-gap-v1" as const;

export type GeoCp015Lang = "en" | "hi" | "pa";
type L3 = Readonly<Record<GeoCp015Lang, string>>;
type Diff = "Easy" | "Medium" | "Hard";
const DIFFS: readonly Diff[] = ["Easy", "Medium", "Hard"];
const T = (en: string, hi: string, pa: string): L3 => ({ en, hi, pa });

export const GEO_CP015_MODES = [
  "findLadderPoleRightTriangleLength",
  "findAltitudeOrSegmentOnHypotenuse",
  "findRightTriangleInradiusCircumradius",
  "findConcentricCircleChordRelation",
  "findCommonTangentLengthOrCentreDistance",
  "findParallelChordsDistance",
  "findRhombusTrapeziumLength",
  "findTriangleCentreAngle",
  "findMedianParallelogramRelation",
] as const;
export type GeoCp015Mode = (typeof GEO_CP015_MODES)[number];

export interface GeoCp015Entry {
  readonly cpId: typeof GEO_CP015_ID;
  readonly qlId: string;
  readonly solveMode: GeoCp015Mode;
  readonly difficulty: Diff;
  readonly examProfile: "SSC_CORE" | "SSC_ADVANCED" | "BANKING" | "PUNJAB_STATE";
}
export const GEO_CP015_ENTRIES: readonly GeoCp015Entry[] = Object.freeze(
  GEO_CP015_MODES.flatMap((solveMode, m) => DIFFS.map((difficulty, d) => Object.freeze({
    cpId: GEO_CP015_ID,
    qlId: `${GEO_CP015_PACKAGE_ID}-QL-${String(m * 3 + d + 1).padStart(3, "0")}`,
    solveMode,
    difficulty,
    examProfile: (difficulty === "Hard" ? "SSC_ADVANCED" : m % 3 === 0 ? "PUNJAB_STATE" : m % 3 === 1 ? "SSC_CORE" : "BANKING") as GeoCp015Entry["examProfile"],
  }))),
);

function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pick = <A,>(r: () => number, xs: readonly A[]): A => xs[Math.floor(r() * xs.length) % xs.length]!;
export const fmt = (n: number): string => {
  return String(Math.round(n * 100) / 100);
};
const isSq = (n: number) => n >= 0 && Number.isInteger(Math.sqrt(n));

interface Built {
  stem: L3;
  lines: readonly L3[];
  theorems: L3;
  value: number;
  unit: string;            // appended after the number, e.g. " cm", "°", "π cm²"
  distractors: number[];
  params: Record<string, number>;
}

const TRIPLES: ReadonlyArray<readonly [number, number, number]> = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];

// ---------- 1. ladder / broken pole / two poles ----------
function ladder(r: () => number, d: Diff): Built {
  if (d === "Easy") {
    const [a, b, c] = pick(r, TRIPLES.slice(0, 4)); const k = c === 5 ? pick(r, [1, 2, 3, 4]) : 1;
    const L = c * k, dist = pick(r, [a, b]) * k; const h = Math.sqrt(L * L - dist * dist);
    return {
      stem: T(`A ladder ${L} m long leans against a vertical wall. Its foot is ${dist} m away from the wall. How high up the wall does the ladder reach?`,
        `${L} m लंबी एक सीढ़ी ऊर्ध्वाधर दीवार के सहारे टिकी है। सीढ़ी का निचला सिरा दीवार से ${dist} m दूर है। सीढ़ी दीवार पर कितनी ऊँचाई तक पहुँचती है?`,
        `${L} m ਲੰਬੀ ਇੱਕ ਪੌੜੀ ਖੜ੍ਹੀ ਕੰਧ ਨਾਲ ਟਿਕੀ ਹੋਈ ਹੈ। ਪੌੜੀ ਦਾ ਹੇਠਲਾ ਸਿਰਾ ਕੰਧ ਤੋਂ ${dist} m ਦੂਰ ਹੈ। ਪੌੜੀ ਕੰਧ ਉੱਤੇ ਕਿੰਨੀ ਉਚਾਈ ਤੱਕ ਪਹੁੰਚਦੀ ਹੈ?`),
      lines: [
        T(`The wall, the ground and the ladder make a right triangle. The ladder is the hypotenuse, ${L} m.`, `दीवार, ज़मीन और सीढ़ी मिलकर एक समकोण त्रिभुज बनाते हैं। सीढ़ी कर्ण है, जो ${L} m का है।`, `ਕੰਧ, ਜ਼ਮੀਨ ਅਤੇ ਪੌੜੀ ਮਿਲ ਕੇ ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਬਣਾਉਂਦੇ ਹਨ। ਪੌੜੀ ਕਰਨ ਹੈ, ਜੋ ${L} m ਦੀ ਹੈ।`),
        T(`Height² = ${L}² − ${dist}² = ${L * L} − ${dist * dist} = ${h * h}.`, `ऊँचाई² = ${L}² − ${dist}² = ${L * L} − ${dist * dist} = ${h * h}।`, `ਉਚਾਈ² = ${L}² − ${dist}² = ${L * L} − ${dist * dist} = ${h * h}।`),
        T(`So the ladder reaches √${h * h} = ${h} m up the wall.`, `इसलिए सीढ़ी दीवार पर √${h * h} = ${h} m की ऊँचाई तक पहुँचती है।`, `ਇਸ ਲਈ ਪੌੜੀ ਕੰਧ ਉੱਤੇ √${h * h} = ${h} m ਦੀ ਉਚਾਈ ਤੱਕ ਪਹੁੰਚਦੀ ਹੈ।`),
      ],
      theorems: T("Pythagoras theorem", "पाइथागोरस प्रमेय", "ਪਾਇਥਾਗੋਰਸ ਪ੍ਰਮੇਯ"),
      value: h, unit: " m", distractors: [L - dist, dist, L / 2, (L + dist) / 2], params: { L, dist, h },
    };
  }
  if (d === "Medium") {
    const [x, g, y] = pick(r, [[3, 4, 5], [5, 12, 13], [6, 8, 10], [9, 12, 15], [8, 15, 17], [12, 16, 20]] as const);
    const H = x + y;
    return {
      stem: T(`A vertical pole ${H} m high is broken by a storm at some point. The top touches the ground ${g} m from the foot of the pole, and the broken part stays joined at the break. At what height above the ground did the pole break?`,
        `${H} m ऊँचा एक सीधा खंभा आँधी में किसी बिंदु पर टूट गया। उसका ऊपरी सिरा खंभे के आधार से ${g} m दूर ज़मीन को छूता है और टूटा हिस्सा टूटे बिंदु से जुड़ा रहता है। खंभा ज़मीन से कितनी ऊँचाई पर टूटा?`,
        `${H} m ਉੱਚਾ ਇੱਕ ਸਿੱਧਾ ਖੰਭਾ ਹਨੇਰੀ ਵਿੱਚ ਕਿਸੇ ਬਿੰਦੂ ਤੋਂ ਟੁੱਟ ਗਿਆ। ਉਸ ਦਾ ਉੱਪਰਲਾ ਸਿਰਾ ਖੰਭੇ ਦੇ ਅਧਾਰ ਤੋਂ ${g} m ਦੂਰ ਜ਼ਮੀਨ ਨੂੰ ਛੂਹਦਾ ਹੈ ਅਤੇ ਟੁੱਟਿਆ ਹਿੱਸਾ ਟੁੱਟੇ ਬਿੰਦੂ ਨਾਲ ਜੁੜਿਆ ਰਹਿੰਦਾ ਹੈ। ਖੰਭਾ ਜ਼ਮੀਨ ਤੋਂ ਕਿੰਨੀ ਉਚਾਈ ਉੱਤੇ ਟੁੱਟਿਆ?`),
      lines: [
        T(`Let the pole break x m above the ground. The broken part is then ${H} − x m long and it is the hypotenuse of a right triangle with sides x and ${g}.`, `मान लीजिए खंभा ज़मीन से x m ऊपर टूटा। तब टूटा हिस्सा ${H} − x m लंबा है और यही x तथा ${g} भुजाओं वाले समकोण त्रिभुज का कर्ण है।`, `ਮੰਨ ਲਓ ਖੰਭਾ ਜ਼ਮੀਨ ਤੋਂ x m ਉੱਤੇ ਟੁੱਟਿਆ। ਤਦ ਟੁੱਟਿਆ ਹਿੱਸਾ ${H} − x m ਲੰਬਾ ਹੈ ਅਤੇ ਇਹੀ x ਅਤੇ ${g} ਭੁਜਾਵਾਂ ਵਾਲੇ ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਕਰਨ ਹੈ।`),
        T(`(${H} − x)² = x² + ${g}², so ${H * H} − ${2 * H}x = ${g * g}.`, `(${H} − x)² = x² + ${g}², इसलिए ${H * H} − ${2 * H}x = ${g * g}।`, `(${H} − x)² = x² + ${g}², ਇਸ ਲਈ ${H * H} − ${2 * H}x = ${g * g}।`),
        T(`${2 * H}x = ${H * H} − ${g * g} = ${H * H - g * g}, so x = ${x}.`, `${2 * H}x = ${H * H} − ${g * g} = ${H * H - g * g}, इसलिए x = ${x}।`, `${2 * H}x = ${H * H} − ${g * g} = ${H * H - g * g}, ਇਸ ਲਈ x = ${x}।`),
        T(`The pole broke ${x} m above the ground. Check: ${x}² + ${g}² = ${x * x + g * g} = ${y}², and ${x} + ${y} = ${H}.`, `खंभा ज़मीन से ${x} m ऊपर टूटा। जाँच: ${x}² + ${g}² = ${x * x + g * g} = ${y}², और ${x} + ${y} = ${H}।`, `ਖੰਭਾ ਜ਼ਮੀਨ ਤੋਂ ${x} m ਉੱਤੇ ਟੁੱਟਿਆ। ਜਾਂਚ: ${x}² + ${g}² = ${x * x + g * g} = ${y}², ਅਤੇ ${x} + ${y} = ${H}।`),
      ],
      theorems: T("Pythagoras theorem", "पाइथागोरस प्रमेय", "ਪਾਇਥਾਗੋਰਸ ਪ੍ਰਮੇਯ"),
      value: x, unit: " m", distractors: [y, H - g, H / 2, g, H - x - 1 === x ? x + 2 : H - x - 1], params: { H, g, x },
    };
  }
  const [gap, hA, hB] = pick(r, [[12, 6, 11], [8, 4, 19], [24, 3, 10], [12, 5, 14], [15, 2, 10], [20, 4, 25]] as const);
  const dv = Math.sqrt(gap * gap + (hB - hA) * (hB - hA));
  if (!Number.isInteger(dv)) throw new Error("two-poles parameters must give an exact distance");
  return {
    stem: T(`Two vertical poles of heights ${hA} m and ${hB} m stand on level ground ${gap} m apart. What is the distance between their tops?`,
      `${hA} m और ${hB} m ऊँचाई के दो सीधे खंभे समतल ज़मीन पर ${gap} m की दूरी पर खड़े हैं। उनके ऊपरी सिरों के बीच की दूरी कितनी है?`,
      `${hA} m ਅਤੇ ${hB} m ਉਚਾਈ ਦੇ ਦੋ ਸਿੱਧੇ ਖੰਭੇ ਪੱਧਰੀ ਜ਼ਮੀਨ ਉੱਤੇ ${gap} m ਦੀ ਦੂਰੀ ਉੱਤੇ ਖੜ੍ਹੇ ਹਨ। ਉਨ੍ਹਾਂ ਦੇ ਉੱਪਰਲੇ ਸਿਰਿਆਂ ਵਿਚਕਾਰ ਦੂਰੀ ਕਿੰਨੀ ਹੈ?`),
    lines: [
      T(`Draw a horizontal line from the top of the shorter pole to the taller pole. It is ${gap} m long and cuts the taller pole at height ${hA} m.`, `छोटे खंभे के ऊपरी सिरे से लंबे खंभे तक एक क्षैतिज रेखा खींचिए। यह ${gap} m लंबी है और लंबे खंभे को ${hA} m की ऊँचाई पर काटती है।`, `ਛੋਟੇ ਖੰਭੇ ਦੇ ਉੱਪਰਲੇ ਸਿਰੇ ਤੋਂ ਲੰਬੇ ਖੰਭੇ ਤੱਕ ਇੱਕ ਖਿਤਿਜੀ ਰੇਖਾ ਖਿੱਚੋ। ਇਹ ${gap} m ਲੰਬੀ ਹੈ ਅਤੇ ਲੰਬੇ ਖੰਭੇ ਨੂੰ ${hA} m ਦੀ ਉਚਾਈ ਉੱਤੇ ਕੱਟਦੀ ਹੈ।`),
      T(`The vertical side of the right triangle that forms is ${hB} − ${hA} = ${hB - hA} m.`, `इससे बने समकोण त्रिभुज की ऊर्ध्वाधर भुजा ${hB} − ${hA} = ${hB - hA} m है।`, `ਇਸ ਨਾਲ ਬਣੇ ਸਮਕੋਣ ਤਿਕੋਣ ਦੀ ਖੜ੍ਹੀ ਭੁਜਾ ${hB} − ${hA} = ${hB - hA} m ਹੈ।`),
      T(`Distance² = ${gap}² + ${hB - hA}² = ${gap * gap} + ${(hB - hA) ** 2} = ${dv * dv}.`, `दूरी² = ${gap}² + ${hB - hA}² = ${gap * gap} + ${(hB - hA) ** 2} = ${dv * dv}।`, `ਦੂਰੀ² = ${gap}² + ${hB - hA}² = ${gap * gap} + ${(hB - hA) ** 2} = ${dv * dv}।`),
      T(`So the distance between the tops is √${dv * dv} = ${dv} m.`, `इसलिए ऊपरी सिरों के बीच की दूरी √${dv * dv} = ${dv} m है।`, `ਇਸ ਲਈ ਉੱਪਰਲੇ ਸਿਰਿਆਂ ਵਿਚਕਾਰ ਦੂਰੀ √${dv * dv} = ${dv} m ਹੈ।`),
    ],
    theorems: T("Pythagoras theorem", "पाइथागोरस प्रमेय", "ਪਾਇਥਾਗੋਰਸ ਪ੍ਰਮੇਯ"),
    value: dv, unit: " m", distractors: [gap + (hB - hA), hB - hA, gap, Math.sqrt(gap * gap + hB * hB), dv + 2], params: { gap, hA, hB, dv },
  };
}

// ---------- 2. altitude on the hypotenuse ----------
function altitude(r: () => number, d: Diff): Built {
  if (d === "Easy") {
    // The altitude ab/c must be exact with at most two decimal places.
    const [a0, b0, c0] = pick(r, [[3, 4, 5], [7, 24, 25], [9, 12, 15], [15, 20, 25]] as const);
    const k = pick(r, [1, 2]);
    const a = a0 * k, b = b0 * k, c = c0 * k; const h = (a * b) / c;
    return {
      stem: T(`In triangle ABC, ∠B = 90°, AB = ${a} cm and BC = ${b} cm. Find the length of the perpendicular BD drawn from B to the hypotenuse AC.`,
        `त्रिभुज ABC में ∠B = 90°, AB = ${a} cm और BC = ${b} cm है। B से कर्ण AC पर डाले गए लंब BD की लंबाई ज्ञात कीजिए।`,
        `ਤਿਕੋਣ ABC ਵਿੱਚ ∠B = 90°, AB = ${a} cm ਅਤੇ BC = ${b} cm ਹੈ। B ਤੋਂ ਕਰਨ AC ਉੱਤੇ ਖਿੱਚੇ ਲੰਬ BD ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`First the hypotenuse: AC² = ${a}² + ${b}² = ${a * a + b * b}, so AC = ${c} cm.`, `पहले कर्ण: AC² = ${a}² + ${b}² = ${a * a + b * b}, इसलिए AC = ${c} cm।`, `ਪਹਿਲਾਂ ਕਰਨ: AC² = ${a}² + ${b}² = ${a * a + b * b}, ਇਸ ਲਈ AC = ${c} cm।`),
        T(`The area of the triangle can be written in two ways: ½ × AB × BC = ½ × AC × BD.`, `त्रिभुज का क्षेत्रफल दो तरह से लिखा जा सकता है: ½ × AB × BC = ½ × AC × BD।`, `ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ ਦੋ ਤਰ੍ਹਾਂ ਲਿਖਿਆ ਜਾ ਸਕਦਾ ਹੈ: ½ × AB × BC = ½ × AC × BD।`),
        T(`So BD = (${a} × ${b}) ÷ ${c} = ${a * b} ÷ ${c} = ${fmt(h)} cm.`, `इसलिए BD = (${a} × ${b}) ÷ ${c} = ${a * b} ÷ ${c} = ${fmt(h)} cm।`, `ਇਸ ਲਈ BD = (${a} × ${b}) ÷ ${c} = ${a * b} ÷ ${c} = ${fmt(h)} cm।`),
      ],
      theorems: T("Area of a right triangle, Pythagoras theorem", "समकोण त्रिभुज का क्षेत्रफल, पाइथागोरस प्रमेय", "ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ, ਪਾਇਥਾਗੋਰਸ ਪ੍ਰਮੇਯ"),
      value: h, unit: " cm", distractors: [(a + b) / 2, c / 2, a * b / (a + b), (a * a + b * b) / c, h * 2], params: { a, b, c, h },
    };
  }
  if (d === "Medium") {
    const [p, q] = pick(r, [[4, 9], [2, 8], [9, 16], [3, 12], [4, 25], [1, 16], [8, 18], [12, 27]] as const);
    const h = Math.sqrt(p * q);
    return {
      stem: T(`In a right triangle ABC with ∠B = 90°, the perpendicular BD from B meets the hypotenuse AC at D. If AD = ${p} cm and DC = ${q} cm, find BD.`,
        `समकोण त्रिभुज ABC में ∠B = 90° है। B से डाला गया लंब BD कर्ण AC को D पर मिलता है। यदि AD = ${p} cm और DC = ${q} cm हो, तो BD ज्ञात कीजिए।`,
        `ਸਮਕੋਣ ਤਿਕੋਣ ABC ਵਿੱਚ ∠B = 90° ਹੈ। B ਤੋਂ ਖਿੱਚਿਆ ਲੰਬ BD ਕਰਨ AC ਨੂੰ D ਉੱਤੇ ਮਿਲਦਾ ਹੈ। ਜੇ AD = ${p} cm ਅਤੇ DC = ${q} cm ਹੋਵੇ, ਤਾਂ BD ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`Triangles ABD and BCD are similar to each other, because each is similar to triangle ABC.`, `त्रिभुज ABD और BCD आपस में समरूप हैं, क्योंकि दोनों त्रिभुज ABC के समरूप हैं।`, `ਤਿਕੋਣ ABD ਅਤੇ BCD ਆਪਸ ਵਿੱਚ ਸਮਰੂਪ ਹਨ, ਕਿਉਂਕਿ ਦੋਵੇਂ ਤਿਕੋਣ ABC ਦੇ ਸਮਰੂਪ ਹਨ।`),
        T(`From the similarity, BD² = AD × DC.`, `समरूपता से BD² = AD × DC।`, `ਸਮਰੂਪਤਾ ਤੋਂ BD² = AD × DC।`),
        T(`BD² = ${p} × ${q} = ${p * q}.`, `BD² = ${p} × ${q} = ${p * q}।`, `BD² = ${p} × ${q} = ${p * q}।`),
        T(`So BD = √${p * q} = ${fmt(h)} cm.`, `इसलिए BD = √${p * q} = ${fmt(h)} cm।`, `ਇਸ ਲਈ BD = √${p * q} = ${fmt(h)} cm।`),
      ],
      theorems: T("Altitude on the hypotenuse (BD² = AD × DC)", "कर्ण पर लंब (BD² = AD × DC)", "ਕਰਨ ਉੱਤੇ ਲੰਬ (BD² = AD × DC)"),
      value: h, unit: " cm", distractors: [(p + q) / 2, Math.abs(p - q), Math.min(p, q), Math.max(p, q)], params: { p, q, h },
    };
  }
  const [a0, b0, c0] = pick(r, [[3, 4, 5], [3, 4, 5], [5, 12, 13]] as const);
  const k = c0 === 13 ? 13 : pick(r, [5, 10, 15]);
  const a = a0 * k, b = b0 * k, c = c0 * k; const seg = (a * a) / c;
  if (!Number.isInteger(seg)) throw new Error("altitude Hard parameters must give an exact segment");
  return {
    stem: T(`In triangle ABC, ∠B = 90°, AB = ${a} cm and BC = ${b} cm. BD is perpendicular to AC. Find AD.`,
      `त्रिभुज ABC में ∠B = 90°, AB = ${a} cm और BC = ${b} cm है। BD, AC पर लंब है। AD ज्ञात कीजिए।`,
      `ਤਿਕੋਣ ABC ਵਿੱਚ ∠B = 90°, AB = ${a} cm ਅਤੇ BC = ${b} cm ਹੈ। BD, AC ਉੱਤੇ ਲੰਬ ਹੈ। AD ਪਤਾ ਕਰੋ।`),
    lines: [
      T(`AC² = ${a}² + ${b}² = ${a * a + b * b}, so AC = ${c} cm.`, `AC² = ${a}² + ${b}² = ${a * a + b * b}, इसलिए AC = ${c} cm।`, `AC² = ${a}² + ${b}² = ${a * a + b * b}, ਇਸ ਲਈ AC = ${c} cm।`),
      T(`In a right triangle, the square of a leg equals (the hypotenuse) × (the part of the hypotenuse next to that leg). So AB² = AD × AC.`, `समकोण त्रिभुज में भुजा का वर्ग = कर्ण × कर्ण का उस भुजा से लगा भाग। इसलिए AB² = AD × AC।`, `ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ ਭੁਜਾ ਦਾ ਵਰਗ = ਕਰਨ × ਕਰਨ ਦਾ ਉਸ ਭੁਜਾ ਨਾਲ ਲੱਗਦਾ ਹਿੱਸਾ। ਇਸ ਲਈ AB² = AD × AC।`),
      T(`${a}² = AD × ${c}, so AD = ${a * a} ÷ ${c} = ${seg} cm.`, `${a}² = AD × ${c}, इसलिए AD = ${a * a} ÷ ${c} = ${seg} cm।`, `${a}² = AD × ${c}, ਇਸ ਲਈ AD = ${a * a} ÷ ${c} = ${seg} cm।`),
      T(`Check: DC = ${c} − ${seg} = ${c - seg} cm, and ${b}² ÷ ${c} = ${b * b / c} cm as well.`, `जाँच: DC = ${c} − ${seg} = ${c - seg} cm, और ${b}² ÷ ${c} = ${b * b / c} cm भी यही देता है।`, `ਜਾਂਚ: DC = ${c} − ${seg} = ${c - seg} cm, ਅਤੇ ${b}² ÷ ${c} = ${b * b / c} cm ਵੀ ਇਹੀ ਦਿੰਦਾ ਹੈ।`),
    ],
    theorems: T("Leg² = hypotenuse × adjacent segment", "भुजा² = कर्ण × लगा हुआ खंड", "ਭੁਜਾ² = ਕਰਨ × ਲੱਗਦਾ ਖੰਡ"),
    value: seg, unit: " cm", distractors: [c - seg, (a * b) / c, c / 2, a * a / b, seg + 2], params: { a, b, c, seg },
  };
}

// ---------- 3. inradius / circumradius ----------
function radii(r: () => number, d: Diff): Built {
  if (d === "Easy") {
    const [a, b, c] = pick(r, [[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]] as const);
    return {
      stem: T(`A right triangle has legs ${a} cm and ${b} cm. Find the radius of its circumcircle.`, `एक समकोण त्रिभुज की भुजाएँ ${a} cm और ${b} cm हैं। इसके परिवृत्त की त्रिज्या ज्ञात कीजिए।`, `ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਦੀਆਂ ਭੁਜਾਵਾਂ ${a} cm ਅਤੇ ${b} cm ਹਨ। ਇਸ ਦੇ ਪਰਿਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`The hypotenuse is √(${a}² + ${b}²) = √${a * a + b * b} = ${c} cm.`, `कर्ण = √(${a}² + ${b}²) = √${a * a + b * b} = ${c} cm।`, `ਕਰਨ = √(${a}² + ${b}²) = √${a * a + b * b} = ${c} cm।`),
        T(`In a right triangle the circumcentre is the midpoint of the hypotenuse, so the hypotenuse is a diameter of the circumcircle.`, `समकोण त्रिभुज में परिकेंद्र कर्ण का मध्य-बिंदु होता है, इसलिए कर्ण परिवृत्त का व्यास है।`, `ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ ਪਰਿਕੇਂਦਰ ਕਰਨ ਦਾ ਮੱਧ ਬਿੰਦੂ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਕਰਨ ਪਰਿਵਰਤੁਲ ਦਾ ਵਿਆਸ ਹੈ।`),
        T(`Circumradius = ${c} ÷ 2 = ${fmt(c / 2)} cm.`, `परिवृत्त की त्रिज्या = ${c} ÷ 2 = ${fmt(c / 2)} cm।`, `ਪਰਿਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ = ${c} ÷ 2 = ${fmt(c / 2)} cm।`),
      ],
      theorems: T("Circumcentre of a right triangle", "समकोण त्रिभुज का परिकेंद्र", "ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਪਰਿਕੇਂਦਰ"),
      value: c / 2, unit: " cm", distractors: [c, (a + b) / 2, (a + b - c) / 2, a * b / c, c / 3], params: { a, b, c },
    };
  }
  if (d === "Medium") {
    const [a, b, c] = pick(r, [[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29], [12, 16, 20]] as const);
    const inr = (a + b - c) / 2;
    return {
      stem: T(`The sides of a right triangle (the two legs and the hypotenuse) are ${a} cm, ${b} cm and ${c} cm. Find the radius of its incircle.`, `एक समकोण त्रिभुज की भुजाएँ (दोनों लंब भुजाएँ और कर्ण) ${a} cm, ${b} cm और ${c} cm हैं। इसके अंतःवृत्त की त्रिज्या ज्ञात कीजिए।`, `ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਦੀਆਂ ਭੁਜਾਵਾਂ (ਦੋਵੇਂ ਲੰਬ ਭੁਜਾਵਾਂ ਅਤੇ ਕਰਨ) ${a} cm, ${b} cm ਅਤੇ ${c} cm ਹਨ। ਇਸ ਦੇ ਅੰਤਰਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`Area = ½ × ${a} × ${b} = ${a * b / 2} cm², and the semi-perimeter s = (${a} + ${b} + ${c}) ÷ 2 = ${(a + b + c) / 2} cm.`, `क्षेत्रफल = ½ × ${a} × ${b} = ${a * b / 2} cm² और अर्ध-परिमाप s = (${a} + ${b} + ${c}) ÷ 2 = ${(a + b + c) / 2} cm।`, `ਖੇਤਰਫਲ = ½ × ${a} × ${b} = ${a * b / 2} cm² ਅਤੇ ਅਰਧ-ਪਰਿਮਾਪ s = (${a} + ${b} + ${c}) ÷ 2 = ${(a + b + c) / 2} cm।`),
        T(`Inradius = Area ÷ s = ${a * b / 2} ÷ ${(a + b + c) / 2} = ${fmt(inr)} cm.`, `अंतःवृत्त की त्रिज्या = क्षेत्रफल ÷ s = ${a * b / 2} ÷ ${(a + b + c) / 2} = ${fmt(inr)} cm।`, `ਅੰਤਰਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ = ਖੇਤਰਫਲ ÷ s = ${a * b / 2} ÷ ${(a + b + c) / 2} = ${fmt(inr)} cm।`),
        T(`Shortcut for a right triangle: (${a} + ${b} − ${c}) ÷ 2 = ${fmt(inr)} cm, the same answer.`, `समकोण त्रिभुज के लिए शॉर्टकट: (${a} + ${b} − ${c}) ÷ 2 = ${fmt(inr)} cm, उत्तर वही आता है।`, `ਸਮਕੋਣ ਤਿਕੋਣ ਲਈ ਸ਼ਾਰਟਕੱਟ: (${a} + ${b} − ${c}) ÷ 2 = ${fmt(inr)} cm, ਉੱਤਰ ਉਹੀ ਆਉਂਦਾ ਹੈ।`),
      ],
      theorems: T("Inradius = Area ÷ semi-perimeter", "अंतःत्रिज्या = क्षेत्रफल ÷ अर्ध-परिमाप", "ਅੰਤਰ-ਤ੍ਰਿਜਿਆ = ਖੇਤਰਫਲ ÷ ਅਰਧ-ਪਰਿਮਾਪ"),
      value: inr, unit: " cm", distractors: [c / 2, (a + b + c) / 2, (a + b) / 2, a * b / c, inr + 1], params: { a, b, c },
    };
  }
  const [a, b, c] = pick(r, [[13, 14, 15], [9, 10, 17], [10, 17, 21], [7, 15, 20], [15, 15, 24], [13, 13, 24]] as const);
  const s = (a + b + c) / 2; const area = Math.sqrt(s * (s - a) * (s - b) * (s - c)); const inr = area / s;
  return {
    stem: T(`The sides of a triangle are ${a} cm, ${b} cm and ${c} cm. Find the radius of its incircle.`, `एक त्रिभुज की भुजाएँ ${a} cm, ${b} cm और ${c} cm हैं। इसके अंतःवृत्त की त्रिज्या ज्ञात कीजिए।`, `ਇੱਕ ਤਿਕੋਣ ਦੀਆਂ ਭੁਜਾਵਾਂ ${a} cm, ${b} cm ਅਤੇ ${c} cm ਹਨ। ਇਸ ਦੇ ਅੰਤਰਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ ਪਤਾ ਕਰੋ।`),
    lines: [
      T(`Semi-perimeter s = (${a} + ${b} + ${c}) ÷ 2 = ${s} cm.`, `अर्ध-परिमाप s = (${a} + ${b} + ${c}) ÷ 2 = ${s} cm।`, `ਅਰਧ-ਪਰਿਮਾਪ s = (${a} + ${b} + ${c}) ÷ 2 = ${s} cm।`),
      T(`Heron's formula: Area = √[${s} × ${s - a} × ${s - b} × ${s - c}] = √${s * (s - a) * (s - b) * (s - c)} = ${fmt(area)} cm².`, `हीरोन सूत्र: क्षेत्रफल = √[${s} × ${s - a} × ${s - b} × ${s - c}] = √${s * (s - a) * (s - b) * (s - c)} = ${fmt(area)} cm²।`, `ਹੀਰੋਨ ਸੂਤਰ: ਖੇਤਰਫਲ = √[${s} × ${s - a} × ${s - b} × ${s - c}] = √${s * (s - a) * (s - b) * (s - c)} = ${fmt(area)} cm²।`),
      T(`Inradius = Area ÷ s = ${fmt(area)} ÷ ${s} = ${fmt(inr)} cm.`, `अंतःवृत्त की त्रिज्या = क्षेत्रफल ÷ s = ${fmt(area)} ÷ ${s} = ${fmt(inr)} cm।`, `ਅੰਤਰਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ = ਖੇਤਰਫਲ ÷ s = ${fmt(area)} ÷ ${s} = ${fmt(inr)} cm।`),
    ],
    theorems: T("Heron's formula, inradius = Area ÷ s", "हीरोन सूत्र, अंतःत्रिज्या = क्षेत्रफल ÷ s", "ਹੀਰੋਨ ਸੂਤਰ, ਅੰਤਰ-ਤ੍ਰਿਜਿਆ = ਖੇਤਰਫਲ ÷ s"),
    value: inr, unit: " cm", distractors: [area / (s * 2), s - a, area / 10, inr + 1.5, inr * 2], params: { a, b, c, s, area },
  };
}

// ---------- 4. concentric circles and a chord ----------
function concentric(r: () => number, d: Diff): Built {
  if (d === "Easy") {
    const [R, rr, h] = pick(r, [[5, 3, 4], [13, 5, 12], [10, 6, 8], [17, 8, 15], [25, 7, 24], [15, 9, 12]] as const);
    return {
      stem: T(`Two concentric circles have radii ${R} cm and ${rr} cm. A chord of the larger circle touches the smaller circle. Find the length of the chord.`, `दो संकेंद्री वृत्तों की त्रिज्याएँ ${R} cm और ${rr} cm हैं। बड़े वृत्त की एक जीवा छोटे वृत्त को स्पर्श करती है। जीवा की लंबाई ज्ञात कीजिए।`, `ਦੋ ਸਮਕੇਂਦਰੀ ਵਰਤੁਲਾਂ ਦੀਆਂ ਤ੍ਰਿਜਿਆਵਾਂ ${R} cm ਅਤੇ ${rr} cm ਹਨ। ਵੱਡੇ ਵਰਤੁਲ ਦੀ ਇੱਕ ਜੀਵਾ ਛੋਟੇ ਵਰਤੁਲ ਨੂੰ ਛੂਹਦੀ ਹੈ। ਜੀਵਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`The chord touches the smaller circle at M, so the radius OM = ${rr} cm is perpendicular to the chord, and M is the midpoint of the chord.`, `जीवा छोटे वृत्त को M पर स्पर्श करती है, इसलिए त्रिज्या OM = ${rr} cm जीवा पर लंब है और M जीवा का मध्य-बिंदु है।`, `ਜੀਵਾ ਛੋਟੇ ਵਰਤੁਲ ਨੂੰ M ਉੱਤੇ ਛੂਹਦੀ ਹੈ, ਇਸ ਲਈ ਤ੍ਰਿਜਿਆ OM = ${rr} cm ਜੀਵਾ ਉੱਤੇ ਲੰਬ ਹੈ ਅਤੇ M ਜੀਵਾ ਦਾ ਮੱਧ ਬਿੰਦੂ ਹੈ।`),
        T(`Half the chord: √(${R}² − ${rr}²) = √(${R * R} − ${rr * rr}) = √${h * h} = ${h} cm.`, `आधी जीवा = √(${R}² − ${rr}²) = √(${R * R} − ${rr * rr}) = √${h * h} = ${h} cm।`, `ਅੱਧੀ ਜੀਵਾ = √(${R}² − ${rr}²) = √(${R * R} − ${rr * rr}) = √${h * h} = ${h} cm।`),
        T(`The full chord is 2 × ${h} = ${2 * h} cm.`, `पूरी जीवा = 2 × ${h} = ${2 * h} cm।`, `ਪੂਰੀ ਜੀਵਾ = 2 × ${h} = ${2 * h} cm।`),
      ],
      theorems: T("Tangent ⟂ radius, perpendicular from the centre bisects a chord", "स्पर्श रेखा ⟂ त्रिज्या, केंद्र से जीवा पर लंब उसे समद्विभाजित करता है", "ਸਪਰਸ਼ ਰੇਖਾ ⟂ ਤ੍ਰਿਜਿਆ, ਕੇਂਦਰ ਤੋਂ ਜੀਵਾ ਉੱਤੇ ਲੰਬ ਉਸ ਨੂੰ ਸਮਦੁਭਾਜਿਤ ਕਰਦਾ ਹੈ"),
      value: 2 * h, unit: " cm", distractors: [h, R + rr, R - rr, 2 * R, 2 * rr + h], params: { R, rr, h },
    };
  }
  if (d === "Medium") {
    const [rr, h, R] = pick(r, [[6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [12, 16, 20]] as const);
    return {
      stem: T(`A chord of length ${2 * h} cm of a circle touches a smaller concentric circle of radius ${rr} cm. Find the radius of the larger circle.`, `एक वृत्त की ${2 * h} cm लंबी जीवा, ${rr} cm त्रिज्या वाले छोटे संकेंद्री वृत्त को स्पर्श करती है। बड़े वृत्त की त्रिज्या ज्ञात कीजिए।`, `ਇੱਕ ਵਰਤੁਲ ਦੀ ${2 * h} cm ਲੰਬੀ ਜੀਵਾ, ${rr} cm ਤ੍ਰਿਜਿਆ ਵਾਲੇ ਛੋਟੇ ਸਮਕੇਂਦਰੀ ਵਰਤੁਲ ਨੂੰ ਛੂਹਦੀ ਹੈ। ਵੱਡੇ ਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`The chord touches the small circle at its midpoint M, so OM = ${rr} cm and OM ⟂ chord. Half the chord is ${2 * h} ÷ 2 = ${h} cm.`, `जीवा छोटे वृत्त को अपने मध्य-बिंदु M पर छूती है, इसलिए OM = ${rr} cm और OM ⟂ जीवा। आधी जीवा = ${2 * h} ÷ 2 = ${h} cm।`, `ਜੀਵਾ ਛੋਟੇ ਵਰਤੁਲ ਨੂੰ ਆਪਣੇ ਮੱਧ ਬਿੰਦੂ M ਉੱਤੇ ਛੂਹਦੀ ਹੈ, ਇਸ ਲਈ OM = ${rr} cm ਅਤੇ OM ⟂ ਜੀਵਾ। ਅੱਧੀ ਜੀਵਾ = ${2 * h} ÷ 2 = ${h} cm।`),
        T(`The radius of the larger circle is the hypotenuse of the right triangle with sides ${rr} and ${h}.`, `बड़े वृत्त की त्रिज्या उस समकोण त्रिभुज का कर्ण है जिसकी भुजाएँ ${rr} और ${h} हैं।`, `ਵੱਡੇ ਵਰਤੁਲ ਦੀ ਤ੍ਰਿਜਿਆ ਉਸ ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਕਰਨ ਹੈ ਜਿਸ ਦੀਆਂ ਭੁਜਾਵਾਂ ${rr} ਅਤੇ ${h} ਹਨ।`),
        T(`R² = ${rr}² + ${h}² = ${rr * rr} + ${h * h} = ${R * R}, so R = ${R} cm.`, `R² = ${rr}² + ${h}² = ${rr * rr} + ${h * h} = ${R * R}, इसलिए R = ${R} cm।`, `R² = ${rr}² + ${h}² = ${rr * rr} + ${h * h} = ${R * R}, ਇਸ ਲਈ R = ${R} cm।`),
      ],
      theorems: T("Tangent ⟂ radius, Pythagoras theorem", "स्पर्श रेखा ⟂ त्रिज्या, पाइथागोरस प्रमेय", "ਸਪਰਸ਼ ਰੇਖਾ ⟂ ਤ੍ਰਿਜਿਆ, ਪਾਇਥਾਗੋਰਸ ਪ੍ਰਮੇਯ"),
      value: R, unit: " cm", distractors: [rr + h, h, 2 * h, R + 1, rr + h / 2], params: { rr, h, R },
    };
  }
  const [R, rr, h] = pick(r, [[5, 3, 4], [13, 5, 12], [10, 6, 8], [17, 8, 15], [25, 7, 24]] as const);
  const chord = 2 * h; const ring = h * h;
  return {
    stem: T(`Two concentric circles form a ring. A chord of the outer circle, ${chord} cm long, touches the inner circle. Find the area of the ring in terms of π.`, `दो संकेंद्री वृत्त एक छल्ला (वलय) बनाते हैं। बाहरी वृत्त की ${chord} cm लंबी एक जीवा भीतरी वृत्त को स्पर्श करती है। छल्ले का क्षेत्रफल π के पदों में ज्ञात कीजिए।`, `ਦੋ ਸਮਕੇਂਦਰੀ ਵਰਤੁਲ ਇੱਕ ਛੱਲਾ (ਵਲਯ) ਬਣਾਉਂਦੇ ਹਨ। ਬਾਹਰੀ ਵਰਤੁਲ ਦੀ ${chord} cm ਲੰਬੀ ਇੱਕ ਜੀਵਾ ਅੰਦਰਲੇ ਵਰਤੁਲ ਨੂੰ ਛੂਹਦੀ ਹੈ। ਛੱਲੇ ਦਾ ਖੇਤਰਫਲ π ਦੇ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`),
    lines: [
      T(`Let the radii be R (outer) and r (inner). The chord touches the inner circle at its midpoint, so half the chord is ${chord} ÷ 2 = ${h} cm.`, `मान लीजिए बाहरी और भीतरी त्रिज्याएँ R और r हैं। जीवा भीतरी वृत्त को अपने मध्य-बिंदु पर छूती है, इसलिए आधी जीवा = ${chord} ÷ 2 = ${h} cm।`, `ਮੰਨ ਲਓ ਬਾਹਰੀ ਅਤੇ ਅੰਦਰਲੀ ਤ੍ਰਿਜਿਆਵਾਂ R ਅਤੇ r ਹਨ। ਜੀਵਾ ਅੰਦਰਲੇ ਵਰਤੁਲ ਨੂੰ ਆਪਣੇ ਮੱਧ ਬਿੰਦੂ ਉੱਤੇ ਛੂਹਦੀ ਹੈ, ਇਸ ਲਈ ਅੱਧੀ ਜੀਵਾ = ${chord} ÷ 2 = ${h} cm।`),
      T(`In the right triangle formed, R² = r² + ${h}², so R² − r² = ${h * h}.`, `बने हुए समकोण त्रिभुज में R² = r² + ${h}², इसलिए R² − r² = ${h * h}।`, `ਬਣੇ ਹੋਏ ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ R² = r² + ${h}², ਇਸ ਲਈ R² − r² = ${h * h}।`),
      T(`Area of the ring = πR² − πr² = π(R² − r²) = ${ring}π cm². The radii themselves are not needed.`, `छल्ले का क्षेत्रफल = πR² − πr² = π(R² − r²) = ${ring}π cm²। त्रिज्याएँ अलग-अलग जानने की ज़रूरत नहीं पड़ी।`, `ਛੱਲੇ ਦਾ ਖੇਤਰਫਲ = πR² − πr² = π(R² − r²) = ${ring}π cm²। ਤ੍ਰਿਜਿਆਵਾਂ ਵੱਖ-ਵੱਖ ਜਾਣਨ ਦੀ ਲੋੜ ਨਹੀਂ ਪਈ।`),
    ],
    theorems: T("Tangent ⟂ radius, area of a ring", "स्पर्श रेखा ⟂ त्रिज्या, छल्ले का क्षेत्रफल", "ਸਪਰਸ਼ ਰੇਖਾ ⟂ ਤ੍ਰਿਜਿਆ, ਛੱਲੇ ਦਾ ਖੇਤਰਫਲ"),
    value: ring, unit: "π cm²", distractors: [chord * chord, (chord * chord) / 2, ring * 2, ring + 4, ring - 4, ring / 2], params: { R, rr, h, chord, ring },
  };
}

// ---------- 5. common tangents ----------
function commonTangent(r: () => number, d: Diff): Built {
  if (d === "Easy") {
    const [r1, r2, dd, L] = pick(r, [[8, 3, 13, 12], [10, 2, 17, 15], [9, 4, 13, 12], [11, 2, 15, 12], [12, 4, 17, 15]] as const);
    return {
      stem: T(`The centres of two circles with radii ${r1} cm and ${r2} cm are ${dd} cm apart. Find the length of a direct common tangent.`, `${r1} cm और ${r2} cm त्रिज्या वाले दो वृत्तों के केंद्रों के बीच की दूरी ${dd} cm है। एक सीधी उभयनिष्ठ स्पर्श रेखा की लंबाई ज्ञात कीजिए।`, `${r1} cm ਅਤੇ ${r2} cm ਤ੍ਰਿਜਿਆ ਵਾਲੇ ਦੋ ਵਰਤੁਲਾਂ ਦੇ ਕੇਂਦਰਾਂ ਵਿਚਕਾਰ ਦੂਰੀ ${dd} cm ਹੈ। ਇੱਕ ਸਿੱਧੀ ਸਾਂਝੀ ਸਪਰਸ਼ ਰੇਖਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`Draw the line joining the centres (${dd} cm) and the two radii to the touching points. Both radii are perpendicular to the tangent.`, `केंद्रों को मिलाने वाली रेखा (${dd} cm) और स्पर्श-बिंदुओं तक की दोनों त्रिज्याएँ खींचिए। दोनों त्रिज्याएँ स्पर्श रेखा पर लंब हैं।`, `ਕੇਂਦਰਾਂ ਨੂੰ ਮਿਲਾਉਣ ਵਾਲੀ ਰੇਖਾ (${dd} cm) ਅਤੇ ਛੂਹ ਬਿੰਦੂਆਂ ਤੱਕ ਦੋਵੇਂ ਤ੍ਰਿਜਿਆਵਾਂ ਖਿੱਚੋ। ਦੋਵੇਂ ਤ੍ਰਿਜਿਆਵਾਂ ਸਪਰਸ਼ ਰੇਖਾ ਉੱਤੇ ਲੰਬ ਹਨ।`),
        T(`This gives a right triangle with hypotenuse ${dd} and one side equal to the difference of the radii, ${r1} − ${r2} = ${r1 - r2}.`, `इससे एक समकोण त्रिभुज बनता है जिसका कर्ण ${dd} है और एक भुजा त्रिज्याओं का अंतर ${r1} − ${r2} = ${r1 - r2} है।`, `ਇਸ ਨਾਲ ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਬਣਦਾ ਹੈ ਜਿਸ ਦਾ ਕਰਨ ${dd} ਹੈ ਅਤੇ ਇੱਕ ਭੁਜਾ ਤ੍ਰਿਜਿਆਵਾਂ ਦਾ ਅੰਤਰ ${r1} − ${r2} = ${r1 - r2} ਹੈ।`),
        T(`Tangent² = ${dd}² − ${r1 - r2}² = ${dd * dd} − ${(r1 - r2) ** 2} = ${L * L}, so the tangent is ${L} cm.`, `स्पर्श रेखा² = ${dd}² − ${r1 - r2}² = ${dd * dd} − ${(r1 - r2) ** 2} = ${L * L}, इसलिए स्पर्श रेखा ${L} cm है।`, `ਸਪਰਸ਼ ਰੇਖਾ² = ${dd}² − ${r1 - r2}² = ${dd * dd} − ${(r1 - r2) ** 2} = ${L * L}, ਇਸ ਲਈ ਸਪਰਸ਼ ਰੇਖਾ ${L} cm ਹੈ।`),
      ],
      theorems: T("Direct common tangent: L² = d² − (r₁ − r₂)²", "सीधी उभयनिष्ठ स्पर्श रेखा: L² = d² − (r₁ − r₂)²", "ਸਿੱਧੀ ਸਾਂਝੀ ਸਪਰਸ਼ ਰੇਖਾ: L² = d² − (r₁ − r₂)²"),
      value: L, unit: " cm", distractors: [Math.sqrt(dd * dd - (r1 + r2) ** 2), dd - (r1 - r2), r1 + r2, Math.sqrt(dd * dd + (r1 - r2) ** 2), L + 1], params: { r1, r2, dd, L },
    };
  }
  if (d === "Medium") {
    const [r1, r2, dd, L] = pick(r, [[5, 3, 17, 15], [4, 1, 13, 12], [6, 2, 17, 15], [3, 2, 13, 12], [9, 6, 17, 8]] as const);
    return {
      stem: T(`The centres of two circles with radii ${r1} cm and ${r2} cm are ${dd} cm apart. Find the length of a transverse (cross) common tangent.`, `${r1} cm और ${r2} cm त्रिज्या वाले दो वृत्तों के केंद्रों के बीच की दूरी ${dd} cm है। एक अनुप्रस्थ (तिरछी) उभयनिष्ठ स्पर्श रेखा की लंबाई ज्ञात कीजिए।`, `${r1} cm ਅਤੇ ${r2} cm ਤ੍ਰਿਜਿਆ ਵਾਲੇ ਦੋ ਵਰਤੁਲਾਂ ਦੇ ਕੇਂਦਰਾਂ ਵਿਚਕਾਰ ਦੂਰੀ ${dd} cm ਹੈ। ਇੱਕ ਆਡੀ (ਤਿਰਛੀ) ਸਾਂਝੀ ਸਪਰਸ਼ ਰੇਖਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`For a transverse tangent the two circles lie on opposite sides of the tangent, so the radii add up: ${r1} + ${r2} = ${r1 + r2} cm.`, `अनुप्रस्थ स्पर्श रेखा में दोनों वृत्त स्पर्श रेखा के विपरीत ओर होते हैं, इसलिए त्रिज्याएँ जुड़ती हैं: ${r1} + ${r2} = ${r1 + r2} cm।`, `ਆਡੀ ਸਪਰਸ਼ ਰੇਖਾ ਵਿੱਚ ਦੋਵੇਂ ਵਰਤੁਲ ਸਪਰਸ਼ ਰੇਖਾ ਦੇ ਉਲਟ ਪਾਸੇ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਤ੍ਰਿਜਿਆਵਾਂ ਜੁੜਦੀਆਂ ਹਨ: ${r1} + ${r2} = ${r1 + r2} cm।`),
        T(`The right triangle has hypotenuse ${dd} (distance between centres) and one side ${r1 + r2}.`, `समकोण त्रिभुज का कर्ण ${dd} (केंद्रों की दूरी) है और एक भुजा ${r1 + r2} है।`, `ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਕਰਨ ${dd} (ਕੇਂਦਰਾਂ ਦੀ ਦੂਰੀ) ਹੈ ਅਤੇ ਇੱਕ ਭੁਜਾ ${r1 + r2} ਹੈ।`),
        T(`Tangent² = ${dd}² − ${r1 + r2}² = ${dd * dd} − ${(r1 + r2) ** 2} = ${L * L}, so the tangent is ${L} cm.`, `स्पर्श रेखा² = ${dd}² − ${r1 + r2}² = ${dd * dd} − ${(r1 + r2) ** 2} = ${L * L}, इसलिए स्पर्श रेखा ${L} cm है।`, `ਸਪਰਸ਼ ਰੇਖਾ² = ${dd}² − ${r1 + r2}² = ${dd * dd} − ${(r1 + r2) ** 2} = ${L * L}, ਇਸ ਲਈ ਸਪਰਸ਼ ਰੇਖਾ ${L} cm ਹੈ।`),
      ],
      theorems: T("Transverse common tangent: L² = d² − (r₁ + r₂)²", "अनुप्रस्थ उभयनिष्ठ स्पर्श रेखा: L² = d² − (r₁ + r₂)²", "ਆਡੀ ਸਾਂਝੀ ਸਪਰਸ਼ ਰੇਖਾ: L² = d² − (r₁ + r₂)²"),
      value: L, unit: " cm", distractors: [Math.sqrt(dd * dd - (r1 - r2) ** 2), dd - r1 - r2, r1 + r2, dd - (r1 - r2), L + 1], params: { r1, r2, dd, L },
    };
  }
  const [a, b, L] = pick(r, [[9, 4, 12], [16, 4, 16], [25, 4, 20], [25, 9, 30], [18, 2, 12], [49, 4, 28]] as const);
  return {
    stem: T(`Two circles of radii ${a} cm and ${b} cm touch each other externally. Find the length of their direct common tangent.`, `${a} cm और ${b} cm त्रिज्या वाले दो वृत्त एक-दूसरे को बाह्य रूप से स्पर्श करते हैं। उनकी सीधी उभयनिष्ठ स्पर्श रेखा की लंबाई ज्ञात कीजिए।`, `${a} cm ਅਤੇ ${b} cm ਤ੍ਰਿਜਿਆ ਵਾਲੇ ਦੋ ਵਰਤੁਲ ਇੱਕ-ਦੂਜੇ ਨੂੰ ਬਾਹਰੋਂ ਛੂਹਦੇ ਹਨ। ਉਨ੍ਹਾਂ ਦੀ ਸਿੱਧੀ ਸਾਂਝੀ ਸਪਰਸ਼ ਰੇਖਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`),
  lines: [
      T(`Circles touching externally have their centres ${a} + ${b} = ${a + b} cm apart.`, `बाह्य रूप से स्पर्श करने वाले वृत्तों के केंद्रों के बीच की दूरी ${a} + ${b} = ${a + b} cm होती है।`, `ਬਾਹਰੋਂ ਛੂਹਣ ਵਾਲੇ ਵਰਤੁਲਾਂ ਦੇ ਕੇਂਦਰਾਂ ਵਿਚਕਾਰ ਦੂਰੀ ${a} + ${b} = ${a + b} cm ਹੁੰਦੀ ਹੈ।`),
      T(`Direct tangent² = (${a + b})² − (${a} − ${b})² = ${(a + b) ** 2} − ${(a - b) ** 2} = ${4 * a * b}.`, `सीधी स्पर्श रेखा² = (${a + b})² − (${a} − ${b})² = ${(a + b) ** 2} − ${(a - b) ** 2} = ${4 * a * b}।`, `ਸਿੱਧੀ ਸਪਰਸ਼ ਰੇਖਾ² = (${a + b})² − (${a} − ${b})² = ${(a + b) ** 2} − ${(a - b) ** 2} = ${4 * a * b}।`),
      T(`That is 4 × ${a} × ${b}, so the tangent is 2√(${a} × ${b}) = 2 × ${L / 2} = ${L} cm.`, `यह 4 × ${a} × ${b} है, इसलिए स्पर्श रेखा = 2√(${a} × ${b}) = 2 × ${L / 2} = ${L} cm।`, `ਇਹ 4 × ${a} × ${b} ਹੈ, ਇਸ ਲਈ ਸਪਰਸ਼ ਰੇਖਾ = 2√(${a} × ${b}) = 2 × ${L / 2} = ${L} cm।`),
    ],
    theorems: T("Externally touching circles: direct tangent = 2√(r₁r₂)", "बाह्य स्पर्शी वृत्त: सीधी स्पर्श रेखा = 2√(r₁r₂)", "ਬਾਹਰੋਂ ਛੂਹਦੇ ਵਰਤੁਲ: ਸਿੱਧੀ ਸਪਰਸ਼ ਰੇਖਾ = 2√(r₁r₂)"),
    value: L, unit: " cm", distractors: [a + b, a - b, Math.sqrt(a * b), 2 * Math.sqrt(a * b) + 2, (a + b) * 2 - 2], params: { a, b, L },
  };
}

// ---------- 6. parallel chords ----------
function parallelChords(r: () => number, d: Diff): Built {
  if (d === "Easy") {
    const [R, h, dist] = pick(r, [[5, 3, 4], [13, 12, 5], [10, 8, 6], [17, 15, 8], [25, 24, 7]] as const);
    return {
      stem: T(`A chord of length ${2 * h} cm is drawn in a circle of radius ${R} cm. How far is the chord from the centre?`, `${R} cm त्रिज्या वाले वृत्त में ${2 * h} cm लंबी एक जीवा खींची गई है। जीवा केंद्र से कितनी दूर है?`, `${R} cm ਤ੍ਰਿਜਿਆ ਵਾਲੇ ਵਰਤੁਲ ਵਿੱਚ ${2 * h} cm ਲੰਬੀ ਇੱਕ ਜੀਵਾ ਖਿੱਚੀ ਗਈ ਹੈ। ਜੀਵਾ ਕੇਂਦਰ ਤੋਂ ਕਿੰਨੀ ਦੂਰ ਹੈ?`),
      lines: [
        T(`The perpendicular from the centre bisects the chord, so half the chord is ${h} cm.`, `केंद्र से डाला गया लंब जीवा को समद्विभाजित करता है, इसलिए आधी जीवा ${h} cm है।`, `ਕੇਂਦਰ ਤੋਂ ਖਿੱਚਿਆ ਲੰਬ ਜੀਵਾ ਨੂੰ ਸਮਦੁਭਾਜਿਤ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਅੱਧੀ ਜੀਵਾ ${h} cm ਹੈ।`),
        T(`Distance² = ${R}² − ${h}² = ${R * R} − ${h * h} = ${dist * dist}.`, `दूरी² = ${R}² − ${h}² = ${R * R} − ${h * h} = ${dist * dist}।`, `ਦੂਰੀ² = ${R}² − ${h}² = ${R * R} − ${h * h} = ${dist * dist}।`),
        T(`So the chord is √${dist * dist} = ${dist} cm from the centre.`, `इसलिए जीवा केंद्र से √${dist * dist} = ${dist} cm दूर है।`, `ਇਸ ਲਈ ਜੀਵਾ ਕੇਂਦਰ ਤੋਂ √${dist * dist} = ${dist} cm ਦੂਰ ਹੈ।`),
      ],
      theorems: T("Perpendicular from the centre bisects a chord", "केंद्र से जीवा पर लंब उसे समद्विभाजित करता है", "ਕੇਂਦਰ ਤੋਂ ਜੀਵਾ ਉੱਤੇ ਲੰਬ ਉਸ ਨੂੰ ਸਮਦੁਭਾਜਿਤ ਕਰਦਾ ਹੈ"),
      value: dist, unit: " cm", distractors: [R - h, h, R, Math.sqrt(R * R + h * h), dist + 1], params: { R, h, dist },
    };
  }
  // Classic pairs: the chord with half-length h has distance dist from the centre, and the other chord swaps the two numbers.
  const [R, hA, dA] = pick(r, [[5, 3, 4], [13, 5, 12], [10, 6, 8], [25, 7, 24], [17, 8, 15]] as const);
  const hh2 = dA;
  const dd2 = hA;
  const total = dA + dd2, diff = Math.abs(dA - dd2);
  const opposite = d === "Medium";
  return {
    stem: T(`In a circle of radius ${R} cm, two parallel chords of lengths ${2 * hA} cm and ${2 * hh2} cm are drawn ${opposite ? "on opposite sides of the centre" : "on the same side of the centre"}. Find the distance between the chords.`,
      `${R} cm त्रिज्या वाले वृत्त में ${2 * hA} cm और ${2 * hh2} cm लंबाई की दो समांतर जीवाएँ केंद्र के ${opposite ? "विपरीत ओर" : "एक ही ओर"} खींची गई हैं। जीवाओं के बीच की दूरी ज्ञात कीजिए।`,
      `${R} cm ਤ੍ਰਿਜਿਆ ਵਾਲੇ ਵਰਤੁਲ ਵਿੱਚ ${2 * hA} cm ਅਤੇ ${2 * hh2} cm ਲੰਬਾਈ ਦੀਆਂ ਦੋ ਸਮਾਂਤਰ ਜੀਵਾਵਾਂ ਕੇਂਦਰ ਦੇ ${opposite ? "ਉਲਟ ਪਾਸੇ" : "ਇੱਕੋ ਪਾਸੇ"} ਖਿੱਚੀਆਂ ਗਈਆਂ ਹਨ। ਜੀਵਾਵਾਂ ਵਿਚਕਾਰ ਦੂਰੀ ਪਤਾ ਕਰੋ।`),
    lines: [
      T(`Distance of the ${2 * hA} cm chord from the centre: √(${R}² − ${hA}²) = √${R * R - hA * hA} = ${dA} cm.`, `${2 * hA} cm वाली जीवा की केंद्र से दूरी: √(${R}² − ${hA}²) = √${R * R - hA * hA} = ${dA} cm।`, `${2 * hA} cm ਵਾਲੀ ਜੀਵਾ ਦੀ ਕੇਂਦਰ ਤੋਂ ਦੂਰੀ: √(${R}² − ${hA}²) = √${R * R - hA * hA} = ${dA} cm।`),
      T(`Distance of the ${2 * hh2} cm chord from the centre: √(${R}² − ${hh2}²) = √${R * R - hh2 * hh2} = ${dd2} cm.`, `${2 * hh2} cm वाली जीवा की केंद्र से दूरी: √(${R}² − ${hh2}²) = √${R * R - hh2 * hh2} = ${dd2} cm।`, `${2 * hh2} cm ਵਾਲੀ ਜੀਵਾ ਦੀ ਕੇਂਦਰ ਤੋਂ ਦੂਰੀ: √(${R}² − ${hh2}²) = √${R * R - hh2 * hh2} = ${dd2} cm।`),
      opposite
        ? T(`The chords are on opposite sides of the centre, so the distances add: ${dA} + ${dd2} = ${total} cm.`, `जीवाएँ केंद्र के विपरीत ओर हैं, इसलिए दूरियाँ जुड़ेंगी: ${dA} + ${dd2} = ${total} cm।`, `ਜੀਵਾਵਾਂ ਕੇਂਦਰ ਦੇ ਉਲਟ ਪਾਸੇ ਹਨ, ਇਸ ਲਈ ਦੂਰੀਆਂ ਜੁੜਨਗੀਆਂ: ${dA} + ${dd2} = ${total} cm।`)
        : T(`The chords are on the same side of the centre, so the distances are subtracted: ${Math.max(dA, dd2)} − ${Math.min(dA, dd2)} = ${diff} cm.`, `जीवाएँ केंद्र के एक ही ओर हैं, इसलिए दूरियाँ घटेंगी: ${Math.max(dA, dd2)} − ${Math.min(dA, dd2)} = ${diff} cm।`, `ਜੀਵਾਵਾਂ ਕੇਂਦਰ ਦੇ ਇੱਕੋ ਪਾਸੇ ਹਨ, ਇਸ ਲਈ ਦੂਰੀਆਂ ਘਟਾਈਆਂ ਜਾਣਗੀਆਂ: ${Math.max(dA, dd2)} − ${Math.min(dA, dd2)} = ${diff} cm।`),
    ],
    theorems: T("Perpendicular from the centre bisects a chord, Pythagoras theorem", "केंद्र से जीवा पर लंब उसे समद्विभाजित करता है, पाइथागोरस प्रमेय", "ਕੇਂਦਰ ਤੋਂ ਜੀਵਾ ਉੱਤੇ ਲੰਬ ਉਸ ਨੂੰ ਸਮਦੁਭਾਜਿਤ ਕਰਦਾ ਹੈ, ਪਾਇਥਾਗੋਰਸ ਪ੍ਰਮੇਯ"),
    value: opposite ? total : diff,
    unit: " cm",
    distractors: opposite ? [diff, hA + hh2, R, 2 * R - 1, total + 2] : [total, hA - hh2 === 0 ? 2 : Math.abs(hA - hh2), R - 1, diff + 2, hA + hh2],
    params: { R, hA, hh2, dA, dd2, opposite: opposite ? 1 : 0 },
  };
}

// ---------- 7. rhombus / trapezium ----------
function rhombusTrapezium(r: () => number, d: Diff): Built {
  if (d === "Easy") {
    const [d1, d2, s] = pick(r, [[24, 10, 13], [16, 12, 10], [30, 16, 17], [48, 14, 25], [18, 24, 15], [32, 24, 20]] as const);
    return {
      stem: T(`The diagonals of a rhombus are ${d1} cm and ${d2} cm. Find the length of its side.`, `एक समचतुर्भुज (रोंबस) के विकर्ण ${d1} cm और ${d2} cm हैं। इसकी भुजा की लंबाई ज्ञात कीजिए।`, `ਇੱਕ ਸਮਚਤੁਰਭੁਜ (ਰੌਂਬਸ) ਦੇ ਵਿਕਰਨ ${d1} cm ਅਤੇ ${d2} cm ਹਨ। ਇਸ ਦੀ ਭੁਜਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`The diagonals of a rhombus cut each other at right angles and bisect each other. So each half-diagonal is ${d1} ÷ 2 = ${d1 / 2} cm and ${d2} ÷ 2 = ${d2 / 2} cm.`, `समचतुर्भुज के विकर्ण एक-दूसरे को समकोण पर समद्विभाजित करते हैं। इसलिए आधे विकर्ण ${d1} ÷ 2 = ${d1 / 2} cm और ${d2} ÷ 2 = ${d2 / 2} cm हैं।`, `ਸਮਚਤੁਰਭੁਜ ਦੇ ਵਿਕਰਨ ਇੱਕ-ਦੂਜੇ ਨੂੰ ਸਮਕੋਣ ਉੱਤੇ ਸਮਦੁਭਾਜਿਤ ਕਰਦੇ ਹਨ। ਇਸ ਲਈ ਅੱਧੇ ਵਿਕਰਨ ${d1} ÷ 2 = ${d1 / 2} cm ਅਤੇ ${d2} ÷ 2 = ${d2 / 2} cm ਹਨ।`),
        T(`A side is the hypotenuse of the right triangle with these two sides: side² = ${d1 / 2}² + ${d2 / 2}² = ${(d1 / 2) ** 2} + ${(d2 / 2) ** 2} = ${s * s}.`, `भुजा इन दोनों भुजाओं वाले समकोण त्रिभुज का कर्ण है: भुजा² = ${d1 / 2}² + ${d2 / 2}² = ${(d1 / 2) ** 2} + ${(d2 / 2) ** 2} = ${s * s}।`, `ਭੁਜਾ ਇਨ੍ਹਾਂ ਦੋ ਭੁਜਾਵਾਂ ਵਾਲੇ ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਕਰਨ ਹੈ: ਭੁਜਾ² = ${d1 / 2}² + ${d2 / 2}² = ${(d1 / 2) ** 2} + ${(d2 / 2) ** 2} = ${s * s}।`),
        T(`So the side is √${s * s} = ${s} cm.`, `इसलिए भुजा = √${s * s} = ${s} cm।`, `ਇਸ ਲਈ ਭੁਜਾ = √${s * s} = ${s} cm।`),
      ],
      theorems: T("Diagonals of a rhombus bisect at right angles", "समचतुर्भुज के विकर्ण समकोण पर समद्विभाजित करते हैं", "ਸਮਚਤੁਰਭੁਜ ਦੇ ਵਿਕਰਨ ਸਮਕੋਣ ਉੱਤੇ ਸਮਦੁਭਾਜਿਤ ਕਰਦੇ ਹਨ"),
      value: s, unit: " cm", distractors: [(d1 + d2) / 2, Math.sqrt(d1 * d1 + d2 * d2), (d1 + d2) / 4, d1 / 2 + d2 / 2 - 1, s + 2], params: { d1, d2, s },
    };
  }
  if (d === "Medium") {
    const [a, b] = pick(r, [[14, 26], [10, 24], [18, 32], [12, 30], [8, 22], [15, 35]] as const);
    const m = (a + b) / 2;
    return {
      stem: T(`In trapezium ABCD, AB ∥ CD, AB = ${a} cm and CD = ${b} cm. P and Q are the midpoints of the non-parallel sides AD and BC. Find PQ.`, `समलंब चतुर्भुज ABCD में AB ∥ CD, AB = ${a} cm और CD = ${b} cm है। P और Q असमांतर भुजाओं AD और BC के मध्य-बिंदु हैं। PQ ज्ञात कीजिए।`, `ਸਮਲੰਬ ਚਤੁਰਭੁਜ ABCD ਵਿੱਚ AB ∥ CD, AB = ${a} cm ਅਤੇ CD = ${b} cm ਹੈ। P ਅਤੇ Q ਗੈਰ-ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ AD ਅਤੇ BC ਦੇ ਮੱਧ ਬਿੰਦੂ ਹਨ। PQ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`The line joining the midpoints of the non-parallel sides of a trapezium is parallel to the two parallel sides.`, `समलंब चतुर्भुज की असमांतर भुजाओं के मध्य-बिंदुओं को मिलाने वाली रेखा दोनों समांतर भुजाओं के समांतर होती है।`, `ਸਮਲੰਬ ਚਤੁਰਭੁਜ ਦੀਆਂ ਗੈਰ-ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ ਦੇ ਮੱਧ ਬਿੰਦੂਆਂ ਨੂੰ ਮਿਲਾਉਣ ਵਾਲੀ ਰੇਖਾ ਦੋਵੇਂ ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ ਦੇ ਸਮਾਂਤਰ ਹੁੰਦੀ ਹੈ।`),
        T(`Its length is half the sum of the parallel sides: PQ = (${a} + ${b}) ÷ 2.`, `इसकी लंबाई समांतर भुजाओं के योग की आधी होती है: PQ = (${a} + ${b}) ÷ 2।`, `ਇਸ ਦੀ ਲੰਬਾਈ ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ ਦੇ ਜੋੜ ਦੀ ਅੱਧੀ ਹੁੰਦੀ ਹੈ: PQ = (${a} + ${b}) ÷ 2।`),
        T(`PQ = ${a + b} ÷ 2 = ${m} cm.`, `PQ = ${a + b} ÷ 2 = ${m} cm।`, `PQ = ${a + b} ÷ 2 = ${m} cm।`),
      ],
      theorems: T("Midsegment of a trapezium", "समलंब चतुर्भुज का मध्य-खंड", "ਸਮਲੰਬ ਚਤੁਰਭੁਜ ਦਾ ਮੱਧ-ਖੰਡ"),
      value: m, unit: " cm", distractors: [(b - a) / 2, a + b, Math.sqrt(a * b), (a + b) / 4, m + 2], params: { a, b, m },
    };
  }
  const [a, b] = pick(r, [[30, 14], [26, 10], [36, 12], [40, 18], [34, 20], [28, 8]] as const);
  const rs = (a - b) / 2;
  return {
    stem: T(`In trapezium ABCD, AB ∥ CD, AB = ${a} cm and CD = ${b} cm. P and Q are the midpoints of the non-parallel sides AD and BC. PQ meets the diagonals AC and BD at R and S. Find RS.`, `समलंब चतुर्भुज ABCD में AB ∥ CD, AB = ${a} cm और CD = ${b} cm है। P और Q असमांतर भुजाओं AD और BC के मध्य-बिंदु हैं। PQ विकर्णों AC और BD को R और S पर काटती है। RS ज्ञात कीजिए।`, `ਸਮਲੰਬ ਚਤੁਰਭੁਜ ABCD ਵਿੱਚ AB ∥ CD, AB = ${a} cm ਅਤੇ CD = ${b} cm ਹੈ। P ਅਤੇ Q ਗੈਰ-ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ AD ਅਤੇ BC ਦੇ ਮੱਧ ਬਿੰਦੂ ਹਨ। PQ ਵਿਕਰਨਾਂ AC ਅਤੇ BD ਨੂੰ R ਅਤੇ S ਉੱਤੇ ਕੱਟਦੀ ਹੈ। RS ਪਤਾ ਕਰੋ।`),
    lines: [
      T(`PQ is the midsegment, so PQ = (${a} + ${b}) ÷ 2 = ${(a + b) / 2} cm.`, `PQ मध्य-खंड है, इसलिए PQ = (${a} + ${b}) ÷ 2 = ${(a + b) / 2} cm।`, `PQ ਮੱਧ-ਖੰਡ ਹੈ, ਇਸ ਲਈ PQ = (${a} + ${b}) ÷ 2 = ${(a + b) / 2} cm।`),
      T(`In triangle ABD, P is the midpoint of AD and PS ∥ AB, so PS is half of AB: PS = ${a} ÷ 2 = ${a / 2} cm.`, `त्रिभुज ABD में P, AD का मध्य-बिंदु है और PS ∥ AB, इसलिए PS = AB का आधा = ${a} ÷ 2 = ${a / 2} cm।`, `ਤਿਕੋਣ ABD ਵਿੱਚ P, AD ਦਾ ਮੱਧ ਬਿੰਦੂ ਹੈ ਅਤੇ PS ∥ AB, ਇਸ ਲਈ PS = AB ਦਾ ਅੱਧਾ = ${a} ÷ 2 = ${a / 2} cm।`),
      T(`In triangle ACD, P is the midpoint of AD and PR ∥ CD, so PR = ${b} ÷ 2 = ${b / 2} cm.`, `त्रिभुज ACD में P, AD का मध्य-बिंदु है और PR ∥ CD, इसलिए PR = ${b} ÷ 2 = ${b / 2} cm।`, `ਤਿਕੋਣ ACD ਵਿੱਚ P, AD ਦਾ ਮੱਧ ਬਿੰਦੂ ਹੈ ਅਤੇ PR ∥ CD, ਇਸ ਲਈ PR = ${b} ÷ 2 = ${b / 2} cm।`),
      T(`RS = PS − PR = ${a / 2} − ${b / 2} = ${rs} cm, which is (${a} − ${b}) ÷ 2.`, `RS = PS − PR = ${a / 2} − ${b / 2} = ${rs} cm, यानी (${a} − ${b}) ÷ 2।`, `RS = PS − PR = ${a / 2} − ${b / 2} = ${rs} cm, ਯਾਨੀ (${a} − ${b}) ÷ 2।`),
    ],
    theorems: T("Midpoint theorem in a trapezium", "समलंब चतुर्भुज में मध्य-बिंदु प्रमेय", "ਸਮਲੰਬ ਚਤੁਰਭੁਜ ਵਿੱਚ ਮੱਧ-ਬਿੰਦੂ ਪ੍ਰਮੇਯ"),
    value: rs, unit: " cm", distractors: [(a + b) / 2, a - b, b / 2, a / 2, rs + 2], params: { a, b, rs },
  };
}

// ---------- 8. angles at triangle centres ----------
function centreAngle(r: () => number, d: Diff): Built {
  const A = pick(r, [40, 44, 48, 50, 52, 56, 58, 62, 64, 66]);
  if (d === "Easy") {
    return {
      stem: T(`O is the circumcentre of the acute triangle ABC and ∠BAC = ${A}°. Find ∠BOC.`, `O न्यूनकोण त्रिभुज ABC का परिकेंद्र है और ∠BAC = ${A}° है। ∠BOC ज्ञात कीजिए।`, `O ਨਿਊਨਕੋਣ ਤਿਕੋਣ ABC ਦਾ ਪਰਿਕੇਂਦਰ ਹੈ ਅਤੇ ∠BAC = ${A}° ਹੈ। ∠BOC ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`Points A, B and C lie on the circle with centre O. The angle at the centre is twice the angle at the circumference on the same arc BC.`, `बिंदु A, B और C केंद्र O वाले वृत्त पर हैं। चाप BC पर केंद्र पर बना कोण परिधि पर बने कोण का दोगुना होता है।`, `ਬਿੰਦੂ A, B ਅਤੇ C ਕੇਂਦਰ O ਵਾਲੇ ਵਰਤੁਲ ਉੱਤੇ ਹਨ। ਚਾਪ BC ਉੱਤੇ ਕੇਂਦਰ ਉੱਤੇ ਬਣਿਆ ਕੋਣ ਘੇਰੇ ਉੱਤੇ ਬਣੇ ਕੋਣ ਦਾ ਦੁੱਗਣਾ ਹੁੰਦਾ ਹੈ।`),
        T(`∠BOC = 2 × ∠BAC = 2 × ${A}° = ${2 * A}°.`, `∠BOC = 2 × ∠BAC = 2 × ${A}° = ${2 * A}°।`, `∠BOC = 2 × ∠BAC = 2 × ${A}° = ${2 * A}°।`),
      ],
      theorems: T("Angle at the centre = 2 × angle at the circumference", "केंद्र पर कोण = परिधि पर कोण का 2 गुना", "ਕੇਂਦਰ ਉੱਤੇ ਕੋਣ = ਘੇਰੇ ਉੱਤੇ ਕੋਣ ਦਾ 2 ਗੁਣਾ"),
      value: 2 * A, unit: "°", distractors: [180 - A, 90 + A / 2, A, 180 - 2 * A, 90 - A], params: { A, v: 2 * A },
    };
  }
  if (d === "Medium") {
    return {
      stem: T(`H is the orthocentre of the acute triangle ABC and ∠BAC = ${A}°. Find ∠BHC.`, `H न्यूनकोण त्रिभुज ABC का लंबकेंद्र है और ∠BAC = ${A}° है। ∠BHC ज्ञात कीजिए।`, `H ਨਿਊਨਕੋਣ ਤਿਕੋਣ ABC ਦਾ ਲੰਬਕੇਂਦਰ ਹੈ ਅਤੇ ∠BAC = ${A}° ਹੈ। ∠BHC ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`Let the altitudes from B and C meet AC at E and AB at F. In quadrilateral AFHE, ∠AFH = ∠AEH = 90°.`, `मान लीजिए B और C से डाले गए लंब क्रमशः AC को E पर और AB को F पर मिलते हैं। चतुर्भुज AFHE में ∠AFH = ∠AEH = 90°।`, `ਮੰਨ ਲਓ B ਅਤੇ C ਤੋਂ ਖਿੱਚੇ ਲੰਬ ਕ੍ਰਮਵਾਰ AC ਨੂੰ E ਉੱਤੇ ਅਤੇ AB ਨੂੰ F ਉੱਤੇ ਮਿਲਦੇ ਹਨ। ਚਤੁਰਭੁਜ AFHE ਵਿੱਚ ∠AFH = ∠AEH = 90°।`),
        T(`The angles of a quadrilateral add up to 360°, so ∠FHE = 360° − 90° − 90° − ${A}° = ${180 - A}°.`, `चतुर्भुज के कोणों का योग 360° होता है, इसलिए ∠FHE = 360° − 90° − 90° − ${A}° = ${180 - A}°।`, `ਚਤੁਰਭੁਜ ਦੇ ਕੋਣਾਂ ਦਾ ਜੋੜ 360° ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ∠FHE = 360° − 90° − 90° − ${A}° = ${180 - A}°।`),
        T(`∠BHC and ∠FHE are vertically opposite angles, so ∠BHC = ${180 - A}°.`, `∠BHC और ∠FHE शीर्षाभिमुख कोण हैं, इसलिए ∠BHC = ${180 - A}°।`, `∠BHC ਅਤੇ ∠FHE ਸਿਖਰ-ਉਲਟ ਕੋਣ ਹਨ, ਇਸ ਲਈ ∠BHC = ${180 - A}°।`),
      ],
      theorems: T("Angle at the orthocentre = 180° − A", "लंबकेंद्र पर कोण = 180° − A", "ਲੰਬਕੇਂਦਰ ਉੱਤੇ ਕੋਣ = 180° − A"),
      value: 180 - A, unit: "°", distractors: [2 * A, 90 + A / 2, A, 90 - A, 180 - 2 * A], params: { A, v: 180 - A },
    };
  }
  return {
    stem: T(`O is the circumcentre of the acute triangle ABC and ∠BAC = ${A}°. Find ∠OBC.`, `O न्यूनकोण त्रिभुज ABC का परिकेंद्र है और ∠BAC = ${A}° है। ∠OBC ज्ञात कीजिए।`, `O ਨਿਊਨਕੋਣ ਤਿਕੋਣ ABC ਦਾ ਪਰਿਕੇਂਦਰ ਹੈ ਅਤੇ ∠BAC = ${A}° ਹੈ। ∠OBC ਪਤਾ ਕਰੋ।`),
    lines: [
      T(`The angle at the centre on arc BC is ∠BOC = 2 × ${A}° = ${2 * A}°.`, `चाप BC पर केंद्र पर बना कोण ∠BOC = 2 × ${A}° = ${2 * A}° है।`, `ਚਾਪ BC ਉੱਤੇ ਕੇਂਦਰ ਉੱਤੇ ਬਣਿਆ ਕੋਣ ∠BOC = 2 × ${A}° = ${2 * A}° ਹੈ।`),
      T(`OB and OC are radii, so triangle OBC is isosceles and ∠OBC = ∠OCB.`, `OB और OC त्रिज्याएँ हैं, इसलिए त्रिभुज OBC समद्विबाहु है और ∠OBC = ∠OCB।`, `OB ਅਤੇ OC ਤ੍ਰਿਜਿਆਵਾਂ ਹਨ, ਇਸ ਲਈ ਤਿਕੋਣ OBC ਸਮਦੁਬਾਹੂ ਹੈ ਅਤੇ ∠OBC = ∠OCB।`),
      T(`∠OBC = (180° − ${2 * A}°) ÷ 2 = ${90 - A}°.`, `∠OBC = (180° − ${2 * A}°) ÷ 2 = ${90 - A}°।`, `∠OBC = (180° − ${2 * A}°) ÷ 2 = ${90 - A}°।`),
    ],
    theorems: T("Angle at the centre, isosceles triangle", "केंद्र पर कोण, समद्विबाहु त्रिभुज", "ਕੇਂਦਰ ਉੱਤੇ ਕੋਣ, ਸਮਦੁਬਾਹੂ ਤਿਕੋਣ"),
    value: 90 - A, unit: "°", distractors: [A, 2 * A, 180 - 2 * A, 90 + A, 180 - A], params: { A, v: 90 - A },
  };
}

// ---------- 9. medians, parallelogram law ----------
const MEDIAN_CASES: Array<[number, number, number, number]> = (() => {
  const out: Array<[number, number, number, number]> = [];
  for (let b = 5; b <= 30; b++) for (let c = b; c <= 30; c++) for (let a = Math.abs(b - c) + 1; a < b + c && a <= 30; a++) {
    if (a % 2) continue; // the midpoint D then has integer coordinates along BC
    const v = 2 * b * b + 2 * c * c - a * a;
    if (v % 4 === 0 && isSq(v / 4) && Math.sqrt(v / 4) >= 5 && b !== c) out.push([a, b, c, Math.sqrt(v / 4)]);
  }
  return out;
})();
const PLAW_CASES: Array<[number, number, number, number]> = (() => {
  const out: Array<[number, number, number, number]> = [];
  for (let a = 5; a <= 25; a++) for (let b = a + 1; b <= 25; b++) for (let d1 = 5; d1 < a + b; d1++) {
    const v = 2 * a * a + 2 * b * b - d1 * d1;
    if (v > 0 && isSq(v) && Math.sqrt(v) !== d1 && Math.sqrt(v) < a + b) out.push([a, b, d1, Math.sqrt(v)]);
  }
  return out;
})();
function medians(r: () => number, d: Diff): Built {
  if (d === "Easy") {
    const [a, b, d1, d2] = pick(r, PLAW_CASES.filter(([, , x]) => x <= 25).slice(0, 40));
    return {
      stem: T(`In parallelogram ABCD, AB = ${a} cm, BC = ${b} cm and the diagonal AC = ${d1} cm. Find the other diagonal BD.`, `समांतर चतुर्भुज ABCD में AB = ${a} cm, BC = ${b} cm और विकर्ण AC = ${d1} cm है। दूसरा विकर्ण BD ज्ञात कीजिए।`, `ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ABCD ਵਿੱਚ AB = ${a} cm, BC = ${b} cm ਅਤੇ ਵਿਕਰਨ AC = ${d1} cm ਹੈ। ਦੂਜਾ ਵਿਕਰਨ BD ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`In a parallelogram, the sum of the squares of the diagonals equals the sum of the squares of all four sides: AC² + BD² = 2(AB² + BC²).`, `समांतर चतुर्भुज में विकर्णों के वर्गों का योग चारों भुजाओं के वर्गों के योग के बराबर होता है: AC² + BD² = 2(AB² + BC²)।`, `ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਵਿੱਚ ਵਿਕਰਨਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਜੋੜ ਚਾਰੇ ਭੁਜਾਵਾਂ ਦੇ ਵਰਗਾਂ ਦੇ ਜੋੜ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ: AC² + BD² = 2(AB² + BC²)।`),
        T(`${d1}² + BD² = 2 × (${a}² + ${b}²) = 2 × ${a * a + b * b} = ${2 * (a * a + b * b)}.`, `${d1}² + BD² = 2 × (${a}² + ${b}²) = 2 × ${a * a + b * b} = ${2 * (a * a + b * b)}।`, `${d1}² + BD² = 2 × (${a}² + ${b}²) = 2 × ${a * a + b * b} = ${2 * (a * a + b * b)}।`),
        T(`BD² = ${2 * (a * a + b * b)} − ${d1 * d1} = ${d2 * d2}, so BD = ${d2} cm.`, `BD² = ${2 * (a * a + b * b)} − ${d1 * d1} = ${d2 * d2}, इसलिए BD = ${d2} cm।`, `BD² = ${2 * (a * a + b * b)} − ${d1 * d1} = ${d2 * d2}, ਇਸ ਲਈ BD = ${d2} cm।`),
      ],
      theorems: T("Parallelogram law", "समांतर चतुर्भुज नियम", "ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਨਿਯਮ"),
      value: d2, unit: " cm", distractors: [a + b - d1, Math.abs(a - b) + d1, Math.sqrt(a * a + b * b), (a + b) / 2 + 2, d2 + 2], params: { a, b, d1, d2 },
    };
  }
  if (d === "Medium") {
    const [a, b, c, m] = pick(r, MEDIAN_CASES.slice(0, 60));
    return {
      stem: T(`In triangle ABC, AB = ${c} cm, AC = ${b} cm and BC = ${a} cm. D is the midpoint of BC. Find the length of the median AD.`, `त्रिभुज ABC में AB = ${c} cm, AC = ${b} cm और BC = ${a} cm है। D, BC का मध्य-बिंदु है। माध्यिका AD की लंबाई ज्ञात कीजिए।`, `ਤਿਕੋਣ ABC ਵਿੱਚ AB = ${c} cm, AC = ${b} cm ਅਤੇ BC = ${a} cm ਹੈ। D, BC ਦਾ ਮੱਧ ਬਿੰਦੂ ਹੈ। ਮੱਧਿਕਾ AD ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`),
      lines: [
        T(`Apollonius theorem: AB² + AC² = 2(AD² + BD²), where BD = ${a} ÷ 2 = ${a / 2} cm.`, `अपोलोनियस प्रमेय: AB² + AC² = 2(AD² + BD²), जहाँ BD = ${a} ÷ 2 = ${a / 2} cm।`, `ਅਪੋਲੋਨੀਅਸ ਪ੍ਰਮੇਯ: AB² + AC² = 2(AD² + BD²), ਜਿੱਥੇ BD = ${a} ÷ 2 = ${a / 2} cm।`),
        T(`${c}² + ${b}² = ${c * c + b * b}, so AD² + ${(a / 2) ** 2} = ${(c * c + b * b) / 2}.`, `${c}² + ${b}² = ${c * c + b * b}, इसलिए AD² + ${(a / 2) ** 2} = ${(c * c + b * b) / 2}।`, `${c}² + ${b}² = ${c * c + b * b}, ਇਸ ਲਈ AD² + ${(a / 2) ** 2} = ${(c * c + b * b) / 2}।`),
        T(`AD² = ${(c * c + b * b) / 2} − ${(a / 2) ** 2} = ${m * m}, so AD = ${m} cm.`, `AD² = ${(c * c + b * b) / 2} − ${(a / 2) ** 2} = ${m * m}, इसलिए AD = ${m} cm।`, `AD² = ${(c * c + b * b) / 2} − ${(a / 2) ** 2} = ${m * m}, ਇਸ ਲਈ AD = ${m} cm।`),
      ],
      theorems: T("Apollonius theorem", "अपोलोनियस प्रमेय", "ਅਪੋਲੋਨੀਅਸ ਪ੍ਰਮੇਯ"),
      value: m, unit: " cm", distractors: [(b + c) / 2, Math.sqrt(b * b + c * c) / 2, a / 2, (b + c - a) / 2, m + 2], params: { a, b, c, m },
    };
  }
  const [x, y, z] = pick(r, [[6, 8, 10], [10, 24, 26], [12, 16, 20], [8, 15, 17], [18, 24, 30], [20, 48, 52]] as const);
  const sumSq = x * x + y * y + z * z; const ans = (3 * sumSq) / 4;
  return {
    stem: T(`The sides of a triangle are ${x} cm, ${y} cm and ${z} cm. Find the sum of the squares of its three medians.`, `एक त्रिभुज की भुजाएँ ${x} cm, ${y} cm और ${z} cm हैं। इसकी तीनों माध्यिकाओं के वर्गों का योग ज्ञात कीजिए।`, `ਇੱਕ ਤਿਕੋਣ ਦੀਆਂ ਭੁਜਾਵਾਂ ${x} cm, ${y} cm ਅਤੇ ${z} cm ਹਨ। ਇਸ ਦੀਆਂ ਤਿੰਨੋਂ ਮੱਧਿਕਾਵਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਜੋੜ ਪਤਾ ਕਰੋ।`),
    lines: [
      T(`For any triangle, (sum of the squares of the medians) = ¾ × (sum of the squares of the sides).`, `किसी भी त्रिभुज में (माध्यिकाओं के वर्गों का योग) = ¾ × (भुजाओं के वर्गों का योग)।`, `ਕਿਸੇ ਵੀ ਤਿਕੋਣ ਵਿੱਚ (ਮੱਧਿਕਾਵਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਜੋੜ) = ¾ × (ਭੁਜਾਵਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਜੋੜ)।`),
      T(`Sum of the squares of the sides = ${x}² + ${y}² + ${z}² = ${x * x} + ${y * y} + ${z * z} = ${sumSq}.`, `भुजाओं के वर्गों का योग = ${x}² + ${y}² + ${z}² = ${x * x} + ${y * y} + ${z * z} = ${sumSq}।`, `ਭੁਜਾਵਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਜੋੜ = ${x}² + ${y}² + ${z}² = ${x * x} + ${y * y} + ${z * z} = ${sumSq}।`),
      T(`Sum of the squares of the medians = ¾ × ${sumSq} = ${fmt(ans)} cm².`, `माध्यिकाओं के वर्गों का योग = ¾ × ${sumSq} = ${fmt(ans)} cm²।`, `ਮੱਧਿਕਾਵਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਜੋੜ = ¾ × ${sumSq} = ${fmt(ans)} cm²।`),
    ],
    theorems: T("Sum of squares of medians = ¾ × sum of squares of sides", "माध्यिकाओं के वर्गों का योग = ¾ × भुजाओं के वर्गों का योग", "ਮੱਧਿਕਾਵਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਜੋੜ = ¾ × ਭੁਜਾਵਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਜੋੜ"),
    value: ans, unit: " cm²", distractors: [sumSq, sumSq / 2, (sumSq * 3) / 2, sumSq / 4, ans + 10], params: { x, y, z, sumSq, ans },
  };
}

const BUILD: Record<GeoCp015Mode, (r: () => number, d: Diff) => Built> = {
  findLadderPoleRightTriangleLength: ladder,
  findAltitudeOrSegmentOnHypotenuse: altitude,
  findRightTriangleInradiusCircumradius: radii,
  findConcentricCircleChordRelation: concentric,
  findCommonTangentLengthOrCentreDistance: commonTangent,
  findParallelChordsDistance: parallelChords,
  findRhombusTrapeziumLength: rhombusTrapezium,
  findTriangleCentreAngle: centreAngle,
  findMedianParallelogramRelation: medians,
};

export function isGeoCp015Selector(value: unknown): boolean {
  const s = String(value ?? "").trim().toUpperCase();
  return s === GEO_CP015_ID || s === GEO_CP015_PACKAGE_ID || s.startsWith(`${GEO_CP015_PACKAGE_ID}-QL-`);
}

export function generateGeoCp015Item(input: { qlId?: string; difficulty?: string; seed?: string; language?: GeoCp015Lang; index?: number }) {
  const language = input.language ?? "en";
  const wanted = DIFFS.find((d) => d.toLowerCase() === String(input.difficulty ?? "").toLowerCase());
  const pool = GEO_CP015_ENTRIES.filter((e) => (!input.qlId || e.qlId === input.qlId) && (!wanted || e.difficulty === wanted));
  if (!pool.length) throw new Error(`GEO-CP-015 has no QL matching ${input.qlId ?? ""} ${input.difficulty ?? ""}`.trim());
  const seed = `${input.seed ?? "geo-cp015"}:${input.index ?? 0}`;
  const r0 = rng(seed);
  const entry = pool[Math.floor(r0() * pool.length) % pool.length]!;
  const built = BUILD[entry.solveMode](rng(`${seed}:${entry.qlId}`), entry.difficulty);
  const text = (n: number) => `${fmt(n)}${built.unit}`;
  const correct = built.value;
  if (!Number.isFinite(correct) || correct <= 0 || Math.abs(Number(fmt(correct)) - correct) > 1e-9) {
    throw new Error(`Inexact GEO-CP-015 answer for ${entry.qlId}`);
  }
  const ro = rng(`${seed}:opts`);
  const seen = new Set<string>([fmt(correct)]);
  const opts: number[] = [];
  for (const dn of built.distractors) { const k = fmt(dn); if (dn > 0 && Number.isFinite(dn) && !seen.has(k)) { seen.add(k); opts.push(dn); } }
  for (let i = 1; opts.length < 3; i++) { const dn = correct + i * Math.max(1, Math.round(correct / 10)); const k = fmt(dn); if (!seen.has(k)) { seen.add(k); opts.push(dn); } }
  const all = [correct, ...opts.slice(0, 3)].map((v, i) => ({ v, i }));
  for (let k = all.length - 1; k > 0; k--) { const j = Math.floor(ro() * (k + 1)); [all[k], all[j]] = [all[j]!, all[k]!]; }
  const options = all.map((x) => text(x.v));
  const correctIndex = all.findIndex((x) => x.i === 0);
  const lines = built.lines.map((l) => l[language]);
  return {
    entry, seed, language, params: built.params,
    stem: built.stem[language], options, correctIndex, answer: options[correctIndex]!,
    explanationLines: lines, theoremNames: [built.theorems[language]],
    value: correct,
  };
}

type StudioRequest = { questionLanguageId?: unknown; canonicalProblemId?: unknown; cpId?: unknown; difficulty?: unknown; language?: unknown; count?: unknown; seed?: string };

function toStudioPreview(item: ReturnType<typeof generateGeoCp015Item>, ctx: { index: number; count: number; seed: string }) {
  const { entry } = item;
  const questionId = `GEO-001:${entry.qlId}:${GEO_CP015_RELEASE}:${ctx.seed}`;
  const traceability = Object.freeze({
    packageId: "GEO-001", cpId: GEO_CP015_ID, qlId: entry.qlId, canonicalSolveModeFamilyId: entry.solveMode,
    prototypeId: `${GEO_CP015_RELEASE}:${entry.solveMode}`, prototypeSolveMode: entry.solveMode, variantIndex: 0,
    examProfile: entry.examProfile, integrationAuthority: GEO_CP015_RELEASE,
  });
  const canonicalAnswer = { kind: "symbolic", value: item.answer, display: item.answer, rendered: item.answer, rounding: "exact" };
  const validation = { valid: true, fourDistinctOptions: new Set(item.options).size === 4, exactlyOneCorrect: true, answerParity: true, teachingStepsPresent: item.explanationLines.length >= 2 };
  return {
    text: item.stem, stem: item.stem, options: [...item.options], correct: item.correctIndex, correctIndex: item.correctIndex,
    explanation: item.explanationLines.join("\n"),
    packageExplanation: { lines: item.explanationLines, theoremNames: item.theoremNames },
    difficulty: entry.difficulty, difficultyLabel: entry.difficulty,
    patternId: "GEO-001", packageId: "GEO-001", section: "Quant", topic: "Advanced Mathematics", subtopic: "Geometry",
    generationBackend: "quant-v4", debugSource: "geo-cp015-exam-gap-runtime",
    semanticMetadata: traceability, traceability, validation, questionId, seed: ctx.seed,
    answer: item.answer, canonicalAnswer,
    runtimeMode: "QUESTION_STUDIO_ACTIVE", reviewStatus: "ON_REQUEST_EXAM_GAP_REVIEW", reviewOnly: true, onRequestOnly: true,
    questionStudioDiscoverable: true, questionBankStatus: "NOT_STORED", questionBankWritable: false,
    testEligibility: "INELIGIBLE", testEligible: false, publiclyPublishable: false,
    packageSource: "geo-cp015-exam-gap-runtime", taskKind: entry.solveMode, language: item.language,
    qlId: entry.qlId, qlName: entry.solveMode, canonicalProblemId: GEO_CP015_ID, questionLanguageId: entry.qlId,
    explanationId: `${entry.qlId}:${item.language}:EXP`, stemSvg: null, renderer: "text",
    metadata: { language: item.language, packageId: "GEO-001", canonicalProblemId: GEO_CP015_ID, qlId: entry.qlId, prototypeSolveMode: entry.solveMode, examProfile: entry.examProfile },
    questionIndex: ctx.index, questionCount: ctx.count, proceduralLogic: item.params, logic: item.params,
    debugMetadata: { generationDomain: "quant-v4", selectedPattern: "GEO-001", selectedMotif: GEO_CP015_ID, canonicalProblemId: GEO_CP015_ID, qlId: entry.qlId, taskKind: entry.solveMode, questionIndex: ctx.index, questionCount: ctx.count, questionId, packageSource: "geo-cp015-exam-gap-runtime", seed: ctx.seed, validatorReports: validation },
  };
}

export function generateGeoCp015StudioBatch(request: StudioRequest) {
  const language = String(request.language ?? "en").trim().toLowerCase();
  if (language !== "en" && language !== "hi" && language !== "pa") throw new Error(`GEO-CP-015 does not support language ${language}.`);
  const count = Math.min(200, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
  const ql = String(request.questionLanguageId ?? "").trim();
  const cpRaw = String(request.canonicalProblemId ?? request.cpId ?? "").trim();
  const qlId = ql && ql.toUpperCase().startsWith(`${GEO_CP015_PACKAGE_ID}-QL-`) ? ql.toUpperCase() : undefined;
  if (ql && !qlId) throw new Error(`Unknown question language '${ql}' for GEO-CP-015.`);
  if (qlId && !GEO_CP015_ENTRIES.some((e) => e.qlId === qlId)) throw new Error(`Unknown question language '${ql}' for GEO-CP-015.`);
  if (cpRaw && cpRaw.toUpperCase() !== GEO_CP015_ID && cpRaw.toUpperCase() !== GEO_CP015_PACKAGE_ID) throw new Error(`Unknown canonical problem '${cpRaw}' for GEO-CP-015.`);
  const batchSeed = request.seed ?? `quant-v4:GEO-CP015:${language}:${Date.now()}:${Math.random().toString(36).slice(2)}`;
  const questions: ReturnType<typeof toStudioPreview>[] = [];
  // Draw each eligible type once before repeating it within the batch.
  const requested = String(request.difficulty ?? "").trim().toLowerCase();
  const difficulty = requested === "moderate" ? "medium" : requested;
  const eligible = GEO_CP015_ENTRIES.filter(e =>
    (!qlId || qlId === e.qlId) && (!difficulty || difficulty === "mixed" || e.difficulty.toLowerCase() === difficulty));
  if (!eligible.length) throw new Error(`GEO-CP-015 has no QL matching ${qlId ?? ""} ${difficulty}`);
  const draw = rng(batchSeed + ":types");
  const pending: GeoCp015Entry[] = [];
  for (let i = 0; i < count; i++) {
    if (!pending.length) pending.push(...eligible);
    const entry = pending.splice(Math.floor(draw() * pending.length), 1)[0]!;
    const item = generateGeoCp015Item({ qlId: entry.qlId, seed: batchSeed, language, index: i });
    questions.push(toStudioPreview(item, { index: i + 1, count, seed: `${batchSeed}:${i}` }));
  }
  return {
    generationContext: {
      generationDomain: "quant-v4", seed: batchSeed, timestamp: Date.now(), runtimeMode: "QUESTION_STUDIO_ACTIVE", reviewStatus: "ON_REQUEST_EXAM_GAP_REVIEW",
      questionStudioDiscoverable: true, questionBankStatus: "NOT_STORED", questionBankWritable: false, testEligibility: "INELIGIBLE", testEligible: false, publiclyPublishable: false,
      language, packageId: "GEO-001", canonicalProblemId: GEO_CP015_ID, questionLanguageId: qlId ?? "MIXED", lifecyclePolicy: "ON_REQUEST_EXAM_GAP_CHECKPOINT",
    },
    questionPackages: questions,
    questions,
  };
}
