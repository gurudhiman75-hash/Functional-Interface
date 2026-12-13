// Teacher-style explanations for the exam-standard Syllogism generator.
// Each step is a short sentence a student can check against the statements:
// "All pens are books (statement 1) and all books are cups (statement 2), so all pens are cups."
import { negate, proofFor, proofSteps, statusOf, type Derived, type Fact, type Status, type Stmt } from "./syl-logic";
import { ROMAN, sentence, stop, t, type Conc, type Lang, type Noun } from "./syl-text";

const lower = (s: string, l: Lang) => (l === "en" && s ? s[0]!.toLowerCase() + s.slice(1) : s);
const q = (s: string) => `“${s}”`;
const stmtTag = (i: number, l: Lang) => t(l, `(statement ${i + 1})`, `(कथन ${i + 1})`, `(ਕਥਨ ${i + 1})`);

export interface ProofContext {
  stmts: readonly Stmt[];
  terms: readonly Noun[];
  list: readonly Derived[];
  l: Lang;
  /** Statements whose meaning ("Only ...", "Only a few ...", "Not all ...") was already spelled out. */
  glossed: Set<number>;
  /** Leave out "(statement n)" tags, for options whose statements are not numbered. */
  noTags?: boolean;
}

function gloss(ctx: ProofContext, i: number): string | undefined {
  const s = ctx.stmts[i]!;
  const { l, terms } = ctx;
  if (s.k !== "ONLY" && s.k !== "FEW" && s.k !== "NOTALL") return undefined;
  if (ctx.glossed.has(i)) return undefined;
  ctx.glossed.add(i);
  const said = q(sentence(s, terms, l));
  let meaning: string;
  if (s.k === "ONLY") meaning = lower(sentence({ k: "A", x: s.y, y: s.x }, terms, l), l);
  else if (s.k === "NOTALL") meaning = lower(sentence({ k: "O", x: s.x, y: s.y }, terms, l), l);
  else
    meaning =
      lower(sentence({ k: "I", x: s.x, y: s.y }, terms, l), l) +
      t(l, " and ", " और ", " ਅਤੇ ") +
      lower(sentence({ k: "O", x: s.x, y: s.y }, terms, l), l);
  return t(
    l,
    ctx.noTags ? `${said} means ${meaning}.` : `Statement ${i + 1}, ${said}, means ${meaning}.`,
    ctx.noTags ? `${said} का अर्थ है कि ${meaning}।` : `कथन ${i + 1}, ${said}, का अर्थ है कि ${meaning}।`,
    ctx.noTags ? `${said} ਦਾ ਅਰਥ ਹੈ ਕਿ ${meaning}।` : `ਕਥਨ ${i + 1}, ${said}, ਦਾ ਅਰਥ ਹੈ ਕਿ ${meaning}।`,
  );
}

/** Sentences that prove list[target], shortest chain first. Returns undefined when no chain exists. */
export function proofLines(ctx: ProofContext, target: number): string[] | undefined {
  if (target < 0) return undefined;
  const { list, l, terms } = ctx;
  const steps = proofSteps(list, target);
  const lines: string[] = [];
  let lastFact = -1;
  for (const i of steps) {
    const d = list[i]!;
    if (d.rule === "STATEMENT") {
      const g = gloss(ctx, d.stmt!);
      if (g) lines.push(g);
      if (steps.length === 1 && !g) {
        const said = sentence(d.fact, terms, l);
        const n = d.stmt! + 1;
        lines.push(
          ctx.noTags
            ? t(l, `One of the statements says that ${lower(said, l)}.`, `एक कथन के अनुसार ${said}।`, `ਇੱਕ ਕਥਨ ਅਨੁਸਾਰ ${said}।`)
            : t(l, `Statement ${n} says that ${lower(said, l)}.`, `कथन ${n} के अनुसार ${said}।`, `ਕਥਨ ${n} ਅਨੁਸਾਰ ${said}।`),
        );
      }
      continue;
    }
    const result = sentence(d.fact, terms, l);
    if (d.from.length === 1 && d.from[0] === lastFact && lines.length > 0) {
      lines.push(t(l, `Hence, ${lower(result, l)}.`, `अतः ${result}।`, `ਇਸ ਤਰ੍ਹਾਂ ${result}।`));
    } else {
      const premises = d.from.map((p, k) => {
        const pd = list[p]!;
        const text = sentence(pd.fact, terms, l);
        const tagged = pd.rule === "STATEMENT" && !ctx.noTags ? `${text} ${stmtTag(pd.stmt!, l)}` : text;
        return k === 0 ? tagged : lower(tagged, l);
      });
      const joined = premises.join(t(l, " and ", " और ", " ਅਤੇ "));
      lines.push(t(l, `${joined}, so ${lower(result, l)}.`, `${joined}, इसलिए ${result}।`, `${joined}, ਇਸ ਲਈ ${result}।`));
    }
    lastFact = i;
  }
  return lines;
}

export type Verdict = "FOLLOWS" | "NOT";

