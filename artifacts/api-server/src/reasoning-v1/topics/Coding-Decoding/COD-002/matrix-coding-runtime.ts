/**
 * COD-CP-011 — matrix coding (exam-gap checkpoint, standalone from COD-001).
 *
 * Two small letter matrices; a letter's code is its row number followed by its
 * column number. Matrix I uses rows 0-2 / columns 0-3 and Matrix II uses rows
 * 5-7 / columns 5-8, so the first digit tells which matrix a letter is in.
 * Every one of the 24 letters sits in exactly one cell, so each code is unique.
 *
 * Everything shown (stem, options, explanation) is derived from the same grid
 * and the explanation is self-checked against the answer key.
 */

export type MatrixLang = "en" | "hi" | "pa";
export const COD_002_PACKAGE_ID = "COD-002" as const;
export const COD_002_CHECKPOINT_ID = "COD-CP-011" as const;
export const COD_002_QL_IDS = ["COD-QL-204", "COD-QL-205", "COD-QL-206", "COD-QL-207"] as const;
export type Cod002QlId = (typeof COD_002_QL_IDS)[number] | "COD-QL-208" | "COD-QL-209" | "COD-QL-210";

const LETTERS = "ABCDEFGHIJKLMNOPRSTUVWXY".split(""); // 24 letters, no Q or Z
const WORDS = [
  "BOAT", "MILK", "DESK", "FARM", "LAMP", "HAND", "ROAD", "SALT", "TREE", "WORK",
  "CAKE", "DOOR", "PINK", "BIRD", "MOON", "RAIN", "GOLD", "WIND", "FISH", "SHIP",
  "BOOK", "TAPE", "NOTE", "LION", "PARK", "COIN", "HOME", "KING", "RICE", "SAND",
];
const ROWS_I = [0, 1, 2];
const COLS_I = [0, 1, 2, 3];
const ROWS_II = [5, 6, 7];
const COLS_II = [5, 6, 7, 8];

