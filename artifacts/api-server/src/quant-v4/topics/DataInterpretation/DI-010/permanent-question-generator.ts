import { hashSeed } from "../DI-001/exact";
import { buildDi010Stimulus } from "./frequency-polygon-state";
import { DI010_DIFFICULTY_BY_TASK, buildDi010Options } from "./frequency-polygon-set";
import { buildDi010DraftsV4, type Di010Draft } from "./task-builders-v4";
import type { Di010ExamProfile, Di010Language, Di010Question, Di010TaskKind } from "./types";

const MAX_PERMANENT_TASK_ATTEMPTS = 128;

function normalizeDraft(draft: Di010Draft): Di010Draft {
  return { ...draft, difficulty: DI010_DIFFICULTY_BY_TASK[draft.kind] };
}

/**
 * Builds one question of the requested kind. Some kinds need data that only
 * some seeds give (an exact percentage, or a total that divides evenly), so a
 * seed that cannot carry the kind is replaced by a fixed sequence of derived
 * seeds. The source seed alone fixes the data, so every language agrees.
 */
export function generateDi010PermanentQuestion(input: { seed: string; examProfile: Di010ExamProfile; taskKind: Di010TaskKind; language?: Di010Language }) {
  const requestedSeed = input.seed.trim();
  if (!requestedSeed) throw new Error("DI-010 permanent generation requires a non-empty seed.");
  const language = input.language ?? "en";
  const tier = input.examProfile === "SSC_CGL_TIER_II" ? "TIER_II" : "TIER_I";

  for (let attempt = 0; attempt < MAX_PERMANENT_TASK_ATTEMPTS; attempt += 1) {
    const sourceSeed = attempt === 0 ? requestedSeed : `${requestedSeed}:PERM:${input.taskKind}:${attempt}`;
    const stimulus = buildDi010Stimulus(sourceSeed, input.examProfile, language);
    const draft = buildDi010DraftsV4(sourceSeed, stimulus, tier).map(normalizeDraft).find((item) => item.kind === input.taskKind);
    if (!draft) continue;

    const built = buildDi010Options(`${sourceSeed}:${input.examProfile}:${draft.kind}`, draft.answer, draft.candidates);
    const setId = `DI-010-${input.examProfile}-${hashSeed(`${sourceSeed}:${input.examProfile}`).toString(16).padStart(8, "0")}`;
    const question: Di010Question = {
      questionId: `${setId}-PERM-${draft.kind}`,
      setId,
      kind: draft.kind,
      difficulty: draft.difficulty,
      stem: draft.stem,
      options: built.options,
      optionMetadata: built.optionMetadata,
      correctIndex: built.correctIndex,
      answer: draft.answer,
      explanation: draft.explanation,
      evidence: draft.evidence,
    };
    return {
      packageId: "DI-010" as const,
      seed: requestedSeed,
      sourceSeed,
      generationAttempt: attempt,
      examProfile: input.examProfile,
      language,
      stimulus,
      question,
      traceability: {
        representation: "FREQUENCY_POLYGON" as const,
        questionLogicVersion: "DI-010-QUESTION-LOGIC-V4" as const,
        setContractVersion: "DI-010-SET-CONTRACT-P2" as const,
        presentationAuthority: "DATA_INTERPRETATION_SHARED_VISUALS" as const,
        permanentTaskMaterialization: "DETERMINISTIC_RETRY_IF_REQUIRED" as const,
        questionStudioDiscoverable: false as const,
        questionBankStatus: "NOT_STORED" as const,
        testEligibility: "INELIGIBLE" as const,
        publiclyPublishable: false as const,
        automaticStudentPublication: false as const,
      },
    };
  }

  throw new Error(`DI-010 could not construct permanent task ${input.taskKind} within ${MAX_PERMANENT_TASK_ATTEMPTS} deterministic attempts.`);
}
