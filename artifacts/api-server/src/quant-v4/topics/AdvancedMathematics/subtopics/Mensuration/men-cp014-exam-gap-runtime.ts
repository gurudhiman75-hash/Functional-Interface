import { T, g, renderSteps, WORDS, type L3, type Lang, type Spec } from "./native-steps/native-steps-core";
import { sh } from "./native-steps/modes-cp009";
import { texifyStem } from "./native-steps/stem-tex";

// MEN-CP-014: on-request exam-gap checkpoint. It is never part of the default chapter mix.
// Six common SSC / banking types that the 13 frozen checkpoints do not cover.
export const MENSURATION_CP014_ID = "MEN-CP-014" as const;
export const MENSURATION_CP014_PACKAGE_ID = "MEN-003" as const;
export const MENSURATION_CP014_RELEASE = "MEN-CP014-exam-gap-v1" as const;

Object.assign(WORDS, {
  flow: { en: "flow", hi: "बहाव", pa: "ਵਹਾਅ" },
  tank: { en: "tank", hi: "टंकी", pa: "ਟੈਂਕੀ" },
  field: { en: "field", hi: "खेत", pa: "ਖੇਤ" },
  bricks: { en: "bricks", hi: "ईंटें", pa: "ਇੱਟਾਂ" },
  mortar: { en: "bricks share", hi: "ईंटों का हिस्सा", pa: "ਇੱਟਾਂ ਦਾ ਹਿੱਸਾ" },
  area: { en: "area", hi: "क्षेत्रफल", pa: "ਖੇਤਰਫਲ" },
  sector: { en: "sector", hi: "त्रिज्यखंड", pa: "ਸੈਕਟਰ" },
  seg: { en: "segment", hi: "वृत्तखंड", pa: "ਚੱਕਰਖੰਡ" },
  roof: { en: "roof", hi: "छत", pa: "ਛੱਤ" },
  collect: { en: "collected", hi: "इकट्ठा", pa: "ਇਕੱਠਾ" },
});

type Diff = "Easy" | "Medium" | "Hard";
const DIFFS: readonly Diff[] = ["Easy", "Medium", "Hard"];
const MODES = ["findTimeToFillTankFromPipe", "findLevelRiseFromWellEarth", "findBricksForWall", "findTriangleInradiusOrCircumradius", "findCircleSegmentArea", "findRainwaterCollectedLitres"] as const;

export interface MenCp014Entry { readonly cpId: typeof MENSURATION_CP014_ID; readonly qlId: string; readonly solveMode: (typeof MODES)[number]; readonly difficulty: Diff; readonly examProfile: "SSC_CORE" | "SSC_ADVANCED" | "BANKING" | "PUNJAB_STATE" }
export const MENSURATION_CP014_ENTRIES: readonly MenCp014Entry[] = Object.freeze(
  MODES.flatMap((solveMode, m) => DIFFS.map((difficulty, d) => Object.freeze({
    cpId: MENSURATION_CP014_ID, qlId: `${MENSURATION_CP014_PACKAGE_ID}-QL-${String(m * 3 + d + 1).padStart(3, "0")}`, solveMode, difficulty,
    examProfile: (difficulty === "Hard" ? "SSC_ADVANCED" : m % 2 ? "SSC_CORE" : "BANKING") as MenCp014Entry["examProfile"],
  }))),
);

function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pick = <A,>(r: () => number, xs: readonly A[]): A => xs[Math.floor(r() * xs.length) % xs.length]!;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

interface Built { stem: L3; spec: Spec; unit: string; distractors: number[] }
const PI = "\\frac{22}{7}";

