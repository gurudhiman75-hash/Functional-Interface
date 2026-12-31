import districtsRows from "../../knowledge-v1/punjab-gk/pgk-cp026-districts-v2.json";
import sportsRows from "../../knowledge-v1/punjab-gk/pgk-cp025-sports-v2.json";
import festivalsRows from "../../knowledge-v1/punjab-gk/pgk-cp024-festivals-v2.json";
import cultureRows from "../../knowledge-v1/punjab-gk/pgk-cp023-culture-v2.json";
import literatureRows from "../../knowledge-v1/punjab-gk/pgk-cp022-literature-v2.json";
import languageRows from "../../knowledge-v1/punjab-gk/pgk-cp021-language-v2.json";
import censusRows from "../../knowledge-v1/punjab-gk/pgk-cp020-census-v2.json";
import polityRows from "../../knowledge-v1/punjab-gk/pgk-cp019-polity-v2.json";
import partitionRows from "../../knowledge-v1/punjab-gk/pgk-cp018-partition-v2.json";
import reformRows from "../../knowledge-v1/punjab-gk/pgk-cp017-reform-v2.json";
import warsRows from "../../knowledge-v1/punjab-gk/pgk-cp016-wars-v2.json";
import ranjitRows from "../../knowledge-v1/punjab-gk/pgk-cp015-ranjit-v2.json";
import mislRows from "../../knowledge-v1/punjab-gk/pgk-cp014-misls-v2.json";
import bandaRows from "../../knowledge-v1/punjab-gk/pgk-cp013-banda-v2.json";
import guruRows from "../../knowledge-v1/punjab-gk/pgk-cp012-gurus-v2.json";
import irrigationRows from "../../knowledge-v1/punjab-gk/pgk-cp005-irrigation-v2.json";
import climateRows from "../../knowledge-v1/punjab-gk/pgk-cp006-climate-v2.json";
import wildlifeRows from "../../knowledge-v1/punjab-gk/pgk-cp007-wildlife-v2.json";
import agricultureRows from "../../knowledge-v1/punjab-gk/pgk-cp008-agriculture-v2.json";
import industryRows from "../../knowledge-v1/punjab-gk/pgk-cp009-industry-v2.json";
import ancientRows from "../../knowledge-v1/punjab-gk/pgk-cp010-ancient-v2.json";
import medievalRows from "../../knowledge-v1/punjab-gk/pgk-cp011-medieval-v2.json";
import riverRows from "../../knowledge-v1/punjab-gk/pgk-cp004-rivers-v2.json";
import regionRows from "../../knowledge-v1/punjab-gk/pgk-cp003-regions-v2.json";
import administrationRows from "../../knowledge-v1/punjab-gk/pgk-cp002-administration-v2.json";
import profileRows from "../../knowledge-v1/punjab-gk/pgk-cp001-profile-v2.json";
import {
  isPgkExtensionQuestionId,
  pgkExtensionCandidates,
  pgkRiverGapQl,
  pgkWildlifeGapQl,
  pgkAgricultureGapQl,
  pgkAncientGapQl,
  pgkMedievalGapQl,
  pgkReformExtensionQl,
  pgkLanguageLiteratureQl,
  pgkDistrictsQl,
  pgkFestivalsQl,
  pgkCultureQl,
  pgkPartitionExtensionQl,
  pgkRanjitExtensionQl,
  pgkMislExtensionQl,
  pgkBandaExtensionQl,
  pgkGuruExtensionQl,
  pgkExtensionPayload,
  replayPgkExtensionQuestion,
} from "./knowledge-v1-pgk001-extensions-v1";
import { deterministicShuffle, hashKnowledgeSeed } from "../../knowledge-v1/deterministic";
import {
  generatePgk001LocalizedOverlayCorpusV1,
  type PgkNativeLocaleV1,
} from "../../knowledge-v1/punjab-gk/localization-v1/pgk-all-localized-corpus-v1";
import { applyPgkEditorialV1, PGK_001_ADDED_TOPIC_SOURCE_ID_V1, PGK_001_EDITORIAL_CORRECTIONS_V1 } from "../../knowledge-v1/punjab-gk/pgk-001-editorial-corrections-v1";
import * as cp001 from "../../knowledge-v1/punjab-gk/pgk-001-cp001-review-batch-v1";
import * as cp002 from "../../knowledge-v1/punjab-gk/pgk-001-cp002-review-batch-v3";
import * as cp003 from "../../knowledge-v1/punjab-gk/pgk-001-cp003-review-batch-v2";
import * as cp004 from "../../knowledge-v1/punjab-gk/pgk-001-cp004-review-batch-v2";
import * as cp005 from "../../knowledge-v1/punjab-gk/pgk-001-cp005-review-batch-v1";
import * as cp006 from "../../knowledge-v1/punjab-gk/pgk-001-cp006-review-batch-v2";
import * as cp007 from "../../knowledge-v1/punjab-gk/pgk-001-cp007-review-batch-v2";
import * as cp008 from "../../knowledge-v1/punjab-gk/pgk-001-cp008-review-batch-v1";
import * as cp009 from "../../knowledge-v1/punjab-gk/pgk-001-cp009-review-batch-v1";
import * as cp010 from "../../knowledge-v1/punjab-gk/pgk-001-cp010-review-batch-v1";
import * as cp011 from "../../knowledge-v1/punjab-gk/pgk-001-cp011-review-batch-v1";
import * as cp012 from "../../knowledge-v1/punjab-gk/pgk-001-cp012-review-batch-v2";
import * as cp013 from "../../knowledge-v1/punjab-gk/pgk-001-cp013-review-batch-v1";
import * as cp014 from "../../knowledge-v1/punjab-gk/pgk-001-cp014-review-batch-v3";
import * as cp015 from "../../knowledge-v1/punjab-gk/pgk-001-cp015-review-batch-v1";
import * as cp016 from "../../knowledge-v1/punjab-gk/pgk-001-cp016-review-batch-v1";
import * as cp017 from "../../knowledge-v1/punjab-gk/pgk-001-cp017-review-batch-v1";
import * as cp018 from "../../knowledge-v1/punjab-gk/pgk-001-cp018-review-batch-v1";
import * as cp019 from "../../knowledge-v1/punjab-gk/pgk-001-cp019-review-batch-v1";
import * as cp020 from "../../knowledge-v1/punjab-gk/pgk-001-cp020-review-batch-v1";
import * as cp021 from "../../knowledge-v1/punjab-gk/pgk-001-cp021-review-batch-v1";
import * as cp022 from "../../knowledge-v1/punjab-gk/pgk-001-cp022-review-batch-v1";
import * as cp023 from "../../knowledge-v1/punjab-gk/pgk-001-cp023-review-batch-v2";
import * as cp024 from "../../knowledge-v1/punjab-gk/pgk-001-cp024-review-batch-v1";
import * as cp025 from "../../knowledge-v1/punjab-gk/pgk-001-cp025-review-batch-v1";
import * as cp026 from "../../knowledge-v1/punjab-gk/pgk-001-cp026-review-batch-v1";
import type {
  QuestionStudioEngineAdapter,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioLanguage,
  QuestionStudioPackageDefinition,
} from "../engine-types";
import { PGK_001_FULL_RELEASE_LIFECYCLE_V1 } from "../../knowledge-v1/punjab-gk/pgk-001-full-question-studio-release-v1";

export const PGK_001_QUESTION_STUDIO_PACKAGE_ID_V1 = "PGK-001" as const;
export const PGK_001_QUESTION_STUDIO_RUNTIME_MODE_V1 = "CANONICAL_REVIEW" as const;
export const PGK_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1 =
  "PGK-001-MULTILINGUAL-26CP-QUESTION-STUDIO-2026-09-26" as const;
export const PGK_001_ENGLISH_FREEZE_AUTHORITY_V1 =
  "PGK-001-ENGLISH-26CP-FREEZE-2026-09-18" as const;
export const PGK_001_REVISION_POLICY_V1 =
  "SOURCE_REVIEW_BATCH_AND_APPROVED_LOCALIZATION_OVERLAY_ONLY" as const;

type FrozenPgkQuestion = Readonly<{
  questionId: string;
  cpId: string;
  qlId: string;
  difficulty: "Easy" | "Medium" | "Hard";
  stem: string;
  options: readonly string[];
  correctIndex: number;
  canonicalAnswer: string;
  explanation: string;
  sourceIds: readonly string[];
  sourceFactIds: readonly string[];
}>;

type RegisteredPgkQuestion = FrozenPgkQuestion & Readonly<{
  englishQuestionId: string;
  language: QuestionStudioLanguage;
}>;

const modules = [
  ["PGK-001-CP-001", cp001],
  ["PGK-001-CP-002", cp002],
  ["PGK-001-CP-003", cp003],
  ["PGK-001-CP-004", cp004],
  ["PGK-001-CP-005", cp005],
  ["PGK-001-CP-006", cp006],
  ["PGK-001-CP-007", cp007],
  ["PGK-001-CP-008", cp008],
  ["PGK-001-CP-009", cp009],
  ["PGK-001-CP-010", cp010],
  ["PGK-001-CP-011", cp011],
  ["PGK-001-CP-012", cp012],
  ["PGK-001-CP-013", cp013],
  ["PGK-001-CP-014", cp014],
  ["PGK-001-CP-015", cp015],
  ["PGK-001-CP-016", cp016],
  ["PGK-001-CP-017", cp017],
  ["PGK-001-CP-018", cp018],
  ["PGK-001-CP-019", cp019],
  ["PGK-001-CP-020", cp020],
  ["PGK-001-CP-021", cp021],
  ["PGK-001-CP-022", cp022],
  ["PGK-001-CP-023", cp023],
  ["PGK-001-CP-024", cp024],
  ["PGK-001-CP-025", cp025],
  ["PGK-001-CP-026", cp026],
] as const;

