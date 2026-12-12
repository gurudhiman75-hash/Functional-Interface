/**
 * WFM-001 learner explanations (wrapper, does not edit the frozen runtime).
 * - QL-004 (jumbled word): letter-by-letter check of every option.
 * - QL-005 (banking multi-word positions): letter extraction for every option.
 * Each rewrite is self-checked against the frozen answer; on any mismatch
 * the original explanation is kept.
 */
type Lang = "en" | "hi" | "pa";
type Q = Record<string, any>;

const OPT = ["A", "B", "C", "D", "E"];

function counts(word: string): Map<string, number> {
  const m = new Map<string, number>();
  for (const ch of word) m.set(ch, (m.get(ch) ?? 0) + 1);
  return m;
}

function diff(a: string, b: string): string[] {
  // letters of a not covered by b (multiset)
  const cb = counts(b);
  const out: string[] = [];
  for (const ch of a) {
    const n = cb.get(ch) ?? 0;
    if (n > 0) cb.set(ch, n - 1);
    else out.push(ch);
  }
  return out;
}

const T = {
  en: {
    sort: (s: string, n: number, sorted: string) => `The given letters are ${s.split("").join(" ")} (${n} letters). In alphabetical order they are ${sorted}.`,
    ok: (o: string, w: string) => `${o}) ${w}: same letters, same counts ✓`,
    bad: (o: string, w: string, extra: string, miss: string) => {
      const parts: string[] = [];
      if (extra) parts.push(`it uses ${extra}, which the given letters do not have`);
      if (miss) parts.push(`it does not use ${miss}, which the given letters have`);
      return `${o}) ${w}: ${parts[0]} ✗`;
    },
    end: (w: string) => `Only ${w} uses exactly the given letters, so ${w} is the answer.`,
  },
  hi: {
    sort: (s: string, n: number, sorted: string) => `दिए गए अक्षर ${s.split("").join(" ")} (${n} अक्षर) हैं। वर्णमाला क्रम में ये ${sorted} बनते हैं।`,
    ok: (o: string, w: string) => `${o}) ${w}: अक्षर वही हैं, गिनती भी वही ✓`,
    bad: (o: string, w: string, extra: string, miss: string) => {
      const parts: string[] = [];
      if (extra) parts.push(`इसमें ${extra} हैं, जो दिए अक्षरों में नहीं हैं`);
      if (miss) parts.push(`इसमें ${miss} नहीं हैं, जो दिए अक्षरों में हैं`);
      return `${o}) ${w}: ${parts[0]} ✗`;
    },
    end: (w: string) => `केवल ${w} में ठीक वही अक्षर हैं, इसलिए उत्तर ${w} है।`,
  },
  pa: {
    sort: (s: string, n: number, sorted: string) => `ਦਿੱਤੇ ਅੱਖਰ ${s.split("").join(" ")} (${n} ਅੱਖਰ) ਹਨ। ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਇਹ ${sorted} ਬਣਦੇ ਹਨ।`,
    ok: (o: string, w: string) => `${o}) ${w}: ਅੱਖਰ ਉਹੀ, ਗਿਣਤੀ ਵੀ ਉਹੀ ✓`,
    bad: (o: string, w: string, extra: string, miss: string) => {
      const parts: string[] = [];
      if (extra) parts.push(`ਇਸ ਵਿੱਚ ${extra} ਹਨ, ਜੋ ਦਿੱਤੇ ਅੱਖਰਾਂ ਵਿੱਚ ਨਹੀਂ ਹਨ`);
      if (miss) parts.push(`ਇਸ ਵਿੱਚ ${miss} ਨਹੀਂ ਹਨ, ਜੋ ਦਿੱਤੇ ਅੱਖਰਾਂ ਵਿੱਚ ਹਨ`);
      return `${o}) ${w}: ${parts[0]} ✗`;
    },
    end: (w: string) => `ਸਿਰਫ਼ ${w} ਵਿੱਚ ਠੀਕ ਉਹੀ ਅੱਖਰ ਹਨ, ਇਸ ਲਈ ਉੱਤਰ ${w} ਹੈ।`,
  },
} as const;