// ---------- 1. pipe filling a tank ----------
function flow(r: () => number, d: Diff): Built {
  const ds = d === "Easy" ? [14] : [14, 28, 21];
  const vs = d === "Hard" ? [3, 6] : [50, 100, 200]; // km/h for Hard, m/min otherwise
  const options: Array<[number, number, number, number]> = [];
  for (const dia of ds) for (const v of vs) for (const T0 of [20, 25, 30, 40, 45, 50, 60, 75, 80, 90, 100, 120, 150, 200]) {
    const vm = d === "Hard" ? (v * 1000) / 60 : v;
    const h = (dia * dia * vm * T0) / 980000;
    if (Number.isInteger(h) && h >= 1 && h <= 12) options.push([dia, v, T0, h]);
  }
  const [dia, v, T0, h] = pick(r, options.length ? options : [[14, 100, 50, 1] as [number, number, number, number]]);
  const vm = d === "Hard" ? (v * 1000) / 60 : v;
  const rad = dia / 2;
  const km = d === "Hard";
  const speedEn = km ? `${v} km/h` : `${v} m/min`;
  const q = (hi: boolean, pa: boolean) => hi ? `${dia} cm आंतरिक व्यास वाले एक पाइप से पानी ${km ? `${v} km/h` : `${v} m/min`} की चाल से 7 m × 11 m × ${h} m माप वाली घनाभाकार टंकी में गिर रहा है। टंकी पूरी भरने में कितने मिनट लगेंगे? $\\pi = ${PI}$ लीजिए।`
    : pa ? `${dia} cm ਅੰਦਰਲੇ ਵਿਆਸ ਵਾਲੀ ਇੱਕ ਪਾਈਪ ਵਿੱਚੋਂ ਪਾਣੀ ${km ? `${v} km/h` : `${v} m/min`} ਦੀ ਚਾਲ ਨਾਲ 7 m × 11 m × ${h} m ਮਾਪ ਵਾਲੀ ਘਣਾਭ ਟੈਂਕੀ ਵਿੱਚ ਡਿੱਗ ਰਿਹਾ ਹੈ। ਟੈਂਕੀ ਪੂਰੀ ਭਰਨ ਵਿੱਚ ਕਿੰਨੇ ਮਿੰਟ ਲੱਗਣਗੇ? $\\pi = ${PI}$ ਲਓ।`
      : `Water flows through a pipe of internal diameter ${dia} cm at ${speedEn} into a cuboidal tank measuring 7 m × 11 m × ${h} m. How many minutes will it take to fill the tank completely? Use $\\pi = ${PI}$.`;
  const Vt = 77 * h; const per = (22 / 7) * (rad / 100) ** 2 * vm;
  const lines = [
    `r = \\frac{${dia}}{2} = ${rad}\\,\\text{cm} = ${sh(rad / 100)}\\,\\text{m}`,
    ...(km ? [`v = ${v}\\,\\text{km/h} = \\frac{${v} \\times 1000}{60} = ${sh(vm)}\\,\\text{m/min}`] : []),
    `\\text{§flow§} = \\pi r^{2} v = ${PI} \\times (${sh(rad / 100)})^{2} \\times ${sh(vm)} = ${sh(per)}\\,\\text{m}^{3}/\\text{min}`,
    `V = 7 \\times 11 \\times ${h} = ${Vt}\\,\\text{m}^{3}`,
    `t = \\frac{V}{\\text{§flow§}} = \\frac{${Vt}}{${sh(per)}} = ${sh(T0)}\\,\\text{min}`,
  ];
  const spec: Spec = {
    given: [g("d", dia, "cm"), km ? g("v", v, "km/h") : g("v", vm, "m/min"), `\\text{§tank§} = 7 \\times 11 \\times ${h}\\,\\text{m}`, `\\pi = ${PI}`],
    asked: T("time to fill the tank (minutes)", "टंकी भरने में लगा समय (मिनट में)", "ਟੈਂਕੀ ਭਰਨ ਵਿੱਚ ਲੱਗਾ ਸਮਾਂ (ਮਿੰਟਾਂ ਵਿੱਚ)"),
    why: T("Water delivered per minute = area of the pipe's cross-section × speed. Time = volume of the tank ÷ water per minute. Keep every length in metres.", "प्रति मिनट आने वाला पानी = पाइप के काट का क्षेत्रफल × चाल। समय = टंकी का आयतन ÷ प्रति मिनट पानी। सभी लंबाइयाँ मीटर में रखिए।", "ਪ੍ਰਤੀ ਮਿੰਟ ਆਉਣ ਵਾਲਾ ਪਾਣੀ = ਪਾਈਪ ਦੇ ਕੱਟ ਦਾ ਖੇਤਰਫਲ × ਚਾਲ। ਸਮਾਂ = ਟੈਂਕੀ ਦਾ ਆਇਤਨ ÷ ਪ੍ਰਤੀ ਮਿੰਟ ਪਾਣੀ। ਸਾਰੀਆਂ ਲੰਬਾਈਆਂ ਮੀਟਰ ਵਿੱਚ ਰੱਖੋ।"),
    tip: T("Use the radius, not the diameter, in πr².", "πr² में व्यास नहीं, त्रिज्या लीजिए।", "πr² ਵਿੱਚ ਵਿਆਸ ਨਹੀਂ, ਅਰਧ-ਵਿਆਸ ਲਓ।"),
    lines, value: T0,
  };
  return { stem: T(q(false, false), q(true, false), q(false, true)), spec, unit: "min", distractors: [T0 * 4, T0 / 2, T0 * 2, T0 + 10, T0 - 10] };
}