function materializeModule(
  cpId: string,
  module: Record<string, unknown>,
): FrozenPgkQuestion[] {
  const batches = Object.entries(module)
    .filter(([name, value]) =>
      /^PGK_001_CP\d+_REVIEW_BATCH_V\d+$/.test(name) && Array.isArray(value),
    )
    .sort(([a], [b]) => b.localeCompare(a));

  if (!batches.length) {
    throw new Error(`${cpId} has no frozen Punjab GK review batch export`);
  }

  const rows = batches[0]![1] as unknown[];
  return rows.map((value, index) => {
    const row = value as Record<string, unknown>;
    if (row.reviewOnly !== true || row.runtimeRegistered !== false) {
      throw new Error(`${cpId} review row ${index + 1} violates the frozen review lifecycle`);
    }

    const qlId = String(row.qlId ?? "").trim().toUpperCase();
    const stem = String(row.stem ?? row.question ?? "").trim();
    const explanation = String(row.explanation ?? "").trim();
    const difficulty = String(row.difficulty ?? "") as FrozenPgkQuestion["difficulty"];
    const options = Array.isArray(row.options) ? row.options.map((option) => String(option)) : [];
    let correctIndex = Number.isInteger(row.correctIndex) ? Number(row.correctIndex) : -1;
    let canonicalAnswer = String(row.canonicalAnswer ?? row.answer ?? "").trim();

    if (!canonicalAnswer && correctIndex >= 0 && correctIndex < options.length) {
      canonicalAnswer = options[correctIndex]!;
    }
    if (correctIndex < 0 && canonicalAnswer) {
      correctIndex = options.indexOf(canonicalAnswer);
    }

    const questionId = String(
      row.questionId ?? row.id ?? `${cpId}-Q${String(index + 1).padStart(3, "0")}`,
    ).trim();
    const sourceIds = Array.isArray(row.sourceIds) ? row.sourceIds.map(String) : [];
    const sourceFactIds = Array.isArray(row.sourceFactIds)
      ? row.sourceFactIds.map(String)
      : Array.isArray(row.factIds)
        ? row.factIds.map(String)
        : [];

    if (!/^PGK-001-QL-\d{3}$/.test(qlId)) throw new Error(`${questionId}: invalid QL ID ${qlId}`);
    if (!["Easy", "Medium", "Hard"].includes(difficulty)) throw new Error(`${questionId}: invalid difficulty`);
    if (!stem || !explanation) throw new Error(`${questionId}: missing learner text`);
    if (options.length !== 4 || new Set(options).size !== 4) throw new Error(`${questionId}: options must be four unique values`);
    if (correctIndex < 0 || correctIndex >= options.length || options[correctIndex] !== canonicalAnswer) {
      throw new Error(`${questionId}: answer/options mismatch`);
    }

    return Object.freeze({
      questionId,
      cpId,
      qlId,
      difficulty,
      stem,
      options: Object.freeze([...options]),
      correctIndex,
      canonicalAnswer,
      explanation,
      sourceIds: Object.freeze([...sourceIds]),
      sourceFactIds: Object.freeze([...sourceFactIds]),
    });
  });
}

export const PGK_001_QUESTION_STUDIO_CORPUS_V1: readonly FrozenPgkQuestion[] = Object.freeze(
  modules.flatMap(([cpId, module]) =>
    materializeModule(cpId, module as unknown as Record<string, unknown>),
  ),
);

const cpIds = modules.map(([cpId]) => cpId);
const qlIds = [...new Set(PGK_001_QUESTION_STUDIO_CORPUS_V1.map((question) => question.qlId))].sort();

if (PGK_001_QUESTION_STUDIO_CORPUS_V1.length !== 1092) {
  throw new Error(
    `PGK-001 Question Studio registration requires 1092 frozen questions; found ${PGK_001_QUESTION_STUDIO_CORPUS_V1.length}`,
  );
}
if (cpIds.length !== 26 || new Set(cpIds).size !== 26) {
  throw new Error("PGK-001 Question Studio registration requires 26 unique CPs");
}
if (qlIds.length !== 182) {
  throw new Error(`PGK-001 Question Studio registration requires 182 permanent QLs; found ${qlIds.length}`);
}
if (new Set(PGK_001_QUESTION_STUDIO_CORPUS_V1.map((question) => question.questionId)).size !==
    PGK_001_QUESTION_STUDIO_CORPUS_V1.length) {
  throw new Error("PGK-001 frozen corpus contains duplicate question IDs");
}
for (const qlId of qlIds) {
  const count = PGK_001_QUESTION_STUDIO_CORPUS_V1.filter((question) => question.qlId === qlId).length;
  if (count !== 6) throw new Error(`${qlId} must expose exactly six frozen questions; found ${count}`);
}

const englishByQuestionId = new Map(
  PGK_001_QUESTION_STUDIO_CORPUS_V1.map((question) => [question.questionId, question]),
);

function arraysEqual(a: readonly string[], b: readonly string[]) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function reconcileLocalizedCorpus(locale: PgkNativeLocaleV1): readonly RegisteredPgkQuestion[] {
  const localized = generatePgk001LocalizedOverlayCorpusV1(locale);

  const rows = localized.map((row) => {
    const english = englishByQuestionId.get(row.englishQuestionId);
    if (!english) {
      throw new Error(`${row.questionId}: English frozen identity ${row.englishQuestionId} not found`);
    }

    if (row.cpId !== english.cpId) {
      throw new Error(`${row.questionId}: CP drift from ${english.cpId} to ${row.cpId}`);
    }
    if (row.qlId !== english.qlId) {
      throw new Error(`${row.questionId}: QL drift from ${english.qlId} to ${row.qlId}`);
    }
    if (row.difficulty !== english.difficulty) {
      throw new Error(
        `${row.questionId}: difficulty drift from ${english.difficulty} to ${row.difficulty}`,
      );
    }
    if (row.correctIndex !== english.correctIndex) {
      throw new Error(
        `${row.questionId}: correct-index drift from ${english.correctIndex} to ${row.correctIndex}`,
      );
    }
    if (row.sourceIds.length && !arraysEqual(row.sourceIds, english.sourceIds)) {
      throw new Error(`${row.questionId}: source provenance drift`);
    }
    const localizedFactIds = row.sourceFactIds.length ? row.sourceFactIds : row.factIds;
    if (localizedFactIds.length && !arraysEqual(localizedFactIds, english.sourceFactIds)) {
      throw new Error(`${row.questionId}: fact provenance drift`);
    }
    if (row.questionId !== `${english.questionId}-${locale.toUpperCase()}`) {
      throw new Error(`${row.questionId}: localized question ID is not tied to English identity`);
    }

    return Object.freeze({
      questionId: row.questionId,
      englishQuestionId: english.questionId,
      cpId: english.cpId,
      qlId: english.qlId,
      difficulty: english.difficulty,
      stem: row.stem,
      options: Object.freeze([...row.options]),
      correctIndex: english.correctIndex,
      canonicalAnswer: row.options[english.correctIndex]!,
      explanation: row.explanation,
      sourceIds: english.sourceIds,
      sourceFactIds: english.sourceFactIds,
      language: locale,
    });
  });

  if (rows.length !== PGK_001_QUESTION_STUDIO_CORPUS_V1.length) {
    throw new Error(
      `PGK-001 ${locale} Question Studio corpus requires ${PGK_001_QUESTION_STUDIO_CORPUS_V1.length} rows; found ${rows.length}`,
    );
  }
  if (new Set(rows.map((row) => row.englishQuestionId)).size !== rows.length) {
    throw new Error(`PGK-001 ${locale} corpus does not map one-to-one to English identities`);
  }
  for (const qlId of qlIds) {
    const count = rows.filter((question) => question.qlId === qlId).length;
    if (count !== 6) {
      throw new Error(`${qlId} must expose exactly six ${locale} questions; found ${count}`);
    }
  }

  return Object.freeze(rows);
}

export const PGK_001_QUESTION_STUDIO_HINDI_CORPUS_V1 =
  reconcileLocalizedCorpus("hi");
export const PGK_001_QUESTION_STUDIO_PUNJABI_CORPUS_V1 =
  reconcileLocalizedCorpus("pa");

const englishRegisteredCorpus: readonly RegisteredPgkQuestion[] = Object.freeze(
  PGK_001_QUESTION_STUDIO_CORPUS_V1.map((question) =>
    Object.freeze({
      ...question,
      englishQuestionId: question.questionId,
      language: "en" as const,
    }),
  ),
);

// Plan once against the full English lanes. A filtered request or a separate
// translation request must never change the option order for the same ID.
function studioOptionOrders(rows: readonly RegisteredPgkQuestion[]) {
  const lanes = new Map<string, RegisteredPgkQuestion[]>();
  for (const row of rows) {
    const lane = lanes.get(row.qlId) ?? [];
    lane.push(row);
    lanes.set(row.qlId, lane);
  }

  const orders = new Map<string, readonly number[]>();
  const laneCounts = new Map<string, number>();
  for (const lane of lanes.values()) {
    const cp = lane[0]!.cpId;
    laneCounts.set(cp, (laneCounts.get(cp) ?? 0) + 1);
  }
  const seen = new Map<string, number>();
  let unpaired = 0;
  for (const [qlId, lane] of lanes) {
    // Each lane uses all four slots plus two extras. Pair lanes within
    // a checkpoint, then pair the remaining odd lanes across checkpoints.
    const cp = lane[0]!.cpId;
    const legacy = /^PGK-001-CP-0(1[0-8]|2[1-4])$/.test(cp);
    const index = seen.get(cp) ?? 0;
    seen.set(cp, index + 1);
    const lastOdd = !legacy && index % 2 === 0 && index + 1 === laneCounts.get(cp);
    const position = legacy ? Number(qlId.slice(-3)) - 1 : lastOdd ? unpaired++ : index;
    const group = lastOdd ? "remainder" : cp;
    const seed = legacy
      ? `pgk-pair-${Math.floor(position / 2) + 1}`
      : `pgk-${group}-${Math.floor(position / 2)}`;
    const offset = (position % 2) * 2;
    const extra = deterministicShuffle([0, 1, 2, 3], seed);
    const slots = [0, 1, 2, 3, ...extra.slice(offset, offset + 2)];
    // Rank by ID to avoid mirroring the Easy-to-Hard authoring order.
    const rank = (row: RegisteredPgkQuestion) => hashKnowledgeSeed(row.englishQuestionId + "target");
    lane.sort((a, b) => rank(a) - rank(b)).forEach((row, i) => {
      const distractors = [0, 1, 2, 3].filter((index) => index !== row.correctIndex);
      const order = deterministicShuffle(distractors, `pgk-options-${row.englishQuestionId}`);
      order.splice(slots[i % slots.length]!, 0, row.correctIndex);
      orders.set(row.englishQuestionId, order);
    });
  }
  return orders;
}

