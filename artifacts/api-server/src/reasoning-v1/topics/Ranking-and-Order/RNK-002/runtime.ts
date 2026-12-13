// RNK-002: exam question types that RNK-001 did not cover, written fresh in English, Hindi and Punjabi.
//   RNK-QL-043 (RNK-CP-009)  class strength when some students failed or were absent
//   RNK-QL-044 (RNK-CP-010)  a person standing exactly midway between two others
//   RNK-QL-045 (RNK-CP-011)  two people swap places, then a new position or the row length
import { RNK_PERSON_POOL_V2 } from "../RNK-001/foundation/rnk-object-pool-v2";
import { answerLine, enOrd, g, nm, ord, ordObl, t, type Lang } from "../RNK-001/exam-v1/lang";

export const RNK_002_PACKAGE_ID = "RNK-002" as const;
export const RNK_002_QL_IDS = ["RNK-QL-043", "RNK-QL-044", "RNK-QL-045"] as const;
export const RNK_002_CHECKPOINTS = ["RNK-CP-009", "RNK-CP-010", "RNK-CP-011"] as const;
export type Rnk002QlId = (typeof RNK_002_QL_IDS)[number];
export type Rnk002Lang = Lang;
export type Rnk002Difficulty = "EASY" | "MEDIUM" | "HARD";
export const RNK_002_CHECKPOINT_OF: Record<Rnk002QlId, (typeof RNK_002_CHECKPOINTS)[number]> = {
  "RNK-QL-043": "RNK-CP-009",
  "RNK-QL-044": "RNK-CP-010",
  "RNK-QL-045": "RNK-CP-011",
};
export const RNK_002_CP_TITLES: Record<(typeof RNK_002_CHECKPOINTS)[number], string> = {
  "RNK-CP-009": "Class strength with students who failed or were absent",
  "RNK-CP-010": "Position exactly midway between two people",
  "RNK-CP-011": "Two people interchange their places",
};

export type Rnk002Prompt =
  | { kind: "CLASS_TOTAL"; top: number; bottom: number; failed: number; absent: number; answer: number }
  | { kind: "CLASS_RANK_FROM_BOTTOM"; passed: number; top: number; failed: number; absent: number; answer: number }
  | { kind: "MIDWAY"; total: number; leftOfA: number; rightOfB: number; askFrom: "LEFT" | "RIGHT"; answer: number }
  | { kind: "SWAP_TOTAL"; leftOfA: number; rightOfB: number; newLeftOfA: number; answer: number }
  | { kind: "SWAP_NEW_RIGHT_OF_B"; leftOfA: number; rightOfB: number; newLeftOfA: number; answer: number };

export interface Rnk002Question {
  qlId: Rnk002QlId;
  checkpointId: (typeof RNK_002_CHECKPOINTS)[number];
  language: Lang;
  difficulty: Rnk002Difficulty;
  stem: string;
  options: string[];
  correctIndex: number;
  explanationSteps: string[];
  explanation: string;
  /** Language-free numbers, so a test can work the answer out again. Options hold the numbers in the same order. */
  structuredPrompt: Rnk002Prompt & { options: number[]; names: string[] };
}

function rng(seed: number) {
  let a = seed >>> 0 || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const int = (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1));
  const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(next() * xs.length)]!;
  return { next, int, pick };
}

const NAMES = RNK_PERSON_POOL_V2.map((p) => p.names.en);

function names(r: ReturnType<typeof rng>, count: number): string[] {
  const out: string[] = [];
  while (out.length < count) {
    const n = r.pick(NAMES);
    if (!out.includes(n)) out.push(n);
  }
  return out;
}

/** The answer plus three distinct wrong numbers taken in order from the trap list, then shuffled. */
function withTraps(r: ReturnType<typeof rng>, answer: number, traps: number[], min = 1): { values: number[]; correctIndex: number } {
  const wrong: number[] = [];
  for (const v of [...traps, answer + 1, answer - 1, answer + 2, answer - 2, answer + 3]) {
    if (v >= min && v !== answer && !wrong.includes(v)) wrong.push(v);
    if (wrong.length === 3) break;
  }
  const values = [answer, ...wrong];
  for (let i = values.length - 1; i > 0; i -= 1) {
    const j = Math.floor(r.next() * (i + 1));
    [values[i], values[j]] = [values[j]!, values[i]!];
  }
  return { values, correctIndex: values.indexOf(answer) };
}

