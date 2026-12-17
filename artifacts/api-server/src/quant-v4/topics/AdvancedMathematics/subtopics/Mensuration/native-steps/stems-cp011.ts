import type { StemFn } from "./stem-core";
import { Q, RUP, fc } from "./stem-solid";
import { tokens } from "./modes-cp011";
import { coneDims, lens, pairRH, pctParse, rupee, scaleOf } from "./modes-cp011b";

// Hindi / Punjabi stems for MEN-CP-011 (hollow solids). Keys are the solve-mode ids.
// The English stems deliberately mix m and cm, so every length keeps its own unit here too.
const NUM = "(\\d+(?:\\.\\d+)?)";
const exact = (s: string, l: "hi" | "pa") => (/exact form|terms of π/.test(s) ? (l === "hi" ? " उत्तर π के रूप में दीजिए।" : " ਉੱਤਰ π ਦੇ ਰੂਪ ਵਿੱਚ ਦਿਓ।") : "");
const done = (hi: string, pa: string, s: string) => ({ hi: hi + exact(s, "hi"), pa: pa + exact(s, "pa") });
const q = (t: { v: number; u: string }) => Q(t.v, t.u);

function hol(s: string) {
  const ts = tokens(s);
  const L = ts.find((t) => t.role === "LEN");
  const rest = ts.filter((t) => t !== L);
  let th = rest.find((t) => t.role === "THK");
  if (!th && rest.length === 2 && /radius and (?:radial )?thickness/.test(s)) th = rest[1];
  const rad = rest.filter((t) => t !== th).sort((a, b) => b.v * (b.u === "m" ? 100 : 1) - a.v * (a.u === "m" ? 100 : 1));
  return { L, th, R: rad[0], r: rad[1] };
}
const volTok = (s: string): string | null => {
  const m = new RegExp(`${NUM}\\s*(π)?\\s*(cm|m)³`).exec(s);
  return m ? `$${fc(Number(m[1]))}${m[2] ? "\\pi" : ""}\\text{ ${m[3]}}^{3}$` : null;
};
// outer radius and length of a pipe in an inverse problem
function RL(s: string) {
  const ts = lens(s);
  if (ts.length !== 2) return null;
  const h = hol(s);
  if (h.L) { const R = ts.find((t) => t.idx !== lens(s).find((x) => x.v === h.L!.v && x.u === h.L!.u)!.idx)!; return { R, L: h.L }; }
  if (/radius and (?:length|height)/.test(s)) return { R: ts[0]!, L: ts[1]! };
  if (/(?:length|height) and (?:outer |external |outside )?radius/.test(s)) return { R: ts[1]!, L: ts[0]! };
  return null;
}
const ansU = (u: { len: string; ansLen?: string }) => `$\\text{${u.ansLen ?? u.len}}$`;

const PIPE = { hi: "खोखले बेलनाकार पाइप", pa: "ਖੋਖਲੇ ਬੇਲਣਾਕਾਰ ਪਾਈਪ" };
const hollowStem = (mode: "radii" | "diam" | "thick", askHi: string, askPa: string, useL = true): StemFn => (_n, _u, _o, s) => {
  const h = hol(s);
  if (!h.R) return null;
  const shape = /hollow cylinder/.test(s) ? { hi: "खोखले बेलन", pa: "ਖੋਖਲੇ ਬੇਲਣ" } : PIPE;
  if (mode === "thick") {
    if (!h.th || !h.L) return null;
    return done(`एक ${shape.hi} की बाहरी त्रिज्या ${q(h.R)}, दीवार की मोटाई ${q(h.th)} और लंबाई ${q(h.L)} है। ${askHi}`, `ਇੱਕ ${shape.pa} ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${q(h.R)}, ਕੰਧ ਦੀ ਮੋਟਾਈ ${q(h.th)} ਅਤੇ ਲੰਬਾਈ ${q(h.L)} ਹੈ। ${askPa}`, s);
  }
  if (!h.r || !h.L) return null;
  if (mode === "diam") return done(`एक ${shape.hi} का बाहरी व्यास ${q(h.R)}, भीतरी व्यास ${q(h.r)} और लंबाई ${q(h.L)} है। ${askHi}`, `ਇੱਕ ${shape.pa} ਦਾ ਬਾਹਰੀ ਵਿਆਸ ${q(h.R)}, ਅੰਦਰਲਾ ਵਿਆਸ ${q(h.r)} ਅਤੇ ਲੰਬਾਈ ${q(h.L)} ਹੈ। ${askPa}`, s);
  void useL;
  return done(`एक ${shape.hi} की बाहरी त्रिज्या ${q(h.R)}, भीतरी त्रिज्या ${q(h.r)} और लंबाई ${q(h.L)} है। ${askHi}`, `ਇੱਕ ${shape.pa} ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${q(h.R)}, ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ${q(h.r)} ਅਤੇ ਲੰਬਾਈ ${q(h.L)} ਹੈ। ${askPa}`, s);
};
const VOLQ = ["उसमें लगे पदार्थ का आयतन ज्ञात कीजिए।", "ਉਸ ਵਿੱਚ ਲੱਗੇ ਪਦਾਰਥ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।"] as const;

