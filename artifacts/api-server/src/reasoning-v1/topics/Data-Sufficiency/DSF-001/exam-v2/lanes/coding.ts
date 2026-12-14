/**
 * Sentence-coding DS: "'big red sun' is written as 'ka mo ri'" and "What is the code for 'sun'?"
 * Codes inside a coded sentence may come in any order. Every word-to-code matching that fits
 * the given sentences is listed by backtracking; the answer is fixed when all matchings agree.
 */

import {
  classFits,
  clauseList,
  orList,
  maskList,
  tri,
  type DsCase,
  type DsxLane,
  type LaneRequest,
  type Lang,
  type Rng,
  type SubsetFinding,
} from "../core.ts";

interface Word { readonly en: string; readonly hi: string; readonly pa: string }
const WORDS: readonly Word[] = [
  { en: "sun", hi: "सूरज", pa: "ਸੂਰਜ" }, { en: "moon", hi: "चाँद", pa: "ਚੰਨ" }, { en: "star", hi: "तारा", pa: "ਤਾਰਾ" },
  { en: "sky", hi: "आकाश", pa: "ਅਸਮਾਨ" }, { en: "rain", hi: "बारिश", pa: "ਮੀਂਹ" }, { en: "cloud", hi: "बादल", pa: "ਬੱਦਲ" },
  { en: "river", hi: "नदी", pa: "ਨਦੀ" }, { en: "tree", hi: "पेड़", pa: "ਰੁੱਖ" }, { en: "green", hi: "हरा", pa: "ਹਰਾ" },
  { en: "blue", hi: "नीला", pa: "ਨੀਲਾ" }, { en: "red", hi: "लाल", pa: "ਲਾਲ" }, { en: "bright", hi: "चमकीला", pa: "ਚਮਕੀਲਾ" },
  { en: "cold", hi: "ठंडा", pa: "ਠੰਢਾ" }, { en: "big", hi: "बड़ा", pa: "ਵੱਡਾ" }, { en: "small", hi: "छोटा", pa: "ਛੋਟਾ" },
  { en: "bird", hi: "पक्षी", pa: "ਪੰਛੀ" }, { en: "flower", hi: "फूल", pa: "ਫੁੱਲ" }, { en: "water", hi: "पानी", pa: "ਪਾਣੀ" },
];
const CODES = ["ka", "mo", "ri", "ta", "pe", "zu", "lo", "ni", "su", "de", "fa", "ve"];

/** A coded sentence: word keys (English) and their codes as printed (shuffled). */
export interface CodedSentence { readonly words: readonly string[]; readonly codes: readonly string[] }
export type CodeTarget = { kind: "codeOf"; word: string } | { kind: "wordOf"; code: string };

/** All matchings word -> code consistent with the sentences. */
export function matchings(sentences: readonly CodedSentence[]): Map<string, string>[] {
  const words = [...new Set(sentences.flatMap((s) => s.words))];
  const candidates = new Map(words.map((word) => {
    const sets = sentences.filter((s) => s.words.includes(word)).map((s) => new Set(s.codes));
    const first = [...sets[0]!];
    return [word, first.filter((code) => sets.every((set) => set.has(code)))] as const;
  }));
  words.sort((a, b) => candidates.get(a)!.length - candidates.get(b)!.length);
  const out: Map<string, string>[] = [];
  const current = new Map<string, string>();
  const used = new Set<string>();
  const walk = (index: number) => {
    if (index === words.length) { out.push(new Map(current)); return; }
    const word = words[index]!;
    for (const code of candidates.get(word)!) {
      if (used.has(code)) continue;
      current.set(word, code); used.add(code);
      walk(index + 1);
      current.delete(word); used.delete(code);
    }
  };
  walk(0);
  return out;
}

export function codeAnswers(sentences: readonly CodedSentence[], target: CodeTarget): Set<string> {
  const all = matchings(sentences);
  const values = new Set<string>();
  for (const matching of all) {
    if (target.kind === "codeOf") values.add(matching.get(target.word) ?? "?");
    else values.add([...matching.entries()].find(([, code]) => code === target.code)?.[0] ?? "?");
  }
  return values;
}

// ---------------------------------------------------------------- text

const byEn = new Map(WORDS.map((word) => [word.en, word]));
const w = (key: string, lang: Lang) => byEn.get(key)![lang];
const q = (text: string) => `'${text}'`;

function sentenceText(s: CodedSentence, lang: Lang): string {
  const plain = s.words.map((key) => w(key, lang)).join(" ");
  const coded = s.codes.join(" ");
  if (lang === "en") return `${q(plain)} is written as ${q(coded)}`;
  if (lang === "hi") return `${q(plain)} को ${q(coded)} लिखा जाता है`;
  return `${q(plain)} ਨੂੰ ${q(coded)} ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ`;
}

const STOP: Record<Lang, string> = { en: ".", hi: "।", pa: "।" };
function statementText(sentences: readonly CodedSentence[], lang: Lang): string {
  const text = clauseList(sentences.map((s) => sentenceText(s, lang)), lang);
  return text.charAt(0).toUpperCase() + text.slice(1) + STOP[lang];
}

