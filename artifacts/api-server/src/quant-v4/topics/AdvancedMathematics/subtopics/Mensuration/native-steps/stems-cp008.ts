import { Q, Q2, RATIO, RUP, fc, has } from "./stem-solid";
import type { L2, StemFn } from "./stem-core";
import { factorTexts, grab, hgt, owners, piNums, rad, ratioNums, rupees, slantOf } from "./solid-parse";
import { rollN, swept } from "./modes-cp008";

// Hindi / Punjabi stems for the cylinder, cone and roller types of MEN-CP-008.
// Every number is read from the (normalised) English stem, so the question stays the same.
const pq = (v: number, u: string, p: 2 | 3) => `$${fc(v)}\\pi\\text{ ${u}}^{${p}}$`;
const ftex = (t: string) => {
  const [a, b] = t.split("/");
  return t.includes("/") ? `$\\frac{${a}}{${b}}$` : `$${t}$`;
};
const EXACT: L2 = { hi: " उत्तर सटीक रूप में दीजिए।", pa: " ਉੱਤਰ ਸਟੀਕ ਰੂਪ ਵਿੱਚ ਦਿਓ।" };
const exact = (s: string, x: L2): L2 => (has(s, /exact|terms of|decimal|square root|surd/i) ? { hi: x.hi + EXACT.hi, pa: x.pa + EXACT.pa } : x);
type P = { hi: string; pa: string; hp: string; pp: string };
const ok = (...v: Array<number | null | undefined>) => v.every((x) => x !== null && x !== undefined);

const VOL = { hi: "आयतन", pa: "ਆਇਤਨ", hp: "उसका", pp: "ਇਸ ਦਾ" };
const RAD = { hi: "त्रिज्या", pa: "ਅਰਧ-ਵਿਆਸ", hp: "उसकी", pp: "ਇਸ ਦਾ" };
const HGT = { hi: "ऊँचाई", pa: "ਉਚਾਈ", hp: "उसकी", pp: "ਇਸ ਦੀ" };
const SLANT = { hi: "तिर्यक ऊँचाई", pa: "ਤਿਰਛੀ ਉਚਾਈ", hp: "उसकी", pp: "ਇਸ ਦੀ" };
const CY = { hi: "बेलन", pa: "ਬੇਲਨ" };
const CO = { hi: "शंकु", pa: "ਸ਼ੰਕੂ" };
const CYs = { hi: "बेलनों", pa: "ਬੇਲਨਾਂ" };
const COs = { hi: "शंकुओं", pa: "ਸ਼ੰਕੂਆਂ" };

const capacity: StemFn = (_n, u, _o, s) => {
  const r = rad(s), h = hgt(s);
  if (!ok(r, h)) return null;
  return {
    hi: `एक बेलनाकार बर्तन की त्रिज्या ${Q(r!, u.len)} और ऊँचाई ${Q(h!, u.len)} है। उसकी धारिता लीटर में ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਬੇਲਨਾਕਾਰ ਬਰਤਨ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦੀ ਸਮਰੱਥਾ ਲਿਟਰ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
  };
};

// "A cone has volume V and height h. Find the radius."
const fromVolume = (o: L2, ask: P, given: "h" | "r"): StemFn => (_n, u, _o, s) => {
  const V = piNums(s)[0], x = given === "h" ? hgt(s) : rad(s);
  if (!ok(V, x)) return null;
  const g = { hi: given === "h" ? "ऊँचाई" : "त्रिज्या", pa: given === "h" ? "ਉਚਾਈ" : "ਅਰਧ-ਵਿਆਸ" };
  return exact(s, {
    hi: `एक ${o.hi} का आयतन ${pq(V!, u.len, 3)} और ${g.hi} ${Q(x!, u.len)} है। ${ask.hp} ${ask.hi} ज्ञात कीजिए।`,
    pa: `ਇੱਕ ${o.pa} ਦਾ ਆਇਤਨ ${pq(V!, u.len, 3)} ਅਤੇ ${g.pa} ${Q(x!, u.len)} ਹੈ। ${ask.pp} ${ask.pa} ਪਤਾ ਕਰੋ।`,
  });
};
const R_ = { hi: "त्रिज्या", pa: "ਅਰਧ-ਵਿਆਸ" };
const H_ = { hi: "ऊँचाई", pa: "ਉਚਾਈ" };
const L_ = { hi: "तिर्यक ऊँचाई", pa: "ਤਿਰਛੀ ਉਚਾਈ" };

// "cylinder/cone with <known area> and <known length>; find <x>"
const areaAndLen = (o: L2, area: "csa" | "tsa", known: "r" | "h" | "l", ask: P): StemFn => (_n, u, _o, s) => {
  const A = piNums(s)[0];
  const x = known === "r" ? rad(s) : known === "h" ? hgt(s) : slantOf(s);
  if (!ok(A, x)) return null;
  const a = area === "csa" ? { hi: "वक्र पृष्ठीय क्षेत्रफल", pa: "ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ" } : { hi: "कुल पृष्ठीय क्षेत्रफल", pa: "ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ" };
  const k = known === "r" ? R_ : known === "h" ? H_ : L_;
  const closed = area === "tsa" && o === CY;
  return exact(s, {
    hi: `एक${closed ? " बंद" : ""} ${o.hi} का ${a.hi} ${pq(A!, u.len, 2)} और ${k.hi} ${Q(x!, u.len)} है। ${ask.hp} ${ask.hi} ज्ञात कीजिए।`,
    pa: `ਇੱਕ${closed ? " ਬੰਦ" : ""} ${o.pa} ਦੀ ${a.pa} ${pq(A!, u.len, 2)} ਅਤੇ ${k.pa} ${Q(x!, u.len)} ਹੈ। ${ask.pp} ${ask.pa} ਪਤਾ ਕਰੋ।`,
  });
};
const CSA = { hi: "वक्र पृष्ठीय क्षेत्रफल", pa: "ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ" };

const pctChange = (o: L2): StemFn => (_n, _u, _o, s) => {
  const t = factorTexts(s);
  if (t.length < 2) return null;
  const up = has(s, /increase/i);
  return {
    hi: `एक ${o.hi} की त्रिज्या मूल मान की ${ftex(t[0]!)} गुना और ऊँचाई मूल मान की ${ftex(t[1]!)} गुना हो जाती है। आयतन में कितने प्रतिशत की ${up ? "वृद्धि" : "कमी"} होगी?`,
    pa: `ਇੱਕ ${o.pa} ਦਾ ਅਰਧ-ਵਿਆਸ ਮੂਲ ਮੁੱਲ ਦਾ ${ftex(t[0]!)} ਗੁਣਾ ਅਤੇ ਉਚਾਈ ਮੂਲ ਮੁੱਲ ਦੀ ${ftex(t[1]!)} ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ। ਆਇਤਨ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ${up ? "ਵਾਧਾ" : "ਘਾਟਾ"} ਹੋਵੇਗਾ?`,
  };
};
const ratioStem = (os: L2): StemFn => (_n, _u, _o, s) => {
  const r = ratioNums(s);
  if (r.length < 4) return null;
  return {
    hi: `दो ${os.hi} की त्रिज्याओं का अनुपात ${RATIO(r[0]!, r[1]!)} और ऊँचाइयों का अनुपात ${RATIO(r[2]!, r[3]!)} है। उनके आयतनों का अनुपात ज्ञात कीजिए।`,
    pa: `ਦੋ ${os.pa} ਦੇ ਅਰਧ-ਵਿਆਸਾਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(r[0]!, r[1]!)} ਅਤੇ ਉਚਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(r[2]!, r[3]!)} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
  };
};
const roller = (n: number | null) => n;

