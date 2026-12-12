import { buildCp009Explanation } from "./cp009-explanation-v1";

/**
 * COD-001 learner explanation v1.
 *
 * Builds the explanation text that Question Studio serves for the letter,
 * number and digit coding families (CP-001..CP-007, QL-001..172). The working
 * is derived from the question's own structured data, re-applies the rule to
 * every given example, and is accepted only when it reproduces the frozen
 * correct option. If anything disagrees the caller keeps the original text.
 *
 * Words are English, Hindi or Punjabi; letters, digits and symbols are shared.
 */

export type CodExplainLang = "en" | "hi" | "pa";

type Q = Readonly<Record<string, any>>;
type L3 = Readonly<Record<CodExplainLang, string>>;

const A = 65;
const pos = (c: string) => c.charCodeAt(0) - A + 1;
const chr = (n: number) => String.fromCharCode(A + ((((n - 1) % 26) + 26) % 26));
const isVowel = (c: string) => "AEIOU".includes(c);
const mod = (n: number, m: number) => ((n % m) + m) % m;

const t = (l: CodExplainLang, v: L3) => v[l];

// ---------------------------------------------------------------- labels
const LBL = {
  rule: { en: "Rule", hi: "नियम", pa: "ਨਿਯਮ" },
  check: {
    en: "Check it on the first example",
    hi: "पहले उदाहरण पर जाँचें",
    pa: "ਪਹਿਲੀ ਉਦਾਹਰਣ ਉੱਤੇ ਜਾਂਚੋ",
  },
  others: {
    en: "The other examples follow the same rule.",
    hi: "बाकी उदाहरण भी इसी नियम पर चलते हैं।",
    pa: "ਬਾਕੀ ਉਦਾਹਰਣਾਂ ਵੀ ਇਸੇ ਨਿਯਮ ਉੱਤੇ ਚੱਲਦੀਆਂ ਹਨ।",
  },
  wrapF: {
    en: "past Z, so subtract 26",
    hi: "Z के आगे निकला, इसलिए 26 घटाया",
    pa: "Z ਤੋਂ ਅੱਗੇ ਨਿਕਲਿਆ, ਇਸ ਲਈ 26 ਘਟਾਇਆ",
  },
  wrapB: {
    en: "below A, so add 26",
    hi: "A से पीछे गया, इसलिए 26 जोड़ा",
    pa: "A ਤੋਂ ਪਿੱਛੇ ਗਿਆ, ਇਸ ਲਈ 26 ਜੋੜਿਆ",
  },
  wrapD: {
    en: "past 9, so subtract 10",
    hi: "9 के आगे निकला, इसलिए 10 घटाया",
    pa: "9 ਤੋਂ ਅੱਗੇ ਨਿਕਲਿਆ, ਇਸ ਲਈ 10 ਘਟਾਇਆ",
  },
  wrapDB: {
    en: "below 0, so add 10",
    hi: "0 से पीछे गया, इसलिए 10 जोड़ा",
    pa: "0 ਤੋਂ ਪਿੱਛੇ ਗਿਆ, ਇਸ ਲਈ 10 ਜੋੜਿਆ",
  },
} as const;

const applyTo = (l: CodExplainLang, w: string): string =>
  t(l, {
    en: `Now apply it to ‘${w}’`,
    hi: `अब इसे ‘${w}’ पर लगाएँ`,
    pa: `ਹੁਣ ਇਸਨੂੰ ‘${w}’ ਉੱਤੇ ਲਾਗੂ ਕਰੋ`,
  });
const reverseIt = (l: CodExplainLang, c: string, digits = false): string =>
  digits
    ? t(l, {
        en: `Undo the rule on each digit of ‘${c}’`,
        hi: `‘${c}’ के हर अंक पर नियम उलटा लगाएँ`,
        pa: `‘${c}’ ਦੇ ਹਰ ਅੰਕ ਉੱਤੇ ਨਿਯਮ ਉਲਟਾ ਲਗਾਓ`,
      })
    : t(l, {
        en: `Undo the rule on each letter of ‘${c}’`,
        hi: `‘${c}’ के हर अक्षर पर नियम उलटा लगाएँ`,
        pa: `‘${c}’ ਦੇ ਹਰ ਅੱਖਰ ਉੱਤੇ ਨਿਯਮ ਉਲਟਾ ਲਗਾਓ`,
      });
const answerLine = (l: CodExplainLang, kind: "code" | "word" | "missing", v: string): string => {
  if (kind === "word")
    return t(l, { en: `So the word is ‘${v}’.`, hi: `इसलिए शब्द ‘${v}’ है।`, pa: `ਇਸ ਲਈ ਸ਼ਬਦ ‘${v}’ ਹੈ।` });
  if (kind === "missing")
    return t(l, {
      en: `So ‘?’ is ${v}.`,
      hi: `इसलिए ‘?’ की जगह ${v} आएगा।`,
      pa: `ਇਸ ਲਈ ‘?’ ਦੀ ਥਾਂ ${v} ਆਵੇਗਾ।`,
    });
  return t(l, { en: `So the code is ‘${v}’.`, hi: `इसलिए कोड ‘${v}’ है।`, pa: `ਇਸ ਲਈ ਕੋਡ ‘${v}’ ਹੈ।` });
};

// ------------------------------------------------------- phrase helpers
const places = (l: CodExplainLang, n: number, fwd: boolean): string =>
  t(l, {
    en: `${n} place${n === 1 ? "" : "s"} ${fwd ? "forward" : "back"}`,
    hi: `${n} स्थान ${fwd ? "आगे" : "पीछे"}`,
    pa: `${n} ਥਾਂ ${fwd ? "ਅੱਗੇ" : "ਪਿੱਛੇ"}`,
  });
const signed = (l: CodExplainLang, d: number): string => places(l, Math.abs(d), d >= 0);

// ------------------------------------------------------------ line trace
interface Step {
  from: string;
  to: string;
  line: string;
}

function letterShift(l: CodExplainLang, ch: string, d: number, extra = ""): Step {
  const p = pos(ch);
  const raw = p + d;
  const to = chr(raw);
  const op = d >= 0 ? `+ ${d}` : `− ${-d}`;
  let line = `${ch}(${p}) ${op} = ${raw}`;
  if (raw > 26) line += ` → ${raw} − 26 = ${raw - 26}`;
  else if (raw < 1) line += ` → ${raw} + 26 = ${raw + 26}`;
  line += ` → ${to}`;
  if (raw > 26) line += `  (${t(l, LBL.wrapF)})`;
  else if (raw < 1) line += `  (${t(l, LBL.wrapB)})`;
  return { from: ch, to, line: extra ? `${line}  ${extra}` : line };
}

function digitShift(l: CodExplainLang, ch: string, d: number): Step {
  const v = Number(ch);
  const raw = v + d;
  const to = String(mod(raw, 10));
  const op = d >= 0 ? `+ ${d}` : `− ${-d}`;
  let line = `${ch} ${op} = ${raw}`;
  if (raw > 9) line += ` → ${raw} − 10 = ${raw - 10}  (${t(l, LBL.wrapD)})`;
  else if (raw < 0) line += ` → ${raw} + 10 = ${raw + 10}  (${t(l, LBL.wrapDB)})`;
  return { from: ch, to, line };
}

function opposite(ch: string): Step {
  const p = pos(ch);
  return { from: ch, to: chr(27 - p), line: `${ch}(${p}) → 27 − ${p} = ${27 - p} → ${chr(27 - p)}` };
}

