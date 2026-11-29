import { writeFileSync } from "node:fs";

const out: Record<string, unknown> = {};
console.log = () => {};
for (const p of ["agr", "cli", "ind", "loc", "min", "phy", "riv", "soi", "trn", "veg"]) {
  const m = await import(`../../../question-studio/engines/knowledge-v1-geo-${p}-001-adapter-v1.ts`);
  const key = Object.keys(m).find((k) => /CORPUS/.test(k) && Array.isArray(m[k]));
  if (!key) throw new Error(`Missing GEO-${p.toUpperCase()}-001 corpus export`);
  const questions = m[key].map(({ questionId, stem, options, correctIndex, explanation }: {
    questionId: string;
    stem: string;
    options: readonly string[];
    correctIndex: number;
    explanation: string;
  }) => ({ questionId, stem, options, correctIndex, explanation }));
  if (p === "phy" || p === "riv") {
    // These adapters use long authority/scan IDs instead of a terminal Qnnn.
    // Give each question a stable, ordered source ID without changing its real ID.
    const sorted = questions.toSorted((a, b) => (a.questionId < b.questionId ? -1 : a.questionId > b.questionId ? 1 : 0));
    const cpCounts = new Map<string, number>();
    out[p] = sorted.map((q) => {
      const match = q.questionId.match(/^(GEO-[A-Z]+-\d+)-(CP\d{3})-/);
      if (!match) throw new Error(`Cannot derive native source checkpoint from ${q.questionId}`);
      const checkpointKey = `${match[1]}-${match[2]}`;
      const next = (cpCounts.get(checkpointKey) ?? 0) + 1;
      cpCounts.set(checkpointKey, next);
      return { ...q, nativeSourceId: `Q${String(next).padStart(3, "0")}` };
    });
  } else {
    out[p] = questions;
  }
}
writeFileSync(process.argv[2] ?? "/tmp/geo-corpus.json", JSON.stringify(out));