const invStem = (what: "r" | "t" | "L"): StemFn => (_n, u, _o, s) => {
  const V = volTok(s);
  if (!V) return null;
  if (what === "L") {
    const ts = lens(s).sort((a, b) => b.v * (b.u === "m" ? 100 : 1) - a.v * (a.u === "m" ? 100 : 1));
    if (ts.length !== 2) return null;
    return done(`एक पाइप की बाहरी त्रिज्या ${q(ts[0]!)} और भीतरी त्रिज्या ${q(ts[1]!)} है। उसमें ${V} धातु लगी है। पाइप की लंबाई ${ansU(u)} में ज्ञात कीजिए।`, `ਇੱਕ ਪਾਈਪ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${q(ts[0]!)} ਅਤੇ ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ${q(ts[1]!)} ਹੈ। ਇਸ ਵਿੱਚ ${V} ਧਾਤ ਲੱਗੀ ਹੈ। ਪਾਈਪ ਦੀ ਲੰਬਾਈ ${ansU(u)} ਵਿੱਚ ਪਤਾ ਕਰੋ।`, s);
  }
  const d = RL(s);
  if (!d) return null;
  return what === "r"
    ? done(`एक पाइप की बाहरी त्रिज्या ${q(d.R)} और लंबाई ${q(d.L)} है। उसमें ${V} धातु लगी है। उसकी भीतरी त्रिज्या ${ansU(u)} में ज्ञात कीजिए।`, `ਇੱਕ ਪਾਈਪ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${q(d.R)} ਅਤੇ ਲੰਬਾਈ ${q(d.L)} ਹੈ। ਇਸ ਵਿੱਚ ${V} ਧਾਤ ਲੱਗੀ ਹੈ। ਇਸ ਦਾ ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ${ansU(u)} ਵਿੱਚ ਪਤਾ ਕਰੋ।`, s)
    : done(`एक पाइप की बाहरी त्रिज्या ${q(d.R)} और लंबाई ${q(d.L)} है। उसमें ${V} धातु लगी है। उसकी दीवार की मोटाई ${ansU(u)} में ज्ञात कीजिए।`, `ਇੱਕ ਪਾਈਪ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${q(d.R)} ਅਤੇ ਲੰਬਾਈ ${q(d.L)} ਹੈ। ਇਸ ਵਿੱਚ ${V} ਧਾਤ ਲੱਗੀ ਹੈ। ਇਸ ਦੀ ਕੰਧ ਦੀ ਮੋਟਾਈ ${ansU(u)} ਵਿੱਚ ਪਤਾ ਕਰੋ।`, s);
};

