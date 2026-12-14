import { listPrb002QuestionEntries, runPrb002Pipeline } from "./index";
import { auditTeachingQuality } from "../teaching-audit";

const questions = listPrb002QuestionEntries().map((entry) =>
  runPrb002Pipeline(entry.cpId as Parameters<typeof runPrb002Pipeline>[0], {
    questionLanguageId: entry.qlId,
    seed: `PRB-002:explanation:${entry.qlId}`,
  }),
);
console.log(JSON.stringify(auditTeachingQuality("PRB-002", questions)));
