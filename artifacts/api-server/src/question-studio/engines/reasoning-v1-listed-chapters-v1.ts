import { createHash } from "node:crypto";
/**
 * Reasoning chapters that had working generators but no card in the main
 * Generate & review list: Analogy, Classification, Logic Puzzles, basic Seating,
 * Statement & Assumption, Word & Dictionary Order, Data Sufficiency, Spatial
 * Reasoning, Cubes & Dice and Series. All are review-only here: nothing reaches
 * the bank or students without manual approval.
 */
import { ANA_001_STUDIO_CHAPTER } from "../../reasoning-v1/topics/Analogy/ANA-001/question-studio";
import { CLS_001_STUDIO_CHAPTER } from "../../reasoning-v1/topics/Classification/CLS-001/question-studio";
import {
  generateSeededChapterBatch,
  reviewOnlyPackageFields,
  seededChapterPackage,
} from "../../reasoning-v1/shared/seeded-chapter-batch";
import {
  DSF_EXAM_V2_PACKAGE,
  generateDsfExamV2Batch,
} from "../../reasoning-v1/topics/Data-Sufficiency/DSF-001/exam-v2/question-studio";
import {
  generateLogicPuzzleQuestionStudioBatch,
  listLogicPuzzleQuestionStudioPackages,
} from "../../reasoning-v1/topics/Logic-Puzzles/LP-001/question-studio";
import { generateSeatingQuestionStudioBatchV2 } from "../../reasoning-v1/topics/SeatingArrangement/question-studio-v2";
import {
  previewSer001QuestionStudioReview,
  SER_001_QUESTION_STUDIO_REVIEW_PACKAGE,
} from "../../reasoning-v1/topics/Series/SER-001/SER-CP-007-QUESTION-STUDIO-INTEGRATION/question-studio-review-adapter";
import { SER_CP007_PERMANENT_QL_IDS } from "../../reasoning-v1/topics/Series/SER-001/SER-PERMANENT-QL-REGISTRY";
import { generateStaExamV2Batch, staExamV2Studio } from "../../reasoning-v1/topics/Statement-and-Assumption/STA-001/exam-v2/sta-v2-question-studio";
import { STA_V2_QL_IDS } from "../../reasoning-v1/topics/Statement-and-Assumption/STA-001/exam-v2/sta-v2-render";
import { generateCubesDiceQuestionStudioTestBuilderBatchV1 } from "../../reasoning-v1/foundation/spatial/cubes-dice-question-studio-test-builder-runtime-v1";
import { SPATIAL_QUESTION_STUDIO_PACKAGE_V1 } from "../../reasoning-v1/foundation/spatial/spatial-question-studio-integration-v6";
import { generateSpatialProductionStudioBatchV1 } from "../../reasoning-v1/foundation/spatial/spatial-question-studio-production-v6";
import type {
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioPackageDefinition,
} from "../engine-types";
import { buildCndQuestionBankPayloadV2 } from "../payloads-cubes-dice";
import { ser001InternalQuestionBankPayloadV1 } from "../payloads-series";
import { productionPayloadV5 } from "../payloads-spatial";
import { generateQuestion as generateSharedQuestion } from "../shared-generation-engine";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as lifecycle } from "../standard-lifecycle";

type Row = Record<string, unknown>;
type Source = {
  pkg: QuestionStudioPackageDefinition;
  generate(request: QuestionStudioGenerationRequest): Promise<QuestionStudioGenerationResult> | QuestionStudioGenerationResult;
};

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;
const ql = (prefix: string, first: number, last: number) =>
  Array.from({ length: last - first + 1 }, (_, index) => `${prefix}-QL-${String(first + index).padStart(3, "0")}`);

function card(input: {
  packageId: string;
  chapter: string;
  label: string;
  cpIds: readonly string[];
  qlIds: readonly string[];
  cpTitles?: Record<string, string>;
  difficulties?: readonly string[];
}): QuestionStudioPackageDefinition {
  return {
    engineId: "reasoning-v1",
    packageId: input.packageId,
    subject: "Reasoning Ability",
    topic: input.chapter,
    subtopic: input.chapter,
    label: input.label,
    enabled: true,
    cpIds: [...input.cpIds],
    supportedLanguages: ["en", "hi", "pa"],
    supportedDifficulties: DIFFICULTIES.filter((value) => (input.difficulties ?? DIFFICULTIES).includes(value)),
    difficultyFilterSupported: true,
    mixedDifficultySupported: true,
    runtimeMode: "review-only",
    supportedRuntimeModes: ["review-only"],
    ...reviewOnlyPackageFields,
    metadata: {
      permanentQlIds: [...input.qlIds],
      permanentQlCount: input.qlIds.length,
      ...(input.cpTitles ? { cpTitles: input.cpTitles } : {}),
    },
  };
}

