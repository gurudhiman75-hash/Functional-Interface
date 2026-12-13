import { SAP_CP013_ID, SAP_CP013_QLS } from "./exam-gap/sap-cp013-exam-gap-v1";
import { getQuantV4OptionCount } from "../../../../common/exam-profile";
import {
  SAP_QUESTION_STUDIO_QLS,
  runSapQuestionStudioPipeline,
  type SapSelectableCpId as SapQuestionStudioCpId,
  type SapQuestionStudioDifficulty,
  type SapQuestionStudioQlDescriptor as FrozenDescriptor,
  type SapQuestionStudioQlId,
} from "./question-studio-adapter";

export type SapBankingSpeedExamProfile = "BANKING_PRELIMS" | "BANKING_MAINS";

export type SapBankingDescriptor = Omit<FrozenDescriptor, "checkpointId"> & {
  checkpointId: SapQuestionStudioCpId;
};
const speedDescriptors: readonly SapBankingDescriptor[] = [
  ...SAP_QUESTION_STUDIO_QLS,
  ...SAP_CP013_QLS.filter(
    (entry) => entry.mode.startsWith("BANK_APPROX_") || entry.mode === "RECIPROCAL_PERCENT",
  ).map((entry) => ({
    qlId: entry.qlId,
    title: entry.title,
    checkpointId: SAP_CP013_ID,
    sourceIdentity: entry.mode,
    defaultWeight: 1,
    specialist: false,
  })),
];

type DifficultyMix = Readonly<Record<SapQuestionStudioDifficulty, number>>;

export interface SapBankingSpeedProfileConfig {
  readonly id: SapBankingSpeedExamProfile;
  readonly label: string;
  readonly optionCount: 5;
  readonly eligibleCpIds: readonly SapQuestionStudioCpId[];
  readonly approximationCpIds: readonly SapQuestionStudioCpId[];
  readonly specialistAllowed: boolean;
  readonly targetApproximationShare: number;
  readonly difficultyMix: DifficultyMix;
  readonly targetSolveSeconds: Readonly<Record<SapQuestionStudioDifficulty, number>>;
}

function bankingOptionCount(profile: SapBankingSpeedExamProfile): 5 {
  const count = getQuantV4OptionCount(profile);
  if (count !== 5) throw new Error("Banking Speed Maths requires five choices.");
  return count;
}

const EXACT_CP_IDS = [
  "SAP-CP-001",
  "SAP-CP-002",
  "SAP-CP-003",
  "SAP-CP-004",
  "SAP-CP-005",
  "SAP-CP-006",
] as const satisfies readonly SapQuestionStudioCpId[];

const APPROXIMATION_CP_IDS = [
  "SAP-CP-007",
  "SAP-CP-008",
  "SAP-CP-009",
  "SAP-CP-010",
  "SAP-CP-011",
  "SAP-CP-012",
  SAP_CP013_ID,
] as const satisfies readonly SapQuestionStudioCpId[];

const PRELIMS_CP_IDS = [
  "SAP-CP-001",
  "SAP-CP-002",
  "SAP-CP-003",
  "SAP-CP-004",
  "SAP-CP-006",
  "SAP-CP-007",
  "SAP-CP-008",
  "SAP-CP-009",
  "SAP-CP-010",
  "SAP-CP-011",
  SAP_CP013_ID,
] as const satisfies readonly SapQuestionStudioCpId[];

export const SAP_BANKING_SPEED_PROFILES: Readonly<Record<SapBankingSpeedExamProfile, SapBankingSpeedProfileConfig>> = Object.freeze({
  BANKING_PRELIMS: Object.freeze({
    id: "BANKING_PRELIMS",
    label: "Banking Prelims — Speed Maths",
    optionCount: bankingOptionCount("BANKING_PRELIMS"),
    eligibleCpIds: PRELIMS_CP_IDS,
    approximationCpIds: APPROXIMATION_CP_IDS.filter((cpId) => PRELIMS_CP_IDS.includes(cpId as (typeof PRELIMS_CP_IDS)[number])),
    specialistAllowed: false,
    targetApproximationShare: 0.5,
    difficultyMix: Object.freeze({ Easy: 0.45, Medium: 0.45, Hard: 0.1 }),
    targetSolveSeconds: Object.freeze({ Easy: 25, Medium: 40, Hard: 55 }),
  }),
  BANKING_MAINS: Object.freeze({
    id: "BANKING_MAINS",
    label: "Banking Mains — Speed Maths",
    optionCount: bankingOptionCount("BANKING_MAINS"),
    eligibleCpIds: Object.freeze([...EXACT_CP_IDS, ...APPROXIMATION_CP_IDS]),
    approximationCpIds: APPROXIMATION_CP_IDS,
    specialistAllowed: true,
    targetApproximationShare: 0.6,
    difficultyMix: Object.freeze({ Easy: 0.15, Medium: 0.55, Hard: 0.3 }),
    targetSolveSeconds: Object.freeze({ Easy: 35, Medium: 55, Hard: 80 }),
  }),
});