function classQuestion(seed: number, lang: Lang): Omit<Rnk002Question, "qlId" | "checkpointId" | "language"> {
  const r = rng(seed);
  const [a] = names(r, 1) as [string];
  const n = nm(lang, a);
  const l = (en: string, hi: string, pa: string) => t(lang, en, hi, pa);
  const failed = r.int(3, 12);
  const absent = r.int(2, 8);
  if (r.next() < 0.5) {
    const top = r.int(5, 30);
    const bottom = r.int(5, 30);
    const passed = top + bottom - 1;
    const answer = passed + failed + absent;
    const { values, correctIndex } = withTraps(r, answer, [top + bottom + failed + absent, passed + failed, passed + absent]);
    const stem = l(
      `In a class test, ${n} is ${enOrd(top)} from the top and ${enOrd(bottom)} from the bottom among the students who passed. ${failed} students failed and ${absent} were absent. How many students are there in the class?`,
      `एक कक्षा की परीक्षा में उत्तीर्ण विद्यार्थियों में ${n} ऊपर से ${ordObl(lang, top)} और नीचे से ${ordObl(lang, bottom)} स्थान पर ${g(a, "है", "है")}। ${failed} विद्यार्थी अनुत्तीर्ण हुए और ${absent} अनुपस्थित रहे। कक्षा में कुल कितने विद्यार्थी हैं?`,
      `ਇੱਕ ਜਮਾਤ ਦੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਸਫਲ ਹੋਏ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ${n} ਉੱਪਰੋਂ ${ordObl(lang, top)} ਅਤੇ ਹੇਠੋਂ ${ordObl(lang, bottom)} ਸਥਾਨ 'ਤੇ ਹੈ। ${failed} ਵਿਦਿਆਰਥੀ ਅਸਫਲ ਰਹੇ ਅਤੇ ${absent} ਗ਼ੈਰਹਾਜ਼ਰ ਰਹੇ। ਜਮਾਤ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਹਨ?`,
    );
    const steps = [
      l(
        `Among those who passed, ${n} is counted from both ends, so the students who passed = ${top} + ${bottom} − 1 = ${passed}.`,
        `उत्तीर्ण विद्यार्थियों में ${n} को दोनों सिरों से गिना गया है, इसलिए उत्तीर्ण विद्यार्थी = ${top} + ${bottom} − 1 = ${passed}।`,
        `ਸਫਲ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚ ${n} ਨੂੰ ਦੋਹਾਂ ਸਿਰਿਆਂ ਤੋਂ ਗਿਣਿਆ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਸਫਲ ਵਿਦਿਆਰਥੀ = ${top} + ${bottom} − 1 = ${passed}।`,
      ),
      l(
        `The class also has the ${failed} who failed and the ${absent} who were absent: ${passed} + ${failed} + ${absent} = ${answer}.`,
        `कक्षा में ${failed} अनुत्तीर्ण और ${absent} अनुपस्थित विद्यार्थी भी हैं: ${passed} + ${failed} + ${absent} = ${answer}।`,
        `ਜਮਾਤ ਵਿੱਚ ${failed} ਅਸਫਲ ਅਤੇ ${absent} ਗ਼ੈਰਹਾਜ਼ਰ ਵਿਦਿਆਰਥੀ ਵੀ ਹਨ: ${passed} + ${failed} + ${absent} = ${answer}।`,
      ),
    ];
    return finish({ kind: "CLASS_TOTAL", top, bottom, failed, absent, answer }, [a], "EASY", stem, values, correctIndex, steps, lang, (v) => String(v));
  }
  const passed = r.int(25, 60);
  const top = r.int(3, passed - 3);
  const fromBottomPassed = passed - top + 1;
  const answer = fromBottomPassed + failed;
  const { values, correctIndex } = withTraps(r, answer, [answer + absent, fromBottomPassed, answer + 1, passed - top + failed]);
  const stem = l(
    `In a class test, ${passed} students passed, ${failed} failed and ${absent} were absent. ${n} passed and is ${enOrd(top)} from the top among those who passed. What is ${n}'s rank from the bottom among all the students who wrote the test?`,
    `एक कक्षा की परीक्षा में ${passed} विद्यार्थी उत्तीर्ण हुए, ${failed} अनुत्तीर्ण हुए और ${absent} अनुपस्थित रहे। ${n} ${g(a, "उत्तीर्ण हुआ", "उत्तीर्ण हुई")} और उत्तीर्ण विद्यार्थियों में ऊपर से ${ordObl(lang, top)} स्थान पर ${g(a, "है", "है")}। परीक्षा देने वाले सभी विद्यार्थियों में नीचे से ${n} का स्थान क्या है?`,
    `ਇੱਕ ਜਮਾਤ ਦੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ${passed} ਵਿਦਿਆਰਥੀ ਸਫਲ ਹੋਏ, ${failed} ਅਸਫਲ ਰਹੇ ਅਤੇ ${absent} ਗ਼ੈਰਹਾਜ਼ਰ ਰਹੇ। ${n} ${g(a, "ਸਫਲ ਹੋਇਆ", "ਸਫਲ ਹੋਈ")} ਅਤੇ ਸਫਲ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ਉੱਪਰੋਂ ${ordObl(lang, top)} ਸਥਾਨ 'ਤੇ ਹੈ। ਪ੍ਰੀਖਿਆ ਦੇਣ ਵਾਲੇ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ਹੇਠੋਂ ${n} ਦਾ ਸਥਾਨ ਕੀ ਹੈ?`,
  );
  const steps = [
    l(
      `Among the ${passed} who passed, ${n} is ${passed} − ${top} + 1 = ${fromBottomPassed} from the bottom.`,
      `${passed} उत्तीर्ण विद्यार्थियों में ${n} नीचे से ${passed} − ${top} + 1 = ${fromBottomPassed} स्थान पर ${g(a, "है", "है")}।`,
      `${passed} ਸਫਲ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ${n} ਹੇਠੋਂ ${passed} − ${top} + 1 = ${fromBottomPassed} ਸਥਾਨ 'ਤੇ ਹੈ।`,
    ),
    l(
      `Everyone who failed is below everyone who passed, so add the ${failed} who failed: ${fromBottomPassed} + ${failed} = ${answer}.`,
      `हर अनुत्तीर्ण विद्यार्थी हर उत्तीर्ण विद्यार्थी से नीचे है, इसलिए ${failed} अनुत्तीर्ण विद्यार्थी जोड़ें: ${fromBottomPassed} + ${failed} = ${answer}।`,
      `ਹਰ ਅਸਫਲ ਵਿਦਿਆਰਥੀ ਹਰ ਸਫਲ ਵਿਦਿਆਰਥੀ ਤੋਂ ਹੇਠਾਂ ਹੈ, ਇਸ ਲਈ ${failed} ਅਸਫਲ ਵਿਦਿਆਰਥੀ ਜੋੜੋ: ${fromBottomPassed} + ${failed} = ${answer}।`,
    ),
    l(
      `The ${absent} absent students did not write the test, so they are not in this ranking.`,
      `${absent} अनुपस्थित विद्यार्थियों ने परीक्षा नहीं दी, इसलिए वे इस क्रम में नहीं गिने जाते।`,
      `${absent} ਗ਼ੈਰਹਾਜ਼ਰ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਪ੍ਰੀਖਿਆ ਨਹੀਂ ਦਿੱਤੀ, ਇਸ ਲਈ ਉਹ ਇਸ ਕ੍ਰਮ ਵਿੱਚ ਨਹੀਂ ਗਿਣੇ ਜਾਂਦੇ।`,
    ),
  ];
  return finish({ kind: "CLASS_RANK_FROM_BOTTOM", passed, top, failed, absent, answer }, [a], "MEDIUM", stem, values, correctIndex, steps, lang, (v) => ord(lang, v));
}

