/**
 * Step-by-step explanations for MAL-CP-001 (price alligation / weighted mean)
 * in English, Hindi and Punjabi, written natively per language from each
 * question's own numbers.
 *
 * Same policy as the TSD and TMW step explanations: every builder re-derives
 * the answer from the frozen parameters and returns null if it disagrees with
 * the frozen answer text, so the existing explanation is then kept unchanged.
 */
export type MalLang = "en" | "hi" | "pa";

interface Fr { readonly n: number; readonly d: number }
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fr = (n: number, d = 1): Fr => {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error("bad rational");
  const g = gcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  return { n: (s * n) / g, d: (s * d) / g };
};
const add = (a: Fr, b: Fr) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Fr, b: Fr) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Fr, b: Fr) => fr(a.n * b.n, a.d * b.d);
const div = (a: Fr, b: Fr) => fr(a.n * b.d, a.d * b.n);
const eq = (a: Fr, b: Fr) => a.n === b.n && a.d === b.d;
const sign = (a: Fr) => Math.sign(a.n);
const abs = (a: Fr) => fr(Math.abs(a.n), a.d);
const sum = (xs: Fr[]) => xs.reduce(add, fr(0));

function parse(v: unknown): Fr {
  if (typeof v === "number") return fr(v);
  if (v && typeof v === "object") {
    const o = v as { numerator?: unknown; denominator?: unknown };
    return fr(Number(o.numerator), Number(o.denominator ?? 1));
  }
  throw new Error("bad rational");
}

/** 1302 → "1,302"; fractions as \(58\frac{1}{3}\) like the rest of the chapter. */
function F(a: Fr): string {
  if (a.d === 1) return a.n.toLocaleString("en-IN");
  const w = Math.trunc(a.n / a.d);
  const r = Math.abs(a.n) - Math.abs(w) * a.d;
  return w === 0 ? `\\(\\frac{${a.n}}{${a.d}}\\)` : `\\(${w}\\frac{${r}}{${a.d}}\\)`;
}

/** a : b reduced to whole numbers in lowest terms */
function ratio(a: Fr, b: Fr): [number, number] {
  const l = (a.d * b.d) / gcd(a.d, b.d);
  const x = (a.n * l) / a.d, y = (b.n * l) / b.d;
  const g = gcd(x, y) || 1;
  return [x / g, y / g];
}

const LABELS: Record<string, readonly [string, string]> = {
  "standard wheat": ["मानक गेहूँ", "ਮਿਆਰੀ ਕਣਕ"],
  "high-grade wheat": ["उच्च-ग्रेड गेहूँ", "ਉੱਚ-ਗ੍ਰੇਡ ਕਣਕ"],
  "select wheat": ["चुना हुआ गेहूँ", "ਚੁਣੀ ਹੋਈ ਕਣਕ"],
  "regular tea leaves": ["सामान्य चाय पत्ती", "ਆਮ ਚਾਹ ਪੱਤੀ"],
  "premium tea leaves": ["प्रीमियम चाय पत्ती", "ਪ੍ਰੀਮੀਅਮ ਚਾਹ ਪੱਤੀ"],
  "reserve tea leaves": ["रिज़र्व चाय पत्ती", "ਰਿਜ਼ਰਵ ਚਾਹ ਪੱਤੀ"],
  "regular oil": ["सामान्य तेल", "ਆਮ ਤੇਲ"],
  "premium oil": ["प्रीमियम तेल", "ਪ੍ਰੀਮੀਅਮ ਤੇਲ"],
  "cold-pressed oil": ["कोल्ड-प्रेस्ड तेल", "ਕੋਲਡ-ਪ੍ਰੈੱਸਡ ਤੇਲ"],
  "house-blend beans": ["हाउस-ब्लेंड कॉफी बीन्स", "ਹਾਊਸ-ਬਲੈਂਡ ਕੌਫੀ ਬੀਨਜ਼"],
  "estate beans": ["एस्टेट कॉफी बीन्स", "ਐਸਟੇਟ ਕੌਫੀ ਬੀਨਜ਼"],
  "reserve beans": ["रिज़र्व कॉफी बीन्स", "ਰਿਜ਼ਰਵ ਕੌਫੀ ਬੀਨਜ਼"],
  "standard-grade rice": ["मानक चावल", "ਮਿਆਰੀ ਚੌਲ"],
  "premium-grade rice": ["प्रीमियम चावल", "ਪ੍ਰੀਮੀਅਮ ਚੌਲ"],
  "special-grade rice": ["विशेष श्रेणी चावल", "ਵਿਸ਼ੇਸ਼ ਸ਼੍ਰੇਣੀ ਚੌਲ"],
};

const UNITS: Record<string, { en: readonly [string, string]; hi: string; pa: string; per: readonly [string, string, string] }> = {
  kg: { en: ["kg", "kg"], hi: "किग्रा", pa: "ਕਿਲੋਗ੍ਰਾਮ", per: ["per kg", "प्रति किग्रा", "ਪ੍ਰਤੀ ਕਿਲੋਗ੍ਰਾਮ"] },
  litres: { en: ["litre", "litres"], hi: "लीटर", pa: "ਲੀਟਰ", per: ["per litre", "प्रति लीटर", "ਪ੍ਰਤੀ ਲੀਟਰ"] },
};

type Pick = (en: string, hi: string, pa: string) => string;
interface Ctx {
  lang: MalLang;
  t: Pick;
  /** localized item name */
  name: (label: unknown) => string;
  /** "18 kg" / "18 किग्रा" */
  q: (a: Fr) => string;
  /** "₹48 per kg" */
  price: (a: Fr) => string;
  /** "₹1,302" */
  rs: (a: Fr) => string;
  /** the localized alligation diagram line, if the old explanation had one */
  svg?: string;
}
interface Built { lines: string[]; answerNumbers: Fr[] }
type Builder = (r: Record<string, any>, c: Ctx) => Built | null;

/** Titles follow the chapter's existing layout contract (see mal-001-compact-explanation-audit.ts). */
function methodTitle(c: Ctx, n: 1 | 2 | 0): string {
  if (n === 0) return c.t("Simple Method", "सरल विधि", "ਸੌਖਾ ਤਰੀਕਾ");
  if (n === 1) return c.t("Method 1 — Simple Method", "विधि 1 — सरल विधि", "ਤਰੀਕਾ 1 — ਸੌਖਾ ਤਰੀਕਾ");
  return c.t("Method 2 — Alligation Cross", "विधि 2 — मिश्रण का क्रॉस नियम", "ਤਰੀਕਾ 2 — ਮਿਸ਼ਰਣ ਦਾ ਕ੍ਰਾਸ ਨਿਯਮ");
}

