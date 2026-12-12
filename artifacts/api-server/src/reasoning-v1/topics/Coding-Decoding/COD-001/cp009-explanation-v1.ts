/**
 * COD-CP-009 (artificial-language sentence codes) learner explanation v1.
 *
 * Shows the elimination that actually decides the answer: which statements
 * contain the word, which code words those statements share, and what is left
 * after already-solved words are removed. Accepted only when the reasoning
 * lands on the frozen correct option.
 */

type Lang = "en" | "hi" | "pa";
type Q = Readonly<Record<string, any>>;
type L3 = Readonly<Record<Lang, string>>;
const t = (l: Lang, v: L3) => v[l];

interface Row {
  n: number;
  words: string[];
  tokens: string[];
}

const BLANK_WORD = "_____";
const q = (s: string) => `‘${s}’`;
const list = (xs: string[]) => xs.map(q).join(", ");

function rowsLabel(l: Lang, idx: number[]): string {
  const j = idx.join(
    t(l, { en: " and ", hi: " और ", pa: " ਅਤੇ " }),
  );
  return t(l, { en: `statement ${j}`, hi: `वाक्य ${j}`, pa: `ਵਾਕ ${j}` }).replace(
    /^statement (\d+ and \d+(?: and \d+)*)$/,
    "statements $1",
  );
}

const inter = (a: string[], b: string[]) => a.filter((x) => b.includes(x));

function showCodes(l: Lang, rows: Row[]): string {
  return rows
    .map((r) => t(l, { en: `statement ${r.n}`, hi: `वाक्य ${r.n}`, pa: `ਵਾਕ ${r.n}` }) + ` → ${r.tokens.join(" ")}`)
    .join(";  ");
}

interface Solve {
  lines: string[];
  token: string;
}

/** token of `word`, using rows (optionally excluding some), with propagation. */
function solveWord(l: Lang, rows: Row[], word: string, depth = 0): Solve | null {
  const withW = rows.filter((r) => r.words.includes(word));
  if (withW.length === 0) return null;
  let cand = withW.map((r) => r.tokens.filter((x) => x !== "?")).reduce(inter);
  const lines: string[] = [];
  lines.push(
    t(l, {
      en: `${q(word)} appears in ${rowsLabel(l, withW.map((r) => r.n))}. Their codes: ${showCodes(l, withW)}.`,
      hi: `${q(word)} ${rowsLabel(l, withW.map((r) => r.n))} में आता है। इनके कोड: ${showCodes(l, withW)}।`,
      pa: `${q(word)} ${rowsLabel(l, withW.map((r) => r.n))} ਵਿੱਚ ਆਉਂਦਾ ਹੈ। ਇਨ੍ਹਾਂ ਦੇ ਕੋਡ: ${showCodes(l, withW)}।`,
    }),
  );
  if (cand.length === 1) {
    lines.push(
      t(l, {
        en: `The only code word common to all of them is ${q(cand[0])}, so ${q(word)} = ${q(cand[0])}.`,
        hi: `सबमें एक ही कोड शब्द ${q(cand[0])} साझा है, इसलिए ${q(word)} = ${q(cand[0])}।`,
        pa: `ਸਭ ਵਿੱਚ ਇੱਕੋ ਕੋਡ ਸ਼ਬਦ ${q(cand[0])} ਸਾਂਝਾ ਹੈ, ਇਸ ਲਈ ${q(word)} = ${q(cand[0])}।`,
      }),
    );
    return { lines, token: cand[0] };
  }
  lines.push(
    t(l, {
      en: `Common code words: ${list(cand)} — one more step is needed.`,
      hi: `साझा कोड शब्द: ${list(cand)} — एक चरण और चाहिए।`,
      pa: `ਸਾਂਝੇ ਕੋਡ ਸ਼ਬਦ: ${list(cand)} — ਇੱਕ ਕਦਮ ਹੋਰ ਚਾਹੀਦਾ ਹੈ।`,
    }),
  );
  if (depth > 0) return null;
  // remove codes that belong to other, already-solvable words of the same statements
  const others = Array.from(new Set(withW.flatMap((r) => r.words))).filter((w) => w !== word);
  for (const o of others) {
    if (cand.length === 1) break;
    const sub = solveWord(l, rows, o, 1);
    if (!sub || !cand.includes(sub.token)) continue;
    lines.push(
      t(l, {
        en: `${q(o)} is solved the same way: ${q(o)} = ${q(sub.token)}. So ${q(sub.token)} is taken; remove it from the choices.`,
        hi: `${q(o)} भी इसी तरह हल होता है: ${q(o)} = ${q(sub.token)}। इसलिए ${q(sub.token)} किसी और का है; विकल्पों से हटा दें।`,
        pa: `${q(o)} ਵੀ ਇਸੇ ਤਰ੍ਹਾਂ ਹੱਲ ਹੁੰਦਾ ਹੈ: ${q(o)} = ${q(sub.token)}। ਇਸ ਲਈ ${q(sub.token)} ਕਿਸੇ ਹੋਰ ਦਾ ਹੈ; ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਹਟਾ ਦਿਓ।`,
      }),
    );
    cand = cand.filter((x) => x !== sub.token);
  }
  if (cand.length !== 1) return null;
  lines.push(
    t(l, {
      en: `What is left is ${q(cand[0])}, so ${q(word)} = ${q(cand[0])}.`,
      hi: `जो बचा वह ${q(cand[0])} है, इसलिए ${q(word)} = ${q(cand[0])}।`,
      pa: `ਜੋ ਬਚਿਆ ਉਹ ${q(cand[0])} ਹੈ, ਇਸ ਲਈ ${q(word)} = ${q(cand[0])}।`,
    }),
  );
  return { lines, token: cand[0] };
}

