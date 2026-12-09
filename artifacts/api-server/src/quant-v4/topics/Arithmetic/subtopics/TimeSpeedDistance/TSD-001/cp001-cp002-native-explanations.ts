import { add, div, fmt as mixedFmt, mul, q, sub, type Q as Rat } from "../../../../../../question-studio/tsd-cp010-worked-explanations";
import { parse, nativeUnits, localiseCp12Option, type NativeLang, type Q as Tok } from "./cp001-cp002-native-stems";

/**
 * Hindi / Punjabi worked explanations for CP-001/CP-002. Every builder recomputes the answer
 * exactly from the quantities in the stem and refuses (throws) if that disagrees with the frozen
 * answer, so a wrong explanation can never be produced silently.
 */
/** Decimal form whenever the value terminates (2.4 rather than 2 2/5); mixed number otherwise. */
const fmt = (v: Rat): string => {
  let d = v.d; while (d % 2n === 0n) d /= 2n; while (d % 5n === 0n) d /= 5n;
  if (d !== 1n || v.d === 1n) return mixedFmt(v);
  const places = (() => { let k = 0; let p = 1n; while ((v.n * p) % v.d !== 0n) { p *= 10n; k++; } return k; })();
  const scaled = (v.n * 10n ** BigInt(places)) / v.d; const neg = scaled < 0n; const digits = String(neg ? -scaled : scaled).padStart(places + 1, "0");
  return `${neg ? "-" : ""}${digits.slice(0, digits.length - places)}.${digits.slice(digits.length - places)}`;
};
type Ctx = { lang: NativeLang; qlId: string; stem: string; answer: string; input: any };
const L = (c: Ctx, hi: string, pa: string) => (c.lang === "hi" ? hi : pa);
const dec = (s: string): Rat => { const [w, f = ""] = s.split("."); return q(BigInt((w ?? "0") + f), 10n ** BigInt(f.length)); };
const numOf = (raw: string): Rat => {
  const m = /^(\d+(?:\.\d+)?)(?: (\d+)\/(\d+))?/u.exec(raw)!;
  const base = dec(m[1]!);
  return m[2] ? add(base, q(BigInt(m[2]), BigInt(m[3]!))) : base;
};
/** Compound durations such as "2 minutes 30 seconds" in seconds. */
const seconds = (raw: string): Rat => {
  let total = q(0n);
  for (const part of raw.matchAll(/(\d+(?:\.\d+)?(?: \d+\/\d+)?) (hours?|minutes?|seconds?)/gu)) {
    const k = /hour/u.test(part[2]!) ? 3600n : /minute/u.test(part[2]!) ? 60n : 1n;
    total = add(total, mul(numOf(part[1]!), q(k)));
  }
  return total;
};
const metres = (raw: string): Rat => (/ km$/u.test(raw) ? mul(numOf(raw), q(1000n)) : numOf(raw));
const mps = (raw: string): Rat => (/km\/h$/u.test(raw) ? mul(numOf(raw), q(5n, 18n)) : /m\/min$/u.test(raw) ? div(numOf(raw), q(60n)) : numOf(raw));
const same = (answer: string, v: Rat): boolean => {
  const m = /^\s*(-?\d+(?:\.\d+)?)(?:\s+(\d+)\/(\d+)|\/(\d+))?/u.exec(answer);
  if (!m) return false;
  let p = dec(m[1]!);
  if (m[2]) p = add(p, q(BigInt(m[2]), BigInt(m[3]!))); else if (m[4]) p = div(p, q(BigInt(m[4])));
  return p.n * v.d === v.n * p.d;
};
const check = (c: Ctx, v: Rat) => { if (!same(c.answer, v)) throw new Error(`CP-001/002 native explanation ${c.qlId}: ${fmt(v)} disagrees with ${c.answer}`); return v; };
const ratio = (a: Rat, b: Rat): [bigint, bigint] => { const r = div(a, b); return [r.n, r.d]; };
const colon = (c: Ctx, a: Rat, b: Rat) => { const [x, y] = ratio(a, b); return `${x}:${y}`; };
const sameRatio = (answer: string, a: bigint, b: bigint) => (answer.match(/\d+/gu) ?? []).join(",") === `${a},${b}`;
const clock = (m: number) => { const mm = ((m % 1440) + 1440) % 1440; const h24 = Math.floor(mm / 60); const h = h24 % 12 === 0 ? 12 : h24 % 12; return `${h}:${String(mm % 60).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`; };
const toMin = (t: string): number => { const m = /(\d{1,2}):(\d{2}) (AM|PM)/u.exec(t)!; return ((Number(m[1]) % 12) + (m[3] === "PM" ? 12 : 0)) * 60 + Number(m[2]); };
const hm = (c: Ctx, mins: number) => { const h = Math.floor(mins / 60); const m = mins % 60; return c.lang === "hi" ? `${h > 0 ? `${h} घंटे ` : ""}${m > 0 || h === 0 ? `${m} मिनट` : ""}`.trim() : `${h > 0 ? `${h} ਘੰਟੇ ` : ""}${m > 0 || h === 0 ? `${m} ਮਿੰਟ` : ""}`.trim(); };