/** The cross rule stated once, with this question's numbers. */
function crossRule(c: Ctx, lowName: string, highName: string, L: Fr, H: Fr, T: string): string {
  return c.t(
    `Cross rule: ${lowName} (cheaper) gets dearer price − target, and ${highName} (dearer) gets target − cheaper price. So ${lowName} : ${highName} = (${F(H)} − ${T}) : (${T} − ${F(L)}).`,
    `क्रॉस नियम: सस्ती वस्तु (${lowName}) को महँगा मूल्य − लक्ष्य मिलता है और महँगी वस्तु (${highName}) को लक्ष्य − सस्ता मूल्य। इसलिए ${lowName} : ${highName} = (${F(H)} − ${T}) : (${T} − ${F(L)})।`,
    `ਕ੍ਰਾਸ ਨਿਯਮ: ਸਸਤੀ ਵਸਤੂ (${lowName}) ਨੂੰ ਮਹਿੰਗਾ ਮੁੱਲ − ਟੀਚਾ ਮਿਲਦਾ ਹੈ ਅਤੇ ਮਹਿੰਗੀ ਵਸਤੂ (${highName}) ਨੂੰ ਟੀਚਾ − ਸਸਤਾ ਮੁੱਲ। ਇਸ ਲਈ ${lowName} : ${highName} = (${F(H)} − ${T}) : (${T} − ${F(L)})।`,
  );
}

function reducedRatioText(a: Fr, b: Fr): string {
  const [x, y] = ratio(a, b);
  return x === a.n && y === b.n && a.d === 1 && b.d === 1 ? `${x} : ${y}` : `${F(a)} : ${F(b)} = ${x} : ${y}`;
}

const answerLine = (c: Ctx, text: string) => c.t(`Answer: ${text}`, `उत्तर: ${text}`, `ਉੱਤਰ: ${text}`);

// ---------------------------------------------------------------- builders

const ratioFromTarget: Builder = (r, c) => {
  const L = parse(r.lowerValue), H = parse(r.higherValue), T = parse(r.targetValue);
  if (!(sign(sub(T, L)) > 0 && sign(sub(H, T)) > 0)) return null;
  const ctx = c as Ctx & { lowLabel: string; highLabel: string };
  const lo = ctx.lowLabel, hi = ctx.highLabel;
  const d1 = sub(H, T), d2 = sub(T, L);
  const [a, b] = ratio(d1, d2);
  const lines = [
    methodTitle(c, 1),
    c.t(
      `Let the mix use x ${c.q(fr(1)).replace(/^1 /, "")} of ${lo} (${c.price(L)}) and y of ${hi} (${c.price(H)}). The total cost must equal the cost at the target price: ${F(L)}x + ${F(H)}y = ${F(T)}(x + y).`,
      `मान लें मात्राएँ हैं — ${lo}: x (${c.price(L)}), ${hi}: y (${c.price(H)})। कुल लागत लक्ष्य मूल्य वाली लागत के बराबर होगी: ${F(L)}x + ${F(H)}y = ${F(T)}(x + y)।`,
      `ਮੰਨ ਲਓ ਮਾਤਰਾਵਾਂ ਹਨ — ${lo}: x (${c.price(L)}), ${hi}: y (${c.price(H)})। ਕੁੱਲ ਲਾਗਤ ਟੀਚੇ ਵਾਲੀ ਲਾਗਤ ਦੇ ਬਰਾਬਰ ਹੋਵੇਗੀ: ${F(L)}x + ${F(H)}y = ${F(T)}(x + y)।`,
    ),
    c.t(
      `Bring x terms to one side and y terms to the other: (${F(H)} − ${F(T)})y = (${F(T)} − ${F(L)})x, so ${F(d1)}y = ${F(d2)}x.`,
      `x वाले पद एक ओर और y वाले पद दूसरी ओर रखें: (${F(H)} − ${F(T)})y = (${F(T)} − ${F(L)})x, यानी ${F(d1)}y = ${F(d2)}x।`,
      `x ਵਾਲੇ ਪਦ ਇੱਕ ਪਾਸੇ ਅਤੇ y ਵਾਲੇ ਦੂਜੇ ਪਾਸੇ ਰੱਖੋ: (${F(H)} − ${F(T)})y = (${F(T)} − ${F(L)})x, ਭਾਵ ${F(d1)}y = ${F(d2)}x।`,
    ),
    c.t(
      `Therefore x : y = ${reducedRatioText(d1, d2)}.`,
      `इसलिए x : y = ${reducedRatioText(d1, d2)}।`,
      `ਇਸ ਲਈ x : y = ${reducedRatioText(d1, d2)}।`,
    ),
    methodTitle(c, 2),
    ...(c.svg ? [c.svg] : []),
    crossRule(c, lo, hi, L, H, F(T)),
    c.t(
      `${lo} : ${hi} = ${reducedRatioText(d1, d2)}, the same answer in one line.`,
      `${lo} : ${hi} = ${reducedRatioText(d1, d2)}, यही उत्तर एक पंक्ति में।`,
      `${lo} : ${hi} = ${reducedRatioText(d1, d2)}, ਇਹੀ ਉੱਤਰ ਇੱਕ ਲਾਈਨ ਵਿੱਚ।`,
    ),
    answerLine(c, `${lo} : ${hi} = ${a} : ${b}`),
  ];
  return { lines, answerNumbers: [fr(a), fr(b)] };
};