/** Group-subtraction method: peel off members that also sit in other statements. */
function solveBySubtraction(l: Lang, rows: Row[], word: string): Solve | null {
  const withW = rows.filter((r) => r.words.includes(word));
  if (withW.length < 2) return null;
  let W = withW.map((r) => r.words).reduce(inter);
  let T = withW.map((r) => r.tokens.filter((x) => x !== "?")).reduce(inter);
  if (W.length !== T.length || W.length < 2) return null;
  const lines: string[] = [
    t(l, {
      en: `${rowsLabel(l, withW.map((r) => r.n))} share the words ${list(W)} and the code words ${list(T)} (${showCodes(l, withW)}).`,
      hi: `${rowsLabel(l, withW.map((r) => r.n))} में साझा शब्द ${list(W)} और साझा कोड शब्द ${list(T)} हैं (${showCodes(l, withW)})।`,
      pa: `${rowsLabel(l, withW.map((r) => r.n))} ਵਿੱਚ ਸਾਂਝੇ ਸ਼ਬਦ ${list(W)} ਅਤੇ ਸਾਂਝੇ ਕੋਡ ਸ਼ਬਦ ${list(T)} ਹਨ (${showCodes(l, withW)})।`,
    }),
  ];
  for (const r of rows) {
    if (withW.includes(r)) continue;
    const M = W.filter((w) => r.words.includes(w));
    const K = T.filter((x) => r.tokens.includes(x));
    if (M.length === 0 || M.length !== K.length || M.includes(word)) continue;
    lines.push(
      t(l, {
        en: `${list(M)} also appear in statement ${r.n} (${r.tokens.join(" ")}), together with exactly ${list(K)}; so those codes belong to ${list(M)}. Remove them.`,
        hi: `${list(M)} वाक्य ${r.n} (${r.tokens.join(" ")}) में भी हैं, और वहाँ साझा कोड ठीक ${list(K)} हैं; इसलिए ये कोड ${list(M)} के हैं। इन्हें हटा दें।`,
        pa: `${list(M)} ਵਾਕ ${r.n} (${r.tokens.join(" ")}) ਵਿੱਚ ਵੀ ਹਨ, ਅਤੇ ਉੱਥੇ ਸਾਂਝੇ ਕੋਡ ਠੀਕ ${list(K)} ਹਨ; ਇਸ ਲਈ ਇਹ ਕੋਡ ${list(M)} ਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਨੂੰ ਹਟਾ ਦਿਓ।`,
      }),
    );
    W = W.filter((w) => !M.includes(w));
    T = T.filter((x) => !K.includes(x));
  }
  if (W.length !== 1 || W[0] !== word || T.length !== 1) return null;
  lines.push(
    t(l, {
      en: `${q(word)} and ${q(T[0])} are left, so ${q(word)} = ${q(T[0])}.`,
      hi: `${q(word)} और ${q(T[0])} बचे, इसलिए ${q(word)} = ${q(T[0])}।`,
      pa: `${q(word)} ਅਤੇ ${q(T[0])} ਬਚੇ, ਇਸ ਲਈ ${q(word)} = ${q(T[0])}।`,
    }),
  );
  return { lines, token: T[0] };
}