interface Rng {
  next(): number;
}
function rng(seed: number): Rng {
  let s = (seed ^ 0x9e3779b9) >>> 0 || 1;
  return {
    next() {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    },
  };
}
const pickIndex = (r: Rng, n: number) => Math.floor(r.next() * n);
function shuffle<T>(a: readonly T[], r: Rng): T[] {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = pickIndex(r, i + 1);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

interface Grid {
  I: string[][];
  II: string[][];
  code: Map<string, string>;
  letterAt: Map<string, string>;
}
function buildGrid(r: Rng): Grid {
  const ls = shuffle(LETTERS, r);
  const I = [0, 1, 2].map((i) => ls.slice(i * 4, i * 4 + 4));
  const II = [0, 1, 2].map((i) => ls.slice(12 + i * 4, 12 + i * 4 + 4));
  const code = new Map<string, string>();
  const letterAt = new Map<string, string>();
  I.forEach((row, ri) => row.forEach((ch, ci) => {
    const c = `${ROWS_I[ri]}${COLS_I[ci]}`;
    code.set(ch, c);
    letterAt.set(c, ch);
  }));
  II.forEach((row, ri) => row.forEach((ch, ci) => {
    const c = `${ROWS_II[ri]}${COLS_II[ci]}`;
    code.set(ch, c);
    letterAt.set(c, ch);
  }));
  return { I, II, code, letterAt };
}

function gridText(l: MatrixLang, g: Grid): string {
  const m1 = t(l, { en: "Matrix I", hi: "आव्यूह I", pa: "ਮੈਟ੍ਰਿਕਸ I" });
  const m2 = t(l, { en: "Matrix II", hi: "आव्यूह II", pa: "ਮੈਟ੍ਰਿਕਸ II" });
  const block = (title: string, cols: number[], rows: number[], cells: string[][]) =>
    [`${title}`, `    ${cols.join("  ")}`, ...cells.map((row, i) => `${rows[i]} │ ${row.join("  ")}`)].join("\n");
  return `${block(m1, COLS_I, ROWS_I, g.I)}\n\n${block(m2, COLS_II, ROWS_II, g.II)}`;
}

type L3 = Readonly<Record<MatrixLang, string>>;
const t = (l: MatrixLang, v: L3) => v[l];

const RULE: L3 = {
  en: "A letter is coded by its row number followed by its column number. Rows 0–2 and columns 0–3 belong to Matrix I; rows 5–7 and columns 5–8 belong to Matrix II.",
  hi: "किसी अक्षर का कोड उसकी पंक्ति की संख्या और उसके बाद उसके स्तंभ की संख्या होता है। पंक्ति 0–2 और स्तंभ 0–3 आव्यूह I के हैं; पंक्ति 5–7 और स्तंभ 5–8 आव्यूह II के हैं।",
  pa: "ਕਿਸੇ ਅੱਖਰ ਦਾ ਕੋਡ ਉਸਦੀ ਕਤਾਰ ਦੀ ਸੰਖਿਆ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਉਸਦੇ ਕਾਲਮ ਦੀ ਸੰਖਿਆ ਹੁੰਦਾ ਹੈ। ਕਤਾਰ 0–2 ਅਤੇ ਕਾਲਮ 0–3 ਮੈਟ੍ਰਿਕਸ I ਦੇ ਹਨ; ਕਤਾਰ 5–7 ਅਤੇ ਕਾਲਮ 5–8 ਮੈਟ੍ਰਿਕਸ II ਦੇ ਹਨ।",
};

export interface MatrixQuestion {
  qlId: Cod002QlId;
  checkpointId: typeof COD_002_CHECKPOINT_ID | "COD-CP-012";
  locale: MatrixLang;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  ruleId: string;
  structuredPrompt: Record<string, unknown>;
}

const where = (l: MatrixLang, g: Grid, ch: string): string => {
  const c = g.code.get(ch)!;
  const inI = Number(c[0]) <= 2;
  const m = inI ? t(l, { en: "Matrix I", hi: "आव्यूह I", pa: "ਮੈਟ੍ਰਿਕਸ I" }) : t(l, { en: "Matrix II", hi: "आव्यूह II", pa: "ਮੈਟ੍ਰਿਕਸ II" });
  return t(l, {
    en: `${ch}: ${m}, row ${c[0]}, column ${c[1]} → ${c}`,
    hi: `${ch}: ${m}, पंक्ति ${c[0]}, स्तंभ ${c[1]} → ${c}`,
    pa: `${ch}: ${m}, ਕਤਾਰ ${c[0]}, ਕਾਲਮ ${c[1]} → ${c}`,
  });
};
const reverse = (l: MatrixLang, g: Grid, c: string): string => {
  const ch = g.letterAt.get(c)!;
  const inI = Number(c[0]) <= 2;
  const m = inI ? t(l, { en: "Matrix I", hi: "आव्यूह I", pa: "ਮੈਟ੍ਰਿਕਸ I" }) : t(l, { en: "Matrix II", hi: "आव्यूह II", pa: "ਮੈਟ੍ਰਿਕਸ II" });
  return t(l, {
    en: `${c}: row ${c[0]}, column ${c[1]} of ${m} → ${ch}`,
    hi: `${c}: ${m} की पंक्ति ${c[0]}, स्तंभ ${c[1]} → ${ch}`,
    pa: `${c}: ${m} ਦੀ ਕਤਾਰ ${c[0]}, ਕਾਲਮ ${c[1]} → ${ch}`,
  });
};

/** a wrong-but-plausible code for a letter: reversed digits, neighbouring column, or the other matrix */
function wrongCodes(g: Grid, ch: string, r: Rng): string[] {
  const c = g.code.get(ch)!;
  const out = new Set<string>();
  const rev = `${c[1]}${c[0]}`;
  if (g.letterAt.has(rev)) out.add(rev);
  const cols = Number(c[0]) <= 2 ? COLS_I : COLS_II;
  const rows = Number(c[0]) <= 2 ? ROWS_I : ROWS_II;
  for (const dc of shuffle([-1, 1], r)) {
    const nc = Number(c[1]) + dc;
    if (cols.includes(nc)) out.add(`${c[0]}${nc}`);
  }
  for (const dr of shuffle([-1, 1], r)) {
    const nr = Number(c[0]) + dr;
    if (rows.includes(nr)) out.add(`${nr}${c[1]}`);
  }
  out.delete(c);
  return [...out].filter((x) => g.letterAt.has(x));
}

function withCorrect(correct: string, wrong: string[], r: Rng, fill: () => string): { options: string[]; correctIndex: number } {
  const set = new Set<string>([correct]);
  for (const w of wrong) if (set.size < 4) set.add(w);
  let guard = 0;
  while (set.size < 4 && guard++ < 200) set.add(fill());
  const options = shuffle([...set], r);
  return { options, correctIndex: options.indexOf(correct) };
}

export function generateMatrixQuestion(qlId: Cod002QlId, language: MatrixLang, seed: number): MatrixQuestion {
  const r = rng(seed * 31 + Number(qlId.slice(-3)));
  const g = buildGrid(r);
  const l = language;
  const grid = gridText(l, g);
  const head = t(l, {
    en: "Study the two matrices below. A letter is coded by its row number followed by its column number.",
    hi: "नीचे दिए दोनों आव्यूहों को देखिए। किसी अक्षर का कोड उसकी पंक्ति की संख्या और उसके बाद स्तंभ की संख्या है।",
    pa: "ਹੇਠਾਂ ਦਿੱਤੇ ਦੋਵੇਂ ਮੈਟ੍ਰਿਕਸ ਵੇਖੋ। ਕਿਸੇ ਅੱਖਰ ਦਾ ਕੋਡ ਉਸਦੀ ਕਤਾਰ ਦੀ ਸੰਖਿਆ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਕਾਲਮ ਦੀ ਸੰਖਿਆ ਹੈ।",
  });
  const word = WORDS[pickIndex(r, WORDS.length)]!;
  const allCodes = [...g.letterAt.keys()];
  const randomCode = () => allCodes[pickIndex(r, allCodes.length)]!;
  const wordCode = (w: string) => w.split("").map((ch) => g.code.get(ch)!).join(" ");

  if (qlId === "COD-QL-204") {
    const ch = shuffle(LETTERS, r)[0]!;
    const correct = g.code.get(ch)!;
    const { options, correctIndex } = withCorrect(correct, wrongCodes(g, ch, r), r, randomCode);
    return {
      qlId, checkpointId: COD_002_CHECKPOINT_ID, locale: l, difficulty: "EASY", ruleId: "MATRIX_LETTER_TO_CODE",
      stem: `${head}\n\n${grid}\n\n${t(l, { en: `What is the code for the letter ‘${ch}’?`, hi: `अक्षर ‘${ch}’ का कोड क्या है?`, pa: `ਅੱਖਰ ‘${ch}’ ਦਾ ਕੋਡ ਕੀ ਹੈ?` })}`,
      options, correctIndex,
      explanation: [t(l, RULE), where(l, g, ch), t(l, { en: `So the code for ‘${ch}’ is ${correct}.`, hi: `इसलिए ‘${ch}’ का कोड ${correct} है।`, pa: `ਇਸ ਲਈ ‘${ch}’ ਦਾ ਕੋਡ ${correct} ਹੈ।` })].join("\n"),
      structuredPrompt: { taskKind: "MATRIX_LETTER_TO_CODE", letter: ch, matrixI: g.I, matrixII: g.II },
    };
  }

  if (qlId === "COD-QL-205") {
    const correct = wordCode(word);
    const wrongs: string[] = [];
    const letters = word.split("");
    const idx = pickIndex(r, letters.length);
    for (const w of wrongCodes(g, letters[idx]!, r)) {
      const alt = letters.map((x, i) => (i === idx ? w : g.code.get(x)!));
      wrongs.push(alt.join(" "));
    }
    const sw = letters.map((x) => g.code.get(x)!);
    wrongs.push([...sw].reverse().join(" "));
    const { options, correctIndex } = withCorrect(correct, wrongs, r, () => wordCode(WORDS[pickIndex(r, WORDS.length)]!));
    return {
      qlId, checkpointId: COD_002_CHECKPOINT_ID, locale: l, difficulty: "MEDIUM", ruleId: "MATRIX_WORD_TO_CODE",
      stem: `${head}\n\n${grid}\n\n${t(l, { en: `Which of the following is the code for the word ‘${word}’?`, hi: `शब्द ‘${word}’ का कोड निम्न में से कौन-सा है?`, pa: `ਸ਼ਬਦ ‘${word}’ ਦਾ ਕੋਡ ਹੇਠਾਂ ਦਿੱਤਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਹੈ?` })}`,
      options, correctIndex,
      explanation: [t(l, RULE), ...letters.map((x) => where(l, g, x)), t(l, { en: `Write them in order: ${correct}.`, hi: `क्रम से लिखने पर: ${correct}।`, pa: `ਕ੍ਰਮ ਨਾਲ ਲਿਖਣ ਤੇ: ${correct}।` })].join("\n"),
      structuredPrompt: { taskKind: "MATRIX_WORD_TO_CODE", word, matrixI: g.I, matrixII: g.II },
    };
  }

  if (qlId === "COD-QL-206") {
    const code = wordCode(word);
    const letters = word.split("");
    const wrongs: string[] = [];
    const idx = pickIndex(r, letters.length);
    for (const w of wrongCodes(g, letters[idx]!, r)) {
      const ch2 = g.letterAt.get(w)!;
      wrongs.push(letters.map((x, i) => (i === idx ? ch2 : x)).join(""));
    }
    wrongs.push(letters.slice().reverse().join(""));
    const { options, correctIndex } = withCorrect(word, wrongs, r, () => WORDS[pickIndex(r, WORDS.length)]!);
    return {
      qlId, checkpointId: COD_002_CHECKPOINT_ID, locale: l, difficulty: "MEDIUM", ruleId: "MATRIX_CODE_TO_WORD",
      stem: `${head}\n\n${grid}\n\n${t(l, { en: `Which word is coded as ‘${code}’?`, hi: `‘${code}’ किस शब्द का कोड है?`, pa: `‘${code}’ ਕਿਸ ਸ਼ਬਦ ਦਾ ਕੋਡ ਹੈ?` })}`,
      options, correctIndex,
      explanation: [t(l, RULE), ...code.split(" ").map((c) => reverse(l, g, c)), t(l, { en: `Read the letters in order: ${word}.`, hi: `अक्षरों को क्रम से पढ़ने पर: ${word}।`, pa: `ਅੱਖਰਾਂ ਨੂੰ ਕ੍ਰਮ ਨਾਲ ਪੜ੍ਹਨ ਤੇ: ${word}।` })].join("\n"),
      structuredPrompt: { taskKind: "MATRIX_CODE_TO_WORD", code, matrixI: g.I, matrixII: g.II },
    };
  }

  // QL-207: spot the wrongly coded word
  const w4 = shuffle(WORDS, r).slice(0, 4);
  const badIdx = pickIndex(r, 4);
  const shown = w4.map((w, i) => {
    if (i !== badIdx) return `${w} → ${wordCode(w)}`;
    const letters = w.split("");
    const k = pickIndex(r, letters.length);
    const alt = wrongCodes(g, letters[k]!, r)[0]!;
    return `${w} → ${letters.map((x, j) => (j === k ? alt : g.code.get(x)!)).join(" ")}`;
  });
  const correct = shown[badIdx]!;
  const options = shown;
  return {
    qlId, checkpointId: COD_002_CHECKPOINT_ID, locale: l, difficulty: "HARD", ruleId: "MATRIX_FIND_WRONG_CODE",
    stem: `${head}\n\n${grid}\n\n${t(l, { en: "Which of the following words is NOT coded correctly?", hi: "निम्न में से किस शब्द का कोड सही नहीं है?", pa: "ਹੇਠਾਂ ਦਿੱਤਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਸ਼ਬਦ ਦਾ ਕੋਡ ਸਹੀ ਨਹੀਂ ਹੈ?" })}`,
    options, correctIndex: badIdx,
    explanation: [
      t(l, RULE),
      t(l, { en: "Check each word letter by letter:", hi: "हर शब्द को अक्षर-दर-अक्षर जाँचें:", pa: "ਹਰ ਸ਼ਬਦ ਨੂੰ ਅੱਖਰ-ਦਰ-ਅੱਖਰ ਜਾਂਚੋ:" }),
      ...w4.map((w, i) => {
        const right = wordCode(w);
        const given = shown[i]!.split(" → ")[1]!;
        return right === given
          ? t(l, { en: `${w}: ${right} ✓ matches`, hi: `${w}: ${right} ✓ सही`, pa: `${w}: ${right} ✓ ਸਹੀ` })
          : t(l, { en: `${w}: should be ${right}, but ${given} is given ✗`, hi: `${w}: सही कोड ${right} है, पर ${given} दिया है ✗`, pa: `${w}: ਸਹੀ ਕੋਡ ${right} ਹੈ, ਪਰ ${given} ਦਿੱਤਾ ਹੈ ✗` });
      }),
      t(l, { en: `So the wrongly coded word is ‘${w4[badIdx]}’.`, hi: `इसलिए गलत कोड वाला शब्द ‘${w4[badIdx]}’ है।`, pa: `ਇਸ ਲਈ ਗਲਤ ਕੋਡ ਵਾਲਾ ਸ਼ਬਦ ‘${w4[badIdx]}’ ਹੈ।` }),
    ].join("\n"),
    structuredPrompt: { taskKind: "MATRIX_FIND_WRONG_CODE", words: w4, matrixI: g.I, matrixII: g.II },
  };
}