export interface SapBankingSpeedGenerationInput {
  readonly seed?: string;
  readonly examProfile?: SapBankingSpeedExamProfile;
  readonly difficulty?: SapQuestionStudioDifficulty;
  readonly questionLanguageId?: SapQuestionStudioQlId;
}

function hashText(text: string): number {
  let hash = 2166136261 >>> 0;
  for (const character of text) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}

function unitInterval(seed: string, salt: string): number {
  return hashText(`${seed}:${salt}`) / 0x100000000;
}

function chooseDifficulty(seed: string, mix: DifficultyMix): SapQuestionStudioDifficulty {
  const roll = unitInterval(seed, "difficulty");
  if (roll < mix.Easy) return "Easy";
  if (roll < mix.Easy + mix.Medium) return "Medium";
  return "Hard";
}

function effectiveWeight(descriptor: SapBankingDescriptor): number {
  if (!Number.isFinite(descriptor.defaultWeight) || descriptor.defaultWeight <= 0) return 0;
  return descriptor.defaultWeight;
}

function weightedPick(
  seed: string,
  salt: string,
  descriptors: readonly SapBankingDescriptor[],
): SapBankingDescriptor {
  const weighted = descriptors
    .map((descriptor) => ({ descriptor, weight: effectiveWeight(descriptor) }))
    .filter((entry) => entry.weight > 0);
  if (!weighted.length) throw new Error(`SAP Banking Speed profile has no eligible weighted QLs for ${salt}.`);
  const total = weighted.reduce((sum, entry) => sum + entry.weight, 0);
  let cursor = unitInterval(seed, salt) * total;
  for (const entry of weighted) {
    cursor -= entry.weight;
    if (cursor < 0) return entry.descriptor;
  }
  return weighted[weighted.length - 1]!.descriptor;
}

function isApproximationCp(cpId: SapQuestionStudioCpId): boolean {
  return APPROXIMATION_CP_IDS.includes(cpId as (typeof APPROXIMATION_CP_IDS)[number]);
}

export function listSapBankingSpeedEligibleQls(
  profileId: SapBankingSpeedExamProfile,
): readonly SapBankingDescriptor[] {
  const profile = SAP_BANKING_SPEED_PROFILES[profileId];
  return Object.freeze(
    speedDescriptors.filter((descriptor) => {
      if (!profile.eligibleCpIds.includes(descriptor.checkpointId)) return false;
      if (!profile.specialistAllowed && descriptor.specialist) return false;
      return effectiveWeight(descriptor) > 0;
    }),
  );
}

function explicitDescriptor(
  profile: SapBankingSpeedProfileConfig,
  explicitQl: SapQuestionStudioQlId,
): SapBankingDescriptor {
  const descriptor = listSapBankingSpeedEligibleQls(profile.id).find((entry) => entry.qlId === explicitQl);
  if (!descriptor) {
    throw new Error(`${explicitQl} is not eligible for ${profile.id} Banking Speed Maths.`);
  }
  return descriptor;
}

function candidatePoolForSeed(
  seed: string,
  profile: SapBankingSpeedProfileConfig,
): Readonly<{ approximationRequested: boolean; descriptors: readonly SapBankingDescriptor[] }> {
  const eligible = listSapBankingSpeedEligibleQls(profile.id);
  const approximationRequested = unitInterval(seed, "exact-vs-approximation") < profile.targetApproximationShare;
  const preferred = eligible.filter((descriptor) => isApproximationCp(descriptor.checkpointId) === approximationRequested);
  return Object.freeze({
    approximationRequested,
    descriptors: Object.freeze(preferred.length ? preferred : [...eligible]),
  });
}

function normalizeDifficulty(value: unknown): SapQuestionStudioDifficulty {
  const normalized = String(value ?? "Medium").toLowerCase();
  if (normalized === "easy") return "Easy";
  if (normalized === "hard") return "Hard";
  return "Medium";
}

