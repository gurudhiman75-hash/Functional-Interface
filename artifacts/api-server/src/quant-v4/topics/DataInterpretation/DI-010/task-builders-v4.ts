import { pick, ratioDisplay, seededRandom } from "../DI-001/exact";
import {
  cumulativeOf,
  exactMean,
  exactPercent,
  gcd,
  groupedContext,
  howMany,
  interval,
  joinList,
  ordinal,
  totalOf,
  uniqueModalIndex,
  type GroupedLang,
} from "../grouped-data-v1";
import type { Di010Class, Di010Difficulty, Di010Explanation, Di010Stimulus, Di010TaskKind } from "./types";

export type Di010Candidate = Readonly<{
  text: string;
  misconceptionId: string;
  derivation: string;
}>;

export type Di010Draft = Readonly<{
  kind: Di010TaskKind;
  difficulty: Di010Difficulty;
  stem: string;
  answer: string;
  candidates: readonly Di010Candidate[];
  explanation: Di010Explanation;
  evidence: Readonly<Record<string, number | string>>;
}>;

type L = GroupedLang;
type Tri = Readonly<Record<L, string>>;

const tr = (lang: L, text: Tri) => text[lang];
const end = (lang: L) => (lang === "en" ? "." : "।");
const cap = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

/** Learner-facing number, with a true minus sign for negatives. */
const num = (value: number) => (value < 0 ? `−${Math.abs(value)}` : String(value));
const point = (x: number, y: number) => `(${num(x)}, ${num(y)})`;

function oblique(lang: L, phrase: string, unit: string, unitOblique: string) {
  if (lang === "en" || !phrase.endsWith(unit)) return phrase;
  return phrase.slice(0, phrase.length - unit.length) + unitOblique;
}

function variant(seed: string, kind: Di010TaskKind, count: number) {
  return Math.floor(seededRandom(`${seed}:${kind}:surface`)() * count) % count;
}

function sum(values: readonly number[]) {
  return values.reduce((total, value) => total + value, 0);
}

function plusChain(values: readonly number[]) {
  return values.join(" + ");
}

function frequencyWord(lang: L) {
  return tr(lang, { en: "Frequency", hi: "आवृत्ति", pa: "ਬਾਰੰਬਾਰਤਾ" });
}

function classWord(lang: L) {
  return tr(lang, { en: "Class", hi: "वर्ग", pa: "ਵਰਗ" });
}

function nearbyNumbers(answer: number, step: number, id: string): Di010Candidate[] {
  return [1, -1, 2, -2, 3, -3, 4]
    .map((shift) => answer + shift * step)
    .filter((value) => value > 0)
    .map((value, index) => ({ text: String(value), misconceptionId: `${id}_${index}`, derivation: "A nearby value from a small reading or arithmetic slip." }));
}

function nearbyPercents(answer: number, id: string): Di010Candidate[] {
  return [5, -5, 10, -10, 15, 20]
    .map((shift) => answer + shift)
    .filter((value) => value > 0 && value < 100)
    .map((value, index) => ({ text: `${value}%`, misconceptionId: `${id}_${index}`, derivation: "A nearby percentage from a small reading slip." }));
}

function classCandidates(classes: readonly Di010Class[], correctIndex: number): Di010Candidate[] {
  return classes
    .map((item, index) => ({ item, index }))
    .filter(({ index }) => index !== correctIndex)
    .sort((a, b) => Math.abs(a.index - correctIndex) - Math.abs(b.index - correctIndex) || a.index - b.index)
    .map(({ item, index }) => ({ text: interval(item), misconceptionId: `OTHER_CLASS_${index}`, derivation: `Picks the class ${interval(item)} by a reading or counting slip.` }));
}

function unitClause(lang: L, valueUnit: string) {
  if (!valueUnit) return "";
  if (lang === "en") return `, in ${valueUnit}`;
  if (lang === "hi") return ` (${valueUnit} में)`;
  return ` (${valueUnit} ਵਿੱਚ)`;
}

function pointLine(lang: L, item: Di010Class) {
  const iv = interval(item);
  return tr(lang, {
    en: `The point above the class mark ${item.classMark} (class ${iv}) is at ${item.frequency} on the vertical scale.`,
    hi: `वर्ग-चिह्न ${item.classMark} (वर्ग ${iv}) के ऊपर का बिंदु खड़े पैमाने पर ${item.frequency} पर है।`,
    pa: `ਵਰਗ-ਚਿੰਨ੍ਹ ${item.classMark} (ਵਰਗ ${iv}) ਦੇ ਉੱਤੇ ਵਾਲਾ ਬਿੰਦੂ ਖੜ੍ਹਵੇਂ ਪੈਮਾਨੇ ਉੱਤੇ ${item.frequency} ਉੱਤੇ ਹੈ।`,
  });
}

type Ctx = ReturnType<typeof setup>;

function setup(stimulus: Di010Stimulus, lang: L) {
  const context = groupedContext(stimulus.contextId);
  return {
    lang,
    context,
    words: context.words[lang],
    classes: stimulus.classes,
    h: stimulus.classWidth,
    total: totalOf(stimulus.classes),
    cumulative: cumulativeOf(stimulus.classes),
    km: howMany(lang, context),
  };
}

// ---------------------------------------------------------------------------
// Easy
// ---------------------------------------------------------------------------

function constructionDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, classes } = c;
  const example = classes[Math.floor(classes.length / 2)]!;
  const iv = interval(example);
  const v = variant(seed, "CONSTRUCTION_PROPERTY", 2);
  const stems: Record<L, string[]> = {
    en: ["In a frequency polygon, the frequency of each class is plotted against which of the following?", "In this frequency polygon, what does the horizontal position of each point show?"],
    hi: ["आवृत्ति बहुभुज में हर वर्ग की आवृत्ति निम्नलिखित में से किसके सापेक्ष अंकित की जाती है?", "इस आवृत्ति बहुभुज में हर बिंदु की क्षैतिज स्थिति क्या दर्शाती है?"],
    pa: ["ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਵਿੱਚ ਹਰ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਦੇ ਸਾਹਮਣੇ ਅੰਕਿਤ ਕੀਤੀ ਜਾਂਦੀ ਹੈ?", "ਇਸ ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਵਿੱਚ ਹਰ ਬਿੰਦੂ ਦੀ ਖਿਤਿਜੀ ਸਥਿਤੀ ਕੀ ਦਰਸਾਉਂਦੀ ਹੈ?"],
  };
  const answer = tr(lang, { en: "Class mark (middle of the class)", hi: "वर्ग-चिह्न (वर्ग का मध्य-मान)", pa: "ਵਰਗ-ਚਿੰਨ੍ਹ (ਵਰਗ ਦਾ ਵਿਚਕਾਰਲਾ ਅੰਕ)" });
  return {
    kind: "CONSTRUCTION_PROPERTY",
    difficulty: "Easy",
    stem: stems[lang][v]!,
    answer,
    candidates: [
      { text: tr(lang, { en: "Lower limit of the class", hi: "वर्ग की निम्न सीमा", pa: "ਵਰਗ ਦੀ ਹੇਠਲੀ ਸੀਮਾ" }), misconceptionId: "USE_LOWER_LIMIT", derivation: "Plots each frequency at the start of the class." },
      { text: tr(lang, { en: "Upper limit of the class", hi: "वर्ग की उच्च सीमा", pa: "ਵਰਗ ਦੀ ਉਪਰਲੀ ਸੀਮਾ" }), misconceptionId: "USE_UPPER_LIMIT", derivation: "Plots each frequency at the end of the class, as for a cumulative frequency curve." },
      { text: tr(lang, { en: "Width of the class", hi: "वर्ग की चौड़ाई", pa: "ਵਰਗ ਦੀ ਚੌੜਾਈ" }), misconceptionId: "USE_CLASS_WIDTH", derivation: "Confuses the position of a class with its width." },
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "A frequency polygon shows each class by one point: the class mark across and the frequency up. The points are joined by straight lines.",
        hi: "आवृत्ति बहुभुज में हर वर्ग एक बिंदु से दिखाया जाता है: क्षैतिज दिशा में वर्ग-चिह्न और ऊपर की ओर आवृत्ति। इन बिंदुओं को सीधी रेखाओं से जोड़ा जाता है।",
        pa: "ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਵਿੱਚ ਹਰ ਵਰਗ ਇੱਕ ਬਿੰਦੂ ਨਾਲ ਵਿਖਾਇਆ ਜਾਂਦਾ ਹੈ: ਖਿਤਿਜੀ ਦਿਸ਼ਾ ਵਿੱਚ ਵਰਗ-ਚਿੰਨ੍ਹ ਅਤੇ ਉੱਪਰ ਵੱਲ ਬਾਰੰਬਾਰਤਾ। ਇਨ੍ਹਾਂ ਬਿੰਦੂਆਂ ਨੂੰ ਸਿੱਧੀਆਂ ਰੇਖਾਵਾਂ ਨਾਲ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ।",
      }),
      steps: [
        tr(lang, {
          en: `For example, the class ${iv} has class mark (${example.lower} + ${example.upper}) ÷ 2 = ${example.classMark}, and its point is at ${example.classMark} across and ${example.frequency} up.`,
          hi: `उदाहरण के लिए, वर्ग ${iv} का वर्ग-चिह्न (${example.lower} + ${example.upper}) ÷ 2 = ${example.classMark} है, और इसका बिंदु क्षैतिज दिशा में ${example.classMark} पर तथा ऊपर ${example.frequency} पर है।`,
          pa: `ਮਿਸਾਲ ਵਜੋਂ, ਵਰਗ ${iv} ਦਾ ਵਰਗ-ਚਿੰਨ੍ਹ (${example.lower} + ${example.upper}) ÷ 2 = ${example.classMark} ਹੈ, ਅਤੇ ਇਸ ਦਾ ਬਿੰਦੂ ਖਿਤਿਜੀ ਦਿਸ਼ਾ ਵਿੱਚ ${example.classMark} ਉੱਤੇ ਅਤੇ ਉੱਪਰ ${example.frequency} ਉੱਤੇ ਹੈ।`,
        }),
        tr(lang, {
          en: `${answer} = (lower limit + upper limit) ÷ 2, and each point is plotted above it.`,
          hi: `${answer} = (निम्न सीमा + उच्च सीमा) ÷ 2, और हर बिंदु इसी के ऊपर अंकित होता है।`,
          pa: `${answer} = (ਹੇਠਲੀ ਸੀਮਾ + ਉਪਰਲੀ ਸੀਮਾ) ÷ 2, ਅਤੇ ਹਰ ਬਿੰਦੂ ਇਸੇ ਦੇ ਉੱਤੇ ਅੰਕਿਤ ਹੁੰਦਾ ਹੈ।`,
        }),
      ],
    },
    evidence: { surfaceId: v },
  };
}

function readFrequencyDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, words, classes, km } = c;
  const targetIndex = pick(seededRandom(`${seed}:read:index`), classes.map((_, index) => index));
  const target = classes[targetIndex]!;
  const iv = interval(target);
  const m = target.classMark;
  const v = variant(seed, "READ_CLASS_FREQUENCY_CONTEXT", 2);
  const stems: Record<L, string[]> = {
    en: [`According to the frequency polygon, how many ${words.unit} are in the class ${iv}?`, `How many ${words.unit} are in the class whose class mark is ${m}?`],
    hi: [`आवृत्ति बहुभुज के अनुसार वर्ग ${iv} में ${km} ${words.unit} हैं?`, `जिस वर्ग का वर्ग-चिह्न ${m} है, उसमें ${km} ${words.unit} हैं?`],
    pa: [`ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਅਨੁਸਾਰ ਵਰਗ ${iv} ਵਿੱਚ ${km} ${words.unit} ਹਨ?`, `ਜਿਸ ਵਰਗ ਦਾ ਵਰਗ-ਚਿੰਨ੍ਹ ${m} ਹੈ, ਉਸ ਵਿੱਚ ${km} ${words.unit} ਹਨ?`],
  };
  return {
    kind: "READ_CLASS_FREQUENCY_CONTEXT",
    difficulty: "Easy",
    stem: stems[lang][v]!,
    answer: String(target.frequency),
    candidates: [
      ...classes.flatMap((item, index) => (index === targetIndex - 1 || index === targetIndex + 1)
        ? [{ text: String(item.frequency), misconceptionId: `NEIGHBOUR_POINT_${index}`, derivation: `Reads the point of the class ${interval(item)} next to ${iv}.` }]
        : []),
      ...(m !== target.frequency ? [{ text: String(m), misconceptionId: "CLASS_MARK_AS_FREQUENCY", derivation: "Gives the class mark instead of the height of the point." }] : []),
      ...nearbyNumbers(target.frequency, 5, "NEARBY_HEIGHT"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "Each point of a frequency polygon stands above the class mark of a class, and its height is the frequency of that class.",
        hi: "आवृत्ति बहुभुज का हर बिंदु किसी वर्ग के वर्ग-चिह्न के ऊपर होता है, और उसकी ऊँचाई उस वर्ग की आवृत्ति होती है।",
        pa: "ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਦਾ ਹਰ ਬਿੰਦੂ ਕਿਸੇ ਵਰਗ ਦੇ ਵਰਗ-ਚਿੰਨ੍ਹ ਦੇ ਉੱਤੇ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਉਸ ਦੀ ਉਚਾਈ ਉਸ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ ਹੁੰਦੀ ਹੈ।",
      }),
      steps: [
        pointLine(lang, target),
        tr(lang, {
          en: `So the class ${iv} has ${target.frequency} ${words.unit}.`,
          hi: `अतः वर्ग ${iv} में ${target.frequency} ${words.unit} हैं।`,
          pa: `ਸੋ ਵਰਗ ${iv} ਵਿੱਚ ${target.frequency} ${words.unit} ਹਨ।`,
        }),
      ],
    },
    evidence: { targetIndex, surfaceId: v },
  };
}

function modalClassDraft(seed: string, c: Ctx): Di010Draft | null {
  const { lang, words, classes } = c;
  const modalIndex = uniqueModalIndex(classes);
  if (modalIndex === null) return null;
  const modal = classes[modalIndex]!;
  const iv = interval(modal);
  const v = variant(seed, "MODAL_CLASS_FROM_POLYGON", 2);
  const stems: Record<L, string[]> = {
    en: [`Which class has the most ${words.unit}?`, "Which class does the highest point of the frequency polygon stand for?"],
    hi: [`किस वर्ग में सबसे अधिक ${words.unit} हैं?`, "आवृत्ति बहुभुज का सबसे ऊँचा बिंदु किस वर्ग को दर्शाता है?"],
    pa: [`ਕਿਹੜੇ ਵਰਗ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ${words.unit} ਹਨ?`, "ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਦਾ ਸਭ ਤੋਂ ਉੱਚਾ ਬਿੰਦੂ ਕਿਹੜੇ ਵਰਗ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ?"],
  };
  return {
    kind: "MODAL_CLASS_FROM_POLYGON",
    difficulty: "Easy",
    stem: stems[lang][v]!,
    answer: iv,
    candidates: classCandidates(classes, modalIndex),
    explanation: {
      keyIdea: tr(lang, {
        en: "The modal class is the class with the highest frequency, shown by the highest point of the polygon.",
        hi: "बहुलक वर्ग वह वर्ग है जिसकी आवृत्ति सबसे अधिक हो, यानी जिसका बिंदु बहुभुज में सबसे ऊँचा हो।",
        pa: "ਬਹੁਲਕ ਵਰਗ ਉਹ ਵਰਗ ਹੈ ਜਿਸ ਦੀ ਬਾਰੰਬਾਰਤਾ ਸਭ ਤੋਂ ਵੱਧ ਹੋਵੇ, ਭਾਵ ਜਿਸ ਦਾ ਬਿੰਦੂ ਬਹੁਭੁਜ ਵਿੱਚ ਸਭ ਤੋਂ ਉੱਚਾ ਹੋਵੇ।",
      }),
      steps: [
        tr(lang, {
          en: `The highest point is at ${modal.frequency}, above the class mark ${modal.classMark}.`,
          hi: `सबसे ऊँचा बिंदु ${modal.frequency} पर है, जो वर्ग-चिह्न ${modal.classMark} के ऊपर है।`,
          pa: `ਸਭ ਤੋਂ ਉੱਚਾ ਬਿੰਦੂ ${modal.frequency} ਉੱਤੇ ਹੈ, ਜੋ ਵਰਗ-ਚਿੰਨ੍ਹ ${modal.classMark} ਦੇ ਉੱਤੇ ਹੈ।`,
        }),
        tr(lang, {
          en: `The class mark ${modal.classMark} belongs to the class ${iv}, so the modal class is ${iv}.`,
          hi: `वर्ग-चिह्न ${modal.classMark} वर्ग ${iv} का है, इसलिए बहुलक वर्ग ${iv} है।`,
          pa: `ਵਰਗ-ਚਿੰਨ੍ਹ ${modal.classMark} ਵਰਗ ${iv} ਦਾ ਹੈ, ਇਸ ਲਈ ਬਹੁਲਕ ਵਰਗ ${iv} ਹੈ।`,
        }),
      ],
    },
    evidence: { targetIndex: modalIndex, surfaceId: v },
  };
}

function intervalFromMarkDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, classes, h } = c;
  const targetIndex = pick(seededRandom(`${seed}:mark:index`), classes.map((_, index) => index));
  const target = classes[targetIndex]!;
  const m = target.classMark;
  const half = h / 2;
  const iv = interval(target);
  const v = variant(seed, "CLASS_INTERVAL_FROM_MARK", 2);
  const stems: Record<L, string[]> = {
    en: [`Which class has the class mark ${m}?`, `A point of the frequency polygon is plotted at ${m} on the horizontal axis. Which class does it stand for?`],
    hi: [`किस वर्ग का वर्ग-चिह्न ${m} है?`, `आवृत्ति बहुभुज का एक बिंदु क्षैतिज अक्ष पर ${m} पर अंकित है। यह किस वर्ग को दर्शाता है?`],
    pa: [`ਕਿਹੜੇ ਵਰਗ ਦਾ ਵਰਗ-ਚਿੰਨ੍ਹ ${m} ਹੈ?`, `ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਦਾ ਇੱਕ ਬਿੰਦੂ ਖਿਤਿਜੀ ਧੁਰੇ ਉੱਤੇ ${m} ਉੱਤੇ ਅੰਕਿਤ ਹੈ। ਇਹ ਕਿਹੜੇ ਵਰਗ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ?`],
  };
  const raw: [number, number, string, string][] = [
    [m - h, m, "MARK_AS_UPPER_LIMIT", "Treats the class mark as the upper limit of the class."],
    [m, m + h, "MARK_AS_LOWER_LIMIT", "Treats the class mark as the lower limit of the class."],
    [target.lower + h, target.upper + h, "NEXT_CLASS", "Moves one class too far to the right."],
    [target.lower - h, target.upper - h, "PREVIOUS_CLASS", "Moves one class too far to the left."],
    [m - half, m + half + h, "DOUBLE_WIDTH", "Uses a class twice as wide."],
  ];
  return {
    kind: "CLASS_INTERVAL_FROM_MARK",
    difficulty: "Easy",
    stem: stems[lang][v]!,
    answer: iv,
    candidates: raw
      .filter(([a]) => a >= 0)
      .map(([a, b, id, derivation]) => ({ text: `${a}–${b}`, misconceptionId: id, derivation })),
    explanation: {
      keyIdea: tr(lang, {
        en: "The class mark is the middle of its class, so the class runs half a class width on each side of it.",
        hi: "वर्ग-चिह्न अपने वर्ग का मध्य होता है, इसलिए वर्ग उसके दोनों ओर आधी वर्ग-चौड़ाई तक फैला होता है।",
        pa: "ਵਰਗ-ਚਿੰਨ੍ਹ ਆਪਣੇ ਵਰਗ ਦਾ ਵਿਚਕਾਰ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਵਰਗ ਉਸ ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਅੱਧੀ ਵਰਗ-ਚੌੜਾਈ ਤੱਕ ਫੈਲਿਆ ਹੁੰਦਾ ਹੈ।",
      }),
      steps: [
        tr(lang, {
          en: `Neighbouring class marks are ${h} apart, so the class width is ${h} and half of it is ${half}.`,
          hi: `पास-पास के वर्ग-चिह्नों में ${h} का अंतर है, इसलिए वर्ग-चौड़ाई ${h} है और इसका आधा ${half} है।`,
          pa: `ਨਾਲ-ਨਾਲ ਦੇ ਵਰਗ-ਚਿੰਨ੍ਹਾਂ ਵਿੱਚ ${h} ਦਾ ਫ਼ਰਕ ਹੈ, ਇਸ ਲਈ ਵਰਗ-ਚੌੜਾਈ ${h} ਹੈ ਅਤੇ ਇਸ ਦਾ ਅੱਧ ${half} ਹੈ।`,
        }),
        tr(lang, {
          en: `Lower limit = ${m} − ${half} = ${target.lower}; upper limit = ${m} + ${half} = ${target.upper}.`,
          hi: `निम्न सीमा = ${m} − ${half} = ${target.lower}; उच्च सीमा = ${m} + ${half} = ${target.upper}।`,
          pa: `ਹੇਠਲੀ ਸੀਮਾ = ${m} − ${half} = ${target.lower}; ਉਪਰਲੀ ਸੀਮਾ = ${m} + ${half} = ${target.upper}।`,
        }),
        tr(lang, {
          en: `So the class is ${iv}.`,
          hi: `अतः वर्ग ${iv} है।`,
          pa: `ਸੋ ਵਰਗ ${iv} ਹੈ।`,
        }),
      ],
    },
    evidence: { targetIndex, surfaceId: v },
  };
}

// ---------------------------------------------------------------------------
// Medium
// ---------------------------------------------------------------------------

function classLines(lang: L, classes: readonly Di010Class[], start: number, endIndex: number) {
  const parts = classes.slice(start, endIndex + 1).map((item) => `${interval(item)}: ${item.frequency}`);
  return tr(lang, {
    en: `Frequencies: ${parts.join(", ")}.`,
    hi: `आवृत्तियाँ: ${parts.join(", ")}।`,
    pa: `ਬਾਰੰਬਾਰਤਾਵਾਂ: ${parts.join(", ")}।`,
  });
}

function totalDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, words, classes, km, total } = c;
  const frequencies = classes.map((item) => item.frequency);
  const v = variant(seed, "TOTAL_FREQUENCY_FROM_POLYGON", 2);
  const stems: Record<L, string[]> = {
    en: [`How many ${words.unit} does the frequency polygon show altogether?`, `What is the total number of ${words.unit} shown by the frequency polygon?`],
    hi: [`आवृत्ति बहुभुज के अनुसार कुल ${km} ${words.unit} हैं?`, `आवृत्ति बहुभुज में ${words.unitOblique} की कुल संख्या कितनी है?`],
    pa: [`ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਅਨੁਸਾਰ ਕੁੱਲ ${km} ${words.unit} ਹਨ?`, `ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਵਿੱਚ ${words.unitOblique} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`],
  };
  const top = Math.max(...frequencies);
  return {
    kind: "TOTAL_FREQUENCY_FROM_POLYGON",
    difficulty: "Medium",
    stem: stems[lang][v]!,
    answer: String(total),
    candidates: [
      { text: String(total - frequencies.at(-1)!), misconceptionId: "OMIT_LAST_POINT", derivation: "Leaves out the last point." },
      { text: String(total - frequencies[0]!), misconceptionId: "OMIT_FIRST_POINT", derivation: "Leaves out the first point." },
      { text: String(total - top), misconceptionId: "OMIT_HIGHEST_POINT", derivation: "Leaves out the highest point." },
      { text: String(total + frequencies[Math.floor(frequencies.length / 2)]!), misconceptionId: "COUNT_ONE_POINT_TWICE", derivation: "Counts a middle point twice." },
      ...nearbyNumbers(total, 10, "NEARBY_TOTAL"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "The total is the sum of the heights of all the plotted points. The two closing points on the horizontal axis have frequency 0 and add nothing.",
        hi: "कुल संख्या सभी अंकित बिंदुओं की ऊँचाइयों का योग होती है। क्षैतिज अक्ष पर बंद करने वाले दोनों बिंदुओं की आवृत्ति 0 है, इसलिए वे कुछ नहीं जोड़ते।",
        pa: "ਕੁੱਲ ਗਿਣਤੀ ਸਾਰੇ ਅੰਕਿਤ ਬਿੰਦੂਆਂ ਦੀਆਂ ਉਚਾਈਆਂ ਦਾ ਜੋੜ ਹੁੰਦੀ ਹੈ। ਖਿਤਿਜੀ ਧੁਰੇ ਉੱਤੇ ਬੰਦ ਕਰਨ ਵਾਲੇ ਦੋਵੇਂ ਬਿੰਦੂਆਂ ਦੀ ਬਾਰੰਬਾਰਤਾ 0 ਹੈ, ਇਸ ਲਈ ਉਹ ਕੁਝ ਨਹੀਂ ਜੋੜਦੇ।",
      }),
      steps: [
        tr(lang, {
          en: `The ${classes.length} points are at ${joinList("en", frequencies.map(String))}.`,
          hi: `${classes.length} बिंदु ${joinList("hi", frequencies.map(String))} पर हैं।`,
          pa: `${classes.length} ਬਿੰਦੂ ${joinList("pa", frequencies.map(String))} ਉੱਤੇ ਹਨ।`,
        }),
        tr(lang, {
          en: `Total = ${plusChain(frequencies)} = ${total}.`,
          hi: `कुल = ${plusChain(frequencies)} = ${total}।`,
          pa: `ਕੁੱਲ = ${plusChain(frequencies)} = ${total}।`,
        }),
      ],
    },
    evidence: { total, surfaceId: v },
  };
}

function rangeTotalDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, words, classes, km } = c;
  const width = pick(seededRandom(`${seed}:range:width`), [2, 3] as const);
  const start = pick(seededRandom(`${seed}:range:start`), Array.from({ length: classes.length - width + 1 }, (_, index) => index));
  const endIndex = start + width - 1;
  const values = classes.slice(start, endIndex + 1).map((item) => item.frequency);
  const answer = sum(values);
  const list = joinList(lang, classes.slice(start, endIndex + 1).map(interval));
  const v = variant(seed, "CONSECUTIVE_RANGE_TOTAL_CONTEXT", 2);
  const stems: Record<L, string[]> = {
    en: [`How many ${words.unit} are in the classes ${list} together?`, `According to the frequency polygon, what is the total number of ${words.unit} in the classes ${list}?`],
    hi: [`वर्ग ${list} में मिलाकर ${km} ${words.unit} हैं?`, `आवृत्ति बहुभुज के अनुसार वर्ग ${list} में ${words.unitOblique} की कुल संख्या कितनी है?`],
    pa: [`ਵਰਗ ${list} ਵਿੱਚ ਮਿਲਾ ਕੇ ${km} ${words.unit} ਹਨ?`, `ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਅਨੁਸਾਰ ਵਰਗ ${list} ਵਿੱਚ ${words.unitOblique} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`],
  };
  const neighbour = start > 0 ? classes[start - 1]! : classes[endIndex + 1]!;
  return {
    kind: "CONSECUTIVE_RANGE_TOTAL_CONTEXT",
    difficulty: "Medium",
    stem: stems[lang][v]!,
    answer: String(answer),
    candidates: [
      { text: String(answer + neighbour.frequency), misconceptionId: "INCLUDE_NEIGHBOUR", derivation: "Adds one class next to the named classes." },
      { text: String(answer - values.at(-1)!), misconceptionId: "DROP_LAST_NAMED_CLASS", derivation: "Leaves out the last named class." },
      { text: String(answer - values[0]!), misconceptionId: "DROP_FIRST_NAMED_CLASS", derivation: "Leaves out the first named class." },
      ...nearbyNumbers(answer, 5, "NEARBY_RANGE"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "The number in several classes together is the sum of the heights of their points.",
        hi: "कई वर्गों में मिलाकर संख्या उनके बिंदुओं की ऊँचाइयों का योग होती है।",
        pa: "ਕਈ ਵਰਗਾਂ ਵਿੱਚ ਮਿਲਾ ਕੇ ਗਿਣਤੀ ਉਨ੍ਹਾਂ ਦੇ ਬਿੰਦੂਆਂ ਦੀਆਂ ਉਚਾਈਆਂ ਦਾ ਜੋੜ ਹੁੰਦੀ ਹੈ।",
      }),
      steps: [
        classLines(lang, classes, start, endIndex),
        tr(lang, {
          en: `Together = ${plusChain(values)} = ${answer}.`,
          hi: `मिलाकर = ${plusChain(values)} = ${answer}।`,
          pa: `ਮਿਲਾ ਕੇ = ${plusChain(values)} = ${answer}।`,
        }),
      ],
    },
    evidence: { startIndex: start, endIndex, surfaceId: v },
  };
}

function differenceDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, words, classes, km } = c;
  const pairs: [number, number][] = [];
  for (let a = 0; a < classes.length; a += 1) {
    for (let b = a + 1; b < classes.length; b += 1) {
      if (classes[a]!.frequency !== classes[b]!.frequency) pairs.push([a, b]);
    }
  }
  const [leftIndex, rightIndex] = pick(seededRandom(`${seed}:difference:pair`), pairs);
  const highIndex = classes[leftIndex]!.frequency > classes[rightIndex]!.frequency ? leftIndex : rightIndex;
  const lowIndex = highIndex === leftIndex ? rightIndex : leftIndex;
  const high = classes[highIndex]!;
  const low = classes[lowIndex]!;
  const answer = high.frequency - low.frequency;
  const v = variant(seed, "FREQUENCY_DIFFERENCE_CONTEXT", 2);
  const stems: Record<L, string[]> = {
    en: [`How many more ${words.unit} are in the class ${interval(high)} than in the class ${interval(low)}?`, `How many fewer ${words.unit} are in the class ${interval(low)} than in the class ${interval(high)}?`],
    hi: [`वर्ग ${interval(high)} में वर्ग ${interval(low)} से ${km} ${words.unit} अधिक हैं?`, `वर्ग ${interval(low)} में वर्ग ${interval(high)} से ${km} ${words.unit} कम हैं?`],
    pa: [`ਵਰਗ ${interval(high)} ਵਿੱਚ ਵਰਗ ${interval(low)} ਨਾਲੋਂ ${km} ${words.unit} ਵੱਧ ਹਨ?`, `ਵਰਗ ${interval(low)} ਵਿੱਚ ਵਰਗ ${interval(high)} ਨਾਲੋਂ ${km} ${words.unit} ਘੱਟ ਹਨ?`],
  };
  return {
    kind: "FREQUENCY_DIFFERENCE_CONTEXT",
    difficulty: "Medium",
    stem: stems[lang][v]!,
    answer: String(answer),
    candidates: [
      { text: String(high.frequency + low.frequency), misconceptionId: "ADD_INSTEAD", derivation: "Adds the two frequencies instead of subtracting." },
      { text: String(high.frequency), misconceptionId: "LARGER_ONLY", derivation: "Reports the larger frequency only." },
      { text: String(low.frequency), misconceptionId: "SMALLER_ONLY", derivation: "Reports the smaller frequency only." },
      ...nearbyNumbers(answer, 5, "NEARBY_DIFFERENCE"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "The gap between two classes is the height of the higher point minus the height of the lower one.",
        hi: "दो वर्गों का अंतर ऊँचे बिंदु की ऊँचाई में से नीचे वाले बिंदु की ऊँचाई घटाकर मिलता है।",
        pa: "ਦੋ ਵਰਗਾਂ ਦਾ ਫ਼ਰਕ ਉੱਚੇ ਬਿੰਦੂ ਦੀ ਉਚਾਈ ਵਿੱਚੋਂ ਨੀਵੇਂ ਬਿੰਦੂ ਦੀ ਉਚਾਈ ਘਟਾ ਕੇ ਮਿਲਦਾ ਹੈ।",
      }),
      steps: [
        tr(lang, {
          en: `The class ${interval(high)} has ${high.frequency} and the class ${interval(low)} has ${low.frequency}.`,
          hi: `वर्ग ${interval(high)} में ${high.frequency} और वर्ग ${interval(low)} में ${low.frequency} हैं।`,
          pa: `ਵਰਗ ${interval(high)} ਵਿੱਚ ${high.frequency} ਅਤੇ ਵਰਗ ${interval(low)} ਵਿੱਚ ${low.frequency} ਹਨ।`,
        }),
        tr(lang, {
          en: `Difference = ${high.frequency} − ${low.frequency} = ${answer}.`,
          hi: `अंतर = ${high.frequency} − ${low.frequency} = ${answer}।`,
          pa: `ਫ਼ਰਕ = ${high.frequency} − ${low.frequency} = ${answer}।`,
        }),
      ],
    },
    evidence: { highIndex, lowIndex, surfaceId: v },
  };
}

function shareDraft(seed: string, c: Ctx): Di010Draft | null {
  const { lang, words, classes, total } = c;
  const exact = classes.map((item, index) => ({ index, percent: exactPercent(item.frequency, total) })).filter((item) => item.percent !== null);
  if (!exact.length) return null;
  const choice = pick(seededRandom(`${seed}:share:index`), exact);
  const targetIndex = choice.index;
  const target = classes[targetIndex]!;
  const percent = choice.percent!;
  const iv = interval(target);
  const v = variant(seed, "CLASS_SHARE_OF_TOTAL", 2);
  const stems: Record<L, string[]> = {
    en: [`What percentage of the ${words.unit} are in the class ${iv}?`, `What percentage of all the ${words.unit} fall in the class ${iv}?`],
    hi: [`कितने प्रतिशत ${words.unit} वर्ग ${iv} में हैं?`, `वर्ग ${iv} में सभी ${words.unitOblique} का कितना प्रतिशत है?`],
    pa: [`ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${words.unit} ਵਰਗ ${iv} ਵਿੱਚ ਹਨ?`, `ਵਰਗ ${iv} ਵਿੱਚ ਸਾਰੇ ${words.unitOblique} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`],
  };
  const candidates: Di010Candidate[] = [];
  const neighbourIndex = targetIndex === classes.length - 1 ? targetIndex - 1 : targetIndex + 1;
  const neighbour = exactPercent(classes[neighbourIndex]!.frequency, total);
  if (neighbour !== null) candidates.push({ text: `${neighbour}%`, misconceptionId: "NEIGHBOUR_CLASS", derivation: "Uses the frequency of the next class." });
  candidates.push({ text: `${100 - percent}%`, misconceptionId: "COMPLEMENT", derivation: "Finds the percentage outside the class." });
  if (target.frequency < 100 && target.frequency !== percent) candidates.push({ text: `${target.frequency}%`, misconceptionId: "FREQUENCY_AS_PERCENT", derivation: "Treats the frequency itself as a percentage." });
  candidates.push(...nearbyPercents(percent, "NEARBY_SHARE"));
  return {
    kind: "CLASS_SHARE_OF_TOTAL",
    difficulty: "Medium",
    stem: stems[lang][v]!,
    answer: `${percent}%`,
    candidates,
    explanation: {
      keyIdea: tr(lang, {
        en: "Percentage = (class frequency ÷ total) × 100.",
        hi: "प्रतिशत = (वर्ग की आवृत्ति ÷ कुल संख्या) × 100।",
        pa: "ਪ੍ਰਤੀਸ਼ਤ = (ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ ÷ ਕੁੱਲ ਗਿਣਤੀ) × 100।",
      }),
      steps: [
        tr(lang, {
          en: `Total = ${plusChain(classes.map((item) => item.frequency))} = ${total}.`,
          hi: `कुल = ${plusChain(classes.map((item) => item.frequency))} = ${total}।`,
          pa: `ਕੁੱਲ = ${plusChain(classes.map((item) => item.frequency))} = ${total}।`,
        }),
        tr(lang, {
          en: `The class ${iv} has ${target.frequency} ${words.unit}.`,
          hi: `वर्ग ${iv} में ${target.frequency} ${words.unit} हैं।`,
          pa: `ਵਰਗ ${iv} ਵਿੱਚ ${target.frequency} ${words.unit} ਹਨ।`,
        }),
        tr(lang, {
          en: `Percentage = ${target.frequency} ÷ ${total} × 100 = ${percent}%.`,
          hi: `प्रतिशत = ${target.frequency} ÷ ${total} × 100 = ${percent}%।`,
          pa: `ਪ੍ਰਤੀਸ਼ਤ = ${target.frequency} ÷ ${total} × 100 = ${percent}%।`,
        }),
      ],
    },
    evidence: { targetIndex, total, surfaceId: v },
  };
}

function histogramHeightDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, classes } = c;
  const targetIndex = pick(seededRandom(`${seed}:histogram:index`), classes.map((_, index) => index));
  const target = classes[targetIndex]!;
  const iv = interval(target);
  const v = variant(seed, "HISTOGRAM_BAR_HEIGHT_FROM_POLYGON", 2);
  const stems: Record<L, string[]> = {
    en: [`If the same data are drawn as a histogram, what will be the height of the rectangle for the class ${iv}?`, `The data are redrawn as a histogram with the same classes. What frequency will the rectangle over ${iv} show?`],
    hi: [`यदि यही आँकड़े हिस्टोग्राम के रूप में बनाए जाएँ, तो वर्ग ${iv} के आयत की ऊँचाई कितनी होगी?`, `इन्हीं वर्गों से हिस्टोग्राम बनाया जाए, तो वर्ग ${iv} पर बना आयत कितनी आवृत्ति दिखाएगा?`],
    pa: [`ਜੇ ਇਹੀ ਅੰਕੜੇ ਹਿਸਟੋਗ੍ਰਾਮ ਵਜੋਂ ਬਣਾਏ ਜਾਣ, ਤਾਂ ਵਰਗ ${iv} ਦੇ ਆਯਤ ਦੀ ਉਚਾਈ ਕਿੰਨੀ ਹੋਵੇਗੀ?`, `ਇਨ੍ਹਾਂ ਹੀ ਵਰਗਾਂ ਨਾਲ ਹਿਸਟੋਗ੍ਰਾਮ ਬਣਾਇਆ ਜਾਵੇ, ਤਾਂ ਵਰਗ ${iv} ਉੱਤੇ ਬਣਿਆ ਆਯਤ ਕਿੰਨੀ ਬਾਰੰਬਾਰਤਾ ਵਿਖਾਏਗਾ?`],
  };
  return {
    kind: "HISTOGRAM_BAR_HEIGHT_FROM_POLYGON",
    difficulty: "Medium",
    stem: stems[lang][v]!,
    answer: String(target.frequency),
    candidates: [
      ...classes.flatMap((item, index) => (index === targetIndex - 1 || index === targetIndex + 1)
        ? [{ text: String(item.frequency), misconceptionId: `NEIGHBOUR_POINT_${index}`, derivation: `Uses the point of the class ${interval(item)}.` }]
        : []),
      ...(target.classMark !== target.frequency ? [{ text: String(target.classMark), misconceptionId: "CLASS_MARK_AS_HEIGHT", derivation: "Uses the class mark as the height." }] : []),
      ...nearbyNumbers(target.frequency, 5, "NEARBY_HEIGHT"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "A histogram and a frequency polygon of the same data show the same frequency for each class. The polygon joins the midpoints of the tops of the rectangles.",
        hi: "एक ही आँकड़ों का हिस्टोग्राम और आवृत्ति बहुभुज हर वर्ग की एक ही आवृत्ति दिखाते हैं। बहुभुज आयतों के ऊपरी सिरों के मध्य-बिंदुओं को जोड़ता है।",
        pa: "ਇੱਕੋ ਅੰਕੜਿਆਂ ਦਾ ਹਿਸਟੋਗ੍ਰਾਮ ਅਤੇ ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਹਰ ਵਰਗ ਦੀ ਇੱਕੋ ਬਾਰੰਬਾਰਤਾ ਵਿਖਾਉਂਦੇ ਹਨ। ਬਹੁਭੁਜ ਆਯਤਾਂ ਦੇ ਉਪਰਲੇ ਸਿਰਿਆਂ ਦੇ ਮੱਧ-ਬਿੰਦੂਆਂ ਨੂੰ ਜੋੜਦਾ ਹੈ।",
      }),
      steps: [
        pointLine(lang, target),
        tr(lang, {
          en: `So the rectangle over ${iv} has height ${target.frequency}.`,
          hi: `अतः वर्ग ${iv} पर बने आयत की ऊँचाई ${target.frequency} होगी।`,
          pa: `ਸੋ ਵਰਗ ${iv} ਉੱਤੇ ਬਣੇ ਆਯਤ ਦੀ ਉਚਾਈ ${target.frequency} ਹੋਵੇਗੀ।`,
        }),
      ],
    },
    evidence: { targetIndex, surfaceId: v },
  };
}

function boundaryTotalDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, classes, km, context, total } = c;
  const v = variant(seed, "BOUNDARY_TOTAL_FROM_POLYGON", 2);
  const split = pick(seededRandom(`${seed}:boundary:index`), Array.from({ length: classes.length - 2 }, (_, index) => index + 1));
  const boundary = classes[split]!.lower;
  const below = v === 0;
  const values = (below ? classes.slice(0, split) : classes.slice(split)).map((item) => item.frequency);
  const answer = sum(values);
  const phrase = below ? context.belowPhrase[lang](boundary) : context.atLeastPhrase[lang](boundary);
  const boundaryClass = classes[split]!.frequency;
  const lastBelow = classes[split - 1]!.frequency;
  return {
    kind: "BOUNDARY_TOTAL_FROM_POLYGON",
    difficulty: "Medium",
    stem: below ? context.below[lang](km, boundary) : context.atLeast[lang](km, boundary),
    answer: String(answer),
    candidates: [
      { text: String(total - answer), misconceptionId: "OTHER_SIDE", derivation: "Counts the classes on the other side of the boundary." },
      below
        ? { text: String(answer + boundaryClass), misconceptionId: "INCLUDE_BOUNDARY_CLASS", derivation: "Also counts the class that starts at the boundary." }
        : { text: String(answer + lastBelow), misconceptionId: "INCLUDE_CLASS_BELOW", derivation: "Also counts the class just below the boundary." },
      below
        ? { text: String(answer - lastBelow), misconceptionId: "STOP_ONE_CLASS_EARLY", derivation: "Stops one class before the boundary." }
        : { text: String(answer - boundaryClass), misconceptionId: "SKIP_BOUNDARY_CLASS", derivation: "Leaves out the class that starts at the boundary." },
      ...nearbyNumbers(answer, 5, "NEARBY_BOUNDARY"),
    ].filter((candidate) => Number(candidate.text) > 0),
    explanation: {
      keyIdea: below
        ? tr(lang, {
          en: `Only the classes that end at or before ${boundary} count, so their frequencies are added.`,
          hi: `केवल वे वर्ग गिने जाते हैं जो ${boundary} पर या उससे पहले समाप्त होते हैं, इसलिए उनकी आवृत्तियों का योग लिया जाता है।`,
          pa: `ਸਿਰਫ਼ ਉਹ ਵਰਗ ਗਿਣੇ ਜਾਂਦੇ ਹਨ ਜੋ ${boundary} ਉੱਤੇ ਜਾਂ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਖ਼ਤਮ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ਦਾ ਜੋੜ ਲਿਆ ਜਾਂਦਾ ਹੈ।`,
        })
        : tr(lang, {
          en: `Every class from ${boundary} upward counts, so the frequencies of those classes are added.`,
          hi: `${boundary} से शुरू होने वाला वर्ग और उसके बाद के सभी वर्ग गिने जाते हैं, इसलिए उनकी आवृत्तियों का योग लिया जाता है।`,
          pa: `${boundary} ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲਾ ਵਰਗ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦੇ ਸਾਰੇ ਵਰਗ ਗਿਣੇ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ਦਾ ਜੋੜ ਲਿਆ ਜਾਂਦਾ ਹੈ।`,
        }),
      steps: [
        below ? classLines(lang, classes, 0, split - 1) : classLines(lang, classes, split, classes.length - 1),
        values.length === 1 ? `${cap(phrase)} = ${answer}${end(lang)}` : `${cap(phrase)} = ${plusChain(values)} = ${answer}${end(lang)}`,
      ],
    },
    evidence: below
      ? { direction: "below", boundary, startIndex: 0, endIndex: split - 1, surfaceId: v }
      : { direction: "atLeast", boundary, startIndex: split, endIndex: classes.length - 1, surfaceId: v },
  };
}

