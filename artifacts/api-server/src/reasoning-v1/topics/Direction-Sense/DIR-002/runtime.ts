/**
 * DIR-002: exam-gap direction checkpoints (on request only).
 *  DIR-QL-045 DIR-CP-009 renamed directions ("if South-East is called North ...")
 *  DIR-QL-046 DIR-CP-010 a clock lying flat used as a compass
 *  DIR-QL-047 DIR-CP-011 turns in degrees, then which direction is on the left / right / behind
 * Every answer is computed from the instance; the explanation is written from the same numbers.
 */
export const DIR_002_PACKAGE_ID = "DIR-002" as const;
export const DIR_002_QL_IDS = ["DIR-QL-045", "DIR-QL-046", "DIR-QL-047"] as const;
export const DIR_002_CHECKPOINTS = ["DIR-CP-009", "DIR-CP-010", "DIR-CP-011"] as const;
export type Dir002QlId = (typeof DIR_002_QL_IDS)[number];
export type Dir002Lang = "en" | "hi" | "pa";
export type Dir002Difficulty = "EASY" | "MEDIUM" | "HARD";
export const DIR_002_CHECKPOINT_OF: Record<Dir002QlId, (typeof DIR_002_CHECKPOINTS)[number]> = {
  "DIR-QL-045": "DIR-CP-009",
  "DIR-QL-046": "DIR-CP-010",
  "DIR-QL-047": "DIR-CP-011",
};
export const DIR_002_CP_TITLES: Record<(typeof DIR_002_CHECKPOINTS)[number], string> = {
  "DIR-CP-009": "Renamed directions",
  "DIR-CP-010": "Clock hands as a compass",
  "DIR-CP-011": "Turns in degrees and which side points where",
};

export interface Dir002Question {
  qlId: Dir002QlId;
  checkpointId: string;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  explanationSteps: string[];
  difficulty: Dir002Difficulty;
  structuredPrompt: Record<string, unknown>;
}

// ---------- shared ----------

function rng(seed: number) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
const pick = <T,>(r: () => number, a: readonly T[]): T => a[Math.floor(r() * a.length)]!;
function shuffle<T>(r: () => number, a: readonly T[]): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i -= 1) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j]!, x[i]!]; }
  return x;
}

export const DIRS = ["NORTH", "NORTH_EAST", "EAST", "SOUTH_EAST", "SOUTH", "SOUTH_WEST", "WEST", "NORTH_WEST"] as const;
export type Dir = (typeof DIRS)[number];
const CARDINAL: readonly Dir[] = ["NORTH", "EAST", "SOUTH", "WEST"];
const DIR_TEXT: Record<Dir002Lang, Record<Dir, string>> = {
  en: {
    NORTH: "North", NORTH_EAST: "North-East", EAST: "East", SOUTH_EAST: "South-East",
    SOUTH: "South", SOUTH_WEST: "South-West", WEST: "West", NORTH_WEST: "North-West",
  },
  hi: {
    NORTH: "उत्तर", NORTH_EAST: "उत्तर-पूर्व", EAST: "पूर्व", SOUTH_EAST: "दक्षिण-पूर्व",
    SOUTH: "दक्षिण", SOUTH_WEST: "दक्षिण-पश्चिम", WEST: "पश्चिम", NORTH_WEST: "उत्तर-पश्चिम",
  },
  pa: {
    NORTH: "ਉੱਤਰ", NORTH_EAST: "ਉੱਤਰ-ਪੂਰਬ", EAST: "ਪੂਰਬ", SOUTH_EAST: "ਦੱਖਣ-ਪੂਰਬ",
    SOUTH: "ਦੱਖਣ", SOUTH_WEST: "ਦੱਖਣ-ਪੱਛਮ", WEST: "ਪੱਛਮ", NORTH_WEST: "ਉੱਤਰ-ਪੱਛਮ",
  },
};

const t = (lang: Dir002Lang, en: string, hi: string, pa: string) => (lang === "hi" ? hi : lang === "pa" ? pa : en);
const norm = (a: number) => ((a % 360) + 360) % 360;
export const angleOf = (d: Dir) => DIRS.indexOf(d) * 45;
export const dirAt = (angle: number): Dir => {
  const a = norm(angle);
  if (a % 45 !== 0) throw new Error(`DIR-002: ${angle} is not a compass angle`);
  return DIRS[a / 45]!;
};
export const turn = (d: Dir, clockwiseDegrees: number): Dir => dirAt(angleOf(d) + clockwiseDegrees);
const dn = (lang: Dir002Lang, d: Dir) => DIR_TEXT[lang][d];

