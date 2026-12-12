import type { StemFn } from "./stem-core";
import { PCT, Q, Q2, Q3, RATIO, RUP, fc } from "./stem-solid";

// Hindi / Punjabi stems for MEN-CP-010 (pyramids, frustums, similar solids). Keys are the solve-mode ids.
const NUM = "(\\d+(?:\\.\\d+)?)";
const x = (s: string, re: string): number | null => {
  const m = new RegExp(re.replace(/N/g, NUM)).exec(s);
  return m ? Number(m[1]) : null;
};
const x2 = (s: string, re: string): [number, number] | null => {
  const m = new RegExp(re.replace(/N/g, NUM)).exec(s);
  return m ? [Number(m[1]), Number(m[2])] : null;
};
const x3 = (s: string, re: string): [number, number, number] | null => {
  const m = new RegExp(re.replace(/N/g, NUM)).exec(s);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
};
const has = (s: string, re: RegExp) => re.test(s);
// "2057/3" or "180" volumes, optionally with π
const frac = (s: string, kw: string, unit: string, pow: 2 | 3): string | null => {
  const m = new RegExp(`${kw} ${NUM}(?:/(\\d+))?\\s*(π)?`).exec(s);
  if (!m) return null;
  const num = m[2] ? `\\frac{${fc(Number(m[1]))}}{${m[2]}}` : fc(Number(m[1]));
  return `$${num}${m[3] ? "\\pi" : ""}\\text{ ${unit}}^{${pow}}$`;
};
const SQP = { hi: "वर्गाकार आधार वाला सम पिरामिड", pa: "ਵਰਗ ਅਧਾਰ ਵਾਲਾ ਸਮ ਪਿਰਾਮਿਡ" };
const CF = { hi: "शंकु का छिन्नक", pa: "ਸ਼ੰਕੂ ਦਾ ਛਿੰਨਕ" };
const PF = { hi: "वर्गाकार पिरामिड का छिन्नक", pa: "ਵਰਗ ਪਿਰਾਮਿਡ ਦਾ ਛਿੰਨਕ" };

