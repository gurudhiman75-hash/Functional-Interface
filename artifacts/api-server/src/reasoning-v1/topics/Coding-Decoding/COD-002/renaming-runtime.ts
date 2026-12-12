/**
 * COD-CP-012 — renaming (substitution) coding, exam-gap checkpoint.
 *
 * "In a certain language, white is called blue, blue is called red, … What is
 * the colour of blood?" The learner must first recall the ordinary colour and
 * then look up what that colour is called in the made-up language. Every fact
 * (thing -> ordinary colour) is a plain-knowledge fact; the renaming is a
 * random cycle over six of the seven colours, so the lookup is always unique.
 */
import type { MatrixLang, MatrixQuestion } from "./matrix-coding-runtime";

export const COD_002_RENAMING_CHECKPOINT_ID = "COD-CP-012" as const;
export const COD_002_RENAMING_QL_IDS = ["COD-QL-208", "COD-QL-209", "COD-QL-210"] as const;

type L3 = Readonly<Record<MatrixLang, string>>;
const t = (l: MatrixLang, v: L3) => v[l];

const COLOURS: Record<string, L3> = {
  red: { en: "red", hi: "लाल", pa: "ਲਾਲ" },
  blue: { en: "blue", hi: "नीला", pa: "ਨੀਲਾ" },
  green: { en: "green", hi: "हरा", pa: "ਹਰਾ" },
  white: { en: "white", hi: "सफ़ेद", pa: "ਚਿੱਟਾ" },
  black: { en: "black", hi: "काला", pa: "ਕਾਲਾ" },
  yellow: { en: "yellow", hi: "पीला", pa: "ਪੀਲਾ" },
  orange: { en: "orange", hi: "नारंगी", pa: "ਸੰਤਰੀ" },
};
const THINGS: { colour: keyof typeof COLOURS; name: L3 }[] = [
  { colour: "red", name: { en: "blood", hi: "खून", pa: "ਖੂਨ" } },
  { colour: "blue", name: { en: "the clear sky", hi: "साफ़ आसमान", pa: "ਸਾਫ਼ ਅਸਮਾਨ" } },
  { colour: "green", name: { en: "grass", hi: "घास", pa: "ਘਾਹ" } },
  { colour: "white", name: { en: "milk", hi: "दूध", pa: "ਦੁੱਧ" } },
  { colour: "black", name: { en: "coal", hi: "कोयला", pa: "ਕੋਲਾ" } },
  { colour: "yellow", name: { en: "a ripe banana", hi: "पका केला", pa: "ਪੱਕਾ ਕੇਲਾ" } },
  { colour: "orange", name: { en: "a carrot", hi: "गाजर", pa: "ਗਾਜਰ" } },
];