/** "135° clockwise" / "90° anticlockwise" / "180°" for a clockwise turn in degrees. */
function rotText(lang: Dir002Lang, clockwiseDegrees: number): string {
  const r = norm(clockwiseDegrees);
  if (r === 180) return "180°";
  return r < 180
    ? t(lang, `${r}° clockwise`, `${r}° घड़ी की सुई की दिशा में`, `${r}° ਘੜੀ ਦੀ ਸੂਈ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ`)
    : t(lang, `${360 - r}° anticlockwise`, `${360 - r}° घड़ी की सुई की उल्टी दिशा में`, `${360 - r}° ਘੜੀ ਦੀ ਸੂਈ ਤੋਂ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ`);
}

function answerLine(lang: Dir002Lang, label: string): string {
  return t(lang, `So the answer is: ${label}.`, `अतः सही विकल्प: ${label}`, `ਇਸ ਲਈ ਸਹੀ ਵਿਕਲਪ: ${label}`);
}

/** Four distinct direction options: the answer plus the first three distinct distractors. */
function directionOptions(r: () => number, answer: Dir, distractors: readonly Dir[]): Dir[] {
  const chosen: Dir[] = [];
  for (const d of [...distractors, ...shuffle(r, DIRS)]) {
    if (d !== answer && !chosen.includes(d)) chosen.push(d);
    if (chosen.length === 3) break;
  }
  return shuffle(r, [answer, ...chosen]);
}

type Person = { en: string; hi: string; pa: string; f: boolean };
const PEOPLE: readonly Person[] = [
  { en: "Aman", hi: "अमन", pa: "ਅਮਨ", f: false },
  { en: "Beena", hi: "बीना", pa: "ਬੀਨਾ", f: true },
  { en: "Charan", hi: "चरण", pa: "ਚਰਨ", f: false },
  { en: "Deepa", hi: "दीपा", pa: "ਦੀਪਾ", f: true },
  { en: "Farhan", hi: "फरहान", pa: "ਫਰਹਾਨ", f: false },
  { en: "Isha", hi: "ईशा", pa: "ਈਸ਼ਾ", f: true },
  { en: "Jasleen", hi: "जसलीन", pa: "ਜਸਲੀਨ", f: true },
  { en: "Karan", hi: "करण", pa: "ਕਰਨ", f: false },
  { en: "Meena", hi: "मीना", pa: "ਮੀਨਾ", f: true },
  { en: "Naman", hi: "नमन", pa: "ਨਮਨ", f: false },
  { en: "Neha", hi: "नेहा", pa: "ਨੇਹਾ", f: true },
  { en: "Pawan", hi: "पवन", pa: "ਪਵਨ", f: false },
  { en: "Ravi", hi: "रवि", pa: "ਰਵੀ", f: false },
  { en: "Simran", hi: "सिमरन", pa: "ਸਿਮਰਨ", f: true },
  { en: "Taran", hi: "तरण", pa: "ਤਰਨ", f: false },
];

function difficultyFrom(r: () => number): Dir002Difficulty {
  return pick(r, ["EASY", "MEDIUM", "HARD"] as const);
}

function finish(
  qlId: Dir002QlId, lang: Dir002Lang, stem: string, options: Dir[], answer: Dir, steps: string[],
  difficulty: Dir002Difficulty, structuredPrompt: Record<string, unknown>,
): Dir002Question {
  const labels = options.map((d) => dn(lang, d));
  const correctIndex = options.indexOf(answer);
  const explanationSteps = [...steps, answerLine(lang, labels[correctIndex]!)];
  return {
    qlId,
    checkpointId: DIR_002_CHECKPOINT_OF[qlId],
    stem,
    options: labels,
    correctIndex,
    explanation: explanationSteps.join("\n\n"),
    explanationSteps,
    difficulty,
    structuredPrompt: { ...structuredPrompt, options, answer },
  };
}

// ---------- DIR-QL-045 renamed directions ----------