export const CP010_STEMS: Record<string, StemFn> = {
  "MEN-CP010-SM-001": (_n, u, _o, s) => {
    const h = x(s, "height N");
    if (h === null) return null;
    if (has(s, /square pyramid/)) {
      const a = x(s, "base side N");
      return a === null ? null : { hi: `एक ${SQP.hi} की आधार भुजा ${Q(a, u.len)} और ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} है। उसका आयतन ज्ञात कीजिए।`, pa: `ਇੱਕ ${SQP.pa} ਦੀ ਅਧਾਰ ਭੁਜਾ ${Q(a, u.len)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।` };
    }
    if (has(s, /rectangular base/)) {
      const d = x2(s, "base N \\w+ by N");
      return d === null ? null : { hi: `एक सम पिरामिड का आधार ${Q(d[0], u.len)} × ${Q(d[1], u.len)} का आयत है और उसकी ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} है। उसका आयतन ज्ञात कीजिए।`, pa: `ਇੱਕ ਸਮ ਪਿਰਾਮਿਡ ਦਾ ਅਧਾਰ ${Q(d[0], u.len)} × ${Q(d[1], u.len)} ਦਾ ਆਇਤ ਹੈ ਅਤੇ ਇਸ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।` };
    }
    const B = x(s, "base area N");
    return B === null ? null : { hi: `एक त्रिभुजाकार पिरामिड के आधार का क्षेत्रफल ${Q2(B, u.len)} और लंबवत ऊँचाई ${Q(h, u.len)} है। उसका आयतन ज्ञात कीजिए।`, pa: `ਇੱਕ ਤਿਕੋਣੇ ਪਿਰਾਮਿਡ ਦੇ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ ${Q2(B, u.len)} ਅਤੇ ਲੰਬਵਤ ਉਚਾਈ ${Q(h, u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-002": (_n, u, _o, s) => {
    const a = x(s, "base side N"), V = frac(s, "volume", u.len, 3);
    return a === null || !V ? null : { hi: `एक ${SQP.hi} की आधार भुजा ${Q(a, u.len)} और आयतन ${V} है। उसकी ऊर्ध्वाधर ऊँचाई ज्ञात कीजिए।`, pa: `ਇੱਕ ${SQP.pa} ਦੀ ਅਧਾਰ ਭੁਜਾ ${Q(a, u.len)} ਅਤੇ ਆਇਤਨ ${V} ਹੈ। ਇਸ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-003": (_n, u, _o, s) => {
    if (has(s, /half-base side/)) {
      const h = x(s, "height N"), b = x(s, "half-base side N");
      return h === null || b === null ? null : { hi: `एक ${SQP.hi} की ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} और आधार की आधी भुजा ${Q(b, u.len)} है। त्रिभुजाकार फलक की तिर्यक ऊँचाई सटीक रूप में ज्ञात कीजिए।`, pa: `ਇੱਕ ${SQP.pa} ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਅਤੇ ਅਧਾਰ ਦੀ ਅੱਧੀ ਭੁਜਾ ${Q(b, u.len)} ਹੈ। ਤਿਕੋਣੇ ਫਲਕ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ਸਟੀਕ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।` };
    }
    if (has(s, /conical frustum/)) {
      const d = x3(s, "radii N \\w+ and N \\w+, and vertical height N");
      return d === null ? null : { hi: `एक ${CF.hi} की त्रिज्याएँ ${Q(d[0], u.len)} और ${Q(d[1], u.len)} हैं तथा ऊर्ध्वाधर ऊँचाई ${Q(d[2], u.len)} है। उसकी तिर्यक ऊँचाई ज्ञात कीजिए।`, pa: `ਇੱਕ ${CF.pa} ਦੇ ਅਰਧ-ਵਿਆਸ ${Q(d[0], u.len)} ਅਤੇ ${Q(d[1], u.len)} ਹਨ ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(d[2], u.len)} ਹੈ। ਇਸ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।` };
    }
    if (has(s, /frustum/)) {
      const d = x3(s, "lower side N \\w+, upper side N \\w+, and vertical height N");
      return d === null ? null : { hi: `एक ${PF.hi} की निचली भुजा ${Q(d[0], u.len)}, ऊपरी भुजा ${Q(d[1], u.len)} और ऊर्ध्वाधर ऊँचाई ${Q(d[2], u.len)} है। उसकी तिर्यक ऊँचाई ज्ञात कीजिए।`, pa: `ਇੱਕ ${PF.pa} ਦੀ ਹੇਠਲੀ ਭੁਜਾ ${Q(d[0], u.len)}, ਉੱਪਰਲੀ ਭੁਜਾ ${Q(d[1], u.len)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(d[2], u.len)} ਹੈ। ਇਸ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।` };
    }
    const a = x(s, "base side N"), h = x(s, "height N");
    return a === null || h === null ? null : { hi: `एक ${SQP.hi} की आधार भुजा ${Q(a, u.len)} और ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} है। एक त्रिभुजाकार फलक की तिर्यक ऊँचाई ज्ञात कीजिए।`, pa: `ਇੱਕ ${SQP.pa} ਦੀ ਅਧਾਰ ਭੁਜਾ ${Q(a, u.len)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਹੈ। ਇੱਕ ਤਿਕੋਣੇ ਫਲਕ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-004": (_n, u, _o, s) => {
    const l = x(s, "slant height N");
    if (l === null) return null;
    if (has(s, /larger radius/)) {
      const r = x(s, "smaller radius N"), h = x(s, "vertical height N");
      return r === null || h === null ? null : { hi: `एक ${CF.hi} की छोटी त्रिज्या ${Q(r, u.len)}, ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} और तिर्यक ऊँचाई ${Q(l, u.len)} है। उसकी बड़ी त्रिज्या ज्ञात कीजिए।`, pa: `ਇੱਕ ${CF.pa} ਦਾ ਛੋਟਾ ਅਰਧ-ਵਿਆਸ ${Q(r, u.len)}, ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l, u.len)} ਹੈ। ਇਸ ਦਾ ਵੱਡਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।` };
    }
    if (has(s, /lower-base side/)) {
      const a = x(s, "upper-base side N"), h = x(s, "vertical height N");
      return a === null || h === null ? null : { hi: `एक ${PF.hi} के ऊपरी आधार की भुजा ${Q(a, u.len)}, ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} और तिर्यक ऊँचाई ${Q(l, u.len)} है। निचले आधार की भुजा ज्ञात कीजिए।`, pa: `ਇੱਕ ${PF.pa} ਦੇ ਉੱਪਰਲੇ ਅਧਾਰ ਦੀ ਭੁਜਾ ${Q(a, u.len)}, ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l, u.len)} ਹੈ। ਹੇਠਲੇ ਅਧਾਰ ਦੀ ਭੁਜਾ ਪਤਾ ਕਰੋ।` };
    }
    const a = x(s, "base side N");
    return a === null ? null : { hi: `एक ${SQP.hi} की आधार भुजा ${Q(a, u.len)} और त्रिभुजाकार फलक की तिर्यक ऊँचाई ${Q(l, u.len)} है। पिरामिड की ऊर्ध्वाधर ऊँचाई ज्ञात कीजिए।`, pa: `ਇੱਕ ${SQP.pa} ਦੀ ਅਧਾਰ ਭੁਜਾ ${Q(a, u.len)} ਅਤੇ ਤਿਕੋਣੇ ਫਲਕ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ${Q(l, u.len)} ਹੈ। ਪਿਰਾਮਿਡ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-005": (_n, u, _o, s) => {
    const l = x(s, "slant height N");
    if (l === null) return null;
    const lateral = has(s, /lateral/);
    const what = lateral ? { hi: "पार्श्व पृष्ठीय क्षेत्रफल", pa: "ਪਾਸੇ ਦੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ" } : { hi: "कुल पृष्ठीय क्षेत्रफल", pa: "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ" };
    const P = x(s, "perimeter N"), B = x(s, "base area N"), a = x(s, "base side N");
    if (P !== null && B !== null) {
      return { hi: `एक सम पिरामिड के आधार का क्षेत्रफल ${Q2(B, u.len)}, परिमाप ${Q(P, u.len)} और तिर्यक ऊँचाई ${Q(l, u.len)} है। उसका ${what.hi} ज्ञात कीजिए।`, pa: `ਇੱਕ ਸਮ ਪਿਰਾਮਿਡ ਦੇ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ ${Q2(B, u.len)}, ਘੇਰਾ ${Q(P, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l, u.len)} ਹੈ। ਇਸ ਦਾ ${what.pa} ਪਤਾ ਕਰੋ।` };
    }
    if (P !== null) {
      return { hi: `एक सम पिरामिड के आधार का परिमाप ${Q(P, u.len)} और फलक की तिर्यक ऊँचाई ${Q(l, u.len)} है। उसका ${what.hi} ज्ञात कीजिए।`, pa: `ਇੱਕ ਸਮ ਪਿਰਾਮਿਡ ਦੇ ਅਧਾਰ ਦਾ ਘੇਰਾ ${Q(P, u.len)} ਅਤੇ ਫਲਕ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ${Q(l, u.len)} ਹੈ। ਇਸ ਦਾ ${what.pa} ਪਤਾ ਕਰੋ।` };
    }
    return a === null ? null : { hi: `एक ${SQP.hi} की आधार भुजा ${Q(a, u.len)} और फलक की तिर्यक ऊँचाई ${Q(l, u.len)} है। उसका ${what.hi} ज्ञात कीजिए।`, pa: `ਇੱਕ ${SQP.pa} ਦੀ ਅਧਾਰ ਭੁਜਾ ${Q(a, u.len)} ਅਤੇ ਫਲਕ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ${Q(l, u.len)} ਹੈ। ਇਸ ਦਾ ${what.pa} ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-006": (_n, u, _o, s) => {
    const d = x3(s, "radii N \\w+ and N \\w+, and vertical height N");
    return d === null ? null : { hi: `एक ${CF.hi} की त्रिज्याएँ ${Q(d[0], u.len)} और ${Q(d[1], u.len)} हैं तथा ऊर्ध्वाधर ऊँचाई ${Q(d[2], u.len)} है। उसका आयतन ज्ञात कीजिए।`, pa: `ਇੱਕ ${CF.pa} ਦੇ ਅਰਧ-ਵਿਆਸ ${Q(d[0], u.len)} ਅਤੇ ${Q(d[1], u.len)} ਹਨ ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(d[2], u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-007": (_n, u, _o, s) => {
    const d = x3(s, "radii N \\w+ and N \\w+, and slant height N");
    if (d === null) return null;
    const curved = has(s, /curved surface area/);
    return { hi: `एक ${CF.hi} की त्रिज्याएँ ${Q(d[0], u.len)} और ${Q(d[1], u.len)} हैं तथा तिर्यक ऊँचाई ${Q(d[2], u.len)} है। उसका ${curved ? "वक्र" : "कुल"} पृष्ठीय क्षेत्रफल ज्ञात कीजिए।`, pa: `ਇੱਕ ${CF.pa} ਦੇ ਅਰਧ-ਵਿਆਸ ${Q(d[0], u.len)} ਅਤੇ ${Q(d[1], u.len)} ਹਨ ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(d[2], u.len)} ਹੈ। ਇਸ ਦੀ ${curved ? "ਵਕਰ" : "ਕੁੱਲ"} ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-008": (_n, u, _o, s) => {
    const h = x(s, "vertical height N");
    if (h === null) return null;
    if (has(s, /parallel-base areas/)) {
      const a = x2(s, "areas N \\S+ and N");
      return a === null ? null : { hi: `एक छिन्नक के दोनों समांतर आधार समरूप हैं और उनके क्षेत्रफल ${Q2(a[0], u.len)} और ${Q2(a[1], u.len)} हैं। उसकी ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} है। उसका आयतन ज्ञात कीजिए।`, pa: `ਇੱਕ ਛਿੰਨਕ ਦੇ ਦੋਵੇਂ ਸਮਾਨਾਂਤਰ ਅਧਾਰ ਸਮਰੂਪ ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਖੇਤਰਫਲ ${Q2(a[0], u.len)} ਅਤੇ ${Q2(a[1], u.len)} ਹਨ। ਇਸ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।` };
    }
    const d = x2(s, "lower side N \\w+, upper side N");
    return d === null ? null : { hi: `एक ${PF.hi} की निचली भुजा ${Q(d[0], u.len)}, ऊपरी भुजा ${Q(d[1], u.len)} और ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} है। उसका आयतन ज्ञात कीजिए।`, pa: `ਇੱਕ ${PF.pa} ਦੀ ਹੇਠਲੀ ਭੁਜਾ ${Q(d[0], u.len)}, ਉੱਪਰਲੀ ਭੁਜਾ ${Q(d[1], u.len)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-009": (_n, u, _o, s) => {
    const l = x(s, "slant height N");
    if (l === null) return null;
    const lateral = has(s, /lateral/);
    const what = lateral ? { hi: "पार्श्व पृष्ठीय क्षेत्रफल", pa: "ਪਾਸੇ ਦੀ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ" } : { hi: "कुल पृष्ठीय क्षेत्रफल", pa: "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ" };
    if (has(s, /perimeters/)) {
      const p = x2(s, "perimeters N \\w+ and N");
      return p === null ? null : { hi: `एक सम बहुभुज छिन्नक के दोनों आधारों के परिमाप ${Q(p[0], u.len)} और ${Q(p[1], u.len)} हैं तथा तिर्यक ऊँचाई ${Q(l, u.len)} है। उसका ${what.hi} ज्ञात कीजिए।`, pa: `ਇੱਕ ਸਮ ਬਹੁਭੁਜ ਛਿੰਨਕ ਦੇ ਦੋਵਾਂ ਅਧਾਰਾਂ ਦੇ ਘੇਰੇ ${Q(p[0], u.len)} ਅਤੇ ${Q(p[1], u.len)} ਹਨ ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l, u.len)} ਹੈ। ਇਸ ਦਾ ${what.pa} ਪਤਾ ਕਰੋ।` };
    }
    const d = x2(s, "lower side N \\w+, upper side N");
    return d === null ? null : { hi: `एक ${PF.hi} की निचली भुजा ${Q(d[0], u.len)}, ऊपरी भुजा ${Q(d[1], u.len)} और तिर्यक ऊँचाई ${Q(l, u.len)} है। उसका ${what.hi} ज्ञात कीजिए।`, pa: `ਇੱਕ ${PF.pa} ਦੀ ਹੇਠਲੀ ਭੁਜਾ ${Q(d[0], u.len)}, ਉੱਪਰਲੀ ਭੁਜਾ ${Q(d[1], u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l, u.len)} ਹੈ। ਇਸ ਦਾ ${what.pa} ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-010": (_n, u, _o, s) => {
    const V = x(s, "volume N"), h = x(s, "vertical height N");
    if (V === null || h === null) return null;
    if (has(s, /rectangular-base breadth/)) {
      const b = x(s, "breadth N");
      return b === null ? null : { hi: `एक सम पिरामिड का आयतन ${Q3(V, u.len)}, आयताकार आधार की चौड़ाई ${Q(b, u.len)} और ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} है। आधार की दूसरी लंबाई ज्ञात कीजिए।`, pa: `ਇੱਕ ਸਮ ਪਿਰਾਮਿਡ ਦਾ ਆਇਤਨ ${Q3(V, u.len)}, ਆਇਤਾਕਾਰ ਅਧਾਰ ਦੀ ਚੌੜਾਈ ${Q(b, u.len)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਹੈ। ਅਧਾਰ ਦੀ ਦੂਜੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।` };
    }
    return { hi: `एक ${SQP.hi} का आयतन ${Q3(V, u.len)} और ऊर्ध्वाधर ऊँचाई ${Q(h, u.len)} है। उसके वर्गाकार आधार की भुजा ज्ञात कीजिए।`, pa: `ਇੱਕ ${SQP.pa} ਦਾ ਆਇਤਨ ${Q3(V, u.len)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, u.len)} ਹੈ। ਇਸ ਦੇ ਵਰਗ ਅਧਾਰ ਦੀ ਭੁਜਾ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-011": (_n, u, _o, s) => {
    const V = frac(s, "volume", u.len, 3), R = x(s, "larger radius N"), r = x(s, "smaller radius N");
    return !V || R === null || r === null ? null : { hi: `एक ${CF.hi} का आयतन ${V}, बड़ी त्रिज्या ${Q(R, u.len)} और छोटी त्रिज्या ${Q(r, u.len)} है। उसकी ऊर्ध्वाधर ऊँचाई ज्ञात कीजिए।`, pa: `ਇੱਕ ${CF.pa} ਦਾ ਆਇਤਨ ${V}, ਵੱਡਾ ਅਰਧ-ਵਿਆਸ ${Q(R, u.len)} ਅਤੇ ਛੋਟਾ ਅਰਧ-ਵਿਆਸ ${Q(r, u.len)} ਹੈ। ਇਸ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-012": (_n, u, _o, s) => {
    const V = x(s, "volume N"), A = x(s, "lower-base side N"), a = x(s, "upper-base side N");
    return V === null || A === null || a === null ? null : { hi: `एक ${PF.hi} का आयतन ${Q3(V, u.len)}, निचले आधार की भुजा ${Q(A, u.len)} और ऊपरी आधार की भुजा ${Q(a, u.len)} है। उसकी ऊर्ध्वाधर ऊँचाई ज्ञात कीजिए।`, pa: `ਇੱਕ ${PF.pa} ਦਾ ਆਇਤਨ ${Q3(V, u.len)}, ਹੇਠਲੇ ਅਧਾਰ ਦੀ ਭੁਜਾ ${Q(A, u.len)} ਅਤੇ ਉੱਪਰਲੇ ਅਧਾਰ ਦੀ ਭੁਜਾ ${Q(a, u.len)} ਹੈ। ਇਸ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-013": (_n, _u, _o, s) => {
    const r = x2(s, "ratio N:N");
    return r === null ? null : { hi: `दो समरूप पिरामिडों (या छिन्नकों) की संगत रैखिक मापों का अनुपात ${RATIO(r[0], r[1])} है। उनके आयतनों का अनुपात (पहले : दूसरे) ज्ञात कीजिए।`, pa: `ਦੋ ਸਮਰੂਪ ਪਿਰਾਮਿਡਾਂ (ਜਾਂ ਛਿੰਨਕਾਂ) ਦੇ ਸੰਗਤ ਰੇਖਿਕ ਮਾਪਾਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(r[0], r[1])} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ (ਪਹਿਲੇ : ਦੂਜੇ) ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-014": (_n, _u, _o, s) => {
    const r = x2(s, "ratio N:N");
    return r === null ? null : { hi: `दो समरूप पिरामिडों (या छिन्नकों) की संगत रैखिक मापों का अनुपात ${RATIO(r[0], r[1])} है। उनके पृष्ठीय क्षेत्रफलों का अनुपात (पहले : दूसरे) ज्ञात कीजिए।`, pa: `ਦੋ ਸਮਰੂਪ ਪਿਰਾਮਿਡਾਂ (ਜਾਂ ਛਿੰਨਕਾਂ) ਦੇ ਸੰਗਤ ਰੇਖਿਕ ਮਾਪਾਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(r[0], r[1])} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ (ਪਹਿਲੇ : ਦੂਜੇ) ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-015": (_n, _u, _o, s) => {
    const r = x2(s, "ratio N:N");
    return r === null ? null : { hi: `दो समरूप ठोसों के आयतनों का अनुपात ${RATIO(r[0], r[1])} है। उनके संगत रैखिक मापों का अनुपात ज्ञात कीजिए।`, pa: `ਦੋ ਸਮਰੂਪ ਠੋਸਾਂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(r[0], r[1])} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਸੰਗਤ ਰੇਖਿਕ ਮਾਪਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-016": (_n, _u, _o, s) => {
    const r = x2(s, "ratio N:N");
    return r === null ? null : { hi: `दो समरूप ठोसों के पृष्ठीय क्षेत्रफलों का अनुपात ${RATIO(r[0], r[1])} है। उनके संगत रैखिक मापों का अनुपात ज्ञात कीजिए।`, pa: `ਦੋ ਸਮਰੂਪ ਠੋਸਾਂ ਦੇ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(r[0], r[1])} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਸੰਗਤ ਰੇਖਿਕ ਮਾਪਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-017": (_n, u, _o, s) => {
    const B = x(s, "base area, N"), h = x(s, "height, N");
    return B === null || h === null ? null : { hi: `एक पिरामिड और एक प्रिज़्म के आधार का क्षेत्रफल समान, ${Q2(B, u.len)}, और ऊँचाई भी समान, ${Q(h, u.len)}, है। पिरामिड के आयतन और प्रिज़्म के आयतन का अनुपात ज्ञात कीजिए।`, pa: `ਇੱਕ ਪਿਰਾਮਿਡ ਅਤੇ ਇੱਕ ਪ੍ਰਿਜ਼ਮ ਦੇ ਅਧਾਰ ਦਾ ਖੇਤਰਫਲ ਇੱਕੋ ਜਿਹਾ, ${Q2(B, u.len)}, ਅਤੇ ਉਚਾਈ ਵੀ ਇੱਕੋ ਜਿਹੀ, ${Q(h, u.len)}, ਹੈ। ਪਿਰਾਮਿਡ ਦੇ ਆਇਤਨ ਅਤੇ ਪ੍ਰਿਜ਼ਮ ਦੇ ਆਇਤਨ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-018": (_n, u, _o, s) => {
    const d = x3(s, "dimensions N cm and N cm, and frustum height N");
    if (d === null) return null;
    const parent = has(s, /complete parent/);
    return { hi: `एक छिन्नक के संगत बड़े और छोटे रैखिक माप ${Q(d[0], u.len)} और ${Q(d[1], u.len)} हैं तथा छिन्नक की ऊँचाई ${Q(d[2], u.len)} है। ${parent ? "पूरे (मूल) ठोस की ऊँचाई" : "कटे हुए छोटे ऊपरी ठोस की ऊँचाई"} ज्ञात कीजिए।`, pa: `ਇੱਕ ਛਿੰਨਕ ਦੇ ਸੰਗਤ ਵੱਡੇ ਅਤੇ ਛੋਟੇ ਰੇਖਿਕ ਮਾਪ ${Q(d[0], u.len)} ਅਤੇ ${Q(d[1], u.len)} ਹਨ ਅਤੇ ਛਿੰਨਕ ਦੀ ਉਚਾਈ ${Q(d[2], u.len)} ਹੈ। ${parent ? "ਪੂਰੇ (ਮੂਲ) ਠੋਸ ਦੀ ਉਚਾਈ" : "ਕੱਟੇ ਹੋਏ ਛੋਟੇ ਉੱਪਰਲੇ ਠੋਸ ਦੀ ਉਚਾਈ"} ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-019": (_n, u, _o, s) => {
    const a = x(s, "base side N"), h = x(s, "and height N"), d = x(s, "is N cm from the apex");
    return a === null || h === null || d === null ? null : { hi: `एक ${SQP.hi} की आधार भुजा ${Q(a, u.len)} और ऊँचाई ${Q(h, u.len)} है। आधार के समांतर एक अनुप्रस्थ काट शीर्ष से ${Q(d, u.len)} की दूरी पर है। उस वर्गाकार काट की भुजा ज्ञात कीजिए।`, pa: `ਇੱਕ ${SQP.pa} ਦੀ ਅਧਾਰ ਭੁਜਾ ${Q(a, u.len)} ਅਤੇ ਉਚਾਈ ${Q(h, u.len)} ਹੈ। ਅਧਾਰ ਦੇ ਸਮਾਨਾਂਤਰ ਇੱਕ ਕਰਾਸ-ਸੈਕਸ਼ਨ ਸਿਖਰ ਤੋਂ ${Q(d, u.len)} ਦੀ ਦੂਰੀ ਉੱਤੇ ਹੈ। ਉਸ ਵਰਗ ਕੱਟ ਦੀ ਭੁਜਾ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-020": (_n, _u, _o, s) => {
    const R = x(s, "larger radius is N"), r = x(s, "smaller radius is N"), h = x(s, "vertical height is N");
    return R === null || r === null || h === null ? null : { hi: `एक भंडारण पात्र शंकु के छिन्नक के आकार का है, जिसकी बड़ी त्रिज्या ${Q(R, "cm")}, छोटी त्रिज्या ${Q(r, "cm")} और ऊर्ध्वाधर ऊँचाई ${Q(h, "cm")} है। उसकी धारिता लीटर में ज्ञात कीजिए।`, pa: `ਇੱਕ ਭੰਡਾਰਨ ਬਰਤਨ ਸ਼ੰਕੂ ਦੇ ਛਿੰਨਕ ਦੀ ਸ਼ਕਲ ਦਾ ਹੈ, ਜਿਸ ਦਾ ਵੱਡਾ ਅਰਧ-ਵਿਆਸ ${Q(R, "cm")}, ਛੋਟਾ ਅਰਧ-ਵਿਆਸ ${Q(r, "cm")} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h, "cm")} ਹੈ। ਇਸ ਦੀ ਸਮਰੱਥਾ ਲਿਟਰ ਵਿੱਚ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-021": (_n, u, _o, s) => {
    const a = x(s, "base side N"), l = x(s, "slant height N"), rate = x(s, "₹N");
    return a === null || l === null || rate === null ? null : { hi: `एक वर्गाकार पिरामिड की आधार भुजा ${Q(a, u.len)} और तिर्यक ऊँचाई ${Q(l, u.len)} है। उसके चारों त्रिभुजाकार फलकों को ${RUP(rate)} प्रति $\\text{${u.len}}^{2}$ की दर से ढका जाता है। कुल खर्च ज्ञात कीजिए।`, pa: `ਇੱਕ ਵਰਗ ਪਿਰਾਮਿਡ ਦੀ ਅਧਾਰ ਭੁਜਾ ${Q(a, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l, u.len)} ਹੈ। ਇਸ ਦੇ ਚਾਰੇ ਤਿਕੋਣੇ ਫਲਕਾਂ ਨੂੰ ${RUP(rate)} ਪ੍ਰਤੀ $\\text{${u.len}}^{2}$ ਦੀ ਦਰ ਨਾਲ ਢਕਿਆ ਜਾਂਦਾ ਹੈ। ਕੁੱਲ ਖਰਚ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-022": (_n, _u, _o, s) => {
    const p = x(s, "N% of its original");
    return p === null ? null : { hi: `एक समरूप पिरामिड (या छिन्नक) का हर रैखिक माप अपने मूल मान का ${PCT(p)} हो जाता है। उसके आयतन में कितने प्रतिशत की वृद्धि या कमी होगी?`, pa: `ਇੱਕ ਸਮਰੂਪ ਪਿਰਾਮਿਡ (ਜਾਂ ਛਿੰਨਕ) ਦਾ ਹਰ ਰੇਖਿਕ ਮਾਪ ਆਪਣੇ ਮੂਲ ਮੁੱਲ ਦਾ ${PCT(p)} ਹੋ ਜਾਂਦਾ ਹੈ। ਇਸ ਦੇ ਆਇਤਨ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਵਾਧਾ ਜਾਂ ਘਾਟਾ ਹੋਵੇਗਾ?` };
  },
  "MEN-CP010-SM-023": (_n, _u, _o, s) => {
    const p = x(s, "N% of its original");
    return p === null ? null : { hi: `एक समरूप पिरामिड (या छिन्नक) का हर रैखिक माप अपने मूल मान का ${PCT(p)} हो जाता है। उसके पृष्ठीय क्षेत्रफल में कितने प्रतिशत की वृद्धि या कमी होगी?`, pa: `ਇੱਕ ਸਮਰੂਪ ਪਿਰਾਮਿਡ (ਜਾਂ ਛਿੰਨਕ) ਦਾ ਹਰ ਰੇਖਿਕ ਮਾਪ ਆਪਣੇ ਮੂਲ ਮੁੱਲ ਦਾ ${PCT(p)} ਹੋ ਜਾਂਦਾ ਹੈ। ਇਸ ਦੀ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਵਾਧਾ ਜਾਂ ਘਾਟਾ ਹੋਵੇਗਾ?` };
  },
  "MEN-CP010-SM-024": (_n, u, _o, s) => {
    const a = x(s, "base side N"), S = x(s, "surface area N");
    if (a === null || S === null) return null;
    const lateral = has(s, /lateral/);
    return { hi: `एक ${SQP.hi} की आधार भुजा ${Q(a, u.len)} और ${lateral ? "पार्श्व" : "कुल"} पृष्ठीय क्षेत्रफल ${Q2(S, u.len)} है। फलक की तिर्यक ऊँचाई ज्ञात कीजिए।`, pa: `ਇੱਕ ${SQP.pa} ਦੀ ਅਧਾਰ ਭੁਜਾ ${Q(a, u.len)} ਅਤੇ ${lateral ? "ਪਾਸੇ ਦੀ" : "ਕੁੱਲ"} ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ${Q2(S, u.len)} ਹੈ। ਫਲਕ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-025": (_n, u, _o, s) => {
    const R = x(s, "larger radius N"), r = x(s, "smaller radius N");
    const S = frac(s, "surface area", u.len, 2);
    if (R === null || r === null || !S) return null;
    const curved = has(s, /curved surface area/);
    return { hi: `एक ${CF.hi} की बड़ी त्रिज्या ${Q(R, u.len)}, छोटी त्रिज्या ${Q(r, u.len)} और ${curved ? "वक्र" : "कुल"} पृष्ठीय क्षेत्रफल ${S} है। तिर्यक ऊँचाई ज्ञात कीजिए।`, pa: `ਇੱਕ ${CF.pa} ਦਾ ਵੱਡਾ ਅਰਧ-ਵਿਆਸ ${Q(R, u.len)}, ਛੋਟਾ ਅਰਧ-ਵਿਆਸ ${Q(r, u.len)} ਅਤੇ ${curved ? "ਵਕਰ" : "ਕੁੱਲ"} ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ${S} ਹੈ। ਤਿਰਛੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।` };
  },
  "MEN-CP010-SM-026": (_n, u, _o, s) => {
    const p = x2(s, "perimeters N \\w+ and N");
    const S = x(s, "(?:lateral|total) surface area N");
    if (p === null || S === null) return null;
    const lateral = has(s, /lateral/);
    const b = lateral ? null : x2(s, "base areas N \\S+ and N");
    if (!lateral && b === null) return null;
    return {
      hi: `एक सम बहुभुज छिन्नक के आधारों के परिमाप ${Q(p[0], u.len)} और ${Q(p[1], u.len)} हैं${b ? `, आधारों के क्षेत्रफल ${Q2(b[0], u.len)} और ${Q2(b[1], u.len)} हैं` : ""} तथा ${lateral ? "पार्श्व" : "कुल"} पृष्ठीय क्षेत्रफल ${Q2(S, u.len)} है। तिर्यक ऊँचाई ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸਮ ਬਹੁਭੁਜ ਛਿੰਨਕ ਦੇ ਅਧਾਰਾਂ ਦੇ ਘੇਰੇ ${Q(p[0], u.len)} ਅਤੇ ${Q(p[1], u.len)} ਹਨ${b ? `, ਅਧਾਰਾਂ ਦੇ ਖੇਤਰਫਲ ${Q2(b[0], u.len)} ਅਤੇ ${Q2(b[1], u.len)} ਹਨ` : ""} ਅਤੇ ${lateral ? "ਪਾਸੇ ਦੀ" : "ਕੁੱਲ"} ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ${Q2(S, u.len)} ਹੈ। ਤਿਰਛੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
};