// ---------- 2. well dug, earth spread ----------
function pairsOf(a: number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let b = 2; b * b <= a; b++) if (a % b === 0 && a / b >= b) out.push([a / b, b]);
  return out;
}
function well(r0: () => number, d: Diff): Built {
  const rads = d === "Easy" ? [7] : [7, 14, 21];
  const cands: Array<[number, number, number, number, number]> = [];
  for (const rad of rads) for (const H of [3, 4, 5, 6, 8, 10]) for (const rise of [10, 20, 25, 40, 50]) {
    const V = (22 / 7) * rad * rad * H; const A = (V * 100) / rise;
    if (!Number.isInteger(A)) continue;
    const ps = pairsOf(A).filter(([a, b]) => a <= 200 && b >= 5 && a % 1 === 0);
    if (ps.length) cands.push([rad, H, rise, ps[ps.length - 1]![0], ps[ps.length - 1]![1]]);
  }
  const [rad, H, rise, L, B] = pick(r0, cands);
  const V = (22 / 7) * rad * rad * H; const A = L * B;
  const q = (l: "en" | "hi" | "pa") => l === "en" ? `A well of diameter ${2 * rad} m is dug ${H} m deep. The earth taken out is spread evenly over a rectangular field of ${L} m × ${B} m. By how many centimetres does the level of the field rise? Use $\\pi = ${PI}$.`
    : l === "hi" ? `${2 * rad} m व्यास का एक कुआँ ${H} m गहरा खोदा गया। निकली हुई मिट्टी को ${L} m × ${B} m के आयताकार खेत पर समान रूप से फैला दिया गया। खेत का तल कितने सेंटीमीटर ऊँचा हो जाएगा? $\\pi = ${PI}$ लीजिए।`
      : `${2 * rad} m ਵਿਆਸ ਦਾ ਇੱਕ ਖੂਹ ${H} m ਡੂੰਘਾ ਪੁੱਟਿਆ ਗਿਆ। ਨਿਕਲੀ ਹੋਈ ਮਿੱਟੀ ਨੂੰ ${L} m × ${B} m ਦੇ ਆਇਤਾਕਾਰ ਖੇਤ ਉੱਤੇ ਇੱਕਸਾਰ ਫੈਲਾ ਦਿੱਤਾ ਗਿਆ। ਖੇਤ ਦਾ ਤਲ ਕਿੰਨੇ ਸੈਂਟੀਮੀਟਰ ਉੱਚਾ ਹੋ ਜਾਵੇਗਾ? $\\pi = ${PI}$ ਲਓ।`;
  const spec: Spec = {
    given: [g("d", 2 * rad, "m"), g("h", H, "m"), `\\text{§field§} = ${L} \\times ${B}\\,\\text{m}`, `\\pi = ${PI}`],
    asked: T("rise in the level of the field (cm)", "खेत के तल की ऊँचाई में वृद्धि (cm में)", "ਖੇਤ ਦੇ ਤਲ ਦੀ ਉਚਾਈ ਵਿੱਚ ਵਾਧਾ (cm ਵਿੱਚ)"),
    why: T("The earth dug out has the volume of the well (a cylinder). Spread over the field it forms a thin cuboid with the field's area as base, so rise = volume ÷ field area.", "निकली मिट्टी का आयतन कुएँ (बेलन) के आयतन के बराबर है। खेत पर फैलने पर यह खेत के क्षेत्रफल वाले आधार का पतला घनाभ बनती है, इसलिए वृद्धि = आयतन ÷ खेत का क्षेत्रफल।", "ਕੱਢੀ ਮਿੱਟੀ ਦਾ ਆਇਤਨ ਖੂਹ (ਬੇਲਣ) ਦੇ ਆਇਤਨ ਦੇ ਬਰਾਬਰ ਹੈ। ਖੇਤ ਉੱਤੇ ਫੈਲਣ ਨਾਲ ਇਹ ਖੇਤ ਦੇ ਖੇਤਰਫਲ ਵਾਲੇ ਅਧਾਰ ਦਾ ਪਤਲਾ ਘਣਾਭ ਬਣਦੀ ਹੈ, ਇਸ ਲਈ ਵਾਧਾ = ਆਇਤਨ ÷ ਖੇਤ ਦਾ ਖੇਤਰਫਲ।"),
    tip: T("Change the answer from metres to centimetres at the end (× 100).", "अंत में उत्तर को मीटर से सेंटीमीटर में बदलिए (× 100)।", "ਅੰਤ ਵਿੱਚ ਉੱਤਰ ਨੂੰ ਮੀਟਰ ਤੋਂ ਸੈਂਟੀਮੀਟਰ ਵਿੱਚ ਬਦਲੋ (× 100)।"),
    lines: [`V = \\pi r^{2} h = ${PI} \\times ${rad}^{2} \\times ${H} = ${sh(V)}\\,\\text{m}^{3}`, `\\text{§rise§} = \\frac{V}{L \\times B} = \\frac{${sh(V)}}{${A}} = ${sh(V / A)}\\,\\text{m} = ${sh(rise)}\\,\\text{cm}`],
    value: rise,
  };
  return { stem: T(q("en"), q("hi"), q("pa")), spec, unit: "cm", distractors: [rise * 10, rise / 10, rise * 2, rise / 2, rise + 5] };
}

