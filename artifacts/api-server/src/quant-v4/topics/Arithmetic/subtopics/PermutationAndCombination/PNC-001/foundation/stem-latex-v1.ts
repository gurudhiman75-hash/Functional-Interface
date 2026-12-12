/**
 * Renders the plain-text maths in PNC-001 Hindi/Punjabi stems (6!, C(n,4), P(n,3), 6!/4!, 2≤x≤5 ...)
 * as LaTeX \( ... \), and fixes "1 pairs"-style singular/plural slips in the stems.
 * Only runs that contain a factorial, comparison, equals sign, C(..) or P(..) are wrapped.
 */
const OPEN = "";

export function pncStemToLatex(text: string): string {
  if (text.includes("\\(")) return text;
  const store: string[] = [];
  const keep = (latex: string) => { store.push(latex); return `${OPEN}${String.fromCharCode(0xe100 + store.length - 1)}`; };
  const ar = String.raw`(?:\([^()]+\)|[A-Za-z0-9]+)`;
  const clean = (s: string) => s.replace(/−/gu, "-").replace(/^\((.*)\)$/u, "($1)");
  let t = text
    .replace(/C\(([^,()]+),([^()]+)\)/gu, (_m, a: string, b: string) => keep(`\\binom{${clean(a)}}{${clean(b)}}`))
    .replace(/P\(([^,()]+),([^()]+)\)/gu, (_m, a: string, b: string) => keep(`{}^{${clean(a)}}P_{${clean(b)}}`))
    .replace(new RegExp(`(${ar})!\\/(${ar})!`, "gu"), (_m, a: string, b: string) => keep(`\\frac{${clean(a)}!}{${clean(b)}!}`))
    .replace(new RegExp(`(${ar})!`, "gu"), (_m, a: string) => keep(`${clean(a)}!`));
  const mathChar = `[0-9nrxk()+\\-−=<>≤≥-${OPEN}]`;
  t = t.replace(new RegExp(`${mathChar}+`, "gu"), (run) => {
    if (!/[=<>≤≥-]/u.test(run)) return run;
    const tex = run
      .replace(new RegExp(`${OPEN}([-])`, "gu"), (_m, c: string) => store[c.charCodeAt(0) - 0xe100])
      .replace(/−/gu, "-").replace(/≤/gu, "\\le ").replace(/≥/gu, "\\ge ");
    return `\\(${tex}\\)`;
  });
  return t;
}

/** Singular/plural slips from the shared templates when a count is 1. */
export function pncPolishStem(text: string, lang: "en" | "hi" | "pa"): string {
  if (lang === "en") {
    return text
      .replace(/\b1 pairs are unavailable/gu, "1 pair is unavailable")
      .replace(/\b1 distinct offices are assigned to different members/gu, "1 distinct office is assigned to a member");
  }
  if (lang === "hi") return text.replace(/\b1 जोड़े उपलब्ध नहीं हैं/gu, "1 जोड़ा उपलब्ध नहीं है").replace(/\b1 अलग पद अलग सदस्यों को दिए जाते हैं/gu, "1 अलग पद एक सदस्य को दिया जाता है");
  return text.replace(/\b1 ਜੋੜੇ ਉਪਲਬਧ ਨਹੀਂ ਹਨ/gu, "1 ਜੋੜਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ").replace(/\b1 ਵੱਖਰੇ ਅਹੁਦੇ ਵੱਖਰੇ ਮੈਂਬਰਾਂ ਨੂੰ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ/gu, "1 ਵੱਖਰਾ ਅਹੁਦਾ ਇੱਕ ਮੈਂਬਰ ਨੂੰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ");
}