/** Explanation lines for one conclusion. pairMember marks one half of an either-or pair. */
export function conclusionLines(
  ctx: ProofContext,
  c: Conc,
  index: number,
  pairMember = false,
  name?: string,
): { lines: string[]; follows: boolean } | undefined {
  const { l, terms, stmts } = ctx;
  const n = terms.length;
  const r = ROMAN[index]!;
  const who = name ?? t(l, `Conclusion ${r}`, `निष्कर्ष ${r}`, `ਸਿੱਟਾ ${r}`);
  const status: Status = statusOf(n, stmts, c.fact);
  const plain = sentence(c.fact, terms, l);
  const head = (follows: boolean) =>
    follows
      ? t(l, `${who} follows.`, `${who} अनुसरण करता है।`, `${who} ਨਿਕਲਦਾ ਹੈ।`)
      : pairMember
        ? t(l, `${who} does not follow on its own.`, `${who} अकेले अनुसरण नहीं करता।`, `${who} ਇਕੱਲਾ ਨਹੀਂ ਨਿਕਲਦਾ।`)
        : t(l, `${who} does not follow.`, `${who} अनुसरण नहीं करता।`, `${who} ਨਹੀਂ ਨਿਕਲਦਾ।`);
  const never = t(l, `So ${q(plain)} can never be true.`, `अतः ${q(plain)} कभी सत्य नहीं हो सकता।`, `ਇਸ ਤਰ੍ਹਾਂ ${q(plain)} ਕਦੇ ਸਹੀ ਨਹੀਂ ਹੋ ਸਕਦਾ।`);

  if (c.poss) {
    if (status === "OPEN")
      return {
        follows: true,
        lines: [
          head(true),
          t(
            l,
            `Nothing in the statements rules out ${q(plain)}, so it is a possibility.`,
            `कथनों में ऐसा कुछ नहीं है जो ${q(plain)} को असंभव बनाए, इसलिए यह एक संभावना है।`,
            `ਕਥਨਾਂ ਵਿੱਚ ਅਜਿਹਾ ਕੁਝ ਨਹੀਂ ਜੋ ${q(plain)} ਨੂੰ ਅਸੰਭਵ ਬਣਾਵੇ, ਇਸ ਲਈ ਇਹ ਇੱਕ ਸੰਭਾਵਨਾ ਹੈ।`,
          ),
        ],
      };
    if (status === "IMPOSSIBLE") {
      const proof = proofLines(ctx, proofFor(ctx.list, c.fact, status));
      if (!proof) return undefined;
      return { follows: false, lines: [head(false), ...proof, never] };
    }
    return undefined; // a possibility of a definite fact is never printed
  }
  if (status === "FOLLOWS") {
    const proof = proofLines(ctx, proofFor(ctx.list, c.fact, status));
    if (!proof || proof.length === 0) return undefined;
    return { follows: true, lines: [head(true), ...proof] };
  }
  if (status === "IMPOSSIBLE") {
    const proof = proofLines(ctx, proofFor(ctx.list, c.fact, status));
    if (!proof) return undefined;
    return { follows: false, lines: [head(false), ...proof, never] };
  }
  const other = sentence(negate(c.fact), terms, l);
  return {
    follows: false,
    lines: [
      head(false),
      t(
        l,
        `The statements do not make ${q(plain)} certain; ${q(other)} is also possible.`,
        `कथनों से ${q(plain)} निश्चित नहीं होता; ${q(other)} भी संभव है।`,
        `ਕਥਨਾਂ ਤੋਂ ${q(plain)} ਪੱਕਾ ਨਹੀਂ ਹੁੰਦਾ; ${q(other)} ਵੀ ਸੰਭਵ ਹੈ।`,
      ),
    ],
  };
}

export function eitherLine(a: number, b: number, l: Lang): string {
  const [x, y] = [ROMAN[Math.min(a, b)]!, ROMAN[Math.max(a, b)]!];
  return t(
    l,
    `Conclusions ${x} and ${y} are about the same two classes and are exact opposites: if one is false, the other must be true. So either ${x} or ${y} follows.`,
    `निष्कर्ष ${x} और ${y} एक ही दो वर्गों के बारे में हैं और एक-दूसरे के ठीक विपरीत हैं: यदि एक असत्य हो, तो दूसरा अवश्य सत्य होगा। इसलिए या तो ${x} या ${y} अनुसरण करता है।`,
    `ਸਿੱਟੇ ${x} ਅਤੇ ${y} ਇੱਕੋ ਦੋ ਵਰਗਾਂ ਬਾਰੇ ਹਨ ਅਤੇ ਇੱਕ-ਦੂਜੇ ਦੇ ਬਿਲਕੁਲ ਉਲਟ ਹਨ: ਜੇ ਇੱਕ ਗ਼ਲਤ ਹੋਵੇ, ਤਾਂ ਦੂਜਾ ਜ਼ਰੂਰ ਸਹੀ ਹੋਵੇਗਾ। ਇਸ ਲਈ ਜਾਂ ਤਾਂ ${x} ਜਾਂ ${y} ਨਿਕਲਦਾ ਹੈ।`,
  );
}

export const answerLine = (label: string, l: Lang) =>
  t(l, `So, ${lower(label, l)}.`, `अतः ${label}।`, `ਇਸ ਲਈ, ${label}।`);

export const sentenceStop = (s: string, l: Lang) => s + stop(l);