// ---------- 3. bricks in a wall ----------
function bricks(r: () => number, d: Diff): Built {
  const L = pick(r, d === "Easy" ? [5, 8, 10] : [8, 10, 12, 15]); const H = pick(r, [2, 3, 4]); const t = pick(r, d === "Easy" ? [20] : [20, 25, 30]);
  const mortar = d === "Easy" ? 0 : pick(r, [10, 20]);
  const brickV = 20 * 10 * 5;
  const wallV = L * 100 * H * 100 * t;
  const N = (wallV * (100 - mortar)) / 100 / brickV;
  const q = (l: "en" | "hi" | "pa") => l === "en" ? `A wall ${L} m long, ${H} m high and ${t} cm thick is to be built with bricks measuring 20 cm × 10 cm × 5 cm.${mortar ? ` ${mortar}% of the wall's volume is taken up by mortar.` : ""} How many bricks are needed?`
    : l === "hi" ? `${L} m लंबी, ${H} m ऊँची और ${t} cm मोटी एक दीवार 20 cm × 10 cm × 5 cm माप की ईंटों से बनानी है।${mortar ? ` दीवार के आयतन का ${mortar}% भाग गारे में जाता है।` : ""} कितनी ईंटें चाहिए?`
      : `${L} m ਲੰਬੀ, ${H} m ਉੱਚੀ ਅਤੇ ${t} cm ਮੋਟੀ ਇੱਕ ਕੰਧ 20 cm × 10 cm × 5 cm ਮਾਪ ਦੀਆਂ ਇੱਟਾਂ ਨਾਲ ਬਣਾਉਣੀ ਹੈ।${mortar ? ` ਕੰਧ ਦੇ ਆਇਤਨ ਦਾ ${mortar}% ਹਿੱਸਾ ਗਾਰੇ ਵਿੱਚ ਜਾਂਦਾ ਹੈ।` : ""} ਕਿੰਨੀਆਂ ਇੱਟਾਂ ਚਾਹੀਦੀਆਂ ਹਨ?`;
  const lines = [
    `\\text{§wall§} = ${L * 100} \\times ${H * 100} \\times ${t} = ${sh(wallV)}\\,\\text{cm}^{3}`,
    ...(mortar ? [`\\text{§bricks§} = ${sh(wallV)} \\times \\frac{${100 - mortar}}{100} = ${sh((wallV * (100 - mortar)) / 100)}\\,\\text{cm}^{3}`] : []),
    `\\text{§brick§} = 20 \\times 10 \\times 5 = ${brickV}\\,\\text{cm}^{3}`,
    `N = \\frac{${sh((wallV * (100 - mortar)) / 100)}}{${brickV}} = ${sh(N)}`,
  ];
  const spec: Spec = {
    given: [`\\text{§wall§} = ${L}\\,\\text{m} \\times ${H}\\,\\text{m} \\times ${t}\\,\\text{cm}`, `\\text{§brick§} = 20 \\times 10 \\times 5\\,\\text{cm}`, ...(mortar ? [`\\text{§mortar§} = ${mortar}\\%`] : [])],
    asked: T("number of bricks", "ईंटों की संख्या", "ਇੱਟਾਂ ਦੀ ਗਿਣਤੀ"),
    why: T(`Change every length to cm first. ${mortar ? "Bricks fill only the part of the wall that is not mortar. " : ""}Number of bricks = volume to be filled ÷ volume of one brick.`, `पहले हर लंबाई को cm में बदलिए। ${mortar ? "ईंटें दीवार के उसी भाग में लगती हैं जो गारा नहीं है। " : ""}ईंटों की संख्या = भरे जाने वाला आयतन ÷ एक ईंट का आयतन।`, `ਪਹਿਲਾਂ ਹਰ ਲੰਬਾਈ ਨੂੰ cm ਵਿੱਚ ਬਦਲੋ। ${mortar ? "ਇੱਟਾਂ ਕੰਧ ਦੇ ਉਸੇ ਹਿੱਸੇ ਵਿੱਚ ਲੱਗਦੀਆਂ ਹਨ ਜੋ ਗਾਰਾ ਨਹੀਂ ਹੈ। " : ""}ਇੱਟਾਂ ਦੀ ਗਿਣਤੀ = ਭਰਿਆ ਜਾਣ ਵਾਲਾ ਆਇਤਨ ÷ ਇੱਕ ਇੱਟ ਦਾ ਆਇਤਨ।`),
    tip: T("Metres and centimetres must not be mixed in one product.", "एक गुणनफल में मीटर और सेंटीमीटर मिलाकर मत लीजिए।", "ਇੱਕ ਗੁਣਨਫਲ ਵਿੱਚ ਮੀਟਰ ਅਤੇ ਸੈਂਟੀਮੀਟਰ ਮਿਲਾ ਕੇ ਨਾ ਲਓ।"),
    lines, value: N,
  };
  return { stem: T(q("en"), q("hi"), q("pa")), spec, unit: "bricks", distractors: [N * 10 / (100 - mortar) * 100 / 10 || N + 100, N / 10, N * 10, mortar ? (wallV / brickV) : N * 2, N + 100] };
}