function targetName(target: CodeTarget, lang: Lang): string {
  return target.kind === "codeOf" ? q(w(target.word, lang)) : q(target.code);
}

function valueText(target: CodeTarget, value: string, lang: Lang): string {
  return target.kind === "codeOf" ? q(value) : q(w(value, lang));
}

function answerClause(target: CodeTarget, value: string, lang: Lang): string {
  if (target.kind === "codeOf") {
    if (lang === "en") return `the code for ${targetName(target, lang)} is ${q(value)}`;
    if (lang === "hi") return `${targetName(target, lang)} का कूट ${q(value)} है`;
    return `${targetName(target, lang)} ਦਾ ਕੋਡ ${q(value)} ਹੈ`;
  }
  if (lang === "en") return `${q(target.code)} stands for ${q(w(value, lang))}`;
  if (lang === "hi") return `${q(target.code)} का अर्थ ${q(w(value, lang))} है`;
  return `${q(target.code)} ਦਾ ਅਰਥ ${q(w(value, lang))} ਹੈ`;
}

function commonCodes(sentences: readonly CodedSentence[], word: string): string[] {
  const sets = sentences.filter((s) => s.words.includes(word)).map((s) => s.codes);
  if (!sets.length) return [];
  return sets[0]!.filter((code) => sets.every((set) => set.includes(code)));
}

function reasonFor(sentences: readonly CodedSentence[], target: CodeTarget, truth: ReadonlyMap<string, string>, lang: Lang): { sufficient: boolean; text: string } {
  const values = codeAnswers(sentences, target);
  const name = targetName(target, lang);
  const absent = target.kind === "codeOf" ? !sentences.some((s) => s.words.includes(target.word)) : !sentences.some((s) => s.codes.includes(target.code));
  if (absent) {
    const text = lang === "en" ? `${name} does not appear in these sentences, so nothing can be said about it.`
      : lang === "hi" ? `${name} इन वाक्यों में नहीं आता, इसलिए इसके बारे में कुछ नहीं कहा जा सकता।`
        : `${name} ਇਨ੍ਹਾਂ ਵਾਕਾਂ ਵਿੱਚ ਨਹੀਂ ਆਉਂਦਾ, ਇਸ ਲਈ ਇਸ ਬਾਰੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ ਜਾ ਸਕਦਾ।`;
    return { sufficient: false, text };
  }
  const word = target.kind === "codeOf" ? target.word : [...truth.entries()].find(([, code]) => code === target.code)![0];
  const hits = sentences.filter((s) => s.words.includes(word)).length;
  if (values.size === 1) {
    const value = [...values][0]!;
    const common = commonCodes(sentences, word);
    const wordName = q(w(word, lang));
    let lead: string;
    if (hits >= 2 && common.length === 1) {
      lead = lang === "en" ? `${wordName} is in ${hits === 2 ? "both" : "all these"} sentences, and the only code common to them is ${q(common[0]!)}.`
        : lang === "hi" ? `${wordName} ${hits === 2 ? "दोनों" : "इन सभी"} वाक्यों में है, और इनमें एकमात्र साझा कूट ${q(common[0]!)} है।`
          : `${wordName} ${hits === 2 ? "ਦੋਵਾਂ" : "ਇਨ੍ਹਾਂ ਸਾਰੇ"} ਵਾਕਾਂ ਵਿੱਚ ਹੈ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿੱਚ ਇੱਕੋ ਸਾਂਝਾ ਕੋਡ ${q(common[0]!)} ਹੈ।`;
    } else {
      lead = lang === "en" ? `Matching each word with a code in every possible way, ${wordName} always gets ${q(truth.get(word)!)}.`
        : lang === "hi" ? `हर शब्द को हर संभव तरीके से कूट से मिलाने पर ${wordName} को हमेशा ${q(truth.get(word)!)} ही मिलता है।`
          : `ਹਰ ਸ਼ਬਦ ਨੂੰ ਹਰ ਸੰਭਵ ਤਰੀਕੇ ਨਾਲ ਕੋਡ ਨਾਲ ਮਿਲਾਉਣ 'ਤੇ ${wordName} ਨੂੰ ਹਮੇਸ਼ਾ ${q(truth.get(word)!)} ਹੀ ਮਿਲਦਾ ਹੈ।`;
    }
    const end = lang === "en" ? ` So ${answerClause(target, value, lang)}.` : lang === "hi" ? ` इसलिए ${answerClause(target, value, lang)}।` : ` ਇਸ ਲਈ ${answerClause(target, value, lang)}।`;
    return { sufficient: true, text: lead + end };
  }
  const options = [...values].filter((value) => value !== "?").slice(0, 3).map((value) => valueText(target, value, lang));
  const text = target.kind === "codeOf"
    ? (lang === "en" ? `The code for ${name} could be ${orList(options, lang)}, so it is not fixed.`
      : lang === "hi" ? `${name} का कूट ${orList(options, lang)} हो सकता है, इसलिए यह तय नहीं होता।`
        : `${name} ਦਾ ਕੋਡ ${orList(options, lang)} ਹੋ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।`)
    : (lang === "en" ? `${name} could stand for ${orList(options, lang)}, so its meaning is not fixed.`
      : lang === "hi" ? `${name} का अर्थ ${orList(options, lang)} हो सकता है, इसलिए यह तय नहीं होता।`
        : `${name} ਦਾ ਅਰਥ ${orList(options, lang)} ਹੋ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।`);
  return { sufficient: false, text };
}

