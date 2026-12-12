// Native hi/pa stems built from the numbers of the frozen English stem.
// The object noun (park, plot, tile ...) is carried over from the English stem.
import type { Units } from "./native-steps-core";

export interface Obj {
  hi: string;
  pa: string;
  g: "m" | "f"; // Punjabi grammatical gender
}
export type L2 = Readonly<{ hi: string; pa: string }>;
export type StemFn = (n: number[], u: Units, o: Obj, stemEn: string) => L2 | null;

const O = (hi: string, pa: string, g: "m" | "f"): Obj => ({ hi, pa, g });

// Longest keys first so "flower bed" wins over "bed".
const OBJECTS: ReadonlyArray<readonly [string, Obj]> = [
  ["flower bed", O("क्यारी", "ਕਿਆਰੀ", "f")],
  ["glass pane", O("काँच की खिड़की", "ਸ਼ੀਸ਼ੇ ਦੀ ਖਿੜਕੀ", "f")],
  ["metal plate", O("धातु की प्लेट", "ਧਾਤ ਦੀ ਪਲੇਟ", "f")],
  ["metal sheet", O("धातु की चादर", "ਧਾਤ ਦੀ ਚਾਦਰ", "f")],
  ["support frame", O("सहारा फ्रेम", "ਸਹਾਰਾ ਫ੍ਰੇਮ", "m")],
  ["playground", O("खेल का मैदान", "ਖੇਡ ਦਾ ਮੈਦਾਨ", "m")],
  ["clock dial", O("घड़ी का डायल", "ਘੜੀ ਦਾ ਡਾਇਲ", "m")],
  ["courtyard", O("आँगन", "ਵਿਹੜਾ", "m")],
  ["enclosure", O("बाड़ा", "ਵਾੜਾ", "m")],
  ["signboard", O("साइनबोर्ड", "ਸਾਈਨਬੋਰਡ", "m")],
  ["tarpaulin", O("तिरपाल", "ਤਰਪਾਲ", "f")],
  ["photograph", O("फोटो", "ਫੋਟੋ", "f")],
  ["platform", O("चबूतरा", "ਚੌਂਤਰਾ", "m")],
  ["garden", O("बगीचा", "ਬਾਗ਼", "m")],
  ["window", O("खिड़की", "ਖਿੜਕੀ", "f")],
  ["ribbon", O("फीता", "ਫੀਤਾ", "m")],
  ["banner", O("बैनर", "ਬੈਨਰ", "m")],
  ["stadium", O("स्टेडियम", "ਸਟੇਡੀਅਮ", "m")],
  ["panel", O("पैनल", "ਪੈਨਲ", "m")],
  ["board", O("बोर्ड", "ਬੋਰਡ", "m")],
  ["frame", O("फ्रेम", "ਫ੍ਰੇਮ", "m")],
  ["track", O("ट्रैक", "ਟ੍ਰੈਕ", "m")],
  ["wheel", O("पहिया", "ਪਹੀਆ", "m")],
  ["ring", O("छल्ला", "ਛੱਲਾ", "m")],
  ["plate", O("प्लेट", "ਪਲੇਟ", "f")],
  ["sheet", O("चादर", "ਚਾਦਰ", "f")],
  ["tile", O("टाइल", "ਟਾਈਲ", "f")],
  ["lawn", O("लॉन", "ਲਾਅਨ", "m")],
  ["park", O("पार्क", "ਪਾਰਕ", "m")],
  ["plot", O("भूखंड", "ਪਲਾਟ", "m")],
  ["field", O("खेत", "ਖੇਤ", "m")],
  ["hall", O("हॉल", "ਹਾਲ", "m")],
  ["room", O("कमरा", "ਕਮਰਾ", "m")],
  ["floor", O("फर्श", "ਫਰਸ਼", "m")],
  ["wall", O("दीवार", "ਕੰਧ", "f")],
  ["pond", O("तालाब", "ਛੱਪੜ", "m")],
  ["disc", O("चकती", "ਚੱਕਰੀ", "f")],
  ["mat", O("चटाई", "ਚਟਾਈ", "f")],
  ["door", O("दरवाज़ा", "ਦਰਵਾਜ਼ਾ", "m")],
];

export const DEFAULT_OBJ: Obj = O("भूखंड", "ਪਲਾਟ", "m");

export function objectIn(stemEn: string, fallback: Obj = DEFAULT_OBJ): Obj {
  const s = stemEn.toLowerCase();
  for (const [key, obj] of OBJECTS) if (s.includes(key)) return obj;
  return fallback;
}

// Punjabi shape adjectives that agree with the noun (direct and oblique forms).
export const paTri = (o: Obj, oblique = false) => (o.g === "f" ? "ਤਿਕੋਣੀ" : oblique ? "ਤਿਕੋਣੇ" : "ਤਿਕੋਣਾ");
export const paOf = (o: Obj) => (o.g === "f" ? "ਦੀ" : "ਦਾ");

// Oblique forms: a masculine noun ending in -ा changes to -े before का/की/ਦਾ/ਦੀ.
export const hiObl = (o: Obj) => {
  if (o.g !== "m") return o.hi;
  const t = o.hi.replace(/ का /g, " के ");
  return /ा$/.test(t) ? t.replace(/ा$/, "े") : t;
};
export const paObl = (o: Obj) => (o.g === "m" && /ਾ$/.test(o.pa) ? o.pa.replace(/ਾ$/, "ੇ") : o.pa);
export const hiOf = (o: Obj) => (o.g === "f" ? "की" : "का");
export const paWale = (o: Obj) => (o.g === "f" ? "ਵਾਲੀ" : "ਵਾਲੇ");
export const hiKe = (o: Obj) => (o.g === "f" ? "की" : "के");
