import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import type { PunjabiGeneratedQuestion } from "../../../../core/types";
import { CP002_FAMILIES, CP002_LIMITS, getCP002BreadthReport } from "./generator";
import { addedFamilies } from "../expansion";
interface ReviewRow {
  difficulty: "Easy" | "Medium" | "Hard";
  question: PunjabiGeneratedQuestion;
}

function spreadSeeds(count: number, capacity: number, phase = 0.5): number[] {
  if (count <= 0 || capacity < count) throw new Error(`Invalid review spread count=${count} capacity=${capacity}`);
  return Array.from({ length: count }, (_, index) => {
    const position = ((index + phase) * capacity) / count;
    return Math.min(capacity, Math.max(1, Math.floor(position) + 1));
  });
}

const breadth = getCP002BreadthReport();
const rows: ReviewRow[] = [];

const families=[...CP002_FAMILIES,...addedFamilies("CP002")].sort((a,b)=>a.familyId.localeCompare(b.familyId));
for(const f of families){
  const difficulty=f.targetDifficulties[0]!;
  for(const seed of spreadSeeds(12,CP002_LIMITS[f.familyId]!)){
    rows.push({difficulty,question:f.generate(seed,difficulty)});
  }
}
if (rows.length !== 240) throw new Error(`Expected 240 review questions, got ${rows.length}`);
const fingerprints = new Set(rows.map((row) => row.question.metadata.fingerprint));
if (fingerprints.size !== rows.length) throw new Error("Review pack contains duplicate semantic fingerprints");

const reviewedAuthorityIds = new Set(rows.flatMap((row) => [...row.question.metadata.authorityIds]));
const letters = ["A", "B", "C", "D"] as const;
const out: string[] = [
  "# PUN-001 CP002 — Spelling Review Pack",
  "",
  "> REVIEW ONLY — expanded content requires manual approval.",
  "",
  "Distribution: **48 Easy / 96 Medium / 96 Hard**",
  "",
  `Active authorities: **${breadth.authorityCount}** · Contextual authorities: **${breadth.contextualAuthorityCount}** · Orthographic categories: **${breadth.categoryCount}** · Question families: **20** · Additional F08 sentences: **123**`,
  "",
  `Computed semantic capacity: **${(breadth.totalSemanticCapacity+CP002_LIMITS.F08!).toLocaleString("en-US")}** content combinations (option-order permutations excluded).`,
  "",
  `Reviewer sampling: **stratified across each family's full semantic capacity** · Authorities touched in this pack: **${reviewedAuthorityIds.size}**`,
  "",
];

rows.forEach((row, index) => {
  const q = row.question;
  out.push(`## ${String(index + 1).padStart(3, "0")} — ${row.difficulty} — ${q.metadata.familyId}`);
  out.push("");
  out.push(q.stem);
  out.push("");
  q.options.forEach((option, optionIndex) => out.push(`${letters[optionIndex]}. ${option}`));
  out.push("");
  out.push(`**Answer:** ${letters[q.correctIndex]}. ${q.options[q.correctIndex]}`);
  out.push("");
  out.push(`**Explanation:** ${q.explanation}`);
  out.push("");
  out.push(`_Subtype: ${q.metadata.subtype} · Authorities: ${q.metadata.authorityIds.join(", ")} · Fingerprint: ${q.metadata.fingerprint}_`);
  out.push("");
});

const outputPath = resolve(process.cwd(), "review-output/PUN-001-CP002-FORWARD-PORT-REVIEW-240.md");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, out.join("\n"), "utf8");
console.log(outputPath);