function meanLines(c: Ctx, comps: { label: string; q: Fr; v: Fr }[], parts: boolean): Built {
  const costs = comps.map((x) => mul(x.q, x.v));
  const S = sum(costs), Q = sum(comps.map((x) => x.q));
  const M = div(S, Q);
  const qty = (a: Fr) => (parts ? c.t(`${F(a)} ${a.n === a.d ? "part" : "parts"}`, `${F(a)} भाग`, `${F(a)} ${a.n === a.d ? "ਹਿੱਸਾ" : "ਹਿੱਸੇ"}`) : c.q(a));
  const lines = [methodTitle(c, 0)];
  if (parts) {
    lines.push(c.t(
      `The ratio ${comps.map((x) => F(x.q)).join(" : ")} tells us the mix has ${comps.map((x) => `${qty(x.q)} of ${x.label}`).join(" and ")}. Any actual quantity in this ratio gives the same average, so work with the parts.`,
      `अनुपात ${comps.map((x) => F(x.q)).join(" : ")} का अर्थ है — ${comps.map((x) => `${x.label}: ${qty(x.q)}`).join(", ")}। इस अनुपात की कोई भी असली मात्रा लें, औसत वही रहेगा, इसलिए भागों से ही हल करें।`,
      `ਅਨੁਪਾਤ ${comps.map((x) => F(x.q)).join(" : ")} ਦਾ ਅਰਥ ਹੈ — ${comps.map((x) => `${x.label}: ${qty(x.q)}`).join(", ")}। ਇਸ ਅਨੁਪਾਤ ਦੀ ਕੋਈ ਵੀ ਅਸਲ ਮਾਤਰਾ ਲਓ, ਔਸਤ ਉਹੀ ਰਹੇਗੀ, ਇਸ ਲਈ ਹਿੱਸਿਆਂ ਨਾਲ ਹੀ ਹੱਲ ਕਰੋ।`,
    ));
  }
  comps.forEach((x, i) => lines.push(c.t(
    `Cost of ${x.label} = ${qty(x.q)} × ${c.rs(x.v)} = ${c.rs(costs[i]!)}.`,
    `${x.label} की लागत = ${qty(x.q)} × ${c.rs(x.v)} = ${c.rs(costs[i]!)}।`,
    `${x.label} ਦੀ ਲਾਗਤ = ${qty(x.q)} × ${c.rs(x.v)} = ${c.rs(costs[i]!)}।`,
  )));
  const unitWord = parts ? c.t("parts", "भाग", "ਹਿੱਸੇ") : c.q(Q).replace(/^\S+ /, "");
  lines.push(c.t(
    `Total cost = ${costs.map(c.rs).join(" + ")} = ${c.rs(S)}. Total quantity = ${comps.map((x) => F(x.q)).join(" + ")} = ${F(Q)} ${unitWord}.`,
    `कुल लागत = ${costs.map(c.rs).join(" + ")} = ${c.rs(S)}। कुल मात्रा = ${comps.map((x) => F(x.q)).join(" + ")} = ${F(Q)} ${unitWord}।`,
    `ਕੁੱਲ ਲਾਗਤ = ${costs.map(c.rs).join(" + ")} = ${c.rs(S)}। ਕੁੱਲ ਮਾਤਰਾ = ${comps.map((x) => F(x.q)).join(" + ")} = ${F(Q)} ${unitWord}।`,
  ));
  lines.push(c.t(
    `Average price = total cost ÷ total quantity = ${c.rs(S)} ÷ ${F(Q)} = ${c.price(M)}.`,
    `औसत मूल्य = कुल लागत ÷ कुल मात्रा = ${c.rs(S)} ÷ ${F(Q)} = ${c.price(M)}।`,
    `ਔਸਤ ਮੁੱਲ = ਕੁੱਲ ਲਾਗਤ ÷ ਕੁੱਲ ਮਾਤਰਾ = ${c.rs(S)} ÷ ${F(Q)} = ${c.price(M)}।`,
  ));
  lines.push(answerLine(c, c.price(M)));
  return { lines, answerNumbers: [M] };
}

const meanFromComponents: Builder = (r, c) => {
  const comps = (r.components as any[]).map((x) => ({ label: c.name(x.label), q: parse(x.quantity), v: parse(x.value) }));
  const parts = (c as any).prototypeId === "MAL-CP001-PROT-MEAN-FROM-RATIO";
  return meanLines(c, comps, parts);
};