function ql045(seed: number, lang: Dir002Lang): Dir002Question {
  const r = rng(seed ^ 0x45045);
  const difficulty = difficultyFrom(r);
  // EASY: quarter or half turn, cardinal target. MEDIUM: 45° steps, cardinal target. HARD: ask which direction becomes the target.
  const rotation = difficulty === "EASY" ? pick(r, [90, 180, 270]) : pick(r, [45, 135, 225, 315]);
  const inverse = difficulty === "HARD";
  const target: Dir = difficulty === "HARD" ? pick(r, DIRS) : pick(r, CARDINAL);
  // The direction asked about, and the answer.
  const answer = inverse ? turn(target, -rotation) : turn(target, rotation);
  const fromPool = DIRS.filter((d) => d !== (inverse ? answer : target));
  const [clue1, clue2] = shuffle(r, fromPool).slice(0, 2) as [Dir, Dir];
  const new1 = turn(clue1, rotation);
  const new2 = turn(clue2, rotation);

  const stem = inverse
    ? t(lang,
      `If ${dn("en", clue1)} is called ${dn("en", new1)}, ${dn("en", clue2)} is called ${dn("en", new2)}, and every other direction changes in the same way, which direction will be called ${dn("en", target)}?`,
      `यदि ${dn("hi", clue1)} को ${dn("hi", new1)}, ${dn("hi", clue2)} को ${dn("hi", new2)} कहा जाए और बाकी सभी दिशाएँ भी इसी तरह बदल जाएँ, तो किस दिशा को ${dn("hi", target)} कहा जाएगा?`,
      `ਜੇ ${dn("pa", clue1)} ਨੂੰ ${dn("pa", new1)}, ${dn("pa", clue2)} ਨੂੰ ${dn("pa", new2)} ਕਿਹਾ ਜਾਵੇ ਅਤੇ ਬਾਕੀ ਸਾਰੀਆਂ ਦਿਸ਼ਾਵਾਂ ਵੀ ਇਸੇ ਤਰ੍ਹਾਂ ਬਦਲ ਜਾਣ, ਤਾਂ ਕਿਸ ਦਿਸ਼ਾ ਨੂੰ ${dn("pa", target)} ਕਿਹਾ ਜਾਵੇਗਾ?`)
    : t(lang,
      `If ${dn("en", clue1)} is called ${dn("en", new1)}, ${dn("en", clue2)} is called ${dn("en", new2)}, and every other direction changes in the same way, what will ${dn("en", target)} be called?`,
      `यदि ${dn("hi", clue1)} को ${dn("hi", new1)}, ${dn("hi", clue2)} को ${dn("hi", new2)} कहा जाए और बाकी सभी दिशाएँ भी इसी तरह बदल जाएँ, तो ${dn("hi", target)} को क्या कहा जाएगा?`,
      `ਜੇ ${dn("pa", clue1)} ਨੂੰ ${dn("pa", new1)}, ${dn("pa", clue2)} ਨੂੰ ${dn("pa", new2)} ਕਿਹਾ ਜਾਵੇ ਅਤੇ ਬਾਕੀ ਸਾਰੀਆਂ ਦਿਸ਼ਾਵਾਂ ਵੀ ਇਸੇ ਤਰ੍ਹਾਂ ਬਦਲ ਜਾਣ, ਤਾਂ ${dn("pa", target)} ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਵੇਗਾ?`);

  const R = rotText(lang, rotation);
  const back = rotText(lang, -rotation);
  const steps = [
    t(lang,
      `${dn("en", clue1)} is now called ${dn("en", new1)}. To get from ${dn("en", clue1)} to ${dn("en", new1)} you turn ${R}.`,
      `${dn("hi", clue1)} को अब ${dn("hi", new1)} कहा जा रहा है। ${dn("hi", clue1)} से ${dn("hi", new1)} तक पहुँचने के लिए ${R} घूमना पड़ता है।`,
      `${dn("pa", clue1)} ਨੂੰ ਹੁਣ ${dn("pa", new1)} ਕਿਹਾ ਜਾ ਰਿਹਾ ਹੈ। ${dn("pa", clue1)} ਤੋਂ ${dn("pa", new1)} ਤੱਕ ਪਹੁੰਚਣ ਲਈ ${R} ਘੁੰਮਣਾ ਪੈਂਦਾ ਹੈ।`),
    t(lang,
      `Check the second clue: ${dn("en", clue2)} turned ${R} is ${dn("en", new2)} ✓. So every direction turns ${R}.`,
      `दूसरा संकेत जाँचें: ${dn("hi", clue2)} से ${R} घूमने पर ${dn("hi", new2)} मिलता है ✓। यानी हर दिशा ${R} घूम गई है।`,
      `ਦੂਜਾ ਸੰਕੇਤ ਜਾਂਚੋ: ${dn("pa", clue2)} ਤੋਂ ${R} ਘੁੰਮਣ ਨਾਲ ${dn("pa", new2)} ਮਿਲਦਾ ਹੈ ✓। ਭਾਵ ਹਰ ਦਿਸ਼ਾ ${R} ਘੁੰਮ ਗਈ ਹੈ।`),
    inverse
      ? t(lang,
        `We need the direction that turns into ${dn("en", target)}. Turn back from ${dn("en", target)} the other way, ${back}: that gives ${dn("en", answer)}. Check: ${dn("en", answer)} turned ${R} is ${dn("en", target)} ✓.`,
        `हमें वह दिशा चाहिए जो घूमकर ${dn("hi", target)} बने। ${dn("hi", target)} से उल्टी ओर, ${back} घूमें: ${dn("hi", answer)} मिलता है। जाँच: ${dn("hi", answer)} से ${R} घूमने पर ${dn("hi", target)} मिलता है ✓।`,
        `ਸਾਨੂੰ ਉਹ ਦਿਸ਼ਾ ਚਾਹੀਦੀ ਹੈ ਜੋ ਘੁੰਮ ਕੇ ${dn("pa", target)} ਬਣੇ। ${dn("pa", target)} ਤੋਂ ਉਲਟ ਪਾਸੇ, ${back} ਘੁੰਮੋ: ${dn("pa", answer)} ਮਿਲਦਾ ਹੈ। ਜਾਂਚ: ${dn("pa", answer)} ਤੋਂ ${R} ਘੁੰਮਣ ਨਾਲ ${dn("pa", target)} ਮਿਲਦਾ ਹੈ ✓।`)
      : t(lang,
        `${dn("en", target)} turned ${R} is ${dn("en", answer)}, so ${dn("en", target)} will be called ${dn("en", answer)}.`,
        `${dn("hi", target)} से ${R} घूमने पर ${dn("hi", answer)} मिलता है, इसलिए ${dn("hi", target)} को ${dn("hi", answer)} कहा जाएगा।`,
        `${dn("pa", target)} ਤੋਂ ${R} ਘੁੰਮਣ ਨਾਲ ${dn("pa", answer)} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ ${dn("pa", target)} ਨੂੰ ${dn("pa", answer)} ਕਿਹਾ ਜਾਵੇਗਾ।`),
  ];
  // Usual slips: turning the wrong way, taking the opposite, leaving it unchanged.
  const wrongWay = inverse ? turn(target, rotation) : turn(target, -rotation);
  const options = directionOptions(r, answer, [wrongWay, turn(answer, 180), target, turn(answer, 45)]);
  return finish("DIR-QL-045", lang, stem, options, answer, steps, difficulty, {
    kind: "RENAMED_DIRECTIONS", clues: [[clue1, new1], [clue2, new2]], rotationClockwise: rotation, target, inverse,
  });
}