const optionOrders = studioOptionOrders(englishRegisteredCorpus);

function orderForStudio(rows: readonly RegisteredPgkQuestion[]) {
  return Object.freeze(rows.map((row) => {
    const id = row.englishQuestionId;
    const order = optionOrders.get(id) ?? [0, 1, 2, 3];
    const correctIndex = order.indexOf(row.correctIndex);
    const served = applyPgkEditorialV1(id, row.language as PgkNativeLocaleV1 | "en", {
      ...row,
      options: Object.freeze(order.map((index) => row.options[index]!)),
      correctIndex,
    });
    // A replaced question no longer rests on the frozen lesson facts of the old one.
    const replaced = PGK_001_EDITORIAL_CORRECTIONS_V1[id]?.en.options !== undefined;
    return Object.freeze({
      ...served,
      canonicalAnswer: served.options[correctIndex]!,
      ...(replaced && {
        sourceIds: Object.freeze([PGK_001_ADDED_TOPIC_SOURCE_ID_V1]),
        sourceFactIds: Object.freeze([`${id}-ADDED-TOPIC`]),
      }),
    });
  }));
}

export const PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 = Object.freeze({
  en: orderForStudio(englishRegisteredCorpus),
  hi: orderForStudio(PGK_001_QUESTION_STUDIO_HINDI_CORPUS_V1),
  pa: orderForStudio(PGK_001_QUESTION_STUDIO_PUNJABI_CORPUS_V1),
});

const profileCp = "PGK-001-CP-001";
const profileId = (n: number) => "PGK-001-CP001-Q" + String(n).padStart(3, "0");
const bankedProfile = new Set([3, 6, 19, 20].map(profileId));

const adminCp = "PGK-001-CP-002";
const adminId = (n: number) => "PGK-001-CP002-Q" + String(n).padStart(3, "0");
const adminGapAliases = new Set(["PGK-001-GAP-1026", "PGK-001-GAP-1032"]);
const retiredAdminGaps = new Set([710, 711, 712, 713, 714, 715, 1273].map(n => "PGK-001-GAP-" + n));
const bankedAdmin = new Set([12, 14, 19, 20, 21].map(adminId));
const regionCp = "PGK-001-CP-003";
const regionId = (n: number) => "PGK-001-CP003-Q" + String(n).padStart(3, "0");
const bankedRegions = new Set([3, 12].map(regionId));
// Replacements now participate in QL filtering. The extension catalogue still handles replay.
const retiredRegionGaps = new Set(regionRows.flatMap(row =>
  row.aliases.filter(id => id.startsWith("GAP-")).map(id => "PGK-001-" + id)));

const regionCrossAliases = new Set(regionRows.flatMap(row =>
  row.aliases.filter(id => /^(CP|QL-)/.test(id)).map(id => "PGK-001-" + id)));

const riverCp = "PGK-001-CP-004";
const riverId = (n: number) => "PGK-001-CP004-Q" + String(n).padStart(3, "0");
const bankedRivers = new Set([31, 34].map(riverId));
const retiredRiverExtensions = new Set(riverRows.flatMap(row =>
  row.aliases.filter(id => /^(GAP|MTF)-/.test(id)).map(id => "PGK-001-" + id))
  .filter(id => !pgkRiverGapQl(id)));

const irrigationCp = "PGK-001-CP-005";
const irrigationId = (n: number) => "PGK-001-CP005-Q" + String(n).padStart(3, "0");
const bankedIrrigation = new Set([1, 15, 33].map(irrigationId));
const retiredIrrigationExtensions = new Set(irrigationRows.flatMap(row =>
  row.aliases.filter(id => /^(GAP|MTF)-/.test(id)).map(id => "PGK-001-" + id)));

const climateCp = "PGK-001-CP-006";
const climateId = (n: number) => "PGK-001-CP006-Q" + String(n).padStart(3, "0");
const bankedClimate = new Set([2, 21, 23].map(climateId));
const retiredClimateExtensions = new Set(climateRows.flatMap(row =>
  row.aliases.filter(id => /^(GAP|MTF)-/.test(id)).map(id => "PGK-001-" + id)));

const wildlifeCp = "PGK-001-CP-007";
const wildlifeId = (n: number) => "PGK-001-CP007-Q" + String(n).padStart(3, "0");
const retiredWildlifeExtensions = new Set(wildlifeRows.flatMap(row =>
  row.aliases.filter(id => id.startsWith("GAP-")).map(id => "PGK-001-" + id))
  .filter(id => !pgkWildlifeGapQl(id)));

const agricultureCp = "PGK-001-CP-008";
const industryCp = "PGK-001-CP-009";
const ancientCp = "PGK-001-CP-010";
const warsCp = "PGK-001-CP-016";
const warsId = (n: number) => "PGK-001-CP016-Q" + String(n).padStart(3, "0");
const replacedWarsIds = new Set(warsRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? warsId(Number(id)) : "PGK-001-" + id)));
const reformCp = "PGK-001-CP-017";
const reformId = (n: number) => "PGK-001-CP017-Q" + String(n).padStart(3, "0");
const replacedReformIds = new Set(reformRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? reformId(Number(id)) : "PGK-001-" + id)));
const polityCp = "PGK-001-CP-019";
const polityId = (n: number) => "PGK-001-CP019-Q" + String(n).padStart(3, "0");
const replacedPolityIds = new Set(polityRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? polityId(Number(id)) : "PGK-001-" + id)));
const censusCp = "PGK-001-CP-020";
const censusId = (n: number) => "PGK-001-CP020-Q" + String(n).padStart(3, "0");
const replacedCensusIds = new Set(censusRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? censusId(Number(id)) : "PGK-001-" + id)));
replacedCensusIds.add("PGK-001-QL-137-R01");
const languageCp = "PGK-001-CP-021";
const languageId = (n: number) => "PGK-001-CP021-Q" + String(n).padStart(3, "0");
const replacedLanguageIds = new Set(languageRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? languageId(Number(id)) : "PGK-001-" + id)));
const literatureCp = "PGK-001-CP-022";
const literatureId = (n: number) => "PGK-001-CP022-Q" + String(n).padStart(3, "0");
const replacedLiteratureIds = new Set(literatureRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? literatureId(Number(id)) : "PGK-001-" + id)));
const cultureCp = "PGK-001-CP-023";
const cultureId = (n: number) => "PGK-001-CP023-Q" + String(n).padStart(3, "0");
const replacedCultureIds = new Set(cultureRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? cultureId(Number(id)) : "PGK-001-" + id)));
// Keep the already banked versions of the craft and wedding questions.
replacedCultureIds.add("PGK-001-GAP-045");
replacedCultureIds.add("PGK-001-GAP-1287");
const festivalsCp = "PGK-001-CP-024";
const festivalsId = (n: number) => "PGK-001-CP024-Q" + String(n).padStart(3, "0");
const replacedFestivalsIds = new Set(festivalsRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? festivalsId(Number(id)) : "PGK-001-" + id)));
// Keep the already banked versions of the Hola and Maghi questions.
replacedFestivalsIds.add("PGK-001-QL-161-R01");
replacedFestivalsIds.add("PGK-001-QL-162-R01");
const sportsCp = "PGK-001-CP-025";
const sportsId = (n: number) => "PGK-001-CP025-Q" + String(n).padStart(3, "0");
const replacedSportsIds = new Set(sportsRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? sportsId(Number(id)) : "PGK-001-" + id)));
const districtsCp = "PGK-001-CP-026";
const districtsId = (n: number) => "PGK-001-CP026-Q" + String(n).padStart(3, "0");
const replacedDistrictsIds = new Set(districtsRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? districtsId(Number(id)) : "PGK-001-" + id)));
replacedDistrictsIds.add("PGK-001-QL-177-R02"); // Banked Nestlé variant in QL 180.
const partitionCp = "PGK-001-CP-018";
const partitionId = (n: number) => "PGK-001-CP018-Q" + String(n).padStart(3, "0");
const replacedPartitionIds = new Set(partitionRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? partitionId(Number(id)) : "PGK-001-" + id)));
// The banked full date supersedes the year-only PEPSU merger prompt.
replacedPartitionIds.add(partitionId(19));
const ranjitCp = "PGK-001-CP-015";
const ranjitId = (n: number) => "PGK-001-CP015-Q" + String(n).padStart(3, "0");
const replacedRanjitIds = new Set(ranjitRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? ranjitId(Number(id)) : "PGK-001-" + id)));
const mislCp = "PGK-001-CP-014";
const mislId = (n: number) => "PGK-001-CP014-Q" + String(n).padStart(3, "0");
const replacedMislIds = new Set(mislRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? mislId(Number(id)) : "PGK-001-" + id)));
const bandaCp = "PGK-001-CP-013";
const bandaId = (n: number) => "PGK-001-CP013-Q" + String(n).padStart(3, "0");
const replacedBandaIds = new Set(bandaRows.flatMap(row => row.aliases.map(id =>
  /^\d{3}$/.test(id) ? bandaId(Number(id)) : "PGK-001-" + id)));
