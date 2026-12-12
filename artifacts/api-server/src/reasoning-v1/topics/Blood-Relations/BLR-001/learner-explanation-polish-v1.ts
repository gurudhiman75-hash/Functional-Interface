/**
 * Learner-facing tidy-up of BLR-001 served explanations (wrapper only; frozen
 * BLR sources are untouched). It removes engine-style debug lines, merges the
 * repeated "Phase N — …" prefixes into one heading and drops repeated
 * paragraphs. It only deletes or regroups existing sentences, so the answer
 * wording and the frozen answer key never change.
 */

const DEBUG_LINE = [
  /^(my|indicated person|pointed_person|speaker)\s*=\s*\S.*$/i,
  /^Δ\s?Gen\s*=\s*[+\-−]?\d+\.?$/i,
  /^.+ is at generation [+\-−]?\d+ relative to .+\.$/i,
];

const PHASE = /^Phase\s+\d+\s+[—-]\s+([^:]+):\s*(.+)$/s;

export function polishBlrExplanation(text: unknown): string | null {
  if (typeof text !== "string" || !text.trim()) return null;
  const seen = new Set<string>();
  const out: string[] = [];
  let lastHeading = "";
  for (const raw of text.split(/\n{2,}/)) {
    const para = raw.trim();
    if (!para) continue;
    if (DEBUG_LINE.some((re) => re.test(para))) continue;
    let line = para;
    const m = PHASE.exec(para);
    if (m) {
      const heading = m[1]!.trim();
      line = m[2]!.trim();
      if (heading !== lastHeading) {
        out.push(`${heading}:`);
        lastHeading = heading;
      }
      line = `• ${line}`;
    } else {
      lastHeading = "";
    }
    const key = line.replace(/\s+/g, " ");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(line);
  }
  const result = out.join("\n\n");
  return result.trim() ? result : null;
}

export function polishBlrQuestion<T extends Record<string, any>>(question: T): T {
  if (String(question?.packageId ?? "").indexOf("BLR") < 0 && !String(question?.qlId ?? "").startsWith("BLR-")) {
    return question;
  }
  const polished = polishBlrExplanation(question.explanation);
  return polished ? { ...question, explanation: polished } : question;
}

export function polishBlrBatch<T extends { questions?: any[] }>(batch: T): T {
  if (!batch || !Array.isArray(batch.questions)) return batch;
  return { ...batch, questions: batch.questions.map((q) => polishBlrQuestion(q)) };
}