function jumbled(q: Q, lang: Lang): string | null {
  const sp = q.structuredPrompt;
  const scr: string = sp?.scrambled;
  const target: string = sp?.targetWord;
  if (!scr || !target || !Array.isArray(q.options)) return null;
  if (sp.mode === "NUMBERED_SEQUENCE") return numbered(q, lang, scr, target);
  if (q.options[q.correctIndex] !== target) return null;
  const t = T[lang];
  const lines = [t.sort(scr, scr.length, scr.split("").sort().join(""))];
  let exact = 0;
  q.options.forEach((w: string, i: number) => {
    const extra = diff(w, scr);
    const miss = diff(scr, w);
    if (!extra.length && !miss.length) {
      exact += 1;
      lines.push(t.ok(OPT[i], w));
    } else {
      lines.push(t.bad(OPT[i], w, [...new Set(extra)].join(", "), [...new Set(miss)].join(", ")));
    }
  });
  if (exact !== 1) return null;
  lines.push(t.end(target));
  return lines.join("\n");
}

const NS = {
  en: {
    head: (s: string) => `Number the letters of ${s} by their place: ${s.split("").map((c, i) => `${i + 1}=${c}`).join(", ")}.`,
    row: (o: string, seq: string, w: string, ok: boolean) => `${o}) ${seq} → ${w} ${ok ? "✓ meaningful word" : "✗ not a word"}`,
    end: (o: string, w: string) => `Only option ${o} spells a meaningful word, ${w}. So option ${o} is correct.`,
  },
  hi: {
    head: (s: string) => `${s} के अक्षरों को स्थान के अनुसार नंबर दीजिए: ${s.split("").map((c, i) => `${i + 1}=${c}`).join(", ")}।`,
    row: (o: string, seq: string, w: string, ok: boolean) => `${o}) ${seq} → ${w} ${ok ? "✓ अर्थपूर्ण शब्द" : "✗ शब्द नहीं"}`,
    end: (o: string, w: string) => `केवल विकल्प ${o} से अर्थपूर्ण शब्द ${w} बनता है। इसलिए विकल्प ${o} सही है।`,
  },
  pa: {
    head: (s: string) => `${s} ਦੇ ਅੱਖਰਾਂ ਨੂੰ ਥਾਂ ਮੁਤਾਬਕ ਨੰਬਰ ਦਿਓ: ${s.split("").map((c, i) => `${i + 1}=${c}`).join(", ")}।`,
    row: (o: string, seq: string, w: string, ok: boolean) => `${o}) ${seq} → ${w} ${ok ? "✓ ਅਰਥਪੂਰਨ ਸ਼ਬਦ" : "✗ ਸ਼ਬਦ ਨਹੀਂ"}`,
    end: (o: string, w: string) => `ਸਿਰਫ਼ ਵਿਕਲਪ ${o} ਤੋਂ ਅਰਥਪੂਰਨ ਸ਼ਬਦ ${w} ਬਣਦਾ ਹੈ। ਇਸ ਲਈ ਵਿਕਲਪ ${o} ਸਹੀ ਹੈ।`,
  },
} as const;

function numbered(q: Q, lang: Lang, scr: string, target: string): string | null {
  const t = NS[lang];
  const lines = [t.head(scr)];
  let hits = 0;
  for (const [i, opt] of (q.options as string[]).entries()) {
    const idx = opt.split(",").map((x) => parseInt(x.trim(), 10));
    if (idx.length !== scr.length || idx.some((n) => !(n >= 1 && n <= scr.length))) return null;
    if (new Set(idx).size !== idx.length) return null;
    const w = idx.map((n) => scr[n - 1]).join("");
    const ok = w === target;
    if (ok) {
      hits += 1;
      if (i !== q.correctIndex) return null;
    }
    lines.push(t.row(OPT[i], idx.join(", "), w, ok));
  }
  if (hits !== 1) return null;
  lines.push(t.end(OPT[q.correctIndex], target));
  return lines.join("\n");
}