/** Missing price: by quantities (QL-005) or ratio parts (QL-006). */
function missingPrice(
  c: Ctx,
  known: { label: string; q: Fr; v: Fr },
  unknown: { label: string; q: Fr },
  unknownIsLower: boolean,
  T: Fr,
  parts: boolean,
): Built | null {
  const qty = (a: Fr) => (parts ? c.t(`${F(a)} ${a.n === a.d ? "part" : "parts"}`, `${F(a)} भाग`, `${F(a)} ${a.n === a.d ? "ਹਿੱਸਾ" : "ਹਿੱਸੇ"}`) : c.q(a));
  const Q = add(known.q, unknown.q);
  const C = mul(Q, T), K = mul(known.q, known.v), U = sub(C, K);
  const x = div(U, unknown.q);
  if (sign(x) <= 0) return null;
  if (unknownIsLower ? !(sign(sub(T, x)) > 0 && sign(sub(known.v, T)) > 0) : !(sign(sub(x, T)) > 0 && sign(sub(T, known.v)) > 0)) return null;
  const lines = [methodTitle(c, 1)];
  if (parts) {
    lines.push(c.t(
      `Take the ratio as actual amounts: ${unknownIsLower ? unknown.label : known.label} = ${qty(unknownIsLower ? unknown.q : known.q)} and ${unknownIsLower ? known.label : unknown.label} = ${qty(unknownIsLower ? known.q : unknown.q)}.`,
      `अनुपात को असली मात्रा मान लें: ${unknownIsLower ? unknown.label : known.label} = ${qty(unknownIsLower ? unknown.q : known.q)} और ${unknownIsLower ? known.label : unknown.label} = ${qty(unknownIsLower ? known.q : unknown.q)}।`,
      `ਅਨੁਪਾਤ ਨੂੰ ਅਸਲ ਮਾਤਰਾ ਮੰਨ ਲਓ: ${unknownIsLower ? unknown.label : known.label} = ${qty(unknownIsLower ? unknown.q : known.q)} ਅਤੇ ${unknownIsLower ? known.label : unknown.label} = ${qty(unknownIsLower ? known.q : unknown.q)}।`,
    ));
  }
  lines.push(
    c.t(
      `Total quantity = ${F(known.q)} + ${F(unknown.q)} = ${qty(Q)}. At the mixture price the whole mix costs ${F(Q)} × ${c.rs(T)} = ${c.rs(C)}.`,
      `कुल मात्रा = ${F(known.q)} + ${F(unknown.q)} = ${qty(Q)}। मिश्रण के मूल्य पर पूरे मिश्रण की लागत = ${F(Q)} × ${c.rs(T)} = ${c.rs(C)}।`,
      `ਕੁੱਲ ਮਾਤਰਾ = ${F(known.q)} + ${F(unknown.q)} = ${qty(Q)}। ਮਿਸ਼ਰਣ ਦੇ ਮੁੱਲ ਤੇ ਪੂਰੇ ਮਿਸ਼ਰਣ ਦੀ ਲਾਗਤ = ${F(Q)} × ${c.rs(T)} = ${c.rs(C)}।`,
    ),
    c.t(
      `${known.label} costs ${F(known.q)} × ${c.rs(known.v)} = ${c.rs(K)}. So ${unknown.label} must cost ${c.rs(C)} − ${c.rs(K)} = ${c.rs(U)}.`,
      `${known.label} की लागत = ${F(known.q)} × ${c.rs(known.v)} = ${c.rs(K)}। इसलिए ${unknown.label} की लागत = ${c.rs(C)} − ${c.rs(K)} = ${c.rs(U)}।`,
      `${known.label} ਦੀ ਲਾਗਤ = ${F(known.q)} × ${c.rs(known.v)} = ${c.rs(K)}। ਇਸ ਲਈ ${unknown.label} ਦੀ ਲਾਗਤ = ${c.rs(C)} − ${c.rs(K)} = ${c.rs(U)}।`,
    ),
    c.t(
      `Price of ${unknown.label} = ${c.rs(U)} ÷ ${F(unknown.q)} = ${c.price(x)}.`,
      `${unknown.label} का मूल्य = ${c.rs(U)} ÷ ${F(unknown.q)} = ${c.price(x)}।`,
      `${unknown.label} ਦਾ ਮੁੱਲ = ${c.rs(U)} ÷ ${F(unknown.q)} = ${c.price(x)}।`,
    ),
    methodTitle(c, 2),
    ...(c.svg ? [c.svg] : []),
  );
  // Cross: lower : higher = (H − T) : (T − L), and it must equal the quantity ratio.
  if (unknownIsLower) {
    const d = sub(known.v, T); // H − T, the unknown (cheaper) item's share
    const e = div(mul(d, known.q), unknown.q); // T − x
    lines.push(
      c.t(
        `${unknown.label} is the cheaper item. Its cross share is ${F(known.v)} − ${F(T)} = ${F(d)}, and ${known.label}'s share is ${F(T)} − x. The shares must match the quantities: ${F(d)} : (${F(T)} − x) = ${F(unknown.q)} : ${F(known.q)}.`,
        `${unknown.label} सस्ती वस्तु है। क्रॉस में इसका भाग = ${F(known.v)} − ${F(T)} = ${F(d)} और ${known.label} का भाग = ${F(T)} − x। ये भाग मात्राओं के अनुपात के बराबर होंगे: ${F(d)} : (${F(T)} − x) = ${F(unknown.q)} : ${F(known.q)}।`,
        `${unknown.label} ਸਸਤੀ ਵਸਤੂ ਹੈ। ਕ੍ਰਾਸ ਵਿੱਚ ਇਸ ਦਾ ਹਿੱਸਾ = ${F(known.v)} − ${F(T)} = ${F(d)} ਅਤੇ ${known.label} ਦਾ ਹਿੱਸਾ = ${F(T)} − x। ਇਹ ਹਿੱਸੇ ਮਾਤਰਾਵਾਂ ਦੇ ਅਨੁਪਾਤ ਦੇ ਬਰਾਬਰ ਹੋਣਗੇ: ${F(d)} : (${F(T)} − x) = ${F(unknown.q)} : ${F(known.q)}।`,
      ),
      c.t(
        `So ${F(T)} − x = ${F(d)} × ${F(known.q)} ÷ ${F(unknown.q)} = ${F(e)}, and x = ${F(T)} − ${F(e)} = ${F(x)}.`,
        `इसलिए ${F(T)} − x = ${F(d)} × ${F(known.q)} ÷ ${F(unknown.q)} = ${F(e)}, और x = ${F(T)} − ${F(e)} = ${F(x)}।`,
        `ਇਸ ਲਈ ${F(T)} − x = ${F(d)} × ${F(known.q)} ÷ ${F(unknown.q)} = ${F(e)}, ਅਤੇ x = ${F(T)} − ${F(e)} = ${F(x)}।`,
      ),
    );
    if (!eq(sub(T, e), x)) return null;
  } else {
    const d = sub(T, known.v); // T − L, the unknown (dearer) item's share
    const e = div(mul(d, known.q), unknown.q); // x − T
    lines.push(
      c.t(
        `${unknown.label} is the dearer item. Its cross share is ${F(T)} − ${F(known.v)} = ${F(d)}, and ${known.label}'s share is x − ${F(T)}. The shares must match the quantities: (x − ${F(T)}) : ${F(d)} = ${F(known.q)} : ${F(unknown.q)}.`,
        `${unknown.label} महँगी वस्तु है। क्रॉस में इसका भाग = ${F(T)} − ${F(known.v)} = ${F(d)} और ${known.label} का भाग = x − ${F(T)}। ये भाग मात्राओं के अनुपात के बराबर होंगे: (x − ${F(T)}) : ${F(d)} = ${F(known.q)} : ${F(unknown.q)}।`,
        `${unknown.label} ਮਹਿੰਗੀ ਵਸਤੂ ਹੈ। ਕ੍ਰਾਸ ਵਿੱਚ ਇਸ ਦਾ ਹਿੱਸਾ = ${F(T)} − ${F(known.v)} = ${F(d)} ਅਤੇ ${known.label} ਦਾ ਹਿੱਸਾ = x − ${F(T)}। ਇਹ ਹਿੱਸੇ ਮਾਤਰਾਵਾਂ ਦੇ ਅਨੁਪਾਤ ਦੇ ਬਰਾਬਰ ਹੋਣਗੇ: (x − ${F(T)}) : ${F(d)} = ${F(known.q)} : ${F(unknown.q)}।`,
      ),
      c.t(
        `So x − ${F(T)} = ${F(d)} × ${F(known.q)} ÷ ${F(unknown.q)} = ${F(e)}, and x = ${F(T)} + ${F(e)} = ${F(x)}.`,
        `इसलिए x − ${F(T)} = ${F(d)} × ${F(known.q)} ÷ ${F(unknown.q)} = ${F(e)}, और x = ${F(T)} + ${F(e)} = ${F(x)}।`,
        `ਇਸ ਲਈ x − ${F(T)} = ${F(d)} × ${F(known.q)} ÷ ${F(unknown.q)} = ${F(e)}, ਅਤੇ x = ${F(T)} + ${F(e)} = ${F(x)}।`,
      ),
    );
    if (!eq(add(T, e), x)) return null;
  }
  lines.push(answerLine(c, c.price(x)));
  return { lines, answerNumbers: [x] };
}

const unknownComponentValue: Builder = (r, c) => {
  const known = (r.knownComponents as any[]);
  if (known.length !== 1) return null;
  const k = { label: c.name(known[0].label), q: parse(known[0].quantity), v: parse(known[0].value) };
  const u = { label: c.name(r.unknownComponentLabel), q: parse(r.unknownQuantity) };
  return missingPrice(c, k, u, r.unknownComponentId === "lower", parse(r.targetValue), false);
};

const sourceValueFromRatio: Builder = (r, c) => {
  const lowQ = parse(r.lowerRatioPart), highQ = parse(r.higherRatioPart);
  const lowN = c.name(r.lowerComponentLabel), highN = c.name(r.higherComponentLabel);
  const knownLower = r.knownSide === "LOWER";
  const k = knownLower ? { label: lowN, q: lowQ, v: parse(r.knownValue) } : { label: highN, q: highQ, v: parse(r.knownValue) };
  const u = knownLower ? { label: highN, q: highQ } : { label: lowN, q: lowQ };
  return missingPrice(c, k, u, !knownLower, parse(r.targetValue), true);
};