const cylStem = (kind: "one" | "both" | "cost" | "lining"): StemFn => (_n, _u, _o, s) => {
  const d = pairRH(s);
  if (!d) return null;
  const un = /\d\s*(cm|m)\b/.exec(s)?.[1] ?? "m";
  const r = Q(d.r, un), h = Q(d.h, un);
  if (kind === "one") return done(`एक बेलनाकार बर्तन की त्रिज्या ${r} और ऊँचाई ${h} है। वह ऊपर से खुला और नीचे से बंद है। वक्र दीवार और एक गोल तल बनाने में लगी चादर का क्षेत्रफल ज्ञात कीजिए।`, `ਇੱਕ ਬੇਲਣਾਕਾਰ ਭਾਂਡੇ ਦਾ ਅਰਧ-ਵਿਆਸ ${r} ਅਤੇ ਉਚਾਈ ${h} ਹੈ। ਇਹ ਉੱਪਰੋਂ ਖੁੱਲ੍ਹਾ ਅਤੇ ਹੇਠੋਂ ਬੰਦ ਹੈ। ਵਕਰ ਕੰਧ ਅਤੇ ਇੱਕ ਗੋਲ ਤਲ ਬਣਾਉਣ ਵਿੱਚ ਲੱਗੀ ਚਾਦਰ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`, s);
  if (kind === "both") return done(`एक बेलनाकार खोल की त्रिज्या ${r} और ऊँचाई ${h} है। उसके दोनों सिरे खुले हैं, इसलिए केवल वक्र दीवार है। चादर का क्षेत्रफल ज्ञात कीजिए।`, `ਇੱਕ ਬੇਲਣਾਕਾਰ ਖੋਲ ਦਾ ਅਰਧ-ਵਿਆਸ ${r} ਅਤੇ ਉਚਾਈ ${h} ਹੈ। ਇਸ ਦੇ ਦੋਵੇਂ ਸਿਰੇ ਖੁੱਲ੍ਹੇ ਹਨ, ਇਸ ਲਈ ਸਿਰਫ਼ ਵਕਰ ਕੰਧ ਹੈ। ਚਾਦਰ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`, s);
  const rate = rupee(s);
  if (!rate) return null;
  const rt = `$\\text{₹}${fc(rate)}/\\text{${un}}^{2}$`;
  return kind === "cost"
    ? done(`ऊपर से खुले एक बेलनाकार टैंक की त्रिज्या ${r} और ऊँचाई ${h} है। वक्र दीवार और तल की चादर का मूल्य ${rt} की दर से ज्ञात कीजिए।`, `ਉੱਪਰੋਂ ਖੁੱਲ੍ਹੇ ਇੱਕ ਬੇਲਣਾਕਾਰ ਟੈਂਕ ਦਾ ਅਰਧ-ਵਿਆਸ ${r} ਅਤੇ ਉਚਾਈ ${h} ਹੈ। ਵਕਰ ਕੰਧ ਅਤੇ ਤਲ ਦੀ ਚਾਦਰ ਦਾ ਮੁੱਲ ${rt} ਦੀ ਦਰ ਨਾਲ ਪਤਾ ਕਰੋ।`, s)
    : done(`ऊपर से खुले एक बेलनाकार टैंक की त्रिज्या ${r} और गहराई ${h} है। भीतरी वक्र दीवार और तल पर अस्तर लगाने का खर्च ${rt} की दर से ज्ञात कीजिए।`, `ਉੱਪਰੋਂ ਖੁੱਲ੍ਹੇ ਇੱਕ ਬੇਲਣਾਕਾਰ ਟੈਂਕ ਦਾ ਅਰਧ-ਵਿਆਸ ${r} ਅਤੇ ਡੂੰਘਾਈ ${h} ਹੈ। ਅੰਦਰਲੀ ਵਕਰ ਕੰਧ ਅਤੇ ਤਲ ਉੱਤੇ ਪਰਤ ਲਗਾਉਣ ਦਾ ਖਰਚ ${rt} ਦੀ ਦਰ ਨਾਲ ਪਤਾ ਕਰੋ।`, s);
};

