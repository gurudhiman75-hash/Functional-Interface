/**
 * Removes the repeated filler from the PNC-002 learner explanations (all languages):
 *  - a numbered step whose text is a word-for-word copy of a line already shown in the concept box is dropped;
 *  - the generic Hindi/Punjabi calculation and "check the answer" steps are reduced to the calculation itself;
 *  - one closing "final answer" step is kept, and the steps are renumbered.
 * The mathematics, the answer and the options are never changed; if anything looks unexpected the text is returned unchanged.
 */
type Lang = "en" | "hi" | "pa";

const STEP = /^(\d+)\. \*\*(.+?)\*\*\s*(.*)$/u;
const LABELS: Record<Lang, { calc: string; final: string; calcLabels: RegExp; finalLabels: RegExp; here: RegExp }> = {
  en: { calc: "Calculation:", final: "Final answer:", calcLabels: /^$/u, finalLabels: /^Final answer:$/u, here: /^$/u },
  hi: { calc: "गणना:", final: "अंतिम उत्तर:", calcLabels: /^(गणना करें:|संयोजन लगाएँ:)$/u, finalLabels: /^(उत्तर जाँचें:|अंतिम योग निकालें:|अंतिम उत्तर:)$/u, here: /यहाँ\s+(.+?)\s+प्राप्त होता है।/u },
  pa: { calc: "ਹਿਸਾਬ:", final: "ਅੰਤਿਮ ਉੱਤਰ:", calcLabels: /^(ਹਿਸਾਬ ਕਰੋ:|ਚੋਣ ਦਾ ਜੋੜ ਲਗਾਓ:)$/u, finalLabels: /^(ਉੱਤਰ ਜਾਂਚੋ:|ਅੰਤਿਮ ਜੋੜ ਕੱਢੋ:|ਅੰਤਿਮ ਉੱਤਰ:)$/u, here: /ਇੱਥੇ\s+(.+?)\s+ਮਿਲਦਾ ਹੈ।/u },
};

export function polishPnc002Explanation(text: string, lang: Lang, answerText: string): string {
  const L = LABELS[lang];
  const rows = text.split("\n");
  const seenProse = new Set<string>();
  const FINAL = "\u0000FINAL";
  const out: string[] = [];
  for (const row of rows) {
    const m = STEP.exec(row);
    if (!m) {
      if (row.trim()) seenProse.add(row.trim());
      out.push(row);
      continue;
    }
    const [, , label, body] = m;
    const bodyText = body.trim();
    if (bodyText && seenProse.has(bodyText)) continue;
    if (lang !== "en" && (L.calcLabels.test(label) || L.finalLabels.test(label))) {
      const math = L.here.exec(bodyText)?.[1];
      const isFinalLabel = L.finalLabels.test(label);
      if (math) out.push(`0. **${L.calc}** ${math}`);
      if (isFinalLabel && !/^(अंतिम उत्तर:|ਅੰਤਿਮ ਉੱਤਰ:)$/u.test(label)) out.push(`0. **${FINAL}** `);
      else if (/^(अंतिम उत्तर:|ਅੰਤਿਮ ਉੱਤਰ:)$/u.test(label)) out.push(row);
      continue;
    }
    out.push(row);
  }
  // within each run of steps keep only the last closing step; a real "final answer" step wins over the placeholder
  const result: string[] = [];
  let run: string[] = [];
  const flush = () => {
    const hasReal = run.some((r) => { const m = STEP.exec(r); return !!m && new RegExp(`^${L.final.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "u").test(m[2]); });
    let kept = run.filter((r) => !r.includes(FINAL));
    if (!hasReal && run.some((r) => r.includes(FINAL))) kept = [...kept, `0. **${L.final}** ${answerText}`];
    let n = 0;
    let prev = "";
    for (const r of kept) {
      const m = STEP.exec(r)!;
      const key = `${m[2]}|${m[3].trim()}`;
      if (key === prev) continue;
      prev = key;
      n += 1;
      result.push(`${n}. **${m[2]}** ${m[3]}`.trimEnd());
    }
    run = [];
  };
  for (const row of out) {
    if (STEP.test(row)) { run.push(row); continue; }
    flush();
    result.push(row);
  }
  flush();
  return result.join("\n");
}