function midwayQuestion(seed: number, lang: Lang): Omit<Rnk002Question, "qlId" | "checkpointId" | "language"> {
  const r = rng(seed);
  const [a, b, c] = names(r, 3) as [string, string, string];
  const [na, nb, nc] = [a, b, c].map((x) => nm(lang, x)) as [string, string, string];
  const l = (en: string, hi: string, pa: string) => t(lang, en, hi, pa);
  let total = 0, p = 0, q = 0, bLeft = 0;
  for (;;) {
    total = r.int(25, 60);
    p = r.int(2, total - 10);
    q = r.int(2, total - p - 3);
    bLeft = total - q + 1;
    if (bLeft - p >= 4 && (p + bLeft) % 2 === 0) break;
  }
  const mid = (p + bLeft) / 2;
  const askFrom = r.next() < 0.5 ? "LEFT" : "RIGHT";
  const answer = askFrom === "LEFT" ? mid : total - mid + 1;
  const half = (p + q) % 2 === 0 ? (p + q) / 2 : mid + 2;
  const { values, correctIndex } = withTraps(r, answer, [half, total - answer + 1, answer + 1]);
  const side = askFrom === "LEFT" ? l("left", "बाएँ", "ਖੱਬੇ") : l("right", "दाएँ", "ਸੱਜੇ");
  const stem = l(
    `${total} children stand in a row. ${na} is ${enOrd(p)} from the left and ${nb} is ${enOrd(q)} from the right. ${nc} stands exactly midway between ${na} and ${nb}. What is ${nc}'s position from the ${side}?`,
    `${total} बच्चे एक पंक्ति में खड़े हैं। ${na} बाएँ से ${ordObl(lang, p)} स्थान पर और ${nb} दाएँ से ${ordObl(lang, q)} स्थान पर ${g(b, "है", "है")}। ${nc}, ${na} और ${nb} के ठीक बीच में ${g(c, "खड़ा है", "खड़ी है")}। ${side} से ${nc} का स्थान क्या है?`,
    `${total} ਬੱਚੇ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਖੜ੍ਹੇ ਹਨ। ${na} ਖੱਬਿਓਂ ${ordObl(lang, p)} ਸਥਾਨ 'ਤੇ ਅਤੇ ${nb} ਸੱਜਿਓਂ ${ordObl(lang, q)} ਸਥਾਨ 'ਤੇ ਹੈ। ${nc}, ${na} ਅਤੇ ${nb} ਦੇ ਬਿਲਕੁਲ ਵਿਚਕਾਰ ${g(c, "ਖੜ੍ਹਾ ਹੈ", "ਖੜ੍ਹੀ ਹੈ")}। ${side} ਤੋਂ ${nc} ਦਾ ਸਥਾਨ ਕੀ ਹੈ?`,
  );
  const steps = [
    l(
      `First write both positions from the left. ${nb} is ${total} − ${q} + 1 = ${bLeft} from the left.`,
      `पहले दोनों स्थान बाएँ से लिखें। ${nb} बाएँ से ${total} − ${q} + 1 = ${bLeft} स्थान पर ${g(b, "है", "है")}।`,
      `ਪਹਿਲਾਂ ਦੋਵੇਂ ਸਥਾਨ ਖੱਬਿਓਂ ਲਿਖੋ। ${nb} ਖੱਬਿਓਂ ${total} − ${q} + 1 = ${bLeft} ਸਥਾਨ 'ਤੇ ਹੈ।`,
    ),
    l(
      `The point midway between places ${p} and ${bLeft} is (${p} + ${bLeft}) ÷ 2 = ${mid} from the left.`,
      `बाएँ से स्थान ${p} और ${bLeft} के ठीक बीच का स्थान (${p} + ${bLeft}) ÷ 2 = ${mid} है।`,
      `ਖੱਬਿਓਂ ਸਥਾਨ ${p} ਅਤੇ ${bLeft} ਦੇ ਬਿਲਕੁਲ ਵਿਚਕਾਰ ਦਾ ਸਥਾਨ (${p} + ${bLeft}) ÷ 2 = ${mid} ਹੈ।`,
    ),
  ];
  if (askFrom === "RIGHT") {
    steps.push(
      l(
        `From the right, ${nc} is ${total} − ${mid} + 1 = ${answer}.`,
        `दाएँ से ${nc} का स्थान ${total} − ${mid} + 1 = ${answer} है।`,
        `ਸੱਜਿਓਂ ${nc} ਦਾ ਸਥਾਨ ${total} − ${mid} + 1 = ${answer} ਹੈ।`,
      ),
    );
  }
  return finish({ kind: "MIDWAY", total, leftOfA: p, rightOfB: q, askFrom, answer }, [a, b, c], "MEDIUM", stem, values, correctIndex, steps, lang, (v) => ord(lang, v));
}

