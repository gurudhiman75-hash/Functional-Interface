import { REMAINING_EXTENSION_QLS, generateRemainingExtension } from "../remaining-exam-patterns";
import { CP001_EXTENSION_QLS, generateCp001Extension } from "./GEO-CP-001/exam-pattern-review";
import { CP002_EXTENSION_QLS, generateCp002Extension } from "./GEO-CP-002/exam-pattern-review";
import { CP003_EXTENSION_QLS, generateCp003Extension } from "./GEO-CP-003/exam-pattern-review";
import { CP004_EXTENSION_QLS, generateCp004Extension } from "./GEO-CP-004/exam-pattern-review";
import { CP005_EXTENSION_QLS, generateCp005Extension } from "./GEO-CP-005/exam-pattern-review";

export const GEOMETRY_EXTENSIONS = [
  ...CP001_EXTENSION_QLS.map(q => ({ ...q, cpId: "GEO-CP-001" as const, code: "CP001", generate: generateCp001Extension })),
  ...CP002_EXTENSION_QLS.map(q => ({ ...q, cpId: "GEO-CP-002" as const, code: "CP002", generate: generateCp002Extension })),
  ...CP003_EXTENSION_QLS.map(q => ({ ...q, cpId: "GEO-CP-003" as const, code: "CP003", generate: generateCp003Extension })),
  ...CP004_EXTENSION_QLS.map(q => ({ ...q, cpId: "GEO-CP-004" as const, code: "CP004", generate: generateCp004Extension })),
  ...CP005_EXTENSION_QLS.map(q => ({ ...q, cpId: "GEO-CP-005" as const, code: "CP005", generate: generateCp005Extension })),
  ...REMAINING_EXTENSION_QLS.map(q => ({ ...q, generate: generateRemainingExtension })),
];
