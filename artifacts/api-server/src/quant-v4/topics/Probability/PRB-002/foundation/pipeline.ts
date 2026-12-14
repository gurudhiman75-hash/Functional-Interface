import { runBankingMainsProbabilityChallenge } from "../../banking-mains-challenge-runtime";
import { runProbabilityPackagePipeline } from "../../shared/pipeline";
import {
  buildProbabilityMockPolicy,
} from "../../shared/exam-readiness-remodeler";
import type {
  ProbabilityGenerationInput,
  ProbabilityQuestion,
} from "../../shared/types";
import { PRB_002_LIBRARIES } from "./library";

export const PRB_002_PACKAGE_ID = "PRB-002" as const;
export const PRB_002_CP_IDS = ["PRB-CP-006", "PRB-CP-007", "PRB-CP-008", "PRB-CP-009"] as const;
export type Prb002CanonicalProblemId = (typeof PRB_002_CP_IDS)[number];

export function getPrb002ActiveCanonicalProblemIds(): readonly Prb002CanonicalProblemId[] {
  return PRB_002_CP_IDS;
}

export function listPrb002QuestionEntries() {
  return PRB_002_LIBRARIES.registry.map((entry) => ({ ...entry }));
}


function applyExamReadinessRemediation(question: ProbabilityQuestion): ProbabilityQuestion {
  const entry = PRB_002_LIBRARIES.registry.find((item) => item.qlId === question.questionLanguageId);
  if (!entry) throw new Error(`Missing PRB-002 registry entry ${question.questionLanguageId}`);

  const mockPolicy = buildProbabilityMockPolicy(entry);

  return {
    ...question,
    difficultyAssessment: mockPolicy.effectiveDifficulty === question.difficultyBand
      ? question.difficultyAssessment
      : {
          ...question.difficultyAssessment,
          reason: `${question.difficultyAssessment.reason} Effective mock tier: ${mockPolicy.effectiveDifficulty}; the registry label is retained for compatibility.`,
        },
    parameters: {
      ...question.parameters,
      mockPolicy,
      reviewStatus: "APPROVED_EDITORIAL_ENGLISH",
      questionBankStatus: "WRITABLE",
      testEligibility: mockPolicy.eligible ? "ELIGIBLE_WITH_FAMILY_LIMIT" : "LEARNING_ONLY",
    },
    traceability: {
      ...question.traceability,
      mockPolicy,
      reviewStatus: "APPROVED_EDITORIAL_ENGLISH",
      questionBankStatus: "WRITABLE",
      testEligibility: mockPolicy.eligible ? "ELIGIBLE_WITH_FAMILY_LIMIT" : "LEARNING_ONLY",
      effectiveDifficulty: mockPolicy.effectiveDifficulty,
      academicRemediationVersion: "PRB-EXAM-READINESS-V7",
      freezeStatus: "ENGLISH_MOCK_READY",
    },
  };
}

export function runPrb002Pipeline(
  cpId: Prb002CanonicalProblemId = PRB_002_CP_IDS[0],
  input: ProbabilityGenerationInput = {},
): ProbabilityQuestion {
  const requestedDifficulty = input.difficultyBand ?? input.difficulty;
  const useBankingMainsChallengePool =
    input.examProfile === "BANKING_MAINS" &&
    requestedDifficulty === "Hard" &&
    !input.questionLanguageId;

  if (useBankingMainsChallengePool) {
    return runBankingMainsProbabilityChallenge(input.seed);
  }

  return applyExamReadinessRemediation(
    runProbabilityPackagePipeline(PRB_002_LIBRARIES, cpId, input),
  );
}
