import type { StemFn } from "./stem-core";
import { Q, fc } from "./stem-solid";
import { normalizeStem } from "./stem-norm";
import { parseRecast, type Recast, type Solid } from "./recast-parse";

// Hindi / Punjabi stems for MEN-CP-012 (melting and recasting), built from the parsed solids.
type L = "hi" | "pa";
const W: Record<L, string[]> = {
  hi: ["", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस"],
  pa: ["", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ", "ਚਾਰ", "ਪੰਜ", "ਛੇ", "ਸੱਤ", "ਅੱਠ", "ਨੌਂ", "ਦਸ"],
};
const NOUN: Record<string, Record<L, [string, string]>> = {
  cube: { hi: ["घन", "घन"], pa: ["ਘਣ", "ਘਣ"] },
  cuboid: { hi: ["घनाभ", "घनाभ"], pa: ["ਘਣਾਭ", "ਘਣਾਭ"] },
  sphere: { hi: ["गोला", "गोले"], pa: ["ਗੋਲਾ", "ਗੋਲੇ"] },
  cyl: { hi: ["बेलन", "बेलन"], pa: ["ਬੇਲਣ", "ਬੇਲਣ"] },
  cone: { hi: ["शंकु", "शंकु"], pa: ["ਸ਼ੰਕੂ", "ਸ਼ੰਕੂ"] },
  hcyl: { hi: ["खोखला बेलन", "खोखले बेलन"], pa: ["ਖੋਖਲਾ ਬੇਲਣ", "ਖੋਖਲੇ ਬੇਲਣ"] },
  shell: { hi: ["खोखला गोलीय खोल", "खोखले गोलीय खोल"], pa: ["ਖੋਖਲਾ ਗੋਲਾਕਾਰ ਖੋਲ", "ਖੋਖਲੇ ਗੋਲਾਕਾਰ ਖੋਲ"] },
  coin: { hi: ["सिक्का", "सिक्के"], pa: ["ਸਿੱਕਾ", "ਸਿੱਕੇ"] },
};
const ROD: Record<L, [string, string]> = { hi: ["छड़", "छड़ें"], pa: ["ਛੜ", "ਛੜਾਂ"] };
const WIRE: Record<L, string> = { hi: "तार", pa: "ਤਾਰ" };
const SLAB: Record<L, string> = { hi: "आयताकार पट्टी", pa: "ਆਇਤਾਕਾਰ ਪੱਟੀ" };
const PLATE: Record<L, string> = { hi: "आयताकार प्लेट", pa: "ਆਇਤਾਕਾਰ ਪਲੇਟ" };

const q = (x: { v: number; u: string } | undefined) => (x ? Q(x.v, x.u) : "");
function noun(s: Solid, l: L, many: boolean): string {
  if (s.shape === "cyl") {
    if (/rod/.test(s.word)) return ROD[l][many ? 1 : 0];
    if (/wire/.test(s.word)) return WIRE[l];
  }
  if (s.shape === "cuboid") {
    if (/slab/.test(s.word)) return SLAB[l];
    if (/plate/.test(s.word)) return PLATE[l];
  }
  return NOUN[s.shape]![l][many ? 1 : 0];
}
function dims(s: Solid, l: L): string {
  const d = s.src;
  const hi = l === "hi";
  const lenW = s.shape === "cyl" && /rod|wire/.test(s.word) ? (hi ? "लंबाई" : "ਲੰਬਾਈ") : hi ? "ऊँचाई" : "ਉਚਾਈ";
  const and = hi ? "और" : "ਅਤੇ";
  const rad = (k: string, w: string) => (d[k] ? `${w} ${q(d[k])}` : "");
  const join = (xs: string[]) => { const a = xs.filter(Boolean); return a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} ${and} ${a[a.length - 1]}`; };
  switch (s.shape) {
    case "cube": return rad("a", hi ? "भुजा" : "ਭੁਜਾ");
    case "cuboid": {
      const ln = d.l ? `${hi ? "लंबाई" : "ਲੰਬਾਈ"} ${q(d.l)}` : "";
      const w = d.w ? `${hi ? "चौड़ाई" : "ਚੌੜਾਈ"} ${q(d.w)}` : "";
      const t = d.t ? `${hi ? "मोटाई" : "ਮੋਟਾਈ"} ${q(d.t)}` : "";
      return join([ln, w, t]);
    }
    case "sphere": return rad("r", hi ? "त्रिज्या" : "ਅਰਧ-ਵਿਆਸ");
    case "cyl": case "cone": return join([d._D ? `${hi ? "व्यास" : "ਵਿਆਸ"} ${q(d._D)}` : rad("r", hi ? "त्रिज्या" : "ਅਰਧ-ਵਿਆਸ"), rad("h", lenW)]);
    case "hcyl": return join([rad("R", hi ? "बाहरी त्रिज्या" : "ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ"), rad("r", hi ? "भीतरी त्रिज्या" : "ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ"), rad("h", hi ? "लंबाई" : "ਲੰਬਾਈ")]);
    case "shell": return join([rad("R", hi ? "बाहरी त्रिज्या" : "ਬਾਹਰੀ ਅਰਧ-ਵਿਆਸ"), rad("r", hi ? "भीतरी त्रिज्या" : "ਅੰਦਰਲਾ ਅਰਧ-ਵਿਆਸ")]);
    case "coin": return join([d._D ? `${hi ? "व्यास" : "ਵਿਆਸ"} ${q(d._D)}` : d.c ? `${hi ? "परिधि" : "ਘੇਰਾ"} ${q(d.c)}` : rad("r", hi ? "त्रिज्या" : "ਅਰਧ-ਵਿਆਸ"), rad("t", hi ? "मोटाई" : "ਮੋਟਾਈ")]);
  }
}
function solid(s: Solid, l: L): string {
  const hi = l === "hi";
  const dm = dims(s, l);
  const many = s.n === null || s.n > 1;
  const nm = noun(s, l, many);
  const same = hi ? "समान" : "ਇੱਕੋ ਜਿਹੇ";
  const cnt = s.n === null ? same : s.n === 1 ? (hi ? "एक" : "ਇੱਕ") : s.nw && s.n <= 10 ? `${W[l][s.n]} ${same}` : `${fc(s.n)} ${same}`;
  if (!dm) return `${cnt} ${nm}`;
  if (s.n !== null && s.n === 1) return `${cnt} ${nm} (${dm})`;
  return hi ? `${cnt} ${nm}, प्रत्येक की ${dm}` : `${cnt} ${nm}, ਹਰੇਕ ਦੀ ${dm}`;
}
function side(list: Solid[], l: L): string {
  const hi = l === "hi";
  const and = hi ? "और" : "ਅਤੇ";
  if (list.length > 1 && list.every((x) => x.shape === "sphere" && x.n === 1)) {
    const rs = list.map((x) => q(x.src.r));
    const ws = W[l][list.length] ?? String(list.length);
    return hi ? `${ws} गोले, जिनकी त्रिज्याएँ ${rs.slice(0, -1).join(", ")} ${and} ${rs[rs.length - 1]} हैं` : `${ws} ਗੋਲੇ, ਜਿਨ੍ਹਾਂ ਦੇ ਅਰਧ-ਵਿਆਸ ${rs.slice(0, -1).join(", ")} ${and} ${rs[rs.length - 1]} ਹਨ`;
  }
  const parts = list.map((x) => solid(x, l));
  return parts.length < 2 ? parts[0]! : `${parts.slice(0, -1).join(", ")} ${and} ${parts[parts.length - 1]}`;
}
const DPW: Record<number, Record<L, string>> = { 1: { hi: "एक", pa: "ਇੱਕ" }, 2: { hi: "दो", pa: "ਦੋ" }, 3: { hi: "तीन", pa: "ਤਿੰਨ" } };
const dpTxt = (dp: number | undefined, l: L) => (dp === undefined ? "" : l === "hi" ? ` उत्तर दशमलव के ${DPW[dp]![l]} स्थान तक दीजिए।` : ` ਉੱਤਰ ਦਸ਼ਮਲਵ ਦੇ ${DPW[dp]![l]} ਸਥਾਨ ਤੱਕ ਦਿਓ।`);

function make(r: Recast, l: L, stemEn: string): string | null {
  const hi = l === "hi";
  const loss = r.loss > 0 ? (hi ? ` इस दौरान धातु का ${r.loss * 100}% नष्ट हो जाता है।` : ` ਇਸ ਦੌਰਾਨ ਧਾਤ ਦਾ ${r.loss * 100}% ਨਸ਼ਟ ਹੋ ਜਾਂਦਾ ਹੈ।`) : "";
  const S = side(r.src, l), Tg = side(r.tgt, l);
  const sh0 = r.src[0]!, th0 = r.tgt[0]!;
  const mDim = r.q.kind === "dim" && /metre/.test(stemEn);
  const dimName = (key: string, shape: string) => {
    const m: Record<string, [string, string]> = { h: ["ऊँचाई", "ਉਚਾਈ"], r: ["त्रिज्या", "ਅਰਧ-ਵਿਆਸ"], a: ["भुजा", "ਭੁਜਾ"], t: ["मोटाई", "ਮੋਟਾਈ"] };
    if (key === "h" && /rod|wire/.test((r.q.side === "src" ? sh0 : th0).word)) return hi ? "लंबाई" : "ਲੰਬਾਈ";
    if (key === "h" && (shape === "cuboid" || shape === "hcyl")) return hi ? "लंबाई" : "ਲੰਬਾਈ";
    return m[key]![hi ? 0 : 1];
  };
  switch (r.q.kind) {
    case "count": {
      if (r.q.side === "src") {
        const s0 = r.src.find((x) => x.n === null)!;
        const nm = noun(s0, l, true);
        const one = dims(s0, l);
        return hi ? `${one ? `${one} वाले ` : ""}कितने ${nm} पिघलाने पर ${Tg} बनाया जा सकता है?${loss}` : `${one ? `${one} ਵਾਲੇ ` : ""}ਕਿੰਨੇ ${nm} ਪਿਘਲਾਉਣ ਨਾਲ ${Tg} ਬਣਾਇਆ ਜਾ ਸਕਦਾ ਹੈ?${loss}`;
      }
      const s0 = r.tgt.find((x) => x.n === null)!;
      const nm = noun(s0, l, true);
      const one = dims(s0, l);
      return hi ? `${S} को पिघलाकर ${one ? `${one} वाले ` : ""}समान ${nm} बनाए जाते हैं।${loss} कुल कितने ${nm} बनेंगे?` : `${S} ਨੂੰ ਪਿਘਲਾ ਕੇ ${one ? `${one} ਵਾਲੇ ` : ""}ਇੱਕੋ ਜਿਹੇ ${nm} ਬਣਾਏ ਜਾਂਦੇ ਹਨ।${loss} ਕੁੱਲ ਕਿੰਨੇ ${nm} ਬਣਨਗੇ?`;
    }
    case "dim": {
      const list = r.q.side === "src" ? r.src : r.tgt;
      const key = r.q.key!;
      const probe = (x: Solid) => (key === "h" && x.shape === "cuboid" ? "l" : key === "t" && x.shape === "hcyl" ? "r" : key);
      const s0 = list.find((x) => x.d[probe(x)] === undefined) ?? list[0]!;
      const nm = noun(s0, l, false);
      const nmDim = dimName(key, s0.shape);
      const each = list.some((x) => x.n !== null && x.n > 1) ? (hi ? "प्रत्येक " : "ਹਰੇਕ ") : "";
      const orig = r.q.side === "src" ? (hi ? "मूल " : "ਮੂਲ ") : "";
      const ask = hi ? `${orig}${each}${nm} की ${nmDim} ज्ञात कीजिए।` : `${orig}${each}${nm} ${key === "r" ? "ਦਾ" : "ਦੀ"} ${nmDim} ਪਤਾ ਕਰੋ।`;
      const mTxt = mDim ? (hi ? " उत्तर मीटर में दीजिए।" : " ਉੱਤਰ ਮੀਟਰ ਵਿੱਚ ਦਿਓ।") : "";
      return hi ? `${S} को पिघलाकर ${Tg} बनाया गया है।${loss} ${ask}${mTxt}${dpTxt(r.q.dp, l)}` : `${S} ਨੂੰ ਪਿਘਲਾ ਕੇ ${Tg} ਬਣਾਇਆ ਗਿਆ ਹੈ।${loss} ${ask}${mTxt}${dpTxt(r.q.dp, l)}`;
    }
    case "pct":
      return hi ? `${S} को पिघलाकर ${Tg} बनाए गए। ${r.q.lost ? "धातु का कितना प्रतिशत नष्ट हुआ?" : "मूल धातु का कितना प्रतिशत नई वस्तुओं में आया?"}` : `${S} ਨੂੰ ਪਿਘਲਾ ਕੇ ${Tg} ਬਣਾਏ ਗਏ। ${r.q.lost ? "ਧਾਤ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਨਸ਼ਟ ਹੋਇਆ?" : "ਮੂਲ ਧਾਤ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਨਵੀਆਂ ਵਸਤੂਆਂ ਵਿੱਚ ਆਇਆ?"}`;
    case "area":
      return hi ? `${S} को एक साथ पिघलाकर एक ठोस गोले के रूप में फिर से ढाला गया। उनके कुल पृष्ठीय क्षेत्रफल में कितने प्रतिशत की कमी हुई?${dpTxt(r.q.dp, l)}` : `${S} ਨੂੰ ਇਕੱਠਾ ਪਿਘਲਾ ਕੇ ਇੱਕ ਠੋਸ ਗੋਲੇ ਦੇ ਰੂਪ ਵਿੱਚ ਦੁਬਾਰਾ ਢਾਲਿਆ ਗਿਆ। ਉਨ੍ਹਾਂ ਦੇ ਕੁੱਲ ਸਤ੍ਹਾ ਖੇਤਰਫਲ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦੀ ਕਮੀ ਆਈ?${dpTxt(r.q.dp, l)}`;
    case "ratio":
      return hi ? `${S} को पिघलाकर ${Tg} बनाया गया है। शंकु के आधार के व्यास और उसकी ऊँचाई का अनुपात ज्ञात कीजिए।` : `${S} ਨੂੰ ਪਿਘਲਾ ਕੇ ${Tg} ਬਣਾਇਆ ਗਿਆ ਹੈ। ਸ਼ੰਕੂ ਦੇ ਅਧਾਰ ਦੇ ਵਿਆਸ ਅਤੇ ਉਸ ਦੀ ਉਚਾਈ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`;
  }
}

const RECAST: StemFn = (_n, _u, _o, stemEn) => {
  const r = parseRecast(normalizeStem(stemEn));
  if (!r) return null;
  const hi = make(r, "hi", stemEn), pa = make(r, "pa", stemEn);
  return hi && pa ? { hi, pa } : null;
};
export const CP012_STEMS: Record<string, StemFn> = Object.fromEntries(
  Array.from({ length: 13 }, (_, i) => [`MEN-CP012-SM-${String(i + 1).padStart(3, "0")}`, RECAST]),
);