const addSourceToReachTarget: Builder = (r, c) => {
  const init = r.initialComponents as any[];
  if (init.length !== 1) return null;
  const q0 = parse(init[0].quantity), v0 = parse(init[0].value), va = parse(r.addedValue), T = parse(r.targetValue);
  const n0 = c.name(init[0].label), na = c.name(r.addedComponentLabel);
  const C0 = mul(q0, v0), TQ0 = mul(T, q0);
  let coef = sub(va, T), rhs = sub(TQ0, C0);
  if (sign(coef) < 0) { coef = abs(coef); rhs = sub(C0, TQ0); }
  if (sign(coef) === 0 || sign(rhs) <= 0) return null;
  const qa = div(rhs, coef);
  const s1 = abs(sub(va, T)), s2 = abs(sub(T, v0));
  const [a, b] = ratio(s1, s2);
  const part = div(q0, fr(a));
  if (!eq(mul(part, fr(b)), qa)) return null;
  const vaGreater = sign(sub(va, T)) > 0;
  const lines = [
    methodTitle(c, 1),
    c.t(
      `Let the mix contain q ${c.q(fr(2)).replace(/^2 /, "")} of ${na}. Cost of ${n0} + cost of ${na} = cost of the whole mix at the mixture price: ${F(q0)} × ${F(v0)} + ${F(va)}q = ${F(T)}(${F(q0)} + q).`,
      `मान लें मिश्रण में ${na} की मात्रा q है। ${n0} की लागत + ${na} की लागत = मिश्रण मूल्य पर पूरे मिश्रण की लागत: ${F(q0)} × ${F(v0)} + ${F(va)}q = ${F(T)}(${F(q0)} + q)।`,
      `ਮੰਨ ਲਓ ਮਿਸ਼ਰਣ ਵਿੱਚ ${na} ਦੀ ਮਾਤਰਾ q ਹੈ। ${n0} ਦੀ ਲਾਗਤ + ${na} ਦੀ ਲਾਗਤ = ਮਿਸ਼ਰਣ ਮੁੱਲ ਤੇ ਪੂਰੇ ਮਿਸ਼ਰਣ ਦੀ ਲਾਗਤ: ${F(q0)} × ${F(v0)} + ${F(va)}q = ${F(T)}(${F(q0)} + q)।`,
    ),
    c.t(
      `Multiply out: ${F(C0)} + ${F(va)}q = ${F(TQ0)} + ${F(T)}q.`,
      `गुणा करके खोलें: ${F(C0)} + ${F(va)}q = ${F(TQ0)} + ${F(T)}q।`,
      `ਗੁਣਾ ਕਰਕੇ ਖੋਲ੍ਹੋ: ${F(C0)} + ${F(va)}q = ${F(TQ0)} + ${F(T)}q।`,
    ),
    c.t(
      `Collect the q terms: ${vaGreater ? `(${F(va)} − ${F(T)})q = ${F(TQ0)} − ${F(C0)}` : `(${F(T)} − ${F(va)})q = ${F(C0)} − ${F(TQ0)}`}, so ${F(coef)}q = ${F(rhs)} and q = ${F(rhs)} ÷ ${F(coef)} = ${c.q(qa)}.`,
      `q वाले पद एक ओर करें: ${vaGreater ? `(${F(va)} − ${F(T)})q = ${F(TQ0)} − ${F(C0)}` : `(${F(T)} − ${F(va)})q = ${F(C0)} − ${F(TQ0)}`}, यानी ${F(coef)}q = ${F(rhs)} और q = ${F(rhs)} ÷ ${F(coef)} = ${c.q(qa)}।`,
      `q ਵਾਲੇ ਪਦ ਇੱਕ ਪਾਸੇ ਕਰੋ: ${vaGreater ? `(${F(va)} − ${F(T)})q = ${F(TQ0)} − ${F(C0)}` : `(${F(T)} − ${F(va)})q = ${F(C0)} − ${F(TQ0)}`}, ਭਾਵ ${F(coef)}q = ${F(rhs)} ਅਤੇ q = ${F(rhs)} ÷ ${F(coef)} = ${c.q(qa)}।`,
    ),
    methodTitle(c, 2),
    ...(c.svg ? [c.svg] : []),
    c.t(
      `Each item's share is the gap between the other item's price and the target: ${n0} : ${na} = ${vaGreater ? `(${F(va)} − ${F(T)}) : (${F(T)} − ${F(v0)})` : `(${F(T)} − ${F(va)}) : (${F(v0)} − ${F(T)})`} = ${reducedRatioText(s1, s2)}.`,
      `हर वस्तु का भाग = दूसरी वस्तु के मूल्य और लक्ष्य का अंतर: ${n0} : ${na} = ${vaGreater ? `(${F(va)} − ${F(T)}) : (${F(T)} − ${F(v0)})` : `(${F(T)} − ${F(va)}) : (${F(v0)} − ${F(T)})`} = ${reducedRatioText(s1, s2)}।`,
      `ਹਰ ਵਸਤੂ ਦਾ ਹਿੱਸਾ = ਦੂਜੀ ਵਸਤੂ ਦੇ ਮੁੱਲ ਅਤੇ ਟੀਚੇ ਦਾ ਫ਼ਰਕ: ${n0} : ${na} = ${vaGreater ? `(${F(va)} − ${F(T)}) : (${F(T)} − ${F(v0)})` : `(${F(T)} − ${F(va)}) : (${F(v0)} − ${F(T)})`} = ${reducedRatioText(s1, s2)}।`,
    ),
    c.t(
      `The ${c.q(q0)} of ${n0} = ${a} ${a === 1 ? "part" : "parts"}, so one part = ${F(q0)} ÷ ${a} = ${c.q(part)}. ${na} = ${b} × ${F(part)} = ${c.q(qa)}.`,
      `${n0} = ${c.q(q0)} = ${a} भाग, इसलिए एक भाग = ${F(q0)} ÷ ${a} = ${c.q(part)}। ${na} = ${b} × ${F(part)} = ${c.q(qa)}।`,
      `${n0} = ${c.q(q0)} = ${a} ${a === 1 ? "ਹਿੱਸਾ" : "ਹਿੱਸੇ"}, ਇਸ ਲਈ ਇੱਕ ਹਿੱਸਾ = ${F(q0)} ÷ ${a} = ${c.q(part)}। ${na} = ${b} × ${F(part)} = ${c.q(qa)}।`,
    ),
    answerLine(c, c.q(qa)),
  ];
  return { lines, answerNumbers: [qa] };
};

