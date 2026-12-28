import { createHash } from "node:crypto";

// Generic matching prompts can have different sets of pairs. Ignore option order.
export function punKey(stem: unknown, options: unknown, providerId?: unknown, correctIndex?: unknown, authorityIds?: unknown, generationSeed?: unknown): string {
  const clean = (v: unknown) => String(v).normalize("NFC").trim().replace(/\s+/gu, " ");
  const spelling = /^PUN-001-CP002-(F0[1-8])(?:-|$)/.exec(String(providerId))?.[1];
  if (spelling && Array.isArray(authorityIds) && authorityIds.length) {
    // F06 stores the quartet in corpus order. Its seed encodes the tested slot
    // (three variants per slot), independently of the shuffled answer position.
    const seed = Number(generationSeed);
    const ids = spelling === "F06"
      ? [authorityIds[Math.floor(((seed - 1) % 12) / 3)]]
      : [...authorityIds].sort();
    if (ids.every(id => typeof id === "string" && id.length > 0)) {
      return createHash("sha256").update(JSON.stringify(["CP002", spelling, ids])).digest("base64url");
    }
  }
  const nounPronoun = /^PUN-001-CP003-(F(?:0[1-9]|1[0-2]))(?:-|$)/.exec(String(providerId))?.[1];
  if (nounPronoun && Array.isArray(authorityIds) && authorityIds.length && authorityIds.every(id => typeof id === "string" && id.length > 0)) {
    return createHash("sha256").update(JSON.stringify(["CP003", nounPronoun, [...authorityIds].sort()])).digest("base64url");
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

export function checkPunBatch(history: readonly string[], questions: Record<string, unknown>[]) {
  const seen = new Set(history);
  for (const q of questions) {
    const key = punKey(q.stem, q.options, q.questionId, q.correctIndex, q.authorityIds, q.generationSeed);
    if (seen.has(key)) {
      throw Object.assign(new Error("Punjabi Grammar question already used. Generate again or change the selection."), { statusCode: 409 });
    }
    seen.add(key);
  }
}