function averagePerClassDraft(seed: string, c: Ctx): Di010Draft | null {
  const { lang, words, classes, km, total } = c;
  const n = classes.length;
  if (total % n !== 0) return null;
  const answer = total / n;
  const frequencies = classes.map((item) => item.frequency);
  const v = variant(seed, "AVERAGE_FREQUENCY_PER_CLASS", 2);
  const stems: Record<L, string[]> = {
    en: [`On average, how many ${words.unit} are there in each class?`, `What is the average number of ${words.unit} per class?`],
    hi: [`औसतन हर वर्ग में ${km} ${words.unit} हैं?`, `प्रति वर्ग ${words.unitOblique} की औसत संख्या कितनी है?`],
    pa: [`ਔਸਤਨ ਹਰ ਵਰਗ ਵਿੱਚ ${km} ${words.unit} ਹਨ?`, `ਪ੍ਰਤੀ ਵਰਗ ${words.unitOblique} ਦੀ ਔਸਤ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`],
  };
  const candidates: Di010Candidate[] = [];
  if (total % (n + 2) === 0) candidates.push({ text: String(total / (n + 2)), misconceptionId: "COUNT_CLOSING_POINTS", derivation: "Also counts the two closing points on the horizontal axis as classes." });
  if (total % (n - 1) === 0) candidates.push({ text: String(total / (n - 1)), misconceptionId: "ONE_CLASS_SHORT", derivation: "Divides by one class too few." });
  const middle = [...frequencies].sort((a, b) => a - b)[Math.floor(n / 2)]!;
  if (middle !== answer) candidates.push({ text: String(middle), misconceptionId: "MIDDLE_FREQUENCY", derivation: "Gives the middle frequency instead of the average." });
  candidates.push(...nearbyNumbers(answer, answer >= 20 ? 5 : 2, "NEARBY_AVERAGE"));
  return {
    kind: "AVERAGE_FREQUENCY_PER_CLASS",
    difficulty: "Medium",
    stem: stems[lang][v]!,
    answer: String(answer),
    candidates,
    explanation: {
      keyIdea: tr(lang, {
        en: "Average per class = total frequency ÷ number of classes. The two closing points on the horizontal axis are not classes.",
        hi: "प्रति वर्ग औसत = कुल आवृत्ति ÷ वर्गों की संख्या। क्षैतिज अक्ष पर बंद करने वाले दोनों बिंदु वर्ग नहीं हैं।",
        pa: "ਪ੍ਰਤੀ ਵਰਗ ਔਸਤ = ਕੁੱਲ ਬਾਰੰਬਾਰਤਾ ÷ ਵਰਗਾਂ ਦੀ ਗਿਣਤੀ। ਖਿਤਿਜੀ ਧੁਰੇ ਉੱਤੇ ਬੰਦ ਕਰਨ ਵਾਲੇ ਦੋਵੇਂ ਬਿੰਦੂ ਵਰਗ ਨਹੀਂ ਹਨ।",
      }),
      steps: [
        tr(lang, {
          en: `Total = ${plusChain(frequencies)} = ${total}.`,
          hi: `कुल = ${plusChain(frequencies)} = ${total}।`,
          pa: `ਕੁੱਲ = ${plusChain(frequencies)} = ${total}।`,
        }),
        tr(lang, {
          en: `There are ${n} classes, so the average is ${total} ÷ ${n} = ${answer}.`,
          hi: `वर्गों की संख्या ${n} है, इसलिए औसत = ${total} ÷ ${n} = ${answer}।`,
          pa: `ਵਰਗਾਂ ਦੀ ਗਿਣਤੀ ${n} ਹੈ, ਇਸ ਲਈ ਔਸਤ = ${total} ÷ ${n} = ${answer}।`,
        }),
      ],
    },
    evidence: { total, classCount: n, surfaceId: v },
  };
}

// ---------------------------------------------------------------------------
// Hard
// ---------------------------------------------------------------------------

function endpointsDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, classes, h } = c;
  const first = classes[0]!;
  const last = classes.at(-1)!;
  const left = first.classMark - h;
  const right = last.classMark + h;
  const and = tr(lang, { en: "and", hi: "और", pa: "ਅਤੇ" });
  const pair = (a: number, b: number) => `${point(a, 0)} ${and} ${point(b, 0)}`;
  const v = variant(seed, "ZERO_CLOSING_ENDPOINTS", 2);
  const stems: Record<L, string[]> = {
    en: ["To close the frequency polygon, its two ends are joined to the horizontal axis. At which two points are they joined?", "At which two points on the horizontal axis is this frequency polygon closed?"],
    hi: ["आवृत्ति बहुभुज को बंद करने के लिए इसके दोनों सिरों को क्षैतिज अक्ष से जोड़ा जाता है। उन्हें किन दो बिंदुओं पर जोड़ा जाता है?", "यह आवृत्ति बहुभुज क्षैतिज अक्ष के किन दो बिंदुओं पर बंद होता है?"],
    pa: ["ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਨੂੰ ਬੰਦ ਕਰਨ ਲਈ ਇਸ ਦੇ ਦੋਵੇਂ ਸਿਰੇ ਖਿਤਿਜੀ ਧੁਰੇ ਨਾਲ ਜੋੜੇ ਜਾਂਦੇ ਹਨ। ਉਨ੍ਹਾਂ ਨੂੰ ਕਿਹੜੇ ਦੋ ਬਿੰਦੂਆਂ ਉੱਤੇ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ?", "ਇਹ ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਖਿਤਿਜੀ ਧੁਰੇ ਦੇ ਕਿਹੜੇ ਦੋ ਬਿੰਦੂਆਂ ਉੱਤੇ ਬੰਦ ਹੁੰਦਾ ਹੈ?"],
  };
  const answer = pair(left, right);
  return {
    kind: "ZERO_CLOSING_ENDPOINTS",
    difficulty: "Hard",
    stem: stems[lang][v]!,
    answer,
    candidates: [
      { text: pair(first.lower, last.upper), misconceptionId: "CLOSE_AT_OUTER_LIMITS", derivation: "Closes at the outer class limits instead of the class marks of the imaginary classes." },
      { text: pair(first.classMark, last.classMark), misconceptionId: "CLOSE_AT_DATA_MARKS", derivation: "Drops the first and last plotted points straight to zero." },
      { text: pair(first.classMark - 2 * h, last.classMark + 2 * h), misconceptionId: "TWO_WIDTHS_OUT", derivation: "Moves two class widths outward instead of one." },
      { text: pair(left, last.upper), misconceptionId: "ONE_SIDE_ONLY", derivation: "Closes the left end correctly but the right end at the outer limit." },
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "A frequency polygon is closed by adding one imaginary class of the same width at each end, with frequency 0, and joining to its class mark.",
        hi: "आवृत्ति बहुभुज को बंद करने के लिए दोनों सिरों पर समान चौड़ाई का एक-एक काल्पनिक वर्ग माना जाता है, जिसकी आवृत्ति 0 होती है, और बहुभुज को उसके वर्ग-चिह्न से जोड़ा जाता है।",
        pa: "ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਨੂੰ ਬੰਦ ਕਰਨ ਲਈ ਦੋਵੇਂ ਸਿਰਿਆਂ ਉੱਤੇ ਬਰਾਬਰ ਚੌੜਾਈ ਦਾ ਇੱਕ-ਇੱਕ ਕਾਲਪਨਿਕ ਵਰਗ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ, ਜਿਸ ਦੀ ਬਾਰੰਬਾਰਤਾ 0 ਹੁੰਦੀ ਹੈ, ਅਤੇ ਬਹੁਭੁਜ ਨੂੰ ਉਸ ਦੇ ਵਰਗ-ਚਿੰਨ੍ਹ ਨਾਲ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ।",
      }),
      steps: [
        tr(lang, {
          en: `The class width is ${h}. The first class mark is ${first.classMark} and the last is ${last.classMark}.`,
          hi: `वर्ग-चौड़ाई ${h} है। प्रथम वर्ग-चिह्न ${first.classMark} और अंतिम वर्ग-चिह्न ${last.classMark} है।`,
          pa: `ਵਰਗ-ਚੌੜਾਈ ${h} ਹੈ। ਪਹਿਲਾ ਵਰਗ-ਚਿੰਨ੍ਹ ${first.classMark} ਅਤੇ ਆਖ਼ਰੀ ਵਰਗ-ਚਿੰਨ੍ਹ ${last.classMark} ਹੈ।`,
        }),
        tr(lang, {
          en: `Left closing point: ${first.classMark} − ${h} = ${num(left)}. Right closing point: ${last.classMark} + ${h} = ${right}.`,
          hi: `बाएँ बंद करने वाला बिंदु: ${first.classMark} − ${h} = ${num(left)}। दाएँ बंद करने वाला बिंदु: ${last.classMark} + ${h} = ${right}।`,
          pa: `ਖੱਬਾ ਬੰਦ ਕਰਨ ਵਾਲਾ ਬਿੰਦੂ: ${first.classMark} − ${h} = ${num(left)}। ਸੱਜਾ ਬੰਦ ਕਰਨ ਵਾਲਾ ਬਿੰਦੂ: ${last.classMark} + ${h} = ${right}।`,
        }),
        tr(lang, {
          en: `So the polygon is closed at ${answer}.`,
          hi: `अतः बहुभुज ${answer} पर बंद होता है।`,
          pa: `ਸੋ ਬਹੁਭੁਜ ${answer} ਉੱਤੇ ਬੰਦ ਹੁੰਦਾ ਹੈ।`,
        }),
      ],
    },
    evidence: { leftEndpoint: left, rightEndpoint: right, surfaceId: v },
  };
}