// ---------- DIR-QL-046 clock lying flat as a compass ----------

type ClockTime = { hour: number; minute: number };
function timeText(lang: Dir002Lang, time: ClockTime): string {
  const { hour, minute } = time;
  if (hour === 12 && minute === 0) return t(lang, "12 noon", "दोपहर 12 बजे", "ਦੁਪਹਿਰ 12 ਵਜੇ");
  const clock = minute === 0 ? `${hour}` : `${hour}:${String(minute).padStart(2, "0")}`;
  const hiPart = hour === 12 || hour <= 3 ? "दोपहर" : hour <= 6 ? "शाम" : "रात";
  const paPart = hour === 12 || hour <= 3 ? "ਦੁਪਹਿਰ" : hour <= 6 ? "ਸ਼ਾਮ" : "ਰਾਤ";
  return t(lang, `${clock} pm`, `${hiPart} ${clock} बजे`, `${paPart} ${clock} ਵਜੇ`);
}
const handName = (lang: Dir002Lang, hand: "HOUR" | "MINUTE") => hand === "HOUR"
  ? t(lang, "hour hand", "घंटे की सुई", "ਘੰਟਿਆਂ ਵਾਲੀ ਸੂਈ")
  : t(lang, "minute hand", "मिनट की सुई", "ਮਿੰਟਾਂ ਵਾਲੀ ਸੂਈ");
/** Clockwise angle of a hand from the 12 mark. */
export function handAngle(hand: "HOUR" | "MINUTE", time: ClockTime): number {
  return hand === "MINUTE" ? time.minute * 6 : norm((time.hour % 12) * 30 + time.minute / 2);
}

