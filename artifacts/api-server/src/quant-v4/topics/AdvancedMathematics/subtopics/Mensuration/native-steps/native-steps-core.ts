// Native, self-checked step explanations for Mensuration (en/hi/pa).
// Each solve mode computes its working from the numbers in the English stem and
// is accepted only when the computed value equals the frozen answer.
export type Lang = "en" | "hi" | "pa";
export type L3 = Readonly<{ en: string; hi: string; pa: string }>;

export interface Units {
  len: string; // "m" | "cm" | ...
  rupee: boolean;
  ansLen?: string; // length unit of the displayed answer (cm, m)
}

export interface Spec {
  given: string[]; // tex pieces, language-neutral
  asked: L3;
  why: L3;
  tip?: L3;
  lines: string[]; // tex, language-neutral
  value: number; // numeric value that must equal the frozen answer
  alt?: number; // also accepted (e.g. a ratio shown as 9:4 or as 2.25 times)
}

export type ModeFn = (n: number[], u: Units, stem: string) => Spec | null;

export const LABELS = {
  en: { given: "Given", asked: "To find", method: "Method", tip: "Exam tip", answer: "Answer" },
  hi: { given: "दिया है", asked: "ज्ञात करना है", method: "तरीका", tip: "परीक्षा टिप", answer: "उत्तर" },
  pa: { given: "ਦਿੱਤਾ ਹੈ", asked: "ਪਤਾ ਕਰਨਾ ਹੈ", method: "ਤਰੀਕਾ", tip: "ਪ੍ਰੀਖਿਆ ਟਿਪ", answer: "ਉੱਤਰ" },
} as const;

export function f(x: number): string {
  const r = Math.round(x * 100) / 100;
  return Number.isInteger(r) ? String(r) : String(r);
}

export function sq(x: number): number {
  return x * x;
}

export function isInt(x: number): boolean {
  return Math.abs(x - Math.round(x)) < 1e-9;
}