// ---------------------------------------------------------------- generation

export interface CodingModel {
  readonly codeOf: Readonly<Record<string, string>>;
  readonly target: CodeTarget;
  readonly statements: readonly (readonly CodedSentence[])[];
}

function build(rng: Rng, request: LaneRequest): DsCase | undefined {
  const count = request.statementCount;
  const vocab = rng.shuffle(WORDS).slice(0, 6).map((word) => word.en);
  const codes = rng.shuffle(CODES).slice(0, 6);
  const truth = new Map(vocab.map((word, i) => [word, codes[i]!]));
  const targetWord = vocab[0]!;
  const target: CodeTarget = rng.chance(0.7) ? { kind: "codeOf", word: targetWord } : { kind: "wordOf", code: truth.get(targetWord)! };
  const makeSentence = (): CodedSentence => {
    const words = rng.shuffle(vocab).slice(0, rng.int(2, 3));
    return { words, codes: rng.shuffle(words.map((word) => truth.get(word)!)) };
  };
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const statements: CodedSentence[][] = [];
    for (let s = 0; s < count; s += 1) statements.push(rng.chance(0.25) ? [makeSentence(), makeSentence()] : [makeSentence()]);
    const flat = statements.flat();
    const keys = flat.map((s) => [...s.words].sort().join(" "));
    if (new Set(keys).size !== keys.length) continue;
    // Anti-giveaway: no single coded sentence settles the question.
    if (flat.some((s) => codeAnswers([s], target).size === 1)) continue;
    const sentencesOf = (mask: number) => statements.flatMap((sentences, s) => (mask & (1 << s) ? sentences : []));
    const findings: Record<number, SubsetFinding> = {};
    for (const mask of maskList(count)) {
      const sentences = sentencesOf(mask);
      const en = reasonFor(sentences, target, truth, "en");
      findings[mask] = { sufficient: en.sufficient, reason: tri(en.text, reasonFor(sentences, target, truth, "hi").text, reasonFor(sentences, target, truth, "pa").text) };
    }
    if (!classFits(findings, count, request)) continue;
    const total = flat.length;
    const difficulty = total <= 2 ? "Easy" : total <= 3 ? "Medium" : "Hard";
    if (request.difficulty && request.difficulty !== difficulty) continue;
    const intro = tri(
      "In a certain code language, the codes of the words in a sentence are not necessarily in the same order as the words.",
      "एक निश्चित कूट भाषा में किसी वाक्य के शब्दों के कूट आवश्यक नहीं कि शब्दों के ही क्रम में हों।",
      "ਇੱਕ ਖ਼ਾਸ ਕੋਡ ਭਾਸ਼ਾ ਵਿੱਚ ਕਿਸੇ ਵਾਕ ਦੇ ਸ਼ਬਦਾਂ ਦੇ ਕੋਡ ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ ਸ਼ਬਦਾਂ ਦੇ ਹੀ ਕ੍ਰਮ ਵਿੱਚ ਹੋਣ।",
    );
    const question = target.kind === "codeOf"
      ? tri(`What is the code for ${targetName(target, "en")}?`, `${targetName(target, "hi")} का कूट क्या है?`, `${targetName(target, "pa")} ਦਾ ਕੋਡ ਕੀ ਹੈ?`)
      : tri(`What does ${q(target.code)} stand for?`, `${q(target.code)} का क्या अर्थ है?`, `${q(target.code)} ਦਾ ਕੀ ਅਰਥ ਹੈ?`);
    const model: CodingModel = { codeOf: Object.fromEntries(truth), target, statements };
    return {
      laneId: "DSF-QS-CODING",
      familyId: target.kind === "codeOf" ? "CODE-WORD-TO-CODE" : "CODE-CODE-TO-WORD",
      difficulty,
      intro,
      question,
      statements: statements.map((sentences) => tri(statementText(sentences, "en"), statementText(sentences, "hi"), statementText(sentences, "pa"))),
      findings,
      model,
      signature: `CODE:${JSON.stringify(model)}`,
    };
  }
  return undefined;
}

export const CODING_LANE: DsxLane = {
  laneId: "DSF-QS-CODING",
  label: "Coding-decoding (sentence codes)",
  domainFamily: "REASONING",
  sourceChapter: "COD-001",
  families: ["CODE-WORD-TO-CODE", "CODE-CODE-TO-WORD"],
  supportsThree: true,
  generate: build,
};