function handWorking(lang: Dir002Lang, hand: "HOUR" | "MINUTE", time: ClockTime): string {
  const at = timeText(lang, time);
  const angle = handAngle(hand, time);
  if (hand === "MINUTE") {
    const mark = time.minute / 5;
    return t(lang,
      `At ${at} the minute hand points to ${mark}. A full turn is 60 minutes, so ${time.minute} minutes is ${time.minute} × 6° = ${angle}° clockwise from 12.`,
      `${at} मिनट की सुई ${mark} पर होती है। पूरा चक्कर 60 मिनट का है, इसलिए ${time.minute} मिनट = ${time.minute} × 6° = ${angle}°, यानी 12 से ${angle}° घड़ी की सुई की दिशा में।`,
      `${at} ਮਿੰਟਾਂ ਵਾਲੀ ਸੂਈ ${mark} ਉੱਤੇ ਹੁੰਦੀ ਹੈ। ਪੂਰਾ ਚੱਕਰ 60 ਮਿੰਟਾਂ ਦਾ ਹੈ, ਇਸ ਲਈ ${time.minute} ਮਿੰਟ = ${time.minute} × 6° = ${angle}°, ਭਾਵ 12 ਤੋਂ ${angle}° ਘੜੀ ਦੀ ਸੂਈ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ।`);
  }
  const h = time.hour % 12;
  if (time.minute === 30) {
    return t(lang,
      `At ${at} the hour hand is exactly halfway between ${h} and ${h + 1}. Each hour mark is 30° apart, so that is ${h} × 30° + 15° = ${angle}° clockwise from 12.`,
      `${at} घंटे की सुई ${h} और ${h + 1} के ठीक बीच में होती है। घड़ी पर हर घंटे का निशान 30° की दूरी पर है, इसलिए यह 12 से ${h} × 30° + 15° = ${angle}° घड़ी की सुई की दिशा में है।`,
      `${at} ਘੰਟਿਆਂ ਵਾਲੀ ਸੂਈ ${h} ਅਤੇ ${h + 1} ਦੇ ਠੀਕ ਵਿਚਕਾਰ ਹੁੰਦੀ ਹੈ। ਘੜੀ ਉੱਤੇ ਹਰ ਘੰਟੇ ਦਾ ਨਿਸ਼ਾਨ 30° ਦੀ ਦੂਰੀ ਉੱਤੇ ਹੈ, ਇਸ ਲਈ ਇਹ 12 ਤੋਂ ${h} × 30° + 15° = ${angle}° ਘੜੀ ਦੀ ਸੂਈ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਹੈ।`);
  }
  return t(lang,
    `At ${at} the hour hand points to ${h}. Each hour mark is 30° apart, so that is ${h} × 30° = ${angle}° clockwise from 12.`,
    `${at} घंटे की सुई ${h} पर होती है। घड़ी पर हर घंटे का निशान 30° की दूरी पर है, इसलिए यह 12 से ${h} × 30° = ${angle}° घड़ी की सुई की दिशा में है।`,
    `${at} ਘੰਟਿਆਂ ਵਾਲੀ ਸੂਈ ${h} ਉੱਤੇ ਹੁੰਦੀ ਹੈ। ਘੜੀ ਉੱਤੇ ਹਰ ਘੰਟੇ ਦਾ ਨਿਸ਼ਾਨ 30° ਦੀ ਦੂਰੀ ਉੱਤੇ ਹੈ, ਇਸ ਲਈ ਇਹ 12 ਤੋਂ ${h} × 30° = ${angle}° ਘੜੀ ਦੀ ਸੂਈ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਹੈ।`);
}

function turnResult(lang: Dir002Lang, from: Dir, clockwiseDegrees: number, to: Dir): string {
  const a = norm(clockwiseDegrees);
  if (a === 0) {
    return t(lang, `So the hand points ${dn("en", to)}, the same way as the 12.`,
      `इसलिए सुई भी ${dn("hi", to)} की ओर होगी, ठीक 12 वाली दिशा में।`,
      `ਇਸ ਲਈ ਸੂਈ ਵੀ ${dn("pa", to)} ਵੱਲ ਹੋਵੇਗੀ, ਠੀਕ 12 ਵਾਲੀ ਦਿਸ਼ਾ ਵਿੱਚ।`);
  }
  const same = a > 180
    ? t(lang, ` (the same as ${360 - a}° anticlockwise)`, ` (यह ${360 - a}° घड़ी की सुई की उल्टी दिशा में घूमने के बराबर है)`, ` (ਇਹ ${360 - a}° ਘੜੀ ਦੀ ਸੂਈ ਤੋਂ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ ਘੁੰਮਣ ਦੇ ਬਰਾਬਰ ਹੈ)`)
    : "";
  return t(lang,
    `Turning ${a}° clockwise${same} from ${dn("en", from)} gives ${dn("en", to)}.`,
    `${dn("hi", from)} से ${a}° घड़ी की सुई की दिशा में घूमने पर ${dn("hi", to)} मिलता है${same}।`,
    `${dn("pa", from)} ਤੋਂ ${a}° ਘੜੀ ਦੀ ਸੂਈ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਘੁੰਮਣ ਨਾਲ ${dn("pa", to)} ਮਿਲਦਾ ਹੈ${same}।`);
}

