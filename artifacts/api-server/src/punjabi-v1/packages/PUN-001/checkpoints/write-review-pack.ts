import { writeFileSync } from "node:fs";
import type { PunjabiDifficulty, PunjabiGeneratedQuestion } from "../../../core/types";

interface Family {
  familyId: string; subtype: string; semanticCapacity: number;
  targetDifficulties: readonly PunjabiDifficulty[];
  generate(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion;
}

/** Up to twelve questions per family, spread evenly across its capacity. */
export function writeReviewPack(cp: string, title: string, families: readonly Family[]) {
  const lines = [`# PUN-001 ${cp} Review — ${title}`, "", "Status: AWAITING HUMAN REVIEW", ""];
  let total = 0;
  for (const family of families) {
    const difficulty = family.targetDifficulties[0]!, count = Math.min(12, family.semanticCapacity);
    lines.push(`## ${family.familyId} — ${family.subtype} (${difficulty})`, "");
    for (let i = 0; i < count; i++) {
      const q = family.generate(1 + Math.floor((i * family.semanticCapacity) / count), difficulty);
      const letter = (n: number) => String.fromCharCode(65 + n);
      lines.push(`### ${family.familyId} ${i + 1}`, "", q.stem, "", ...q.options.map((o, n) => `${letter(n)}. ${o}`), "",
        `**Answer:** ${letter(q.correctIndex)}. ${q.options[q.correctIndex]}`, "", `**Explanation:** ${q.explanation}`, "");
      total++;
    }
  }
  const file = `PUN-001-${cp}-REVIEW.md`;
  writeFileSync(file, lines.join("\n"), "utf8");
  console.log(`Wrote ${file}: ${total} questions from ${families.length} families`);
}
