import type { L2, StemFn } from "./stem-core";
import { PCT, Q, RATIO, fc } from "./stem-solid";
import { pick, radDia, ratioOf } from "./modes-cp009";

// Hindi / Punjabi stems for the sphere and hemisphere patterns (MEN-CP-009), keyed by pattern id.
const NUM = "(\\d+(?:\\.\\d+)?)";
const ok = (...v: Array<number | null | undefined>) => v.every((x) => x !== null && x !== undefined);

// "surface area 4069.44 m²" / "volume 45056/21 m³" / "volume 4500π cm³" -> LaTeX quantity
function gq(s: string, kw: string, unit: string, pow: 2 | 3): string | null {
  const m = new RegExp(`(?:${kw})\\s*(?:is\\s+)?${NUM}(?:/(\\d+))?\\s*(π)?`, "i").exec(s);
  if (!m) return null;
  const num = m[2] ? `\\frac{${fc(Number(m[1]))}}{${m[2]}}` : fc(Number(m[1]));
  return `$${num}${m[3] ? "\\pi" : ""}\\text{ ${unit}}^{${pow}}$`;
}
const unitOf = (s: string) => /\bcm\b|cm[²³]/.test(s) ? "cm" : "m";

const radiusStem = (hiObj: string, paObj: string, hiAsk: string, paAsk: string): StemFn => (_n, u, _o, s) => {
  const rd = radDia(s) ?? (() => { const r = pick(s, new RegExp(`radius (?:of )?${NUM}`)); return r === null ? null : { r, d: 2 * r, viaD: false }; })();
  if (!rd) return null;
  const x = rd.viaD ? { hi: "व्यास", pa: "ਵਿਆਸ", v: rd.d } : { hi: "त्रिज्या", pa: "ਅਰਧ-ਵਿਆਸ", v: rd.r };
  return {
    hi: `${hiObj} ${x.hi === "व्यास" ? "का" : "की"} ${x.hi} ${Q(x.v, u.len)} है। ${hiAsk}`,
    pa: `${paObj} ਦਾ ${x.pa} ${Q(x.v, u.len)} ਹੈ। ${paAsk}`,
  };
};
const fromQty = (kw: string, pow: 2 | 3, hiObj: string, paObj: string, hiWhat: string, paWhat: string, hiAsk: string, paAsk: string): StemFn => (_n, _u, _o, s) => {
  const q = gq(s, kw, unitOf(s), pow);
  if (!q) return null;
  return { hi: `${hiObj} का ${hiWhat} ${q} है। ${hiAsk}`, pa: `${paObj} ਦਾ ${paWhat} ${q} ਹੈ। ${paAsk}` };
};
const SA = { hi: "पृष्ठीय क्षेत्रफल", pa: "ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ" };
const VOLW = { hi: "आयतन", pa: "ਆਇਤਨ" };
const SPH = { hi: "एक गोले", pa: "ਇੱਕ ਗੋਲੇ" };
const HEM = { hi: "एक अर्धगोले", pa: "ਇੱਕ ਅਰਧ-ਗੋਲੇ" };
const radiusAsk = { hi: "उसकी त्रिज्या ज्ञात कीजिए।", pa: "ਇਸ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।" };
const diaAsk = { hi: "उसका व्यास ज्ञात कीजिए।", pa: "ਇਸ ਦਾ ਵਿਆਸ ਪਤਾ ਕਰੋ।" };
const pctSt = (volume: boolean): StemFn => (_n, _u, _o, s) => {
  const x = pick(s, new RegExp(`by ${NUM}%`));
  if (x === null) return null;
  return {
    hi: `एक गोले की त्रिज्या ${PCT(x)} बढ़ा दी जाती है। उसके ${volume ? "आयतन" : "पृष्ठीय क्षेत्रफल"} में कितने प्रतिशत की वृद्धि होगी?`,
    pa: `ਇੱਕ ਗੋਲੇ ਦਾ ਅਰਧ-ਵਿਆਸ ${PCT(x)} ਵਧਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਇਸ ਦੇ ${volume ? "ਆਇਤਨ" : "ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ"} ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਵਾਧਾ ਹੋਵੇਗਾ?`,
  };
};
const twoRadii = (vol: boolean): StemFn => (_n, u, _o, s) => {
  const m = new RegExp(`radii ${NUM} \\w+ and ${NUM}`).exec(s);
  if (!m) return null;
  return {
    hi: `दो गोलों की त्रिज्याएँ ${Q(Number(m[1]), u.len)} और ${Q(Number(m[2]), u.len)} हैं। उनके ${vol ? "आयतनों" : "पृष्ठीय क्षेत्रफलों"} का अनुपात (इसी क्रम में) ज्ञात कीजिए।`,
    pa: `ਦੋ ਗੋਲਿਆਂ ਦੇ ਅਰਧ-ਵਿਆਸ ${Q(Number(m[1]), u.len)} ਅਤੇ ${Q(Number(m[2]), u.len)} ਹਨ। ਉਨ੍ਹਾਂ ਦੇ ${vol ? "ਆਇਤਨਾਂ" : "ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲਾਂ"} ਦਾ ਅਨੁਪਾਤ (ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ) ਪਤਾ ਕਰੋ।`,
  };
};
const ratioToRadii = (vol: boolean): StemFn => (_n, _u, _o, s) => {
  const q = ratioOf(s);
  if (!q) return null;
  return {
    hi: `दो गोलों के ${vol ? "आयतनों" : "पृष्ठीय क्षेत्रफलों"} का अनुपात ${RATIO(q[0], q[1])} है। उनकी त्रिज्याओं का अनुपात ज्ञात कीजिए।`,
    pa: `ਦੋ ਗੋਲਿਆਂ ਦੇ ${vol ? "ਆਇਤਨਾਂ" : "ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲਾਂ"} ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0], q[1])} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਅਰਧ-ਵਿਆਸਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
  };
};
const cost = (hi: string, pa: string, hiTail: string, paTail: string): StemFn => (_n, u, _o, s) => {
  const r = pick(s, new RegExp(`radius (?:of )?${NUM}`)), rate = pick(s, new RegExp(`₹${NUM}`));
  if (!ok(r, rate)) return null;
  const rt = `$\\text{₹}${fc(rate!)}$`;
  void u;
  return {
    hi: `${hi.replace("{r}", Q(r!, "m"))}${rt} प्रति वर्ग मीटर की दर से ${hiTail}`,
    pa: `${pa.replace("{r}", Q(r!, "m"))}${rt} ਪ੍ਰਤੀ ਵਰਗ ਮੀਟਰ ਦੀ ਦਰ ਨਾਲ ${paTail}`,
  };
};

export const CP009_STEM_BY_PATTERN: Record<string, StemFn> = {
  "MEN-002-QL-096": radiusStem("एक गोले", "ਇੱਕ ਗੋਲੇ", "उसका पृष्ठीय क्षेत्रफल ज्ञात कीजिए।", "ਇਸ ਦੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।"),
  "MEN-002-QL-097": radiusStem("एक गोले", "ਇੱਕ ਗੋਲੇ", "उसका पृष्ठीय क्षेत्रफल ज्ञात कीजिए।", "ਇਸ ਦੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।"),
  "MEN-002-QL-098": radiusStem("एक गोले", "ਇੱਕ ਗੋਲੇ", "उसका आयतन ज्ञात कीजिए।", "ਇਸ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।"),
  "MEN-002-QL-099": radiusStem("एक गोले", "ਇੱਕ ਗੋਲੇ", "उसका आयतन ज्ञात कीजिए।", "ਇਸ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।"),
  "MEN-002-QL-100": fromQty("surface area", 2, SPH.hi, SPH.pa, SA.hi, SA.pa, radiusAsk.hi, radiusAsk.pa),
  "MEN-002-QL-101": fromQty("surface area", 2, SPH.hi, SPH.pa, SA.hi, SA.pa, diaAsk.hi, diaAsk.pa),
  "MEN-002-QL-102": fromQty("volume", 3, SPH.hi, SPH.pa, VOLW.hi, VOLW.pa, radiusAsk.hi, radiusAsk.pa),
  "MEN-002-QL-103": fromQty("volume", 3, SPH.hi, SPH.pa, VOLW.hi, VOLW.pa, diaAsk.hi, diaAsk.pa),
  "MEN-002-QL-104": radiusStem("एक अर्धगोलाकार गुंबद", "ਇੱਕ ਅਰਧ-ਗੋਲਾਕਾਰ ਗੁੰਬਦ", "उसका वक्र पृष्ठीय क्षेत्रफल ज्ञात कीजिए।", "ਇਸ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।"),
  "MEN-002-QL-105": radiusStem("एक ठोस अर्धगोले", "ਇੱਕ ਠੋਸ ਅਰਧ-ਗੋਲੇ", "उसका कुल पृष्ठीय क्षेत्रफल ज्ञात कीजिए।", "ਇਸ ਦੀ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।"),
  "MEN-002-QL-106": radiusStem("एक अर्धगोले", "ਇੱਕ ਅਰਧ-ਗੋਲੇ", "उसका आयतन ज्ञात कीजिए।", "ਇਸ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।"),
  "MEN-002-QL-107": fromQty("curved area", 2, HEM.hi, HEM.pa, "वक्र क्षेत्रफल", "ਵਕਰ ਖੇਤਰਫਲ", radiusAsk.hi, radiusAsk.pa),
  "MEN-002-QL-108": fromQty("total area", 2, HEM.hi, HEM.pa, "कुल क्षेत्रफल", "ਕੁੱਲ ਖੇਤਰਫਲ", radiusAsk.hi, radiusAsk.pa),
  "MEN-002-QL-109": fromQty("volume", 3, HEM.hi, HEM.pa, VOLW.hi, VOLW.pa, radiusAsk.hi, radiusAsk.pa),
  "MEN-002-QL-110": (_n, _u, _o, s) => {
    const r = pick(s, new RegExp(`radius of ${NUM}`));
    if (r === null) return null;
    return {
      hi: `एक अर्धगोलाकार बर्तन की आंतरिक त्रिज्या ${Q(r, "cm")} है। उसकी धारिता लीटर में ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਅਰਧ-ਗੋਲਾਕਾਰ ਬਰਤਨ ਦਾ ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ ${Q(r, "cm")} ਹੈ। ਇਸ ਦੀ ਸਮਰੱਥਾ ਲਿਟਰ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  "MEN-002-QL-111": cost("{r} त्रिज्या वाले एक गोले को ", "{r} ਅਰਧ-ਵਿਆਸ ਵਾਲੇ ਇੱਕ ਗੋਲੇ ਨੂੰ ", "रंगा जाता है। रंगाई का खर्च ज्ञात कीजिए।", "ਰੰਗਿਆ ਜਾਂਦਾ ਹੈ। ਰੰਗਾਈ ਦਾ ਖਰਚ ਪਤਾ ਕਰੋ।"),
  "MEN-002-QL-112": cost("{r} त्रिज्या वाले एक अर्धगोलाकार कटोरे के भीतरी भाग पर ", "{r} ਅਰਧ-ਵਿਆਸ ਵਾਲੇ ਇੱਕ ਅਰਧ-ਗੋਲਾਕਾਰ ਕਟੋਰੇ ਦੇ ਅੰਦਰਲੇ ਹਿੱਸੇ ਉੱਤੇ ", "पॉलिश की जाती है। पॉलिश का खर्च ज्ञात कीजिए।", "ਪਾਲਿਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਪਾਲਿਸ਼ ਦਾ ਖਰਚ ਪਤਾ ਕਰੋ।"),
  "MEN-002-QL-113": twoRadii(false),
  "MEN-002-QL-114": twoRadii(true),
  "MEN-002-QL-115": ratioToRadii(false),
  "MEN-002-QL-116": ratioToRadii(true),
  "MEN-002-QL-117": pctSt(false),
  "MEN-002-QL-118": pctSt(true),
  "MEN-002-QL-119": (_n, _u, _o, s) =>
    /volume : hemisphere volume/.test(s)
      ? { hi: "एक गोले और एक अर्धगोले की त्रिज्या समान है। गोले के आयतन और अर्धगोले के आयतन का अनुपात ज्ञात कीजिए।", pa: "ਇੱਕ ਗੋਲੇ ਅਤੇ ਇੱਕ ਅਰਧ-ਗੋਲੇ ਦਾ ਅਰਧ-ਵਿਆਸ ਇੱਕੋ ਜਿਹਾ ਹੈ। ਗੋਲੇ ਦੇ ਆਇਤਨ ਅਤੇ ਅਰਧ-ਗੋਲੇ ਦੇ ਆਇਤਨ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।" }
      : { hi: "एक गोले और एक ठोस अर्धगोले की त्रिज्या समान है। गोले के पृष्ठीय क्षेत्रफल और अर्धगोले के कुल पृष्ठीय क्षेत्रफल का अनुपात ज्ञात कीजिए।", pa: "ਇੱਕ ਗੋਲੇ ਅਤੇ ਇੱਕ ਠੋਸ ਅਰਧ-ਗੋਲੇ ਦਾ ਅਰਧ-ਵਿਆਸ ਇੱਕੋ ਜਿਹਾ ਹੈ। ਗੋਲੇ ਦੀ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਅਰਧ-ਗੋਲੇ ਦੀ ਕੁੱਲ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।" },
  "MEN-002-QL-120": (_n, u, _o, s) => {
    const r = pick(s, new RegExp(`radius (?:of )?${NUM}`));
    if (r === null) return null;
    return /hemisphere/.test(s)
      ? { hi: `एक अर्धगोले की त्रिज्या ${Q(r, u.len)} है। उसके वक्र पृष्ठीय क्षेत्रफल और आयतन का अनुपात ज्ञात कीजिए।`, pa: `ਇੱਕ ਅਰਧ-ਗੋਲੇ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r, u.len)} ਹੈ। ਇਸ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਆਇਤਨ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।` }
      : { hi: `एक गोले की त्रिज्या ${Q(r, u.len)} है। उसके पृष्ठीय क्षेत्रफल और आयतन का अनुपात ज्ञात कीजिए।`, pa: `ਇੱਕ ਗੋਲੇ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r, u.len)} ਹੈ। ਇਸ ਦੀ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਆਇਤਨ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-002-QL-121": (_n, _u, _o, s) => {
    const q = ratioOf(s);
    if (!q) return null;
    return /hemisphere/.test(s)
      ? { hi: `एक अर्धगोले के वक्र पृष्ठीय क्षेत्रफल और आयतन (संख्यात्मक मानों) का अनुपात ${RATIO(q[0], q[1])} है। उसकी त्रिज्या ज्ञात कीजिए।`, pa: `ਇੱਕ ਅਰਧ-ਗੋਲੇ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਆਇਤਨ (ਸੰਖਿਆਤਮਕ ਮੁੱਲਾਂ) ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0], q[1])} ਹੈ। ਇਸ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।` }
      : { hi: `एक गोले के पृष्ठीय क्षेत्रफल और आयतन (संख्यात्मक मानों) का अनुपात ${RATIO(q[0], q[1])} है। उसकी त्रिज्या ज्ञात कीजिए।`, pa: `ਇੱਕ ਗੋਲੇ ਦੀ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਆਇਤਨ (ਸੰਖਿਆਤਮਕ ਮੁੱਲਾਂ) ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0], q[1])} ਹੈ। ਇਸ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-002-QL-122": (_n, u, _o, s) => {
    const r = pick(s, new RegExp(`radius (?:of )?${NUM}`));
    if (r === null) return null;
    return { hi: `एक ठोस अर्धगोले की त्रिज्या ${Q(r, u.len)} है। उसके कुल पृष्ठीय क्षेत्रफल और आयतन का अनुपात ज्ञात कीजिए।`, pa: `ਇੱਕ ਠੋਸ ਅਰਧ-ਗੋਲੇ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r, u.len)} ਹੈ। ਇਸ ਦੀ ਕੁੱਲ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਆਇਤਨ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-002-QL-123": (_n, _u, _o, s) => {
    const q = ratioOf(s);
    if (!q) return null;
    return { hi: `एक ठोस अर्धगोले के कुल पृष्ठीय क्षेत्रफल और आयतन (संख्यात्मक मानों) का अनुपात ${RATIO(q[0], q[1])} है। उसकी त्रिज्या ज्ञात कीजिए।`, pa: `ਇੱਕ ਠੋਸ ਅਰਧ-ਗੋਲੇ ਦੀ ਕੁੱਲ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਆਇਤਨ (ਸੰਖਿਆਤਮਕ ਮੁੱਲਾਂ) ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0], q[1])} ਹੈ। ਇਸ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।` };
  },
};
void ((): L2 | null => null);