function ql046(seed: number, lang: Dir002Lang): Dir002Question {
  const r = rng(seed ^ 0x46046);
  const difficulty = difficultyFrom(r);
  // Reference: at 12 noon the minute hand (so the 12) points `twelve`; HARD may give the hour hand at 3, 6 or 9 pm instead.
  const useHourRef = difficulty === "HARD" && r() < 0.5;
  const refTime: ClockTime = useHourRef ? { hour: pick(r, [3, 6, 9]), minute: 0 } : { hour: 12, minute: 0 };
  const refHand: "HOUR" | "MINUTE" = useHourRef ? "HOUR" : "MINUTE";
  const twelve: Dir = difficulty === "EASY" ? pick(r, CARDINAL) : pick(r, DIRS);
  const refDir = turn(twelve, handAngle(refHand, refTime));

  let hand: "HOUR" | "MINUTE";
  let time: ClockTime;
  if (difficulty === "HARD" && !useHourRef) {
    hand = "HOUR";
    time = { hour: pick(r, [1, 4, 7, 10]), minute: 30 };
  } else {
    // The asked time comes after the reference time (any pm hour after 12 noon).
    const later = (h: number) => refTime.hour === 12 || h > refTime.hour;
    const hourChoices = [3, 6, 9].filter(later);
    if (hourChoices.length && r() < 0.5) {
      hand = "HOUR";
      time = { hour: pick(r, hourChoices), minute: 0 };
    } else {
      hand = "MINUTE";
      time = { hour: pick(r, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(later)), minute: pick(r, [15, 30, 45]) };
    }
  }
  const angle = handAngle(hand, time);
  const answer = turn(twelve, angle);

  const stem = t(lang,
    `A clock lies flat on a table so that at ${timeText("en", refTime)} its ${handName("en", refHand)} points ${dn("en", refDir)}. In which direction will its ${handName("en", hand)} point at ${timeText("en", time)}?`,
    `एक घड़ी मेज़ पर इस तरह रखी है कि ${timeText("hi", refTime)} उसकी ${handName("hi", refHand)} ${dn("hi", refDir)} की ओर है। ${timeText("hi", time)} उसकी ${handName("hi", hand)} किस दिशा में होगी?`,
    `ਇੱਕ ਘੜੀ ਮੇਜ਼ ਉੱਤੇ ਇਸ ਤਰ੍ਹਾਂ ਰੱਖੀ ਹੈ ਕਿ ${timeText("pa", refTime)} ਉਸ ਦੀ ${handName("pa", refHand)} ${dn("pa", refDir)} ਵੱਲ ਹੈ। ${timeText("pa", time)} ਉਸ ਦੀ ${handName("pa", hand)} ਕਿਸ ਦਿਸ਼ਾ ਵੱਲ ਹੋਵੇਗੀ?`);

  const steps: string[] = [];
  if (useHourRef) {
    const refAngle = handAngle("HOUR", refTime);
    steps.push(
      handWorking(lang, "HOUR", refTime),
      t(lang,
        `That hand points ${dn("en", refDir)}, so the 12 on the dial faces ${refAngle}° anticlockwise from ${dn("en", refDir)}: ${dn("en", twelve)}.`,
        `वह सुई ${dn("hi", refDir)} की ओर है, इसलिए घड़ी का 12, ${dn("hi", refDir)} से ${refAngle}° घड़ी की सुई की उल्टी दिशा में है: ${dn("hi", twelve)}।`,
        `ਉਹ ਸੂਈ ${dn("pa", refDir)} ਵੱਲ ਹੈ, ਇਸ ਲਈ ਘੜੀ ਦਾ 12, ${dn("pa", refDir)} ਤੋਂ ${refAngle}° ਘੜੀ ਦੀ ਸੂਈ ਤੋਂ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ ਹੈ: ${dn("pa", twelve)}।`),
    );
  } else {
    steps.push(t(lang,
      `At 12 noon both hands point to 12, so the 12 on the dial faces ${dn("en", twelve)}.`,
      `दोपहर 12 बजे दोनों सुइयाँ 12 पर होती हैं, इसलिए घड़ी का 12 ${dn("hi", twelve)} की ओर है।`,
      `ਦੁਪਹਿਰ 12 ਵਜੇ ਦੋਵੇਂ ਸੂਈਆਂ 12 ਉੱਤੇ ਹੁੰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਘੜੀ ਦਾ 12 ${dn("pa", twelve)} ਵੱਲ ਹੈ।`));
  }
  steps.push(handWorking(lang, hand, time), turnResult(lang, twelve, angle, answer));

  const otherAngle = handAngle(hand === "HOUR" ? "MINUTE" : "HOUR", time);
  const otherHand = otherAngle % 45 === 0 ? [turn(twelve, otherAngle)] : [];
  const options = directionOptions(r, answer, [turn(twelve, -angle), turn(answer, 180), ...otherHand, twelve, turn(answer, 45)]);
  return finish("DIR-QL-046", lang, stem, options, answer, steps, difficulty, {
    kind: "CLOCK_COMPASS", reference: { time: refTime, hand: refHand, direction: refDir }, twelveFaces: twelve, hand, time,
  });
}