function swapQuestion(seed: number, lang: Lang): Omit<Rnk002Question, "qlId" | "checkpointId" | "language"> {
  const r = rng(seed);
  const [a, b] = names(r, 2) as [string, string];
  const [na, nb] = [a, b].map((x) => nm(lang, x)) as [string, string];
  const l = (en: string, hi: string, pa: string) => t(lang, en, hi, pa);
  const p = r.int(3, 20);
  const newLeft = r.int(p + 4, p + 25);
  const q = r.int(4, 25);
  const total = newLeft + q - 1;
  const stemStart = l(
    `In a row of children, ${na} is ${enOrd(p)} from the left and ${nb} is ${enOrd(q)} from the right. When ${na} and ${nb} interchange their places, ${na} becomes ${enOrd(newLeft)} from the left.`,
    `बच्चों की एक पंक्ति में ${na} बाएँ से ${ordObl(lang, p)} स्थान पर और ${nb} दाएँ से ${ordObl(lang, q)} स्थान पर ${g(b, "है", "है")}। जब ${na} और ${nb} आपस में स्थान बदलते हैं, तो ${na} बाएँ से ${ordObl(lang, newLeft)} स्थान पर ${g(a, "आ जाता है", "आ जाती है")}।`,
    `ਬੱਚਿਆਂ ਦੀ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ${na} ਖੱਬਿਓਂ ${ordObl(lang, p)} ਸਥਾਨ 'ਤੇ ਅਤੇ ${nb} ਸੱਜਿਓਂ ${ordObl(lang, q)} ਸਥਾਨ 'ਤੇ ਹੈ। ਜਦੋਂ ${na} ਅਤੇ ${nb} ਆਪਸ ਵਿੱਚ ਸਥਾਨ ਬਦਲਦੇ ਹਨ, ਤਾਂ ${na} ਖੱਬਿਓਂ ${ordObl(lang, newLeft)} ਸਥਾਨ 'ਤੇ ${g(a, "ਆ ਜਾਂਦਾ ਹੈ", "ਆ ਜਾਂਦੀ ਹੈ")}।`,
  );
  const steps = [
    l(
      `After the swap, ${na} stands where ${nb} stood, so ${nb}'s old place is ${newLeft} from the left.`,
      `स्थान बदलने के बाद ${na} वहाँ ${g(a, "खड़ा है", "खड़ी है")} जहाँ पहले ${nb} ${g(b, "था", "थी")}, इसलिए ${nb} का पुराना स्थान बाएँ से ${newLeft} है।`,
      `ਸਥਾਨ ਬਦਲਣ ਤੋਂ ਬਾਅਦ ${na} ਉੱਥੇ ${g(a, "ਖੜ੍ਹਾ ਹੈ", "ਖੜ੍ਹੀ ਹੈ")} ਜਿੱਥੇ ਪਹਿਲਾਂ ${nb} ${g(b, "ਸੀ", "ਸੀ")}, ਇਸ ਲਈ ${nb} ਦਾ ਪੁਰਾਣਾ ਸਥਾਨ ਖੱਬਿਓਂ ${newLeft} ਹੈ।`,
    ),
    l(
      `That same place is ${q} from the right, so the row has ${newLeft} + ${q} − 1 = ${total} children.`,
      `वही स्थान दाएँ से ${q} है, इसलिए पंक्ति में ${newLeft} + ${q} − 1 = ${total} बच्चे हैं।`,
      `ਉਹੀ ਸਥਾਨ ਸੱਜਿਓਂ ${q} ਹੈ, ਇਸ ਲਈ ਕਤਾਰ ਵਿੱਚ ${newLeft} + ${q} − 1 = ${total} ਬੱਚੇ ਹਨ।`,
    ),
  ];
  if (r.next() < 0.5) {
    const answer = total;
    const { values, correctIndex } = withTraps(r, answer, [newLeft + q, p + q - 1, p + q + newLeft - 1]);
    const stem = `${stemStart} ${l("How many children are there in the row?", "पंक्ति में कितने बच्चे हैं?", "ਕਤਾਰ ਵਿੱਚ ਕਿੰਨੇ ਬੱਚੇ ਹਨ?")}`;
    return finish({ kind: "SWAP_TOTAL", leftOfA: p, rightOfB: q, newLeftOfA: newLeft, answer }, [a, b], "MEDIUM", stem, values, correctIndex, steps, lang, (v) => String(v));
  }
  const answer = total - p + 1;
  const { values, correctIndex } = withTraps(r, answer, [total - p, p, total - newLeft + 1, newLeft]);
  const stem = `${stemStart} ${l(`What is ${nb}'s new position from the right?`, `दाएँ से ${nb} का नया स्थान क्या है?`, `ਸੱਜਿਓਂ ${nb} ਦਾ ਨਵਾਂ ਸਥਾਨ ਕੀ ਹੈ?`)}`;
  steps.push(
    l(
      `${nb} now stands where ${na} stood, ${p} from the left. From the right that is ${total} − ${p} + 1 = ${answer}.`,
      `अब ${nb} वहाँ ${g(b, "खड़ा है", "खड़ी है")} जहाँ पहले ${na} ${g(a, "था", "थी")}, यानी बाएँ से ${p}। दाएँ से यह ${total} − ${p} + 1 = ${answer} है।`,
      `ਹੁਣ ${nb} ਉੱਥੇ ${g(b, "ਖੜ੍ਹਾ ਹੈ", "ਖੜ੍ਹੀ ਹੈ")} ਜਿੱਥੇ ਪਹਿਲਾਂ ${na} ${g(a, "ਸੀ", "ਸੀ")}, ਭਾਵ ਖੱਬਿਓਂ ${p}। ਸੱਜਿਓਂ ਇਹ ${total} − ${p} + 1 = ${answer} ਹੈ।`,
    ),
  );
  return finish({ kind: "SWAP_NEW_RIGHT_OF_B", leftOfA: p, rightOfB: q, newLeftOfA: newLeft, answer }, [a, b], "HARD", stem, values, correctIndex, steps, lang, (v) => ord(lang, v));
}

function finish(
  prompt: Rnk002Prompt,
  people: string[],
  difficulty: Rnk002Difficulty,
  stem: string,
  values: number[],
  correctIndex: number,
  steps: string[],
  lang: Lang,
  label: (v: number) => string,
): Omit<Rnk002Question, "qlId" | "checkpointId" | "language"> {
  const options = values.map(label);
  const explanationSteps = [...steps, answerLine(lang, options[correctIndex]!)];
  return {
    difficulty,
    stem,
    options,
    correctIndex,
    explanationSteps,
    explanation: explanationSteps.join("\n"),
    structuredPrompt: { ...prompt, options: values, names: people },
  };
}

export function generateRnk002Question(qlId: Rnk002QlId, lang: Lang, seed: number): Rnk002Question {
  const body =
    qlId === "RNK-QL-043" ? classQuestion(seed, lang) : qlId === "RNK-QL-044" ? midwayQuestion(seed, lang) : swapQuestion(seed, lang);
  return { qlId, checkpointId: RNK_002_CHECKPOINT_OF[qlId], language: lang, ...body };
}
