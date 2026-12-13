// RNK-001 exam layer v1: CP-007 (two groups in one ranked list).
import { RNK_PERSON_POOL_V2 } from "../foundation/rnk-object-pool-v2";
import type { Built } from "./built";
import { enOrd, hash, nm, ordObl, t, type Lang, type R } from "./lang";

interface Group {
  en: string;
  hi: string;
  pa: string;
  /** Oblique plural, used before "का", "में से", "ਦਾ", "ਵਿੱਚੋਂ". */
  hiO: string;
  paO: string;
  /** Feminine plural in Hindi and Punjabi ("कितनी", "ਕਿੰਨੀਆਂ"). */
  fem: boolean;
}
interface Pair {
  id: string;
  a: Group;
  b: Group;
  /** Who is in the list, e.g. "students". */
  list: { en: string; hi: string; pa: string };
}

const BOYS_GIRLS: Pair = {
  id: "boys-girls",
  a: { en: "boys", hi: "लड़के", pa: "ਮੁੰਡੇ", hiO: "लड़कों", paO: "ਮੁੰਡਿਆਂ", fem: false },
  b: { en: "girls", hi: "लड़कियाँ", pa: "ਕੁੜੀਆਂ", hiO: "लड़कियों", paO: "ਕੁੜੀਆਂ", fem: true },
  list: { en: "students", hi: "विद्यार्थियों", pa: "ਵਿਦਿਆਰਥੀਆਂ" },
};
const OTHER_PAIRS: readonly Pair[] = [
  {
    id: "science-arts",
    a: { en: "science students", hi: "विज्ञान वर्ग के विद्यार्थी", pa: "ਵਿਗਿਆਨ ਵਰਗ ਦੇ ਵਿਦਿਆਰਥੀ", hiO: "विज्ञान वर्ग के विद्यार्थियों", paO: "ਵਿਗਿਆਨ ਵਰਗ ਦੇ ਵਿਦਿਆਰਥੀਆਂ", fem: false },
    b: { en: "arts students", hi: "कला वर्ग के विद्यार्थी", pa: "ਕਲਾ ਵਰਗ ਦੇ ਵਿਦਿਆਰਥੀ", hiO: "कला वर्ग के विद्यार्थियों", paO: "ਕਲਾ ਵਰਗ ਦੇ ਵਿਦਿਆਰਥੀਆਂ", fem: false },
    list: { en: "students", hi: "विद्यार्थियों", pa: "ਵਿਦਿਆਰਥੀਆਂ" },
  },
  {
    id: "punjab-haryana",
    a: { en: "candidates from Punjab", hi: "पंजाब के उम्मीदवार", pa: "ਪੰਜਾਬ ਦੇ ਉਮੀਦਵਾਰ", hiO: "पंजाब के उम्मीदवारों", paO: "ਪੰਜਾਬ ਦੇ ਉਮੀਦਵਾਰਾਂ", fem: false },
    b: { en: "candidates from Haryana", hi: "हरियाणा के उम्मीदवार", pa: "ਹਰਿਆਣਾ ਦੇ ਉਮੀਦਵਾਰ", hiO: "हरियाणा के उम्मीदवारों", paO: "ਹਰਿਆਣਾ ਦੇ ਉਮੀਦਵਾਰਾਂ", fem: false },
    list: { en: "candidates", hi: "उम्मीदवारों", pa: "ਉਮੀਦਵਾਰਾਂ" },
  },
  {
    id: "urban-rural",
    a: { en: "candidates from towns", hi: "शहरी उम्मीदवार", pa: "ਸ਼ਹਿਰੀ ਉਮੀਦਵਾਰ", hiO: "शहरी उम्मीदवारों", paO: "ਸ਼ਹਿਰੀ ਉਮੀਦਵਾਰਾਂ", fem: false },
    b: { en: "candidates from villages", hi: "ग्रामीण उम्मीदवार", pa: "ਪੇਂਡੂ ਉਮੀਦਵਾਰ", hiO: "ग्रामीण उम्मीदवारों", paO: "ਪੇਂਡੂ ਉਮੀਦਵਾਰਾਂ", fem: false },
    list: { en: "candidates", hi: "उम्मीदवारों", pa: "ਉਮੀਦਵਾਰਾਂ" },
  },
  {
    id: "first-second-year",
    a: { en: "first-year students", hi: "प्रथम वर्ष के विद्यार्थी", pa: "ਪਹਿਲੇ ਸਾਲ ਦੇ ਵਿਦਿਆਰਥੀ", hiO: "प्रथम वर्ष के विद्यार्थियों", paO: "ਪਹਿਲੇ ਸਾਲ ਦੇ ਵਿਦਿਆਰਥੀਆਂ", fem: false },
    b: { en: "second-year students", hi: "द्वितीय वर्ष के विद्यार्थी", pa: "ਦੂਜੇ ਸਾਲ ਦੇ ਵਿਦਿਆਰਥੀ", hiO: "द्वितीय वर्ष के विद्यार्थियों", paO: "ਦੂਜੇ ਸਾਲ ਦੇ ਵਿਦਿਆਰਥੀਆਂ", fem: false },
    list: { en: "students", hi: "विद्यार्थियों", pa: "ਵਿਦਿਆਰਥੀਆਂ" },
  },
  {
    id: "morning-evening-shift",
    a: { en: "morning-shift trainees", hi: "सुबह की पाली के प्रशिक्षु", pa: "ਸਵੇਰ ਦੀ ਪਾਰੀ ਦੇ ਸਿਖਿਆਰਥੀ", hiO: "सुबह की पाली के प्रशिक्षुओं", paO: "ਸਵੇਰ ਦੀ ਪਾਰੀ ਦੇ ਸਿਖਿਆਰਥੀਆਂ", fem: false },
    b: { en: "evening-shift trainees", hi: "शाम की पाली के प्रशिक्षु", pa: "ਸ਼ਾਮ ਦੀ ਪਾਰੀ ਦੇ ਸਿਖਿਆਰਥੀ", hiO: "शाम की पाली के प्रशिक्षुओं", paO: "ਸ਼ਾਮ ਦੀ ਪਾਰੀ ਦੇ ਸਿਖਿਆਰਥੀਆਂ", fem: false },
    list: { en: "trainees", hi: "प्रशिक्षुओं", pa: "ਸਿਖਿਆਰਥੀਆਂ" },
  },
];