function rng(seed: number) {
  let s = (seed ^ 0x85ebca6b) >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function shuffle<T>(a: readonly T[], next: () => number): T[] {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export function generateRenamingQuestion(
  qlId: (typeof COD_002_RENAMING_QL_IDS)[number],
  l: MatrixLang,
  seed: number,
): MatrixQuestion {
  const next = rng(seed * 17 + Number(qlId.slice(-3)));
  const things = shuffle(THINGS, next);
  const asked = qlId === "COD-QL-210" ? things.slice(0, 2) : things.slice(0, 1);
  // six colours in the cycle; make sure every asked thing's colour is inside it
  const need = asked.map((x) => x.colour as string);
  const rest = shuffle(Object.keys(COLOURS).filter((c) => !need.includes(c)), next);
  const six = shuffle([...need, ...rest].slice(0, 6), next);
  const called = new Map<string, string>(); // ordinary colour -> what it is called
  six.forEach((c, i) => called.set(c, six[(i + 1) % 6]!));
  const nm = (c: string) => COLOURS[c]![l];
  const chain = six.map((c) => t(l, {
    en: `${nm(c)} is called ${nm(called.get(c)!)}`,
    hi: `${nm(c)} को ${nm(called.get(c)!)} कहा जाता है`,
    pa: `${nm(c)} ਨੂੰ ${nm(called.get(c)!)} ਕਿਹਾ ਜਾਂਦਾ ਹੈ`,
  })).join(", ");
  const intro = t(l, {
    en: `In a certain language, ${chain}.`,
    hi: `एक विशेष भाषा में ${chain}।`,
    pa: `ਇੱਕ ਖਾਸ ਭਾਸ਼ਾ ਵਿੱਚ ${chain}।`,
  });
  const colourOf = (x: (typeof THINGS)[number]) => x.colour as string;
  const pick = (answer: string, traps: string[], fill: string[]) => {
    const set = [answer];
    for (const x of [...traps, ...fill]) if (!set.includes(x) && set.length < 4) set.push(x);
    const options = shuffle(set, next);
    return { options, correctIndex: options.indexOf(answer) };
  };
  const base = { checkpointId: COD_002_RENAMING_CHECKPOINT_ID, locale: l } as const;

  if (qlId === "COD-QL-208") {
    const th = asked[0]!;
    const real = colourOf(th);
    const ans = called.get(real)!;
    const inverse = six.find((c) => called.get(c) === real)!;
    const { options, correctIndex } = pick(ans, [real, inverse], six);
    const o = options.map((c) => nm(c));
    return {
      ...base, qlId, difficulty: "EASY", ruleId: "RENAMING_FORWARD", options: o, correctIndex,
      stem: `${intro} ${t(l, { en: `What is the colour of ${th.name.en}, in this language?`, hi: `इस भाषा में ${th.name.hi} का रंग क्या कहलाएगा?`, pa: `ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ${th.name.pa} ਦਾ ਰੰਗ ਕੀ ਕਹਾਏਗਾ?` })}`,
      explanation: [
        t(l, { en: `Step 1: the ordinary colour of ${th.name.en} is ${nm(real)}.`, hi: `चरण 1: ${th.name.hi} का सामान्य रंग ${nm(real)} है।`, pa: `ਕਦਮ 1: ${th.name.pa} ਦਾ ਆਮ ਰੰਗ ${nm(real)} ਹੈ।` }),
        t(l, { en: `Step 2: in this language ${nm(real)} is called ${nm(ans)}.`, hi: `चरण 2: इस भाषा में ${nm(real)} को ${nm(ans)} कहा जाता है।`, pa: `ਕਦਮ 2: ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ${nm(real)} ਨੂੰ ${nm(ans)} ਕਿਹਾ ਜਾਂਦਾ ਹੈ।` }),
        t(l, { en: `So the answer is ${nm(ans)}.`, hi: `इसलिए उत्तर ${nm(ans)} है।`, pa: `ਇਸ ਲਈ ਉੱਤਰ ${nm(ans)} ਹੈ।` }),
      ].join("\n"),
      structuredPrompt: { taskKind: "RENAMING_FORWARD", thing: th.name.en, cycle: six, called: [...called] },
    };
  }

  if (qlId === "COD-QL-209") {
    // reverse: which thing would be described with the given word?
    const th = asked[0]!;
    const real = colourOf(th);
    const word = called.get(real)!;
    const others = shuffle(THINGS.filter((x) => colourOf(x) !== real && six.includes(colourOf(x))), next);
    const pool = [th.name, ...others.slice(0, 3).map((x) => x.name)];
    const options = shuffle(pool, next).map((n) => n[l]);
    return {
      ...base, qlId, difficulty: "MEDIUM", ruleId: "RENAMING_REVERSE", options, correctIndex: options.indexOf(th.name[l]),
      stem: `${intro} ${t(l, { en: `Which of the following has the colour that this language calls ‘${nm(word)}’?`, hi: `निम्न में से किसका रंग इस भाषा में ‘${nm(word)}’ कहलाता है?`, pa: `ਹੇਠਾਂ ਦਿੱਤਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਦਾ ਰੰਗ ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ‘${nm(word)}’ ਕਹਾਉਂਦਾ ਹੈ?` })}`,
      explanation: [
        t(l, { en: `Step 1: find which ordinary colour is called ${nm(word)}: ${nm(real)} is called ${nm(word)}.`, hi: `चरण 1: देखें कि कौन-सा सामान्य रंग ${nm(word)} कहलाता है: ${nm(real)} को ${nm(word)} कहा जाता है।`, pa: `ਕਦਮ 1: ਵੇਖੋ ਕਿ ਕਿਹੜਾ ਆਮ ਰੰਗ ${nm(word)} ਕਹਾਉਂਦਾ ਹੈ: ${nm(real)} ਨੂੰ ${nm(word)} ਕਿਹਾ ਜਾਂਦਾ ਹੈ।` }),
        t(l, { en: `Step 2: the thing whose ordinary colour is ${nm(real)} is ${th.name.en}.`, hi: `चरण 2: जिसका सामान्य रंग ${nm(real)} है वह ${th.name.hi} है।`, pa: `ਕਦਮ 2: ਜਿਸਦਾ ਆਮ ਰੰਗ ${nm(real)} ਹੈ ਉਹ ${th.name.pa} ਹੈ।` }),
        t(l, { en: `So the answer is ${th.name.en}.`, hi: `इसलिए उत्तर ${th.name.hi} है।`, pa: `ਇਸ ਲਈ ਉੱਤਰ ${th.name.pa} ਹੈ।` }),
      ].join("\n"),
      structuredPrompt: { taskKind: "RENAMING_REVERSE", word, thing: th.name.en, cycle: six, called: [...called] },
    };
  }

  // QL-210: two things, answer is an ordered pair
  const [a, b] = asked as [(typeof THINGS)[number], (typeof THINGS)[number]];
  const ra = called.get(colourOf(a))!;
  const rb = called.get(colourOf(b))!;
  const pairText = (x: string, y: string) => `${nm(x)}, ${nm(y)}`;
  const correct = pairText(ra, rb);
  const cands = [correct, pairText(rb, ra), pairText(colourOf(a), colourOf(b)), pairText(ra, ra === rb ? six[0]! : colourOf(b))];
  const uniq = Array.from(new Set(cands));
  for (const c of six) { if (uniq.length >= 4) break; const cand = pairText(ra, c); if (!uniq.includes(cand)) uniq.push(cand); }
  const options = shuffle(uniq.slice(0, 4), next);
  return {
    ...base, qlId, difficulty: "HARD", ruleId: "RENAMING_PAIR", options, correctIndex: options.indexOf(correct),
    stem: `${intro} ${t(l, { en: `In this language, what will be the colours of ${a.name.en} and ${b.name.en} respectively?`, hi: `इस भाषा में ${a.name.hi} और ${b.name.hi} के रंग क्रमशः क्या कहलाएँगे?`, pa: `ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ${a.name.pa} ਅਤੇ ${b.name.pa} ਦੇ ਰੰਗ ਕ੍ਰਮਵਾਰ ਕੀ ਕਹਾਉਣਗੇ?` })}`,
    explanation: [
      t(l, { en: `${a.name.en}: ordinary colour ${nm(colourOf(a))}, called ${nm(ra)}.`, hi: `${a.name.hi}: सामान्य रंग ${nm(colourOf(a))}, कहलाता है ${nm(ra)}।`, pa: `${a.name.pa}: ਆਮ ਰੰਗ ${nm(colourOf(a))}, ਕਹਾਉਂਦਾ ਹੈ ${nm(ra)}।` }),
      t(l, { en: `${b.name.en}: ordinary colour ${nm(colourOf(b))}, called ${nm(rb)}.`, hi: `${b.name.hi}: सामान्य रंग ${nm(colourOf(b))}, कहलाता है ${nm(rb)}।`, pa: `${b.name.pa}: ਆਮ ਰੰਗ ${nm(colourOf(b))}, ਕਹਾਉਂਦਾ ਹੈ ${nm(rb)}।` }),
      t(l, { en: `In that order: ${correct}.`, hi: `इसी क्रम में: ${correct}।`, pa: `ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ: ${correct}।` }),
    ].join("\n"),
    structuredPrompt: { taskKind: "RENAMING_PAIR", things: [a.name.en, b.name.en], cycle: six, called: [...called] },
  };
}