const unknownComponentQuantity: Builder = (r, c) => {
  // Two-item version (QL-007): same as adding a known-price item, so show the alligation cross too.
  if ((r.knownComponents as any[]).length === 1) {
    return addSourceToReachTarget({
      initialComponents: r.knownComponents,
      addedComponentLabel: r.unknownComponentLabel,
      addedValue: r.unknownValue,
      targetValue: r.targetValue,
    }, c);
  }
  const known = (r.knownComponents as any[]).map((x) => ({ label: c.name(x.label), q: parse(x.quantity), v: parse(x.value) }));
  const vu = parse(r.unknownValue), T = parse(r.targetValue), nu = c.name(r.unknownComponentLabel);
  const costs = known.map((x) => mul(x.q, x.v));
  const K = sum(costs), Qk = sum(known.map((x) => x.q)), TQ = mul(T, Qk);
  let coef = sub(vu, T), rhs = sub(TQ, K);
  const vuGreater = sign(coef) > 0;
  if (!vuGreater) { coef = abs(coef); rhs = sub(K, TQ); }
  if (sign(coef) === 0 || sign(rhs) <= 0) return null;
  const qu = div(rhs, coef);
  const lines = [
    methodTitle(c, 0),
    c.t(
      `Known part of the mix: ${known.map((x, i) => `${x.label} ${F(x.q)} × ${c.rs(x.v)} = ${c.rs(costs[i]!)}`).join("; ")}. Together: ${c.rs(K)} for ${c.q(Qk)}.`,
      `मिश्रण का ज्ञात भाग: ${known.map((x, i) => `${x.label} ${F(x.q)} × ${c.rs(x.v)} = ${c.rs(costs[i]!)}`).join("; ")}। कुल: ${c.q(Qk)} की लागत ${c.rs(K)}।`,
      `ਮਿਸ਼ਰਣ ਦਾ ਪਤਾ ਹਿੱਸਾ: ${known.map((x, i) => `${x.label} ${F(x.q)} × ${c.rs(x.v)} = ${c.rs(costs[i]!)}`).join("; ")}। ਕੁੱਲ: ${c.q(Qk)} ਦੀ ਲਾਗਤ ${c.rs(K)}।`,
    ),
    c.t(
      `Let q be the quantity of ${nu} (${c.price(vu)}). The whole mix costs ${c.price(T)}: ${F(K)} + ${F(vu)}q = ${F(T)}(${F(Qk)} + q) = ${F(TQ)} + ${F(T)}q.`,
      `मान लें ${nu} (${c.price(vu)}) की मात्रा q है। पूरा मिश्रण ${c.price(T)} का है: ${F(K)} + ${F(vu)}q = ${F(T)}(${F(Qk)} + q) = ${F(TQ)} + ${F(T)}q।`,
      `ਮੰਨ ਲਓ ${nu} (${c.price(vu)}) ਦੀ ਮਾਤਰਾ q ਹੈ। ਪੂਰਾ ਮਿਸ਼ਰਣ ${c.price(T)} ਦਾ ਹੈ: ${F(K)} + ${F(vu)}q = ${F(T)}(${F(Qk)} + q) = ${F(TQ)} + ${F(T)}q।`,
    ),
    c.t(
      `Collect the q terms: ${vuGreater ? `(${F(vu)} − ${F(T)})q = ${F(TQ)} − ${F(K)}` : `(${F(T)} − ${F(vu)})q = ${F(K)} − ${F(TQ)}`}, so ${F(coef)}q = ${F(rhs)}.`,
      `q वाले पद एक ओर करें: ${vuGreater ? `(${F(vu)} − ${F(T)})q = ${F(TQ)} − ${F(K)}` : `(${F(T)} − ${F(vu)})q = ${F(K)} − ${F(TQ)}`}, यानी ${F(coef)}q = ${F(rhs)}।`,
      `q ਵਾਲੇ ਪਦ ਇੱਕ ਪਾਸੇ ਕਰੋ: ${vuGreater ? `(${F(vu)} − ${F(T)})q = ${F(TQ)} − ${F(K)}` : `(${F(T)} − ${F(vu)})q = ${F(K)} − ${F(TQ)}`}, ਭਾਵ ${F(coef)}q = ${F(rhs)}।`,
    ),
    c.t(
      `q = ${F(rhs)} ÷ ${F(coef)} = ${c.q(qu)}.`,
      `q = ${F(rhs)} ÷ ${F(coef)} = ${c.q(qu)}।`,
      `q = ${F(rhs)} ÷ ${F(coef)} = ${c.q(qu)}।`,
    ),
    c.t(
      `Check: total cost ${c.rs(add(K, mul(vu, qu)))} ÷ total ${c.q(add(Qk, qu))} = ${c.price(div(add(K, mul(vu, qu)), add(Qk, qu)))}, the stated mixture price.`,
      `जाँच: कुल लागत ${c.rs(add(K, mul(vu, qu)))} ÷ कुल मात्रा ${c.q(add(Qk, qu))} = ${c.price(div(add(K, mul(vu, qu)), add(Qk, qu)))}, जो दिया गया मिश्रण मूल्य है।`,
      `ਜਾਂਚ: ਕੁੱਲ ਲਾਗਤ ${c.rs(add(K, mul(vu, qu)))} ÷ ਕੁੱਲ ਮਾਤਰਾ ${c.q(add(Qk, qu))} = ${c.price(div(add(K, mul(vu, qu)), add(Qk, qu)))}, ਜੋ ਦਿੱਤਾ ਮਿਸ਼ਰਣ ਮੁੱਲ ਹੈ।`,
    ),
    answerLine(c, c.q(qu)),
  ];
  if (!eq(div(add(K, mul(vu, qu)), add(Qk, qu)), T)) return null;
  return { lines, answerNumbers: [qu] };
};

