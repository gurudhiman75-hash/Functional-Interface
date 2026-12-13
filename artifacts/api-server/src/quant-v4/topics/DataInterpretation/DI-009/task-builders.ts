import { pick, ratioDisplay, seededRandom } from "../DI-001/exact";
import {
  cumulativeOf,
  exactMean,
  exactMedian,
  exactMode,
  exactPercent,
  gcd,
  groupedContext,
  howMany,
  interval,
  joinList,
  ordinal,
  totalOf,
  uniqueModalIndex,
  whatPercent,
  type GroupedLang,
} from "../grouped-data-v1";
import type {
  Di009Difficulty,
  Di009Explanation,
  Di009HistogramBin,
  Di009Stimulus,
  Di009TaskKind,
} from "./types";

export type Di009Candidate = Readonly<{
  text: string;
  misconceptionId: string;
  derivation: string;
}>;

export type Di009Draft = Readonly<{
  kind: Di009TaskKind;
  difficulty: Di009Difficulty;
  stem: string;
  answer: string;
  candidates: readonly Di009Candidate[];
  explanation: Di009Explanation;
  evidence: Readonly<Record<string, number | string>>;
}>;

type L = GroupedLang;
type Tri = Readonly<Record<L, string>>;

const tr = (lang: L, text: Tri) => text[lang];
const end = (lang: L) => (lang === "en" ? "." : "।");
const cap = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

function oblique(lang: L, phrase: string, unit: string, unitOblique: string) {
  if (lang === "en" || !phrase.endsWith(unit)) return phrase;
  return phrase.slice(0, phrase.length - unit.length) + unitOblique;
}

function variant(seed: string, kind: Di009TaskKind, count: number) {
  return Math.floor(seededRandom(`${seed}:${kind}:surface`)() * count) % count;
}

function sum(values: readonly number[]) {
  return values.reduce((total, value) => total + value, 0);
}

function sumRange(bins: readonly Di009HistogramBin[], start: number, endIndex: number) {
  return sum(bins.slice(start, endIndex + 1).map((bin) => bin.frequency));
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

function cumulativeWord(lang: L) {
  return tr(lang, { en: "Cumulative frequency", hi: "संचयी आवृत्ति", pa: "ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ" });
}

function nearbyNumbers(answer: number, step: number, id: string): Di009Candidate[] {
  return [1, -1, 2, -2, 3, -3, 4]
    .map((shift) => answer + shift * step)
    .filter((value) => value > 0)
    .map((value, index) => ({ text: String(value), misconceptionId: `${id}_${index}`, derivation: "A nearby value from a small reading or arithmetic slip." }));
}

function nearbyPercents(answer: number, id: string): Di009Candidate[] {
  return [5, -5, 10, -10, 15, 20]
    .map((shift) => answer + shift)
    .filter((value) => value > 0 && value < 100)
    .map((value, index) => ({ text: `${value}%`, misconceptionId: `${id}_${index}`, derivation: "A nearby percentage from a small reading slip." }));
}

function classCandidates(bins: readonly Di009HistogramBin[], correctIndex: number): Di009Candidate[] {
  return bins
    .map((bin, index) => ({ bin, index }))
    .filter(({ index }) => index !== correctIndex)
    .sort((a, b) => Math.abs(a.index - correctIndex) - Math.abs(b.index - correctIndex) || a.index - b.index)
    .map(({ bin, index }) => ({ text: interval(bin), misconceptionId: `OTHER_CLASS_${index}`, derivation: `Picks the class ${interval(bin)} by a reading or counting slip.` }));
}

function unitClause(lang: L, valueUnit: string) {
  if (!valueUnit) return "";
  if (lang === "en") return `, in ${valueUnit}`;
  if (lang === "hi") return ` (${valueUnit} में)`;
  return ` (${valueUnit} ਵਿੱਚ)`;
}

type Ctx = ReturnType<typeof setup>;

function setup(stimulus: Di009Stimulus, lang: L) {
  const context = groupedContext(stimulus.contextId);
  const words = context.words[lang];
  return {
    lang,
    context,
    words,
    bins: stimulus.bins,
    total: totalOf(stimulus.bins),
    cumulative: cumulativeOf(stimulus.bins),
    km: howMany(lang, context),
    stop: end(lang),
  };
}

// ---------------------------------------------------------------------------
// Easy
// ---------------------------------------------------------------------------

function directFrequencyDraft(seed: string, c: Ctx): Di009Draft {
  const { lang, words, bins, km, stop } = c;
  const targetIndex = pick(seededRandom(`${seed}:direct:index`), bins.map((_, index) => index));
  const target = bins[targetIndex]!;
  const iv = interval(target);
  const v = variant(seed, "DIRECT_CLASS_FREQUENCY", 2);
  const stems: Record<L, string[]> = {
    en: [`How many ${words.unit} are in the class ${iv}?`, `According to the histogram, how many ${words.unit} fall in the class ${iv}?`],
    hi: [`वर्ग ${iv} में ${km} ${words.unit} हैं?`, `हिस्टोग्राम के अनुसार वर्ग ${iv} में ${km} ${words.unit} हैं?`],
    pa: [`ਵਰਗ ${iv} ਵਿੱਚ ${km} ${words.unit} ਹਨ?`, `ਹਿਸਟੋਗ੍ਰਾਮ ਅਨੁਸਾਰ ਵਰਗ ${iv} ਵਿੱਚ ${km} ${words.unit} ਹਨ?`],
  };
  return {
    kind: "DIRECT_CLASS_FREQUENCY",
    difficulty: "Easy",
    stem: stems[lang][v]!,
    answer: String(target.frequency),
    candidates: [
      ...bins.flatMap((bin, index) => (index === targetIndex - 1 || index === targetIndex + 1)
        ? [{ text: String(bin.frequency), misconceptionId: `NEIGHBOUR_CLASS_${index}`, derivation: `Reads the class ${interval(bin)} next to ${iv}.` }]
        : []),
      ...nearbyNumbers(target.frequency, 5, "NEARBY_HEIGHT"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "In a histogram with equal class widths, the height of each rectangle is the frequency of that class.",
        hi: "समान वर्ग-चौड़ाई वाले हिस्टोग्राम में हर आयत की ऊँचाई उस वर्ग की आवृत्ति होती है।",
        pa: "ਬਰਾਬਰ ਵਰਗ-ਚੌੜਾਈ ਵਾਲੇ ਹਿਸਟੋਗ੍ਰਾਮ ਵਿੱਚ ਹਰ ਆਯਤ ਦੀ ਉਚਾਈ ਉਸ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ ਹੁੰਦੀ ਹੈ।",
      }),
      steps: [
        tr(lang, {
          en: `The rectangle over ${iv} reaches ${target.frequency} on the vertical scale.`,
          hi: `वर्ग ${iv} पर बना आयत खड़े पैमाने पर ${target.frequency} तक पहुँचता है।`,
          pa: `ਵਰਗ ${iv} ਉੱਤੇ ਬਣਿਆ ਆਯਤ ਖੜ੍ਹਵੇਂ ਪੈਮਾਨੇ ਉੱਤੇ ${target.frequency} ਤੱਕ ਪਹੁੰਚਦਾ ਹੈ।`,
        }),
        tr(lang, {
          en: `So the class ${iv} has ${target.frequency} ${words.unit}.`,
          hi: `अतः वर्ग ${iv} में ${target.frequency} ${words.unit} हैं।`,
          pa: `ਸੋ ਵਰਗ ${iv} ਵਿੱਚ ${target.frequency} ${words.unit} ਹਨ।`,
        }),
      ],
    },
    evidence: { targetIndex, surfaceId: v },
  };
  void stop;
}