const L3 = (s: string) => lens(s);
const shellStem = (hemi: boolean): StemFn => (_n, _u, _o, s) => {
  const t = L3(s); if (t.length < 2) return null;
  const [a, b] = [...t].sort((x, y) => y.v - x.v) as [typeof t[0], typeof t[0]];
  return hemi
    ? done(`एक खोखले अर्धगोलीय खोल की बाहरी त्रिज्या ${q(a)} और भीतरी त्रिज्या ${q(b)} है। उसमें लगी धातु का आयतन ज्ञात कीजिए।`, `ਇੱਕ ਖੋਖਲੇ ਅਰਧ-ਗੋਲੇ ਦੇ ਖੋਲ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${q(a)} ਅਤੇ ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ${q(b)} ਹੈ। ਇਸ ਵਿੱਚ ਲੱਗੀ ਧਾਤ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।`, s)
    : done(`एक खोखले गोलीय खोल की बाहरी त्रिज्या ${q(a)} और भीतरी त्रिज्या ${q(b)} है। उसमें लगी धातु का आयतन ज्ञात कीजिए।`, `ਇੱਕ ਖੋਖਲੇ ਗੋਲੇ ਦੇ ਖੋਲ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${q(a)} ਅਤੇ ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ${q(b)} ਹੈ। ਇਸ ਵਿੱਚ ਲੱਗੀ ਧਾਤ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।`, s);
};

const sc = (c: number) => { for (let d = 2; d <= 12; d++) if (Math.abs(c * d - Math.round(c * d)) < 1e-9) return `$\\frac{${Math.round(c * d)}}{${d}}$`; return `$${fc(c)}$`; };