const guruCp = "PGK-001-CP-012";
const guruId = (n: number) => "PGK-001-CP012-Q" + String(n).padStart(3, "0");
const replacedGuruIds = new Set(guruRows.flatMap(row => row.aliases.filter(id => /^\d{3}$/.test(id)).map(id => guruId(Number(id)))));
// Composite prompts are replayable. Their components remain independent of each other.
const guruComposites = [
  ["PGK-001-GAP-487", "PGK-001-GAP-001", guruId(16)],
  ["PGK-001-GAP-463", "PGK-001-GAP-001", "PGK-001-GAP-287"],
] as const;

const medievalCp = "PGK-001-CP-011";
const agricultureId = (n: number) => "PGK-001-CP008-Q" + String(n).padStart(3, "0");
const industryId = (n: number) => "PGK-001-CP009-Q" + String(n).padStart(3, "0");
const ancientId = (n: number) => "PGK-001-CP010-Q" + String(n).padStart(3, "0");
const medievalId = (n: number) => "PGK-001-CP011-Q" + String(n).padStart(3, "0");
const bankedMedieval = new Set([medievalId(9)]);
const retiredMedievalExtensions = new Set(medievalRows.flatMap(row =>
  row.aliases.filter(id => id.startsWith("GAP-")).map(id => "PGK-001-" + id))
  .filter(id => !pgkMedievalGapQl(id)));
const bankedAncient = new Set([1, 3, 4, 6, 23, 28, 33].map(ancientId));
const retiredAncientExtensions = new Set(ancientRows.flatMap(row =>
  row.aliases.filter(id => id.startsWith("GAP-")).map(id => "PGK-001-" + id)));
const bankedIndustry = new Set([industryId(33)]);
const retiredIndustryExtensions = new Set(industryRows.flatMap(row =>
  row.aliases.filter(id => id.startsWith("GAP-")).map(id => "PGK-001-" + id)));
const bankedAgriculture = new Set([17, 25, 37].map(agricultureId));
const retiredAgricultureExtensions = new Set(agricultureRows.flatMap(row =>
  row.aliases.filter(id => id.startsWith("GAP-")).map(id => "PGK-001-" + id)));

function retired(row: RegisteredPgkQuestion) {
  return (row.cpId === profileCp && !bankedProfile.has(row.englishQuestionId)) ||
    (row.cpId === adminCp && !bankedAdmin.has(row.englishQuestionId)) ||
    (row.cpId === regionCp && !bankedRegions.has(row.englishQuestionId)) ||
    (row.cpId === irrigationCp && !bankedIrrigation.has(row.englishQuestionId)) ||
    (row.cpId === agricultureCp && !bankedAgriculture.has(row.englishQuestionId)) ||
    (row.cpId === industryCp && !bankedIndustry.has(row.englishQuestionId)) ||
    (row.cpId === ancientCp && !bankedAncient.has(row.englishQuestionId)) ||
    (row.cpId === medievalCp && !bankedMedieval.has(row.englishQuestionId)) ||
    (row.cpId === warsCp && replacedWarsIds.has(row.englishQuestionId)) ||
    (row.cpId === reformCp && replacedReformIds.has(row.englishQuestionId)) ||
    (row.cpId === polityCp && replacedPolityIds.has(row.englishQuestionId)) ||
    (row.cpId === censusCp && replacedCensusIds.has(row.englishQuestionId)) ||
    (row.cpId === languageCp && replacedLanguageIds.has(row.englishQuestionId)) ||
    (row.cpId === literatureCp && replacedLiteratureIds.has(row.englishQuestionId)) ||
    (row.cpId === cultureCp && replacedCultureIds.has(row.englishQuestionId)) ||
    (row.cpId === festivalsCp && replacedFestivalsIds.has(row.englishQuestionId)) ||
    (row.cpId === sportsCp && replacedSportsIds.has(row.englishQuestionId)) ||
    (row.cpId === districtsCp && replacedDistrictsIds.has(row.englishQuestionId)) ||
    (row.cpId === partitionCp && replacedPartitionIds.has(row.englishQuestionId)) ||
    (row.cpId === ranjitCp && replacedRanjitIds.has(row.englishQuestionId)) ||
    (row.cpId === mislCp && replacedMislIds.has(row.englishQuestionId)) ||
    (row.cpId === bandaCp && replacedBandaIds.has(row.englishQuestionId)) ||
    (row.cpId === guruCp && replacedGuruIds.has(row.englishQuestionId)) ||
    row.cpId === wildlifeCp ||
    (row.cpId === climateCp && !bankedClimate.has(row.englishQuestionId)) ||
    (row.cpId === riverCp && !bankedRivers.has(row.englishQuestionId));
}

// V1 remains the immutable replay catalogue. Revised items have their own IDs
// (Q101–Q135 refer back to Q001–Q035), so old translations cannot drift.
function activeCorpus(language: "en" | "hi" | "pa"): readonly RegisteredPgkQuestion[] {
  const legacy = PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1[language];
  const register = (
    entries: readonly (typeof profileRows[number] | typeof administrationRows[number] | typeof regionRows[number] | typeof riverRows[number] | typeof irrigationRows[number] | typeof climateRows[number] | typeof wildlifeRows[number] | typeof agricultureRows[number] | typeof industryRows[number] | typeof ancientRows[number] | typeof medievalRows[number] | typeof guruRows[number] | typeof bandaRows[number] | typeof mislRows[number] | typeof ranjitRows[number] | typeof warsRows[number] | typeof reformRows[number] | typeof polityRows[number] | typeof censusRows[number] | typeof languageRows[number] | typeof literatureRows[number] | typeof cultureRows[number] | typeof festivalsRows[number] | typeof sportsRows[number] | typeof districtsRows[number] | typeof partitionRows[number])[],
    cpId: string, makeId: (n: number) => string, prefix: string, first: number, last: number,
  ) => entries.map((entry): RegisteredPgkQuestion => {
    const profile = "key" in entry;
    const englishQuestionId = makeId(entry.id);
    const questionId = language === "en" ? englishQuestionId : englishQuestionId + "-" + language.toUpperCase();
    const { stem, options, explanation } = entry[language];
    const { difficulty, correctIndex } = entry;
    if (!Number.isInteger(entry.ql) || entry.ql < first || entry.ql > last ||
        !(difficulty === "Easy" || difficulty === "Medium" || difficulty === "Hard") ||
        !stem.trim() || !explanation.trim() || !options[correctIndex] ||
        options.length !== 4 || new Set(options.map(value => value.trim())).size !== 4) {
      throw new Error("Invalid Punjab GK question " + questionId);
    }
    return Object.freeze({
      questionId, englishQuestionId, language, cpId,
      qlId: "PGK-001-QL-" + String(entry.ql).padStart(3, "0"),
      stem, options: Object.freeze([...options]), correctIndex, explanation, difficulty,
      canonicalAnswer: options[correctIndex]!,
      sourceIds: Object.freeze(entry.sources.map(source => prefix + source)),
      sourceFactIds: Object.freeze([prefix + (profile ? entry.key : entry.id)]),
    });
  });
  return Object.freeze([
    ...legacy.filter(row => !retired(row)),
    ...register(profileRows, profileCp, profileId, "PGK-PROFILE-", 1, 6),
    ...register(administrationRows, adminCp, adminId, "PGK-ADMIN-", 7, 13),
    ...register(irrigationRows, irrigationCp, irrigationId, "PGK-IRRIGATION-", 28, 34),
    ...register(climateRows, climateCp, climateId, "PGK-CLIMATE-", 35, 41),
    ...register(wildlifeRows, wildlifeCp, wildlifeId, "PGK-WILDLIFE-", 42, 48),
    ...register(agricultureRows, agricultureCp, agricultureId, "PGK-AGRICULTURE-", 49, 55),
    ...register(industryRows, industryCp, industryId, "PGK-INDUSTRY-", 56, 62),
    ...register(ancientRows, ancientCp, ancientId, "PGK-ANCIENT-", 63, 69),
    ...register(warsRows, warsCp, warsId, "PGK-WARS-", 105, 111),
    ...register(reformRows, reformCp, reformId, "PGK-REFORM-", 112, 118),
    ...register(polityRows, polityCp, polityId, "PGK-POLITY-", 126, 132),
    ...register(censusRows, censusCp, censusId, "PGK-CENSUS-", 133, 139),
    ...register(languageRows, languageCp, languageId, "PGK-LANGUAGE-", 140, 146),
    ...register(literatureRows, literatureCp, literatureId, "PGK-LITERATURE-", 147, 153),
    ...register(cultureRows, cultureCp, cultureId, "PGK-CULTURE-", 154, 160),
    ...register(festivalsRows, festivalsCp, festivalsId, "PGK-FESTIVALS-", 161, 167),
    ...register(sportsRows, sportsCp, sportsId, "PGK-SPORTS-", 168, 174),
    ...register(districtsRows, districtsCp, districtsId, "PGK-DISTRICTS-", 175, 182),
    ...register(partitionRows, partitionCp, partitionId, "PGK-PARTITION-", 119, 125),
    ...register(ranjitRows, ranjitCp, ranjitId, "PGK-RANJIT-", 98, 104),
    ...register(mislRows, mislCp, mislId, "PGK-MISLS-", 91, 97),
    ...register(bandaRows, bandaCp, bandaId, "PGK-BANDA-", 84, 90),
    ...register(guruRows, guruCp, guruId, "PGK-GURUS-", 77, 83),
    ...register(medievalRows, medievalCp, medievalId, "PGK-MEDIEVAL-", 70, 76),
    ...register(riverRows, riverCp, riverId, "PGK-RIVER-", 21, 27),
    ...register(regionRows, regionCp, regionId, "PGK-REGION-", 14, 20),
  ]);
}

export const pgkActiveCorpora = {
  en: activeCorpus("en"), hi: activeCorpus("hi"), pa: activeCorpus("pa"),
} as const;

// Generic matching prompts recur across checkpoints. Compare choices without
// their display order, keeping punctuation inside dates, codes and sequences.
export function pgkQuestionKey(q: { stem: string; options: readonly string[] }) {
  const stem = q.stem.normalize("NFC").toLowerCase().replace(/[^a-z0-9\u0900-\u097f\u0a00-\u0a7f]+/g, " ").trim();
  const choices = q.options.map(s => s.normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim()).sort();
  return JSON.stringify([stem, choices]);
}