function totalFrequencyDraft(seed: string, c: Ctx): Di009Draft {
  const { lang, words, bins, km, total } = c;
  const frequencies = bins.map((bin) => bin.frequency);
  const v = variant(seed, "TOTAL_FREQUENCY", 2);
  const stems: Record<L, string[]> = {
    en: [`How many ${words.unit} are shown in the histogram altogether?`, `What is the total number of ${words.unit} shown in the histogram?`],
    hi: [`हिस्टोग्राम के अनुसार कुल ${km} ${words.unit} हैं?`, `हिस्टोग्राम में ${words.unitOblique} की कुल संख्या कितनी है?`],
    pa: [`ਹਿਸਟੋਗ੍ਰਾਮ ਅਨੁਸਾਰ ਕੁੱਲ ${km} ${words.unit} ਹਨ?`, `ਹਿਸਟੋਗ੍ਰਾਮ ਵਿੱਚ ${words.unitOblique} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`],
  };
  const top = Math.max(...frequencies);
  return {
    kind: "TOTAL_FREQUENCY",
    difficulty: "Easy",
    stem: stems[lang][v]!,
    answer: String(total),
    candidates: [
      { text: String(total - frequencies.at(-1)!), misconceptionId: "OMIT_LAST_CLASS", derivation: "Leaves out the last class." },
      { text: String(total - frequencies[0]!), misconceptionId: "OMIT_FIRST_CLASS", derivation: "Leaves out the first class." },
      { text: String(total - top), misconceptionId: "OMIT_TALLEST_CLASS", derivation: "Leaves out the tallest class." },
      { text: String(total + frequencies[Math.floor(frequencies.length / 2)]!), misconceptionId: "COUNT_ONE_CLASS_TWICE", derivation: "Counts a middle class twice." },
      ...nearbyNumbers(total, 10, "NEARBY_TOTAL"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "The total is the sum of the frequencies of all the classes.",
        hi: "कुल संख्या सभी वर्गों की आवृत्तियों का योग होती है।",
        pa: "ਕੁੱਲ ਗਿਣਤੀ ਸਾਰੇ ਵਰਗਾਂ ਦੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ਦਾ ਜੋੜ ਹੁੰਦੀ ਹੈ।",
      }),
      steps: [
        tr(lang, {
          en: `The ${bins.length} classes have frequencies ${joinList("en", frequencies.map(String))}.`,
          hi: `${bins.length} वर्गों की आवृत्तियाँ ${joinList("hi", frequencies.map(String))} हैं।`,
          pa: `${bins.length} ਵਰਗਾਂ ਦੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ${joinList("pa", frequencies.map(String))} ਹਨ।`,
        }),
        tr(lang, {
          en: `Total = ${plusChain(frequencies)} = ${total}.`,
          hi: `कुल = ${plusChain(frequencies)} = ${total}।`,
          pa: `ਕੁੱਲ = ${plusChain(frequencies)} = ${total}।`,
        }),
      ],
    },
    evidence: { surfaceId: v },
  };
}

function modalClassDraft(seed: string, c: Ctx): Di009Draft | null {
  const { lang, words, bins } = c;
  const modalIndex = uniqueModalIndex(bins);
  if (modalIndex === null) return null;
  const modal = bins[modalIndex]!;
  const iv = interval(modal);
  const v = variant(seed, "MODAL_CLASS_IDENTIFICATION", 2);
  const stems: Record<L, string[]> = {
    en: [`Which class has the most ${words.unit}?`, "Which is the modal class of this distribution?"],
    hi: [`किस वर्ग में सबसे अधिक ${words.unit} हैं?`, "इस बंटन का बहुलक वर्ग कौन-सा है?"],
    pa: [`ਕਿਹੜੇ ਵਰਗ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ${words.unit} ਹਨ?`, "ਇਸ ਵੰਡ ਦਾ ਬਹੁਲਕ ਵਰਗ ਕਿਹੜਾ ਹੈ?"],
  };
  return {
    kind: "MODAL_CLASS_IDENTIFICATION",
    difficulty: "Easy",
    stem: stems[lang][v]!,
    answer: iv,
    candidates: classCandidates(bins, modalIndex),
    explanation: {
      keyIdea: tr(lang, {
        en: "The modal class is the class with the highest frequency, shown by the tallest rectangle.",
        hi: "बहुलक वर्ग वह वर्ग है जिसकी आवृत्ति सबसे अधिक हो, यानी जिसका आयत सबसे ऊँचा हो।",
        pa: "ਬਹੁਲਕ ਵਰਗ ਉਹ ਵਰਗ ਹੈ ਜਿਸ ਦੀ ਬਾਰੰਬਾਰਤਾ ਸਭ ਤੋਂ ਵੱਧ ਹੋਵੇ, ਭਾਵ ਜਿਸ ਦਾ ਆਯਤ ਸਭ ਤੋਂ ਉੱਚਾ ਹੋਵੇ।",
      }),
      steps: [
        tr(lang, {
          en: `The highest frequency in the histogram is ${modal.frequency}.`,
          hi: `हिस्टोग्राम में सबसे अधिक आवृत्ति ${modal.frequency} है।`,
          pa: `ਹਿਸਟੋਗ੍ਰਾਮ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਬਾਰੰਬਾਰਤਾ ${modal.frequency} ਹੈ।`,
        }),
        tr(lang, {
          en: `It belongs to the class ${iv}, so the modal class is ${iv}.`,
          hi: `यह वर्ग ${iv} की है, इसलिए बहुलक वर्ग ${iv} है।`,
          pa: `ਇਹ ਵਰਗ ${iv} ਦੀ ਹੈ, ਇਸ ਲਈ ਬਹੁਲਕ ਵਰਗ ${iv} ਹੈ।`,
        }),
      ],
    },
    evidence: { modalIndex, surfaceId: v },
  };
}

// ---------------------------------------------------------------------------
// Medium
// ---------------------------------------------------------------------------

function classLines(lang: L, bins: readonly Di009HistogramBin[], start: number, endIndex: number) {
  const parts = bins.slice(start, endIndex + 1).map((bin) => `${interval(bin)}: ${bin.frequency}`);
  return tr(lang, {
    en: `Frequencies: ${parts.join(", ")}.`,
    hi: `आवृत्तियाँ: ${parts.join(", ")}।`,
    pa: `ਬਾਰੰਬਾਰਤਾਵਾਂ: ${parts.join(", ")}।`,
  });
}