function splitTotal(r: Record<string, any>, c: Ctx, requested: "BOTH" | "LOWER" | "HIGHER"): Built | null {
  const L = parse(r.lowerValue), H = parse(r.higherValue), Q = parse(r.totalQuantity), T = parse(r.targetValue);
  if (!(sign(sub(T, L)) > 0 && sign(sub(H, T)) > 0)) return null;
  const lo = c.name(r.lowerComponentLabel), hi = c.name(r.higherComponentLabel);
  const HQ = mul(H, Q), TQ = mul(T, Q), num = sub(HQ, TQ), den = sub(H, L);
  const x = div(num, den), y = sub(Q, x);
  const d1 = sub(H, T), d2 = sub(T, L);
  const [a, b] = ratio(d1, d2);
  const part = div(Q, fr(a + b));
  if (!eq(mul(part, fr(a)), x) || !eq(mul(part, fr(b)), y)) return null;
  const lines = [
    methodTitle(c, 1),
    c.t(
      `Let ${lo} = x. Then ${hi} = ${F(Q)} − x. Cost equation for the whole ${c.q(Q)}: ${F(L)}x + ${F(H)}(${F(Q)} − x) = ${F(T)} × ${F(Q)}.`,
      `मान लें ${lo} = x, तो ${hi} = ${F(Q)} − x। पूरे ${c.q(Q)} की लागत का समीकरण: ${F(L)}x + ${F(H)}(${F(Q)} − x) = ${F(T)} × ${F(Q)}।`,
      `ਮੰਨ ਲਓ ${lo} = x, ਤਾਂ ${hi} = ${F(Q)} − x। ਪੂਰੇ ${c.q(Q)} ਦੀ ਲਾਗਤ ਦਾ ਸਮੀਕਰਨ: ${F(L)}x + ${F(H)}(${F(Q)} − x) = ${F(T)} × ${F(Q)}।`,
    ),
    c.t(
      `Multiply out: ${F(L)}x + ${F(HQ)} − ${F(H)}x = ${F(TQ)}, so ${F(HQ)} − ${F(TQ)} = (${F(H)} − ${F(L)})x, i.e. ${F(num)} = ${F(den)}x.`,
      `गुणा करके खोलें: ${F(L)}x + ${F(HQ)} − ${F(H)}x = ${F(TQ)}, इसलिए ${F(HQ)} − ${F(TQ)} = (${F(H)} − ${F(L)})x, यानी ${F(num)} = ${F(den)}x।`,
      `ਗੁਣਾ ਕਰਕੇ ਖੋਲ੍ਹੋ: ${F(L)}x + ${F(HQ)} − ${F(H)}x = ${F(TQ)}, ਇਸ ਲਈ ${F(HQ)} − ${F(TQ)} = (${F(H)} − ${F(L)})x, ਭਾਵ ${F(num)} = ${F(den)}x।`,
    ),
    c.t(
      `x = ${F(num)} ÷ ${F(den)} = ${c.q(x)}, so ${lo} = ${c.q(x)} and ${hi} = ${F(Q)} − ${F(x)} = ${c.q(y)}.`,
      `x = ${F(num)} ÷ ${F(den)} = ${c.q(x)}, इसलिए ${lo} = ${c.q(x)} और ${hi} = ${F(Q)} − ${F(x)} = ${c.q(y)}।`,
      `x = ${F(num)} ÷ ${F(den)} = ${c.q(x)}, ਇਸ ਲਈ ${lo} = ${c.q(x)} ਅਤੇ ${hi} = ${F(Q)} − ${F(x)} = ${c.q(y)}।`,
    ),
    methodTitle(c, 2),
    ...(c.svg ? [c.svg] : []),
    crossRule(c, lo, hi, L, H, F(T)) .replace(/\)\.$/u, `) = ${reducedRatioText(d1, d2)}.`).replace(/\)।$/u, `) = ${reducedRatioText(d1, d2)}।`),
    c.t(
      `Total parts = ${a} + ${b} = ${a + b}; one part = ${F(Q)} ÷ ${a + b} = ${c.q(part)}. ${lo} = ${a} × ${F(part)} = ${c.q(x)}, ${hi} = ${b} × ${F(part)} = ${c.q(y)}.`,
      `कुल भाग = ${a} + ${b} = ${a + b}; एक भाग = ${F(Q)} ÷ ${a + b} = ${c.q(part)}। ${lo} = ${a} × ${F(part)} = ${c.q(x)}, ${hi} = ${b} × ${F(part)} = ${c.q(y)}।`,
      `ਕੁੱਲ ਹਿੱਸੇ = ${a} + ${b} = ${a + b}; ਇੱਕ ਹਿੱਸਾ = ${F(Q)} ÷ ${a + b} = ${c.q(part)}। ${lo} = ${a} × ${F(part)} = ${c.q(x)}, ${hi} = ${b} × ${F(part)} = ${c.q(y)}।`,
    ),
  ];
  if (requested === "BOTH") {
    lines.push(answerLine(c, c.t(`${c.q(x)} of ${lo} and ${c.q(y)} of ${hi}`, `${lo} ${c.q(x)} और ${hi} ${c.q(y)}`, `${lo} ${c.q(x)} ਅਤੇ ${hi} ${c.q(y)}`)));
    return { lines, answerNumbers: [x, y] };
  }
  const v = requested === "LOWER" ? x : y;
  const n = requested === "LOWER" ? lo : hi;
  lines.push(answerLine(c, c.t(`${n} = ${c.q(v)}`, `${n} = ${c.q(v)}`, `${n} = ${c.q(v)}`)));
  return { lines, answerNumbers: [v] };
}