const selectors = (request: QuestionStudioGenerationRequest) =>
  [request.questionLanguageId, request.canonicalProblemId, request.patternId].map(text).filter(Boolean);

/** The QL named by a request, without any language or seed suffix. */
const selectedQl = (request: QuestionStudioGenerationRequest, allowed: readonly string[]) => {
  for (const value of selectors(request)) {
    const match = allowed.find((id) => value === id || value.startsWith(`${id}-`) || value.startsWith(`${id}:`) || value.includes(`:${id}:`));
    if (match) return match;
  }
  return undefined;
};

const difficultyOf = (request: QuestionStudioGenerationRequest) =>
  DIFFICULTIES.find((value) => value === request.difficulty);

function reviewOnly(packageId: string, rows: readonly unknown[], context: unknown = {}): QuestionStudioGenerationResult {
  const gates = { ...lifecycle, packageId, runtimeMode: "review-only", reviewOnly: true };
  const generationContext = { ...(context as Row), ...gates, engineId: "reasoning-v1" };
  return {
    questions: rows.map((row) => {
      const source = row as Row;
      return { ...source, ...gates, stem: text(source.stem) || text(source.text), text: text(source.text) || text(source.stem), generationContext } as QuestionStudioGenerationResult["questions"][number];
    }),
    generationContext,
  };
}

const notEnough = (packageId: string, available: number, requested: number) => Object.assign(
  new Error(`${packageId} has only ${available} different questions for this selection; requested ${requested}`),
  { statusCode: 422, code: "NOT_ENOUGH_DISTINCT_QUESTIONS", details: { requested, available } },
);

const PUZZLE_QLS: Record<string, readonly string[]> = {
  ...Object.fromEntries(Array.from({ length: 11 }, (_, index) =>
    [`LP-${String(index + 1).padStart(3, "0")}`, ql("LP", index * 4 + 1, index * 4 + 4)])),
  "LP-006-PROJECTION": ql("LP", 45, 46),
  "LP-CP04-COUNTERFACTUAL": ql("LP", 47, 47),
};

/** A puzzle set carries several questions on one setup, so sets are cut to the exact count asked for. */
function puzzleSource(source: Row): Source {
  const packageId = String(source.packageId);
  const qlIds = PUZZLE_QLS[packageId];
  if (!qlIds) throw new Error(`Logic Puzzle package ${packageId} has no declared QLs.`);
  const cpIds = Array.isArray(source.cpIds) && source.cpIds.length ? source.cpIds.map(String) : ["LP-CP-012"];
  const title = String(source.label).replace(/^Logic Puzzles — /u, "").replace(/^LP-006 /u, "");
  return {
    pkg: card({
      packageId, chapter: "Logic Puzzles", label: title, cpIds, qlIds,
      cpTitles: { [cpIds[0]!]: title }, difficulties: source.supportedDifficulties as string[],
    }),
    async generate(request) {
      const count = request.count ?? 5;
      const wanted = selectedQl(request, qlIds);
      const rows: Row[] = [];
      const baseSeed = text(request.seed) || String(Date.now());
      let idle = 0;
      for (let round = 0; round < 30 && idle < 4 && rows.length < count; round += 1) {
        const before = rows.length;
        const batch = await generateLogicPuzzleQuestionStudioBatch({
          packageId, language: request.language, seed: `${baseSeed}:set:${round}`,
          count: Math.min(12, Math.max(1, Math.ceil((count - rows.length) / (wanted ? 1 : qlIds.length)))),
          difficulty: request.difficulty === "Mixed" ? undefined : request.difficulty,
        } as never) as { questions: Row[] };
        for (const [position, row] of batch.questions.entries()) {
          const qlId = selectedQl({ questionLanguageId: text(row.questionLanguageId), patternId: text(row.patternId) }, qlIds);
          // Puzzle IDs restart at 001 for every seed, so add the seed to keep each one unique.
          const questionId = `${text(row.questionId)}-${createHash("sha256").update(`${baseSeed}:${round}:${position}`).digest("hex").slice(0, 10)}`;
          if (rows.length === count || !qlId || (wanted && qlId !== wanted)) continue;
          rows.push({ ...row, questionId, qlId, permanentQlId: qlId, canonicalProblemId: cpIds[0], cpId: cpIds[0], subject: "Reasoning Ability", topic: "Logic Puzzles", subtopic: "Logic Puzzles" });
        }
        idle = rows.length === before ? idle + 1 : 0;
      }
      if (rows.length < count) throw notEnough(packageId, rows.length, count);
      return reviewOnly(packageId, rows);
    },
  };
}

