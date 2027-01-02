import { createHash } from "node:crypto";
import { directStem } from "./pun-direct-style";

// Generic matching prompts can have different sets of pairs. Ignore option order.
export function punKey(stem: unknown, options: unknown, providerId?: unknown, correctIndex?: unknown): string {
  const clean = (v: unknown) => String(v).normalize("NFC").trim().replace(/\s+/gu, " ");
  // Every verb exercise has its own prompt, including both ordered statements.
  // Its distractors may change between draws.
  if (/^PUN-001-CP006-F\d{2}(?:-|$)/.test(String(providerId))) {
    return createHash("sha256").update(JSON.stringify(["CP006", clean(stem)])).digest("base64url");
  }
  // CP008 has a single answer per prompt, including its comparison questions.
  if (/^PUN-001-CP008-/.test(String(providerId)))
    return createHash("sha256").update(JSON.stringify(["CP008",clean(stem)])).digest("base64url");
  const cp3 = /^PUN-001-CP003-(F\d{2})(?:-|$)/.exec(String(providerId))?.[1];
  if (cp3) {
    // Match the task even when the generator draws new distractors or changes order.
    const prompt = clean(stem);
    const answer = Array.isArray(options) ? clean(options[Number(correctIndex)] ?? "") : "";
    let task: string | string[] = prompt;
    if (cp3 === "F01") task = prompt.match(/‘([^’]+)’ ਕਿਸ ਕਿਸਮ/u)?.[1] ?? prompt;
    if (["F04", "F06", "F09"].includes(cp3)) task = answer || prompt;
    // These prompts repeat; the offered choices are the question.
    if (["F05", "F25", "F27"].includes(cp3) && Array.isArray(options)) task = options.map(clean).sort();
    if (cp3 === "F10") {
      const sentences = String(stem).split("\n").filter(line => /^[12]\. /.test(line));
      if (sentences.length === 2) task = sentences.map(line => clean(line.slice(3))).sort();
    }
    if (cp3 === "F12") {
      const nouns = prompt.match(/‘[^’]+’/gu);
      if (nouns?.length === 3) task = nouns.sort();
    }
    return createHash("sha256").update(JSON.stringify(["CP003", cp3, task])).digest("base64url");
  }
  // CP007 has one answer per prompt. New distractors cannot renew an old task.
  if (/^PUN-001-CP007-F\d{2}(?:-|$)/.test(String(providerId))) {
    return createHash("sha256").update(JSON.stringify(["CP007", clean(stem)])).digest("base64url");
  }
  const family = /^PUN-001-CP001-(F\d{2})(?:-|$)/.exec(String(providerId))?.[1];
  if (family) {
    // Reordering the supplied letters or words doesn't change an ordering task.
    const prompt = ["F16", "F19", "F27"].includes(family)
      ? clean(stem).replace(/‘([^’]+)’/u, (_, list: string) => "‘" + list.split(", ").sort().join(", ") + "’")
      : clean(stem);
    // These prompts ask for another example. A different correct word is valid.
    // All other CP001 prompts have a fixed answer, even if its formatting changes.
    const answer = ["F15", "F30", "F38", "F40"].includes(family) && Array.isArray(options)
      ? options[Number(correctIndex)] : undefined;
    return createHash("sha256").update(JSON.stringify(["CP001", prompt, clean(answer ?? "")])).digest("base64url");
  }
  const parts = [clean(stem), ...(Array.isArray(options) ? options.map(clean).sort() : [])];
  return createHash("sha256").update(JSON.stringify(parts)).digest("base64url");
}

/** Key for website runs. The long and the shortened wording of one question share it. */
export const punDirectKey: typeof punKey = (stem, ...rest) => punKey(directStem(String(stem)), ...rest);

export function checkPunBatch(history: readonly string[], questions: Record<string, unknown>[]) {
  const seen = new Set(history);
  for (const q of questions) {
    const key = punDirectKey(q.stem, q.options, q.questionId, q.correctIndex);
    if (seen.has(key) || seen.has(punKey(q.stem, q.options, q.questionId, q.correctIndex))) {
      throw Object.assign(new Error("Punjabi Grammar question already used. Generate again or change the selection."), { statusCode: 409 });
    }
    seen.add(key);
  }
}