function solveAny(l: Lang, rows: Row[], word: string, sols: Map<string, string>[]): Solve | null {
  const verified = (s: Solve | null) => (s && (sols.length === 0 || sols.every((m) => m.get(word) === s.token)) ? s : null);
  return verified(solveWord(l, rows, word)) ?? verified(solveBySubtraction(l, rows, word));
}

function bijections(rows: Row[]): Map<string, string>[] {
  const words = Array.from(new Set(rows.flatMap((r) => r.words))).filter((w) => w !== BLANK_WORD);
  const toks = Array.from(new Set(rows.flatMap((r) => r.tokens))).filter((x) => x !== "?");
  const out: Map<string, string>[] = [];
  const cur = new Map<string, string>();
  const used = new Set<string>();
  const ok = (): boolean => {
    for (const r of rows) {
      const known = r.words.filter((w) => w !== BLANK_WORD);
      if (!known.every((w) => !cur.has(w) || r.tokens.includes(cur.get(w)!))) return false;
    }
    return true;
  };
  const go = (i: number) => {
    if (i === words.length) {
      out.push(new Map(cur));
      return;
    }
    for (const tk of toks) {
      if (used.has(tk)) continue;
      cur.set(words[i], tk);
      used.add(tk);
      if (ok()) go(i + 1);
      used.delete(tk);
      cur.delete(words[i]);
    }
  };
  if (words.length <= 8) go(0);
  return out;
}

const head = (l: Lang) =>
  t(l, {
    en: "Rule: each word has one fixed code word and each code word belongs to one word; the order of code words inside a statement does not matter. So compare what the statements share.",
    hi: "नियम: हर शब्द का एक पक्का कोड शब्द है और हर कोड शब्द एक ही शब्द का है; वाक्य में कोड शब्दों का क्रम मायने नहीं रखता। इसलिए देखें कि वाक्य क्या साझा करते हैं।",
    pa: "ਨਿਯਮ: ਹਰ ਸ਼ਬਦ ਦਾ ਇੱਕ ਪੱਕਾ ਕੋਡ ਸ਼ਬਦ ਹੈ ਅਤੇ ਹਰ ਕੋਡ ਸ਼ਬਦ ਇੱਕੋ ਸ਼ਬਦ ਦਾ ਹੈ; ਵਾਕ ਵਿੱਚ ਕੋਡ ਸ਼ਬਦਾਂ ਦਾ ਕ੍ਰਮ ਮਾਇਨੇ ਨਹੀਂ ਰੱਖਦਾ। ਇਸ ਲਈ ਵੇਖੋ ਕਿ ਵਾਕ ਕੀ ਸਾਂਝਾ ਰੱਖਦੇ ਹਨ।",
  });

export const NOT_DETERMINED: L3 = {
  en: "Cannot be determined",
  hi: "निर्धारित नहीं किया जा सकता",
  pa: "ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ",
};