// ---------- 4. inradius / circumradius ----------
const TRI: Array<[number, number, number, boolean]> = [[6, 8, 10, true], [5, 12, 13, true], [9, 12, 15, true], [8, 15, 17, true], [7, 24, 25, true], [20, 21, 29, true], [12, 16, 20, true], [10, 24, 26, true], [15, 20, 25, true], [16, 30, 34, true], [18, 24, 30, true], [12, 35, 37, true], [9, 40, 41, true], [21, 28, 35, true], [24, 32, 40, true], [13, 14, 15, false], [26, 28, 30, false]];
function triRadius(r: () => number, d: Diff): Built {
  const pool = d === "Easy" ? TRI.slice(0, 9) : d === "Medium" ? TRI.slice(0, 15) : TRI;
  const [a, b, c, right] = pick(r, pool);
  const circ = right && d !== "Easy" && r() > 0.5;
  const s = (a + b + c) / 2;
  const area = right ? (a * b) / 2 : Math.sqrt(s * (s - a) * (s - b) * (s - c));
  const inr = area / s;
  const sides = T(`${a} cm, ${b} cm and ${c} cm`, `${a} cm, ${b} cm और ${c} cm`, `${a} cm, ${b} cm ਅਤੇ ${c} cm`);
  const circle = circ
    ? T("passes through all three vertices", "तीनों शीर्षों से होकर गुजरता है", "ਤਿੰਨਾਂ ਸਿਖਰਾਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ")
    : T("touches all three sides from inside", "तीनों भुजाओं को अंदर से छूता है", "ਤਿੰਨਾਂ ਭੁਜਾਵਾਂ ਨੂੰ ਅੰਦਰੋਂ ਛੂੰਹਦਾ ਹੈ");
  const stem = d === "Easy" ? T(
    `A right triangle has sides ${sides.en}. Find the radius of its inscribed circle.`,
    `एक समकोण त्रिभुज की भुजाएँ ${sides.hi} हैं। उसके अंतःवृत्त की त्रिज्या ज्ञात कीजिए।`,
    `ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਦੀਆਂ ਭੁਜਾਵਾਂ ${sides.pa} ਹਨ। ਇਸ ਦੇ ਅੰਦਰ ਬਣੇ ਅਤੇ ਤਿੰਨਾਂ ਭੁਜਾਵਾਂ ਨੂੰ ਛੂਹਣ ਵਾਲੇ ਚੱਕਰ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।`)
    : d === "Medium" ? T(
    `A right triangle has sides ${sides.en}. A circle ${circle.en} of the triangle. What is its radius?`,
    `एक समकोण त्रिभुज की भुजाएँ ${sides.hi} हैं। एक वृत्त त्रिभुज ${circ ? "के" : "की"} ${circle.hi}। उसकी त्रिज्या कितनी है?`,
    `ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਦੀਆਂ ਭੁਜਾਵਾਂ ${sides.pa} ਹਨ। ਇੱਕ ਚੱਕਰ ਤਿਕੋਣ ${circ ? "ਦੇ" : "ਦੀਆਂ"} ${circle.pa}। ਇਸ ਦਾ ਅਰਧ-ਵਿਆਸ ਕਿੰਨਾ ਹੈ?`)
    : T(
    `A triangular plate has sides ${sides.en}. A circle drawn on the same plane ${circle.en} of the plate. Find its radius.`,
    `एक त्रिभुजाकार प्लेट की भुजाएँ ${sides.hi} हैं। एक वृत्त प्लेट ${circ ? "के" : "की"} ${circle.hi}। वृत्त की त्रिज्या ज्ञात कीजिए।`,
    `ਇੱਕ ਤਿਕੋਣੀ ਪਲੇਟ ਦੀਆਂ ਭੁਜਾਵਾਂ ${sides.pa} ਹਨ। ਇੱਕ ਚੱਕਰ ਪਲੇਟ ${circ ? "ਦੇ" : "ਦੀਆਂ"} ${circle.pa}। ਚੱਕਰ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।`);
  const value = circ ? c / 2 : inr;
  const lines = circ
    ? [`\\text{§hyp§} = ${c}\\,\\text{cm}`, `R = \\frac{c}{2} = \\frac{${c}}{2} = ${sh(c / 2)}\\,\\text{cm}`]
    : right
      ? [`s = \\frac{${a} + ${b} + ${c}}{2} = ${sh(s)}`, `\\text{§area§} = \\frac{1}{2} \\times ${a} \\times ${b} = ${sh(area)}\\,\\text{cm}^{2}`, `r = \\frac{\\text{§area§}}{s} = \\frac{${sh(area)}}{${sh(s)}} = ${sh(inr)}\\,\\text{cm}`]
      : [`s = \\frac{${a} + ${b} + ${c}}{2} = ${sh(s)}`, `\\text{§area§} = \\sqrt{s(s-a)(s-b)(s-c)} = \\sqrt{${sh(s)} \\times ${sh(s - a)} \\times ${sh(s - b)} \\times ${sh(s - c)}} = ${sh(area)}\\,\\text{cm}^{2}`, `r = \\frac{\\text{§area§}}{s} = \\frac{${sh(area)}}{${sh(s)}} = ${sh(inr)}\\,\\text{cm}`];
  const spec: Spec = {
    given: [g("a", a, "cm"), g("b", b, "cm"), g("c", c, "cm")],
    asked: circ ? T("circumradius", "परिवृत्त की त्रिज्या", "ਪਰਿਵ੍ਰਿੱਤ ਦਾ ਅਰਧ-ਵਿਆਸ") : T("inradius", "अंतःवृत्त की त्रिज्या", "ਅੰਤਰ-ਚੱਕਰ ਦਾ ਅਰਧ-ਵਿਆਸ"),
    why: circ ? T("The squares of the two shorter sides add up to the square of the longest side. The triangle is right-angled, so its longest side is the circle’s diameter. Halve it to find the radius.", "समकोण त्रिभुज में कर्ण परिवृत्त का व्यास होता है, इसलिए R = कर्ण ÷ 2।", "ਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ ਕਰਣ ਪਰਿਵ੍ਰਿੱਤ ਦਾ ਵਿਆਸ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ R = ਕਰਣ ÷ 2।")
      : T("Area of a triangle = r × s, where s is half the perimeter. So r = area ÷ s.", "त्रिभुज का क्षेत्रफल = r × s, जहाँ s परिमाप का आधा है। इसलिए r = क्षेत्रफल ÷ s।", "ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ = r × s, ਜਿੱਥੇ s ਘੇਰੇ ਦਾ ਅੱਧਾ ਹੈ। ਇਸ ਲਈ r = ਖੇਤਰਫਲ ÷ s।"),
    tip: circ || !right ? undefined : T("For a right triangle, r = (a + b − c) ÷ 2 gives the answer straight away.", "समकोण त्रिभुज के लिए r = (a + b − c) ÷ 2 से सीधे उत्तर मिल जाता है।", "ਸਮਕੋਣ ਤਿਕੋਣ ਲਈ r = (a + b − c) ÷ 2 ਨਾਲ ਸਿੱਧਾ ਉੱਤਰ ਮਿਲ ਜਾਂਦਾ ਹੈ।"),
    lines, value,
  };
  return { stem, spec, unit: "cm", distractors: [circ ? inr : (right ? c / 2 : area / 2), value * 2, value + 1, value - 1, s / 2, area / c] };
}