const SEATING_QLS = ql("SEA", 1, 9);
const SPATIAL_QLS = SPATIAL_QUESTION_STUDIO_PACKAGE_V1.qlIds.map(String);
const SPATIAL_TITLES = Object.fromEntries(
  (SPATIAL_QUESTION_STUDIO_PACKAGE_V1.qls as ReadonlyArray<{ permanentQlId: string; name: string }>).map((entry) => [entry.permanentQlId, entry.name]),
);
const CUBE_TITLES: Record<string, string> = {
  "SPA-QL-043": "Die face relations from two views",
  "SPA-QL-044": "Cube-net opposite-face relations",
  "SPA-QL-045": "Painted-cube face exposure counts",
  "SPA-QL-046": "Stable unit-cube stack reasoning",
  "SPA-QL-047": "Top, front and right projections",
};
const CUBE_QLS = Object.keys(CUBE_TITLES);
const SERIES_QLS = SER_CP007_PERMANENT_QL_IDS.map(String);

const sources: readonly Source[] = [
  ...[ANA_001_STUDIO_CHAPTER, CLS_001_STUDIO_CHAPTER].map((chapter): Source => ({
    pkg: seededChapterPackage(chapter),
    generate: (request) => generateSeededChapterBatch(chapter, request),
  })),
  ...(listLogicPuzzleQuestionStudioPackages() as unknown as Row[]).map(puzzleSource),
  {
    pkg: card({
      packageId: "SEA-001", chapter: "Seating Arrangement", label: "Linear and circular seating",
      cpIds: ["SEA-CP-001", "SEA-CP-002", "SEA-CP-003", "SEA-CP-004", "SEA-CP-005"], qlIds: SEATING_QLS,
    }),
    async generate(request) {
      const batch = await generateSeatingQuestionStudioBatchV2({ ...request, packageId: "SEA-001" });
      return reviewOnly("SEA-001", batch.questions, batch.generationContext);
    },
  },
  {
    pkg: card({
      packageId: "STA-001", chapter: "Statement & Assumption", label: "Statement & Assumption",
      cpIds: STA_V2_QL_IDS, qlIds: STA_V2_QL_IDS,
      cpTitles: { ...staExamV2Studio("STA-001").cpTitles },
    }),
    generate(request) {
      const batch = generateStaExamV2Batch("STA-001", request);
      return reviewOnly("STA-001", batch.questions, batch.generationContext);
    },
  },
  {
    pkg: card({
      packageId: "WOR-001", chapter: "Word & Dictionary Order", label: "Word & Dictionary Order",
      cpIds: ["WOR-CP-001", "WOR-CP-002", "WOR-CP-004", "WOR-CP-005"], qlIds: [],
    }),
    async generate(request) {
      const batch = await generateSharedQuestion({
        packageId: "WOR-001", language: request.language, count: request.count, seed: request.seed,
        difficulty: request.difficulty === "Mixed" ? undefined : request.difficulty,
        canonicalProblemId: request.canonicalProblemId, patternId: request.patternId,
      }) as { questions: Row[]; generationContext: Row };
      return reviewOnly("WOR-001", batch.questions, batch.generationContext);
    },
  },
  {
    pkg: card({
      packageId: "DSF-001", chapter: "Data Sufficiency", label: "Data Sufficiency",
      // Each selectable group is the source topic the question is built on.
      cpIds: DSF_EXAM_V2_PACKAGE.canonicalProblems.map((entry) => entry.id), qlIds: ["DSF-QL-001", "DSF-QL-002"],
      cpTitles: Object.fromEntries(DSF_EXAM_V2_PACKAGE.canonicalProblems.map((entry) => [entry.id, entry.label])),
    }),
    async generate(request) {
      const batch = await generateDsfExamV2Batch({
        ...request, packageId: "DSF-001", difficulty: request.difficulty === "Mixed" ? undefined : request.difficulty,
      } as never) as unknown as { questions: Row[]; generationContext: Row };
      return reviewOnly("DSF-001", batch.questions, batch.generationContext);
    },
  },
  {
    pkg: card({
      packageId: "SPA-001", chapter: "Spatial Reasoning", label: `Spatial Reasoning · ${SPATIAL_QLS.length} figure types`,
      cpIds: SPATIAL_QLS, qlIds: SPATIAL_QLS, cpTitles: SPATIAL_TITLES,
    }),
    generate(request) {
      const batch = generateSpatialProductionStudioBatchV1({
        language: request.language ?? "en", qlId: selectedQl(request, SPATIAL_QLS), difficulty: difficultyOf(request),
        seed: text(request.seed) || `spa-review:${Date.now()}`, count: request.count ?? 5,
      } as never);
      return reviewOnly("SPA-001", batch.questions.map((question) => {
        const payload = productionPayloadV5(question);
        return { ...payload, canonicalProblemId: payload.qlId };
      }));
    },
  },
  {
    pkg: card({
      packageId: "SPA-001-CND-001-REVIEW", chapter: "Cubes & Dice", label: "Cubes & Dice",
      cpIds: CUBE_QLS, qlIds: CUBE_QLS, cpTitles: CUBE_TITLES,
    }),
    generate(request) {
      const packageId = "SPA-001-CND-001-REVIEW";
      const count = request.count ?? 5;
      const difficulty = difficultyOf(request);
      const qlId = selectedQl(request, CUBE_QLS);
      const seed = text(request.seed) || `cnd-review:${Date.now()}`;
      const rows: Row[] = [];
      // Difficulty comes from the finished figure, so draw until enough match.
      for (let round = 0; round < 30 && rows.length < count; round += 1) {
        const batch = generateCubesDiceQuestionStudioTestBuilderBatchV1({
          language: request.language ?? "en", qlId, seed: `${seed}:${round}`, count: difficulty ? Math.min(50, Math.max(10, count)) : count - rows.length,
        } as never);
        for (const question of batch) {
          if (rows.length === count || (difficulty && question.difficultyBand !== difficulty)) continue;
          const payload = buildCndQuestionBankPayloadV2(question);
          rows.push({ ...payload, canonicalProblemId: payload.qlId });
        }
      }
      if (rows.length < count) throw notEnough(packageId, rows.length, count);
      return reviewOnly(packageId, rows);
    },
  },
  {
    pkg: card({
      packageId: "SER-001", chapter: "Series", label: "Number and letter series",
      cpIds: SERIES_QLS, qlIds: SERIES_QLS,
      cpTitles: Object.fromEntries(((SER_001_QUESTION_STUDIO_REVIEW_PACKAGE as unknown as { qls?: Array<{ qlId: string; title: string }> }).qls ?? []).map((entry) => [entry.qlId, entry.title])),
    }),
    generate(request) {
      const batch = previewSer001QuestionStudioReview({
        language: request.language ?? "en", difficulty: difficultyOf(request), qlId: selectedQl(request, SERIES_QLS),
        count: request.count ?? 5, seed: text(request.seed) || undefined,
      } as never);
      return reviewOnly("SER-001", batch.questions.map((question) => {
        const payload = ser001InternalQuestionBankPayloadV1(question);
        return { ...payload, canonicalProblemId: payload.qlId };
      }));
    },
  },
];

const byPackageId = new Map(sources.map((source) => [source.pkg.packageId, source]));

export const listedReasoningPackages = (): QuestionStudioPackageDefinition[] => sources.map((source) => source.pkg);

export const isListedReasoningRequest = (request: QuestionStudioGenerationRequest) =>
  byPackageId.has(text(request.packageId));

export async function generateListedReasoningBatch(request: QuestionStudioGenerationRequest): Promise<QuestionStudioGenerationResult> {
  return byPackageId.get(text(request.packageId))!.generate(request);
}