// --------------------------------------------------- rule model (letters)
type Delta = (i: number, ch: string, n: number) => number;
interface Rule {
  rule: (l: CodExplainLang) => string;
  /** position-wise letter rule, or null when the rule rearranges positions */
  delta?: Delta;
  oppositeMap?: boolean;
  /** rearrangement: returns the 1-based source positions in output order */
  order?: (n: number) => number[];
  orderText?: (l: CodExplainLang) => string;
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

function orderFor(id: string, ctx: Q): ((n: number) => number[]) | null {
  switch (id) {
    case "REVERSE_SEQUENCE":
    case "REVERSE":
      return (n) => range(n).reverse();
    case "CYCLIC_POSITION_ROTATION":
    case "ROTATE": {
      const left = (ctx.direction ?? ctx.rotationDirection) === "LEFT";
      const k = Number(ctx.amount ?? ctx.rotationAmount);
      return (n) => range(n).map((j) => mod(left ? j - 1 + k : j - 1 - k, n) + 1);
    }
    case "HALF_SWAP":
      return (n) => {
        const h = Math.floor(n / 2);
        return n % 2 === 0
          ? [...range(n).slice(h), ...range(n).slice(0, h)]
          : [...range(n).slice(h + 1), h + 1, ...range(n).slice(0, h)];
      };
    case "PAIR_SWAP":
      return (n) => range(n).map((j) => (j % 2 === 1 ? (j + 1 <= n ? j + 1 : j) : j - 1));
    case "ODD_THEN_EVEN_EXTRACTION":
      return (n) => [...range(n).filter((j) => j % 2 === 1), ...range(n).filter((j) => j % 2 === 0)];
    case "EVEN_THEN_ODD_EXTRACTION":
      return (n) => [...range(n).filter((j) => j % 2 === 0), ...range(n).filter((j) => j % 2 === 1)];
    case "OUTER_INNER_INTERLEAVING":
      return (n) => {
        const out: number[] = [];
        let a = 1;
        let b = n;
        let fromLeft = (ctx.startSide ?? "LEFT") === "LEFT";
        while (a <= b) {
          out.push(fromLeft ? a++ : b--);
          fromLeft = !fromLeft;
        }
        return out;
      };
    default:
      return null;
  }
}

function orderPhrase(id: string, ctx: Q, l: CodExplainLang): string {
  switch (id) {
    case "REVERSE_SEQUENCE":
    case "REVERSE":
      return t(l, {
        en: "Write the letters in reverse order.",
        hi: "अक्षरों को उलटे क्रम में लिखें।",
        pa: "ਅੱਖਰਾਂ ਨੂੰ ਉਲਟੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।",
      });
    case "CYCLIC_POSITION_ROTATION":
    case "ROTATE": {
      const left = (ctx.direction ?? ctx.rotationDirection) === "LEFT";
      const k = Number(ctx.amount ?? ctx.rotationAmount);
      return left
        ? t(l, {
            en: `Move the first ${k} letter${k === 1 ? "" : "s"} to the end.`,
            hi: `पहले ${k} अक्षर को अंत में ले जाएँ।`,
            pa: `ਪਹਿਲੇ ${k} ਅੱਖਰ ਨੂੰ ਅੰਤ ਵਿੱਚ ਲੈ ਜਾਓ।`,
          })
        : t(l, {
            en: `Move the last ${k} letter${k === 1 ? "" : "s"} to the front.`,
            hi: `अंतिम ${k} अक्षर को आगे ले आएँ।`,
            pa: `ਆਖ਼ਰੀ ${k} ਅੱਖਰ ਨੂੰ ਅੱਗੇ ਲੈ ਆਓ।`,
          });
    }
    case "HALF_SWAP":
      return t(l, {
        en: "Swap the two halves of the word.",
        hi: "शब्द के दोनों आधे भागों की जगह आपस में बदलें।",
        pa: "ਸ਼ਬਦ ਦੇ ਦੋਵਾਂ ਅੱਧਿਆਂ ਦੀ ਥਾਂ ਆਪਸ ਵਿੱਚ ਬਦਲੋ।",
      });
    case "PAIR_SWAP":
      return t(l, {
        en: "Swap the letters in each neighbouring pair (1st with 2nd, 3rd with 4th, …).",
        hi: "पास-पास की हर जोड़ी के अक्षर आपस में बदलें (पहला-दूसरा, तीसरा-चौथा, …)।",
        pa: "ਨਾਲ-ਨਾਲ ਦੀ ਹਰ ਜੋੜੀ ਦੇ ਅੱਖਰ ਆਪਸ ਵਿੱਚ ਬਦਲੋ (ਪਹਿਲਾ-ਦੂਜਾ, ਤੀਜਾ-ਚੌਥਾ, …)।",
      });
    case "ODD_THEN_EVEN_EXTRACTION":
      return t(l, {
        en: "Write the letters at positions 1, 3, 5, … first, then those at positions 2, 4, 6, ….",
        hi: "पहले स्थान 1, 3, 5, … के अक्षर लिखें, फिर स्थान 2, 4, 6, … के।",
        pa: "ਪਹਿਲਾਂ ਸਥਾਨ 1, 3, 5, … ਦੇ ਅੱਖਰ ਲਿਖੋ, ਫਿਰ ਸਥਾਨ 2, 4, 6, … ਦੇ।",
      });
    case "EVEN_THEN_ODD_EXTRACTION":
      return t(l, {
        en: "Write the letters at positions 2, 4, 6, … first, then those at positions 1, 3, 5, ….",
        hi: "पहले स्थान 2, 4, 6, … के अक्षर लिखें, फिर स्थान 1, 3, 5, … के।",
        pa: "ਪਹਿਲਾਂ ਸਥਾਨ 2, 4, 6, … ਦੇ ਅੱਖਰ ਲਿਖੋ, ਫਿਰ ਸਥਾਨ 1, 3, 5, … ਦੇ।",
      });
    default:
      return t(l, {
        en: "Take letters alternately from the left end and the right end, starting from the left.",
        hi: "बाएँ और दाएँ सिरे से बारी-बारी अक्षर लें, शुरुआत बाईं ओर से करें।",
        pa: "ਖੱਬੇ ਅਤੇ ਸੱਜੇ ਸਿਰੇ ਤੋਂ ਵਾਰੀ-ਵਾਰੀ ਅੱਖਰ ਲਵੋ, ਸ਼ੁਰੂਆਤ ਖੱਬੇ ਪਾਸਿਓਂ ਕਰੋ।",
      });
  }
}

const shiftNote = (l: CodExplainLang) =>
  t(l, { en: "(after Z comes A again)", hi: "(Z के बाद फिर A आता है)", pa: "(Z ਤੋਂ ਬਾਅਦ ਫਿਰ A ਆਉਂਦਾ ਹੈ)" });

/** Single-stage or stage-2 letter shift rules. */
function shiftRule(id: string, c: Q): Rule | null {
  const vowelDelta = (v: number, k: number): Delta => (_i, ch) => (isVowel(ch) ? v : k);
  switch (id) {
    case "UNIFORM_CYCLIC_SHIFT":
      return {
        delta: () => c.shift,
        rule: (l) =>
          t(l, {
            en: `Move every letter ${places(l, c.shift, true)} in the alphabet ${shiftNote(l)}.`,
            hi: `हर अक्षर को वर्णमाला में ${places(l, c.shift, true)} ले जाएँ ${shiftNote(l)}।`,
            pa: `ਹਰ ਅੱਖਰ ਨੂੰ ਵਰਣਮਾਲਾ ਵਿੱਚ ${places(l, c.shift, true)} ਲੈ ਜਾਓ ${shiftNote(l)}।`,
          }),
      };
    case "OPPOSITE_ALPHABET_MAP":
      return {
        oppositeMap: true,
        rule: (l) =>
          t(l, {
            en: "Replace each letter by its mirror letter: A↔Z, B↔Y, C↔X, … A letter at position p becomes the letter at position 27 − p.",
            hi: "हर अक्षर को उसके विपरीत अक्षर से बदलें: A↔Z, B↔Y, C↔X, … स्थान p का अक्षर स्थान 27 − p वाला अक्षर बन जाता है।",
            pa: "ਹਰ ਅੱਖਰ ਨੂੰ ਉਸਦੇ ਉਲਟ ਅੱਖਰ ਨਾਲ ਬਦਲੋ: A↔Z, B↔Y, C↔X, … ਸਥਾਨ p ਦਾ ਅੱਖਰ ਸਥਾਨ 27 − p ਵਾਲਾ ਅੱਖਰ ਬਣ ਜਾਂਦਾ ਹੈ।",
          }),
      };
    case "INCREMENTAL_FORWARD_SHIFT":
      return {
        delta: (i) => c.baseShift + i,
        rule: (l) =>
          t(l, {
            en: `The 1st letter moves ${places(l, c.baseShift, true)}, the 2nd moves ${places(l, c.baseShift + 1, true)}, the 3rd ${places(l, c.baseShift + 2, true)}, and so on — each next letter moves one more place.`,
            hi: `पहला अक्षर ${places(l, c.baseShift, true)}, दूसरा ${places(l, c.baseShift + 1, true)}, तीसरा ${places(l, c.baseShift + 2, true)} चलता है, और आगे इसी तरह — हर अगला अक्षर एक स्थान ज़्यादा चलता है।`,
            pa: `ਪਹਿਲਾ ਅੱਖਰ ${places(l, c.baseShift, true)}, ਦੂਜਾ ${places(l, c.baseShift + 1, true)}, ਤੀਜਾ ${places(l, c.baseShift + 2, true)} ਚੱਲਦਾ ਹੈ, ਅਤੇ ਅੱਗੇ ਇਸੇ ਤਰ੍ਹਾਂ — ਹਰ ਅਗਲਾ ਅੱਖਰ ਇੱਕ ਥਾਂ ਵੱਧ ਚੱਲਦਾ ਹੈ।`,
          }),
      };
    case "INCREMENTAL_BACKWARD_SHIFT":
      return {
        delta: (i) => -(c.baseShift + i),
        rule: (l) =>
          t(l, {
            en: `The 1st letter moves ${places(l, c.baseShift, false)}, the 2nd moves ${places(l, c.baseShift + 1, false)}, the 3rd ${places(l, c.baseShift + 2, false)}, and so on — each next letter moves one more place back.`,
            hi: `पहला अक्षर ${places(l, c.baseShift, false)}, दूसरा ${places(l, c.baseShift + 1, false)}, तीसरा ${places(l, c.baseShift + 2, false)} चलता है, और आगे इसी तरह — हर अगला अक्षर एक स्थान ज़्यादा पीछे जाता है।`,
            pa: `ਪਹਿਲਾ ਅੱਖਰ ${places(l, c.baseShift, false)}, ਦੂਜਾ ${places(l, c.baseShift + 1, false)}, ਤੀਜਾ ${places(l, c.baseShift + 2, false)} ਚੱਲਦਾ ਹੈ, ਅਤੇ ਅੱਗੇ ਇਸੇ ਤਰ੍ਹਾਂ — ਹਰ ਅਗਲਾ ਅੱਖਰ ਇੱਕ ਥਾਂ ਵੱਧ ਪਿੱਛੇ ਜਾਂਦਾ ਹੈ।`,
          }),
      };
    case "ALTERNATING_SIGNED_SHIFT": {
      const m = c.magnitude * c.firstDirection;
      return {
        delta: (i) => (i % 2 === 0 ? m : -m),
        rule: (l) =>
          t(l, {
            en: `The letters move alternately: the 1st ${places(l, c.magnitude, m > 0)}, the 2nd ${places(l, c.magnitude, m < 0)}, the 3rd ${places(l, c.magnitude, m > 0)}, and so on.`,
            hi: `अक्षर बारी-बारी से चलते हैं: पहला ${places(l, c.magnitude, m > 0)}, दूसरा ${places(l, c.magnitude, m < 0)}, तीसरा ${places(l, c.magnitude, m > 0)}, और आगे इसी तरह।`,
            pa: `ਅੱਖਰ ਵਾਰੀ-ਵਾਰੀ ਚੱਲਦੇ ਹਨ: ਪਹਿਲਾ ${places(l, c.magnitude, m > 0)}, ਦੂਜਾ ${places(l, c.magnitude, m < 0)}, ਤੀਜਾ ${places(l, c.magnitude, m > 0)}, ਅਤੇ ਅੱਗੇ ਇਸੇ ਤਰ੍ਹਾਂ।`,
          }),
      };
    }
    case "ODD_EVEN_POSITION_SHIFT":
      return {
        delta: (i) => (i % 2 === 0 ? c.oddShift : c.evenShift),
        rule: (l) =>
          t(l, {
            en: `Letters at odd positions (1st, 3rd, …) move ${signed(l, c.oddShift)}; letters at even positions (2nd, 4th, …) move ${signed(l, c.evenShift)}.`,
            hi: `विषम स्थानों (पहला, तीसरा, …) के अक्षर ${signed(l, c.oddShift)} चलते हैं; सम स्थानों (दूसरा, चौथा, …) के अक्षर ${signed(l, c.evenShift)} चलते हैं।`,
            pa: `ਬੇਜੋੜ ਥਾਵਾਂ (ਪਹਿਲਾ, ਤੀਜਾ, …) ਦੇ ਅੱਖਰ ${signed(l, c.oddShift)} ਚੱਲਦੇ ਹਨ; ਜੋੜ ਥਾਵਾਂ (ਦੂਜਾ, ਚੌਥਾ, …) ਦੇ ਅੱਖਰ ${signed(l, c.evenShift)} ਚੱਲਦੇ ਹਨ।`,
          }),
      };
    case "VOWEL_CONSONANT_CLASS_SHIFT":
      return {
        delta: vowelDelta(c.vowelShift, c.consonantShift),
        rule: (l) =>
          t(l, {
            en: `Vowels (A, E, I, O, U) move ${signed(l, c.vowelShift)}; consonants move ${signed(l, c.consonantShift)}.`,
            hi: `स्वर (A, E, I, O, U) ${signed(l, c.vowelShift)} चलते हैं; व्यंजन ${signed(l, c.consonantShift)} चलते हैं।`,
            pa: `ਸਵਰ (A, E, I, O, U) ${signed(l, c.vowelShift)} ਚੱਲਦੇ ਹਨ; ਵਿਅੰਜਨ ${signed(l, c.consonantShift)} ਚੱਲਦੇ ਹਨ।`,
          }),
      };
    case "ENDPOINT_INTERIOR_SHIFT":
      return {
        delta: (i, _ch, n) => (i === 0 || i === n - 1 ? c.endpointShift : c.interiorShift),
        rule: (l) =>
          t(l, {
            en: `The first and last letters move ${places(l, c.endpointShift, true)}; all the letters in between move ${places(l, c.interiorShift, true)}.`,
            hi: `पहला और अंतिम अक्षर ${places(l, c.endpointShift, true)} चलते हैं; बीच के सभी अक्षर ${places(l, c.interiorShift, true)} चलते हैं।`,
            pa: `ਪਹਿਲਾ ਅਤੇ ਆਖ਼ਰੀ ਅੱਖਰ ${places(l, c.endpointShift, true)} ਚੱਲਦੇ ਹਨ; ਵਿਚਕਾਰਲੇ ਸਾਰੇ ਅੱਖਰ ${places(l, c.interiorShift, true)} ਚੱਲਦੇ ਹਨ।`,
          }),
      };
    default:
      return null;
  }
}

// ------------------------------------------------ pipeline (stages) model
interface Stage {
  kind: "order" | "shift" | "opposite";
  rule: Rule;
  id: string;
  ctx: Q;
}

function buildStages(id: string, ctx: Q): Stage[] | null {
  const ord = (oid: string, octx: Q): Stage | null => {
    const o = orderFor(oid, octx);
    if (!o) return null;
    return { kind: "order", id: oid, ctx: octx, rule: { order: o, rule: (l) => orderPhrase(oid, octx, l) } };
  };
  const sh = (sid: string, sctx: Q): Stage | null => {
    const r = shiftRule(sid, sctx);
    return r ? { kind: r.oppositeMap ? "opposite" : "shift", id: sid, ctx: sctx, rule: r } : null;
  };
  const list = (...s: (Stage | null)[]) => (s.every(Boolean) ? (s as Stage[]) : null);
  switch (id) {
    case "REVERSE_THEN_INDEXED_SHIFT":
      return list(
        ord("REVERSE", {}),
        sh(ctx.direction < 0 ? "INCREMENTAL_BACKWARD_SHIFT" : "INCREMENTAL_FORWARD_SHIFT", { baseShift: ctx.baseShift }),
      );
    case "PAIR_SWAP_THEN_ALTERNATING_SHIFT":
      return list(ord("PAIR_SWAP", {}), sh("ALTERNATING_SIGNED_SHIFT", ctx));
    case "HALF_SWAP_THEN_ODD_EVEN_SHIFT":
      return list(ord("HALF_SWAP", {}), sh("ODD_EVEN_POSITION_SHIFT", ctx));
    case "ROTATE_THEN_CLASS_SHIFT":
      return list(ord("ROTATE", ctx), sh("VOWEL_CONSONANT_CLASS_SHIFT", ctx));
    case "OPPOSITE_MAP_WITH_POSITION_PERMUTATION":
      return list(sh("OPPOSITE_ALPHABET_MAP", {}), ord(ctx.permutationRuleId, ctx.permutationContext ?? {}));
    default:
      return null;
  }
}

// ----------------------------------------------------------- running a word
interface Run {
  /** printable working lines for the word */
  lines: string[];
  out: string[];
  /** per-position steps of the final letter stage (for decoding) */
  finalSteps?: Step[];
}

function runStage(l: CodExplainLang, st: Stage, input: string[], label: string | null): { out: string[]; lines: string[]; steps?: Step[] } {
  const n = input.length;
  if (st.kind === "order") {
    const ord = st.rule.order!(n);
    const out = ord.map((p) => input[p - 1]);
    const lines = [
      `${label ? label + " " : ""}${input.map((c, i) => `${i + 1}:${c}`).join(" ")}`,
      `${t(l, { en: "Take positions", hi: "इन स्थानों को क्रम से लें", pa: "ਇਨ੍ਹਾਂ ਸਥਾਨਾਂ ਨੂੰ ਕ੍ਰਮ ਨਾਲ ਲਵੋ" })}: ${ord.join(", ")}  →  ${out.join(" ")}`,
    ];
    return { out, lines };
  }
  const steps = input.map((ch, i) =>
    st.kind === "opposite" ? opposite(ch) : letterShift(l, ch, st.rule.delta!(i, ch, n)),
  );
  return { out: steps.map((s) => s.to), lines: steps.map((s) => s.line), steps };
}

function runLetters(l: CodExplainLang, stages: Stage[], word: string, showLabels: boolean): Run {
  let cur = word.split("");
  const lines: string[] = [];
  let finalSteps: Step[] | undefined;
  stages.forEach((st, k) => {
    const label = showLabels
      ? t(l, { en: `Step ${k + 1}`, hi: `चरण ${k + 1}`, pa: `ਕਦਮ ${k + 1}` }) + (k > 0 ? ` (${cur.join(" ")})` : "") + ":"
      : null;
    if (label && st.kind !== "order") lines.push(label);
    if (label && st.kind === "order") lines.push(label);
    const r = runStage(l, st, cur, null);
    lines.push(...r.lines);
    cur = r.out;
    if (r.steps) finalSteps = r.steps;
  });
  return { lines, out: cur, finalSteps };
}

function plainOut(stages: Stage[], word: string): string {
  let cur = word.split("");
  for (const st of stages) {
    const n = cur.length;
    if (st.kind === "order") cur = st.rule.order!(n).map((p) => cur[p - 1]);
    else cur = cur.map((ch, i) => (st.kind === "opposite" ? chr(27 - pos(ch)) : chr(pos(ch) + st.rule.delta!(i, ch, n))));
  }
  return cur.join("");
}

// ------------------------------------------------------------ rank rules
interface RankRule {
  rule: (l: CodExplainLang) => string;
  /** terms for the visible working and the final value(s) */
  encode: (w: string, l: CodExplainLang) => { parts: string[]; value: number[] };
  decodeElem?: (v: number, l: CodExplainLang) => { line: string; letter: string } | null;
  scalar: boolean;
}

const rk = (ch: string) => `${ch}=${pos(ch)}`;
const SEQ = (w: string, f: (p: number, i: number) => number, show: (ch: string, p: number, v: number) => string) => ({
  parts: w.split("").map((ch, i) => show(ch, pos(ch), f(pos(ch), i))),
  value: w.split("").map((ch, i) => f(pos(ch), i)),
});

function rankRule(id: string, c: Q): RankRule | null {
  const sumLine = (w: string) => w.split("").map((ch) => pos(ch));
  switch (id) {
    case "A1Z26_SEQUENCE_CODE":
      return {
        scalar: false,
        rule: (l) =>
          t(l, {
            en: "Write each letter's place in the alphabet (A = 1, B = 2, … Z = 26).",
            hi: "हर अक्षर का वर्णमाला में स्थान लिखें (A = 1, B = 2, … Z = 26)।",
            pa: "ਹਰ ਅੱਖਰ ਦਾ ਵਰਣਮਾਲਾ ਵਿੱਚ ਸਥਾਨ ਲਿਖੋ (A = 1, B = 2, … Z = 26)।",
          }),
        encode: (w) => SEQ(w, (p) => p, (ch, p) => `${ch}=${p}`),
        decodeElem: (v) => (v >= 1 && v <= 26 ? { line: `${v} → ${chr(v)}`, letter: chr(v) } : null),
      };
    case "Z1A26_SEQUENCE_CODE":
      return {
        scalar: false,
        rule: (l) =>
          t(l, {
            en: "Count the alphabet backwards: Z = 1, Y = 2, … A = 26. A letter at position p gets the number 27 − p.",
            hi: "वर्णमाला को उलटी गिनें: Z = 1, Y = 2, … A = 26। स्थान p वाले अक्षर का अंक 27 − p होता है।",
            pa: "ਵਰਣਮਾਲਾ ਨੂੰ ਉਲਟੀ ਗਿਣੋ: Z = 1, Y = 2, … A = 26। ਸਥਾਨ p ਵਾਲੇ ਅੱਖਰ ਦਾ ਅੰਕ 27 − p ਹੁੰਦਾ ਹੈ।",
          }),
        encode: (w) => SEQ(w, (p) => 27 - p, (ch, p, v) => `${ch}(${p}) → 27 − ${p} = ${v}`),
        decodeElem: (v) => (v >= 1 && v <= 26 ? { line: `27 − ${v} = ${27 - v} → ${chr(27 - v)}`, letter: chr(27 - v) } : null),
      };
    case "RANK_PLUS_CONSTANT_SEQUENCE":
      return {
        scalar: false,
        rule: (l) =>
          t(l, {
            en: `Take each letter's place in the alphabet (A = 1 … Z = 26) and add ${c.constant}.`,
            hi: `हर अक्षर का वर्णमाला में स्थान (A = 1 … Z = 26) लें और उसमें ${c.constant} जोड़ें।`,
            pa: `ਹਰ ਅੱਖਰ ਦਾ ਵਰਣਮਾਲਾ ਵਿੱਚ ਸਥਾਨ (A = 1 … Z = 26) ਲਵੋ ਅਤੇ ਉਸ ਵਿੱਚ ${c.constant} ਜੋੜੋ।`,
          }),
        encode: (w) => SEQ(w, (p) => p + c.constant, (ch, p, v) => `${ch}(${p}) + ${c.constant} = ${v}`),
        decodeElem: (v) => {
          const p = v - c.constant;
          return p >= 1 && p <= 26 ? { line: `${v} − ${c.constant} = ${p} → ${chr(p)}`, letter: chr(p) } : null;
        },
      };
    case "RANK_MINUS_CONSTANT_SEQUENCE":
      return {
        scalar: false,
        rule: (l) =>
          t(l, {
            en: `Take each letter's place in the alphabet (A = 1 … Z = 26) and subtract ${c.constant}.`,
            hi: `हर अक्षर का वर्णमाला में स्थान (A = 1 … Z = 26) लें और उसमें से ${c.constant} घटाएँ।`,
            pa: `ਹਰ ਅੱਖਰ ਦਾ ਵਰਣਮਾਲਾ ਵਿੱਚ ਸਥਾਨ (A = 1 … Z = 26) ਲਵੋ ਅਤੇ ਉਸ ਵਿੱਚੋਂ ${c.constant} ਘਟਾਓ।`,
          }),
        encode: (w) => SEQ(w, (p) => p - c.constant, (ch, p, v) => `${ch}(${p}) − ${c.constant} = ${v}`),
        decodeElem: (v) => {
          const p = v + c.constant;
          return p >= 1 && p <= 26 ? { line: `${v} + ${c.constant} = ${p} → ${chr(p)}`, letter: chr(p) } : null;
        },
      };
    case "SUM_OF_FORWARD_RANKS":
    case "SUM_PLUS_WORD_LENGTH":
    case "SUM_MINUS_WORD_LENGTH": {
      const adj = id === "SUM_PLUS_WORD_LENGTH" ? 1 : id === "SUM_MINUS_WORD_LENGTH" ? -1 : 0;
      return {
        scalar: true,
        rule: (l) =>
          adj === 0
            ? t(l, {
                en: "Add up the alphabet places of all the letters (A = 1 … Z = 26).",
                hi: "सभी अक्षरों के वर्णमाला स्थान (A = 1 … Z = 26) जोड़ दें।",
                pa: "ਸਾਰੇ ਅੱਖਰਾਂ ਦੇ ਵਰਣਮਾਲਾ ਸਥਾਨ (A = 1 … Z = 26) ਜੋੜ ਦਿਓ।",
              })
            : adj > 0
              ? t(l, {
                  en: "Add up the alphabet places of all the letters, then add the number of letters in the word.",
                  hi: "सभी अक्षरों के वर्णमाला स्थान जोड़ें, फिर उसमें शब्द के अक्षरों की संख्या जोड़ दें।",
                  pa: "ਸਾਰੇ ਅੱਖਰਾਂ ਦੇ ਵਰਣਮਾਲਾ ਸਥਾਨ ਜੋੜੋ, ਫਿਰ ਉਸ ਵਿੱਚ ਸ਼ਬਦ ਦੇ ਅੱਖਰਾਂ ਦੀ ਗਿਣਤੀ ਜੋੜ ਦਿਓ।",
                })
              : t(l, {
                  en: "Add up the alphabet places of all the letters, then subtract the number of letters in the word.",
                  hi: "सभी अक्षरों के वर्णमाला स्थान जोड़ें, फिर उसमें से शब्द के अक्षरों की संख्या घटा दें।",
                  pa: "ਸਾਰੇ ਅੱਖਰਾਂ ਦੇ ਵਰਣਮਾਲਾ ਸਥਾਨ ਜੋੜੋ, ਫਿਰ ਉਸ ਵਿੱਚੋਂ ਸ਼ਬਦ ਦੇ ਅੱਖਰਾਂ ਦੀ ਗਿਣਤੀ ਘਟਾ ਦਿਓ।",
                }),
        encode: (w, l) => {
          const ps = sumLine(w);
          const s = ps.reduce((a, b) => a + b, 0);
          const total = s + adj * w.length;
          const base = `${w.split("").map(rk).join(" + ")}`;
          const lines = [`${base}`, `${ps.join(" + ")} = ${s}`];
          if (adj !== 0) lines.push(`${s} ${adj > 0 ? "+" : "−"} ${w.length} (${t(l, { en: "letters", hi: "अक्षर", pa: "ਅੱਖਰ" })}) = ${total}`);
          return { parts: lines, value: [total] };
        },
      };
    }
    case "POSITION_WEIGHTED_SUM":
      return {
        scalar: true,
        rule: (l) =>
          t(l, {
            en: "Multiply each letter's alphabet place by its position in the word (1st, 2nd, 3rd, …) and add all the results.",
            hi: "हर अक्षर के वर्णमाला स्थान को शब्द में उसके स्थान (पहला, दूसरा, तीसरा, …) से गुणा करें और सभी परिणाम जोड़ दें।",
            pa: "ਹਰ ਅੱਖਰ ਦੇ ਵਰਣਮਾਲਾ ਸਥਾਨ ਨੂੰ ਸ਼ਬਦ ਵਿੱਚ ਉਸਦੇ ਸਥਾਨ (ਪਹਿਲਾ, ਦੂਜਾ, ਤੀਜਾ, …) ਨਾਲ ਗੁਣਾ ਕਰੋ ਅਤੇ ਸਾਰੇ ਨਤੀਜੇ ਜੋੜ ਦਿਓ।",
          }),
        encode: (w) => {
          const ps = sumLine(w);
          const prods = ps.map((p, i) => p * (i + 1));
          const total = prods.reduce((a, b) => a + b, 0);
          return {
            parts: [
              w.split("").map((ch, i) => `${ch}: ${ps[i]} × ${i + 1} = ${prods[i]}`).join("   "),
              `${prods.join(" + ")} = ${total}`,
            ],
            value: [total],
          };
        },
      };
    case "ODD_EVEN_POSITION_DIFFERENCE":
      return {
        scalar: true,
        rule: (l) =>
          t(l, {
            en: "Add the alphabet places of the letters at odd positions (1st, 3rd, …) and, separately, of those at even positions (2nd, 4th, …). The code is the difference of the two sums (larger − smaller).",
            hi: "विषम स्थानों (पहला, तीसरा, …) के अक्षरों के वर्णमाला स्थान जोड़ें और अलग से सम स्थानों (दूसरा, चौथा, …) के जोड़ें। कोड इन दोनों योगों का अंतर (बड़ा − छोटा) है।",
            pa: "ਬੇਜੋੜ ਥਾਵਾਂ (ਪਹਿਲਾ, ਤੀਜਾ, …) ਦੇ ਅੱਖਰਾਂ ਦੇ ਵਰਣਮਾਲਾ ਸਥਾਨ ਜੋੜੋ ਅਤੇ ਵੱਖਰੇ ਤੌਰ ਉੱਤੇ ਜੋੜ ਥਾਵਾਂ (ਦੂਜਾ, ਚੌਥਾ, …) ਦੇ ਜੋੜੋ। ਕੋਡ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਜੋੜਾਂ ਦਾ ਅੰਤਰ (ਵੱਡਾ − ਛੋਟਾ) ਹੈ।",
          }),
        encode: (w, l) => {
          const ps = sumLine(w);
          const odd = ps.filter((_, i) => i % 2 === 0);
          const even = ps.filter((_, i) => i % 2 === 1);
          const so = odd.reduce((a, b) => a + b, 0);
          const se = even.reduce((a, b) => a + b, 0);
          const hi = Math.max(so, se);
          const lo = Math.min(so, se);
          return {
            parts: [
              `${t(l, { en: "Odd positions", hi: "विषम स्थान", pa: "ਬੇਜੋੜ ਥਾਵਾਂ" })}: ${odd.length > 1 ? `${odd.join(" + ")} = ` : ""}${so}`,
              `${t(l, { en: "Even positions", hi: "सम स्थान", pa: "ਜੋੜ ਥਾਵਾਂ" })}: ${even.length > 1 ? `${even.join(" + ")} = ` : ""}${se}`,
              `${hi} − ${lo} = ${hi - lo}`,
            ],
            value: [hi - lo],
          };
        },
      };
    default:
      return null;
  }
}

// ------------------------------------------------------------- API
function langOf(locale: unknown): CodExplainLang {
  return locale === "hi-IN" ? "hi" : locale === "pa-IN" ? "pa" : "en";
}

const para = (...lines: (string | null | undefined | false)[]) => lines.filter(Boolean).join("\n");

function ruleHead(l: CodExplainLang, text: string): string {
  return `${t(l, LBL.rule)}: ${text}`;
}

function evidencePairs(sp: Q): { src: string; code: string }[] {
  return (sp.evidence ?? []).map((e: Q) => ({ src: String(e.source ?? e.word), code: String(e.code) }));
}

/** letter families CP-003 / CP-004 / CP-005 / CP-006 */
function explainLetterFamily(q: Q, l: CodExplainLang, correct: string): string | null {
  const sp = q.structuredPrompt;
  const id: string = q.ruleId;
  const ctx: Q = q.ruleContext ?? {};
  let stages: Stage[] | null = null;
  const shift = shiftRule(id, ctx);
  if (shift) stages = [{ kind: shift.oppositeMap ? "opposite" : "shift", id, ctx, rule: shift }];
  else if (orderFor(id, ctx)) {
    const o = orderFor(id, ctx)!;
    stages = [{ kind: "order", id, ctx, rule: { order: o, rule: (ll) => orderPhrase(id, ctx, ll) } }];
  } else stages = buildStages(id, ctx);
  if (!stages) return null;

  const pairs = evidencePairs(sp);
  if (pairs.length === 0) return null;
  // the rule must reproduce every given example
  for (const p of pairs) if (plainOut(stages, p.src) !== p.code) return null;

  const kind: string = sp.taskKind;
  const word: string = sp.targetWord;
  const enc: string | undefined = sp.encodedTarget;
  const multi = stages.length > 1;

  const target = plainOut(stages, word);
  // decide the answer shape and self-check against the frozen option
  let answer: string;
  if (kind === "DECODE_TARGET") {
    if (target !== enc || word !== correct) return null;
    answer = word;
  } else if (kind === "RECOVER_MISSING_LETTER" || kind === "RECOVER_MISSING_TOKEN") {
    const mi = Number(sp.missingIndex);
    if (target[mi] !== correct) return null;
    answer = correct;
  } else {
    if (target !== correct) return null;
    answer = target;
  }

  const ruleText = stages.map((s) => s.rule.rule(l));
  const head = ruleHead(l, multi ? ruleText.map((r, i) => `${t(l, { en: "(" + (i + 1) + ")", hi: "(" + (i + 1) + ")", pa: "(" + (i + 1) + ")" })} ${r}`).join(" ") : ruleText[0]);

  const ex = pairs[0];
  const exRun = runLetters(l, stages, ex.src, multi);
  const checkBlock = para(
    `${t(l, LBL.check)}: ‘${ex.src}’ → ‘${ex.code}’`,
    ...exRun.lines,
    pairs.length > 1 ? t(l, LBL.others) : null,
  );

  let work: string;
  if (kind === "DECODE_TARGET") {
    const fwd = runLetters(l, stages, word, multi);
    const single = stages.length === 1 && stages[0].kind !== "order" && fwd.finalSteps;
    if (single) {
      const back = (fwd.finalSteps as Step[]).map((s, i) => {
        const code = s.to;
        if (stages![0].kind === "opposite") {
          const o = opposite(code);
          return o.line;
        }
        const d = stages![0].rule.delta!(i, word[i], word.length);
        return letterShift(l, code, -d).line;
      });
      work = para(reverseIt(l, enc!), ...back);
    } else {
      work = para(
        t(l, {
          en: `Try the word ‘${word}’ by applying the rule to it`,
          hi: `शब्द ‘${word}’ पर नियम लगाकर देखें`,
          pa: `ਸ਼ਬਦ ‘${word}’ ਉੱਤੇ ਨਿਯਮ ਲਗਾ ਕੇ ਵੇਖੋ`,
        }),
        ...fwd.lines,
        t(l, {
          en: `This gives ‘${enc}’, exactly the code in the question.`,
          hi: `इससे ‘${enc}’ मिलता है, जो प्रश्न में दिया कोड ही है।`,
          pa: `ਇਸ ਤੋਂ ‘${enc}’ ਮਿਲਦਾ ਹੈ, ਜੋ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਦਿੱਤਾ ਕੋਡ ਹੀ ਹੈ।`,
        }),
      );
    }
    return para(head, "", checkBlock, "", work, answerLine(l, "word", answer));
  }

  const run = runLetters(l, stages, word, multi);
  if (kind === "RECOVER_MISSING_LETTER" || kind === "RECOVER_MISSING_TOKEN") {
    const mi = Number(sp.missingIndex);
    work = para(
      `${applyTo(l, word)} (‘${sp.displayedTargetCode}’)`,
      ...run.lines,
      `${t(l, { en: "Full code", hi: "पूरा कोड", pa: "ਪੂਰਾ ਕੋਡ" })}: ${target}`,
    );
    return para(head, "", checkBlock, "", work, answerLine(l, "missing", chr(pos(target[mi]))));
  }
  work = para(applyTo(l, word), ...run.lines);
  return para(head, "", checkBlock, "", work, answerLine(l, "code", answer));
}

/** CP-002 rank / sum families */
function explainRank(q: Q, l: CodExplainLang, correct: string): string | null {
  const sp = q.structuredPrompt;
  const rule = rankRule(q.ruleId, q.ruleContext ?? {});
  if (!rule) return null;
  const sepStr: string = sp.separator ?? "-";
  const pairs = evidencePairs(sp);
  for (const p of pairs) {
    const v = rule.encode(p.src, l).value.join(sepStr);
    if (v !== p.code) return null;
  }
  const kind: string = sp.taskKind;
  const word: string = sp.targetWord;
  const full = rule.encode(word, l);
  const ex = pairs[0];
  const exEnc = rule.encode(ex.src, l);
  const check = para(`${t(l, LBL.check)}: ‘${ex.src}’ → ‘${ex.code}’`, ...exEnc.parts.map(partLine(rule)), pairs.length > 1 ? t(l, LBL.others) : null);
  const head = ruleHead(l, rule.rule(l));

  if (kind === "DECODE_TARGET") {
    const enc: string = sp.encodedTarget;
    if (word !== correct || full.value.join(sepStr) !== enc) return null;
    if (!rule.scalar && rule.decodeElem) {
      const items = enc.split(sepStr).map((s) => rule.decodeElem!(Number(s), l));
      if (items.some((x) => !x) || items.map((x) => x!.letter).join("") !== word) return null;
      return para(head, "", check, "", reverseIt(l, enc), ...items.map((x) => x!.line), answerLine(l, "word", word));
    }
    return para(
      head, "", check, "",
      t(l, { en: `Try the word ‘${word}’`, hi: `शब्द ‘${word}’ को जाँचें`, pa: `ਸ਼ਬਦ ‘${word}’ ਨੂੰ ਜਾਂਚੋ` }),
      ...full.parts.map(partLine(rule)),
      t(l, { en: `This matches the given code ${enc}.`, hi: `यह दिए गए कोड ${enc} से मेल खाता है।`, pa: `ਇਹ ਦਿੱਤੇ ਕੋਡ ${enc} ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।` }),
      answerLine(l, "word", word),
    );
  }
  if (kind === "RECOVER_MISSING_VALUE") {
    const mi = sp.missingIndex === undefined || sp.missingIndex === null ? 0 : Number(sp.missingIndex);
    if (String(full.value[rule.scalar ? 0 : mi]) !== correct) return null;
    return para(
      head, "", check, "",
      `${applyTo(l, word)} (‘${sp.displayedTargetCode}’)`,
      ...full.parts.map(partLine(rule)),
      answerLine(l, "missing", correct),
    );
  }
  if (full.value.join(sepStr) !== correct) return null;
  return para(head, "", check, "", applyTo(l, word), ...full.parts.map(partLine(rule)), answerLine(l, "code", correct));
}

const partLine = (rule: RankRule) => (p: string) => (rule.scalar ? p : p);

/** CP-006 stage 2 rank + CP-006 TRANSFORM_THEN_RANK (shift then A1Z26) */
function explainTransformRank(q: Q, l: CodExplainLang, correct: string): string | null {
  const ctx: Q = q.ruleContext ?? {};
  const sp = q.structuredPrompt;
  const inner = shiftRule(ctx.transformRuleId, ctx.transformContext ?? {});
  if (!inner) return null;
  const sepStr = ctx.separator ?? "-";
  const stage: Stage = { kind: "shift", id: ctx.transformRuleId, ctx: ctx.transformContext, rule: inner };
  const enc = (w: string) => plainOut([stage], w).split("").map((c) => pos(c)).join(sepStr);
  const pairs = evidencePairs(sp);
  for (const p of pairs) if (enc(p.src) !== p.code) return null;
  const kind = sp.taskKind;
  const word: string = sp.targetWord;
  const full = enc(word);
  const ex = pairs[0];
  const head = ruleHead(l, `${inner.rule(l)} ${t(l, { en: "Then write the alphabet place of each new letter.", hi: "फिर हर नए अक्षर का वर्णमाला स्थान लिखें।", pa: "ਫਿਰ ਹਰ ਨਵੇਂ ਅੱਖਰ ਦਾ ਵਰਣਮਾਲਾ ਸਥਾਨ ਲਿਖੋ।" })}`);
  const show = (w: string) => {
    const r = runLetters(l, [stage], w, false);
    return [...r.lines, `${r.out.join(" ")} → ${r.out.map((c) => pos(c)).join(sepStr)}`];
  };
  const check = para(`${t(l, LBL.check)}: ‘${ex.src}’ → ‘${ex.code}’`, ...show(ex.src), pairs.length > 1 ? t(l, LBL.others) : null);
  if (kind === "DECODE_TARGET") {
    if (word !== correct || full !== sp.encodedTarget) return null;
    return para(head, "", check, "", t(l, { en: `Try the word ‘${word}’`, hi: `शब्द ‘${word}’ को जाँचें`, pa: `ਸ਼ਬਦ ‘${word}’ ਨੂੰ ਜਾਂਚੋ` }), ...show(word), answerLine(l, "word", word));
  }
  if (kind === "RECOVER_MISSING_TOKEN" || kind === "RECOVER_MISSING_LETTER" || kind === "RECOVER_MISSING_VALUE") {
    const mi = Number(sp.missingIndex);
    if (full.split(sepStr)[mi] !== correct) return null;
    return para(head, "", check, "", `${applyTo(l, word)} (‘${sp.displayedTargetCode}’)`, ...show(word), answerLine(l, "missing", correct));
  }
  if (full !== correct) return null;
  return para(head, "", check, "", applyTo(l, word), ...show(word), answerLine(l, "code", correct));
}

/** CP-007 digit translation */
function explainDigits(q: Q, l: CodExplainLang, correct: string): string | null {
  const sp = q.structuredPrompt;
  const k = Number(q.metadata?.shift);
  if (!Number.isInteger(k)) return null;
  const apply = (s: string) => s.split("").map((ch) => String(mod(Number(ch) + k, 10))).join("");
  const unapply = (s: string) => s.split("").map((ch) => String(mod(Number(ch) - k, 10))).join("");
  for (const e of sp.evidence ?? []) if (apply(String(e.source)) !== String(e.code)) return null;
  const kind = sp.taskKind;
  const src: string = sp.targetSource;
  const code: string = sp.targetCode;
  if (apply(src) !== code) return null;
  const rule = ruleHead(
    l,
    t(l, {
      en: `Every digit moves ${places(l, k, true)} around the circle 0–9 (after 9 comes 0 again).`,
      hi: `हर अंक 0–9 के चक्र में ${places(l, k, true)} चलता है (9 के बाद फिर 0 आता है)।`,
      pa: `ਹਰ ਅੰਕ 0–9 ਦੇ ਚੱਕਰ ਵਿੱਚ ${places(l, k, true)} ਚੱਲਦਾ ਹੈ (9 ਤੋਂ ਬਾਅਦ ਫਿਰ 0 ਆਉਂਦਾ ਹੈ)।`,
    }),
  );
  const ev = (sp.evidence ?? [])[0];
  const check = para(
    `${t(l, LBL.check)}: ‘${ev.source}’ → ‘${ev.code}’`,
    ev.source.split("").map((d: string) => digitShift(l, d, k).line).join("\n"),
    sp.evidence.length > 1 ? t(l, LBL.others) : null,
  );
  const fwd = (s: string) => s.split("").map((d) => digitShift(l, d, k).line);
  if (kind === "DECODE_TARGET") {
    if (src !== correct) return null;
    return para(rule, "", check, "", reverseIt(l, code, true), ...code.split("").map((d) => digitShift(l, d, -k).line), answerLine(l, "word", unapply(code)).replace(/शब्द|ਸ਼ਬਦ|word/, (m) => ({ शब्द: "मूल संख्या", ਸ਼ਬਦ: "ਮੂਲ ਸੰਖਿਆ", word: "original number" } as Record<string, string>)[m]));
  }
  if (kind === "RECOVER_MISSING_TOKEN") {
    if (code[Number(sp.missingIndex)] !== correct) return null;
    return para(rule, "", check, "", `${applyTo(l, src)} (‘${sp.displayedTargetCode}’)`, ...fwd(src), answerLine(l, "missing", correct));
  }
  if (code !== correct) return null;
  return para(rule, "", check, "", applyTo(l, src), ...fwd(src), answerLine(l, "code", code));
}

/** CP-001 direct mappings */
function explainMapping(q: Q, l: CodExplainLang, correct: string): string | null {
  const sp = q.structuredPrompt;
  const sepStr: string = sp.separator ?? "";
  const split = (s: string) => (sepStr ? s.split(sepStr) : s.split(""));
  const join = (a: string[]) => a.join(sepStr);
  const map = new Map<string, string>();
  for (const e of sp.evidence ?? []) {
    const a = e.source.split("");
    const b = split(String(e.code));
    if (a.length !== b.length) return null;
    a.forEach((ch: string, i: number) => {
      if (map.has(ch) && map.get(ch) !== b[i]) return;
      map.set(ch, b[i]);
    });
  }
  const rev = new Map<string, string>();
  for (const [a, b] of map) rev.set(b, a);
  const kind = sp.taskKind;
  const src = (ch: string) => (sp.evidence ?? []).find((e: Q) => e.source.includes(ch))?.source as string | undefined;
  const fromWord = (ch: string) => t(l, { en: `(from ‘${src(ch)}’)`, hi: `(‘${src(ch)}’ से)`, pa: `(‘${src(ch)}’ ਤੋਂ)` });
  const head = ruleHead(l, t(l, {
    en: "Each letter always has the same code. Build the letter-by-letter table from the examples.",
    hi: "हर अक्षर का कोड हमेशा एक ही रहता है। उदाहरणों से अक्षर-दर-अक्षर तालिका बनाएँ।",
    pa: "ਹਰ ਅੱਖਰ ਦਾ ਕੋਡ ਹਮੇਸ਼ਾ ਇੱਕੋ ਰਹਿੰਦਾ ਹੈ। ਉਦਾਹਰਣਾਂ ਤੋਂ ਅੱਖਰ-ਦਰ-ਅੱਖਰ ਸਾਰਣੀ ਬਣਾਓ।",
  }));
  if (kind === "DECODE_TARGET") {
    const codeToks = split(String(sp.encodedTarget));
    const letters = codeToks.map((c) => rev.get(c));
    if (letters.some((x) => !x) || letters.join("") !== correct) return null;
    return para(head, "", reverseIt(l, String(sp.encodedTarget)), ...codeToks.map((c, i) => `${c} → ${letters[i]}  ${fromWord(letters[i]!)}`), answerLine(l, "word", correct));
  }
  if (kind === "RECOVER_MISSING_CODE") {
    const m: string = sp.missingSource;
    const v = map.get(m);
    if (v !== correct) return null;
    return para(head, "", `${m} → ${v}  ${fromWord(m)}`, answerLine(l, "missing", correct).replace("‘?’", `‘${m}’`));
  }
  const word: string = sp.target ?? sp.targetWord;
  if (!word) return null;
  const outs = word.split("").map((ch) => map.get(ch));
  if (outs.some((x) => x === undefined) || join(outs as string[]) !== correct) return null;
  return para(
    head, "",
    applyTo(l, word),
    ...word.split("").map((ch, i) => `${ch} → ${outs[i]}  ${fromWord(ch)}`),
    answerLine(l, "code", correct),
  );
}

const OPT_FIX: Record<string, L3> = {
  "Cannot be determined": {
    en: "Cannot be determined",
    hi: "निर्धारित नहीं किया जा सकता",
    pa: "ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ",
  },
};
export function localizeCodOptionText(language: CodExplainLang, option: string): string {
  const m = OPT_FIX[option];
  if (m) return m[language];
  if (language === "en") return option;
  const or = language === "hi" ? "या" : "ਜਾਂ";
  const only = language === "hi" ? "केवल" : "ਸਿਰਫ਼";
  const onlyM = /^(.+) only$/.exec(option);
  if (onlyM) return `${only} ${onlyM[1]}`;
  return option.replace(/ or /g, ` ${or} `);
}

/**
 * Returns the learner explanation, or null when the family is not covered or
 * the worked solution does not reproduce the frozen answer.
 */
function fromPresentation(generated: Q, l: CodExplainLang): string | null {
  const p = generated.explanation?.pedagogicalPresentation;
  if (!p || !Array.isArray(p.stepByStep) || p.stepByStep.length === 0 || !p.coreRule) return null;
  const opt = (generated.options ?? [])[generated.correctIndex];
  const correct = String(typeof opt === "string" ? opt : opt?.value ?? "");
  const last = t(l, {
    en: `So the answer is ‘${correct}’.`,
    hi: `इसलिए उत्तर ‘${correct}’ है।`,
    pa: `ਇਸ ਲਈ ਉੱਤਰ ‘${correct}’ ਹੈ।`,
  });
  return [`${t(l, LBL.rule)}: ${p.coreRule}`, ...p.stepByStep, ...(Array.isArray(p.visualAlignment) ? p.visualAlignment : []), last].join("\n");
}

export function buildCodLearnerExplanation(generated: Q): string | null {
  try {
    const l = langOf(generated.locale);
    const opt = (generated.options ?? [])[generated.correctIndex];
    const correct = String(typeof opt === "string" ? opt : opt?.value ?? "");
    const cp = String(generated.checkpointId);
    const id = String(generated.ruleId ?? "");
    let out: string | null = null;
    if (cp === "COD-CP-001") out = explainMapping(generated, l, correct);
    else if (cp === "COD-CP-002") out = explainRank(generated, l, correct);
    else if (cp === "COD-CP-007") out = explainDigits(generated, l, correct);
    else if (cp === "COD-CP-009") out = buildCp009Explanation(generated, l);
    else if (cp === "COD-CP-008" || cp === "COD-CP-010") out = fromPresentation(generated, l);
    else if (cp === "COD-CP-006" && id === "TRANSFORM_THEN_RANK_SEQUENCE") out = explainTransformRank(generated, l, correct);
    else if (cp === "COD-CP-003" || cp === "COD-CP-004" || cp === "COD-CP-005" || cp === "COD-CP-006")
      out = explainLetterFamily(generated, l, correct);
    return out && out.trim() ? out : null;
  } catch {
    return null;
  }
}