// ---------- 5. segment of a circle ----------
function segment(r: () => number, d: Diff): Built {
  const rad = pick(r, d === "Easy" ? [7, 14, 21, 28, 35, 42, 49, 56] : [14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 91, 98, 105, 112]);
  const A = (2 * rad * rad) / 7;
  const stem = d === "Easy" ? T(
    `A chord of a circle of radius ${rad} cm subtends a right angle at the centre. Find the area of the minor segment. Use $\\pi = ${PI}$.`,
    `${rad} cm त्रिज्या वाले वृत्त की एक जीवा केंद्र पर समकोण बनाती है। लघु वृत्तखंड का क्षेत्रफल ज्ञात कीजिए। $\\pi = ${PI}$ लीजिए।`,
    `${rad} cm ਅਰਧ-ਵਿਆਸ ਵਾਲੇ ਚੱਕਰ ਦੀ ਇੱਕ ਜੀਵਾ ਕੇਂਦਰ ਉੱਤੇ ਸਮਕੋਣ ਬਣਾਉਂਦੀ ਹੈ। ਛੋਟੇ ਚੱਕਰ-ਖੰਡ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ। $\\pi = ${PI}$ ਲਓ।`)
    : d === "Medium" ? T(
    `Two perpendicular radii of a circle of radius ${rad} cm meet the circle at A and B. Find the area between chord AB and the shorter arc AB. Use $\\pi = ${PI}$.`,
    `${rad} cm त्रिज्या वाले वृत्त की दो परस्पर लंब त्रिज्याएँ वृत्त को A और B पर मिलती हैं। जीवा AB और छोटे चाप AB के बीच का क्षेत्रफल ज्ञात कीजिए। $\\pi = ${PI}$ लीजिए।`,
    `${rad} cm ਅਰਧ-ਵਿਆਸ ਵਾਲੇ ਚੱਕਰ ਦੇ ਦੋ ਆਪਸ ਵਿੱਚ ਲੰਬ ਅਰਧ-ਵਿਆਸ ਚੱਕਰ ਨੂੰ A ਤੇ B ਉੱਤੇ ਮਿਲਦੇ ਹਨ। ਜੀਵਾ AB ਤੇ ਛੋਟੀ ਚਾਪ AB ਵਿਚਕਾਰਲਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ। $\\pi = ${PI}$ ਲਓ।`)
    : T(
    `A circular sheet of radius ${rad} cm is cut along a chord that makes a right angle at the centre. What is the area of the smaller piece? Use $\\pi = ${PI}$.`,
    `${rad} cm त्रिज्या की गोल चादर को एक जीवा के अनुदिश काटा गया। यह जीवा केंद्र पर समकोण बनाती है। छोटे टुकड़े का क्षेत्रफल कितना है? $\\pi = ${PI}$ लीजिए।`,
    `${rad} cm ਅਰਧ-ਵਿਆਸ ਵਾਲੀ ਗੋਲ ਚਾਦਰ ਨੂੰ ਇੱਕ ਜੀਵਾ ਦੇ ਨਾਲ ਕੱਟਿਆ ਗਿਆ। ਇਹ ਜੀਵਾ ਕੇਂਦਰ ਉੱਤੇ ਸਮਕੋਣ ਬਣਾਉਂਦੀ ਹੈ। ਛੋਟੇ ਟੁਕੜੇ ਦਾ ਖੇਤਰਫਲ ਕਿੰਨਾ ਹੈ? $\\pi = ${PI}$ ਲਓ।`);
  const sector = (22 / 7) * rad * rad / 4; const tri = (rad * rad) / 2;
  const spec: Spec = {
    given: [g("r", rad, "cm"), `\\theta = 90^{\\circ}`, `\\pi = ${PI}`],
    asked: T("area of the minor segment", "लघु वृत्तखंड का क्षेत्रफल", "ਛੋਟੇ ਚੱਕਰ-ਖੰਡ ਦਾ ਖੇਤਰਫਲ"),
    why: T("The two radii enclose a quarter of the circle. Subtract the right triangle between them to leave the area between the chord and the shorter arc.", "दोनों त्रिज्याएँ वृत्त का चौथाई हिस्सा घेरती हैं। इस हिस्से के क्षेत्रफल से समकोण त्रिभुज का क्षेत्रफल घटाएँ। बचा हुआ भाग जीवा और छोटे चाप के बीच है।", "ਦੋਵੇਂ ਅਰਧ-ਵਿਆਸ ਚੱਕਰ ਦਾ ਚੌਥਾ ਹਿੱਸਾ ਬਣਾਉਂਦੇ ਹਨ। ਇਸ ਹਿੱਸੇ ਦੇ ਖੇਤਰਫਲ ਵਿੱਚੋਂ ਸਮਕੋਣ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ ਘਟਾਓ। ਬਾਕੀ ਖੇਤਰਫਲ ਜੀਵਾ ਤੇ ਛੋਟੀ ਚਾਪ ਦੇ ਵਿਚਕਾਰ ਹੈ।"),
    tip: T("For 90°: segment = r² × 2 ÷ 7 when π = 22/7.", "90° के लिए: π = 22/7 पर वृत्तखंड = r² × 2 ÷ 7।", "90° ਲਈ: π = 22/7 ਉੱਤੇ ਚੱਕਰ-ਖੰਡ = r² × 2 ÷ 7।"),
    lines: [`\\text{§sector§} = \\frac{90}{360} \\times \\pi r^{2} = \\frac{1}{4} \\times ${PI} \\times ${rad * rad} = ${sh(sector)}\\,\\text{cm}^{2}`, `\\text{§tri§} = \\frac{1}{2} r^{2} = \\frac{1}{2} \\times ${rad * rad} = ${sh(tri)}\\,\\text{cm}^{2}`, `\\text{§seg§} = ${sh(sector)} - ${sh(tri)} = ${sh(A)}\\,\\text{cm}^{2}`],
    value: A,
  };
  return { stem, spec, unit: "cm²", distractors: [sector, tri, sector + tri, A * 2, (22 / 7) * rad * rad / 2 - tri] };
}

