import { runAvg001Cp001LocalizationPilot } from "./cp001-localization-quality-runtime";
import { runAvg001Cp002LocalizationPilot } from "./cp002-localization-quality-runtime";
import { runAvg001Cp003LocalizationPilot } from "./cp003-localization-quality-runtime";
import { runAvg001Cp004LocalizationPilot } from "./cp004-localization-quality-runtime";
import { runAvg001Cp005LocalizationPilot } from "./cp005-localization-quality-runtime";
import { runAvg001Cp006LocalizationPilot } from "./cp006-localization-quality-runtime";
import { getAvg001QuestionEntry } from "./library";
import { formatIndianNumber } from "./presentation-quality-v2";
import { runAvg001EditorialV2Pipeline } from "./editorial-v2-release";
import type { Avg001QuestionPackage, Avg001ValidationCheck } from "./types";

export type Avg001ReleasedLocalizedLanguage = "hi" | "pa";

export const AVG_001_LOCALIZED_RELEASE = Object.freeze({
  packageId: "AVG-001",
  status: "FROZEN",
  editorialStatus: "APPROVED",
  publiclyPublishable: true,
  questionStudioRelease: true,
  cpCount: 6,
  qlCountPerLanguage: 425,
  solveModeCount: 45,
  approvedBy: "ExamTree product owner",
  approvedAt: "2026-07-29",
  releases: Object.freeze({
    hi: Object.freeze({ releaseId: "AVG-001-HI-v1", language: "hi" as const }),
    pa: Object.freeze({ releaseId: "AVG-001-PA-v1", language: "pa" as const }),
  }),
  approvalScope:
    "Complete Hindi and Punjabi learner-facing stems and explanations across all six Average canonical problems, preserving English mathematical authority",
});

function runnerFor(cpId: string) {
  if (cpId === "AVG-CP-001") return runAvg001Cp001LocalizationPilot;
  if (cpId === "AVG-CP-002") return runAvg001Cp002LocalizationPilot;
  if (cpId === "AVG-CP-003") return runAvg001Cp003LocalizationPilot;
  if (cpId === "AVG-CP-004") return runAvg001Cp004LocalizationPilot;
  if (cpId === "AVG-CP-005") return runAvg001Cp005LocalizationPilot;
  if (cpId === "AVG-CP-006") return runAvg001Cp006LocalizationPilot;
  throw new Error(`No AVG-001 localized runtime exists for ${cpId}`);
}

function localizedReleaseValidation(pkg: Avg001QuestionPackage) {
  const checks: Avg001ValidationCheck[] = pkg.validation.checks.filter(
    (check) =>
      check.name !== "maturity" &&
      check.name !== "release-approval" &&
      check.name !== "localized-release-approval",
  );
  const release = AVG_001_LOCALIZED_RELEASE.releases[pkg.language as Avg001ReleasedLocalizedLanguage];
  checks.push({
    name: "localized-release-approval",
    passed:
      Boolean(release) &&
      pkg.validation.valid &&
      pkg.explanation.lines.length === 4 &&
      pkg.options.length === 4 &&
      new Set(pkg.options).size === 4 &&
      pkg.options[pkg.correctIndex] === pkg.answer,
    message: `${release?.releaseId ?? "AVG-001 localized release"} approves the validated learner presentation for Question Studio publication`,
  });
  return { valid: checks.every((check) => check.passed), checks };
}

/**
 * The localized runtimes can emit rupee amounts without grouping ("₹390000") next to
 * grouped distractors ("₹3,90,000"). Group every bare amount of four or more digits so
 * the correct option is not distinguishable by formatting and the stem matches English.
 */
export function groupBareRupeeAmounts(text: string): string {
  return text.replace(/₹(\d{4,})(\.\d+)?(?!\d|,\d)/g, (_match, integer: string, decimal = "") =>
    `₹${formatIndianNumber(integer)}${decimal}`);
}

export function applyAvg001LocalizedRelease(
  pkg: Avg001QuestionPackage,
): Avg001QuestionPackage {
  if (pkg.language !== "hi" && pkg.language !== "pa") {
    throw new Error(`AVG-001 localized release supports Hindi or Punjabi only; received ${pkg.language}`);
  }
  if (!pkg.validation.valid || pkg.validation.checks.some((check) => !check.passed)) {
    const failures = pkg.validation.checks
      .filter((check) => !check.passed)
      .map((check) => `${check.name}: ${check.message}`)
      .join("; ");
    throw new Error(`${pkg.questionLanguageId}:${pkg.language}: localized candidate is not releasable [${failures}]`);
  }

  const release = AVG_001_LOCALIZED_RELEASE.releases[pkg.language];
  const grouped: Avg001QuestionPackage = {
    ...pkg,
    stem: groupBareRupeeAmounts(pkg.stem),
    options: pkg.options.map(groupBareRupeeAmounts),
    answer: groupBareRupeeAmounts(pkg.answer),
    explanation: { ...pkg.explanation, lines: pkg.explanation.lines.map(groupBareRupeeAmounts) },
  };
  const validation = localizedReleaseValidation(grouped);
  return {
    ...grouped,
    maturity: "FROZEN",
    publiclyPublishable: true,
    validation,
    traceability: {
      ...pkg.traceability,
      releaseId: release.releaseId,
      releaseStatus: AVG_001_LOCALIZED_RELEASE.status,
      editorialStatus: AVG_001_LOCALIZED_RELEASE.editorialStatus,
      approvedLanguage: release.language,
      approvedBy: AVG_001_LOCALIZED_RELEASE.approvedBy,
      approvedAt: AVG_001_LOCALIZED_RELEASE.approvedAt,
      publiclyPublishable: AVG_001_LOCALIZED_RELEASE.publiclyPublishable,
      questionStudioRelease: AVG_001_LOCALIZED_RELEASE.questionStudioRelease,
      mathematicalAuthorityLanguage: "en",
    },
  };
}

export function runAvg001LocalizedRelease(input: {
  questionLanguageId: string;
  seed?: string;
  language: Avg001ReleasedLocalizedLanguage;
}): Avg001QuestionPackage {
  const entry = getAvg001QuestionEntry(input.questionLanguageId);
  const seed = input.seed ?? `avg-001-localized-release:${input.language}:${input.questionLanguageId}`;
  const localized = runnerFor(entry.cpId)({
    questionLanguageId: input.questionLanguageId,
    seed,
    language: input.language,
  });
  return applyAvg001LocalizedRelease(adoptEnglishOptionFormatting(localized, input.questionLanguageId, seed));
}

const digitsOf = (value: string) => value.replace(/[^\d.-]/g, "");

/**
 * Localized runtimes build options from the base English package, before the English
 * editorial pass adds the rupee sign and Indian grouping. When the two option sets hold
 * exactly the same numbers in the same order, show the learner the English-formatted
 * options so hi/pa never differ from the approved English presentation.
 */
function adoptEnglishOptionFormatting(
  localized: Avg001QuestionPackage,
  questionLanguageId: string,
  seed: string,
): Avg001QuestionPackage {
  try {
    const english = runAvg001EditorialV2Pipeline({ questionLanguageId, seed, language: "en" });
    const same =
      english.options.length === localized.options.length &&
      english.correctIndex === localized.correctIndex &&
      english.options.every((option, index) => digitsOf(option) === digitsOf(localized.options[index]!));
    if (!same) return localized;
    return { ...localized, options: [...english.options], answer: english.options[english.correctIndex]! };
  } catch {
    return localized;
  }
}