function deliverFiveBankingOptions(source: any) {
  const sourceOptions = Array.isArray(source.options) ? source.options.map(String) : [];
  const sourceCorrectIndex = Number(source.correctIndex);
  if (sourceOptions.length !== 4) {
    throw new Error(`SAP Banking Speed adapter expected the frozen four-option SAP source, found ${sourceOptions.length}.`);
  }
  if (!Number.isInteger(sourceCorrectIndex) || sourceCorrectIndex < 0 || sourceCorrectIndex >= sourceOptions.length) {
    throw new Error(`SAP Banking Speed adapter received invalid source correctIndex ${source.correctIndex}.`);
  }
  if (sourceOptions.some((option: string) => option.trim().toLowerCase() === "none of these")) {
    throw new Error("SAP Banking Speed source already contains a None of these option.");
  }

  const options = Object.freeze([...sourceOptions, "None of these"]);
  return Object.freeze({
    options,
    correctIndex: sourceCorrectIndex,
    optionCount: 5 as const,
    bankingOptionAnalysis: Object.freeze([
      ...sourceOptions.map((option: string, index: number) => Object.freeze({
        option,
        isCorrect: index === sourceCorrectIndex,
        source: "FROZEN_SAP_OPTION" as const,
      })),
      Object.freeze({
        option: "None of these",
        isCorrect: false,
        source: "BANKING_DELIVERY_ADAPTER" as const,
        misconceptionId: "NONE_OF_THESE_KNOWN_FALSE",
        analysis: "The computed answer is already present among options A-D, so 'None of these' is not correct.",
      }),
    ]),
  });
}

export function generateSapBankingSpeedQuestion(input: SapBankingSpeedGenerationInput = {}) {
  const examProfile = input.examProfile ?? "BANKING_PRELIMS";
  const profile = SAP_BANKING_SPEED_PROFILES[examProfile];
  const seed = input.seed ?? `SAP-BANKING-SPEED:${examProfile}:DEFAULT`;
  const requestedDifficulty = input.difficulty ?? (input.questionLanguageId ? undefined : chooseDifficulty(seed, profile.difficultyMix));

  let source: any;
  let descriptor: SapBankingDescriptor | undefined;
  let lastError: unknown;

  if (input.questionLanguageId) {
    descriptor = explicitDescriptor(profile, input.questionLanguageId);
    try {
      source = runSapQuestionStudioPipeline(descriptor.checkpointId, {
        language: "en",
        questionLanguageId: descriptor.qlId,
        difficulty: requestedDifficulty,
        seed: `${seed}:source:0`,
      });
    } catch (error) {
      lastError = error;
    }
  } else {
    const pool = candidatePoolForSeed(seed, profile);
    const remaining = [...pool.descriptors];
    let attempt = 0;
    while (remaining.length) {
      descriptor = weightedPick(
        seed,
        `${pool.approximationRequested ? "approximation-pool" : "exact-pool"}:difficulty-compatible:${attempt}`,
        remaining,
      );
      const chosenIndex = remaining.findIndex((entry) => entry.qlId === descriptor!.qlId);
      if (chosenIndex >= 0) remaining.splice(chosenIndex, 1);
      try {
        source = runSapQuestionStudioPipeline(descriptor.checkpointId, {
          language: "en",
          questionLanguageId: descriptor.qlId,
          difficulty: requestedDifficulty,
          seed: `${seed}:source:${attempt}`,
        });
        break;
      } catch (error) {
        lastError = error;
        attempt += 1;
      }
    }
  }

  if (!source || !descriptor) {
    throw lastError instanceof Error
      ? lastError
      : new Error(`Unable to generate ${requestedDifficulty ?? "requested"} SAP Banking Speed question for ${examProfile}.`);
  }

  const delivered = deliverFiveBankingOptions(source);
  const difficulty = normalizeDifficulty(source.difficultyBand ?? source.difficulty);
  const approximationContract = isApproximationCp(descriptor.checkpointId)
    ? "CERTIFIED_APPROXIMATION_ONLY"
    : "EXACT_RESULT_REQUIRED";

  return Object.freeze({
    ...source,
    options: delivered.options,
    correctIndex: delivered.correctIndex,
    optionCount: delivered.optionCount,
    examProfile,
    bankingSpeedProfile: Object.freeze({
      version: "SAP_BANKING_SPEED_PROFILE_V1",
      label: profile.label,
      targetSolveSeconds: profile.targetSolveSeconds[difficulty],
      approximationContract,
      sourceCheckpointId: descriptor.checkpointId,
      sourceQlId: descriptor.qlId,
      sourceSpecialist: descriptor.specialist,
      fifthOptionPolicy: "KNOWN_FALSE_NONE_OF_THESE",
    }),
    bankingOptionAnalysis: delivered.bankingOptionAnalysis,
    reviewStatus: "BANKING_SPEED_PROFILE_REVIEW_ONLY",
    questionBankStatus: "NOT_STORED",
    testEligibility: "INELIGIBLE",
    publiclyPublishable: false,
    traceability: Object.freeze({
      ...(source.traceability ?? {}),
      deliveryProfile: "SAP_BANKING_SPEED_PROFILE_V1",
      examProfile,
      sourceCheckpointId: descriptor.checkpointId,
      sourceQlId: descriptor.qlId,
      sourceLifecyclePreserved: true,
      reviewStatus: "BANKING_SPEED_PROFILE_REVIEW_ONLY",
      questionStudioDiscoverable: false,
      questionBankStatus: "NOT_STORED",
      testEligibility: "INELIGIBLE",
      publiclyPublishable: false,
    }),
  });
}