function combinedRangeDraft(seed: string, c: Ctx): Di009Draft {
  const { lang, words, bins, km } = c;
  const width = pick(seededRandom(`${seed}:combined:width`), [2, 3] as const);
  const start = pick(seededRandom(`${seed}:combined:start`), Array.from({ length: bins.length - width + 1 }, (_, index) => index));
  const endIndex = start + width - 1;
  const answer = sumRange(bins, start, endIndex);
  const list = joinList(lang, bins.slice(start, endIndex + 1).map(interval));
  const v = variant(seed, "COMBINED_RANGE_TOTAL", 2);
  const stems: Record<L, string[]> = {
    en: [`How many ${words.unit} are in the classes ${list} together?`, `What is the total number of ${words.unit} in the classes ${list}?`],
    hi: [`वर्ग ${list} में मिलाकर ${km} ${words.unit} हैं?`, `वर्ग ${list} में ${words.unitOblique} की कुल संख्या कितनी है?`],
    pa: [`ਵਰਗ ${list} ਵਿੱਚ ਮਿਲਾ ਕੇ ${km} ${words.unit} ਹਨ?`, `ਵਰਗ ${list} ਵਿੱਚ ${words.unitOblique} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`],
  };
  const neighbour = start > 0 ? bins[start - 1]! : bins[endIndex + 1]!;
  const values = bins.slice(start, endIndex + 1).map((bin) => bin.frequency);
  return {
    kind: "COMBINED_RANGE_TOTAL",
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
        en: "The number in several classes together is the sum of their frequencies.",
        hi: "कई वर्गों में मिलाकर संख्या उन वर्गों की आवृत्तियों का योग होती है।",
        pa: "ਕਈ ਵਰਗਾਂ ਵਿੱਚ ਮਿਲਾ ਕੇ ਗਿਣਤੀ ਉਨ੍ਹਾਂ ਵਰਗਾਂ ਦੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ਦਾ ਜੋੜ ਹੁੰਦੀ ਹੈ।",
      }),
      steps: [
        classLines(lang, bins, start, endIndex),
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

function aboveBoundaryDraft(seed: string, c: Ctx): Di009Draft {
  const { lang, words, bins, km, context, total } = c;
  const startIndex = pick(seededRandom(`${seed}:above:index`), Array.from({ length: bins.length - 2 }, (_, index) => index + 1));
  const boundary = bins[startIndex]!.lower;
  const values = bins.slice(startIndex).map((bin) => bin.frequency);
  const answer = sum(values);
  const v = variant(seed, "ABOVE_BOUNDARY_TOTAL", 2);
  const q = v === 0 ? km : tr(lang, { en: "From the histogram, how many", hi: `हिस्टोग्राम के अनुसार ${km}`, pa: `ਹਿਸਟੋਗ੍ਰਾਮ ਅਨੁਸਾਰ ${km}` });
  const phrase = context.atLeastPhrase[lang](boundary);
  return {
    kind: "ABOVE_BOUNDARY_TOTAL",
    difficulty: "Medium",
    stem: context.atLeast[lang](q, boundary),
    answer: String(answer),
    candidates: [
      { text: String(total - answer), misconceptionId: "COUNT_BELOW_INSTEAD", derivation: "Counts the classes below the boundary instead." },
      { text: String(answer - bins[startIndex]!.frequency), misconceptionId: "SKIP_BOUNDARY_CLASS", derivation: "Leaves out the class that starts at the boundary." },
      { text: String(answer + bins[startIndex - 1]!.frequency), misconceptionId: "INCLUDE_CLASS_BELOW", derivation: "Also counts the class just below the boundary." },
      ...nearbyNumbers(answer, 5, "NEARBY_ABOVE"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: `Every class from ${boundary} upward counts, so the frequencies of those classes are added.`,
        hi: `${boundary} से शुरू होने वाला वर्ग और उसके बाद के सभी वर्ग गिने जाते हैं, इसलिए उनकी आवृत्तियों का योग लिया जाता है।`,
        pa: `${boundary} ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲਾ ਵਰਗ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦੇ ਸਾਰੇ ਵਰਗ ਗਿਣੇ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ਦਾ ਜੋੜ ਲਿਆ ਜਾਂਦਾ ਹੈ।`,
      }),
      steps: [
        classLines(lang, bins, startIndex, bins.length - 1),
        `${cap(phrase)} = ${plusChain(values)} = ${answer}${end(lang)}`,
      ],
    },
    evidence: { startIndex, boundary, surfaceId: v },
  };
  void words;
}

function belowBoundaryDraft(seed: string, c: Ctx): Di009Draft {
  const { lang, bins, km, context, total } = c;
  const endExclusive = pick(seededRandom(`${seed}:below:index`), Array.from({ length: bins.length - 2 }, (_, index) => index + 2));
  const boundary = bins[endExclusive]!.lower;
  const values = bins.slice(0, endExclusive).map((bin) => bin.frequency);
  const answer = sum(values);
  const v = variant(seed, "BELOW_BOUNDARY_TOTAL", 2);
  const q = v === 0 ? km : tr(lang, { en: "From the histogram, how many", hi: `हिस्टोग्राम के अनुसार ${km}`, pa: `ਹਿਸਟੋਗ੍ਰਾਮ ਅਨੁਸਾਰ ${km}` });
  const phrase = context.belowPhrase[lang](boundary);
  return {
    kind: "BELOW_BOUNDARY_TOTAL",
    difficulty: "Medium",
    stem: context.below[lang](q, boundary),
    answer: String(answer),
    candidates: [
      { text: String(total - answer), misconceptionId: "COUNT_ABOVE_INSTEAD", derivation: "Counts the classes at or above the boundary instead." },
      { text: String(answer + bins[endExclusive]!.frequency), misconceptionId: "INCLUDE_BOUNDARY_CLASS", derivation: "Also counts the class that starts at the boundary." },
      { text: String(answer - values.at(-1)!), misconceptionId: "STOP_ONE_CLASS_EARLY", derivation: "Stops one class before the boundary." },
      ...nearbyNumbers(answer, 5, "NEARBY_BELOW"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: `Only the classes that end at or before ${boundary} count, so their frequencies are added.`,
        hi: `केवल वे वर्ग गिने जाते हैं जो ${boundary} पर या उससे पहले समाप्त होते हैं, इसलिए उनकी आवृत्तियों का योग लिया जाता है।`,
        pa: `ਸਿਰਫ਼ ਉਹ ਵਰਗ ਗਿਣੇ ਜਾਂਦੇ ਹਨ ਜੋ ${boundary} ਉੱਤੇ ਜਾਂ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਖ਼ਤਮ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀਆਂ ਬਾਰੰਬਾਰਤਾਵਾਂ ਦਾ ਜੋੜ ਲਿਆ ਜਾਂਦਾ ਹੈ।`,
      }),
      steps: [
        classLines(lang, bins, 0, endExclusive - 1),
        `${cap(phrase)} = ${plusChain(values)} = ${answer}${end(lang)}`,
      ],
    },
    evidence: { endExclusive, boundary, surfaceId: v },
  };
}

function percentBelowDraft(seed: string, c: Ctx): Di009Draft | null {
  const { lang, bins, context, total, cumulative } = c;
  const options = Array.from({ length: bins.length - 1 }, (_, index) => index + 1)
    .filter((count) => exactPercent(cumulative[count - 1]!, total) !== null);
  if (!options.length) return null;
  const endExclusive = pick(seededRandom(`${seed}:percent-below:index`), options);
  const boundary = bins[endExclusive]!.lower;
  const values = bins.slice(0, endExclusive).map((bin) => bin.frequency);
  const part = sum(values);
  const percent = exactPercent(part, total)!;
  const phrase = context.belowPhrase[lang](boundary);
  const candidates: Di009Candidate[] = [
    { text: `${100 - percent}%`, misconceptionId: "PERCENT_AT_OR_ABOVE", derivation: "Finds the percentage at or above the boundary instead." },
  ];
  const withBoundary = exactPercent(part + bins[endExclusive]!.frequency, total);
  if (withBoundary !== null && withBoundary < 100) candidates.push({ text: `${withBoundary}%`, misconceptionId: "INCLUDE_BOUNDARY_CLASS", derivation: "Also counts the class that starts at the boundary." });
  const lastOnly = exactPercent(values.at(-1)!, total);
  if (lastOnly !== null) candidates.push({ text: `${lastOnly}%`, misconceptionId: "LAST_CLASS_ONLY", derivation: "Uses only the class just below the boundary." });
  candidates.push(...nearbyPercents(percent, "NEARBY_PERCENT"));
  return {
    kind: "PERCENT_BELOW_BOUNDARY",
    difficulty: "Medium",
    stem: context.below[lang](whatPercent(lang), boundary),
    answer: `${percent}%`,
    candidates,
    explanation: {
      keyIdea: tr(lang, {
        en: "Percentage = (number in the group ÷ total) × 100.",
        hi: "प्रतिशत = (समूह में संख्या ÷ कुल संख्या) × 100।",
        pa: "ਪ੍ਰਤੀਸ਼ਤ = (ਸਮੂਹ ਵਿੱਚ ਗਿਣਤੀ ÷ ਕੁੱਲ ਗਿਣਤੀ) × 100।",
      }),
      steps: [
        `${cap(phrase)} = ${plusChain(values)} = ${part}${end(lang)}`,
        tr(lang, { en: `Total = ${total}.`, hi: `कुल = ${total}।`, pa: `ਕੁੱਲ = ${total}।` }),
        tr(lang, {
          en: `Percentage = ${part} ÷ ${total} × 100 = ${percent}%.`,
          hi: `प्रतिशत = ${part} ÷ ${total} × 100 = ${percent}%।`,
          pa: `ਪ੍ਰਤੀਸ਼ਤ = ${part} ÷ ${total} × 100 = ${percent}%।`,
        }),
      ],
    },
    evidence: { endExclusive, boundary, surfaceId: 0 },
  };
}

