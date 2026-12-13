/** Question Studio source for CAE-001: the exam-v2 runtime. */

import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "../../../../../question-studio/engine-types.ts";
import { vxStudioBatch, type VxStudioChapter } from "../../../../shared/verbal-exam-v2/question-studio.ts";
import { CAE_V2_CHAPTER, CAE_V2_CP_IDS, CAE_V2_CP_TITLES, CAE_V2_FORMS } from "./cae-v2-render.ts";

export const CAE_001_EXAM_V2_AUTHORITY = "CAE_001_EXAM_V2" as const;

/** CAE-QL-00n is the question type of checkpoint CAE-CP-00n. */
const qlOf = (cpId: string) => cpId.replace("CAE-CP-", "CAE-QL-");

export const CAE_EXAM_V2_STUDIO: VxStudioChapter = {
  chapter: CAE_V2_CHAPTER,
  packageId: "CAE-001",
  subject: "Reasoning",
  topic: "Cause and Effect",
  subtopic: "Cause and Effect",
  integrationAuthority: CAE_001_EXAM_V2_AUTHORITY,
  cpTitles: CAE_V2_CP_TITLES,
  resolveSelector(selector) {
    if (selector === "CAE-001") return "ALL";
    const cpId = selector.replace("CAE-QL-", "CAE-CP-");
    return (CAE_V2_CP_IDS as readonly string[]).includes(cpId) ? cpId : undefined;
  },
  resolveForm(selector) {
    const form = CAE_V2_FORMS.find((entry) => entry.id === selector);
    return form ? { formId: form.id } : undefined;
  },
  itemFields: (built) => ({ qlId: qlOf(built.cp) }),
};

export function generateCaeExamV2Batch(request: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  return vxStudioBatch(CAE_EXAM_V2_STUDIO, request);
}