const P5 = {
  en: {
    head: "Take the letters at the stated positions, in the same order.",
    row: (o: string, parts: string, ex: string, ok: boolean) => `${o}) ${parts} → ${ex} ${ok ? "✓ meaningful word" : "✗ not a word"}`,
    end: (o: string, ex: string) => `Only option ${o} gives a meaningful word, ${ex}. So option ${o} is correct.`,
  },
  hi: {
    head: "दी गई स्थितियों के अक्षर उसी क्रम में लीजिए।",
    row: (o: string, parts: string, ex: string, ok: boolean) => `${o}) ${parts} → ${ex} ${ok ? "✓ अर्थपूर्ण शब्द" : "✗ शब्द नहीं"}`,
    end: (o: string, ex: string) => `केवल विकल्प ${o} से अर्थपूर्ण शब्द ${ex} बनता है। इसलिए विकल्प ${o} सही है।`,
  },
  pa: {
    head: "ਦਿੱਤੀਆਂ ਥਾਵਾਂ ਦੇ ਅੱਖਰ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਲਵੋ।",
    row: (o: string, parts: string, ex: string, ok: boolean) => `${o}) ${parts} → ${ex} ${ok ? "✓ ਅਰਥਪੂਰਨ ਸ਼ਬਦ" : "✗ ਸ਼ਬਦ ਨਹੀਂ"}`,
    end: (o: string, ex: string) => `ਸਿਰਫ਼ ਵਿਕਲਪ ${o} ਤੋਂ ਅਰਥਪੂਰਨ ਸ਼ਬਦ ${ex} ਬਣਦਾ ਹੈ। ਇਸ ਲਈ ਵਿਕਲਪ ${o} ਸਹੀ ਹੈ।`,
  },
} as const;

function positions(q: Q, lang: Lang): string | null {
  const opts = q.structuredPrompt?.options;
  if (!Array.isArray(opts) || opts.length !== q.options.length) return null;
  const t = P5[lang];
  const lines = [t.head];
  let okIdx = -1;
  for (const [i, text] of (q.options as string[]).entries()) {
    const o = opts.find(
      (x: any) =>
        text === x.words.map((w: string, k: number) => `${w}(${x.positions[k]})`).join(" · ") ||
        (x.words.length === 1 && text === `${x.words[0]} — positions ${x.positions.join(", ")}`),
    );
    if (!o) return null;
    const words: string[] = o.words;
    const pos: number[] = o.positions;
    if (!words || !pos) return null;
    const single = words.length === 1 && pos.length > 1;
    if (!single && words.length !== pos.length) return null;
    const letters = pos.map((p, k) => words[single ? 0 : k][p - 1]);
    if (letters.some((c) => !c)) return null;
    const ex = letters.join("");
    if (ex !== o.extraction) return null;
    if (o.meaningful) {
      if (okIdx !== -1) return null;
      okIdx = i;
    }
    const parts =
      words.length === 1 && pos.length > 1
        ? `${words[0]}: ${pos.map((p, k) => `${p}→${letters[k]}`).join(", ")}`
        : words.map((w, k) => `${w}(${pos[k]})→${letters[k]}`).join(", ");
    lines.push(t.row(OPT[i], parts, ex, !!o.meaningful));
  }
  if (okIdx !== q.correctIndex) return null;
  lines.push(t.end(OPT[okIdx], opts.find((x: any) => x.meaningful).extraction));
  return lines.join("\n");
}