export function numbersIn(stem: string): number[] {
  return [...stem.matchAll(/\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
}

export function unitsFromStem(stem: string, answer: string): Units {
  const rupee = /₹/.test(answer) || /₹/.test(stem);
  const m = /\d\s*(km|cm|mm|m)\b/.exec(stem) ?? /(km|cm|mm|m)²?\b/.exec(answer);
  const a = /(km|cm|mm|m)\s*(?:\}|\\text\{)?\s*[²³]|(km|cm|mm|m)\^\{?[23]/.exec(answer.replace(/\\text\{\s*|\}/g, ""));
  return { len: m?.[1] ?? "m", rupee, ansLen: a?.[1] ?? a?.[2] ?? /\d\s*(cm|m)\b/.exec(answer.replace(/\\text\{\s*|\}/g, " "))?.[1] };
}

// value of a displayed answer: handles plain numbers, ₹, %, and k√n forms.
export function answerValue(answer: string): number | null {
  const t = answer
    .replace(/\\,|\\text\{[^}]*\}|\^\{?\d\}?|\$|\\mathrm\{[^}]*\}/g, " ")
    .replace(/[₹,]/g, "");
  // (2450π/3): the π sits in the numerator
  const piNum = /(\d+(?:\.\d+)?)\s*(?:\\pi|π)\s*\/\s*(\d+)/.exec(t);
  if (piNum) return (Number(piNum[1]) / Number(piNum[2])) * Math.PI;
  const frac = /\\frac\{\s*(\d+)\s*\}\{\s*(\d+)\s*\}\s*(\\pi|π)?/.exec(t);
  if (frac) return (Number(frac[1]) / Number(frac[2])) * (frac[3] ? Math.PI : 1);
  // plain "3168/7", "686/3π": the π belongs to the whole fraction
  const plain = /(\d+(?:\.\d+)?)\/(\d+)\s*(π)?/.exec(t);
  if (plain) return (Number(plain[1]) / Number(plain[2])) * (plain[3] ? Math.PI : 1);
  const withPi = /\\pi|π/.test(t);
  const pi = withPi ? Math.PI : 1;
  const root = /(\d+(?:\.\d+)?)?\s*(?:\\pi|π)?\s*(?:\\sqrt\{(\d+)\}|√\s*(\d+))/.exec(t);
  if (root) {
    const c = root[1] === undefined ? 1 : Number(root[1]);
    return c * pi * Math.sqrt(Number(root[2] ?? root[3]));
  }
  const num = /-?\d+(?:\.\d+)?/.exec(t);
  return num ? Number(num[0]) * pi : null;
}

export function g(sym: string, val: number | string, unit = ""): string {
  return unit ? `${sym} = ${typeof val === "number" ? f(val) : val}\\,\\text{${unit}}` : `${sym} = ${typeof val === "number" ? f(val) : val}`;
}

export function unitTex(u: string): string {
  return u.includes("²") ? u.replace("²", "^{2}") : u;
}

// Words that appear inside formulas; written as §key§ in specs.
export const WORDS: Record<string, L3> = {
  part: { en: "1 part", hi: "1 भाग", pa: "1 ਹਿੱਸਾ" },
  sides: { en: "sides", hi: "भुजाएँ", pa: "ਭੁਜਾਵਾਂ" },
  largest: { en: "largest side", hi: "सबसे बड़ी भुजा", pa: "ਸਭ ਤੋਂ ਵੱਡੀ ਭੁਜਾ" },
  smallest: { en: "smallest side", hi: "सबसे छोटी भुजा", pa: "ਸਭ ਤੋਂ ਛੋਟੀ ਭੁਜਾ" },
  litres: { en: "litres", hi: "लीटर", pa: "ਲੀਟਰ" },
  rise: { en: "rise", hi: "वृद्धि", pa: "ਵਾਧਾ" },
  room: { en: "room left", hi: "बची जगह", pa: "ਬਚੀ ਥਾਂ" },
  over: { en: "overflow", hi: "बहा पानी", pa: "ਡੁੱਲ੍ਹਿਆ ਪਾਣੀ" },
  loss: { en: "loss", hi: "नुकसान", pa: "ਨੁਕਸਾਨ" },
  before: { en: "before", hi: "पहले", pa: "ਪਹਿਲਾਂ" },
  after: { en: "after", hi: "बाद में", pa: "ਬਾਅਦ ਵਿੱਚ" },
  scale: { en: "scale", hi: "पैमाना", pa: "ਪੈਮਾਨਾ" },
  arr: { en: "cubes", hi: "घन", pa: "ਘਣ" },
  cost: { en: "Cost", hi: "खर्च", pa: "ਖਰਚ" },
  rate: { en: "rate", hi: "दर", pa: "ਦਰ" },
  perm2: { en: "per m", hi: "प्रति m", pa: "ਪ੍ਰਤੀ m" },
  equal: { en: "equal side", hi: "बराबर भुजा", pa: "ਬਰਾਬਰ ਭੁਜਾ" },
  tile: { en: "tile", hi: "टाइल", pa: "ਟਾਈਲ" },
  mat: { en: "mat", hi: "चटाई", pa: "ਮੈਟ" },
  door: { en: "door", hi: "दरवाज़ा", pa: "ਦਰਵਾਜ਼ਾ" },
  wire: { en: "wire", hi: "तार", pa: "ਤਾਰ" },
  length: { en: "fencing", hi: "बाड़", pa: "ਵਾੜ" },
  clothLength: { en: "cloth length", hi: "कपड़े की लंबाई", pa: "ਕੱਪੜੇ ਦੀ ਲੰਬਾਈ" },
  road: { en: "roads", hi: "सड़कें", pa: "ਸੜਕਾਂ" },
  left: { en: "left", hi: "बचा", pa: "ਬਚਿਆ" },
  rect: { en: "rectangle", hi: "आयत", pa: "ਆਇਤ" },
  semi: { en: "semicircle", hi: "अर्धवृत्त", pa: "ਅਰਧ-ਚੱਕਰ" },
  circle: { en: "circle", hi: "वृत्त", pa: "ਚੱਕਰ" },
  tri: { en: "triangle", hi: "त्रिभुज", pa: "ਤਿਕੋਣ" },
  cut: { en: "cut-out", hi: "कटा भाग", pa: "ਕੱਟਿਆ ਹਿੱਸਾ" },
  overlap: { en: "overlap", hi: "साझा भाग", pa: "ਸਾਂਝਾ ਹਿੱਸਾ" },
  shared: { en: "shared edge", hi: "साझा किनारा", pa: "ਸਾਂਝਾ ਕਿਨਾਰਾ" },
  rise: { en: "increase", hi: "वृद्धि", pa: "ਵਾਧਾ" },
  fall: { en: "decrease", hi: "कमी", pa: "ਕਮੀ" },
  sqarea: { en: "square", hi: "वर्ग", pa: "ਵਰਗ" },
  dist: { en: "distance", hi: "दूरी", pa: "ਦੂਰੀ" },
  hyp: { en: "hypotenuse", hi: "कर्ण", pa: "ਕਰਨ" },
  cone: { en: "cone", hi: "शंकु", pa: "ਸ਼ੰਕੂ" },
  cyl: { en: "cylinder", hi: "बेलन", pa: "ਬੇਲਨ" },
  change: { en: "change", hi: "बदलाव", pa: "ਬਦਲਾਅ" },
  floor: { en: "floor", hi: "फर्श", pa: "ਫਰਸ਼" },
  air: { en: "air", hi: "हवा", pa: "ਹਵਾ" },
  base: { en: "base area", hi: "आधार का क्षेत्रफल", pa: "ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ" },
  litre: { en: "litres", hi: "लीटर", pa: "ਲੀਟਰ" },
  edge: { en: "edge", hi: "कोर", pa: "ਕੋਰ" },
  brick: { en: "brick", hi: "ईंट", pa: "ਇੱਟ" },
  wall: { en: "wall", hi: "दीवार", pa: "ਕੰਧ" },
  cubes: { en: "cubes", hi: "घन", pa: "ਘਣ" },
  perlayer: { en: "per layer", hi: "प्रति परत", pa: "ਪ੍ਰਤੀ ਪਰਤ" },
  layers: { en: "layers", hi: "परतें", pa: "ਪਰਤਾਂ" },
  radius_up: { en: "radius increase", hi: "त्रिज्या में वृद्धि", pa: "ਅਰਧ-ਵਿਆਸ ਵਿੱਚ ਵਾਧਾ" },
  same_r: { en: "same radius r", hi: "समान त्रिज्या r", pa: "ਇੱਕੋ ਅਰਧ-ਵਿਆਸ r" },
  sph: { en: "sphere", hi: "गोला", pa: "ਗੋਲਾ" },
  hemi: { en: "hemisphere", hi: "अर्धगोला", pa: "ਅਰਧ-ਗੋਲਾ" },
  pyr: { en: "pyramid", hi: "पिरामिड", pa: "ਪਿਰਾਮਿਡ" },
  prism: { en: "prism", hi: "प्रिज़्म", pa: "ਪ੍ਰਿਜ਼ਮ" },
  ends: { en: "ends", hi: "सिरे", pa: "ਸਿਰੇ" },
  curved: { en: "curved part", hi: "वक्र भाग", pa: "ਵਕਰ ਹਿੱਸਾ" },
  dec: { en: "decrease", hi: "कमी", pa: "ਘਾਟਾ" },
  inc: { en: "increase", hi: "वृद्धि", pa: "ਵਾਧਾ" },
  waste: { en: "wasted", hi: "बेकार", pa: "ਬੇਕਾਰ" },
};

function words(text: string, lang: Lang): string {
  return text.replace(/§(\w+)§/g, (_m, k: string) => WORDS[k]?.[lang] ?? k);
}

export function renderSteps(spec: Spec, lang: Lang, answerText: string): string[] {
  const L = LABELS[lang];
  spec = { ...spec, given: spec.given.map((x) => words(x, lang)), lines: spec.lines.map((x) => words(x, lang)) };
  const wrap = (tex: string) => (lang === "en" ? `$$${tex}$$` : `$${tex}$`);
  const steps = [
    `${L.given}: ${spec.given.map((x) => `\\(${x}\\)`).join(", ")}`,
    `${L.asked}: ${spec.asked[lang]}`,
    `${L.method}: ${spec.why[lang]}`,
    ...spec.lines.map(wrap),
  ];
  if (spec.tip) steps.push(`${L.tip}: ${spec.tip[lang]}`);
  steps.push(`${L.answer}: ${answerText}`);
  return steps;
}

export const T = (en: string, hi: string, pa: string): L3 => ({ en, hi, pa });
export const ar = (u: string) => `\\text{${u}}^{2}`;
export const ln = (u: string) => `\\text{${u}}`;