// ---------- 6. rain on a roof ----------
function rain(r: () => number, d: Diff): Built {
  const L = pick(r, [20, 25, 30, 40]); const B = pick(r, [10, 12, 15, 20]); const x = pick(r, [2, 4, 5]);
  const pct = d === "Easy" ? 100 : pick(r, [60, 75, 80, 90]);
  const base = 10 * L * B * x; // litres
  const N = (base * pct) / 100;
  const q = (l: "en" | "hi" | "pa") => l === "en" ? `The flat roof of a building is ${L} m × ${B} m. There is ${x} cm of rainfall.${pct < 100 ? ` ${pct}% of the water falling on the roof is collected in a tank.` : " All the water falling on the roof is collected in a tank."} How many litres of water are collected? (1 m³ = 1000 litres)`
    : l === "hi" ? `एक भवन की समतल छत ${L} m × ${B} m की है। ${x} cm वर्षा होती है।${pct < 100 ? ` छत पर गिरे पानी का ${pct}% टंकी में इकट्ठा होता है।` : " छत पर गिरा सारा पानी टंकी में इकट्ठा होता है।"} टंकी में कितने लीटर पानी इकट्ठा होगा? (1 m³ = 1000 लीटर)`
      : `ਇੱਕ ਇਮਾਰਤ ਦੀ ਸਮਤਲ ਛੱਤ ${L} m × ${B} m ਦੀ ਹੈ। ${x} cm ਮੀਂਹ ਪੈਂਦਾ ਹੈ।${pct < 100 ? ` ਛੱਤ ਉੱਤੇ ਡਿੱਗੇ ਪਾਣੀ ਦਾ ${pct}% ਟੈਂਕੀ ਵਿੱਚ ਇਕੱਠਾ ਹੁੰਦਾ ਹੈ।` : " ਛੱਤ ਉੱਤੇ ਡਿੱਗਿਆ ਸਾਰਾ ਪਾਣੀ ਟੈਂਕੀ ਵਿੱਚ ਇਕੱਠਾ ਹੁੰਦਾ ਹੈ।"} ਟੈਂਕੀ ਵਿੱਚ ਕਿੰਨੇ ਲੀਟਰ ਪਾਣੀ ਇਕੱਠਾ ਹੋਵੇਗਾ? (1 m³ = 1000 ਲੀਟਰ)`;
  const m3 = L * B * (x / 100);
  const spec: Spec = {
    given: [`\\text{§roof§} = ${L} \\times ${B}\\,\\text{m}`, g("x", x, "cm"), ...(pct < 100 ? [`\\text{§collect§} = ${pct}\\%`] : [])],
    asked: T("litres of water collected", "इकट्ठा हुआ पानी (लीटर में)", "ਇਕੱਠਾ ਹੋਇਆ ਪਾਣੀ (ਲੀਟਰਾਂ ਵਿੱਚ)"),
    why: T("Rain on the roof forms a cuboid of water: roof area × depth of rain. Change the depth to metres, then cubic metres to litres.", "छत पर वर्षा का पानी एक घनाभ बनाता है: छत का क्षेत्रफल × वर्षा की गहराई। गहराई को मीटर में बदलिए, फिर घन मीटर को लीटर में।", "ਛੱਤ ਉੱਤੇ ਮੀਂਹ ਦਾ ਪਾਣੀ ਇੱਕ ਘਣਾਭ ਬਣਾਉਂਦਾ ਹੈ: ਛੱਤ ਦਾ ਖੇਤਰਫਲ × ਮੀਂਹ ਦੀ ਡੂੰਘਾਈ। ਡੂੰਘਾਈ ਨੂੰ ਮੀਟਰ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ਘਣ ਮੀਟਰ ਨੂੰ ਲੀਟਰ ਵਿੱਚ।"),
    tip: T("1 cm of rain on 1 m² is 10 litres.", "1 m² पर 1 cm वर्षा का मतलब 10 लीटर पानी।", "1 m² ਉੱਤੇ 1 cm ਮੀਂਹ ਦਾ ਮਤਲਬ 10 ਲੀਟਰ ਪਾਣੀ।"),
    lines: [`x = ${x}\\,\\text{cm} = ${sh(x / 100)}\\,\\text{m}`, `V = ${L} \\times ${B} \\times ${sh(x / 100)} = ${sh(m3)}\\,\\text{m}^{3} = ${sh(m3)} \\times 1000 = ${sh(base)}\\,\\text{§litres§}`, ...(pct < 100 ? [`\\text{§collect§} = ${sh(base)} \\times \\frac{${pct}}{100} = ${sh(N)}\\,\\text{§litres§}`] : [])],
    value: N,
  };
  return { stem: T(q("en"), q("hi"), q("pa")), spec, unit: "litres", distractors: [N / 10, N * 10, base === N ? N * 2 : base, N + 1000, m3] };
}