function classShareDraft(seed: string, c: Ctx): Di009Draft | null {
  const { lang, words, bins, total } = c;
  const exact = bins.map((bin, index) => ({ index, percent: exactPercent(bin.frequency, total) })).filter((item) => item.percent !== null);
  if (!exact.length) return null;
  const choice = pick(seededRandom(`${seed}:share:index`), exact);
  const targetIndex = choice.index;
  const target = bins[targetIndex]!;
  const percent = choice.percent!;
  const iv = interval(target);
  const v = variant(seed, "CLASS_SHARE_OF_TOTAL", 2);
  const stems: Record<L, string[]> = {
    en: [`What percentage of the ${words.unit} are in the class ${iv}?`, `What percentage of all the ${words.unit} fall in the class ${iv}?`],
    hi: [`कितने प्रतिशत ${words.unit} वर्ग ${iv} में हैं?`, `वर्ग ${iv} में सभी ${words.unitOblique} का कितना प्रतिशत है?`],
    pa: [`ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${words.unit} ਵਰਗ ${iv} ਵਿੱਚ ਹਨ?`, `ਵਰਗ ${iv} ਵਿੱਚ ਸਾਰੇ ${words.unitOblique} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`],
  };
  const candidates: Di009Candidate[] = [];
  const neighbourIndex = targetIndex === bins.length - 1 ? targetIndex - 1 : targetIndex + 1;
  const neighbour = exactPercent(bins[neighbourIndex]!.frequency, total);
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
          en: `The class ${iv} has ${target.frequency} ${words.unit}, out of ${total} in all.`,
          hi: `वर्ग ${iv} में ${target.frequency} ${words.unit} हैं, और कुल ${total} हैं।`,
          pa: `ਵਰਗ ${iv} ਵਿੱਚ ${target.frequency} ${words.unit} ਹਨ, ਅਤੇ ਕੁੱਲ ${total} ਹਨ।`,
        }),
        tr(lang, {
          en: `Percentage = ${target.frequency} ÷ ${total} × 100 = ${percent}%.`,
          hi: `प्रतिशत = ${target.frequency} ÷ ${total} × 100 = ${percent}%।`,
          pa: `ਪ੍ਰਤੀਸ਼ਤ = ${target.frequency} ÷ ${total} × 100 = ${percent}%।`,
        }),
      ],
    },
    evidence: { targetIndex, surfaceId: v },
  };
}

function frequencyDifferenceDraft(seed: string, c: Ctx): Di009Draft {
  const { lang, words, bins, km } = c;
  const pairs: [number, number][] = [];
  for (let a = 0; a < bins.length; a += 1) {
    for (let b = a + 1; b < bins.length; b += 1) {
      if (bins[a]!.frequency !== bins[b]!.frequency) pairs.push([a, b]);
    }
  }
  const [leftIndex, rightIndex] = pick(seededRandom(`${seed}:difference:pair`), pairs);
  const bigIndex = bins[leftIndex]!.frequency > bins[rightIndex]!.frequency ? leftIndex : rightIndex;
  const smallIndex = bigIndex === leftIndex ? rightIndex : leftIndex;
  const big = bins[bigIndex]!;
  const small = bins[smallIndex]!;
  const answer = big.frequency - small.frequency;
  const v = variant(seed, "FREQUENCY_DIFFERENCE_BETWEEN_CLASSES", 2);
  const stems: Record<L, string[]> = {
    en: [`How many more ${words.unit} are in the class ${interval(big)} than in the class ${interval(small)}?`, `How many fewer ${words.unit} are in the class ${interval(small)} than in the class ${interval(big)}?`],
    hi: [`वर्ग ${interval(big)} में वर्ग ${interval(small)} से ${km} ${words.unit} अधिक हैं?`, `वर्ग ${interval(small)} में वर्ग ${interval(big)} से ${km} ${words.unit} कम हैं?`],
    pa: [`ਵਰਗ ${interval(big)} ਵਿੱਚ ਵਰਗ ${interval(small)} ਨਾਲੋਂ ${km} ${words.unit} ਵੱਧ ਹਨ?`, `ਵਰਗ ${interval(small)} ਵਿੱਚ ਵਰਗ ${interval(big)} ਨਾਲੋਂ ${km} ${words.unit} ਘੱਟ ਹਨ?`],
  };
  return {
    kind: "FREQUENCY_DIFFERENCE_BETWEEN_CLASSES",
    difficulty: "Medium",
    stem: stems[lang][v]!,
    answer: String(answer),
    candidates: [
      { text: String(big.frequency + small.frequency), misconceptionId: "ADD_INSTEAD", derivation: "Adds the two frequencies instead of subtracting." },
      { text: String(big.frequency), misconceptionId: "LARGER_ONLY", derivation: "Reports the larger frequency only." },
      { text: String(small.frequency), misconceptionId: "SMALLER_ONLY", derivation: "Reports the smaller frequency only." },
      ...nearbyNumbers(answer, 5, "NEARBY_DIFFERENCE"),
    ],
    explanation: {
      keyIdea: tr(lang, {
        en: "The gap between two classes is the larger frequency minus the smaller one.",
        hi: "दो वर्गों का अंतर बड़ी आवृत्ति में से छोटी आवृत्ति घटाकर मिलता है।",
        pa: "ਦੋ ਵਰਗਾਂ ਦਾ ਫ਼ਰਕ ਵੱਡੀ ਬਾਰੰਬਾਰਤਾ ਵਿੱਚੋਂ ਛੋਟੀ ਬਾਰੰਬਾਰਤਾ ਘਟਾ ਕੇ ਮਿਲਦਾ ਹੈ।",
      }),
      steps: [
        tr(lang, {
          en: `The class ${interval(big)} has ${big.frequency} and the class ${interval(small)} has ${small.frequency}.`,
          hi: `वर्ग ${interval(big)} में ${big.frequency} और वर्ग ${interval(small)} में ${small.frequency} हैं।`,
          pa: `ਵਰਗ ${interval(big)} ਵਿੱਚ ${big.frequency} ਅਤੇ ਵਰਗ ${interval(small)} ਵਿੱਚ ${small.frequency} ਹਨ।`,
        }),
        tr(lang, {
          en: `Difference = ${big.frequency} − ${small.frequency} = ${answer}.`,
          hi: `अंतर = ${big.frequency} − ${small.frequency} = ${answer}।`,
          pa: `ਫ਼ਰਕ = ${big.frequency} − ${small.frequency} = ${answer}।`,
        }),
      ],
    },
    evidence: { leftIndex, rightIndex, surfaceId: v },
  };
}

// ---------------------------------------------------------------------------
// Hard
// ---------------------------------------------------------------------------