export const CP011_STEMS: Record<string, StemFn> = {
  findHollowCylinderMaterialVolumeFromRadii: hollowStem("radii", VOLQ[0], VOLQ[1]),
  findHollowCylinderMaterialVolumeFromDiameters: hollowStem("diam", VOLQ[0], VOLQ[1]),
  findPipeMaterialVolumeFromOuterRadiusAndThickness: hollowStem("thick", VOLQ[0], VOLQ[1]),
  findOuterCurvedSurfaceArea: hollowStem("radii", "बाहरी वक्र दीवार का क्षेत्रफल ज्ञात कीजिए (दोनों सिरों को छोड़कर)।", "ਬਾਹਰੀ ਵਕਰ ਕੰਧ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ (ਦੋਵੇਂ ਸਿਰਿਆਂ ਨੂੰ ਛੱਡ ਕੇ)।"),
  findInnerCurvedSurfaceArea: hollowStem("radii", "भीतरी वक्र दीवार का क्षेत्रफल ज्ञात कीजिए (दोनों सिरों को छोड़कर)।", "ਅੰਦਰਲੀ ਵਕਰ ਕੰਧ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ (ਦੋਵੇਂ ਸਿਰਿਆਂ ਨੂੰ ਛੱਡ ਕੇ)।"),
  findBothCurvedSurfacesArea: hollowStem("radii", "बाहरी और भीतरी, दोनों वक्र दीवारों का कुल क्षेत्रफल ज्ञात कीजिए।", "ਬਾਹਰੀ ਅਤੇ ਅੰਦਰਲੀ, ਦੋਵੇਂ ਵਕਰ ਕੰਧਾਂ ਦਾ ਕੁੱਲ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।"),
  findOneAnnularEndArea: hollowStem("radii", "एक छल्लाकार सिरे का क्षेत्रफल ज्ञात कीजिए।", "ਇੱਕ ਛੱਲੇ ਵਾਲੇ ਸਿਰੇ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।"),
  findBothAnnularEndsArea: hollowStem("radii", "दोनों छल्लाकार सिरों का कुल क्षेत्रफल ज्ञात कीजिए।", "ਦੋਵੇਂ ਛੱਲੇ ਵਾਲੇ ਸਿਰਿਆਂ ਦਾ ਕੁੱਲ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।"),
  findCompleteTubeSurfaceArea: hollowStem("radii", "दोनों वक्र दीवारों और दोनों छल्लाकार सिरों को मिलाकर पूरा खुला पृष्ठीय क्षेत्रफल ज्ञात कीजिए।", "ਦੋਵੇਂ ਵਕਰ ਕੰਧਾਂ ਅਤੇ ਦੋਵੇਂ ਛੱਲੇ ਵਾਲੇ ਸਿਰਿਆਂ ਨੂੰ ਮਿਲਾ ਕੇ ਪੂਰਾ ਖੁੱਲ੍ਹਾ ਸਤ੍ਹਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।"),
  findPipeInnerRadiusFromMaterialVolume: invStem("r"),
  findPipeThicknessFromMaterialVolume: invStem("t"),
  findPipeLengthFromMaterialVolume: invStem("L"),
  findOpenCylinderOneEndArea: cylStem("one"),
  findOpenCylinderBothEndsArea: cylStem("both"),
  findOpenCylinderSheetCost: cylStem("cost"),
  findInnerCylinderLiningCost: cylStem("lining"),
  findSphericalShellMaterialVolume: shellStem(false),
  findHemisphericalShellMaterialVolume: shellStem(true),
  findHollowCubeMaterialVolume: (_n, _u, _o, s) => {
    const t = L3(s); if (t.length < 2) return null;
    return done(`एक खोखले घनाकार ब्लॉक की बाहरी भुजा ${q(t[0]!)} है और हर दीवार की मोटाई ${q(t[1]!)} है। उसमें लगे पदार्थ का आयतन ज्ञात कीजिए।`, `ਇੱਕ ਖੋਖਲੇ ਘਣ ਦੇ ਬਲਾਕ ਦੀ ਬਾਹਰੀ ਭੁਜਾ ${q(t[0]!)} ਹੈ ਅਤੇ ਹਰ ਕੰਧ ਦੀ ਮੋਟਾਈ ${q(t[1]!)} ਹੈ। ਇਸ ਵਿੱਚ ਲੱਗੇ ਪਦਾਰਥ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।`, s);
  },
  findHollowCuboidMaterialVolume: (_n, _u, _o, s) => {
    const t = L3(s); if (t.length < 4) return null;
    return done(`एक खोखले घनाभाकार ब्लॉक की बाहरी लंबाई ${q(t[0]!)}, चौड़ाई ${q(t[1]!)} और ऊँचाई ${q(t[2]!)} है। हर दीवार की मोटाई ${q(t[3]!)} है। उसमें लगे पदार्थ का आयतन ज्ञात कीजिए।`, `ਇੱਕ ਖੋਖਲੇ ਘਣਾਭ ਬਲਾਕ ਦੀ ਬਾਹਰੀ ਲੰਬਾਈ ${q(t[0]!)}, ਚੌੜਾਈ ${q(t[1]!)} ਅਤੇ ਉਚਾਈ ${q(t[2]!)} ਹੈ। ਹਰ ਕੰਧ ਦੀ ਮੋਟਾਈ ${q(t[3]!)} ਹੈ। ਇਸ ਵਿੱਚ ਲੱਗੇ ਪਦਾਰਥ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।`, s);
  },
  findJoinedCubesExposedArea: (_n, _u, _o, s) => {
    const t = L3(s); if (!t[0]) return null;
    const a = q(t[0]);
    const m3 = /joining (\d+) cubes of edge[^.]*? in (\d+), (\d+) and (\d+) cubes/.exec(s)
      ?? /(\d+) identical cubes of side[^.]*?arranged as (\d+) × (\d+) × (\d+)/.exec(s);
    if (m3) {
      const dims = m3.slice(2).join(" × ");
      return {
        hi: `${m3[1]} एक जैसे घनों को ${dims} के क्रम में जोड़कर एक घनाभ बनाया गया है। हर घन की भुजा ${a} है। घनाभ का कुल पृष्ठीय क्षेत्रफल कितना है?`,
        pa: `${m3[1]} ਇੱਕੋ ਜਿਹੇ ਘਣਾਂ ਨੂੰ ${dims} ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਜੋੜ ਕੇ ਇੱਕ ਘਣਾਭ ਬਣਾਇਆ ਗਿਆ ਹੈ। ਹਰ ਘਣ ਦੀ ਭੁਜਾ ${a} ਹੈ। ਘਣਾਭ ਦੀ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਕਿੰਨਾ ਹੈ?`,
      };
    }
    const count = /(\d+) (?:identical solid |equal )?cubes of side|(\d+) (?:identical solid |equal )cubes,/.exec(s);
    const total = count?.[1] ?? count?.[2];
    const m2 = /(\d+) by (\d+)(?: by (\d+))?/.exec(s);
    if (m2) {
      const dims = m2.slice(1).filter(Boolean).join(" × ");
      const n = total ? total + " " : "";
      return {
        hi: `भुजा ${a} वाले ${n}घनों को ${dims} के क्रम में बिना खाली जगह छोड़े जोड़कर एक घनाभ बनाया गया है। घनाभ का कुल बाहरी पृष्ठीय क्षेत्रफल ज्ञात कीजिए।`,
        pa: `ਭੁਜਾ ${a} ਵਾਲੇ ${n}ਘਣਾਂ ਨੂੰ ${dims} ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਬਿਨਾਂ ਵਿੱਥ ਛੱਡੇ ਜੋੜ ਕੇ ਇੱਕ ਘਣਾਭ ਬਣਾਇਆ ਗਿਆ ਹੈ। ਘਣਾਭ ਦੀ ਬਾਹਰੀ ਸਤ੍ਹਾ ਦਾ ਕੁੱਲ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`,
      };
    }
    const m1 = /row of (\d+) cubes/.exec(s);
    if (m1) return {
      hi: `भुजा ${a} वाले ${m1[1]} घनों को एक सीध में जोड़कर एक घनाभ बनाया गया है। इसका बाहरी पृष्ठीय क्षेत्रफल ज्ञात कीजिए।`,
      pa: `ਭੁਜਾ ${a} ਵਾਲੇ ${m1[1]} ਘਣਾਂ ਨੂੰ ਇੱਕ ਸਿੱਧੀ ਕਤਾਰ ਵਿੱਚ ਜੋੜ ਕੇ ਇੱਕ ਘਣਾਭ ਬਣਾਇਆ ਗਿਆ ਹੈ। ਇਸ ਦੀ ਬਾਹਰੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`,
    };
    return null;
  },
  findCuboidPaintedAreaExcludingFloorBase: (_n, _u, _o, s) => {
    const t = L3(s); if (t.length < 3) return null;
    return done(`एक घनाभ का नीचे वाला ${q(t[0]!)} × ${q(t[1]!)} का फलक पूरी तरह फर्श से ढका है। उसकी ऊँचाई ${q(t[2]!)} है। शेष पाँच फलकों का क्षेत्रफल ज्ञात कीजिए।`, `ਇੱਕ ਘਣਾਭ ਦਾ ਹੇਠਲਾ ${q(t[0]!)} × ${q(t[1]!)} ਵਾਲਾ ਫਲਕ ਪੂਰੀ ਤਰ੍ਹਾਂ ਫ਼ਰਸ਼ ਨਾਲ ਢੱਕਿਆ ਹੈ। ਇਸ ਦੀ ਉਚਾਈ ${q(t[2]!)} ਹੈ। ਬਾਕੀ ਪੰਜ ਫਲਕਾਂ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`, s);
  },
  findHollowPipeMaterialVolumeRatio: (_n, _u, _o, s) => {
    const t = L3(s); if (t.length < 6) return null;
    const lf = /long with radii/.test(s);
    const a = lf ? { L: t[0]!, R: t[1]!, r: t[2]! } : { R: t[0]!, r: t[1]!, L: t[2]! };
    const b = lf ? { L: t[3]!, R: t[4]!, r: t[5]! } : { R: t[3]!, r: t[4]!, L: t[5]! };
    return done(`दो खोखले पाइपों में से पहले की बाहरी त्रिज्या ${q(a.R)}, भीतरी त्रिज्या ${q(a.r)} और लंबाई ${q(a.L)} है; दूसरे की बाहरी त्रिज्या ${q(b.R)}, भीतरी त्रिज्या ${q(b.r)} और लंबाई ${q(b.L)} है। उनमें लगे पदार्थ के आयतनों का अनुपात ज्ञात कीजिए।`, `ਦੋ ਖੋਖਲੀਆਂ ਪਾਈਪਾਂ ਵਿੱਚੋਂ ਪਹਿਲੀ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${q(a.R)}, ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ${q(a.r)} ਅਤੇ ਲੰਬਾਈ ${q(a.L)} ਹੈ; ਦੂਜੀ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${q(b.R)}, ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ${q(b.r)} ਅਤੇ ਲੰਬਾਈ ${q(b.L)} ਹੈ। ਉਨ੍ਹਾਂ ਵਿੱਚ ਲੱਗੇ ਪਦਾਰਥ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`, s);
  },
  findHollowPipeMaterialVolumePercentageDecrease: (_n, _u, _o, s) => {
    const d = pctParse(s); if (!d) return null;
    const un = /\d\s*(cm|m)\b/.exec(s)?.[1] ?? "m";
    return done(`एक खोखले बेलन की बाहरी त्रिज्या ${Q(d.R, un)} और लंबाई ${Q(d.L, un)} है। उसकी भीतरी त्रिज्या ${Q(d.r1, un)} से बदलकर ${Q(d.r2, un)} कर दी जाती है। उसमें लगे पदार्थ के आयतन में कितने प्रतिशत की कमी होगी?`, `ਇੱਕ ਖੋਖਲੇ ਬੇਲਣ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${Q(d.R, un)} ਅਤੇ ਲੰਬਾਈ ${Q(d.L, un)} ਹੈ। ਇਸ ਦਾ ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ${Q(d.r1, un)} ਤੋਂ ਬਦਲ ਕੇ ${Q(d.r2, un)} ਕਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਇਸ ਵਿੱਚ ਲੱਗੇ ਪਦਾਰਥ ਦੇ ਆਇਤਨ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦੀ ਕਮੀ ਹੋਵੇਗੀ?`, s);
  },
  findHollowConeMaterialVolumeFromExplicitInnerCone: (_n, _u, _o, s) => {
    const x = coneDims(s); if (x.length < 4) return null;
    const un = /\d\s*(cm|m)\b/.exec(s)?.[1] ?? "m";
    const [R, H, r, h] = x as [number, number, number, number];
    return done(`एक शंक्वाकार खोल की बाहरी त्रिज्या ${Q(R, un)} और ऊँचाई ${Q(H, un)} है। उसी आधार तल और अक्ष पर त्रिज्या ${Q(r, un)} और ऊँचाई ${Q(h, un)} का शंक्वाकार खोखला भाग है। खोल में लगी धातु का आयतन ज्ञात कीजिए।`, `ਇੱਕ ਸ਼ੰਕੂ ਆਕਾਰ ਦੇ ਖੋਲ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${Q(R, un)} ਅਤੇ ਉਚਾਈ ${Q(H, un)} ਹੈ। ਉਸੇ ਅਧਾਰ ਤਲ ਅਤੇ ਧੁਰੇ ਉੱਤੇ ਅਰਧ-ਵਿਆਸ ${Q(r, un)} ਅਤੇ ਉਚਾਈ ${Q(h, un)} ਦਾ ਸ਼ੰਕੂ ਆਕਾਰ ਦਾ ਖੋਖਲਾ ਹਿੱਸਾ ਹੈ। ਖੋਲ ਵਿੱਚ ਲੱਗੀ ਧਾਤ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।`, s);
  },
  findHollowConeMaterialVolumeFromDeclaredSimilarWall: (_n, _u, _o, s) => {
    const x = coneDims(s); const c = scaleOf(s); if (x.length < 2 || c === null) return null;
    const un = /\d\s*(cm|m)\b/.exec(s)?.[1] ?? "m";
    return done(`एक शंक्वाकार खोल की बाहरी त्रिज्या ${Q(x[0]!, un)} और बाहरी ऊँचाई ${Q(x[1]!, un)} है। भीतरी शंकु उसी आधार तल पर बाहरी शंकु के समरूप है और उसकी हर माप बाहरी माप की ${sc(c)} गुनी है। खोल में लगी धातु का आयतन ज्ञात कीजिए।`, `ਇੱਕ ਸ਼ੰਕੂ ਆਕਾਰ ਦੇ ਖੋਲ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${Q(x[0]!, un)} ਅਤੇ ਬਾਹਰੀ ਉਚਾਈ ${Q(x[1]!, un)} ਹੈ। ਅੰਦਰਲਾ ਸ਼ੰਕੂ ਉਸੇ ਅਧਾਰ ਤਲ ਉੱਤੇ ਬਾਹਰੀ ਸ਼ੰਕੂ ਦੇ ਸਮਰੂਪ ਹੈ ਅਤੇ ਉਸ ਦਾ ਹਰ ਮਾਪ ਬਾਹਰੀ ਮਾਪ ਦਾ ${sc(c)} ਗੁਣਾ ਹੈ। ਖੋਲ ਵਿੱਚ ਲੱਗੀ ਧਾਤ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।`, s);
  },
  findBothCurvedSurfacesOfHollowCone: (_n, _u, _o, s) => {
    const x = coneDims(s); if (x.length < 4) return null;
    const un = /\d\s*(cm|m)\b/.exec(s)?.[1] ?? "m";
    return done(`एक शंक्वाकार खोल की बाहरी वक्र सतह की त्रिज्या ${Q(x[0]!, un)} और तिर्यक ऊँचाई ${Q(x[1]!, un)} है; भीतरी वक्र सतह की त्रिज्या ${Q(x[2]!, un)} और तिर्यक ऊँचाई ${Q(x[3]!, un)} है। दोनों वक्र क्षेत्रफलों का योग ज्ञात कीजिए।`, `ਇੱਕ ਸ਼ੰਕੂ ਆਕਾਰ ਦੇ ਖੋਲ ਦੀ ਬਾਹਰੀ ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(x[0]!, un)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(x[1]!, un)} ਹੈ; ਅੰਦਰਲੀ ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(x[2]!, un)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(x[3]!, un)} ਹੈ। ਦੋਵੇਂ ਵਕਰ ਖੇਤਰਫਲਾਂ ਦਾ ਜੋੜ ਪਤਾ ਕਰੋ।`, s);
  },
  findInnerConicalLiningCostFromDeclaredShell: (_n, _u, _o, s) => {
    const x = coneDims(s); const c = scaleOf(s); const rate = rupee(s); if (x.length < 2 || c === null || !rate) return null;
    const un = /\d\s*(cm|m)\b/.exec(s)?.[1] ?? "m";
    return done(`एक शंक्वाकार खोल की बाहरी त्रिज्या ${Q(x[0]!, un)} और बाहरी तिर्यक ऊँचाई ${Q(x[1]!, un)} है। भीतरी दीवार बाहरी दीवार के समरूप है और उसका पैमाना ${sc(c)} है। भीतरी वक्र सतह पर अस्तर लगाने का खर्च ${RUP(rate).replace("$", "$").replace(/\$$/, `/\\text{${un}}^{2}$`)} की दर से ज्ञात कीजिए।`, `ਇੱਕ ਸ਼ੰਕੂ ਆਕਾਰ ਦੇ ਖੋਲ ਦਾ ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ ${Q(x[0]!, un)} ਅਤੇ ਬਾਹਰੀ ਤਿਰਛੀ ਉਚਾਈ ${Q(x[1]!, un)} ਹੈ। ਅੰਦਰਲੀ ਕੰਧ ਬਾਹਰੀ ਕੰਧ ਦੇ ਸਮਰੂਪ ਹੈ ਅਤੇ ਉਸ ਦਾ ਪੈਮਾਨਾ ${sc(c)} ਹੈ। ਅੰਦਰਲੀ ਵਕਰ ਸਤ੍ਹਾ ਉੱਤੇ ਪਰਤ ਲਗਾਉਣ ਦਾ ਖਰਚ ${RUP(rate).replace(/\$$/, `/\\text{${un}}^{2}$`)} ਦੀ ਦਰ ਨਾਲ ਪਤਾ ਕਰੋ।`, s);
  },
};