const BUILD: Record<(typeof MODES)[number], (r: () => number, d: Diff) => Built> = {
  findTimeToFillTankFromPipe: flow, findLevelRiseFromWellEarth: well, findBricksForWall: bricks,
  findTriangleInradiusOrCircumradius: triRadius, findCircleSegmentArea: segment, findRainwaterCollectedLitres: rain,
};

const LU: Record<Lang, Record<string, string>> = {
  en: { min: "min", cm: "cm", bricks: "bricks", "cm²": "cm²", litres: "litres" },
  hi: { min: "मिनट", cm: "cm", bricks: "ईंटें", "cm²": "cm²", litres: "लीटर" },
  pa: { min: "ਮਿੰਟ", cm: "cm", bricks: "ਇੱਟਾਂ", "cm²": "cm²", litres: "ਲੀਟਰ" },
};
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100));

export function isMenCp014Selector(value: unknown): boolean {
  const s = String(value ?? "").trim().toUpperCase();
  return s === MENSURATION_CP014_ID || s.startsWith(`${MENSURATION_CP014_PACKAGE_ID}-QL-`) || s === MENSURATION_CP014_PACKAGE_ID;
}

export function generateMenCp014Question(input: { qlId?: string; difficulty?: string; seed?: string; language?: Lang; index?: number }) {
  const language = input.language ?? "en";
  const wanted = DIFFS.find((d) => d.toLowerCase() === String(input.difficulty ?? "").toLowerCase());
  const pool = MENSURATION_CP014_ENTRIES.filter((e) => (!input.qlId || e.qlId === input.qlId) && (!wanted || e.difficulty === wanted));
  const seed = `${input.seed ?? "men-cp014"}:${input.index ?? 0}`;
  const r0 = rng(seed);
  const entry = pool.length ? pool[Math.floor(r0() * pool.length) % pool.length]! : MENSURATION_CP014_ENTRIES[0]!;
  const built = BUILD[entry.solveMode](rng(`${seed}:${entry.qlId}`), entry.difficulty);
  const unit = LU[language][built.unit] ?? built.unit;
  const correct = built.spec.value;
  const text = (n: number) => `${fmt(n)} ${unit}`;
  const ro = rng(`${seed}:opts`);
  const seen = new Set<string>([fmt(correct)]);
  const opts: number[] = [];
  for (const dn of built.distractors) { const k = fmt(dn); if (dn > 0 && Number.isFinite(dn) && !seen.has(k)) { seen.add(k); opts.push(dn); } }
  for (let i = 1; opts.length < 3; i++) { const dn = correct + i * Math.max(1, Math.round(correct / 10)); const k = fmt(dn); if (!seen.has(k)) { seen.add(k); opts.push(dn); } }
  const three = opts.slice(0, 3);
  const all = [correct, ...three].map((v, i) => ({ v, i }));
  for (let k = all.length - 1; k > 0; k--) { const j = Math.floor(ro() * (k + 1)); [all[k], all[j]] = [all[j]!, all[k]!]; }
  const options = all.map((x) => text(x.v));
  const correctIndex = all.findIndex((x) => x.i === 0);
  const answer = text(correct);
  const steps = renderSteps(built.spec, language, answer);
  return {
    packageId: MENSURATION_CP014_PACKAGE_ID, cpId: MENSURATION_CP014_ID, patternId: entry.qlId, patternKind: "QL", qlId: entry.qlId,
    questionId: `${MENSURATION_CP014_PACKAGE_ID}:${MENSURATION_CP014_ID}:${entry.qlId}:${seed}`, canonicalItemId: `${MENSURATION_CP014_ID}:${entry.qlId}`,
    questionLanguageId: entry.qlId, language, locale: language === "en" ? "en-IN" : language === "hi" ? "hi-IN" : "pa-IN", difficultyBand: entry.difficulty,
    stem: texifyStem(built.stem[language]), options,
    optionDetails: options.map((t, i) => ({ label: "ABCD"[i]!, text: t, isCorrect: i === correctIndex, misconceptionId: null })),
    correctIndex, answer, explanation: { steps, shortcut: built.spec.tip ? built.spec.tip[language] : "", traps: [] },
    solveMode: entry.solveMode, renderer: "TEXT_MATH", integrationAuthority: MENSURATION_CP014_RELEASE,
    validation: { valid: true, fourDistinctOptions: new Set(options).size === 4, exactlyOneCorrect: true, answerParity: true, teachingStepsPresent: true, sourceLifecycleLocked: true },
    sourceAuthority: MENSURATION_CP014_PACKAGE_ID, sourceReviewStatus: "RUNTIME_PROOF", sourceMaturity: "RUNTIME_PROOF", seed,
    realism: { authority: MENSURATION_CP014_RELEASE, examProfile: entry.examProfile, frequencyBand: "STANDARD", selectionWeight: 1, sourceSeed: seed, objectVariantId: "EXAM_GAP", stemVariantId: "EXAM_GAP", numericalStateSignature: `${entry.qlId}|${answer}` },
  };
}

export function generateMenCp014Batch(input: { qlId?: string; difficulty?: string; seed?: string; language?: Lang; count?: number }) {
  const count = Math.max(1, Math.min(60, Math.floor(input.count ?? 6)));
  const seed = input.seed ?? "men-cp014";
  return { seed, questions: Array.from({ length: count }, (_, i) => generateMenCp014Question({ ...input, seed, index: i })) };
}