// Only reviewed equivalents share a fresh-draw key. Matching prompts with
// different choices must stay separate. Never rewrite a persisted question ID.
const pgkEquivalentFacts: readonly (readonly string[])[] = [
  ["CP015-Q008", "QL-165-R04"], ["GAP-564", "CP007-Q704"],
  ["CP001-Q002", "CP004-Q002"],
  ["CP001-Q003", "CP001-Q006", "CP001-Q031", "CP004-Q003", "CP004-Q009", "CP004-Q007", "GAP-012"],
  ["CP001-Q016", "CP001-Q017", "CP001-Q020", "CP001-Q036", "CP018-Q029"],
  ["CP001-Q019", "CP018-Q027", "CP018-Q032"],
  ["CP001-Q081", "CP018-Q028"],
  ["CP001-Q037", "CP010-Q020"],
  ["CP001-Q038", "CP010-Q023"],
  ["CP001-Q046", "CP001-Q066"],
  ["CP001-Q059", "CP001-Q068"],
  ["CP001-Q010", "CP001-Q033"],
  ["CP001-Q009", "CP001-Q032"],
  ["CP001-Q026", "CP001-Q030"],
  ["CP001-Q013", "CP003-Q001"],
  ["CP003-Q003", "CP003-Q006", "CP003-Q007", "CP003-Q012"],
  ["CP001-Q014", "QL-140-R01"],
  ["CP001-Q015", "QL-140-R02", "QL-140-R04", "GAP-1286"],
  ["CP002-Q007", "CP002-Q010"],
  ["CP002-Q008", "CP002-Q009", "CP002-Q012"],
  ["CP002-Q019", "CP002-Q020", "CP002-Q031", "QL-177-R05"],
  ["CP002-Q126", "QL-179-R03"],
  ["CP002-Q032", "CP001-Q044"],
  ["CP002-Q036", "CP001-Q045"],
  ["CP002-Q037", "CP001-Q021"],
  ["CP004-Q031", "CP004-Q034", "CP004-Q035"],
  ["CP004-Q005", "GAP-751"],
  ["CP004-Q014", "CP005-Q016", "CP007-Q019", "QL-181-R02"],
  ["CP005-Q018", "CP005-Q020", "CP005-Q029"],
  ["CP005-Q031", "QL-175-R04"],
  ["CP006-Q021", "CP006-Q019", "CP006-Q020", "CP006-Q024"],
  ["CP007-Q017", "CP007-Q025"],
  ["CP007-Q032", "CP007-Q035"],
  ["CP008-Q003", "CP008-Q006", "CP008-Q017"],
  ["CP008-Q007", "CP008-Q009", "CP008-Q012", "CP008-Q037"],
  ["CP008-Q025", "CP008-Q041"],
  ["CP010-Q002", "CP010-Q006"],
  ["CP004-Q208", "GAP-749"],
  ["CP012-Q007", "CP012-Q012", "GAP-290"],
  ["CP012-Q008", "QL-141-R01"],
  ["CP012-Q010", "GAP-478"],
  ["CP012-Q013", "GAP-295"],
  ["CP012-Q021", "GAP-224"],
  ["CP012-Q025", "CP012-Q026"],
  ["CP012-Q031", "GAP-325"],
  ["GAP-287", "GAP-462"],
  ["GAP-254", "GAP-485", "GAP-093"],
  ["GAP-321", "GAP-486"],
  ["GAP-177", "GAP-293", "GAP-479"],
  ["GAP-276", "GAP-413", "GAP-501"],
  ["GAP-262", "GAP-490"],
  ["CP011-Q022", "GAP-118"], // Dulla Bhatti in Lohri songs
  ["QL-175-R01", "QL-165-R01"], // Harmandir Sahib location
  ["CP012-Q033", "QL-161-R04"],
  ["CP017-Q026", "QL-165-R02", "QL-181-R01"],
  ["QL-140-R03", "GAP-673"],
  ["GAP-049", "GAP-971"],
  ["GAP-157", "GAP-251"],
  ["CP004-Q012", "GAP-750"],
  ["CP007-Q024", "GAP-972"],
  ["GAP-1090", "GAP-045"],
  ["GAP-083", "GAP-1287"],
  ["QL-161-R02", "QL-161-R01"],
  ["QL-162-R05", "QL-162-R01"],
  ["CP018-Q019", "CP018-Q021"],
  ["QL-130-R06", "CP018-Q312", "CP001-Q055"], // Common High Court under the 1966 Act
  ["QL-137-R01", "QL-137-R05"], // The banked SC share prompt covers both variants.
  ["QL-177-R02", "QL-180-R04"],
];
const pgkFactIds = new Map<string, string>();
for (const group of pgkEquivalentFacts) {
  for (const member of group) pgkFactIds.set("PGK-001-" + member, group[0]!);
}

// A prior draw of either edition consumes the same fact in every locale.
for (const { id } of profileRows) {
  if (id < 101 || id > 135) continue;
  const original = profileId(id - 100);
  const key = pgkFactIds.get(original) ?? original;
  pgkFactIds.set(original, key);
  pgkFactIds.set(profileId(id), key);
}

// Include retired core IDs and gap questions in both read and write exclusions.
function registerAliases(rows: readonly { id: number; aliases: readonly string[] }[], makeId: (n: number) => string) {
  for (const { id, aliases } of rows) {
    if (!aliases.length) continue;
    const ids = aliases.map(alias => /^\d{3}$/.test(alias) ? makeId(Number(alias)) : "PGK-001-" + alias);
    ids.push(makeId(id));
    const keys = new Set(ids.map(member => pgkFactIds.get(member) ?? member));
    const key = ids[0]!;
    // An alias can bridge two existing groups, including a banked question.
    for (const [member, previous] of pgkFactIds) {
      if (keys.has(previous)) pgkFactIds.set(member, key);
    }
    for (const member of ids) pgkFactIds.set(member, key);
  }
}
registerAliases(administrationRows, adminId);
registerAliases(regionRows, regionId);
registerAliases(riverRows, riverId);
registerAliases(irrigationRows, irrigationId);
registerAliases(climateRows, climateId);
registerAliases(wildlifeRows, wildlifeId);
registerAliases(agricultureRows, agricultureId);
registerAliases(industryRows, industryId);
registerAliases(ancientRows, ancientId);
registerAliases(medievalRows, medievalId);
registerAliases(guruRows, guruId);
registerAliases(bandaRows, bandaId);
registerAliases(mislRows, mislId);
registerAliases(ranjitRows, ranjitId);
registerAliases(polityRows, polityId);
registerAliases(censusRows, censusId);
registerAliases(languageRows, languageId);
registerAliases(literatureRows, literatureId);
registerAliases(cultureRows, cultureId);
registerAliases(festivalsRows, festivalsId);
registerAliases(sportsRows, sportsId);
registerAliases(districtsRows, districtsId);
registerAliases(partitionRows, partitionId);
registerAliases(reformRows, reformId);
registerAliases(warsRows, warsId);
const reviewedFacts = new Set([
  ...riverRows.map(row => riverId(row.id)), ...bankedRivers,
  ...irrigationRows.map(row => irrigationId(row.id)), ...bankedIrrigation,
  ...agricultureRows.map(row => agricultureId(row.id)), ...bankedAgriculture,
  ...industryRows.map(row => industryId(row.id)), ...bankedIndustry,
  ...ancientRows.map(row => ancientId(row.id)), ...bankedAncient,
  ...warsRows.map(row => warsId(row.id)),
  ...reformRows.map(row => reformId(row.id)),
  ...polityRows.map(row => polityId(row.id)),
  ...censusRows.map(row => censusId(row.id)),
  ...languageRows.map(row => languageId(row.id)),
  ...literatureRows.map(row => literatureId(row.id)),
  ...cultureRows.map(row => cultureId(row.id)),
  ...festivalsRows.map(row => festivalsId(row.id)),
  ...sportsRows.map(row => sportsId(row.id)),
  ...districtsRows.map(row => districtsId(row.id)),
  ...partitionRows.map(row => partitionId(row.id)),
  ...ranjitRows.map(row => ranjitId(row.id)),
  ...mislRows.map(row => mislId(row.id)),
  ...bandaRows.map(row => bandaId(row.id)),
  ...guruRows.map(row => guruId(row.id)), guruId(8), guruId(33), "PGK-001-GAP-254", "PGK-001-GAP-251",
  ...medievalRows.map(row => medievalId(row.id)), ...bankedMedieval,
  ...wildlifeRows.map(row => wildlifeId(row.id)),
  ...climateRows.map(row => climateId(row.id)), ...bankedClimate,
]
  .map(id => pgkFactIds.get(id)).filter(Boolean));
function isReviewedFact(id: string) {
  const key = pgkFactIds.get(pgkBaseId(id));
  return key !== undefined && reviewedFacts.has(key);
}


function pgkBaseId(id: string) {
  return id.replace(/-(?:EN|HI|PA)$/, "");
}

function pgkFreshKey(q: { questionId: string; stem: string; options: readonly string[] }) {
  const fact = pgkFactIds.get(pgkBaseId(q.questionId));
  return fact ? "fact:" + fact : pgkQuestionKey(q);
}

type PgkLanguage = keyof typeof pgkActiveCorpora;
const extensionCache = new Map<PgkLanguage, ReturnType<typeof pgkExtensionCandidates>>();
function extensionsFor(language: PgkLanguage) {
  const cached = extensionCache.get(language);
  if (cached) return cached;
  const rows = pgkExtensionCandidates(language);
  extensionCache.set(language, rows);
  return rows;
}