const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));

type Cat = "A" | "B";
type Way = "AHEAD" | "AFTER";

/** The four counts around the target, worked out only from what the question prints. */
export function solveCp007Counts(total: number, ra: number, rb: number, rank: number, target: Cat, ev: { category: Cat; side: Way; count: number }) {
  const tot = { A: (total * ra) / (ra + rb), B: (total * rb) / (ra + rb) };
  if (!Number.isInteger(tot.A) || !Number.isInteger(tot.B)) throw new Error("CP-007: the ratio does not split the total");
  const side = { AHEAD: rank - 1, AFTER: total - rank };
  const other: Cat = ev.category === "A" ? "B" : "A";
  const known: Record<string, number> = { [`${ev.category}:${ev.side}`]: ev.count, [`${other}:${ev.side}`]: side[ev.side] - ev.count };
  const flip: Way = ev.side === "AHEAD" ? "AFTER" : "AHEAD";
  for (const c of ["A", "B"] as const) known[`${c}:${flip}`] = tot[c] - known[`${c}:${ev.side}`] - (c === target ? 1 : 0);
  for (const v of Object.values(known)) if (v < 0) throw new Error("CP-007: a count came out negative");
  return { tot, side, known };
}

export function solveCp007(src: R, lang: Lang): Built {
  const st = src.state;
  const meta = src.reviewMetadata ?? {};
  const total: number = st.total;
  const d = gcd(st.categoryATotal, st.categoryBTotal);
  const ra = st.categoryATotal / d;
  const rb = st.categoryBTotal / d;
  const rank: number = st.targetRankFromTop;
  const target: Cat = st.targetCategory;
  const ev = src.evidence as { category: Cat; side: Way; count: number };
  const fromMode: Record<string, [boolean, Way]> = {
    TARGET_CATEGORY_AFTER: [true, "AFTER"],
    OTHER_CATEGORY_AFTER: [false, "AFTER"],
    TARGET_CATEGORY_AHEAD_FROM_OTHER_AFTER: [true, "AHEAD"],
    OTHER_CATEGORY_AHEAD_FROM_TARGET_AFTER: [false, "AHEAD"],
  };
  const m = fromMode[src.mode];
  if (!m) throw new Error(`CP-007: unknown mode ${src.mode}`);
  const askCat: Cat = m[0] ? target : target === "A" ? "B" : "A";
  const askWay: Way = m[1];

  // Groups: keep boys and girls; give every other split a natural pair of groups.
  const h = hash(`${src.seed}:${src.stem}`);
  const pair = meta.partitionId === "boys-girls" ? BOYS_GIRLS : OTHER_PAIRS[h % OTHER_PAIRS.length];
  const grp = (c: Cat) => (c === "A" ? pair.a : pair.b);

  // The person: for boys and girls the name must match the group.
  let name: string = meta.targetName ?? "";
  if (pair === BOYS_GIRLS) {
    const want = target === "A" ? "M" : "F";
    const pool = RNK_PERSON_POOL_V2.filter((p) => p.gender === want);
    if (!pool.some((p) => p.names.en === name)) name = pool[h % pool.length].names.en;
  }
  const n = nm(lang, name);
  const l = (en: string, hi: string, pa: string) => t(lang, en, hi, pa);
  const gn = (c: Cat) => t(lang, grp(c).en, grp(c).hi, grp(c).pa);
  const howMany = (c: Cat) => (grp(c).fem ? l("How many", "कितनी", "ਕਿੰਨੀਆਂ") : l("How many", "कितने", "ਕਿੰਨੇ"));
  const way = (w: Way) => (w === "AHEAD" ? l("above", "ऊपर", "ਉੱਪਰ") : l("below", "नीचे", "ਹੇਠਾਂ"));
  const rel = (w: Way) => (w === "AHEAD" ? l(`above ${n}`, `${n} से ऊपर`, `${n} ਤੋਂ ਉੱਪਰ`) : l(`below ${n}`, `${n} से नीचे`, `${n} ਤੋਂ ਹੇਠਾਂ`));
  const isWord = (c: Cat, count: number) =>
    count === 1 ? l("is", "है", "ਹੈ") : l("are", "हैं", "ਹਨ");
  const oneOf = (c: Cat) => {
    const gr = grp(c);
    if (pair === BOYS_GIRLS) return l(c === "A" ? "a boy" : "a girl", c === "A" ? "लड़का" : "लड़की", c === "A" ? "ਮੁੰਡਾ" : "ਕੁੜੀ");
    return l(`one of the ${gr.en}`, `${gr.hiO} में से एक`, `${gr.paO} ਵਿੱਚੋਂ ਇੱਕ`);
  };
  const r = lang === "en" ? enOrd(rank) : ordObl(lang, rank);

  const stem = [
    l(
      `In a merit list of ${total} ${pair.list.en}, the ratio of ${pair.a.en} to ${pair.b.en} is ${ra} : ${rb}.`,
      `${total} ${pair.list.hi} की योग्यता सूची में ${pair.a.hiO} और ${pair.b.hiO} का अनुपात ${ra} : ${rb} है।`,
      `${total} ${pair.list.pa} ਦੀ ਯੋਗਤਾ ਸੂਚੀ ਵਿੱਚ ${pair.a.paO} ਅਤੇ ${pair.b.paO} ਦਾ ਅਨੁਪਾਤ ${ra} : ${rb} ਹੈ।`,
    ),
    l(
      `${n} is ${oneOf(target)} and is ${r} from the top.`,
      `${n} ${oneOf(target)} है और ऊपर से ${r} स्थान पर है।`,
      `${n} ${oneOf(target)} ਹੈ ਅਤੇ ਉੱਪਰੋਂ ${r} ਸਥਾਨ 'ਤੇ ਹੈ।`,
    ),
    l(
      `Exactly ${ev.count} of the ${grp(ev.category).en} ${isWord(ev.category, ev.count)} ranked ${rel(ev.side)}.`,
      `${grp(ev.category).hiO} में से ठीक ${ev.count} ${rel(ev.side)} ${isWord(ev.category, ev.count)}।`,
      `${grp(ev.category).paO} ਵਿੱਚੋਂ ਬਿਲਕੁਲ ${ev.count} ${rel(ev.side)} ${isWord(ev.category, ev.count)}।`,
    ),
    l(
      `How many ${grp(askCat).en} are ranked ${rel(askWay)}?`,
      `${rel(askWay)} ${howMany(askCat)} ${grp(askCat).hi} हैं?`,
      `${rel(askWay)} ${howMany(askCat)} ${grp(askCat).pa} ਹਨ?`,
    ),
  ].join(" ");

  const { tot, side, known } = solveCp007Counts(total, ra, rb, rank, target, ev);
  const answer = known[`${askCat}:${askWay}`];
  const other: Cat = ev.category === "A" ? "B" : "A";
  const flip: Way = ev.side === "AHEAD" ? "AFTER" : "AHEAD";
  const parts = ra + rb;

  const steps: string[] = [
    l(
      `The ratio ${ra} : ${rb} has ${parts} parts, so ${pair.a.en} = ${total} × ${ra} ÷ ${parts} = ${tot.A} and ${pair.b.en} = ${total} × ${rb} ÷ ${parts} = ${tot.B}.`,
      `अनुपात ${ra} : ${rb} में कुल ${parts} भाग हैं, इसलिए ${pair.a.hi} = ${total} × ${ra} ÷ ${parts} = ${tot.A} और ${pair.b.hi} = ${total} × ${rb} ÷ ${parts} = ${tot.B}।`,
      `ਅਨੁਪਾਤ ${ra} : ${rb} ਵਿੱਚ ਕੁੱਲ ${parts} ਹਿੱਸੇ ਹਨ, ਇਸ ਲਈ ${pair.a.pa} = ${total} × ${ra} ÷ ${parts} = ${tot.A} ਅਤੇ ${pair.b.pa} = ${total} × ${rb} ÷ ${parts} = ${tot.B}।`,
    ),
    l(
      `${n} is ${r} from the top, so ${rank} − 1 = ${side.AHEAD} people are above ${n} and ${total} − ${rank} = ${side.AFTER} are below.`,
      `${n} ऊपर से ${r} स्थान पर है, इसलिए ${n} से ऊपर ${rank} − 1 = ${side.AHEAD} व्यक्ति हैं और नीचे ${total} − ${rank} = ${side.AFTER} व्यक्ति हैं।`,
      `${n} ਉੱਪਰੋਂ ${r} ਸਥਾਨ 'ਤੇ ਹੈ, ਇਸ ਲਈ ${n} ਤੋਂ ਉੱਪਰ ${rank} − 1 = ${side.AHEAD} ਵਿਅਕਤੀ ਹਨ ਅਤੇ ਹੇਠਾਂ ${total} − ${rank} = ${side.AFTER} ਵਿਅਕਤੀ ਹਨ।`,
    ),
  ];
  const sameSideOther = known[`${other}:${ev.side}`];
  if (askWay === ev.side) {
    steps.push(
      l(
        `Of the ${side[ev.side]} people ${way(ev.side)} ${n}, ${ev.count} are ${grp(ev.category).en}, so ${side[ev.side]} − ${ev.count} = ${sameSideOther} are ${grp(other).en}.`,
        `${n} से ${way(ev.side)} के ${side[ev.side]} व्यक्तियों में ${ev.count} ${grp(ev.category).hi} हैं, इसलिए ${side[ev.side]} − ${ev.count} = ${sameSideOther} ${grp(other).hi} हैं।`,
        `${n} ਤੋਂ ${way(ev.side)} ਦੇ ${side[ev.side]} ਵਿਅਕਤੀਆਂ ਵਿੱਚ ${ev.count} ${grp(ev.category).pa} ਹਨ, ਇਸ ਲਈ ${side[ev.side]} − ${ev.count} = ${sameSideOther} ${grp(other).pa} ਹਨ।`,
      ),
    );
  } else {
    const c = askCat;
    const onEv = known[`${c}:${ev.side}`];
    if (c !== ev.category) {
      steps.push(
        l(
          `Of the ${side[ev.side]} people ${way(ev.side)} ${n}, ${ev.count} are ${grp(ev.category).en}, so ${side[ev.side]} − ${ev.count} = ${onEv} are ${grp(c).en}.`,
          `${n} से ${way(ev.side)} के ${side[ev.side]} व्यक्तियों में ${ev.count} ${grp(ev.category).hi} हैं, इसलिए ${side[ev.side]} − ${ev.count} = ${onEv} ${grp(c).hi} हैं।`,
          `${n} ਤੋਂ ${way(ev.side)} ਦੇ ${side[ev.side]} ਵਿਅਕਤੀਆਂ ਵਿੱਚ ${ev.count} ${grp(ev.category).pa} ਹਨ, ਇਸ ਲਈ ${side[ev.side]} − ${ev.count} = ${onEv} ${grp(c).pa} ਹਨ।`,
        ),
      );
    }
    const self = c === target;
    steps.push(
      self
        ? l(
            `There are ${tot[c]} ${gn(c)} in all. Leaving out the ${onEv} ${way(ev.side)} ${n} and ${n} as well: ${tot[c]} − ${onEv} − 1 = ${answer} are ${way(flip)} ${n}.`,
            `कुल ${tot[c]} ${gn(c)} हैं। इनमें से ${n} से ${way(ev.side)} वाले ${onEv} और स्वयं ${n} को हटाने पर: ${tot[c]} − ${onEv} − 1 = ${answer}, ये ${n} से ${way(flip)} हैं।`,
            `ਕੁੱਲ ${tot[c]} ${gn(c)} ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${n} ਤੋਂ ${way(ev.side)} ਵਾਲੇ ${onEv} ਅਤੇ ਖ਼ੁਦ ${n} ਨੂੰ ਹਟਾਉਣ 'ਤੇ: ${tot[c]} − ${onEv} − 1 = ${answer}, ਇਹ ${n} ਤੋਂ ${way(flip)} ਹਨ।`,
          )
        : l(
            `There are ${tot[c]} ${gn(c)} in all. Leaving out the ${onEv} ${way(ev.side)} ${n}: ${tot[c]} − ${onEv} = ${answer} are ${way(flip)} ${n}.`,
            `कुल ${tot[c]} ${gn(c)} हैं। इनमें से ${n} से ${way(ev.side)} वाले ${onEv} को हटाने पर: ${tot[c]} − ${onEv} = ${answer}, ये ${n} से ${way(flip)} हैं।`,
            `ਕੁੱਲ ${tot[c]} ${gn(c)} ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${n} ਤੋਂ ${way(ev.side)} ਵਾਲੇ ${onEv} ਨੂੰ ਹਟਾਉਣ 'ਤੇ: ${tot[c]} − ${onEv} = ${answer}, ਇਹ ${n} ਤੋਂ ${way(flip)} ਹਨ।`,
          ),
    );
  }
  const options = (src.options as number[]).map(String);
  return { stem, options, optionKeys: options, key: String(answer), steps };
}
