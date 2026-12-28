import { createHash } from "node:crypto";

// Generic matching prompts can have different sets of pairs. Ignore option order.
export function punKey(stem: unknown, options: unknown, providerId?: unknown, correctIndex?: unknown): string {
  const clean = (v: unknown) => String(v).normalize("NFC").trim().replace(/\s+/gu, " ");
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

export function checkPunBatch(history: readonly string[], questions: Record<string, unknown>[]) {
  const seen = new Set(history);
  for (const q of questions) {
    const key = punKey(q.stem, q.options, q.questionId, q.correctIndex);
    if (seen.has(key)) {
      throw Object.assign(new Error("Punjabi Grammar question already used. Generate again or change the selection."), { statusCode: 409 });
    }
    seen.add(key);
  }
}