export const CP008_STEMS: Record<string, StemFn> = {
  findCylinderCapacityWithThreePointFourteen: capacity,
  findCylinderCapacityWithTwentyTwoOverSeven: capacity,
  findCylinderVolume: (_n, u, _o, s) => {
    const r = rad(s), h = hgt(s);
    if (!ok(r, h)) return null;
    return {
      hi: `एक ठोस बेलन की त्रिज्या ${Q(r!, u.len)} और ऊँचाई ${Q(h!, u.len)} है। उसका आयतन π के पदों में ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਠੋਸ ਬੇਲਨ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ π ਦੇ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderTotalSurfaceArea: (_n, u, _o, s) => {
    const r = rad(s), h = hgt(s);
    if (!ok(r, h)) return null;
    return {
      hi: `एक बंद बेलन की त्रिज्या ${Q(r!, u.len)} और ऊँचाई ${Q(h!, u.len)} है। उसका कुल पृष्ठीय क्षेत्रफल π के पदों में ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੰਦ ਬੇਲਨ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦੀ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ π ਦੇ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderCurvedSurfaceArea: (_n, u, _o, s) => {
    const r = rad(s), h = hgt(s);
    if (!ok(r, h)) return null;
    return {
      hi: `एक बेलन की त्रिज्या ${Q(r!, u.len)} और ऊँचाई ${Q(h!, u.len)} है। उसका वक्र पृष्ठीय क्षेत्रफल π के पदों में ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੇਲਨ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ π ਦੇ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderSurdRadiusFromVolume: fromVolume(CY, RAD, "h"),
  findCylinderRadiusFromVolume: fromVolume(CY, RAD, "h"),
  findCylinderHeightFromVolume: fromVolume(CY, HGT, "r"),
  findConeSurdRadiusFromVolume: fromVolume(CO, RAD, "h"),
  findConeRadiusFromVolume: fromVolume(CO, RAD, "h"),
  findConeHeightFromVolume: fromVolume(CO, HGT, "r"),
  findCylinderRadiusFromCurvedSurfaceArea: areaAndLen(CY, "csa", "h", RAD),
  findCylinderHeightFromCurvedSurfaceArea: areaAndLen(CY, "csa", "r", HGT),
  findCylinderRadiusFromTotalSurfaceArea: areaAndLen(CY, "tsa", "h", RAD),
  findCylinderHeightFromTotalSurfaceArea: areaAndLen(CY, "tsa", "r", HGT),
  findCylinderVolumeFromCurvedSurfaceAreaAndRadius: areaAndLen(CY, "csa", "r", VOL),
  findCylinderVolumeFromTotalSurfaceAreaAndRadius: areaAndLen(CY, "tsa", "r", VOL),
  findConeRadiusFromCurvedSurfaceArea: areaAndLen(CO, "csa", "l", RAD),
  findConeSlantHeightFromCurvedSurfaceArea: areaAndLen(CO, "csa", "r", SLANT),
  findConeSlantHeightFromTotalSurfaceArea: areaAndLen(CO, "tsa", "r", SLANT),
  findConeRadiusFromTotalSurfaceArea: areaAndLen(CO, "tsa", "l", RAD),
  findConeVolumeFromCurvedSurfaceAreaAndRadius: areaAndLen(CO, "csa", "r", VOL),
  findConeVolumeFromTotalSurfaceAreaAndRadius: areaAndLen(CO, "tsa", "r", VOL),
  findConeTotalSurfaceArea: (_n, u, _o, s) => {
    const r = rad(s), l = slantOf(s);
    if (!ok(r, l)) return null;
    return {
      hi: `एक बंद शंकु की त्रिज्या ${Q(r!, u.len)} और तिर्यक ऊँचाई ${Q(l!, u.len)} है। उसका कुल पृष्ठीय क्षेत्रफल π के पदों में ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੰਦ ਸ਼ੰਕੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l!, u.len)} ਹੈ। ਇਸ ਦੀ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ π ਦੇ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  ...Object.fromEntries(
    ["findConePiSurdCurvedSurfaceArea", "findConeCurvedSurfaceArea"].map((k): [string, StemFn] => [
      k,
      (_n, u, _o, s) => {
        const r = rad(s), h = hgt(s);
        if (!ok(r, h)) return null;
        return {
          hi: `एक शंकु की त्रिज्या ${Q(r!, u.len)} और ऊर्ध्वाधर ऊँचाई ${Q(h!, u.len)} है। उसका वक्र पृष्ठीय क्षेत्रफल सटीक रूप में (π और मूल के साथ) ज्ञात कीजिए।`,
          pa: `ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਸਟੀਕ ਰੂਪ ਵਿੱਚ (π ਅਤੇ ਮੂਲ ਸਮੇਤ) ਪਤਾ ਕਰੋ।`,
        };
      },
    ]),
  ),
  ...Object.fromEntries(
    ["findConeSurdSlantHeight", "findConeSlantHeight"].map((k): [string, StemFn] => [
      k,
      (_n, u, _o, s) => {
        const r = rad(s), h = hgt(s);
        if (!ok(r, h)) return null;
        return {
          hi: `एक शंकु की त्रिज्या ${Q(r!, u.len)} और ऊर्ध्वाधर ऊँचाई ${Q(h!, u.len)} है। उसकी तिर्यक ऊँचाई सटीक रूप में (मूल सहित) ज्ञात कीजिए।`,
          pa: `ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ਸਟੀਕ ਰੂਪ ਵਿੱਚ (ਮੂਲ ਸਮੇਤ) ਪਤਾ ਕਰੋ।`,
        };
      },
    ]),
  ),
  findConeHeightFromSlantHeight: (_n, u, _o, s) => {
    const r = rad(s), l = slantOf(s);
    if (!ok(r, l)) return null;
    return {
      hi: `एक शंकु की त्रिज्या ${Q(r!, u.len)} और तिर्यक ऊँचाई ${Q(l!, u.len)} है। उसकी ऊर्ध्वाधर ऊँचाई ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l!, u.len)} ਹੈ। ਇਸ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeRadiusFromSlantHeight: (_n, u, _o, s) => {
    const h = hgt(s), l = slantOf(s);
    if (!ok(h, l)) return null;
    return {
      hi: `एक शंकु की ऊर्ध्वाधर ऊँचाई ${Q(h!, u.len)} और तिर्यक ऊँचाई ${Q(l!, u.len)} है। उसकी त्रिज्या ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h!, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l!, u.len)} ਹੈ। ਇਸ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeVolume: (_n, u, _o, s) => {
    const r = rad(s), h = hgt(s);
    if (!ok(r, h)) return null;
    return {
      hi: `एक शंकु की त्रिज्या ${Q(r!, u.len)} और ऊर्ध्वाधर ऊँचाई ${Q(h!, u.len)} है। उसका आयतन π के पदों में ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ π ਦੇ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeVolumeFromRadiusAndSlantHeight: (_n, u, _o, s) => {
    const r = rad(s), l = slantOf(s);
    if (!ok(r, l)) return null;
    return {
      hi: `एक शंकु की त्रिज्या ${Q(r!, u.len)} और तिर्यक ऊँचाई ${Q(l!, u.len)} है। उसका आयतन π के पदों में ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l!, u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ π ਦੇ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeVolumeFromHeightAndSlantHeight: (_n, u, _o, s) => {
    const h = hgt(s), l = slantOf(s);
    if (!ok(h, l)) return null;
    return {
      hi: `एक शंकु की ऊर्ध्वाधर ऊँचाई ${Q(h!, u.len)} और तिर्यक ऊँचाई ${Q(l!, u.len)} है। उसका आयतन π के पदों में ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h!, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l!, u.len)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ π ਦੇ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeVolumePercentageChange: pctChange(CO),
  findCylinderVolumePercentageChange: pctChange(CY),
  findConeVolumeRatioFromDimensionRatios: ratioStem(COs),
  findCylinderVolumeRatioFromDimensionRatios: ratioStem(CYs),
  findConeCurvedToTotalSurfaceRatio: (_n, u, _o, s) => {
    const r = rad(s), l = slantOf(s);
    if (!ok(r, l)) return null;
    return {
      hi: `एक शंकु की त्रिज्या ${Q(r!, u.len)} और तिर्यक ऊँचाई ${Q(l!, u.len)} है। उसके वक्र पृष्ठीय क्षेत्रफल और कुल पृष्ठीय क्षेत्रफल का सरलतम अनुपात ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l!, u.len)} ਹੈ। ਇਸ ਦੇ ਵਕਰ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਕੁੱਲ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਦਾ ਸਰਲਤਮ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderCurvedToTotalSurfaceRatio: (_n, u, _o, s) => {
    const r = rad(s), h = hgt(s);
    if (!ok(r, h)) return null;
    return {
      hi: `एक बंद बेलन की त्रिज्या ${Q(r!, u.len)} और ऊँचाई ${Q(h!, u.len)} है। उसके वक्र पृष्ठीय क्षेत्रफल और कुल पृष्ठीय क्षेत्रफल का सरलतम अनुपात ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੰਦ ਬੇਲਨ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦੇ ਵਕਰ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਕੁੱਲ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਦਾ ਸਰਲਤਮ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderSurfaceCost: (_n, u, _o, s) => {
    const r = rad(s), h = hgt(s), rate = rupees(s);
    if (!ok(r, h, rate)) return null;
    const curved = has(s, /curved surface/i) && !has(s, /complete|closed/i);
    const a = `$\\text{${u.len}}^{2}$`;
    return {
      hi: `एक बेलन की त्रिज्या ${Q(r!, u.len)} और ऊँचाई ${Q(h!, u.len)} है। सामग्री की दर ${RUP(rate!)} प्रति ${a} है। उसकी ${curved ? "वक्र सतह" : "पूरी बंद सतह"} पर सामग्री का कुल खर्च ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੇਲਨ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਸਮੱਗਰੀ ਦੀ ਦਰ ${RUP(rate!)} ਪ੍ਰਤੀ ${a} ਹੈ। ਇਸ ਦੀ ${curved ? "ਵਕਰ ਸਤ੍ਹਾ" : "ਪੂਰੀ ਬੰਦ ਸਤ੍ਹਾ"} ਉੱਤੇ ਸਮੱਗਰੀ ਦਾ ਕੁੱਲ ਖਰਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeCanvasCost: (_n, u, _o, s) => {
    const r = rad(s), l = slantOf(s), rate = rupees(s);
    if (!ok(r, l, rate)) return null;
    const a = `$\\text{${u.len}}^{2}$`;
    return {
      hi: `एक शंक्वाकार तंबू की त्रिज्या ${Q(r!, u.len)} और तिर्यक ऊँचाई ${Q(l!, u.len)} है। कैनवास ${RUP(rate!)} प्रति ${a} की दर से मिलता है। केवल वक्र भाग के कैनवास का खर्च ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਆਕਾਰ ਤੰਬੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਤਿਰਛੀ ਉਚਾਈ ${Q(l!, u.len)} ਹੈ। ਕੈਨਵਸ ${RUP(rate!)} ਪ੍ਰਤੀ ${a} ਦੀ ਦਰ ਨਾਲ ਮਿਲਦਾ ਹੈ। ਸਿਰਫ਼ ਵਕਰ ਹਿੱਸੇ ਦੇ ਕੈਨਵਸ ਦਾ ਖਰਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderHeightForEqualConeVolume: (_n, u, _o, s) => {
    const o = owners(s);
    if (o.cone.length < 2 || o.cyl.length < 1) return null;
    return {
      hi: `${Q(o.cone[0]!, u.len)} त्रिज्या और ${Q(o.cone[1]!, u.len)} ऊँचाई वाले शंकु का आयतन उस बेलन के आयतन के बराबर है जिसकी त्रिज्या ${Q(o.cyl[0]!, u.len)} है। बेलन की ऊँचाई ज्ञात कीजिए।`,
      pa: `${Q(o.cone[0]!, u.len)} ਅਰਧ-ਵਿਆਸ ਅਤੇ ${Q(o.cone[1]!, u.len)} ਉਚਾਈ ਵਾਲੇ ਸ਼ੰਕੂ ਦਾ ਆਇਤਨ ਉਸ ਬੇਲਨ ਦੇ ਆਇਤਨ ਦੇ ਬਰਾਬਰ ਹੈ ਜਿਸ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(o.cyl[0]!, u.len)} ਹੈ। ਬੇਲਨ ਦੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeHeightForEqualCylinderVolume: (_n, u, _o, s) => {
    const o = owners(s);
    if (o.cyl.length < 2 || o.cone.length < 1) return null;
    return {
      hi: `${Q(o.cyl[0]!, u.len)} त्रिज्या और ${Q(o.cyl[1]!, u.len)} ऊँचाई वाले बेलन का आयतन उस शंकु के आयतन के बराबर है जिसकी त्रिज्या ${Q(o.cone[0]!, u.len)} है। शंकु की ऊँचाई ज्ञात कीजिए।`,
      pa: `${Q(o.cyl[0]!, u.len)} ਅਰਧ-ਵਿਆਸ ਅਤੇ ${Q(o.cyl[1]!, u.len)} ਉਚਾਈ ਵਾਲੇ ਬੇਲਨ ਦਾ ਆਇਤਨ ਉਸ ਸ਼ੰਕੂ ਦੇ ਆਇਤਨ ਦੇ ਬਰਾਬਰ ਹੈ ਜਿਸ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(o.cone[0]!, u.len)} ਹੈ। ਸ਼ੰਕੂ ਦੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
  findRollerSweptArea: (_n, u, _o, s) => {
    const r = rad(s), L = grab(s, "length|long"), n = roller(rollN(s));
    if (!ok(r, L, n)) return null;
    return {
      hi: `एक बेलनाकार रोलर की त्रिज्या ${Q(r!, u.len)} और लंबाई ${Q(L!, u.len)} है। वह ${n} पूरे चक्कर लगाता है। रोलर कुल कितना क्षेत्रफल समतल करेगा?`,
      pa: `ਇੱਕ ਬੇਲਨਾਕਾਰ ਰੋਲਰ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਲੰਬਾਈ ${Q(L!, u.len)} ਹੈ। ਉਹ ${n} ਪੂਰੇ ਚੱਕਰ ਲਾਉਂਦਾ ਹੈ। ਰੋਲਰ ਕੁੱਲ ਕਿੰਨਾ ਖੇਤਰਫਲ ਸਮਤਲ ਕਰੇਗਾ?`,
    };
  },
  findRollerRadiusFromSweptArea: (_n, u, _o, s) => {
    const A = swept(s), L = grab(s, "length|long"), n = rollN(s);
    if (!ok(A, L, n)) return null;
    return {
      hi: `एक बेलनाकार रोलर की लंबाई ${Q(L!, u.len)} है। ${n} चक्करों में वह ${Q2(A!, u.len)} क्षेत्रफल समतल करता है। रोलर की त्रिज्या ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੇਲਨਾਕਾਰ ਰੋਲਰ ਦੀ ਲੰਬਾਈ ${Q(L!, u.len)} ਹੈ। ${n} ਚੱਕਰਾਂ ਵਿੱਚ ਉਹ ${Q2(A!, u.len)} ਖੇਤਰਫਲ ਸਮਤਲ ਕਰਦਾ ਹੈ। ਰੋਲਰ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।`,
    };
  },
  findRollerLengthFromSweptArea: (_n, u, _o, s) => {
    const A = swept(s), r = rad(s), n = rollN(s);
    if (!ok(A, r, n)) return null;
    return {
      hi: `एक बेलनाकार रोलर की त्रिज्या ${Q(r!, u.len)} है। ${n} चक्करों में वह ${Q2(A!, u.len)} क्षेत्रफल समतल करता है। रोलर की लंबाई ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੇਲਨਾਕਾਰ ਰੋਲਰ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਹੈ। ${n} ਚੱਕਰਾਂ ਵਿੱਚ ਉਹ ${Q2(A!, u.len)} ਖੇਤਰਫਲ ਸਮਤਲ ਕਰਦਾ ਹੈ। ਰੋਲਰ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
  findRollerRevolutionsFromSweptArea: (_n, u, _o, s) => {
    const A = swept(s), r = rad(s), L = grab(s, "length|long");
    if (!ok(A, r, L)) return null;
    return {
      hi: `एक बेलनाकार रोलर की त्रिज्या ${Q(r!, u.len)} और लंबाई ${Q(L!, u.len)} है। वह बिना दोहराए ${Q2(A!, u.len)} क्षेत्रफल समतल करता है। रोलर ने कितने चक्कर लगाए?`,
      pa: `ਇੱਕ ਬੇਲਨਾਕਾਰ ਰੋਲਰ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਲੰਬਾਈ ${Q(L!, u.len)} ਹੈ। ਉਹ ਬਿਨਾਂ ਦੁਹਰਾਏ ${Q2(A!, u.len)} ਖੇਤਰਫਲ ਸਮਤਲ ਕਰਦਾ ਹੈ। ਰੋਲਰ ਨੇ ਕਿੰਨੇ ਚੱਕਰ ਲਾਏ?`,
    };
  },
  findCylinderConeVolumeRatio: (_n, u, _o, s) => {
    const o = owners(s);
    if (o.cyl.length < 2 || o.cone.length < 2) return null;
    return {
      hi: `एक बेलन की त्रिज्या ${Q(o.cyl[0]!, u.len)} और ऊँचाई ${Q(o.cyl[1]!, u.len)} है, तथा एक शंकु की त्रिज्या ${Q(o.cone[0]!, u.len)} और ऊँचाई ${Q(o.cone[1]!, u.len)} है। बेलन और शंकु के आयतनों का अनुपात (इसी क्रम में) ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੇਲਨ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(o.cyl[0]!, u.len)} ਅਤੇ ਉਚਾਈ ${Q(o.cyl[1]!, u.len)} ਹੈ, ਅਤੇ ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(o.cone[0]!, u.len)} ਅਤੇ ਉਚਾਈ ${Q(o.cone[1]!, u.len)} ਹੈ। ਬੇਲਨ ਅਤੇ ਸ਼ੰਕੂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ (ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ) ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderRadiusFromSurfaceRatioAndHeight: (_n, u, _o, s) => {
    const q = ratioNums(s), h = hgt(s);
    if (q.length < 2 || !ok(h)) return null;
    return {
      hi: `एक बंद बेलन के वक्र पृष्ठीय क्षेत्रफल और कुल पृष्ठीय क्षेत्रफल का अनुपात ${RATIO(q[0]!, q[1]!)} है। यदि उसकी ऊँचाई ${Q(h!, u.len)} है, तो त्रिज्या ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੰਦ ਬੇਲਨ ਦੇ ਵਕਰ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਕੁੱਲ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0]!, q[1]!)} ਹੈ। ਜੇ ਇਸ ਦੀ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ, ਤਾਂ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderHeightFromSurfaceRatioAndRadius: (_n, u, _o, s) => {
    const q = ratioNums(s), r = rad(s);
    if (q.length < 2 || !ok(r)) return null;
    return {
      hi: `एक बंद बेलन के वक्र पृष्ठीय क्षेत्रफल और कुल पृष्ठीय क्षेत्रफल का अनुपात ${RATIO(q[0]!, q[1]!)} है। यदि उसकी त्रिज्या ${Q(r!, u.len)} है, तो ऊँचाई ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੰਦ ਬੇਲਨ ਦੇ ਵਕਰ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਅਤੇ ਕੁੱਲ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0]!, q[1]!)} ਹੈ। ਜੇ ਇਸ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਹੈ, ਤਾਂ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderRadiusFromTotalMinusCurvedSurfaceArea: (_n, u, _o, s) => {
    const A = piNums(s)[0];
    if (!ok(A)) return null;
    return {
      hi: `एक बंद बेलन का कुल पृष्ठीय क्षेत्रफल उसके वक्र पृष्ठीय क्षेत्रफल से ${pq(A!, u.len, 2)} अधिक है। बेलन की त्रिज्या ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੰਦ ਬੇਲਨ ਦੀ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਇਸ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਤੋਂ ${pq(A!, u.len, 2)} ਵੱਧ ਹੈ। ਬੇਲਨ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderVolumeFromCurvedAndTotalSurfaceAreas: (_n, u, _o, s) => {
    const a = piNums(s);
    if (a.length < 2) return null;
    const c = s.search(/CSA|curved/i), t = s.search(/TSA|total/i);
    const [C, T] = c < t ? [a[0]!, a[1]!] : [a[1]!, a[0]!];
    return {
      hi: `एक बंद बेलन का वक्र पृष्ठीय क्षेत्रफल ${pq(C, u.len, 2)} और कुल पृष्ठीय क्षेत्रफल ${pq(T, u.len, 2)} है। उसका आयतन π के पदों में ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੰਦ ਬੇਲਨ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ${pq(C, u.len, 2)} ਅਤੇ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ${pq(T, u.len, 2)} ਹੈ। ਇਸ ਦਾ ਆਇਤਨ π ਦੇ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeHeightFromCurvedAndTotalSurfaceAreas: (_n, u, _o, s) => {
    const a = piNums(s);
    if (a.length < 2) return null;
    const c = s.search(/CSA|curved/i), t = s.search(/TSA|total/i);
    const [C, T] = c < t ? [a[0]!, a[1]!] : [a[1]!, a[0]!];
    return {
      hi: `एक शंकु का वक्र पृष्ठीय क्षेत्रफल ${pq(C, u.len, 2)} और कुल पृष्ठीय क्षेत्रफल ${pq(T, u.len, 2)} है। उसकी ऊर्ध्वाधर ऊँचाई ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ${pq(C, u.len, 2)} ਅਤੇ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ${pq(T, u.len, 2)} ਹੈ। ਇਸ ਦੀ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderRadiusFromVolumeToCurvedAreaRatio: (_n, _u, _o, s) => {
    const q = ratioNums(s);
    if (q.length < 2) return null;
    return {
      hi: `एक बेलन के आयतन और वक्र पृष्ठीय क्षेत्रफल की संख्यात्मक मात्राओं का अनुपात ${RATIO(q[0]!, q[1]!)} है। बेलन की त्रिज्या ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੇਲਨ ਦੇ ਆਇਤਨ ਅਤੇ ਵਕਰ ਸਤ੍ਹਾ ਦੇ ਖੇਤਰਫਲ ਦੀਆਂ ਸੰਖਿਆਤਮਕ ਮਾਤਰਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0]!, q[1]!)} ਹੈ। ਬੇਲਨ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderRadiusFromRadiusHeightRatioAndVolume: (_n, u, _o, s) => {
    const q = ratioNums(s), V = piNums(s)[0];
    if (q.length < 2 || !ok(V)) return null;
    return {
      hi: `एक बेलन की त्रिज्या और ऊँचाई का अनुपात ${RATIO(q[0]!, q[1]!)} है और उसका आयतन ${pq(V!, u.len, 3)} है। बेलन की त्रिज्या ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੇਲਨ ਦੇ ਅਰਧ-ਵਿਆਸ ਅਤੇ ਉਚਾਈ ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0]!, q[1]!)} ਹੈ ਅਤੇ ਇਸ ਦਾ ਆਇਤਨ ${pq(V!, u.len, 3)} ਹੈ। ਬੇਲਨ ਦਾ ਅਰਧ-ਵਿਆਸ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeCurvedSurfaceAreaFromVolumeAndHeight: (_n, u, _o, s) => {
    const V = piNums(s)[0], h = hgt(s);
    if (!ok(V, h)) return null;
    return {
      hi: `एक शंकु का आयतन ${pq(V!, u.len, 3)} और ऊर्ध्वाधर ऊँचाई ${Q(h!, u.len)} है। उसका वक्र पृष्ठीय क्षेत्रफल ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਆਇਤਨ ${pq(V!, u.len, 3)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeSlantHeightFromVolumeAndHeight: (_n, u, _o, s) => {
    const V = piNums(s)[0], h = hgt(s);
    if (!ok(V, h)) return null;
    return {
      hi: `एक शंकु का आयतन ${pq(V!, u.len, 3)} और ऊर्ध्वाधर ऊँचाई ${Q(h!, u.len)} है। उसकी तिर्यक ऊँचाई ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਆਇਤਨ ${pq(V!, u.len, 3)} ਅਤੇ ਖੜ੍ਹਵੀਂ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦੀ ਤਿਰਛੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeHeightRatioFromVolumeAndRadiusRatios: (_n, _u, _o, s) => {
    const q = ratioNums(s);
    if (q.length < 4) return null;
    return {
      hi: `दो शंकुओं के आयतनों का अनुपात ${RATIO(q[0]!, q[1]!)} और त्रिज्याओं का अनुपात ${RATIO(q[2]!, q[3]!)} है। उनकी ऊँचाइयों का अनुपात ज्ञात कीजिए।`,
      pa: `ਦੋ ਸ਼ੰਕੂਆਂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0]!, q[1]!)} ਅਤੇ ਅਰਧ-ਵਿਆਸਾਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(q[2]!, q[3]!)} ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਉਚਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeCurvedAreaRatioFromRadiusAndSlantRatios: (_n, _u, _o, s) => {
    const q = ratioNums(s);
    if (q.length < 4) return null;
    return {
      hi: `दो शंकुओं की त्रिज्याओं का अनुपात ${RATIO(q[0]!, q[1]!)} और तिर्यक ऊँचाइयों का अनुपात ${RATIO(q[2]!, q[3]!)} है। उनके वक्र पृष्ठीय क्षेत्रफलों का अनुपात ज्ञात कीजिए।`,
      pa: `ਦੋ ਸ਼ੰਕੂਆਂ ਦੇ ਅਰਧ-ਵਿਆਸਾਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(q[0]!, q[1]!)} ਅਤੇ ਤਿਰਛੀਆਂ ਉਚਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ${RATIO(q[2]!, q[3]!)} ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਵਕਰ ਸਤ੍ਹਾਵਾਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderConeTotalSurfaceAreaRatioForEqualBaseHeight: (_n, u, _o, s) => {
    const r = rad(s), h = hgt(s);
    if (!ok(r, h)) return null;
    return {
      hi: `एक बेलन और एक शंकु का आधार-त्रिज्या ${Q(r!, u.len)} समान है और ऊँचाई ${Q(h!, u.len)} भी समान है। बेलन और शंकु के कुल पृष्ठीय क्षेत्रफलों का अनुपात (इसी क्रम में) ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੇਲਨ ਅਤੇ ਇੱਕ ਸ਼ੰਕੂ ਦਾ ਅਧਾਰ-ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਇੱਕੋ ਜਿਹਾ ਹੈ ਅਤੇ ਉਚਾਈ ${Q(h!, u.len)} ਵੀ ਇੱਕੋ ਜਿਹੀ ਹੈ। ਬੇਲਨ ਅਤੇ ਸ਼ੰਕੂ ਦੀਆਂ ਕੁੱਲ ਸਤ੍ਹਾਵਾਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ (ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ) ਪਤਾ ਕਰੋ।`,
    };
  },
  findConicalTentClothLength: (_n, u, _o, s) => {
    const r = rad(s), h = hgt(s), w = grab(s, "wide|width");
    if (!ok(r, h, w)) return null;
    return {
      hi: `एक शंक्वाकार तंबू की त्रिज्या ${Q(r!, u.len)} और ऊँचाई ${Q(h!, u.len)} है। उसका वक्र भाग ढकने के लिए ${Q(w!, u.len)} चौड़े कपड़े की कितनी लंबाई चाहिए?`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਆਕਾਰ ਤੰਬੂ ਦਾ ਅਰਧ-ਵਿਆਸ ${Q(r!, u.len)} ਅਤੇ ਉਚਾਈ ${Q(h!, u.len)} ਹੈ। ਇਸ ਦਾ ਵਕਰ ਹਿੱਸਾ ਢਕਣ ਲਈ ${Q(w!, u.len)} ਚੌੜੇ ਕੱਪੜੇ ਦੀ ਕਿੰਨੀ ਲੰਬਾਈ ਚਾਹੀਦੀ ਹੈ?`,
    };
  },
  findConicalTentHeightFromFloorAreaAndAir: (n, _u, _o, s) => {
    const a = /(\d+(?:\.\d+)?)\s*m²/.exec(s), v = /(\d+(?:\.\d+)?)\s*m³/.exec(s);
    const p = /(\d+)\s*(?:people|occupants|persons)/i.exec(s);
    const k = p ? Number(p[1]) : n[0];
    if (!a || !v || k === undefined) return null;
    const A = Number(a[1]), V = Number(v[1]);
    return {
      hi: `एक शंक्वाकार तंबू ${k} लोगों के लिए बनाना है। प्रत्येक व्यक्ति को ${Q2(A, "m")} फर्श और ${Q(V, "m").replace("}$", "}^{3}$")} हवा चाहिए। तंबू की ऊँचाई ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਆਕਾਰ ਤੰਬੂ ${k} ਲੋਕਾਂ ਲਈ ਬਣਾਉਣਾ ਹੈ। ਹਰ ਵਿਅਕਤੀ ਨੂੰ ${Q2(A, "m")} ਫਰਸ਼ ਅਤੇ ${Q(V, "m").replace("}$", "}^{3}$")} ਹਵਾ ਚਾਹੀਦੀ ਹੈ। ਤੰਬੂ ਦੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
  findSimilarConeVolumeFractionFromHeightFraction: (_n, _u, _o, s) => {
    const m = /(\d+)\/(\d+)/.exec(s) ?? /(\d+):(\d+)/.exec(s);
    if (!m) return null;
    const k = `$\\frac{${m[1]}}{${m[2]}}$`;
    return {
      hi: `एक शंकु के भीतर उसी के समरूप एक छोटा शंकु है, जिसकी ऊँचाई मूल शंकु की ऊँचाई की ${k} है। छोटे शंकु और मूल शंकु के आयतनों का अनुपात ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਸ਼ੰਕੂ ਦੇ ਅੰਦਰ ਉਸੇ ਵਰਗਾ ਇੱਕ ਛੋਟਾ ਸ਼ੰਕੂ ਹੈ, ਜਿਸ ਦੀ ਉਚਾਈ ਮੂਲ ਸ਼ੰਕੂ ਦੀ ਉਚਾਈ ਦੀ ${k} ਹੈ। ਛੋਟੇ ਸ਼ੰਕੂ ਅਤੇ ਮੂਲ ਸ਼ੰਕੂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
    };
  },
  findConeHeightFromSemicircularSector: (n, u, _o, s) => {
    const R = n[0];
    if (R === undefined) return null;
    return {
      hi: `${Q(R, u.len)} त्रिज्या के एक अर्धवृत्ताकार कागज़ को बिना ओवरलैप किए मोड़कर शंकु का वक्र पृष्ठ बनाया जाता है। शंकु की ऊँचाई सटीक रूप में ज्ञात कीजिए।`,
      pa: `${Q(R, u.len)} ਅਰਧ-ਵਿਆਸ ਦੇ ਇੱਕ ਅਰਧ-ਗੋਲਾਕਾਰ ਕਾਗਜ਼ ਨੂੰ ਬਿਨਾਂ ਓਵਰਲੈਪ ਕੀਤੇ ਮੋੜ ਕੇ ਸ਼ੰਕੂ ਦੀ ਵਕਰ ਸਤ੍ਹਾ ਬਣਾਈ ਜਾਂਦੀ ਹੈ। ਸ਼ੰਕੂ ਦੀ ਉਚਾਈ ਸਟੀਕ ਰੂਪ ਵਿੱਚ ਪਤਾ ਕਰੋ।`,
    };
  },
  findCylinderRollingOrientationVolumeRatio: (_n, u, _o, s) => {
    const L = [...s.matchAll(/(\d+(?:\.\d+)?)\s*cm\b/g)].map((m) => Number(m[1]));
    if (L.length < 2) return null;
    const [a, b] = [L[0]!, L[1]!];
    const longer = has(s, /longer side/i);
    return {
      hi: longer
        ? `${Q(a, u.len)} और ${Q(b, u.len)} भुजाओं वाले आयताकार कागज़ को दो तरह से लपेटकर बेलन बनाए जाते हैं। लंबी भुजा को परिधि बनाने पर बने बेलन और छोटी भुजा को परिधि बनाने पर बने बेलन के आयतनों का अनुपात ज्ञात कीजिए।`
        : `${Q(a, u.len)} और ${Q(b, u.len)} का एक आयताकार कागज़ है। पहला बेलन ${Q(a, u.len)} को परिधि मानकर और दूसरा बेलन ${Q(b, u.len)} को परिधि मानकर बनाया जाता है। उनके आयतनों का अनुपात (इसी क्रम में) ज्ञात कीजिए।`,
      pa: longer
        ? `${Q(a, u.len)} ਅਤੇ ${Q(b, u.len)} ਭੁਜਾਵਾਂ ਵਾਲੇ ਆਇਤਾਕਾਰ ਕਾਗਜ਼ ਨੂੰ ਦੋ ਤਰ੍ਹਾਂ ਲਪੇਟ ਕੇ ਬੇਲਨ ਬਣਾਏ ਜਾਂਦੇ ਹਨ। ਲੰਬੀ ਭੁਜਾ ਨੂੰ ਘੇਰਾ ਬਣਾਉਣ ਨਾਲ ਬਣੇ ਬੇਲਨ ਅਤੇ ਛੋਟੀ ਭੁਜਾ ਨੂੰ ਘੇਰਾ ਬਣਾਉਣ ਨਾਲ ਬਣੇ ਬੇਲਨ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`
        : `${Q(a, u.len)} ਅਤੇ ${Q(b, u.len)} ਦਾ ਇੱਕ ਆਇਤਾਕਾਰ ਕਾਗਜ਼ ਹੈ। ਪਹਿਲਾ ਬੇਲਨ ${Q(a, u.len)} ਨੂੰ ਘੇਰਾ ਮੰਨ ਕੇ ਅਤੇ ਦੂਜਾ ਬੇਲਨ ${Q(b, u.len)} ਨੂੰ ਘੇਰਾ ਮੰਨ ਕੇ ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ (ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ) ਪਤਾ ਕਰੋ।`,
    };
  },
  findMinimumSurfaceCylinderHeightFromVolume: (_n, u, _o, s) => {
    const V = piNums(s)[0];
    if (!ok(V)) return null;
    return {
      hi: `एक बंद बेलन का आयतन ${pq(V!, u.len, 3)} निश्चित है। जब उसका कुल पृष्ठीय क्षेत्रफल न्यूनतम हो, तब उसकी ऊँचाई ज्ञात कीजिए।`,
      pa: `ਇੱਕ ਬੰਦ ਬੇਲਨ ਦਾ ਆਇਤਨ ${pq(V!, u.len, 3)} ਨਿਸ਼ਚਿਤ ਹੈ। ਜਦੋਂ ਇਸ ਦੀ ਕੁੱਲ ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ ਘੱਟੋ-ਘੱਟ ਹੋਵੇ, ਤਦ ਇਸ ਦੀ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
    };
  },
};
void CSA;
