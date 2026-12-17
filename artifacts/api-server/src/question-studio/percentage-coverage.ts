import { isQlLocalized } from "../quant-v4/common/language-coverage";
import { PCT_001_CP_IDS } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-001/types";
import { getCommonQuestionLanguageIds as pct001Ids } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-001/library";
import { PCT_002_CP_IDS } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-002/types";
import { getCommonQuestionLanguageIds as pct002Ids } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-002/library";
import { PCT_003_CP_IDS } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-003/types";
import { getCommonQuestionLanguageIds as pct003Ids } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-003/library";
import { PCT_004_CP_IDS } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-004/types";
import { getCommonQuestionLanguageIds as pct004Ids } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-004/library";
import { PCT_005_CP_IDS } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-005/types";
import { getCommonQuestionLanguageIds as pct005Ids } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-005/library";
import { PCT_006_CP_IDS } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-006/types";
import { getCommonQuestionLanguageIds as pct006Ids } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-006/library";
import { PCT_007_CP_IDS } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-007/types";
import { getCommonQuestionLanguageIds as pct007Ids } from "../quant-v4/topics/Arithmetic/subtopics/Percentage/PCT-007/library";

// Both checkpoint and template labels are reused by different packages.
const groups = [
  ...PCT_001_CP_IDS.map(cpId => ({ packageId: "PCT-001", cpId, ids: pct001Ids(cpId) })),
  ...PCT_002_CP_IDS.map(cpId => ({ packageId: "PCT-002", cpId, ids: pct002Ids(cpId) })),
  ...PCT_003_CP_IDS.map(cpId => ({ packageId: "PCT-003", cpId, ids: pct003Ids(cpId) })),
  ...PCT_004_CP_IDS.map(cpId => ({ packageId: "PCT-004", cpId, ids: pct004Ids(cpId) })),
  ...PCT_005_CP_IDS.map(cpId => ({ packageId: "PCT-005", cpId, ids: pct005Ids(cpId) })),
  ...PCT_006_CP_IDS.map(cpId => ({ packageId: "PCT-006", cpId, ids: pct006Ids(cpId) })),
  ...PCT_007_CP_IDS.map(cpId => ({ packageId: "PCT-007", cpId, ids: pct007Ids(cpId) })),
];

// Spread each checkpoint across the cycle in proportion to its template count.
export const percentageDeck = groups.flatMap(({ packageId, cpId, ids }) => {
  const eligible = ids.filter(id => isQlLocalized(packageId, id, "hi") && isQlLocalized(packageId, id, "pa"));
  return eligible.map((qlId, index) => ({
    packageId, cpId, qlId, coverageId: packageId + "/" + qlId,
    position: index / eligible.length,
  }));
}).sort((a, b) => a.position - b.position || a.cpId.localeCompare(b.cpId) || a.packageId.localeCompare(b.packageId));

if (!percentageDeck.length || new Set(percentageDeck.map(slot => slot.coverageId)).size !== percentageDeck.length)
  throw new Error("Empty or ambiguous Percentage coverage deck");

export function percentageWindow(start: number, count: number) {
  if (!Number.isSafeInteger(start) || start < 0 || !Number.isInteger(count) || count < 0 || count > 50 ||
      !Number.isSafeInteger(start + count)) throw new Error("Invalid Percentage coverage window");
  const total = percentageDeck.length;
  const end = start + count;
  return {
    slots: Array.from({ length: count }, (_, i) => percentageDeck[(start + i) % total]!),
    progress: { start, end, total, covered: end ? (end - 1) % total + 1 : 0, cycle: Math.max(1, Math.ceil(end / total)) },
  };
}