function ratioStep(lang: L, left: number, right: number) {
  const g = gcd(left, right);
  const reduced = ratioDisplay(left, right);
  if (g === 1) return tr(lang, { en: `Ratio = ${reduced}.`, hi: `अनुपात = ${reduced}।`, pa: `ਅਨੁਪਾਤ = ${reduced}।` });
  return tr(lang, {
    en: `Ratio = ${left}:${right} = ${reduced} (dividing both by ${g}).`,
    hi: `अनुपात = ${left}:${right} = ${reduced} (दोनों को ${g} से भाग देकर)।`,
    pa: `ਅਨੁਪਾਤ = ${left}:${right} = ${reduced} (ਦੋਹਾਂ ਨੂੰ ${g} ਨਾਲ ਵੰਡ ਕੇ)।`,
  });
}

function ratioCandidates(left: number, right: number, extras: readonly [number, number, string][]): Di010Candidate[] {
  const answer = ratioDisplay(left, right);
  const out: Di010Candidate[] = [{ text: ratioDisplay(right, left), misconceptionId: "REVERSED_RATIO", derivation: "Writes the ratio in the reverse order." }];
  for (const [a, b, id] of extras) if (a > 0 && b > 0) out.push({ text: ratioDisplay(a, b), misconceptionId: id, derivation: "Moves one class into the wrong group." });
  const g = gcd(left, right);
  const [x, y] = [left / g, right / g];
  for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [2, 1], [1, 2]] as const) {
    const a = x + dx;
    const b = y + dy;
    if (a > 0 && b > 0 && gcd(a, b) === 1 && `${a}:${b}` !== answer) out.push({ text: `${a}:${b}`, misconceptionId: `NEARBY_RATIO_${dx}_${dy}`, derivation: "A nearby ratio from an addition slip." });
  }
  return out;
}

const RATIO_KEY_IDEA: Tri = {
  en: "A ratio compares the two numbers in the order asked, and is then reduced by their highest common factor.",
  hi: "अनुपात दोनों संख्याओं की पूछे गए क्रम में तुलना है, जिसे उनके महत्तम समापवर्तक से भाग देकर सरल रूप में लिखा जाता है।",
  pa: "ਅਨੁਪਾਤ ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਦੀ ਪੁੱਛੇ ਕ੍ਰਮ ਵਿੱਚ ਤੁਲਨਾ ਹੈ, ਜਿਸ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮਹੱਤਮ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਨਾਲ ਵੰਡ ਕੇ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ।",
};

