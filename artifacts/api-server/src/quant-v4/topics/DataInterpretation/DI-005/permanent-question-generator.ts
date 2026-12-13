/**
 * DI-005 main pie question (DI-CP-005): one pie with one sector's percentage left out.
 * Questions are written natively in English, Hindi and Punjabi; the same seed gives the
 * same pie, the same numbers and the same answer position in every language.
 */
import type { PieLang } from "./pie-language-v1";
import { buildPieData, buildPieQuestion, pieStimulus } from "./pie-native-v1";
import type { Di005V2ExamProfile, Di005V2TaskKind, Di005V2ValidationCheck } from "./pie-v2-types";

const MAX_TASK_SEARCH_ATTEMPTS = 256;

export function generateDi005PermanentQuestion(input: {
  seed: string;
  examProfile: Di005V2ExamProfile;
  taskKind: Di005V2TaskKind;
  language?: PieLang;
}) {
  const seed = input.seed.trim();
  if (!seed) throw new Error("DI-005 permanent generation requires a non-empty seed.");
  const lang = input.language ?? "en";
  const optionCount = input.examProfile === "SSC_CGL_TIER_I" ? 4 : 5;

  for (let attempt = 0; attempt < MAX_TASK_SEARCH_ATTEMPTS; attempt += 1) {
    const sourceSeed = `${seed}:PERM:${input.taskKind}:${attempt}`;
    const data = buildPieData(sourceSeed, true);
    let question;
    try {
      question = buildPieQuestion({
        kind: input.taskKind, data, lang, seed: `${sourceSeed}:${input.examProfile}`, optionCount,
        setId: `DI-005-PIE-${input.examProfile}-${sourceSeed}`, questionId: `DI-005-PIE:${sourceSeed}:${input.taskKind}`,
      });
    } catch {
      continue;
    }
    if (!question) continue;
    const stimulus = pieStimulus(data, lang);
    const hidden = data.hidden;
    const usesHidden = Object.values(question.evidence).some((v) => v === hidden) || input.taskKind === "MISSING_SECTOR_PERCENT";
    const checks: Di005V2ValidationCheck[] = [
      { id: "SHARES_SUM_TO_100", passed: data.shares.reduce((a, b) => a + b, 0) === 100, message: "The five shares add up to 100%." },
      { id: "ONE_HIDDEN_SECTOR", passed: stimulus.slices.filter((s) => s.displayPercent === "?").length === 1, message: "Exactly one sector percentage is left out." },
      { id: "WHOLE_COUNTS", passed: data.shares.every((p) => Number.isInteger((data.total * p) / 100)), message: "Every sector count is a whole number." },
      { id: "ANSWER_BINDING", passed: question.options[question.correctIndex] === question.answer, message: "The marked option is the answer." },
      { id: "UNIQUE_OPTIONS", passed: new Set(question.options).size === optionCount, message: `The ${optionCount} options are all different.` },
      { id: "WHOLE_ANSWER", passed: !/\d\.\d/u.test(question.answer), message: "The answer has no decimals." },
      { id: "ANSWER_IN_LAST_STEP", passed: question.explanation.steps.at(-1)!.includes(question.answer), message: "The last step of the explanation states the answer." },
      { id: "HARD_USES_HIDDEN_SECTOR", passed: question.difficulty !== "Hard" || usesHidden, message: "Hard questions need the missing percentage first." },
    ];
    if (checks.some((c) => !c.passed)) continue;

    return {
      packageId: "DI-005" as const,
      requestedSeed: seed,
      sourceSeed,
      examProfile: input.examProfile,
      language: lang,
      stimulus,
      question,
      validation: { valid: true, checks },
      traceability: {
        representation: "PIE" as const,
        questionLogicVersion: "DI-005-QUESTION-LOGIC-V2" as const,
        setContractVersion: "DI-005-SET-CONTRACT-V2" as const,
        presentationAuthority: "DATA_INTERPRETATION_SHARED_VISUALS" as const,
        arithmeticAuthority: "EXACT_INTEGER_RATIONAL" as const,
        sourceFoundation: "DI-005-PIE-NATIVE-V1" as const,
        reviewStatus: "ENGLISH_REVIEW_APPROVED" as const,
        questionStudioDiscoverable: false as const,
        questionBankStatus: "NOT_STORED" as const,
        questionBankWritable: false as const,
        testEligibility: "INELIGIBLE" as const,
        testEligible: false as const,
        mockTestEligible: false as const,
        publiclyPublishable: false as const,
        automaticStudentPublication: false as const,
        productionReleaseAuthorized: false as const,
      },
    };
  }

  throw new Error(`DI-005 permanent generation could not materialize ${input.taskKind} within ${MAX_TASK_SEARCH_ATTEMPTS} deterministic attempts.`);
}