export function nativeCp12Explanation(c: Ctx): string[] {
  const { q: toks } = parse(c.stem.replace(/ for all .*$/u, "?"));
  const ofk = (k: Tok["kind"]) => toks.filter((t) => t.kind === k).map((t) => t.raw);
  const nativeAnswer = localiseCp12Option(c.answer, c.lang);
  const A = L(c, `उत्तर = ${nativeAnswer}।`, `ਉੱਤਰ = ${nativeAnswer}।`);
  const u = (x: string) => nativeUnits(x, c.lang);
  switch (c.qlId) {
    case "TSD-QL-001": {
      const [S, T] = [ofk("speed")[0]!, ofk("time")[0]!]; const v = mps(S); const t = seconds(T); const d = check(c, mul(v, t));
      return [L(c, "दूरी = गति × समय।", "ਦੂਰੀ = ਰਫ਼ਤਾਰ × ਸਮਾਂ।"),
        L(c, `गति = ${u(S)} = ${fmt(v)} m/s और समय = ${u(T)} = ${fmt(t)} सेकंड (इकाइयाँ मीटर-सेकंड में मिलाईं)।`, `ਰਫ਼ਤਾਰ = ${u(S)} = ${fmt(v)} m/s ਅਤੇ ਸਮਾਂ = ${u(T)} = ${fmt(t)} ਸਕਿੰਟ (ਇਕਾਈਆਂ ਮੀਟਰ-ਸਕਿੰਟ ਵਿੱਚ ਮਿਲਾਈਆਂ)।`),
        L(c, `दूरी = ${fmt(v)} × ${fmt(t)} = ${fmt(d)} m।`, `ਦੂਰੀ = ${fmt(v)} × ${fmt(t)} = ${fmt(d)} m।`), A];
    }
    case "TSD-QL-002": {
      const [D, T] = [ofk("dist")[0]!, ofk("time")[0]!]; const d = metres(D); const t = seconds(T); const v = check(c, div(d, t));
      return [L(c, "गति = दूरी ÷ समय।", "ਰਫ਼ਤਾਰ = ਦੂਰੀ ÷ ਸਮਾਂ।"),
        L(c, `दूरी = ${fmt(d)} m और समय = ${u(T)} = ${fmt(t)} सेकंड।`, `ਦੂਰੀ = ${fmt(d)} m ਅਤੇ ਸਮਾਂ = ${u(T)} = ${fmt(t)} ਸਕਿੰਟ।`),
        L(c, `गति = ${fmt(d)} ÷ ${fmt(t)} = ${fmt(v)} m/s।`, `ਰਫ਼ਤਾਰ = ${fmt(d)} ÷ ${fmt(t)} = ${fmt(v)} m/s।`), A];
    }
    case "TSD-QL-003": {
      const [D, S] = [ofk("dist")[0]!, ofk("speed")[0]!]; const d = metres(D); const v = mps(S); const t = check(c, div(d, v));
      return [L(c, "समय = दूरी ÷ गति।", "ਸਮਾਂ = ਦੂਰੀ ÷ ਰਫ਼ਤਾਰ।"),
        L(c, `दूरी = ${fmt(d)} m और गति = ${u(S)} = ${fmt(v)} m/s।`, `ਦੂਰੀ = ${fmt(d)} m ਅਤੇ ਰਫ਼ਤਾਰ = ${u(S)} = ${fmt(v)} m/s।`),
        L(c, `समय = ${fmt(d)} ÷ ${fmt(v)} = ${fmt(t)} सेकंड।`, `ਸਮਾਂ = ${fmt(d)} ÷ ${fmt(v)} = ${fmt(t)} ਸਕਿੰਟ।`), A];
    }
    case "TSD-QL-004": case "TSD-QL-005": case "TSD-QL-006": {
      if (/Which option/u.test(c.stem)) {
        const S = numOf(ofk("speed")[0]!); const a = mul(S, q(5n, 18n)); const b = mul(S, q(50n, 3n));
        if (!c.answer.includes(`${fmt(a)} m/s`) || !c.answer.includes(`${fmt(b)} m/min`)) throw new Error(`CP-001/002 native QL-004 ${c.answer}`);
        return [L(c, "1 km/h = 5/18 m/s और 1 km/h = 1000/60 m/min = 50/3 m/min।", "1 km/h = 5/18 m/s ਅਤੇ 1 km/h = 1000/60 m/min = 50/3 m/min।"),
          L(c, `m/s में: ${fmt(S)} × 5/18 = ${fmt(a)} m/s।`, `m/s ਵਿੱਚ: ${fmt(S)} × 5/18 = ${fmt(a)} m/s।`),
          L(c, `m/min में: ${fmt(S)} × 50/3 = ${fmt(b)} m/min।`, `m/min ਵਿੱਚ: ${fmt(S)} × 50/3 = ${fmt(b)} m/min।`), A];
      }
      const tgtUnit = nativeUnits(/\binto ([\w/]+)/u.exec(c.stem)?.[1] ?? "", c.lang); const x = numOf(toks[0]!.raw); const out = (c.answer.match(/^\s*(\d+(?:\.\d+)?)/u) ?? [])[1]; if (!out) throw new Error("answer");
      const k = div(dec(out), x); const unit = toks[0]!.raw.replace(/^\d+(?:\.\d+)?(?: \d+\/\d+)? /u, "");
      return [L(c, "इकाई बदलने के लिए सही गुणक से गुणा करें।", "ਇਕਾਈ ਬਦਲਣ ਲਈ ਸਹੀ ਗੁਣਕ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
        L(c, `1 ${u(unit.replace(/hours/u, "hour").replace(/minutes/u, "minute").replace(/seconds/u, "second").replace(/days/u, "day"))} = ${fmt(k)} ${tgtUnit}।`, `1 ${u(unit.replace(/hours/u, "hour").replace(/minutes/u, "minute").replace(/seconds/u, "second").replace(/days/u, "day"))} = ${fmt(k)} ${tgtUnit}।`),
        L(c, `${fmt(x)} × ${fmt(k)} = ${fmt(dec(out))} ${tgtUnit}।`, `${fmt(x)} × ${fmt(k)} = ${fmt(dec(out))} ${tgtUnit}।`), A];
    }
    case "TSD-QL-007": {
      const [D, T] = [ofk("dist")[0]!, ofk("time")[0]!]; const d = metres(D); const t = seconds(T); const v = div(d, t);
      const tgt = /speed in (km\/h|m\/min|m\/s)/u.exec(c.stem)?.[1] ?? "m/s";
      const f = tgt === "km/h" ? q(18n, 5n) : tgt === "m/min" ? q(60n) : q(1n); const r = check(c, mul(v, f));
      const first = [L(c, "गति = दूरी ÷ समय (पहले मीटर और सेकंड में)।", "ਰਫ਼ਤਾਰ = ਦੂਰੀ ÷ ਸਮਾਂ (ਪਹਿਲਾਂ ਮੀਟਰ ਅਤੇ ਸਕਿੰਟ ਵਿੱਚ)।"),
        L(c, `दूरी = ${fmt(d)} m और समय = ${u(T)} = ${fmt(t)} सेकंड।`, `ਦੂਰੀ = ${fmt(d)} m ਅਤੇ ਸਮਾਂ = ${u(T)} = ${fmt(t)} ਸਕਿੰਟ।`),
        L(c, `गति = ${fmt(d)} ÷ ${fmt(t)} = ${fmt(v)} m/s।`, `ਰਫ਼ਤਾਰ = ${fmt(d)} ÷ ${fmt(t)} = ${fmt(v)} m/s।`)];
      if (tgt === "m/s") return [...first, A];
      return [...first, tgt === "km/h" ? L(c, `km/h में: ${fmt(v)} × 18/5 = ${fmt(r)} km/h।`, `km/h ਵਿੱਚ: ${fmt(v)} × 18/5 = ${fmt(r)} km/h।`) : L(c, `m/min में: ${fmt(v)} × 60 = ${fmt(r)} m/min।`, `m/min ਵਿੱਚ: ${fmt(v)} × 60 = ${fmt(r)} m/min।`), A];
    }
    case "TSD-QL-009": {
      const clocks = [...c.stem.matchAll(/\d{1,2}:\d{2} (?:AM|PM)(?: next day)?/gu)].map((m) => m[0]); const arr = toMin(clocks[0]!);
      const dur = Number(/(\d+) minutes/u.exec(c.stem)![1]); const dep = clock(arr - dur);
      if (!c.answer.startsWith(dep)) throw new Error(`CP-001/002 native QL-009 ${dep} vs ${c.answer}`);
      return [L(c, "प्रस्थान का समय = आगमन का समय − यात्रा की अवधि।", "ਰਵਾਨਗੀ ਦਾ ਸਮਾਂ = ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ − ਸਫ਼ਰ ਦੀ ਮਿਆਦ।"),
        L(c, `यात्रा की अवधि = ${dur} मिनट = ${hm(c, dur)}।`, `ਸਫ਼ਰ ਦੀ ਮਿਆਦ = ${dur} ਮਿੰਟ = ${hm(c, dur)}।`),
        L(c, `${clocks[0]!.replace(" next day", "")} से ${hm(c, dur)} पीछे जाने पर ${dep}${arr - dur < 0 ? " (पिछले दिन)" : ""} मिलता है।`, `${clocks[0]!.replace(" next day", "")} ਤੋਂ ${hm(c, dur)} ਪਿੱਛੇ ਜਾਣ ਉੱਤੇ ${dep}${arr - dur < 0 ? " (ਪਿਛਲੇ ਦਿਨ)" : ""} ਮਿਲਦਾ ਹੈ।`), A];
    }
    case "TSD-QL-010": {
      const clocks = [...c.stem.matchAll(/\d{1,2}:\d{2} (?:AM|PM)(?: next day)?/gu)].map((m) => m[0]); const s = toMin(clocks[0]!); const e = toMin(clocks[1]!); const next = /next day/u.test(clocks[1]!);
      const total = next ? 1440 - s + e : e - s; if (!c.answer.startsWith(String(total))) throw new Error(`CP-001/002 native QL-010 ${total} vs ${c.answer}`);
      const tail = next
        ? [L(c, `${clocks[0]} से अर्धरात्रि (12:00 AM) तक = ${1440 - s} मिनट।`, `${clocks[0]} ਤੋਂ ਅੱਧੀ ਰਾਤ (12:00 AM) ਤੱਕ = ${1440 - s} ਮਿੰਟ।`),
          L(c, `अर्धरात्रि से ${clocks[1]!.replace(" next day", "")} तक = ${e} मिनट।`, `ਅੱਧੀ ਰਾਤ ਤੋਂ ${clocks[1]!.replace(" next day", "")} ਤੱਕ = ${e} ਮਿੰਟ।`),
          L(c, `कुल = ${1440 - s} + ${e} = ${total} मिनट।`, `ਕੁੱਲ = ${1440 - s} + ${e} = ${total} ਮਿੰਟ।`)]
        : [L(c, `${clocks[0]} से ${clocks[1]} तक = ${e} − ${s} = ${total} मिनट (दोनों समय आधी रात से मिनटों में)।`, `${clocks[0]} ਤੋਂ ${clocks[1]} ਤੱਕ = ${e} − ${s} = ${total} ਮਿੰਟ (ਦੋਵੇਂ ਸਮੇਂ ਅੱਧੀ ਰਾਤ ਤੋਂ ਮਿੰਟਾਂ ਵਿੱਚ)।`)];
      return [L(c, "यात्रा की अवधि = आगमन का समय − प्रस्थान का समय।", "ਸਫ਼ਰ ਦੀ ਮਿਆਦ = ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ − ਰਵਾਨਗੀ ਦਾ ਸਮਾਂ।"), ...tail, L(c, `${total} मिनट = ${hm(c, total)}।`, `${total} ਮਿੰਟ = ${hm(c, total)}।`), A];
    }
    case "TSD-QL-011": case "TSD-QL-013": {
      const [a, b] = ofk(c.qlId === "TSD-QL-011" ? "speed" : "dist").map(numOf) as [Rat, Rat]; const [x, y] = ratio(a, b);
      if (!sameRatio(c.answer, x, y)) throw new Error("ratio");
      return [c.qlId === "TSD-QL-011" ? L(c, "समान समय में दूरी का अनुपात = गति का अनुपात।", "ਇੱਕੋ ਸਮੇਂ ਵਿੱਚ ਦੂਰੀ ਦਾ ਅਨੁਪਾਤ = ਰਫ਼ਤਾਰ ਦਾ ਅਨੁਪਾਤ।") : L(c, "समान समय में गति का अनुपात = दूरी का अनुपात।", "ਇੱਕੋ ਸਮੇਂ ਵਿੱਚ ਰਫ਼ਤਾਰ ਦਾ ਅਨੁਪਾਤ = ਦੂਰੀ ਦਾ ਅਨੁਪਾਤ।"),
        L(c, `A : B = ${fmt(a)} : ${fmt(b)}।`, `A : B = ${fmt(a)} : ${fmt(b)}।`), L(c, `सरल करने पर A : B = ${x}:${y}।`, `ਸਰਲ ਕਰਨ ਉੱਤੇ A : B = ${x}:${y}।`), A];
    }
    case "TSD-QL-012": {
      const [a, b] = ofk("speed").map(numOf) as [Rat, Rat]; const [x, y] = ratio(b, a);
      if (!sameRatio(c.answer, x, y)) throw new Error("ratio");
      return [L(c, "समान दूरी में समय का अनुपात, गति के अनुपात का उलटा होता है।", "ਇੱਕੋ ਦੂਰੀ ਵਿੱਚ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ, ਰਫ਼ਤਾਰ ਦੇ ਅਨੁਪਾਤ ਦਾ ਉਲਟ ਹੁੰਦਾ ਹੈ।"),
        L(c, `गति का अनुपात = ${fmt(a)} : ${fmt(b)}।`, `ਰਫ਼ਤਾਰ ਦਾ ਅਨੁਪਾਤ = ${fmt(a)} : ${fmt(b)}।`), L(c, `उलटने पर समय का अनुपात A : B = ${fmt(b)} : ${fmt(a)} = ${x}:${y}।`, `ਉਲਟਾਉਣ ਉੱਤੇ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ A : B = ${fmt(b)} : ${fmt(a)} = ${x}:${y}।`), A];
    }
    case "TSD-QL-014": case "TSD-QL-015": case "TSD-QL-016": {
      const [r1, r2] = toks.filter((t) => t.kind === "ratio").map((t) => t.raw.split(":").map((n) => q(BigInt(n))) as [Rat, Rat]) as [[Rat, Rat], [Rat, Rat]];
      const mulCase = c.qlId === "TSD-QL-014";
      const a = mulCase ? mul(r1[0], r2[0]) : mul(r1[0], r2[1]); const b = mulCase ? mul(r1[1], r2[1]) : mul(r1[1], r2[0]);
      const [x, y] = ratio(a, b); if (!sameRatio(c.answer, x, y)) throw new Error(`ratio ${x}:${y} vs ${c.answer}`);
      const w = mulCase
        ? [L(c, "दूरी = गति × समय, इसलिए अनुपात भी गुणा होंगे।", "ਦੂਰੀ = ਰਫ਼ਤਾਰ × ਸਮਾਂ, ਇਸ ਲਈ ਅਨੁਪਾਤ ਵੀ ਗੁਣਾ ਹੋਣਗੇ।"), L(c, `A : B = (${fmt(r1[0])} × ${fmt(r2[0])}) : (${fmt(r1[1])} × ${fmt(r2[1])}) = ${fmt(a)} : ${fmt(b)}।`, `A : B = (${fmt(r1[0])} × ${fmt(r2[0])}) : (${fmt(r1[1])} × ${fmt(r2[1])}) = ${fmt(a)} : ${fmt(b)}।`)]
        : c.qlId === "TSD-QL-015"
          ? [L(c, "गति = दूरी ÷ समय, इसलिए दूरी के अनुपात को समय के अनुपात से भाग दें (उलटकर गुणा करें)।", "ਰਫ਼ਤਾਰ = ਦੂਰੀ ÷ ਸਮਾਂ, ਇਸ ਲਈ ਦੂਰੀ ਦੇ ਅਨੁਪਾਤ ਨੂੰ ਸਮੇਂ ਦੇ ਅਨੁਪਾਤ ਨਾਲ ਭਾਗ ਕਰੋ (ਉਲਟਾ ਕੇ ਗੁਣਾ ਕਰੋ)।"), L(c, `A : B = (${fmt(r1[0])} × ${fmt(r2[1])}) : (${fmt(r1[1])} × ${fmt(r2[0])}) = ${fmt(a)} : ${fmt(b)}।`, `A : B = (${fmt(r1[0])} × ${fmt(r2[1])}) : (${fmt(r1[1])} × ${fmt(r2[0])}) = ${fmt(a)} : ${fmt(b)}।`)]
          : [L(c, "समय = दूरी ÷ गति, इसलिए दूरी के अनुपात को गति के अनुपात से भाग दें (उलटकर गुणा करें)।", "ਸਮਾਂ = ਦੂਰੀ ÷ ਰਫ਼ਤਾਰ, ਇਸ ਲਈ ਦੂਰੀ ਦੇ ਅਨੁਪਾਤ ਨੂੰ ਰਫ਼ਤਾਰ ਦੇ ਅਨੁਪਾਤ ਨਾਲ ਭਾਗ ਕਰੋ (ਉਲਟਾ ਕੇ ਗੁਣਾ ਕਰੋ)।"), L(c, `A : B = (${fmt(r1[0])} × ${fmt(r2[1])}) : (${fmt(r1[1])} × ${fmt(r2[0])}) = ${fmt(a)} : ${fmt(b)}।`, `A : B = (${fmt(r1[0])} × ${fmt(r2[1])}) : (${fmt(r1[1])} × ${fmt(r2[0])}) = ${fmt(a)} : ${fmt(b)}।`)];
      return [...w, L(c, `सरल करने पर ${x}:${y}।`, `ਸਰਲ ਕਰਨ ਉੱਤੇ ${x}:${y}।`), A];
    }
    case "TSD-QL-017": case "TSD-QL-018": case "TSD-QL-019": return workedFromInput(c, A);
    case "TSD-QL-020": case "TSD-QL-021": case "TSD-QL-022": return pace(c, toks, A);
    case "TSD-QL-025": {
      const items = toks.filter((t) => t.kind === "dist" || / per (?:km|kilometre)$/u.test(t.raw));
      const paces = items.filter((t) => / per (?:km|kilometre)$/u.test(t.raw)).map((t) => numOf(t.raw)); const kms = items.filter((t) => !/ per /u.test(t.raw)).map((t) => numOf(t.raw));
      const times = kms.map((d, i) => mul(d, paces[i]!)); const tt = times.reduce((x, y) => add(x, y)); const dd = kms.reduce((x, y) => add(x, y)); const r = check(c, div(tt, dd));
      return [L(c, "औसत समय प्रति किलोमीटर = कुल समय ÷ कुल दूरी।", "ਔਸਤ ਸਮਾਂ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ = ਕੁੱਲ ਸਮਾਂ ÷ ਕੁੱਲ ਦੂਰੀ।"),
        L(c, `पहले भाग का समय = ${fmt(kms[0]!)} × ${fmt(paces[0]!)} = ${fmt(times[0]!)} मिनट; दूसरे भाग का समय = ${fmt(kms[1]!)} × ${fmt(paces[1]!)} = ${fmt(times[1]!)} मिनट।`, `ਪਹਿਲੇ ਹਿੱਸੇ ਦਾ ਸਮਾਂ = ${fmt(kms[0]!)} × ${fmt(paces[0]!)} = ${fmt(times[0]!)} ਮਿੰਟ; ਦੂਜੇ ਹਿੱਸੇ ਦਾ ਸਮਾਂ = ${fmt(kms[1]!)} × ${fmt(paces[1]!)} = ${fmt(times[1]!)} ਮਿੰਟ।`),
        L(c, `कुल समय = ${fmt(tt)} मिनट और कुल दूरी = ${fmt(dd)} km।`, `ਕੁੱਲ ਸਮਾਂ = ${fmt(tt)} ਮਿੰਟ ਅਤੇ ਕੁੱਲ ਦੂਰੀ = ${fmt(dd)} km।`),
        L(c, `औसत = ${fmt(tt)} ÷ ${fmt(dd)} = ${fmt(r)} मिनट प्रति km।`, `ਔਸਤ = ${fmt(tt)} ÷ ${fmt(dd)} = ${fmt(r)} ਮਿੰਟ ਪ੍ਰਤੀ km।`), A];
    }
    case "TSD-QL-028": case "TSD-QL-030": case "TSD-QL-031": case "TSD-QL-035": return workedFromInput(c, A);
    case "TSD-QL-032": {
      const D = numOf(ofk("dist")[0]!); const [s1, s2] = ofk("speed").map(numOf) as [Rat, Rat]; const t1 = div(D, s1); const t2 = div(D, s2); const t = check(c, add(t1, t2));
      return [L(c, "कुल समय = जाने का समय + लौटने का समय।", "ਕੁੱਲ ਸਮਾਂ = ਜਾਣ ਦਾ ਸਮਾਂ + ਮੁੜਨ ਦਾ ਸਮਾਂ।"),
        L(c, `जाने का समय = ${fmt(D)} ÷ ${fmt(s1)} = ${fmt(t1)} घंटे।`, `ਜਾਣ ਦਾ ਸਮਾਂ = ${fmt(D)} ÷ ${fmt(s1)} = ${fmt(t1)} ਘੰਟੇ।`),
        L(c, `लौटने का समय = ${fmt(D)} ÷ ${fmt(s2)} = ${fmt(t2)} घंटे।`, `ਮੁੜਨ ਦਾ ਸਮਾਂ = ${fmt(D)} ÷ ${fmt(s2)} = ${fmt(t2)} ਘੰਟੇ।`),
        L(c, `कुल समय = ${fmt(t1)} + ${fmt(t2)} = ${fmt(t)} घंटे।`, `ਕੁੱਲ ਸਮਾਂ = ${fmt(t1)} + ${fmt(t2)} = ${fmt(t)} ਘੰਟੇ।`), A];
    }
    case "TSD-QL-033": {
      const S = numOf(ofk("speed")[0]!); const T = numOf(ofk("time")[0]!); const d = check(c, mul(S, T));
      return [L(c, "कुल दूरी = औसत गति × कुल समय।", "ਕੁੱਲ ਦੂਰੀ = ਔਸਤ ਰਫ਼ਤਾਰ × ਕੁੱਲ ਸਮਾਂ।"), L(c, `कुल दूरी = ${fmt(S)} × ${fmt(T)} = ${fmt(d)} km।`, `ਕੁੱਲ ਦੂਰੀ = ${fmt(S)} × ${fmt(T)} = ${fmt(d)} km।`), A];
    }
    case "TSD-QL-037": return planLines(c, A);
    default: throw new Error(`CP-001/002 native explanation: no builder for ${c.qlId}`);
  }
}

function pace(c: Ctx, toks: Tok[], A: string): string[] {
  const isPace = (t: Tok) => / per (?:km|kilometre)$/u.test(t.raw);
  const paceTok = toks.find(isPace);
  if (c.qlId === "TSD-QL-021") {
    const S = numOf(toks.find((t) => t.kind === "speed")!.raw); const isMps = /m\/s/u.test(c.stem.split(".")[0]!);
    const sec = /seconds per kilometre/u.test(c.stem);
    const perHourKm = isMps ? mul(S, q(18n, 5n)) : S; // km/h
    const minutes = div(q(60n), perHourKm); const r = check(c, sec ? mul(minutes, q(60n)) : minutes);
    return [L(c, "प्रति किलोमीटर समय = 1000 m ÷ गति (m/s में), या 60 ÷ गति (km/h में, मिनट में)।", "ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਸਮਾਂ = 1000 m ÷ ਰਫ਼ਤਾਰ (m/s ਵਿੱਚ), ਜਾਂ 60 ÷ ਰਫ਼ਤਾਰ (km/h ਵਿੱਚ, ਮਿੰਟਾਂ ਵਿੱਚ)।"),
      isMps ? L(c, `प्रति किलोमीटर समय = 1000 ÷ ${fmt(S)} = ${fmt(r)} सेकंड।`, `ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਸਮਾਂ = 1000 ÷ ${fmt(S)} = ${fmt(r)} ਸਕਿੰਟ।`) : L(c, `प्रति किलोमीटर समय = 60 ÷ ${fmt(S)} = ${fmt(minutes)} मिनट${sec ? ` = ${fmt(r)} सेकंड` : ""}।`, `ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਸਮਾਂ = 60 ÷ ${fmt(S)} = ${fmt(minutes)} ਮਿੰਟ${sec ? ` = ${fmt(r)} ਸਕਿੰਟ` : ""}।`), A];
  }
  if (c.qlId === "TSD-QL-020") {
    const unit = /\bin (km\/h|m\/s)\b/u.exec(c.stem)?.[1] ?? "km/h";
    if (paceTok) {
      const mins = /minutes/u.test(paceTok.raw); const p = numOf(paceTok.raw); const secPerKm = mins ? mul(p, q(60n)) : p;
      const mpsV = div(q(1000n), secPerKm); const r = check(c, unit === "m/s" ? mpsV : mul(mpsV, q(18n, 5n)));
      return [L(c, "1 km = 1000 m; गति = 1000 m ÷ (प्रति किलोमीटर सेकंड)।", "1 km = 1000 m; ਰਫ਼ਤਾਰ = 1000 m ÷ (ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਸਕਿੰਟ)।"),
        L(c, `प्रति किलोमीटर ${fmt(p)} ${mins ? "मिनट" : "सेकंड"} = ${fmt(secPerKm)} सेकंड, इसलिए गति = 1000 ÷ ${fmt(secPerKm)} = ${fmt(mpsV)} m/s।`, `ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ${fmt(p)} ${mins ? "ਮਿੰਟ" : "ਸਕਿੰਟ"} = ${fmt(secPerKm)} ਸਕਿੰਟ, ਇਸ ਲਈ ਰਫ਼ਤਾਰ = 1000 ÷ ${fmt(secPerKm)} = ${fmt(mpsV)} m/s।`),
        ...(unit === "km/h" ? [L(c, `km/h में: ${fmt(mpsV)} × 18/5 = ${fmt(r)} km/h।`, `km/h ਵਿੱਚ: ${fmt(mpsV)} × 18/5 = ${fmt(r)} km/h।`)] : []), A];
    }
    const D = metres(toks.find((t) => t.kind === "dist")!.raw); const T = seconds(toks.find((t) => t.kind === "time")!.raw);
    const v = div(D, T); const r = check(c, unit === "km/h" ? mul(v, q(18n, 5n)) : v);
    return [L(c, "गति = दूरी ÷ समय।", "ਰਫ਼ਤਾਰ = ਦੂਰੀ ÷ ਸਮਾਂ।"), L(c, `दूरी = ${fmt(D)} m और समय = ${fmt(T)} सेकंड, इसलिए गति = ${fmt(v)} m/s।`, `ਦੂਰੀ = ${fmt(D)} m ਅਤੇ ਸਮਾਂ = ${fmt(T)} ਸਕਿੰਟ, ਇਸ ਲਈ ਰਫ਼ਤਾਰ = ${fmt(v)} m/s।`),
      ...(unit === "km/h" ? [L(c, `km/h में: ${fmt(v)} × 18/5 = ${fmt(r)} km/h।`, `km/h ਵਿੱਚ: ${fmt(v)} × 18/5 = ${fmt(r)} km/h।`)] : []), A];
  }
  // QL-022: distance from pace and time
  const unitOut = /Give the answer in m\./u.test(c.stem) ? "m" : "km";
  let kmDist: Rat; const lines: string[] = [];
  if (paceTok) {
    const T = seconds(toks.find((t) => t.kind === "time" && t !== paceTok)!.raw); const p = seconds(`${paceTok.raw.replace(/ per (?:km|kilometre)$/u, "")}`);
    kmDist = div(T, p);
    lines.push(L(c, `किलोमीटर = कुल समय ÷ प्रति किलोमीटर समय = ${fmt(T)} ÷ ${fmt(p)} = ${fmt(kmDist)} km।`, `ਕਿਲੋਮੀਟਰ = ਕੁੱਲ ਸਮਾਂ ÷ ਪ੍ਰਤੀ ਕਿਲੋਮੀਟਰ ਸਮਾਂ = ${fmt(T)} ÷ ${fmt(p)} = ${fmt(kmDist)} km।`));
  } else {
    const D = numOf(toks.find((t) => t.kind === "dist")!.raw); const times = toks.filter((t) => t.kind === "time").map((t) => seconds(t.raw));
    kmDist = mul(D, div(times[1]!, times[0]!));
    lines.push(L(c, `समय ${fmt(times[0]!)} सेकंड में ${fmt(D)} km, तो ${fmt(times[1]!)} सेकंड में ${fmt(D)} × ${fmt(times[1]!)} ÷ ${fmt(times[0]!)} = ${fmt(kmDist)} km।`, `ਸਮਾਂ ${fmt(times[0]!)} ਸਕਿੰਟ ਵਿੱਚ ${fmt(D)} km, ਤਾਂ ${fmt(times[1]!)} ਸਕਿੰਟ ਵਿੱਚ ${fmt(D)} × ${fmt(times[1]!)} ÷ ${fmt(times[0]!)} = ${fmt(kmDist)} km।`));
  }
  const r = check(c, unitOut === "m" ? mul(kmDist, q(1000n)) : kmDist);
  if (unitOut === "m") lines.push(L(c, `मीटर में: ${fmt(kmDist)} × 1000 = ${fmt(r)} m।`, `ਮੀਟਰ ਵਿੱਚ: ${fmt(kmDist)} × 1000 = ${fmt(r)} m।`));
  return [L(c, "दूरी = कुल समय ÷ (एक किलोमीटर का समय)।", "ਦੂਰੀ = ਕੁੱਲ ਸਮਾਂ ÷ (ਇੱਕ ਕਿਲੋਮੀਟਰ ਦਾ ਸਮਾਂ)।"), ...lines, A];
}

function planLines(c: Ctx, A: string): string[] {
  const [aPart, bPart] = c.stem.split("Plan B");
  const segs = (s: string) => { const t = parse(s.replace(/Plan [AB]/gu, "")).q.map((x) => x.raw); const out: Array<[Rat, Rat]> = []; for (let i = 0; i + 1 < t.length; i += 2) out.push([numOf(t[i]!), numOf(t[i + 1]!)]); return out; };
  const plan = (s: Array<[Rat, Rat]>) => { const d = s.reduce((x, y) => add(x, y[0]), q(0n)); const t = s.reduce((x, y) => add(x, div(y[0], y[1])), q(0n)); return { d, t, avg: div(d, t) }; };
  const pa = plan(segs(aPart!)); const pb = plan(segs(bPart!.split("?")[0]!.split(". ")[0]!));
  const better = pa.avg.n * pb.avg.d === pb.avg.n * pa.avg.d ? "same" : pa.avg.n * pb.avg.d > pb.avg.n * pa.avg.d ? "A" : "B";
  const expected = better === "same" ? /same/u : better === "A" ? /Plan A/u : /Plan B/u;
  if (!expected.test(c.answer)) throw new Error(`CP-001/002 native QL-037 ${better} vs ${c.answer}`);
  const line = (n: "A" | "B", p: ReturnType<typeof plan>) => L(c, `योजना ${n}: कुल दूरी = ${fmt(p.d)} km, कुल समय = ${fmt(p.t)} घंटे, औसत गति = ${fmt(p.d)} ÷ ${fmt(p.t)} = ${fmt(p.avg)} km/h।`, `ਯੋਜਨਾ ${n}: ਕੁੱਲ ਦੂਰੀ = ${fmt(p.d)} km, ਕੁੱਲ ਸਮਾਂ = ${fmt(p.t)} ਘੰਟੇ, ਔਸਤ ਰਫ਼ਤਾਰ = ${fmt(p.d)} ÷ ${fmt(p.t)} = ${fmt(p.avg)} km/h।`);
  return [L(c, "औसत गति = कुल दूरी ÷ कुल समय (हर भाग का समय अलग से जोड़ें)।", "ਔਸਤ ਰਫ਼ਤਾਰ = ਕੁੱਲ ਦੂਰੀ ÷ ਕੁੱਲ ਸਮਾਂ (ਹਰ ਹਿੱਸੇ ਦਾ ਸਮਾਂ ਵੱਖਰਾ ਜੋੜੋ)।"), line("A", pa), line("B", pb),
    better === "same" ? L(c, "दोनों औसत गतियाँ बराबर हैं।", "ਦੋਵੇਂ ਔਸਤ ਰਫ਼ਤਾਰਾਂ ਬਰਾਬਰ ਹਨ।") : L(c, `${fmt(better === "A" ? pa.avg : pb.avg)} km/h बड़ा है, इसलिए योजना ${better} की औसत गति अधिक है।`, `${fmt(better === "A" ? pa.avg : pb.avg)} km/h ਵੱਡਾ ਹੈ, ਇਸ ਲਈ ਯੋਜਨਾ ${better} ਦੀ ਔਸਤ ਰਫ਼ਤਾਰ ਵੱਧ ਹੈ।`), A];
}

/** The seven proportion / average-speed modes are derived from the frozen input (exact rational arithmetic). */
function workedFromInput(c: Ctx, A: string): string[] {
  const i = c.input as Record<string, any>;
  const g = (k: string): Rat | null => (i[k] && i[k].numerator !== undefined ? q(BigInt(i[k].numerator), BigInt(i[k].denominator)) : null);
  const f = fmt; const one = q(1n);
  switch (c.qlId) {
    case "TSD-QL-017": {
      const D = g("knownDistance")!, T = g("knownTime")!, t = g("targetTime")!; const v = div(D, T); const vt = g("targetSpeed") ?? v; const r = check(c, mul(vt, t));
      const eq = vt.n * v.d === v.n * vt.d;
      return [L(c, "पहले यात्रा की गति निकालें, फिर नए समय से दूरी।", "ਪਹਿਲਾਂ ਸਫ਼ਰ ਦੀ ਰਫ਼ਤਾਰ ਕੱਢੋ, ਫਿਰ ਨਵੇਂ ਸਮੇਂ ਤੋਂ ਦੂਰੀ।"),
        L(c, `पहली यात्रा की गति = ${f(D)} ÷ ${f(T)} = ${f(v)} km/h।`, `ਪਹਿਲੇ ਸਫ਼ਰ ਦੀ ਰਫ਼ਤਾਰ = ${f(D)} ÷ ${f(T)} = ${f(v)} km/h।`),
        eq ? L(c, `उसी गति से ${f(t)} घंटे में दूरी = ${f(v)} × ${f(t)} = ${f(r)} km।`, `ਉਸੇ ਰਫ਼ਤਾਰ ਨਾਲ ${f(t)} ਘੰਟਿਆਂ ਵਿੱਚ ਦੂਰੀ = ${f(v)} × ${f(t)} = ${f(r)} km।`)
          : L(c, `दूसरी यात्रा ${f(vt)} km/h पर है (पहली गति पर नहीं), इसलिए दूरी = ${f(vt)} × ${f(t)} = ${f(r)} km।`, `ਦੂਜਾ ਸਫ਼ਰ ${f(vt)} km/h ਉੱਤੇ ਹੈ (ਪਹਿਲੀ ਰਫ਼ਤਾਰ ਉੱਤੇ ਨਹੀਂ), ਇਸ ਲਈ ਦੂਰੀ = ${f(vt)} × ${f(t)} = ${f(r)} km।`), A];
    }
    case "TSD-QL-018": {
      const D = g("knownDistance")!, T = g("knownTime")!; const D2 = g("targetDistance") ?? D; const v = div(D, T); const vt = g("targetSpeed") ?? v; const r = check(c, div(D2, vt));
      const eq = vt.n * v.d === v.n * vt.d;
      return [L(c, "पहले यात्रा की गति निकालें, फिर नई दूरी के लिए समय।", "ਪਹਿਲਾਂ ਸਫ਼ਰ ਦੀ ਰਫ਼ਤਾਰ ਕੱਢੋ, ਫਿਰ ਨਵੀਂ ਦੂਰੀ ਲਈ ਸਮਾਂ।"),
        L(c, `पहली यात्रा की गति = ${f(D)} ÷ ${f(T)} = ${f(v)} km/h।`, `ਪਹਿਲੇ ਸਫ਼ਰ ਦੀ ਰਫ਼ਤਾਰ = ${f(D)} ÷ ${f(T)} = ${f(v)} km/h।`),
        eq ? L(c, `उसी गति से ${f(D2)} km का समय = ${f(D2)} ÷ ${f(v)} = ${f(r)} घंटे।`, `ਉਸੇ ਰਫ਼ਤਾਰ ਨਾਲ ${f(D2)} km ਦਾ ਸਮਾਂ = ${f(D2)} ÷ ${f(v)} = ${f(r)} ਘੰਟੇ।`)
          : L(c, `नई यात्रा ${f(vt)} km/h पर है, इसलिए ${f(D2)} km का समय = ${f(D2)} ÷ ${f(vt)} = ${f(r)} घंटे।`, `ਨਵਾਂ ਸਫ਼ਰ ${f(vt)} km/h ਉੱਤੇ ਹੈ, ਇਸ ਲਈ ${f(D2)} km ਦਾ ਸਮਾਂ = ${f(D2)} ÷ ${f(vt)} = ${f(r)} ਘੰਟੇ।`), A];
    }
    case "TSD-QL-019": {
      const v = g("knownSpeed")!, T = g("knownTime")!, t = g("targetTime")!; const d = mul(v, T); const r = check(c, div(d, t));
      return [L(c, "दूरी दोनों यात्राओं में समान है; पहले उसे निकालें।", "ਦੂਰੀ ਦੋਵਾਂ ਸਫ਼ਰਾਂ ਵਿੱਚ ਇੱਕੋ ਹੈ; ਪਹਿਲਾਂ ਉਸਨੂੰ ਕੱਢੋ।"),
        L(c, `दूरी = ${f(v)} × ${f(T)} = ${f(d)} km।`, `ਦੂਰੀ = ${f(v)} × ${f(T)} = ${f(d)} km।`),
        L(c, `${f(t)} घंटे में पूरा करने की गति = ${f(d)} ÷ ${f(t)} = ${f(r)} km/h।`, `${f(t)} ਘੰਟਿਆਂ ਵਿੱਚ ਪੂਰਾ ਕਰਨ ਦੀ ਰਫ਼ਤਾਰ = ${f(d)} ÷ ${f(t)} = ${f(r)} km/h।`), A];
    }
    case "TSD-QL-028": {
      const d1 = g("knownDistanceKm")!, s1 = g("knownSpeedKmph")!, av = g("overallAverageKmph")!, s2 = g("unknownSpeedKmph")!;
      const t1 = div(d1, s1), c0 = mul(av, t1), cx = div(av, s2), lhs = sub(one, cx), rhs = sub(c0, d1); const r = check(c, div(rhs, lhs));
      return [L(c, "औसत गति = कुल दूरी ÷ कुल समय; इसी से अज्ञात दूरी निकालें।", "ਔਸਤ ਰਫ਼ਤਾਰ = ਕੁੱਲ ਦੂਰੀ ÷ ਕੁੱਲ ਸਮਾਂ; ਇਸੇ ਤੋਂ ਅਣਜਾਣ ਦੂਰੀ ਕੱਢੋ।"),
        L(c, `पहले भाग का समय = ${f(d1)} ÷ ${f(s1)} = ${f(t1)} घंटे।`, `ਪਹਿਲੇ ਹਿੱਸੇ ਦਾ ਸਮਾਂ = ${f(d1)} ÷ ${f(s1)} = ${f(t1)} ਘੰਟੇ।`),
        L(c, `दूसरी दूरी x km मानें। कुल दूरी = ${f(d1)} + x और कुल समय = ${f(t1)} + x ÷ ${f(s2)}।`, `ਦੂਜੀ ਦੂਰੀ x km ਮੰਨੋ। ਕੁੱਲ ਦੂਰੀ = ${f(d1)} + x ਅਤੇ ਕੁੱਲ ਸਮਾਂ = ${f(t1)} + x ÷ ${f(s2)}।`),
        L(c, `${f(d1)} + x = ${f(av)} × (${f(t1)} + x ÷ ${f(s2)}) = ${f(c0)} + (${f(cx)})x।`, `${f(d1)} + x = ${f(av)} × (${f(t1)} + x ÷ ${f(s2)}) = ${f(c0)} + (${f(cx)})x।`),
        L(c, `x के पद एक ओर लाने पर (${f(lhs)})x = ${f(c0)} − ${f(d1)} = ${f(rhs)}।`, `x ਦੇ ਪਦ ਇੱਕ ਪਾਸੇ ਲਿਆਉਣ ਉੱਤੇ (${f(lhs)})x = ${f(c0)} − ${f(d1)} = ${f(rhs)}।`),
        L(c, `x = ${f(rhs)} ÷ ${f(lhs)} = ${f(r)} km।`, `x = ${f(rhs)} ÷ ${f(lhs)} = ${f(r)} km।`), A];
    }
    case "TSD-QL-030": {
      const s = g("knownLegSpeedKmph")!, av = g("overallAverageKmph")!; const two = div(q(2n), av), invS = div(one, s), invX = sub(two, invS); const r = check(c, div(one, invX));
      return [L(c, "बराबर दूरी पर औसत गति = 2 ÷ (1/गति₁ + 1/गति₂); साधारण माध्य नहीं लें।", "ਬਰਾਬਰ ਦੂਰੀ ਉੱਤੇ ਔਸਤ ਰਫ਼ਤਾਰ = 2 ÷ (1/ਰਫ਼ਤਾਰ₁ + 1/ਰਫ਼ਤਾਰ₂); ਸਾਧਾਰਨ ਮੱਧ ਨਾ ਲਓ।"),
        L(c, `एक ओर की दूरी d km मानें। ज्ञात ओर का समय = d ÷ ${f(s)} और अज्ञात ओर का समय = d ÷ x।`, `ਇੱਕ ਪਾਸੇ ਦੀ ਦੂਰੀ d km ਮੰਨੋ। ਜਾਣੇ ਪਾਸੇ ਦਾ ਸਮਾਂ = d ÷ ${f(s)} ਅਤੇ ਅਣਜਾਣ ਪਾਸੇ ਦਾ ਸਮਾਂ = d ÷ x।`),
        L(c, `औसत = 2d ÷ (d ÷ ${f(s)} + d ÷ x) = ${f(av)}; d कट जाता है: 2 ÷ (1/${f(s)} + 1/x) = ${f(av)}।`, `ਔਸਤ = 2d ÷ (d ÷ ${f(s)} + d ÷ x) = ${f(av)}; d ਕੱਟ ਜਾਂਦਾ ਹੈ: 2 ÷ (1/${f(s)} + 1/x) = ${f(av)}।`),
        L(c, `1/${f(s)} + 1/x = 2 ÷ ${f(av)} = ${f(two)}।`, `1/${f(s)} + 1/x = 2 ÷ ${f(av)} = ${f(two)}।`),
        L(c, `1/x = ${f(two)} − ${f(invS)} = ${f(invX)}, इसलिए x = ${f(r)} km/h।`, `1/x = ${f(two)} − ${f(invS)} = ${f(invX)}, ਇਸ ਲਈ x = ${f(r)} km/h।`), A];
    }
    case "TSD-QL-031": {
      const o = g("outwardSpeedKmph")!, rt = g("returnSpeedKmph")!, T = g("totalTimeHours")!; const sum = add(div(one, o), div(one, rt)); const r = check(c, div(T, sum));
      return [L(c, "कुल समय = जाने का समय + लौटने का समय।", "ਕੁੱਲ ਸਮਾਂ = ਜਾਣ ਦਾ ਸਮਾਂ + ਮੁੜਨ ਦਾ ਸਮਾਂ।"),
        L(c, `एक ओर की दूरी d km मानें: जाने का समय = d ÷ ${f(o)} और लौटने का समय = d ÷ ${f(rt)}।`, `ਇੱਕ ਪਾਸੇ ਦੀ ਦੂਰੀ d km ਮੰਨੋ: ਜਾਣ ਦਾ ਸਮਾਂ = d ÷ ${f(o)} ਅਤੇ ਮੁੜਨ ਦਾ ਸਮਾਂ = d ÷ ${f(rt)}।`),
        L(c, `d × (1/${f(o)} + 1/${f(rt)}) = ${f(T)}, यानी d × ${f(sum)} = ${f(T)}।`, `d × (1/${f(o)} + 1/${f(rt)}) = ${f(T)}, ਯਾਨੀ d × ${f(sum)} = ${f(T)}।`),
        L(c, `d = ${f(T)} ÷ ${f(sum)} = ${f(r)} km।`, `d = ${f(T)} ÷ ${f(sum)} = ${f(r)} km।`), A];
    }
    case "TSD-QL-035": {
      const s1 = g("firstSpeedKmph")!, s2 = g("secondSpeedKmph")!, av = g("overallAverageKmph")!;
      if (i.ratioKind === "TIME") {
        const a = sub(s2, av), b = sub(av, s1); const [x, y] = ratio(a, b); if (!sameRatio(c.answer, x, y)) throw new Error("QL-035 time ratio");
        return [L(c, "औसत गति = कुल दूरी ÷ कुल समय; समय अलग-अलग लें।", "ਔਸਤ ਰਫ਼ਤਾਰ = ਕੁੱਲ ਦੂਰੀ ÷ ਕੁੱਲ ਸਮਾਂ; ਸਮੇਂ ਵੱਖ-ਵੱਖ ਲਓ।"),
          L(c, `${f(s1)} और ${f(s2)} km/h पर समय t₁ और t₂ मानें: (${f(s1)}t₁ + ${f(s2)}t₂) ÷ (t₁ + t₂) = ${f(av)}।`, `${f(s1)} ਅਤੇ ${f(s2)} km/h ਉੱਤੇ ਸਮਾਂ t₁ ਅਤੇ t₂ ਮੰਨੋ: (${f(s1)}t₁ + ${f(s2)}t₂) ÷ (t₁ + t₂) = ${f(av)}।`),
          L(c, `t₁ × (${f(av)} − ${f(s1)}) = t₂ × (${f(s2)} − ${f(av)}), यानी t₁ × ${f(b)} = t₂ × ${f(a)}।`, `t₁ × (${f(av)} − ${f(s1)}) = t₂ × (${f(s2)} − ${f(av)}), ਯਾਨੀ t₁ × ${f(b)} = t₂ × ${f(a)}।`),
          L(c, `t₁ : t₂ = ${f(a)} : ${f(b)} = ${x}:${y}।`, `t₁ : t₂ = ${f(a)} : ${f(b)} = ${x}:${y}।`), A];
      }
      const a = sub(div(one, av), div(one, s2)), b = sub(div(one, s1), div(one, av)); const [x, y] = ratio(a, b); if (!sameRatio(c.answer, x, y)) throw new Error("QL-035 distance ratio");
      return [L(c, "औसत गति = कुल दूरी ÷ कुल समय; समय = दूरी ÷ गति।", "ਔਸਤ ਰਫ਼ਤਾਰ = ਕੁੱਲ ਦੂਰੀ ÷ ਕੁੱਲ ਸਮਾਂ; ਸਮਾਂ = ਦੂਰੀ ÷ ਰਫ਼ਤਾਰ।"),
        L(c, `${f(s1)} और ${f(s2)} km/h पर दूरियाँ d₁ और d₂ मानें: d₁ ÷ ${f(s1)} + d₂ ÷ ${f(s2)} = (d₁ + d₂) ÷ ${f(av)}।`, `${f(s1)} ਅਤੇ ${f(s2)} km/h ਉੱਤੇ ਦੂਰੀਆਂ d₁ ਅਤੇ d₂ ਮੰਨੋ: d₁ ÷ ${f(s1)} + d₂ ÷ ${f(s2)} = (d₁ + d₂) ÷ ${f(av)}।`),
        L(c, `d₁ × (1/${f(s1)} − 1/${f(av)}) = d₂ × (1/${f(av)} − 1/${f(s2)}), यानी d₁ × ${f(b)} = d₂ × ${f(a)}।`, `d₁ × (1/${f(s1)} − 1/${f(av)}) = d₂ × (1/${f(av)} − 1/${f(s2)}), ਯਾਨੀ d₁ × ${f(b)} = d₂ × ${f(a)}।`),
        L(c, `d₁ : d₂ = ${f(a)} : ${f(b)} = ${x}:${y}।`, `d₁ : d₂ = ${f(a)} : ${f(b)} = ${x}:${y}।`), A];
    }
    default: throw new Error(`workedFromInput ${c.qlId}`);
  }
}
void colon;