function rangeRatioDraft(seed: string, c: Ctx, tier: "TIER_I" | "TIER_II"): Di010Draft {
  const { lang, words, classes, context } = c;
  if (tier === "TIER_I") {
    const pairs: [number, number][] = [];
    for (let a = 0; a < classes.length; a += 1) for (let b = 0; b < classes.length; b += 1) if (a !== b && classes[a]!.frequency !== classes[b]!.frequency) pairs.push([a, b]);
    const [a, b] = pick(seededRandom(`${seed}:ratio:pair`), pairs);
    const left = classes[a]!.frequency;
    const right = classes[b]!.frequency;
    const A = interval(classes[a]!);
    const B = interval(classes[b]!);
    return {
      kind: "RANGE_RATIO_FROM_POLYGON",
      difficulty: "Hard",
      stem: tr(lang, {
        en: `What is the ratio of the number of ${words.unit} in the class ${A} to the number in the class ${B}?`,
        hi: `वर्ग ${A} में ${words.unitOblique} की संख्या का वर्ग ${B} में ${words.unitOblique} की संख्या से अनुपात क्या है?`,
        pa: `ਵਰਗ ${A} ਵਿੱਚ ${words.unitOblique} ਦੀ ਗਿਣਤੀ ਦਾ ਵਰਗ ${B} ਵਿੱਚ ${words.unitOblique} ਦੀ ਗਿਣਤੀ ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      }),
      answer: ratioDisplay(left, right),
      candidates: ratioCandidates(left, right, [
        [classes[Math.min(classes.length - 1, a + 1)]!.frequency, right, "NEIGHBOUR_OF_FIRST"],
        [left, classes[Math.max(0, b - 1)]!.frequency, "NEIGHBOUR_OF_SECOND"],
      ]),
      explanation: {
        keyIdea: tr(lang, RATIO_KEY_IDEA),
        steps: [
          tr(lang, {
            en: `The point for ${A} is at ${left} and the point for ${B} is at ${right}.`,
            hi: `वर्ग ${A} का बिंदु ${left} पर और वर्ग ${B} का बिंदु ${right} पर है।`,
            pa: `ਵਰਗ ${A} ਦਾ ਬਿੰਦੂ ${left} ਉੱਤੇ ਅਤੇ ਵਰਗ ${B} ਦਾ ਬਿੰਦੂ ${right} ਉੱਤੇ ਹੈ।`,
          }),
          ratioStep(lang, left, right),
        ],
      },
      evidence: { leftStart: a, leftEnd: a, rightStart: b, rightEnd: b, surfaceId: 0 },
    };
  }

  const split = pick(seededRandom(`${seed}:ratio:split`), Array.from({ length: classes.length - 3 }, (_, index) => index + 2));
  const boundary = classes[split]!.lower;
  const leftValues = classes.slice(0, split).map((item) => item.frequency);
  const rightValues = classes.slice(split).map((item) => item.frequency);
  const left = sum(leftValues);
  const right = sum(rightValues);
  const below = context.belowPhrase[lang](boundary);
  const atLeast = context.atLeastPhrase[lang](boundary);
  const ob = (phrase: string) => oblique(lang, phrase, words.unit, words.unitOblique);
  const moved = classes[split]!.frequency;
  return {
    kind: "RANGE_RATIO_FROM_POLYGON",
    difficulty: "Hard",
    stem: tr(lang, {
      en: `What is the ratio of the number of ${below} to the number of ${atLeast}?`,
      hi: `${ob(below)} की संख्या का ${ob(atLeast)} की संख्या से अनुपात क्या है?`,
      pa: `${ob(below)} ਦੀ ਗਿਣਤੀ ਦਾ ${ob(atLeast)} ਦੀ ਗਿਣਤੀ ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    }),
    answer: ratioDisplay(left, right),
    candidates: ratioCandidates(left, right, [
      [left + moved, right - moved, "BOUNDARY_CLASS_ON_WRONG_SIDE"],
      [left - leftValues.at(-1)!, right + leftValues.at(-1)!, "LAST_LOWER_CLASS_ON_WRONG_SIDE"],
    ]),
    explanation: {
      keyIdea: tr(lang, {
        en: `The classes below ${boundary} form the first group and the classes from ${boundary} upward form the second; the two totals are then compared.`,
        hi: `${boundary} से नीचे के वर्ग पहला समूह और ${boundary} तथा उससे ऊपर के वर्ग दूसरा समूह बनाते हैं; दोनों के योग की तुलना की जाती है।`,
        pa: `${boundary} ਤੋਂ ਹੇਠਲੇ ਵਰਗ ਪਹਿਲਾ ਸਮੂਹ ਅਤੇ ${boundary} ਅਤੇ ਉਸ ਤੋਂ ਉੱਪਰ ਦੇ ਵਰਗ ਦੂਜਾ ਸਮੂਹ ਬਣਾਉਂਦੇ ਹਨ; ਦੋਹਾਂ ਦੇ ਜੋੜ ਦੀ ਤੁਲਨਾ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।`,
      }),
      steps: [
        `${cap(below)} = ${plusChain(leftValues)} = ${left}${end(lang)}`,
        `${cap(atLeast)} = ${plusChain(rightValues)} = ${right}${end(lang)}`,
        ratioStep(lang, left, right),
      ],
    },
    evidence: { leftStart: 0, leftEnd: split - 1, rightStart: split, rightEnd: classes.length - 1, surfaceId: 1 },
  };
}

function groupedMeanDraft(seed: string, c: Ctx): Di010Draft | null {
  const { lang, words, classes, total, h } = c;
  const mean = exactMean(classes);
  if (!mean) return null;
  const marks = classes.map((item) => item.classMark);
  const u = unitClause(lang, words.valueUnit);
  const v = variant(seed, "GROUPED_MEAN_FROM_POLYGON", 2);
  const stems: Record<L, string[]> = {
    en: [`What is the mean ${words.measureShort} of the ${words.unit}${u}?`, `What is the average ${words.measureShort} of the ${words.unit}${u}?`],
    hi: [`${words.measure} का माध्य${u} कितना है?`, `${words.measure} का औसत${u} कितना है?`],
    pa: [`${words.measure} ਦਾ ਮੱਧਮਾਨ${u} ਕਿੰਨਾ ਹੈ?`, `${words.measure} ਦੀ ਔਸਤ${u} ਕਿੰਨੀ ਹੈ?`],
  };
  const products = classes.map((item) => `${item.frequency}×${item.classMark}`);
  const candidates: Di010Candidate[] = [
    { text: String(mean.mean - h / 2), misconceptionId: "USE_LOWER_LIMITS", derivation: "Uses lower class limits instead of class marks." },
    { text: String(mean.mean + h / 2), misconceptionId: "USE_UPPER_LIMITS", derivation: "Uses upper class limits instead of class marks." },
  ];
  const plain = sum(marks);
  if (plain % classes.length === 0 && plain / classes.length !== mean.mean) candidates.push({ text: String(plain / classes.length), misconceptionId: "IGNORE_FREQUENCIES", derivation: "Averages the class marks without using the frequencies." });
  candidates.push(...nearbyNumbers(mean.mean, h >= 10 ? 2 : 1, "NEARBY_MEAN"));
  return {
    kind: "GROUPED_MEAN_FROM_POLYGON",
    difficulty: "Hard",
    stem: stems[lang][v]!,
    answer: String(mean.mean),
    candidates: candidates.filter((item) => Number(item.text) > 0),
    explanation: {
      keyIdea: tr(lang, {
        en: "The points of a frequency polygon stand at the class marks, and each class is represented by its class mark. Mean = (sum of frequency × class mark) ÷ total frequency.",
        hi: "आवृत्ति बहुभुज के बिंदु वर्ग-चिह्नों पर होते हैं, और हर वर्ग को उसके वर्ग-चिह्न से दर्शाया जाता है। माध्य = (आवृत्ति × वर्ग-चिह्न का योग) ÷ कुल आवृत्ति।",
        pa: "ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਦੇ ਬਿੰਦੂ ਵਰਗ-ਚਿੰਨ੍ਹਾਂ ਉੱਤੇ ਹੁੰਦੇ ਹਨ, ਅਤੇ ਹਰ ਵਰਗ ਨੂੰ ਉਸ ਦੇ ਵਰਗ-ਚਿੰਨ੍ਹ ਨਾਲ ਦਰਸਾਇਆ ਜਾਂਦਾ ਹੈ। ਮੱਧਮਾਨ = (ਬਾਰੰਬਾਰਤਾ × ਵਰਗ-ਚਿੰਨ੍ਹ ਦਾ ਜੋੜ) ÷ ਕੁੱਲ ਬਾਰੰਬਾਰਤਾ।",
      }),
      steps: [
        tr(lang, {
          en: `Class marks: ${marks.join(", ")}; frequencies: ${classes.map((item) => item.frequency).join(", ")}.`,
          hi: `वर्ग-चिह्न: ${marks.join(", ")}; आवृत्तियाँ: ${classes.map((item) => item.frequency).join(", ")}।`,
          pa: `ਵਰਗ-ਚਿੰਨ੍ਹ: ${marks.join(", ")}; ਬਾਰੰਬਾਰਤਾਵਾਂ: ${classes.map((item) => item.frequency).join(", ")}।`,
        }),
        tr(lang, {
          en: `Sum of frequency × class mark = ${products.join(" + ")} = ${mean.sumFx}; total frequency = ${total}.`,
          hi: `आवृत्ति × वर्ग-चिह्न का योग = ${products.join(" + ")} = ${mean.sumFx}; कुल आवृत्ति = ${total}।`,
          pa: `ਬਾਰੰਬਾਰਤਾ × ਵਰਗ-ਚਿੰਨ੍ਹ ਦਾ ਜੋੜ = ${products.join(" + ")} = ${mean.sumFx}; ਕੁੱਲ ਬਾਰੰਬਾਰਤਾ = ${total}।`,
        }),
        tr(lang, {
          en: `Mean = ${mean.sumFx} ÷ ${total} = ${mean.mean}.`,
          hi: `माध्य = ${mean.sumFx} ÷ ${total} = ${mean.mean}।`,
          pa: `ਮੱਧਮਾਨ = ${mean.sumFx} ÷ ${total} = ${mean.mean}।`,
        }),
      ],
      workingTable: {
        headers: [classWord(lang), tr(lang, { en: "Class mark", hi: "वर्ग-चिह्न", pa: "ਵਰਗ-ਚਿੰਨ੍ਹ" }), frequencyWord(lang), tr(lang, { en: "Frequency × class mark", hi: "आवृत्ति × वर्ग-चिह्न", pa: "ਬਾਰੰਬਾਰਤਾ × ਵਰਗ-ਚਿੰਨ੍ਹ" })],
        rows: classes.map((item) => [interval(item), String(item.classMark), String(item.frequency), String(item.frequency * item.classMark)]),
      },
    },
    evidence: { total, sumFx: mean.sumFx, surfaceId: v },
  };
}

function medianClassDraft(seed: string, c: Ctx): Di010Draft {
  const { lang, words, classes, total, cumulative } = c;
  const target = Math.ceil(total / 2);
  const medianIndex = cumulative.findIndex((value) => value >= target);
  const iv = interval(classes[medianIndex]!);
  const v = variant(seed, "MEDIAN_CLASS_FROM_POLYGON", 2);
  const stems: Record<L, string[]> = {
    en: [`In which class does the median ${words.measureShort} lie?`, "Which is the median class of the distribution shown by the frequency polygon?"],
    hi: [`${words.measure} की माध्यिका किस वर्ग में है?`, "आवृत्ति बहुभुज द्वारा दिखाए गए बंटन का माध्यिका वर्ग कौन-सा है?"],
    pa: [`${words.measure} ਦੀ ਮੱਧਿਕਾ ਕਿਹੜੇ ਵਰਗ ਵਿੱਚ ਹੈ?`, "ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਰਾਹੀਂ ਵਿਖਾਈ ਗਈ ਵੰਡ ਦਾ ਮੱਧਿਕਾ ਵਰਗ ਕਿਹੜਾ ਹੈ?"],
  };
  const halfLine = total % 2 === 0
    ? tr(lang, { en: `Total = ${total}, so half the total is ${target}.`, hi: `कुल = ${total}, इसलिए कुल का आधा ${target} है।`, pa: `ਕੁੱਲ = ${total}, ਇਸ ਲਈ ਕੁੱਲ ਦਾ ਅੱਧ ${target} ਹੈ।` })
    : tr(lang, { en: `Total = ${total}, so the middle value is the ${ordinal("en", target)} one.`, hi: `कुल = ${total}, इसलिए बीच वाला प्रेक्षण ${ordinal("hi", target)} है।`, pa: `ਕੁੱਲ = ${total}, ਇਸ ਲਈ ਵਿਚਕਾਰਲਾ ਪ੍ਰੇਖਣ ${ordinal("pa", target)} ਹੈ।` });
  return {
    kind: "MEDIAN_CLASS_FROM_POLYGON",
    difficulty: "Hard",
    stem: stems[lang][v]!,
    answer: iv,
    candidates: classCandidates(classes, medianIndex),
    explanation: {
      keyIdea: tr(lang, {
        en: "The median class is the first class whose cumulative frequency reaches half the total.",
        hi: "माध्यिका वर्ग वह पहला वर्ग है जिसकी संचयी आवृत्ति कुल के आधे तक पहुँच जाती है।",
        pa: "ਮੱਧਿਕਾ ਵਰਗ ਉਹ ਪਹਿਲਾ ਵਰਗ ਹੈ ਜਿਸ ਦੀ ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ ਕੁੱਲ ਦੇ ਅੱਧ ਤੱਕ ਪਹੁੰਚ ਜਾਂਦੀ ਹੈ।",
      }),
      steps: [
        halfLine,
        tr(lang, {
          en: `Cumulative frequencies: ${cumulative.join(", ")}.`,
          hi: `संचयी आवृत्तियाँ: ${cumulative.join(", ")}।`,
          pa: `ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾਵਾਂ: ${cumulative.join(", ")}।`,
        }),
        tr(lang, {
          en: `The first one to reach ${target} is ${cumulative[medianIndex]}, in the class ${iv}, so the median class is ${iv}.`,
          hi: `${target} तक पहुँचने वाली पहली संचयी आवृत्ति ${cumulative[medianIndex]} है, जो वर्ग ${iv} की है, इसलिए माध्यिका वर्ग ${iv} है।`,
          pa: `${target} ਤੱਕ ਪਹੁੰਚਣ ਵਾਲੀ ਪਹਿਲੀ ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ ${cumulative[medianIndex]} ਹੈ, ਜੋ ਵਰਗ ${iv} ਦੀ ਹੈ, ਇਸ ਲਈ ਮੱਧਿਕਾ ਵਰਗ ${iv} ਹੈ।`,
        }),
      ],
      workingTable: {
        headers: [classWord(lang), frequencyWord(lang), tr(lang, { en: "Cumulative frequency", hi: "संचयी आवृत्ति", pa: "ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ" })],
        rows: classes.map((item, index) => [interval(item), String(item.frequency), String(cumulative[index])]),
      },
    },
    evidence: { targetIndex: medianIndex, total, surfaceId: v },
  };
}

export function buildDi010DraftsV4(seed: string, stimulus: Di010Stimulus, tier: "TIER_I" | "TIER_II" = "TIER_I"): Di010Draft[] {
  const c = setup(stimulus, stimulus.language ?? "en");
  const drafts: (Di010Draft | null)[] = [
    constructionDraft(seed, c),
    readFrequencyDraft(seed, c),
    modalClassDraft(seed, c),
    intervalFromMarkDraft(seed, c),
    totalDraft(seed, c),
    rangeTotalDraft(seed, c),
    differenceDraft(seed, c),
    shareDraft(seed, c),
    histogramHeightDraft(seed, c),
    boundaryTotalDraft(seed, c),
    averagePerClassDraft(seed, c),
    endpointsDraft(seed, c),
    rangeRatioDraft(seed, c, tier),
    groupedMeanDraft(seed, c),
    medianClassDraft(seed, c),
  ];
  return drafts.filter((draft): draft is Di010Draft => draft !== null);
}
