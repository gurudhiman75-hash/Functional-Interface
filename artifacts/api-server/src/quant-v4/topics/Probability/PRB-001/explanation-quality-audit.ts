import { listPrb001QuestionEntries, runPrb001Pipeline } from "./index";
import { auditTeachingQuality } from "../teaching-audit";

const questions = listPrb001QuestionEntries().map((entry) =>
  runPrb001Pipeline(entry.cpId as Parameters<typeof runPrb001Pipeline>[0], {
    questionLanguageId: entry.qlId,
    seed: `PRB-001:explanation:${entry.qlId}`,
  }),
);
console.log(JSON.stringify(auditTeachingQuality("PRB-001", questions)));