// Cache only immutable content. Each draw still reads its own saved IDs.
const conflictsByLanguage = new Map<PgkLanguage, Map<string, string[]>>();
function conflictIndex(language: PgkLanguage) {
  const cached = conflictsByLanguage.get(language);
  if (cached) return cached;
  const corpus = [
    ...pgkActiveCorpora[language],
    ...PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1[language].filter(retired),
    ...extensionsFor(language),
  ];
  const groups = new Map<string, string[]>();
  const byId = new Map<string, string[]>();
  for (const q of corpus) {
    const key = pgkFreshKey(q);
    const group = groups.get(key) ?? [];
    group.push(q.questionId);
    groups.set(key, group);
    byId.set(pgkBaseId(q.questionId), group);
  }
  // Link each retired pair to its components in both directions. Use snapshots
  // so two pairs with the same scribe do not transitively block unrelated facts.
  const links = new Map<string, Set<string>>();
  for (const [pair, ...parts] of guruComposites) {
    for (const part of parts) {
      for (const [from, to] of [[pair, part], [part, pair]] as const) {
        for (const member of byId.get(from) ?? []) {
          const id = pgkBaseId(member);
          const matches = links.get(id) ?? new Set<string>();
          for (const other of byId.get(to) ?? []) matches.add(other);
          links.set(id, matches);
        }
      }
    }
  }
  for (const [id, matches] of links) byId.set(id, [...(byId.get(id) ?? []), ...matches]);
  conflictsByLanguage.set(language, byId);
  return byId;
}

export function pgkConflictingIds(ids: ReadonlySet<string>, language: PgkLanguage) {
  if (!ids.size) return [];
  const index = conflictIndex(language);
  const found = new Set<string>();
  for (const id of ids) {
    for (const other of index.get(pgkBaseId(id)) ?? []) found.add(other);
  }
  return [...found];
}

// The transactional guard must see a concurrent save even when it was
// generated in another language. Keep the regular lookup locale-specific.
export function pgkWriteConflictIds(ids: ReadonlySet<string>, language: "en" | "hi" | "pa") {
  const conflicts = new Set<string>();
  for (const id of pgkConflictingIds(ids, language)) {
    const base = pgkBaseId(id);
    for (const suffix of ["", "-EN", "-HI", "-PA"]) conflicts.add(base + suffix);
  }
  return [...conflicts];
}

/** Frozen translations are indexed by English question ID, not by the batch draw seed. */
export function replayPgk001Question(payload: Record<string, unknown>, language: "en" | "hi" | "pa") {
  const id = payload.questionId;
  if (isPgkExtensionQuestionId(id)) return replayPgkExtensionQuestion(payload, language);
  const row = pgkActiveCorpora[language].find(q => q.englishQuestionId === id)
    ?? PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1[language]
    .find(q => q.englishQuestionId === id);
  if (!row || payload.packageId !== "PGK-001" || payload.language !== "en" ||
      payload.canonicalProblemId !== id || payload.questionLanguageId !== id ||
      row.cpId !== payload.cpId || row.qlId !== payload.qlId ||
      (payload.selectedCpId && payload.selectedCpId !== row.cpId)) {
    throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
  }
  return { stem: row.stem, explanation: row.explanation, options: [...row.options], correctIndex: row.correctIndex };
}

const lifecycle = PGK_001_FULL_RELEASE_LIFECYCLE_V1;
const supportedLanguages: QuestionStudioLanguage[] = ["en", "hi", "pa"];
const supportedDifficulties = ["Easy", "Medium", "Hard"] as const;

function normalizeLanguage(language: QuestionStudioGenerationRequest["language"]): PgkLanguage {
  if (!language || language === "en") return "en";
  if (language === "hi" || language === "pa") return language;
  throw new Error(`PGK-001 supports English, Hindi and Punjabi; ${String(language)} is unsupported`);
}

function localeFor(language: QuestionStudioLanguage) {
  if (language === "hi") return "hi-IN";
  if (language === "pa") return "pa-IN";
  return "en-IN";
}

function normalizeCount(count: number | undefined) {
  if (count == null) return 5;
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    throw new Error("PGK-001 review batches require count between 1 and 50");
  }
  return count;
}

function normalizeDifficulty(difficulty: QuestionStudioGenerationRequest["difficulty"]) {
  if (!difficulty || difficulty === "Mixed") return "Mixed" as const;
  if (difficulty === "Easy" || difficulty === "Medium" || difficulty === "Hard") return difficulty;
  throw new Error("PGK-001 difficulty must be Easy, Medium, Hard, or Mixed");
}

function normalizeSelector(value: unknown) {
  const raw = String(value ?? "").trim().toUpperCase();
  const compactCp = raw.match(/^PGK-001-CP(\d{3})$/);
  return compactCp ? `PGK-001-CP-${compactCp[1]}` : raw;
}

function selectorValues(request: QuestionStudioGenerationRequest) {
  return [request.patternId, request.canonicalProblemId, request.questionLanguageId]
    .map(normalizeSelector)
    .filter(Boolean);
}

function normalizeSelectors(request: QuestionStudioGenerationRequest) {
  const values = selectorValues(request);
  const qlMatches = values.filter((value) => qlIds.includes(value));
  const cpMatches = values.filter((value) => cpIds.includes(value as typeof cpIds[number]));
  const unknown = values.filter(
    (value) =>
      value !== PGK_001_QUESTION_STUDIO_PACKAGE_ID_V1 &&
      !qlIds.includes(value) &&
      !cpIds.includes(value as typeof cpIds[number]),
  );

  if (unknown.length) throw new Error(`Unknown PGK-001 selector ${unknown[0]}`);
  if (new Set(qlMatches).size > 1) throw new Error(`Conflicting PGK-001 QL selectors ${qlMatches.join(", ")}`);
  if (new Set(cpMatches).size > 1) throw new Error(`Conflicting PGK-001 CP selectors ${cpMatches.join(", ")}`);

  const qlId = qlMatches[0];
  const explicitCpId = cpMatches[0];
  const qlCpId = qlId
    ? PGK_001_QUESTION_STUDIO_CORPUS_V1.find((question) => question.qlId === qlId)?.cpId
    : undefined;

  if (explicitCpId && qlCpId && explicitCpId !== qlCpId) {
    throw new Error(`Conflicting PGK-001 CP/QL selectors ${explicitCpId} and ${qlId}`);
  }
  return { qlId, cpId: explicitCpId ?? qlCpId };
}

export const PGK_001_PRODUCTION_PACKAGE_V1: QuestionStudioPackageDefinition = {
  engineId: "knowledge-v1",
  packageId: PGK_001_QUESTION_STUDIO_PACKAGE_ID_V1,
  subject: "Static GK",
  topic: "Punjab GK",
  subtopic: "Complete Chapter",
  label: "Static GK · Punjab GK · PGK-001 CP001–CP026 Multilingual Frozen",
  enabled: true,
  cpIds: [...cpIds],
  supportedLanguages,
  supportedDifficulties: [...supportedDifficulties],
  difficultyFilterSupported: true,
  runtimeMode: PGK_001_QUESTION_STUDIO_RUNTIME_MODE_V1,
  supportedRuntimeModes: [PGK_001_QUESTION_STUDIO_RUNTIME_MODE_V1],
  reviewSurfaceRequired: true,
  manualApprovalRequired: lifecycle.manualApprovalRequired,
  questionBankStatus: lifecycle.questionBankStatus,
  questionBankWritable: lifecycle.questionBankWritable,
  questionBankAcceptanceMode: lifecycle.questionBankAcceptanceMode,
  questionBankAcceptanceAuthority: lifecycle.questionBankAcceptanceAuthority,
  testEligibility: lifecycle.testEligibility,
  testEligible: lifecycle.testEligible,
  mockTestEligible: lifecycle.mockTestEligible,
  publiclyPublishable: lifecycle.publiclyPublishable,
  automaticStudentPublication: lifecycle.automaticStudentPublication,
  productionReleaseAuthorized: lifecycle.productionReleaseAuthorized,
  metadata: {
    ...lifecycle,
    registrationAuthorityId: PGK_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
    authoringReviewApproved: true,
    chapterContentComplete: true,
    englishEditorialComplete: true,
    hindiEditorialComplete: true,
    punjabiEditorialComplete: true,
    multilingualLocalizationComplete: true,
    reviewOnly: false,
    fullReleaseEnabled: true,
    frozenCorpusOnly: true,
    immutableCorpus: true,
    deterministicSelection: true,
    selectionWithoutReplacement: true,
    revisionPolicy: PGK_001_REVISION_POLICY_V1,
    permanentQlIds: qlIds,
    qlCount: qlIds.length,
    cpIds: [...cpIds],
    cpCount: cpIds.length,
    englishQuestionCount: pgkActiveCorpora.en.length,
    hindiQuestionCount: pgkActiveCorpora.hi.length,
    punjabiQuestionCount: pgkActiveCorpora.pa.length,
    multilingualReviewSurfaceCount:
      pgkActiveCorpora.en.length * supportedLanguages.length,
    englishFreezeAuthorityId: PGK_001_ENGLISH_FREEZE_AUTHORITY_V1,
    frozenPayloadsPerPermanentQl: 6,
    activePayloadsByQl: Object.fromEntries(qlIds.map(id => [id,
      pgkActiveCorpora.en.filter(q => q.qlId === id).length +
      (/^PGK-001-QL-(14[0-9]|15[0-3])$/.test(id)
        ? extensionsFor("en").filter(q => pgkLanguageLiteratureQl(q.questionId) === id).length : 0) +
      (id === "PGK-001-QL-175"
        ? extensionsFor("en").filter(q => pgkDistrictsQl(q.questionId) === id).length : 0) +
      (/^PGK-001-QL-16[1-7]$/.test(id)
        ? extensionsFor("en").filter(q => pgkFestivalsQl(q.questionId) === id).length : 0) +
      (/^PGK-001-QL-(15[4-9]|160)$/.test(id)
        ? extensionsFor("en").filter(q => pgkCultureQl(q.questionId) === id).length : 0) +
      (/^PGK-001-QL-11[2-8]$/.test(id)
        ? extensionsFor("en").filter(q => pgkReformExtensionQl(q.questionId) === id).length : 0) +
      (/^PGK-001-QL-(119|12[0-5])$/.test(id)
        ? extensionsFor("en").filter(q => pgkPartitionExtensionQl(q.questionId) === id).length : 0) +
      (id === "PGK-001-QL-099" || id === "PGK-001-QL-104"
        ? extensionsFor("en").filter(q => pgkRanjitExtensionQl(q.questionId) === id).length : 0) +
      (id === "PGK-001-QL-091" || id === "PGK-001-QL-095"
        ? extensionsFor("en").filter(q => pgkMislExtensionQl(q.questionId) === id).length : 0) +
      (id === "PGK-001-QL-087" ? extensionsFor("en").filter(q => pgkBandaExtensionQl(q.questionId) === id).length : 0) +
      (/^PGK-001-QL-0(7[7-9]|8[0-3])$/.test(id)
        ? extensionsFor("en").filter(q => pgkGuruExtensionQl(q.questionId) === id).length : 0),
    ])),
    warsQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === warsCp).length,
    reformQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === reformCp).length +
      extensionsFor("en").filter(q => pgkReformExtensionQl(q.questionId)).length,
    polityQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === polityCp).length,
    censusQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === censusCp).length,
    languageQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === languageCp).length +
      extensionsFor("en").filter(q => q.cpId === languageCp && pgkLanguageLiteratureQl(q.questionId)).length,
    literatureQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === literatureCp).length +
      extensionsFor("en").filter(q => q.cpId === literatureCp && pgkLanguageLiteratureQl(q.questionId)).length,
    cultureQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === cultureCp).length +
      extensionsFor("en").filter(q => q.cpId === cultureCp && pgkCultureQl(q.questionId)).length,
    festivalsQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === festivalsCp).length +
      extensionsFor("en").filter(q => q.cpId === festivalsCp && pgkFestivalsQl(q.questionId)).length,
    sportsQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === sportsCp).length,
    districtsQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === districtsCp).length +
      extensionsFor("en").filter(q => q.cpId === districtsCp && pgkDistrictsQl(q.questionId)).length,
    partitionQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === partitionCp).length +
      extensionsFor("en").filter(q => pgkPartitionExtensionQl(q.questionId)).length,
    ranjitQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === ranjitCp).length +
      extensionsFor("en").filter(q => pgkRanjitExtensionQl(q.questionId)).length,
    mislQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === mislCp).length +
      extensionsFor("en").filter(q => pgkMislExtensionQl(q.questionId)).length,
    bandaQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === bandaCp).length +
      extensionsFor("en").filter(q => pgkBandaExtensionQl(q.questionId)).length,
    guruQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === guruCp).length +
      extensionsFor("en").filter(q => pgkGuruExtensionQl(q.questionId)).length,
    irrigationQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === irrigationCp).length,
    medievalQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === medievalCp).length +
      extensionsFor("en").filter(q => pgkMedievalGapQl(q.questionId)).length,
    ancientQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === ancientCp).length +
      extensionsFor("en").filter(q => pgkAncientGapQl(q.questionId)).length,
    industryQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === industryCp).length,
    agricultureQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === agricultureCp).length +
      extensionsFor("en").filter(q => pgkAgricultureGapQl(q.questionId)).length,
    wildlifeQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === wildlifeCp).length +
      extensionsFor("en").filter(q => pgkWildlifeGapQl(q.questionId)).length,
    climateQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === climateCp).length,
    riverQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === riverCp).length +
      extensionsFor("en").filter(q => pgkRiverGapQl(q.questionId)).length,
    regionQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === regionCp).length,
    administrationQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === adminCp).length,
    profileQuestionCount: pgkActiveCorpora.en.filter(q => q.cpId === profileCp).length,
    supportedDifficulties: [...supportedDifficulties],
    productionDifficultyClaimsAuthorized: false,
  },
};