// ---------- DIR-QL-047 turns in degrees, then a side ----------

type Side = "LEFT" | "RIGHT" | "BEHIND";
const SIDE_OFFSET: Record<Side, number> = { LEFT: -90, RIGHT: 90, BEHIND: 180 };

function ql047(seed: number, lang: Dir002Lang): Dir002Question {
  const r = rng(seed ^ 0x47047);
  const difficulty = difficultyFrom(r);
  const person = pick(r, PEOPLE);
  const turnCount = difficulty === "EASY" ? 2 : 3;
  const sizes = difficulty === "HARD" ? [45, 90, 135, 180, 270] : [90, 180, 270];
  const start: Dir = difficulty === "HARD" ? pick(r, DIRS) : pick(r, CARDINAL);
  let turns: number[] = [];
  // No turn that simply undoes the one before it, the turns must not cancel out overall,
  // and a Hard question uses at least one 45° step.
  for (let attempt = 0; attempt < 200; attempt += 1) {
    turns = [];
    for (let i = 0; i < turnCount; i += 1) {
      const size = pick(r, sizes);
      turns.push(size === 180 ? 180 : size * (r() < 0.5 ? 1 : -1));
    }
    const undoes = turns.some((x, i) => i > 0 && norm(x + turns[i - 1]!) === 0);
    const net = norm(turns.reduce((a, b) => a + b, 0));
    const corner = difficulty !== "HARD" || turns.some((x) => Math.abs(x) % 90 !== 0);
    if (!undoes && net !== 0 && corner) break;
  }
  const side: Side = difficulty === "EASY" ? pick(r, ["LEFT", "RIGHT"] as const) : pick(r, ["LEFT", "RIGHT", "BEHIND"] as const);

  const facings: Dir[] = [];
  let facing = start;
  for (const x of turns) { facing = turn(facing, x); facings.push(facing); }
  const answer = turn(facing, SIDE_OFFSET[side]);

  const he = person.f;
  const n = (lang: Dir002Lang) => person[lang];
  // Turns are given exactly as made (a 270° turn stays 270°), so every language describes the same moves.
  const turnPhrase = (lang: Dir002Lang, x: number) => {
    const a = Math.abs(x);
    if (a === 180) return "180°";
    return x > 0
      ? t(lang, `${a}° clockwise`, `${a}° घड़ी की सुई की दिशा में`, `${a}° ਘੜੀ ਦੀ ਸੂਈ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ`)
      : t(lang, `${a}° anticlockwise`, `${a}° घड़ी की सुई की उल्टी दिशा में`, `${a}° ਘੜੀ ਦੀ ਸੂਈ ਤੋਂ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ`);
  };
  const seqEn = turns.map((x) => turnPhrase("en", x));
  const seqHi = turns.map((x) => `${turnPhrase("hi", x)}`);
  const seqPa = turns.map((x) => `${turnPhrase("pa", x)}`);
  const listEn = seqEn.length === 2 ? `${seqEn[0]} and then ${seqEn[1]}` : `${seqEn[0]}, then ${seqEn[1]}, and then ${seqEn[2]}`;
  const listHi = seqHi.length === 2 ? `पहले ${seqHi[0]} और फिर ${seqHi[1]}` : `पहले ${seqHi[0]}, फिर ${seqHi[1]} और फिर ${seqHi[2]}`;
  const listPa = seqPa.length === 2 ? `ਪਹਿਲਾਂ ${seqPa[0]} ਅਤੇ ਫਿਰ ${seqPa[1]}` : `ਪਹਿਲਾਂ ${seqPa[0]}, ਫਿਰ ${seqPa[1]} ਅਤੇ ਫਿਰ ${seqPa[2]}`;
  const pronoun = he ? "She" : "He";
  const poss = he ? "her" : "his";
  const ask = t(lang,
    side === "BEHIND" ? `Which direction is behind ${he ? "her" : "him"} now?` : `Which direction is on ${poss} ${side.toLowerCase()} now?`,
    side === "BEHIND" ? "अब उसकी पीठ किस दिशा की ओर है?" : `अब उसके ${side === "LEFT" ? "बाएँ" : "दाएँ"} हाथ की ओर कौन-सी दिशा है?`,
    side === "BEHIND" ? "ਹੁਣ ਉਸ ਦੀ ਪਿੱਠ ਕਿਸ ਦਿਸ਼ਾ ਵੱਲ ਹੈ?" : `ਹੁਣ ਉਸ ਦੇ ${side === "LEFT" ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਹੱਥ ਵੱਲ ਕਿਹੜੀ ਦਿਸ਼ਾ ਹੈ?`);
  const stem = t(lang,
    `${n("en")} is facing ${dn("en", start)}. ${pronoun} turns ${listEn}. ${ask}`,
    `${n("hi")} ${dn("hi", start)} की ओर मुँह करके ${he ? "खड़ी" : "खड़ा"} है। वह ${listHi} घूम${he ? "ती" : "ता"} है। ${ask}`,
    `${n("pa")} ${dn("pa", start)} ਵੱਲ ਮੂੰਹ ਕਰਕੇ ${he ? "ਖੜ੍ਹੀ" : "ਖੜ੍ਹਾ"} ਹੈ। ਉਹ ${listPa} ਘੁੰਮ${he ? "ਦੀ" : "ਦਾ"} ਹੈ। ${ask}`);

  const steps: string[] = [t(lang,
    `${n("en")} starts facing ${dn("en", start)}.`,
    `${n("hi")} शुरू में ${dn("hi", start)} की ओर देख ${he ? "रही" : "रहा"} है।`,
    `${n("pa")} ਸ਼ੁਰੂ ਵਿੱਚ ${dn("pa", start)} ਵੱਲ ਮੂੰਹ ਕਰਕੇ ${he ? "ਖੜ੍ਹੀ" : "ਖੜ੍ਹਾ"} ਹੈ।`)];
  turns.forEach((x, i) => {
    const now = facings[i]!;
    steps.push(t(lang,
      `Turn ${turnPhrase("en", x)}: ${pronoun.toLowerCase()} now faces ${dn("en", now)}.`,
      `${turnPhrase("hi", x)} घूमने के बाद उसका मुँह ${dn("hi", now)} की ओर है।`,
      `${turnPhrase("pa", x)} ਘੁੰਮਣ ਤੋਂ ਬਾਅਦ ਉਸ ਦਾ ਮੂੰਹ ${dn("pa", now)} ਵੱਲ ਹੈ।`));
  });
  steps.push(side === "BEHIND"
    ? t(lang,
      `${poss[0]!.toUpperCase()}${poss.slice(1)} back points the opposite way to where ${pronoun.toLowerCase()} faces: ${dn("en", facing)} → ${dn("en", answer)}.`,
      `पीठ, मुँह की दिशा के ठीक उल्टी ओर होती है: ${dn("hi", facing)} → ${dn("hi", answer)}।`,
      `ਪਿੱਠ, ਮੂੰਹ ਦੀ ਦਿਸ਼ਾ ਤੋਂ ਬਿਲਕੁਲ ਉਲਟ ਹੁੰਦੀ ਹੈ: ${dn("pa", facing)} → ${dn("pa", answer)}।`)
    : t(lang,
      `${poss[0]!.toUpperCase()}${poss.slice(1)} ${side.toLowerCase()} hand is 90° ${side === "LEFT" ? "anticlockwise" : "clockwise"} from where ${pronoun.toLowerCase()} faces: ${dn("en", facing)} → ${dn("en", answer)}.`,
      `${side === "LEFT" ? "बायाँ" : "दायाँ"} हाथ, मुँह की दिशा से 90° ${side === "LEFT" ? "घड़ी की सुई की उल्टी दिशा में" : "घड़ी की सुई की दिशा में"} होता है: ${dn("hi", facing)} → ${dn("hi", answer)}।`,
      `${side === "LEFT" ? "ਖੱਬਾ" : "ਸੱਜਾ"} ਹੱਥ, ਮੂੰਹ ਦੀ ਦਿਸ਼ਾ ਤੋਂ 90° ${side === "LEFT" ? "ਘੜੀ ਦੀ ਸੂਈ ਤੋਂ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ" : "ਘੜੀ ਦੀ ਸੂਈ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ"} ਹੁੰਦਾ ਹੈ: ${dn("pa", facing)} → ${dn("pa", answer)}।`));

  // Usual slips: answering the facing direction, the other side, forgetting the last turn, using the start.
  const beforeLast = turnCount > 1 ? turn(facings[turnCount - 2]!, SIDE_OFFSET[side]) : start;
  const options = directionOptions(r, answer, [facing, turn(answer, 180), beforeLast, turn(start, SIDE_OFFSET[side])]);
  return finish("DIR-QL-047", lang, stem, options, answer, steps, difficulty, {
    kind: "TURNS_THEN_SIDE", person: person.en, gender: person.f ? "F" : "M", start, turnsClockwise: turns, side, finalFacing: facing,
  });
}

export function generateDir002Question(qlId: Dir002QlId, lang: Dir002Lang, seed: number): Dir002Question {
  if (qlId === "DIR-QL-045") return ql045(seed, lang);
  if (qlId === "DIR-QL-046") return ql046(seed, lang);
  if (qlId === "DIR-QL-047") return ql047(seed, lang);
  throw new Error(`Unknown DIR-002 QL ${String(qlId)}`);
}