const PICK = {
  en: (pairs: string) => `Pick the letters by position: ${pairs}.`,
  hi: (pairs: string) => `स्थिति के अनुसार अक्षर चुनिए: ${pairs}।`,
  pa: (pairs: string) => `ਥਾਂ ਮੁਤਾਬਕ ਅੱਖਰ ਚੁਣੋ: ${pairs}।`,
} as const;

/** Prepend the "which letters were selected" step (QL-003 / QL-006), self-checked. */
function withPick(q: Q, lang: Lang): string | null {
  const sp = q.structuredPrompt;
  const src: string = sp?.sourceWord;
  const pos: number[] = sp?.positions;
  const sel: string = sp?.selectedLetters;
  if (!src || !Array.isArray(pos) || !sel) return null;
  const letters = pos.map((p) => src[p - 1]);
  if (letters.some((c) => !c) || [...letters].sort().join("") !== [...sel].sort().join("")) return null;
  if (typeof q.explanation !== "string" || !q.explanation) return null;
  const pairs = pos.map((p, k) => `${p}→${letters[k]}`).join(", ");
  return `${PICK[lang](`${src}: ${pairs}`)}\n${q.explanation}`;
}

const HI_FIX: Record<string, string> = {
  पहला: "पहले", दूसरा: "दूसरे", तीसरा: "तीसरे", चौथा: "चौथे", पाँचवाँ: "पाँचवें", छठा: "छठे",
  सातवाँ: "सातवें", आठवाँ: "आठवें", नौवाँ: "नौवें", दसवाँ: "दसवें",
};
const PA_FIX: Record<string, string> = {
  ਪਹਿਲਾ: "ਪਹਿਲੇ", ਦੂਜਾ: "ਦੂਜੇ", ਤੀਜਾ: "ਤੀਜੇ", ਚੌਥਾ: "ਚੌਥੇ", ਪੰਜਵਾਂ: "ਪੰਜਵੇਂ", ਛੇਵਾਂ: "ਛੇਵੇਂ",
  ਸੱਤਵਾਂ: "ਸੱਤਵੇਂ", ਅੱਠਵਾਂ: "ਅੱਠਵੇਂ", ਨੌਵਾਂ: "ਨੌਵੇਂ", ਦਸਵਾਂ: "ਦਸਵੇਂ",
};

/** Make the selected-position list agree with the plural "अक्षरों / ਅੱਖਰਾਂ". */
function fixOrdinals(stem: string, lang: Lang): string {
  if (lang === "hi") {
    return stem.replace(/(के )(.+?)( अक्षरों)/u, (_m, a, mid, c) =>
      a + mid.replace(/[\u0900-\u097F]+/gu, (w: string) => HI_FIX[w] ?? w).replace(/(\d+)वाँ/gu, "$1वें") + c);
  }
  if (lang === "pa") {
    return stem.replace(/(ਦੇ )(.+?)( ਅੱਖਰਾਂ)/u, (_m, a, mid, c) =>
      a + mid.replace(/[\u0A00-\u0A7F]+/gu, (w: string) => PA_FIX[w] ?? w) + c);
  }
  return stem;
}

export function polishWfmExplanation(q: Q): Q {
  const lang = (q.language ?? "en") as Lang;
  if (!(lang in T)) return q;
  let ex: string | null = null;
  let out: Q = q;
  try {
    if (q.qlId === "WFM-QL-004") ex = jumbled(q, lang);
    else if (q.qlId === "WFM-QL-005") ex = positions(q, lang);
    else if (q.qlId === "WFM-QL-003") ex = withPick(q, lang);
    else if (q.qlId === "WFM-QL-006") {
      ex = withPick(q, lang);
      const stem = fixOrdinals(q.stem, lang);
      if (stem !== q.stem) out = { ...q, stem, text: stem };
    }
  } catch {
    ex = null;
  }
  return ex ? { ...out, explanation: ex } : out;
}

export function polishWfmBatch<R extends { questions: Q[] }>(r: R): R {
  return { ...r, questions: r.questions.map(polishWfmExplanation) };
}