export function buildCp009Explanation(generated: Q, l: Lang): string | null {
  const sp = generated.structuredPrompt;
  const contract = String(generated.metadata?.solveContractId ?? "");
  const opt = (generated.options ?? [])[generated.correctIndex];
  const correct = String(typeof opt === "string" ? opt : opt?.value ?? "");
  const rows: Row[] = (sp.rows ?? []).map((r: Q, i: number) => ({
    n: i + 1,
    words: r.words as string[],
    tokens: (r.displayedCodeTokens ?? String(r.displayedCode).split(" ")) as string[],
  }));
  if (rows.length === 0) return null;
  const word: string | undefined = sp.targetWord;
  const tok: string | undefined = sp.targetToken;

  if (/^CP009-EXACT-(WORD-TO-TOKEN|TOKEN-TO-WORD)/.test(contract) && word && tok) {
    const s = solveAny(l, rows, word, bijections(rows));
    if (!s || s.token !== tok) return null;
    const toWord = contract.includes("TOKEN-TO-WORD");
    if (toWord && correct !== word) return null;
    if (!toWord && correct !== tok) return null;
    const last = toWord
      ? t(l, { en: `So the code word ${q(tok)} stands for ${q(word)}.`, hi: `इसलिए कोड शब्द ${q(tok)} का अर्थ ${q(word)} है।`, pa: `ਇਸ ਲਈ ਕੋਡ ਸ਼ਬਦ ${q(tok)} ਦਾ ਅਰਥ ${q(word)} ਹੈ।` })
      : t(l, { en: `So the code for ${q(word)} is ${q(tok)}.`, hi: `इसलिए ${q(word)} का कोड ${q(tok)} है।`, pa: `ਇਸ ਲਈ ${q(word)} ਦਾ ਕੋਡ ${q(tok)} ਹੈ।` });
    return [head(l), ...s.lines, last].join("\n");
  }

  if (contract === "CP009-EXACT-PHRASE-TO-TOKENS" || contract === "CP009-EXACT-TOKENS-TO-PHRASE") {
    const pw: string[] = sp.phraseWords;
    const pt: string[] = sp.phraseTokens;
    const common = rows.filter((r) => pw.every((w) => r.words.includes(w)));
    let T: string[] = [];
    const lines: string[] = [];
    if (common.length >= 2) {
      T = common.map((r) => r.tokens).reduce(inter);
      lines.push(
        t(l, {
          en: `${list(pw)} appear together in ${rowsLabel(l, common.map((r) => r.n))}. Their codes: ${showCodes(l, common)}.`,
          hi: `${list(pw)} साथ-साथ ${rowsLabel(l, common.map((r) => r.n))} में आते हैं। इनके कोड: ${showCodes(l, common)}।`,
          pa: `${list(pw)} ਇਕੱਠੇ ${rowsLabel(l, common.map((r) => r.n))} ਵਿੱਚ ਆਉਂਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਦੇ ਕੋਡ: ${showCodes(l, common)}।`,
        }),
        t(l, {
          en: `The code words present in all of them: ${list(T)}.`,
          hi: `सबमें मौजूद कोड शब्द: ${list(T)}।`,
          pa: `ਸਭ ਵਿੱਚ ਮੌਜੂਦ ਕੋਡ ਸ਼ਬਦ: ${list(T)}।`,
        }),
      );
    } else {
      for (const w of pw) {
        const s = solveAny(l, rows, w, bijections(rows));
        if (!s) return null;
        lines.push(...s.lines);
        T.push(s.token);
      }
    }
    if (T.length !== pt.length || !pt.every((x) => T.includes(x))) return null;
    const toPhrase = contract.endsWith("TOKENS-TO-PHRASE");
    const ok = toPhrase ? correct.split(", ").every((w) => pw.includes(w)) && correct.split(", ").length === pw.length : correct.split(" ").every((x) => pt.includes(x)) && correct.split(" ").length === pt.length;
    if (!ok) return null;
    lines.push(
      t(l, {
        en: `The order of code words inside a statement is free, so the phrase ${list(pw)} is coded by ${list(T)} together.`,
        hi: `वाक्य में कोड शब्दों का क्रम तय नहीं है, इसलिए ${list(pw)} का कोड ${list(T)} का जोड़ा है।`,
        pa: `ਵਾਕ ਵਿੱਚ ਕੋਡ ਸ਼ਬਦਾਂ ਦਾ ਕ੍ਰਮ ਤੈਅ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ${list(pw)} ਦਾ ਕੋਡ ${list(T)} ਦੀ ਜੋੜੀ ਹੈ।`,
      }),
    );
    return [head(l), ...lines].join("\n");
  }

  if (contract === "CP009-MISSING-TOKEN") {
    const blank = rows.find((r) => r.tokens.includes("?"));
    if (!blank) return null;
    const others = rows.filter((r) => r !== blank);
    for (const w of blank.words) {
      const s = solveWord(l, others, w);
      if (!s || s.token !== correct || blank.tokens.includes(s.token)) continue;
      return [
        head(l),
        ...s.lines,
        t(l, {
          en: `${q(w)} is in statement ${blank.n} too, so ${q(s.token)} must fill the blank there.`,
          hi: `${q(w)} वाक्य ${blank.n} में भी है, इसलिए वहाँ खाली जगह में ${q(s.token)} आएगा।`,
          pa: `${q(w)} ਵਾਕ ${blank.n} ਵਿੱਚ ਵੀ ਹੈ, ਇਸ ਲਈ ਉੱਥੇ ਖਾਲੀ ਥਾਂ ਵਿੱਚ ${q(s.token)} ਆਵੇਗਾ।`,
        }),
      ].join("\n");
    }
    return null;
  }

  if (contract === "CP009-MISSING-WORD") {
    const blank = rows.find((r) => r.words.includes(BLANK_WORD));
    if (!blank) return null;
    const others = rows.filter((r) => r !== blank);
    for (const tk of blank.tokens) {
      const withT = others.filter((r) => r.tokens.includes(tk));
      if (withT.length === 0) continue;
      const W = withT.map((r) => r.words).reduce(inter);
      if (W.length !== 1 || W[0] !== correct) continue;
      return [
        head(l),
        t(l, {
          en: `The blank in statement ${blank.n} goes with a code word that appears elsewhere. Take ${q(tk)}: it appears in ${rowsLabel(l, withT.map((r) => r.n))}.`,
          hi: `वाक्य ${blank.n} की खाली जगह उस शब्द की है जिसका कोड कहीं और भी आता है। ${q(tk)} लें: यह ${rowsLabel(l, withT.map((r) => r.n))} में आता है।`,
          pa: `ਵਾਕ ${blank.n} ਦੀ ਖਾਲੀ ਥਾਂ ਉਸ ਸ਼ਬਦ ਦੀ ਹੈ ਜਿਸਦਾ ਕੋਡ ਕਿਤੇ ਹੋਰ ਵੀ ਆਉਂਦਾ ਹੈ। ${q(tk)} ਲਵੋ: ਇਹ ${rowsLabel(l, withT.map((r) => r.n))} ਵਿੱਚ ਆਉਂਦਾ ਹੈ।`,
        }),
        t(l, {
          en: `Their sentences: ${withT.map((r) => `statement ${r.n} → ${q(r.words.join(" "))}`).join(";  ")}. The only word common to them is ${q(W[0])}.`,
          hi: `इनके वाक्य: ${withT.map((r) => `वाक्य ${r.n} → ${q(r.words.join(" "))}`).join(";  ")}। इनमें साझा शब्द केवल ${q(W[0])} है।`,
          pa: `ਇਨ੍ਹਾਂ ਦੇ ਵਾਕ: ${withT.map((r) => `ਵਾਕ ${r.n} → ${q(r.words.join(" "))}`).join(";  ")}। ਇਨ੍ਹਾਂ ਵਿੱਚ ਸਾਂਝਾ ਸ਼ਬਦ ਸਿਰਫ਼ ${q(W[0])} ਹੈ।`,
        }),
        t(l, {
          en: `So ${q(tk)} = ${q(W[0])}, and ${q(W[0])} fills the blank in statement ${blank.n}.`,
          hi: `इसलिए ${q(tk)} = ${q(W[0])}, और खाली जगह में ${q(W[0])} आएगा।`,
          pa: `ਇਸ ਲਈ ${q(tk)} = ${q(W[0])}, ਅਤੇ ਖਾਲੀ ਥਾਂ ਵਿੱਚ ${q(W[0])} ਆਵੇਗਾ।`,
        }),
      ].join("\n");
    }
    return null;
  }

  if (/^CP009-(POSSIBLE|IMPOSSIBLE)-(WORD-TO-TOKEN|TOKEN-TO-WORD)$/.test(contract)) {
    const Cw = rows.map((r) => r.words).reduce(inter);
    const Ct = rows.map((r) => r.tokens).reduce(inter);
    if (Cw.length < 2 || Cw.length !== Ct.length) return null;
    // verify with a full search that the commons really can pair freely
    const sols = bijections(rows);
    if (sols.length === 0) return null;
    const toWord = contract.includes("TOKEN-TO-WORD");
    const impossible = contract.includes("IMPOSSIBLE");
    const fixed = toWord ? tok : word;
    if (!fixed) return null;
    const holds = (cand: string) =>
      sols.some((m) => (toWord ? m.get(cand) === fixed : m.get(fixed) === cand));
    if (impossible ? holds(correct) : !holds(correct)) return null;
    const intro = [
      head(l),
      t(l, {
        en: `Words in every statement: ${list(Cw)}. Code words in every statement: ${list(Ct)}.`,
        hi: `हर वाक्य में मौजूद शब्द: ${list(Cw)}। हर वाक्य में मौजूद कोड शब्द: ${list(Ct)}।`,
        pa: `ਹਰ ਵਾਕ ਵਿੱਚ ਮੌਜੂਦ ਸ਼ਬਦ: ${list(Cw)}। ਹਰ ਵਾਕ ਵਿੱਚ ਮੌਜੂਦ ਕੋਡ ਸ਼ਬਦ: ${list(Ct)}।`,
      }),
      t(l, {
        en: "These words can only be paired among these code words, and the statements give no clue which goes with which. Any other code word is ruled out for them.",
        hi: "ये शब्द केवल इन्हीं कोड शब्दों में से जोड़े जा सकते हैं, और वाक्यों से यह पता नहीं चलता कि कौन किसके साथ है। इनके लिए कोई और कोड शब्द संभव नहीं।",
        pa: "ਇਹ ਸ਼ਬਦ ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਕੋਡ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਹੀ ਜੋੜੇ ਜਾ ਸਕਦੇ ਹਨ, ਅਤੇ ਵਾਕਾਂ ਤੋਂ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਕਿਹੜਾ ਕਿਸ ਨਾਲ ਹੈ। ਇਨ੍ਹਾਂ ਲਈ ਕੋਈ ਹੋਰ ਕੋਡ ਸ਼ਬਦ ਸੰਭਵ ਨਹੀਂ।",
      }),
    ];
    const verdict = impossible
      ? t(l, {
          en: `${q(correct)} is not among the common ${toWord ? "words" : "code words"}, so it cannot go with ${q(fixed)}. That is the answer.`,
          hi: `${q(correct)} साझा ${toWord ? "शब्दों" : "कोड शब्दों"} में नहीं है, इसलिए यह ${q(fixed)} के साथ नहीं जुड़ सकता। यही उत्तर है।`,
          pa: `${q(correct)} ਸਾਂਝੇ ${toWord ? "ਸ਼ਬਦਾਂ" : "ਕੋਡ ਸ਼ਬਦਾਂ"} ਵਿੱਚ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਇਹ ${q(fixed)} ਨਾਲ ਨਹੀਂ ਜੁੜ ਸਕਦਾ। ਇਹੀ ਉੱਤਰ ਹੈ।`,
        })
      : t(l, {
          en: `${q(correct)} is one of the common ${toWord ? "words" : "code words"}, so it can go with ${q(fixed)}. The other options are outside the common set.`,
          hi: `${q(correct)} साझा ${toWord ? "शब्दों" : "कोड शब्दों"} में है, इसलिए यह ${q(fixed)} के साथ जुड़ सकता है। बाकी विकल्प साझा समूह से बाहर हैं।`,
          pa: `${q(correct)} ਸਾਂਝੇ ${toWord ? "ਸ਼ਬਦਾਂ" : "ਕੋਡ ਸ਼ਬਦਾਂ"} ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਇਹ ${q(fixed)} ਨਾਲ ਜੁੜ ਸਕਦਾ ਹੈ। ਬਾਕੀ ਵਿਕਲਪ ਸਾਂਝੇ ਸਮੂਹ ਤੋਂ ਬਾਹਰ ਹਨ।`,
        });
    return [...intro, verdict].join("\n");
  }
  if (contract === "CP009-RESOLVED-WORDS-TO-TOKENS" || contract === "CP009-RESOLVED-TOKENS-TO-WORDS") {
    const tw: string[] = sp.targetWords;
    const tt: string[] = sp.targetTokens;
    const sols = bijections(rows);
    const lines: string[] = [];
    const found: string[] = [];
    for (const w of tw) {
      const s = solveAny(l, rows, w, sols);
      if (!s) return null;
      lines.push(...s.lines);
      found.push(s.token);
    }
    if (found.length !== tt.length || !tt.every((x) => found.includes(x))) return null;
    const strip = (x: string) => x.replace(/[\s,]/g, "").split("").sort().join("");
    const toTokens = contract.endsWith("WORDS-TO-TOKENS");
    if (strip(correct) !== strip(toTokens ? tt.join("") : tw.join(""))) return null;
    lines.push(
      toTokens
        ? t(l, { en: `So ${list(tw)} are coded as ${list(found)}.`, hi: `इसलिए ${list(tw)} के कोड ${list(found)} हैं।`, pa: `ਇਸ ਲਈ ${list(tw)} ਦੇ ਕੋਡ ${list(found)} ਹਨ।` })
        : t(l, { en: `So the code words ${list(tt)} stand for ${list(tw)}.`, hi: `इसलिए कोड शब्द ${list(tt)} का अर्थ ${list(tw)} है।`, pa: `ਇਸ ਲਈ ਕੋਡ ਸ਼ਬਦ ${list(tt)} ਦਾ ਅਰਥ ${list(tw)} ਹੈ।` }),
    );
    return [head(l), ...lines].join("\n");
  }

  if (contract === "CP009-COMPLETE-CODE-CANDIDATE-SET" || contract === "CP009-COMPLETE-WORD-CANDIDATE-SET") {
    const Cw = rows.map((r) => r.words).reduce(inter);
    const Ct = rows.map((r) => r.tokens).reduce(inter);
    if (Cw.length < 2 || Cw.length !== Ct.length) return null;
    const toCodes = contract.endsWith("CODE-CANDIDATE-SET");
    const group = toCodes ? Ct : Cw;
    const allItems = Array.from(new Set(rows.flatMap((r) => (toCodes ? r.tokens : r.words))));
    const has = (x: string) => (toCodes ? correct.split(/[^A-Za-z]+/).includes(x) : correct.includes(x));
    if (!allItems.every((x) => has(x) === group.includes(x))) return null;
    const subject = toCodes ? word : tok;
    if (!subject) return null;
    return [
      head(l),
      t(l, {
        en: `Words in every statement: ${list(Cw)}. Code words in every statement: ${list(Ct)}.`,
        hi: `हर वाक्य में मौजूद शब्द: ${list(Cw)}। हर वाक्य में मौजूद कोड शब्द: ${list(Ct)}।`,
        pa: `ਹਰ ਵਾਕ ਵਿੱਚ ਮੌਜੂਦ ਸ਼ਬਦ: ${list(Cw)}। ਹਰ ਵਾਕ ਵਿੱਚ ਮੌਜੂਦ ਕੋਡ ਸ਼ਬਦ: ${list(Ct)}।`,
      }),
      t(l, {
        en: `The statements do not fix which goes with which, so ${q(subject)} can match every member of the other common group: ${list(group)}. Choose the option that lists exactly these.`,
        hi: `वाक्य यह तय नहीं करते कि कौन किसके साथ है, इसलिए ${q(subject)} दूसरे साझा समूह के हर सदस्य से मेल खा सकता है: ${list(group)}। ठीक यही सदस्य बताने वाला विकल्प चुनें।`,
        pa: `ਵਾਕ ਇਹ ਤੈਅ ਨਹੀਂ ਕਰਦੇ ਕਿ ਕਿਹੜਾ ਕਿਸ ਨਾਲ ਹੈ, ਇਸ ਲਈ ${q(subject)} ਦੂਜੇ ਸਾਂਝੇ ਸਮੂਹ ਦੇ ਹਰ ਮੈਂਬਰ ਨਾਲ ਮੇਲ ਖਾ ਸਕਦਾ ਹੈ: ${list(group)}। ਠੀਕ ਇਹੀ ਮੈਂਬਰ ਦੱਸਣ ਵਾਲਾ ਵਿਕਲਪ ਚੁਣੋ।`,
      }),
    ].join("\n");
  }
  if (contract === "CP009-POSSIBLE-WORD-SET-TO-TOKENS") {
    const sols = bijections(rows);
    const resolved: string = sp.resolvedMember;
    const ambiguous: string = sp.ambiguousMember;
    const s = solveAny(l, rows, resolved, sols);
    if (!s) return null;
    const Ct = rows.map((r) => r.tokens).reduce(inter);
    const rest = Ct.filter((x) => x !== s.token);
    const picks = correct.split(" ");
    if (!picks.includes(s.token) || !picks.some((x) => rest.includes(x)) || picks.length !== 2) return null;
    if (!sols.some((m) => m.get(ambiguous) === picks.find((x) => x !== s.token))) return null;
    return [
      head(l),
      ...s.lines,
      t(l, {
        en: `${q(ambiguous)} is in every statement, so its code is among the code words common to all statements: ${list(Ct)}. ${q(s.token)} is already taken by ${q(resolved)}, which leaves ${list(rest)}; the statements cannot decide further.`,
        hi: `${q(ambiguous)} हर वाक्य में है, इसलिए इसका कोड सभी वाक्यों में साझा कोड शब्दों ${list(Ct)} में से है। ${q(s.token)} पहले ही ${q(resolved)} का है, इसलिए ${list(rest)} बचते हैं; वाक्य इससे आगे तय नहीं करते।`,
        pa: `${q(ambiguous)} ਹਰ ਵਾਕ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਇਸਦਾ ਕੋਡ ਸਾਰੇ ਵਾਕਾਂ ਦੇ ਸਾਂਝੇ ਕੋਡ ਸ਼ਬਦਾਂ ${list(Ct)} ਵਿੱਚੋਂ ਹੈ। ${q(s.token)} ਪਹਿਲਾਂ ਹੀ ${q(resolved)} ਦਾ ਹੈ, ਇਸ ਲਈ ${list(rest)} ਬਚਦੇ ਹਨ; ਵਾਕ ਇਸ ਤੋਂ ਅੱਗੇ ਤੈਅ ਨਹੀਂ ਕਰਦੇ।`,
      }),
      t(l, {
        en: `So the pair that may represent ${list(sp.targetWords)} is the option that has ${q(s.token)} plus one of ${list(rest)}.`,
        hi: `इसलिए ${list(sp.targetWords)} के लिए संभव जोड़ा वही है जिसमें ${q(s.token)} और ${list(rest)} में से एक हो।`,
        pa: `ਇਸ ਲਈ ${list(sp.targetWords)} ਲਈ ਸੰਭਵ ਜੋੜਾ ਉਹੀ ਹੈ ਜਿਸ ਵਿੱਚ ${q(s.token)} ਅਤੇ ${list(rest)} ਵਿੱਚੋਂ ਇੱਕ ਹੋਵੇ।`,
      }),
    ].join("\n");
  }
  return null;
}