export const PGK_001_STANDARD_REVIEW_ONLY_PACKAGE_V1 = PGK_001_PRODUCTION_PACKAGE_V1;

export function isPgk001QuestionStudioRequestV1(request: QuestionStudioGenerationRequest) {
  const packageId = String(request.packageId ?? "").trim().toUpperCase();
  if (packageId) return packageId === PGK_001_QUESTION_STUDIO_PACKAGE_ID_V1;

  const values = selectorValues(request);
  const subject = String(request.subject ?? "").trim().toLowerCase();
  const topic = String(request.topic ?? "").trim().toLowerCase();
  const subtopic = String(request.subtopic ?? "").trim().toLowerCase();

  return (
    values.some((value) =>
      value.startsWith("PGK-001-CP-") ||
      /^PGK-001-CP\d{3}$/.test(value) ||
      qlIds.includes(value)
    ) ||
    (subject === "static gk" && (topic === "punjab gk" || topic === "punjab general knowledge") &&
      (!subtopic || subtopic === "complete chapter")) ||
    ((topic === "punjab gk" || topic === "punjab general knowledge") &&
      (!subtopic || subtopic === "complete chapter"))
  );
}

export const knowledgeV1Pgk001QuestionStudioAdapterV1: QuestionStudioEngineAdapter = {
  engineId: "knowledge-v1",

  listPackages() {
    return [PGK_001_PRODUCTION_PACKAGE_V1];
  },

  async generate(request: QuestionStudioGenerationRequest): Promise<QuestionStudioGenerationResult> {
    const packageId = String(request.packageId ?? "").trim().toUpperCase();
    if (packageId && packageId !== PGK_001_QUESTION_STUDIO_PACKAGE_ID_V1) {
      throw new Error(`knowledge-v1 PGK-001 adapter cannot generate package ${String(request.packageId)}`);
    }
    if (request.runtimeMode && request.runtimeMode !== PGK_001_QUESTION_STUDIO_RUNTIME_MODE_V1) {
      throw new Error(`PGK-001 only supports ${PGK_001_QUESTION_STUDIO_RUNTIME_MODE_V1} runtime`);
    }

    const language = normalizeLanguage(request.language);
    const count = normalizeCount(request.count);
    const difficulty = normalizeDifficulty(request.difficulty);
    const { qlId, cpId } = normalizeSelectors(request);
    const seed = request.seed?.trim() || "pgk-001-question-studio-freeze-v1";

    const languageCorpus = pgkActiveCorpora[language];

    const excluded = request.pgkExcludedQuestionIds;
    const blocked = new Set(excluded ? pgkConflictingIds(excluded, language) : []);
    const seen = new Set<string>();
    const firstOccurrence = (q: Parameters<typeof pgkFreshKey>[0]) => {
      const key = pgkFreshKey(q);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    };
    const candidates = languageCorpus.filter(
      (question) =>
        !blocked.has(question.questionId) &&
        (!cpId || question.cpId === cpId) &&
        (!qlId || question.qlId === qlId) &&
        (difficulty === "Mixed" || question.difficulty === difficulty),
    );

    // Filter before grouping so a different checkpoint cannot hide a valid match.
    // Select among equivalent variants only after CP/QL/difficulty filtering.
    // Different seeds can choose either banked variant without serving both.
    const riverDraw = cpId === riverCp || (!!qlId && riverRows.some(row =>
      qlId === "PGK-001-QL-" + String(row.ql).padStart(3, "0")));
    const wildlifeDraw = cpId === wildlifeCp || (!!qlId && wildlifeRows.some(row =>
      qlId === "PGK-001-QL-" + String(row.ql).padStart(3, "0")));
    const agricultureDraw = cpId === agricultureCp || (!!qlId && agricultureRows.some(row =>
      qlId === "PGK-001-QL-" + String(row.ql).padStart(3, "0")));
    const ancientDraw = cpId === ancientCp || (!!qlId && ancientRows.some(row =>
      qlId === "PGK-001-QL-" + String(row.ql).padStart(3, "0")));
    const medievalDraw = cpId === medievalCp || (!!qlId && medievalRows.some(row =>
      qlId === "PGK-001-QL-" + String(row.ql).padStart(3, "0")));
    const guruDraw = cpId === guruCp || (!!qlId && /^PGK-001-QL-0(7[7-9]|8[0-3])$/.test(qlId));
    const bandaDraw = cpId === bandaCp || (!!qlId && /^PGK-001-QL-0(8[4-9]|90)$/.test(qlId));
    const mislDraw = cpId === mislCp || (!!qlId && /^PGK-001-QL-09[1-7]$/.test(qlId));
    const ranjitDraw = cpId === ranjitCp || (!!qlId && /^PGK-001-QL-(09[89]|10[0-4])$/.test(qlId));
    const reformDraw = cpId === reformCp || (!!qlId && /^PGK-001-QL-11[2-8]$/.test(qlId));
    const partitionDraw = cpId === partitionCp || (!!qlId && /^PGK-001-QL-(119|12[0-5])$/.test(qlId));
    const literaryDraw = cpId === languageCp || cpId === literatureCp;
    const mixedDraw = cpId === districtsCp || cpId === festivalsCp || cpId === cultureCp || literaryDraw || partitionDraw || reformDraw || ranjitDraw || mislDraw || bandaDraw || guruDraw || riverDraw || wildlifeDraw || agricultureDraw || ancientDraw || medievalDraw;
    const extras = qlId && !mixedDraw ? [] : extensionsFor(language).filter(q =>
      (!cpId || q.cpId === cpId) &&
      (q.cpId !== warsCp || !replacedWarsIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== reformCp || !replacedReformIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== polityCp || !replacedPolityIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== censusCp || !replacedCensusIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== languageCp || !replacedLanguageIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== literatureCp || !replacedLiteratureIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== cultureCp || !replacedCultureIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== festivalsCp || !replacedFestivalsIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== sportsCp || !replacedSportsIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== districtsCp || !replacedDistrictsIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== partitionCp || !replacedPartitionIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== ranjitCp || !replacedRanjitIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== mislCp || !replacedMislIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== bandaCp || !replacedBandaIds.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== guruCp || !!pgkGuruExtensionQl(q.questionId)) &&
      (!qlId || (pgkDistrictsQl(q.questionId) ?? pgkFestivalsQl(q.questionId) ?? pgkCultureQl(q.questionId) ?? pgkLanguageLiteratureQl(q.questionId) ?? pgkPartitionExtensionQl(q.questionId) ?? pgkReformExtensionQl(q.questionId) ?? pgkRanjitExtensionQl(q.questionId) ?? pgkMislExtensionQl(q.questionId) ?? pgkBandaExtensionQl(q.questionId) ?? pgkGuruExtensionQl(q.questionId) ?? pgkRiverGapQl(q.questionId) ?? pgkWildlifeGapQl(q.questionId) ?? pgkAgricultureGapQl(q.questionId) ??
        pgkAncientGapQl(q.questionId) ?? pgkMedievalGapQl(q.questionId)) === qlId) &&
      !blocked.has(q.questionId) &&
      (difficulty === "Mixed" || q.difficulty === difficulty) &&
      !retiredAdminGaps.has(pgkBaseId(q.questionId)) &&
      !retiredRegionGaps.has(pgkBaseId(q.questionId)) &&
      (q.cpId !== irrigationCp || !retiredIrrigationExtensions.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== climateCp || !retiredClimateExtensions.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== wildlifeCp || !retiredWildlifeExtensions.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== agricultureCp || !retiredAgricultureExtensions.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== industryCp || !retiredIndustryExtensions.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== ancientCp || !retiredAncientExtensions.has(pgkBaseId(q.questionId))) &&
      (q.cpId !== medievalCp || !retiredMedievalExtensions.has(pgkBaseId(q.questionId))) &&
      !retiredRiverExtensions.has(pgkBaseId(q.questionId)));

    // Rank banked gaps alongside revised questions before grouping. Otherwise a
    // core variant would permanently hide the corresponding banked gap.
    const ranked = cpId === profileCp ? deterministicShuffle(candidates, seed + ":profile")
      : cpId === adminCp ? deterministicShuffle(candidates, seed + ":administration")
      : cpId === regionCp ? deterministicShuffle(candidates, seed + ":regions")
      : cpId === irrigationCp || (qlId && candidates[0]?.cpId === irrigationCp) ? deterministicShuffle(candidates, seed + ":irrigation")
      : cpId === climateCp || (qlId && candidates[0]?.cpId === climateCp) ? deterministicShuffle(candidates, seed + ":climate")
      : mixedDraw ? deterministicShuffle([...candidates, ...extras], seed + (cpId === districtsCp || cpId === festivalsCp || cpId === cultureCp || literaryDraw ? ":" + cpId : partitionDraw ? ":partition" : reformDraw ? ":reform" : ranjitDraw ? ":ranjit" : mislDraw ? ":misls" : bandaDraw ? ":banda" : guruDraw ? ":gurus" : riverDraw ? ":rivers" : agricultureDraw ? ":agriculture" : ancientDraw ? ":ancient" : medievalDraw ? ":medieval" : ":wildlife")) : candidates;
    const unique = ranked.filter(q => (excluded || q.cpId === polityCp || q.cpId === censusCp || q.cpId === languageCp || q.cpId === literatureCp || q.cpId === cultureCp || q.cpId === festivalsCp || q.cpId === sportsCp || q.cpId === districtsCp || q.cpId === partitionCp || q.cpId === reformCp || q.cpId === warsCp || q.cpId === ranjitCp || q.cpId === mislCp || q.cpId === bandaCp || q.cpId === guruCp || q.cpId === profileCp || q.cpId === adminCp ||
      q.cpId === regionCp || q.cpId === riverCp || q.cpId === irrigationCp || q.cpId === climateCp || q.cpId === wildlifeCp ||
      q.cpId === agricultureCp || q.cpId === industryCp || q.cpId === ancientCp || q.cpId === medievalCp || isReviewedFact(q.questionId) ||
      regionCrossAliases.has(pgkBaseId(q.questionId))) ? firstOccurrence(q) : true);
    const distinct = unique.filter((q): q is RegisteredPgkQuestion => !("kind" in q));
    const extPool = mixedDraw ? unique.filter(q => "kind" in q) : extras.filter(q =>
      (!excluded && q.cpId !== polityCp && q.cpId !== censusCp && q.cpId !== languageCp && q.cpId !== literatureCp && q.cpId !== cultureCp && q.cpId !== festivalsCp && q.cpId !== sportsCp && q.cpId !== districtsCp && q.cpId !== partitionCp && q.cpId !== reformCp && q.cpId !== warsCp && q.cpId !== ranjitCp && q.cpId !== mislCp && q.cpId !== bandaCp && q.cpId !== guruCp && !isReviewedFact(q.questionId) && !adminGapAliases.has(pgkBaseId(q.questionId))) || firstOccurrence(q));
    if (excluded && count > distinct.length + extPool.length) {
      throw Object.assign(new Error(
        `Only ${distinct.length + extPool.length} unused Punjab GK questions remain for ${cpId ?? "this chapter"} (${difficulty}). Reduce the count or change the filters.`,
      ), { statusCode: 422, code: "PGK_UNUSED_POOL_EXHAUSTED" });
    }
    if (!candidates.length && !extPool.length) throw new Error(`PGK-001 selectors produced no ${difficulty} frozen questions`);
    if (count > distinct.length + extPool.length) {
      throw new Error(
        `PGK-001 cannot fill ${count} questions from a ${distinct.length + extPool.length}-question pool without repeats`,
      );
    }

    const share = extPool.length / (distinct.length + extPool.length || 1);
    const slots = Array.from({ length: 1000 }, (_, j) => j);
    const flagged: number[] = [];
    for (let i = 0; i < count; i += 1) {
      if (deterministicShuffle(slots, `${seed}:ext-slot:${i}`)[0]! / 1000 < share) flagged.push(i);
    }
    let extCount = Math.min(flagged.length, extPool.length);
    extCount = Math.max(extCount, count - distinct.length);
    const extSlots = new Set(flagged.slice(0, extCount));
    for (let i = count - 1; extSlots.size < extCount && i >= 0; i -= 1) extSlots.add(i);

    const coreSelected = deterministicShuffle(
      distinct,
      `${seed}:${cpId ?? "ALL_CPS"}:${qlId ?? "ALL_QLS"}:${difficulty}`,
    ).slice(0, count - extCount);
    const extSelected = deterministicShuffle(
      extPool,
      `${seed}:ext:${cpId ?? "ALL_CPS"}:${difficulty}`,
    ).slice(0, extCount);
    let coreAt = 0;
    let extAt = 0;
    const selected: Array<(typeof coreSelected)[number] | (typeof extSelected)[number]> = [];
    for (let i = 0; i < count; i += 1) {
      selected.push(extSlots.has(i) ? extSelected[extAt++]! : coreSelected[coreAt++]!);
    }

    const questions = selected.map((question) => "kind" in question
      ? pgkExtensionPayload(question.questionId, language as "en" | "hi" | "pa")
      : ({
      ...lifecycle,
      id: question.questionId,
      questionId: question.questionId,
      questionLanguageId: question.questionId,
      canonicalProblemId: question.englishQuestionId,
      packageId: PGK_001_QUESTION_STUDIO_PACKAGE_ID_V1,
      patternId: question.qlId,
      qlId: question.qlId,
      cpId: question.cpId,
      subject: "Static GK",
      topic: "Punjab GK",
      subtopic: "Complete Chapter",
      language,
      locale: localeFor(language),
      stem: question.stem,
      text: question.stem,
      options: [...question.options],
      correctIndex: question.correctIndex,
      correct: question.correctIndex,
      canonicalAnswer: question.canonicalAnswer,
      answer: question.canonicalAnswer,
      explanation: question.explanation,
      difficulty: question.difficulty,
      difficultyLabel: question.difficulty,
      sourceIds: [...question.sourceIds],
      sourceFactIds: [...question.sourceFactIds],
      registrationStatus: "REGISTERED_PRODUCTION_READY",
      registrationAuthorityId: PGK_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
      authoringReviewApproved: true,
      questionStudioDiscoverable: true,
      questionStudioGenerationEnabled: true,
      reviewOnly: false,
      runtimeRegistered: true,
      readOnly: false,
      revisionPolicy: PGK_001_REVISION_POLICY_V1,
      englishFreezeAuthorityId: PGK_001_ENGLISH_FREEZE_AUTHORITY_V1,
      multilingualLocalizationApproved: true,
      productionReleased: true,
    }));

    return {
      questions,
      generationContext: {
        ...lifecycle,
        engineId: "knowledge-v1",
        packageId: PGK_001_QUESTION_STUDIO_PACKAGE_ID_V1,
        runtimeMode: PGK_001_QUESTION_STUDIO_RUNTIME_MODE_V1,
        registrationStatus: "REGISTERED_PRODUCTION_READY",
        registrationAuthorityId: PGK_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
        authoringReviewApproved: true,
        chapterContentComplete: true,
        multilingualLocalizationComplete: true,
        englishFreezeAuthorityId: PGK_001_ENGLISH_FREEZE_AUTHORITY_V1,
        reviewOnly: false,
        fullReleaseEnabled: true,
        frozenCorpusOnly: true,
        immutableCorpus: true,
        deterministicSelection: true,
        selectionWithoutReplacement: true,
        revisionPolicy: PGK_001_REVISION_POLICY_V1,
        language,
        difficulty,
        cpId: cpId ?? null,
        qlId: qlId ?? null,
        seed,
        requestedCount: count,
        candidateCount: distinct.length + extPool.length,
        extensionCandidateCount: extPool.length,
        extensionQuestionCount: extCount,
        frozenCoreModified: false,
        corpusQuestionCount: languageCorpus.length,
        englishFrozenQuestionCount: PGK_001_QUESTION_STUDIO_CORPUS_V1.length,
        multilingualReviewSurfaceCount:
          pgkActiveCorpora.en.length * supportedLanguages.length,
        cpCount: cpIds.length,
        qlCount: qlIds.length,
      },
    };
  },
};