function ratioStep(lang: L, left: number, right: number) {
  const g = gcd(left, right);
  const reduced = ratioDisplay(left, right);
  if (g === 1) {
    return tr(lang, { en: `Ratio = ${reduced}.`, hi: `अनुपात = ${reduced}।`, pa: `ਅਨੁਪਾਤ = ${reduced}।` });
  }
  return tr(lang, {
    en: `Ratio = ${left}:${right} = ${reduced} (dividing both by ${g}).`,
    hi: `अनुपात = ${left}:${right} = ${reduced} (दोनों को ${g} से भाग देकर)।`,
    pa: `ਅਨੁਪਾਤ = ${left}:${right} = ${reduced} (ਦੋਹਾਂ ਨੂੰ ${g} ਨਾਲ ਵੰਡ ਕੇ)।`,
  });
}

function ratioCandidates(left: number, right: number, extras: readonly [number, number, string][]): Di009Candidate[] {
  const answer = ratioDisplay(left, right);
  const out: Di009Candidate[] = [{ text: ratioDisplay(right, left), misconceptionId: "REVERSED_RATIO", derivation: "Writes the ratio in the reverse order." }];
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

function rangeRatioDraft(seed: string, c: Ctx, tier: "TIER_I" | "TIER_II"): Di009Draft {
  const { lang, words, bins, context } = c;
  if (tier === "TIER_I") {
    const pairs: [number, number][] = [];
    for (let a = 0; a < bins.length; a += 1) for (let b = 0; b < bins.length; b += 1) if (a !== b && bins[a]!.frequency !== bins[b]!.frequency) pairs.push([a, b]);
    const [a, b] = pick(seededRandom(`${seed}:ratio:pair`), pairs);
    const left = bins[a]!.frequency;
    const right = bins[b]!.frequency;
    const A = interval(bins[a]!);
    const B = interval(bins[b]!);
    return {
      kind: "RANGE_RATIO",
      difficulty: "Hard",
      stem: tr(lang, {
        en: `What is the ratio of the number of ${words.unit} in the class ${A} to the number in the class ${B}?`,
        hi: `वर्ग ${A} में ${words.unitOblique} की संख्या का वर्ग ${B} में ${words.unitOblique} की संख्या से अनुपात क्या है?`,
        pa: `ਵਰਗ ${A} ਵਿੱਚ ${words.unitOblique} ਦੀ ਗਿਣਤੀ ਦਾ ਵਰਗ ${B} ਵਿੱਚ ${words.unitOblique} ਦੀ ਗਿਣਤੀ ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      }),
      answer: ratioDisplay(left, right),
      candidates: ratioCandidates(left, right, [
        [bins[Math.min(bins.length - 1, a + 1)]!.frequency, right, "NEIGHBOUR_OF_FIRST"],
        [left, bins[Math.max(0, b - 1)]!.frequency, "NEIGHBOUR_OF_SECOND"],
      ]),
      explanation: {
        keyIdea: tr(lang, {
          en: "A ratio compares the two numbers in the order asked, and is then reduced by their highest common factor.",
          hi: "अनुपात दोनों संख्याओं की पूछे गए क्रम में तुलना है, जिसे उनके महत्तम समापवर्तक से भाग देकर सरल रूप में लिखा जाता है।",
          pa: "ਅਨੁਪਾਤ ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਦੀ ਪੁੱਛੇ ਕ੍ਰਮ ਵਿੱਚ ਤੁਲਨਾ ਹੈ, ਜਿਸ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮਹੱਤਮ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਨਾਲ ਵੰਡ ਕੇ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ।",
        }),
        steps: [
          tr(lang, {
            en: `The class ${A} has ${left} and the class ${B} has ${right}.`,
            hi: `वर्ग ${A} में ${left} और वर्ग ${B} में ${right} हैं।`,
            pa: `ਵਰਗ ${A} ਵਿੱਚ ${left} ਅਤੇ ਵਰਗ ${B} ਵਿੱਚ ${right} ਹਨ।`,
          }),
          ratioStep(lang, left, right),
        ],
      },
      evidence: { leftStart: a, leftEnd: a, rightStart: b, rightEnd: b, surfaceId: 0 },
    };
  }

  const split = pick(seededRandom(`${seed}:ratio:split`), Array.from({ length: bins.length - 3 }, (_, index) => index + 2));
  const boundary = bins[split]!.lower;
  const leftValues = bins.slice(0, split).map((bin) => bin.frequency);
  const rightValues = bins.slice(split).map((bin) => bin.frequency);
  const left = sum(leftValues);
  const right = sum(rightValues);
  const below = context.belowPhrase[lang](boundary);
  const atLeast = context.atLeastPhrase[lang](boundary);
  const ob = (phrase: string) => oblique(lang, phrase, words.unit, words.unitOblique);
  const moved = bins[split]!.frequency;
  return {
    kind: "RANGE_RATIO",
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
        hi: `${boundary} से नीचे के वर्ग पहला समूह और ${boundary} से आगे के वर्ग दूसरा समूह बनाते हैं; दोनों के योग की तुलना की जाती है।`,
        pa: `${boundary} ਤੋਂ ਹੇਠਲੇ ਵਰਗ ਪਹਿਲਾ ਸਮੂਹ ਅਤੇ ${boundary} ਤੋਂ ਅੱਗੇ ਦੇ ਵਰਗ ਦੂਜਾ ਸਮੂਹ ਬਣਾਉਂਦੇ ਹਨ; ਦੋਹਾਂ ਦੇ ਜੋੜ ਦੀ ਤੁਲਨਾ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।`,
      }),
      steps: [
        `${cap(below)} = ${plusChain(leftValues)} = ${left}${end(lang)}`,
        `${cap(atLeast)} = ${plusChain(rightValues)} = ${right}${end(lang)}`,
        ratioStep(lang, left, right),
      ],
    },
    evidence: { leftStart: 0, leftEnd: split - 1, rightStart: split, rightEnd: bins.length - 1, surfaceId: 1 },
  };
}

function cumulativeTable(lang: L, bins: readonly Di009HistogramBin[], cumulative: readonly number[]) {
  return {
    headers: [classWord(lang), frequencyWord(lang), cumulativeWord(lang)],
    rows: bins.map((bin, index) => [interval(bin), String(bin.frequency), String(cumulative[index])]),
  };
}

function medianClassDraft(seed: string, c: Ctx): Di009Draft {
  const { lang, words, bins, total, cumulative } = c;
  const target = Math.ceil(total / 2);
  const medianIndex = cumulative.findIndex((value) => value >= target);
  const iv = interval(bins[medianIndex]!);
  const v = variant(seed, "MEDIAN_CLASS_IDENTIFICATION", 2);
  const stems: Record<L, string[]> = {
    en: [`In which class does the median ${words.measureShort} lie?`, "Which is the median class of this distribution?"],
    hi: [`${words.measure} की माध्यिका किस वर्ग में है?`, "इस बंटन का माध्यिका वर्ग कौन-सा है?"],
    pa: [`${words.measure} ਦੀ ਮੱਧਿਕਾ ਕਿਹੜੇ ਵਰਗ ਵਿੱਚ ਹੈ?`, "ਇਸ ਵੰਡ ਦਾ ਮੱਧਿਕਾ ਵਰਗ ਕਿਹੜਾ ਹੈ?"],
  };
  const halfLine = total % 2 === 0
    ? tr(lang, { en: `Total = ${total}, so half the total is ${target}.`, hi: `कुल = ${total}, इसलिए कुल का आधा ${target} है।`, pa: `ਕੁੱਲ = ${total}, ਇਸ ਲਈ ਕੁੱਲ ਦਾ ਅੱਧ ${target} ਹੈ।` })
    : tr(lang, { en: `Total = ${total}, so the middle value is the ${ordinal("en", target)} one.`, hi: `कुल = ${total}, इसलिए बीच वाला प्रेक्षण ${ordinal("hi", target)} है।`, pa: `ਕੁੱਲ = ${total}, ਇਸ ਲਈ ਵਿਚਕਾਰਲਾ ਪ੍ਰੇਖਣ ${ordinal("pa", target)} ਹੈ।` });
  return {
    kind: "MEDIAN_CLASS_IDENTIFICATION",
    difficulty: "Hard",
    stem: stems[lang][v]!,
    answer: iv,
    candidates: classCandidates(bins, medianIndex),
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
      workingTable: cumulativeTable(lang, bins, cumulative),
    },
    evidence: { medianIndex, total, surfaceId: v },
  };
}

function kthObservationDraft(seed: string, c: Ctx): Di009Draft {
  const { lang, words, bins, total, cumulative } = c;
  const fractions = [
    { n: 2, d: 5 },
    { n: 3, d: 5 },
    { n: 1, d: 4 },
    { n: 3, d: 4 },
    { n: 1, d: 5 },
    { n: 4, d: 5 },
  ].filter((f) => (total * f.n) % f.d === 0);
  const fraction = pick(seededRandom(`${seed}:kth:fraction`), fractions);
  const rank = (total * fraction.n) / fraction.d;
  const targetIndex = cumulative.findIndex((value) => value >= rank);
  const iv = interval(bins[targetIndex]!);
  const stem = tr(lang, {
    en: `When the ${words.measurePlural} are arranged in ascending order, in which class does the ${ordinal("en", rank)} ${words.measureSingular} lie?`,
    hi: `${words.measurePlural} को आरोही क्रम में रखने पर ${ordinal("hi", rank)} प्रेक्षण किस वर्ग में आता है?`,
    pa: `${words.measurePlural} ਨੂੰ ਵਧਦੇ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਣ ਉੱਤੇ ${ordinal("pa", rank)} ਪ੍ਰੇਖਣ ਕਿਹੜੇ ਵਰਗ ਵਿੱਚ ਆਉਂਦਾ ਹੈ?`,
  });
  const reachLine = targetIndex === 0
    ? tr(lang, {
      en: `The first class ${iv} alone holds ${cumulative[0]} values, which already covers position ${rank}.`,
      hi: `पहले वर्ग ${iv} में ही ${cumulative[0]} प्रेक्षण हैं, जिनमें स्थान ${rank} आ जाता है।`,
      pa: `ਪਹਿਲੇ ਵਰਗ ${iv} ਵਿੱਚ ਹੀ ${cumulative[0]} ਪ੍ਰੇਖਣ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਸਥਾਨ ${rank} ਆ ਜਾਂਦਾ ਹੈ।`,
    })
    : tr(lang, {
      en: `Up to ${interval(bins[targetIndex - 1]!)} there are ${cumulative[targetIndex - 1]} values; up to ${iv} there are ${cumulative[targetIndex]}.`,
      hi: `वर्ग ${interval(bins[targetIndex - 1]!)} तक ${cumulative[targetIndex - 1]} प्रेक्षण हैं; वर्ग ${iv} तक ${cumulative[targetIndex]} हैं।`,
      pa: `ਵਰਗ ${interval(bins[targetIndex - 1]!)} ਤੱਕ ${cumulative[targetIndex - 1]} ਪ੍ਰੇਖਣ ਹਨ; ਵਰਗ ${iv} ਤੱਕ ${cumulative[targetIndex]} ਹਨ।`,
    });
  return {
    kind: "KTH_OBSERVATION_CLASS",
    difficulty: "Hard",
    stem,
    answer: iv,
    candidates: classCandidates(bins, targetIndex),
    explanation: {
      keyIdea: tr(lang, {
        en: "A cumulative frequency tells how many values lie up to the end of a class, so the value at a given position lies in the first class whose cumulative frequency reaches that position.",
        hi: "संचयी आवृत्ति बताती है कि किसी वर्ग के अंत तक कितने प्रेक्षण आ चुके हैं, इसलिए किसी स्थान वाला प्रेक्षण उस पहले वर्ग में होता है जिसकी संचयी आवृत्ति उस स्थान तक पहुँचती है।",
        pa: "ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ ਦੱਸਦੀ ਹੈ ਕਿ ਕਿਸੇ ਵਰਗ ਦੇ ਅੰਤ ਤੱਕ ਕਿੰਨੇ ਪ੍ਰੇਖਣ ਆ ਚੁੱਕੇ ਹਨ, ਇਸ ਲਈ ਕਿਸੇ ਸਥਾਨ ਵਾਲਾ ਪ੍ਰੇਖਣ ਉਸ ਪਹਿਲੇ ਵਰਗ ਵਿੱਚ ਹੁੰਦਾ ਹੈ ਜਿਸ ਦੀ ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ ਉਸ ਸਥਾਨ ਤੱਕ ਪਹੁੰਚਦੀ ਹੈ।",
      }),
      steps: [
        tr(lang, {
          en: `Cumulative frequencies: ${cumulative.join(", ")}.`,
          hi: `संचयी आवृत्तियाँ: ${cumulative.join(", ")}।`,
          pa: `ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾਵਾਂ: ${cumulative.join(", ")}।`,
        }),
        reachLine,
        tr(lang, {
          en: `So the ${ordinal("en", rank)} value lies in the class ${iv}.`,
          hi: `अतः ${ordinal("hi", rank)} प्रेक्षण वर्ग ${iv} में है।`,
          pa: `ਸੋ ${ordinal("pa", rank)} ਪ੍ਰੇਖਣ ਵਰਗ ${iv} ਵਿੱਚ ਹੈ।`,
        }),
      ],
      workingTable: cumulativeTable(lang, bins, cumulative),
    },
    evidence: { rank, targetIndex, surfaceId: 0 },
  };
}

function groupedMeanDraft(seed: string, c: Ctx): Di009Draft | null {
  const { lang, words, bins, total } = c;
  const mean = exactMean(bins);
  if (!mean) return null;
  const marks = bins.map((bin) => (bin.lower + bin.upper) / 2);
  const h = bins[0]!.upper - bins[0]!.lower;
  const u = unitClause(lang, words.valueUnit);
  const v = variant(seed, "APPROX_GROUPED_MEAN_FROM_HISTOGRAM", 2);
  const stems: Record<L, string[]> = {
    en: [`What is the mean ${words.measureShort} of the ${words.unit}${u}?`, `What is the average ${words.measureShort} of the ${words.unit}${u}?`],
    hi: [`${words.measure} का माध्य${u} कितना है?`, `${words.measure} का औसत${u} कितना है?`],
    pa: [`${words.measure} ਦਾ ਮੱਧਮਾਨ${u} ਕਿੰਨਾ ਹੈ?`, `${words.measure} ਦੀ ਔਸਤ${u} ਕਿੰਨੀ ਹੈ?`],
  };
  const products = bins.map((bin, index) => `${bin.frequency}×${marks[index]}`);
  const candidates: Di009Candidate[] = [
    { text: String(mean.mean - h / 2), misconceptionId: "USE_LOWER_LIMITS", derivation: "Uses lower class limits instead of class marks." },
    { text: String(mean.mean + h / 2), misconceptionId: "USE_UPPER_LIMITS", derivation: "Uses upper class limits instead of class marks." },
  ];
  const plain = sum(marks);
  if (plain % bins.length === 0 && plain / bins.length !== mean.mean) candidates.push({ text: String(plain / bins.length), misconceptionId: "IGNORE_FREQUENCIES", derivation: "Averages the class marks without using the frequencies." });
  candidates.push(...nearbyNumbers(mean.mean, Math.max(1, h / 5), "NEARBY_MEAN"));
  return {
    kind: "APPROX_GROUPED_MEAN_FROM_HISTOGRAM",
    difficulty: "Hard",
    stem: stems[lang][v]!,
    answer: String(mean.mean),
    candidates,
    explanation: {
      keyIdea: tr(lang, {
        en: "In grouped data each class is represented by its class mark, the middle of the class. Mean = (sum of frequency × class mark) ÷ total frequency.",
        hi: "समूहित आँकड़ों में हर वर्ग को उसके वर्ग-चिह्न, यानी वर्ग के बीच के मान, से दर्शाया जाता है। माध्य = (आवृत्ति × वर्ग-चिह्न का योग) ÷ कुल आवृत्ति।",
        pa: "ਸਮੂਹਿਤ ਅੰਕੜਿਆਂ ਵਿੱਚ ਹਰ ਵਰਗ ਨੂੰ ਉਸ ਦੇ ਵਰਗ-ਚਿੰਨ੍ਹ, ਭਾਵ ਵਰਗ ਦੇ ਵਿਚਕਾਰਲੇ ਅੰਕ, ਨਾਲ ਦਰਸਾਇਆ ਜਾਂਦਾ ਹੈ। ਮੱਧਮਾਨ = (ਬਾਰੰਬਾਰਤਾ × ਵਰਗ-ਚਿੰਨ੍ਹ ਦਾ ਜੋੜ) ÷ ਕੁੱਲ ਬਾਰੰਬਾਰਤਾ।",
      }),
      steps: [
        tr(lang, {
          en: `Class marks: ${marks.join(", ")}.`,
          hi: `वर्ग-चिह्न: ${marks.join(", ")}।`,
          pa: `ਵਰਗ-ਚਿੰਨ੍ਹ: ${marks.join(", ")}।`,
        }),
        tr(lang, {
          en: `Sum of frequency × class mark = ${products.join(" + ")} = ${mean.sumFx}.`,
          hi: `आवृत्ति × वर्ग-चिह्न का योग = ${products.join(" + ")} = ${mean.sumFx}।`,
          pa: `ਬਾਰੰਬਾਰਤਾ × ਵਰਗ-ਚਿੰਨ੍ਹ ਦਾ ਜੋੜ = ${products.join(" + ")} = ${mean.sumFx}।`,
        }),
        tr(lang, {
          en: `Mean = ${mean.sumFx} ÷ ${total} = ${mean.mean}.`,
          hi: `माध्य = ${mean.sumFx} ÷ ${total} = ${mean.mean}।`,
          pa: `ਮੱਧਮਾਨ = ${mean.sumFx} ÷ ${total} = ${mean.mean}।`,
        }),
      ],
      workingTable: {
        headers: [classWord(lang), frequencyWord(lang), tr(lang, { en: "Class mark", hi: "वर्ग-चिह्न", pa: "ਵਰਗ-ਚਿੰਨ੍ਹ" }), tr(lang, { en: "Frequency × class mark", hi: "आवृत्ति × वर्ग-चिह्न", pa: "ਬਾਰੰਬਾਰਤਾ × ਵਰਗ-ਚਿੰਨ੍ਹ" })],
        rows: bins.map((bin, index) => [interval(bin), String(bin.frequency), String(marks[index]), String(bin.frequency * marks[index]!)]),
      },
    },
    evidence: { total, sumFx: mean.sumFx, surfaceId: v },
  };
}

function groupedModeDraft(seed: string, c: Ctx): Di009Draft | null {
  const { lang, words, bins } = c;
  const mode = exactMode(bins);
  if (!mode) return null;
  const modal = bins[mode.index]!;
  const iv = interval(modal);
  const u = unitClause(lang, words.valueUnit);
  const v = variant(seed, "APPROX_GROUPED_MODE_FROM_HISTOGRAM", 2);
  const stems: Record<L, string[]> = {
    en: [`What is the mode of the ${words.measure}${u}?`, `What is the modal ${words.measureShort} of the ${words.unit}${u}?`],
    hi: [`${words.measure} का बहुलक${u} कितना है?`, `${words.measure} का बहुलक${u} क्या है?`],
    pa: [`${words.measure} ਦਾ ਬਹੁਲਕ${u} ਕਿੰਨਾ ਹੈ?`, `${words.measure} ਦਾ ਬਹੁਲਕ${u} ਕੀ ਹੈ?`],
  };
  const quotient = mode.numerator / mode.denominator;
  const candidates: Di009Candidate[] = [
    { text: String(mode.l + mode.h / 2), misconceptionId: "MODAL_CLASS_MARK", derivation: "Gives the middle of the modal class." },
    { text: String(mode.l), misconceptionId: "MODAL_LOWER_LIMIT", derivation: "Gives the lower limit of the modal class." },
    { text: String(modal.upper), misconceptionId: "MODAL_UPPER_LIMIT", derivation: "Gives the upper limit of the modal class." },
  ];
  const swapped = (mode.f1 - mode.f2) * mode.h;
  if (swapped % mode.denominator === 0) candidates.push({ text: String(mode.l + swapped / mode.denominator), misconceptionId: "USE_NEXT_CLASS_IN_NUMERATOR", derivation: "Uses the frequency of the class after the modal class in the numerator." });
  candidates.push(...nearbyNumbers(mode.mode, Math.max(1, mode.h / 5), "NEARBY_MODE"));
  return {
    kind: "APPROX_GROUPED_MODE_FROM_HISTOGRAM",
    difficulty: "Hard",
    stem: stems[lang][v]!,
    answer: String(mode.mode),
    candidates,
    explanation: {
      keyIdea: tr(lang, {
        en: "Mode = l + (f1 − f0) × h ÷ (2f1 − f0 − f2), where l is the lower limit of the modal class, h is the class width, f1 is the frequency of the modal class, and f0 and f2 are the frequencies of the classes just before and just after it.",
        hi: "बहुलक = बहुलक वर्ग की निम्न सीमा + (बहुलक वर्ग की आवृत्ति − उससे पहले वाले वर्ग की आवृत्ति) × वर्ग-चौड़ाई ÷ (2 × बहुलक वर्ग की आवृत्ति − पहले वाले वर्ग की आवृत्ति − बाद वाले वर्ग की आवृत्ति)।",
        pa: "ਬਹੁਲਕ = ਬਹੁਲਕ ਵਰਗ ਦੀ ਹੇਠਲੀ ਸੀਮਾ + (ਬਹੁਲਕ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ − ਉਸ ਤੋਂ ਪਹਿਲੇ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ) × ਵਰਗ-ਚੌੜਾਈ ÷ (2 × ਬਹੁਲਕ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ − ਪਹਿਲੇ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ − ਅਗਲੇ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ)।",
      }),
      steps: [
        tr(lang, {
          en: `The modal class is ${iv}, with the highest frequency ${mode.f1}.`,
          hi: `बहुलक वर्ग ${iv} है, जिसकी आवृत्ति सबसे अधिक ${mode.f1} है।`,
          pa: `ਬਹੁਲਕ ਵਰਗ ${iv} ਹੈ, ਜਿਸ ਦੀ ਬਾਰੰਬਾਰਤਾ ਸਭ ਤੋਂ ਵੱਧ ${mode.f1} ਹੈ।`,
        }),
        tr(lang, {
          en: `l = ${mode.l}, h = ${mode.h}, f0 = ${mode.f0} (class before), f2 = ${mode.f2} (class after).`,
          hi: `निम्न सीमा = ${mode.l}, वर्ग-चौड़ाई = ${mode.h}, पहले वाले वर्ग की आवृत्ति = ${mode.f0}, बाद वाले वर्ग की आवृत्ति = ${mode.f2}।`,
          pa: `ਹੇਠਲੀ ਸੀਮਾ = ${mode.l}, ਵਰਗ-ਚੌੜਾਈ = ${mode.h}, ਪਹਿਲੇ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ = ${mode.f0}, ਅਗਲੇ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ = ${mode.f2}।`,
        }),
        `${tr(lang, { en: "Mode", hi: "बहुलक", pa: "ਬਹੁਲਕ" })} = ${mode.l} + (${mode.f1} − ${mode.f0}) × ${mode.h} ÷ (2 × ${mode.f1} − ${mode.f0} − ${mode.f2}) = ${mode.l} + ${mode.numerator} ÷ ${mode.denominator} = ${mode.l} + ${quotient} = ${mode.mode}${end(lang)}`,
      ],
      workingTable: {
        headers: [classWord(lang), frequencyWord(lang)],
        rows: [mode.index - 1, mode.index, mode.index + 1].map((index) => [interval(bins[index]!), String(bins[index]!.frequency)]),
      },
    },
    evidence: { modalIndex: mode.index, f0: mode.f0, f1: mode.f1, f2: mode.f2, denominator: mode.denominator, numerator: mode.numerator, surfaceId: v },
  };
}

function medianValueDraft(seed: string, c: Ctx): Di009Draft | null {
  const { lang, words, bins, cumulative } = c;
  const median = exactMedian(bins);
  if (!median) return null;
  const iv = interval(bins[median.index]!);
  const u = unitClause(lang, words.valueUnit);
  const v = variant(seed, "MEDIAN_VALUE_FROM_HISTOGRAM", 2);
  const stems: Record<L, string[]> = {
    en: [`What is the median ${words.measureShort} of the ${words.unit}${u}?`, `What is the median of the ${words.measure}${u}?`],
    hi: [`${words.measure} की माध्यिका${u} कितनी है?`, `${words.measure} की माध्यिका${u} क्या है?`],
    pa: [`${words.measure} ਦੀ ਮੱਧਿਕਾ${u} ਕਿੰਨੀ ਹੈ?`, `${words.measure} ਦੀ ਮੱਧਿਕਾ${u} ਕੀ ਹੈ?`],
  };
  const quotient = (median.half - median.cfBefore) * median.h / median.f;
  const upper = bins[median.index]!.upper;
  const candidates: Di009Candidate[] = [
    { text: String(median.l + median.h / 2), misconceptionId: "MEDIAN_CLASS_MARK", derivation: "Gives the middle of the median class." },
    { text: String(median.l), misconceptionId: "MEDIAN_LOWER_LIMIT", derivation: "Gives the lower limit of the median class." },
    { text: String(upper), misconceptionId: "MEDIAN_UPPER_LIMIT", derivation: "Gives the upper limit of the median class." },
  ];
  const wrongCf = (median.half - (median.index >= 2 ? cumulative[median.index - 2]! : 0)) * median.h;
  if (wrongCf % median.f === 0) candidates.push({ text: String(median.l + wrongCf / median.f), misconceptionId: "WRONG_CUMULATIVE_FREQUENCY", derivation: "Uses the cumulative frequency two classes back." });
  candidates.push(...nearbyNumbers(median.median, Math.max(1, median.h / 5), "NEARBY_MEDIAN"));
  return {
    kind: "MEDIAN_VALUE_FROM_HISTOGRAM",
    difficulty: "Hard",
    stem: stems[lang][v]!,
    answer: String(median.median),
    candidates,
    explanation: {
      keyIdea: tr(lang, {
        en: "Median = l + (N/2 − cf) × h ÷ f, where N is the total, l and f are the lower limit and frequency of the median class, cf is the cumulative frequency before it, and h is the class width.",
        hi: "माध्यिका = माध्यिका वर्ग की निम्न सीमा + (कुल का आधा − उससे पहले की संचयी आवृत्ति) × वर्ग-चौड़ाई ÷ माध्यिका वर्ग की आवृत्ति।",
        pa: "ਮੱਧਿਕਾ = ਮੱਧਿਕਾ ਵਰਗ ਦੀ ਹੇਠਲੀ ਸੀਮਾ + (ਕੁੱਲ ਦਾ ਅੱਧ − ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ) × ਵਰਗ-ਚੌੜਾਈ ÷ ਮੱਧਿਕਾ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ।",
      }),
      steps: [
        tr(lang, {
          en: `N = ${median.total}, so N/2 = ${median.half}.`,
          hi: `कुल = ${median.total}, इसका आधा = ${median.half}।`,
          pa: `ਕੁੱਲ = ${median.total}, ਇਸ ਦਾ ਅੱਧ = ${median.half}।`,
        }),
        tr(lang, {
          en: `Cumulative frequencies: ${cumulative.join(", ")}. The first to pass ${median.half} is ${cumulative[median.index]}, so the median class is ${iv}.`,
          hi: `संचयी आवृत्तियाँ: ${cumulative.join(", ")}। ${median.half} को पार करने वाली पहली संचयी आवृत्ति ${cumulative[median.index]} है, इसलिए माध्यिका वर्ग ${iv} है।`,
          pa: `ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾਵਾਂ: ${cumulative.join(", ")}। ${median.half} ਨੂੰ ਪਾਰ ਕਰਨ ਵਾਲੀ ਪਹਿਲੀ ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ ${cumulative[median.index]} ਹੈ, ਇਸ ਲਈ ਮੱਧਿਕਾ ਵਰਗ ${iv} ਹੈ।`,
        }),
        tr(lang, {
          en: `l = ${median.l}, h = ${median.h}, f = ${median.f}, cf = ${median.cfBefore}.`,
          hi: `निम्न सीमा = ${median.l}, वर्ग-चौड़ाई = ${median.h}, माध्यिका वर्ग की आवृत्ति = ${median.f}, पहले की संचयी आवृत्ति = ${median.cfBefore}।`,
          pa: `ਹੇਠਲੀ ਸੀਮਾ = ${median.l}, ਵਰਗ-ਚੌੜਾਈ = ${median.h}, ਮੱਧਿਕਾ ਵਰਗ ਦੀ ਬਾਰੰਬਾਰਤਾ = ${median.f}, ਪਹਿਲਾਂ ਦੀ ਸੰਚਿਤ ਬਾਰੰਬਾਰਤਾ = ${median.cfBefore}।`,
        }),
        `${tr(lang, { en: "Median", hi: "माध्यिका", pa: "ਮੱਧਿਕਾ" })} = ${median.l} + (${median.half} − ${median.cfBefore}) × ${median.h} ÷ ${median.f} = ${median.l} + ${quotient} = ${median.median}${end(lang)}`,
      ],
      workingTable: cumulativeTable(lang, bins, cumulative),
    },
    evidence: { medianIndex: median.index, total: median.total, surfaceId: v },
  };
}

export function buildDi009Drafts(seed: string, stimulus: Di009Stimulus, tier: "TIER_I" | "TIER_II" = "TIER_I"): Di009Draft[] {
  const c = setup(stimulus, stimulus.language ?? "en");
  const drafts: (Di009Draft | null)[] = [
    directFrequencyDraft(seed, c),
    totalFrequencyDraft(seed, c),
    combinedRangeDraft(seed, c),
    aboveBoundaryDraft(seed, c),
    belowBoundaryDraft(seed, c),
    rangeRatioDraft(seed, c, tier),
    classShareDraft(seed, c),
    frequencyDifferenceDraft(seed, c),
    modalClassDraft(seed, c),
    medianClassDraft(seed, c),
    kthObservationDraft(seed, c),
    groupedMeanDraft(seed, c),
    groupedModeDraft(seed, c),
    medianValueDraft(seed, c),
    percentBelowDraft(seed, c),
  ];
  return drafts.filter((draft): draft is Di009Draft => draft !== null);
}
