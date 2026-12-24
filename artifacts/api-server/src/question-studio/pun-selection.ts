import { createHash } from "node:crypto";

// Generic matching prompts can have different sets of pairs. Ignore option order.
export function punKey(stem: unknown, options: unknown): string {
  const clean = (v: unknown) => String(v).normalize("NFC").trim().replace(/\s+/gu, " ");
  const parts = [clean(stem), ...(Array.isArray(options) ? options.map(clean).sort() : [])];
  return createHash("sha256").update(JSON.stringify(parts)).digest("base64url");
}

export function checkPunBatch(history: readonly string[], questions: Record<string, unknown>[]) {
  const seen = new Set(history);
  for (const q of questions) {
    const key = punKey(q.stem, q.options);
    if (seen.has(key)) {
      throw Object.assign(new Error("Punjabi Grammar question already used. Generate again or change the selection."), { statusCode: 409 });
    }
    seen.add(key);
  }
}