const twoStageMean: Builder = (r, c) => {
  const s1 = (r.stageOneComponents as any[]).map((x) => ({ label: c.name(x.label), q: parse(x.quantity), v: parse(x.value) }));
  const used = parse(r.stageOneQuantityUsed);
  const fc = { label: c.name(r.finalComponent.label), q: parse(r.finalComponent.quantity), v: parse(r.finalComponent.value) };
  const costs = s1.map((x) => mul(x.q, x.v));
  const S1 = sum(costs), Q1 = sum(s1.map((x) => x.q)), m1 = div(S1, Q1);
  const cu = mul(used, m1), c3 = mul(fc.q, fc.v), S2 = add(cu, c3), Q2 = add(used, fc.q), M = div(S2, Q2);
  const lines = [
    methodTitle(c, 0),
    c.t(
      `First mix: ${s1.map((x, i) => `${x.label} ${F(x.q)} × ${c.rs(x.v)} = ${c.rs(costs[i]!)}`).join(", ")}. Total ${c.rs(S1)} for ${c.q(Q1)}.`,
      `पहला मिश्रण: ${s1.map((x, i) => `${x.label} ${F(x.q)} × ${c.rs(x.v)} = ${c.rs(costs[i]!)}`).join(", ")}। ${c.q(Q1)} की कुल लागत ${c.rs(S1)}।`,
      `ਪਹਿਲਾ ਮਿਸ਼ਰਣ: ${s1.map((x, i) => `${x.label} ${F(x.q)} × ${c.rs(x.v)} = ${c.rs(costs[i]!)}`).join(", ")}। ${c.q(Q1)} ਦੀ ਕੁੱਲ ਲਾਗਤ ${c.rs(S1)}।`,
    ),
    c.t(
      `Price of the first mix = ${c.rs(S1)} ÷ ${F(Q1)} = ${c.price(m1)}. Every portion of it has this same price.`,
      `पहले मिश्रण का मूल्य = ${c.rs(S1)} ÷ ${F(Q1)} = ${c.price(m1)}। इसके हर हिस्से का मूल्य यही रहेगा।`,
      `ਪਹਿਲੇ ਮਿਸ਼ਰਣ ਦਾ ਮੁੱਲ = ${c.rs(S1)} ÷ ${F(Q1)} = ${c.price(m1)}। ਇਸ ਦੇ ਹਰ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਇਹੀ ਰਹੇਗਾ।`,
    ),
    c.t(
      `The ${c.q(used)} taken from it costs ${F(used)} × ${F(m1)} = ${c.rs(cu)}. ${fc.label} adds ${F(fc.q)} × ${c.rs(fc.v)} = ${c.rs(c3)}.`,
      `इसमें से लिए गए ${c.q(used)} की लागत = ${F(used)} × ${F(m1)} = ${c.rs(cu)}। ${fc.label} की लागत = ${F(fc.q)} × ${c.rs(fc.v)} = ${c.rs(c3)}।`,
      `ਇਸ ਵਿੱਚੋਂ ਲਏ ${c.q(used)} ਦੀ ਲਾਗਤ = ${F(used)} × ${F(m1)} = ${c.rs(cu)}। ${fc.label} ਦੀ ਲਾਗਤ = ${F(fc.q)} × ${c.rs(fc.v)} = ${c.rs(c3)}।`,
    ),
    c.t(
      `Final mix: ${c.rs(cu)} + ${c.rs(c3)} = ${c.rs(S2)} for ${F(used)} + ${F(fc.q)} = ${c.q(Q2)}.`,
      `अंतिम मिश्रण: ${c.q(Q2)} (${F(used)} + ${F(fc.q)}) की लागत = ${c.rs(cu)} + ${c.rs(c3)} = ${c.rs(S2)}।`,
      `ਅੰਤਿਮ ਮਿਸ਼ਰਣ: ${c.q(Q2)} (${F(used)} + ${F(fc.q)}) ਦੀ ਲਾਗਤ = ${c.rs(cu)} + ${c.rs(c3)} = ${c.rs(S2)}।`,
    ),
    c.t(
      `Final average price = ${c.rs(S2)} ÷ ${F(Q2)} = ${c.price(M)}.`,
      `अंतिम औसत मूल्य = ${c.rs(S2)} ÷ ${F(Q2)} = ${c.price(M)}।`,
      `ਅੰਤਿਮ ਔਸਤ ਮੁੱਲ = ${c.rs(S2)} ÷ ${F(Q2)} = ${c.price(M)}।`,
    ),
    answerLine(c, c.price(M)),
  ];
  return { lines, answerNumbers: [M] };
};

const BUILDERS: Record<string, Builder> = {
  TWO_COMPONENT_RATIO_FROM_TARGET: ratioFromTarget,
  MEAN_FROM_COMPONENTS: meanFromComponents,
  UNKNOWN_COMPONENT_VALUE: unknownComponentValue,
  SOURCE_VALUE_FROM_RATIO: sourceValueFromRatio,
  ADD_SOURCE_TO_REACH_TARGET: addSourceToReachTarget,
  UNKNOWN_COMPONENT_QUANTITY: unknownComponentQuantity,
  TWO_QUANTITIES_FROM_TOTAL_AND_TARGET: (r, c) => splitTotal(r, c, "BOTH"),
  COMPONENT_SHARE_FROM_TARGET: (r, c) => splitTotal(r, c, r.requestedSide === "LOWER" ? "LOWER" : "HIGHER"),
  TWO_STAGE_BLEND_MEAN: twoStageMean,
};

export const MAL_CP001_STEP_EXPLANATION_MODES = Object.freeze(Object.keys(BUILDERS));

/** Numbers in an answer text, e.g. "₹1,050 per kg" → [1050], "6 kg … and 9 kg …" → [6, 9]. */
function answerTokens(text: string): string {
  return (text.replace(/(\d),(?=\d{2,3}\b)/gu, "$1").match(/\d+(?:\.\d+)?/gu) ?? []).join(",");
}
function numbersAsText(xs: Fr[]): string | null {
  const out: string[] = [];
  for (const x of xs) {
    if (x.d === 1) { out.push(String(x.n)); continue; }
    // Mixed numbers are written "58 1/3" in answer options.
    const w = Math.trunc(x.n / x.d), rem = x.n - w * x.d;
    out.push(...(w ? [String(w)] : []), String(rem), String(x.d));
  }
  return out.join(",");
}

/**
 * Build the step explanation for one CP-001 question.
 * @param parameters the English question's frozen parameters
 * @param frozenAnswer the English answer text (correct option)
 * @param svgLine the alligation diagram line from the existing (localized) explanation, kept as is
 * Returns null when the mode is unknown, a label has no translation, or the
 * re-derived answer disagrees with the frozen answer.
 */
export function buildMalCp001StepExplanation(
  parameters: Record<string, any> | undefined,
  language: MalLang,
  frozenAnswer: string,
  svgLine?: string,
): string[] | null {
  try {
    const request = parameters?.request;
    const context = parameters?.context;
    const builder = request ? BUILDERS[String(request.mode)] : undefined;
    if (!builder || !context) return null;
    const unit = UNITS[String(context.quantityUnit)];
    if (!unit) return null;
    const li = language === "hi" ? 0 : 1;
    const name = (label: unknown) => {
      const key = String(label ?? "");
      if (language === "en") return key;
      const hit = LABELS[key];
      if (!hit) throw new Error(`no translation for ${key}`);
      return hit[li];
    };
    const t: Pick = (en, hi, pa) => (language === "en" ? en : language === "hi" ? hi : pa);
    const q = (a: Fr) =>
      language === "en" ? `${F(a)} ${unit.en[a.n === a.d ? 0 : 1]}` : `${F(a)} ${language === "hi" ? unit.hi : unit.pa}`;
    const per = unit.per[language === "en" ? 0 : language === "hi" ? 1 : 2];
    const ctx: Ctx & Record<string, unknown> = {
      lang: language,
      t,
      name,
      q,
      price: (a: Fr) => `₹${F(a)} ${per}`,
      rs: (a: Fr) => `₹${F(a)}`,
      svg: svgLine,
      prototypeId: parameters?.prototypeId,
      lowLabel: name(context.lowerLabel),
      highLabel: name(context.higherLabel),
    };
    const built = builder(request, ctx);
    if (!built) return null;
    if (numbersAsText(built.answerNumbers) !== answerTokens(frozenAnswer)) return null;
    // English: start each sentence with a capital even when it opens with an item name.
    const lines = language === "en"
      ? built.lines.map((l) => l.replace(/(^|\. )([a-z])(?=[a-z-]{1,})/gu, (_m, p: string, ch: string) => p + ch.toUpperCase()))
      : built.lines;
    if (new Set(lines).size !== lines.length) return null;
    if (lines.some((l) => /NaN|undefined|Infinity|\[object/u.test(l))) return null;
    return lines;
  } catch {
    return null;
  }
}
