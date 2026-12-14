/**
 * Data Sufficiency (DSF-001) exam-standard Question Studio runtime.
 *
 * Every question is built from a solved model: the lane works out, for every
 * group of statements, whether the answer is fixed, and the explanation shows
 * why in plain words (a solution, or two cases that both fit). Questions come
 * in English, Hindi and Punjabi from the same model.
 *
 * Forms:
 * - Banking (IBPS / SBI / RRB), the default: two statements with the five
 *   standard options in the standard order, or three statements (DSF-QL-002)
 *   with five options naming exactly which statements are sufficient.
 * - SSC: two statements with four options (no "each statement alone").
 *
 * The output keeps the field names of the DSF-CP-017 review runtime, so the
 * studio screens, review queue and tests read it the same way.
 */

import { createHash } from "node:crypto";

import {
  DSF_CP017_LANES,
  type DsfCp017QuestionStudioInput,
} from "../DSF-CP-017/question-studio-review-v1.ts";
import {
  buildItem, familyKey, hashText, makeRng, SSC_CLASSES, THREE_FAMILY_POOL, TWO_CLASSES,
  type Difficulty, type DsCase, type DsxItem, type DsxLane, type DsxProfile, type DsxQlId, type Lang, type LaneRequest, type Tri,
} from "./core.ts";
import { BLOOD_LANE } from "./lanes/blood.ts";
import { CALENDAR_LANE } from "./lanes/calendar.ts";
import { CODING_LANE } from "./lanes/coding.ts";
import { DIRECTION_LANE } from "./lanes/direction.ts";
import { INEQUALITY_LANE } from "./lanes/inequality.ts";
import { ORDER_LANE } from "./lanes/order.ts";
import { SEATING_LANE } from "./lanes/seating.ts";
import { QUANT_LANES } from "./quant/lanes.ts";

export const DSF_EXAM_V2_AUTHORITY = "DSF_001_EXAM_STANDARD_QUESTION_STUDIO_V2" as const;
export const DSF_EXAM_V2_PACKAGE_ID = "DSF-001" as const;
export const DSF_EXAM_V2_CHECKPOINT_ID = "DSF-CP-017" as const;
export const DSF_EXAM_V2_LANGUAGES = ["en", "hi", "pa"] as const;
export const DSF_EXAM_V2_DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;
export const DSF_EXAM_V2_PROFILES = ["BANKING", "SSC"] as const;

/** Every lane, in the order of the DSF-CP-017 lane list. */
const ALL_LANES: readonly DsxLane[] = [
  ...QUANT_LANES,
  ORDER_LANE, DIRECTION_LANE, BLOOD_LANE, INEQUALITY_LANE, SEATING_LANE, CODING_LANE, CALENDAR_LANE,
];

interface LaneEntry {
  readonly lane: DsxLane;
  readonly checkpointId: string;
}

export const DSF_EXAM_V2_LANES: readonly LaneEntry[] = Object.freeze(DSF_CP017_LANES.map((legacy) => {
  const lane = ALL_LANES.find((entry) => entry.laneId === legacy.laneId);
  if (!lane) throw new Error(`DSF exam-v2 has no lane for ${legacy.laneId}.`);
  return Object.freeze({ lane, checkpointId: legacy.checkpointId });
}));

if (DSF_EXAM_V2_LANES.length !== ALL_LANES.length) throw new Error("DSF exam-v2 lane list and DSF-CP-017 lane list differ.");

export interface DsfExamV2Input extends DsfCp017QuestionStudioInput {
  readonly examProfile?: string;
  readonly exam?: string;
  readonly statementCount?: number | string;
}

export const DSF_EXAM_V2_PACKAGE = Object.freeze({
  id: DSF_EXAM_V2_PACKAGE_ID,
  packageId: DSF_EXAM_V2_PACKAGE_ID,
  type: "reasoning-v1" as const,
  section: "Reasoning" as const,
  domain: "reasoning" as const,
  subject: "Reasoning Ability" as const,
  topic: "Reasoning" as const,
  subtopic: "Data Sufficiency" as const,
  name: "DSF-001 Data Sufficiency",
  label: "Data Sufficiency — two- and three-statement questions (banking and SSC forms)",
  generationDomain: "reasoning-v1" as const,
  integrationAuthority: DSF_EXAM_V2_AUTHORITY,
  integrationCheckpointId: DSF_EXAM_V2_CHECKPOINT_ID,
  cpIds: Object.freeze([...new Set(DSF_EXAM_V2_LANES.map((entry) => entry.checkpointId)), DSF_EXAM_V2_CHECKPOINT_ID]),
  canonicalProblems: Object.freeze(DSF_EXAM_V2_LANES.map(({ lane, checkpointId }) => Object.freeze({
    id: lane.laneId,
    label: lane.label,
    checkpointId,
    qlId: "DSF-QL-001" as const,
    supportedQlIds: lane.supportsThree ? (["DSF-QL-001", "DSF-QL-002"] as const) : (["DSF-QL-001"] as const),
    domainFamily: lane.domainFamily,
    sourceChapter: lane.sourceChapter,
    families: lane.families,
    supportedLanguages: DSF_EXAM_V2_LANGUAGES,
  }))),
  laneCount: DSF_EXAM_V2_LANES.length,
  permanentQlIds: ["DSF-QL-001", "DSF-QL-002"] as const,
  permanentQlCount: 2,
  generatableQlIds: ["DSF-QL-001", "DSF-QL-002"] as const,
  runtimeDeferredQlIds: [] as const,
  nextAvailableQlId: "DSF-QL-003" as const,
  supportedLanguages: DSF_EXAM_V2_LANGUAGES,
  supportedDifficulties: DSF_EXAM_V2_DIFFICULTIES,
  examProfiles: DSF_EXAM_V2_PROFILES,
  defaultExamProfile: "BANKING" as const,
  enabled: true as const,
  questionStudioVisible: true as const,
  questionStudioDiscoverable: true as const,
  questionStudioGenerationEnabled: true as const,
  persistenceAllowed: true as const,
  runtimeMode: "EXAM_STANDARD_QL001_QL002" as const,
  reviewStatus: "QUESTION_STUDIO_REVIEW_CONNECTED" as const,
  reviewOnly: true as const,
  manualApprovalRequired: true as const,
  questionBankStatus: "NOT_STORED" as const,
  questionBankWritable: false as const,
  testEligibility: "INELIGIBLE" as const,
  testEligible: false as const,
  mockTestEligible: false as const,
  publiclyPublishable: false as const,
  automaticStudentPublication: false as const,
  ql002RuntimeStatus: "QUESTION_STUDIO_REVIEW_ENABLED_ALL_LANES" as const,
});

// ---------------------------------------------------------------- request parsing

function text(value: unknown): string {
  return typeof value === "string" || typeof value === "number" ? String(value).trim() : "";
}

function normalizeLanguage(value: unknown): Lang {
  const language = text(value).toLowerCase() || "en";
  if (language === "en" || language === "hi" || language === "pa") return language;
  throw new Error(`Unsupported Data Sufficiency language '${language}'.`);
}

function normalizeDifficulty(value: unknown): Difficulty | undefined {
  const value2 = text(value).toLowerCase();
  if (!value2) return undefined;
  if (value2 === "easy") return "Easy";
  if (value2 === "medium" || value2 === "moderate") return "Medium";
  if (value2 === "hard") return "Hard";
  throw new Error(`Unsupported Data Sufficiency difficulty '${String(value)}'.`);
}

/** Same reading of exam names as the verbal exam-v2 runtime. */
export function dsfProfileOf(...values: readonly unknown[]): DsxProfile | undefined {
  for (const value of values) {
    const lower = text(value).toLowerCase();
    if (!lower) continue;
    if (/bank|ibps|sbi|rbi|\bpo\b|clerk|2x5|3x5|five/u.test(lower)) return "BANKING";
    if (/ssc|cgl|chsl|cpo|mts|railway|rrb ntpc|ntpc|punjab|psssb|ppsc|police|2x4|four/u.test(lower)) return "SSC";
  }
  return undefined;
}

function requestedQl(input: DsfExamV2Input): DsxQlId | undefined {
  const candidates = [input.qlId, input.patternId, input.canonicalProblemId].map((value) => text(value).toUpperCase()).filter(Boolean);
  const ql = candidates.find((value) => value.startsWith("DSF-QL-"));
  if (!ql) {
    const count = text(input.statementCount);
    if (count === "3") return "DSF-QL-002";
    if (count === "2") return "DSF-QL-001";
    return undefined;
  }
  if (ql === "DSF-QL-001" || ql === "DSF-QL-002") return ql;
  throw new Error(`Unsupported Data Sufficiency QL '${ql}'.`);
}

function laneById(value: unknown): LaneEntry | undefined {
  const id = text(value).toUpperCase();
  if (!id || id.startsWith("DSF-QL-")) return undefined;
  return DSF_EXAM_V2_LANES.find((entry) => entry.lane.laneId === id);
}

function candidateLanes(input: DsfExamV2Input, ql: DsxQlId): readonly LaneEntry[] {
  const explicit = laneById(input.laneId) ?? laneById(input.canonicalProblemId);
  if (input.laneId && !explicit) throw new Error(`Unsupported Data Sufficiency lane '${input.laneId}'.`);
  if (input.canonicalProblemId && !text(input.canonicalProblemId).toUpperCase().startsWith("DSF-QL-") && !explicit) {
    throw new Error(`Unsupported Data Sufficiency canonical problem '${input.canonicalProblemId}'.`);
  }
  const fits = (entry: LaneEntry) => ql === "DSF-QL-001" || entry.lane.supportsThree;
  if (explicit) {
    if (!fits(explicit)) throw new Error(`${explicit.lane.laneId} does not build three-statement questions.`);
    return [explicit];
  }
  const checkpoint = text(input.cpId).toUpperCase();
  const lanes = DSF_EXAM_V2_LANES.filter((entry) => fits(entry) && (!checkpoint || checkpoint === DSF_EXAM_V2_CHECKPOINT_ID || entry.checkpointId === checkpoint));
  if (!lanes.length) throw new Error(`Checkpoint '${checkpoint}' has no Data Sufficiency lanes.`);
  return lanes;
}

// ---------------------------------------------------------------- learner text

const DIRECTIONS = {
  two: {
    en: "The question below is followed by two statements numbered I and II. Decide whether the data given in the statements are sufficient to answer the question.",
    hi: "नीचे दिए गए प्रश्न के बाद दो कथन I और II दिए गए हैं। तय कीजिए कि कथनों में दिए गए आँकड़े प्रश्न का उत्तर देने के लिए पर्याप्त हैं या नहीं।",
    pa: "ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਤੋਂ ਬਾਅਦ ਦੋ ਕਥਨ I ਅਤੇ II ਦਿੱਤੇ ਗਏ ਹਨ। ਫ਼ੈਸਲਾ ਕਰੋ ਕਿ ਕਥਨਾਂ ਵਿੱਚ ਦਿੱਤੇ ਅੰਕੜੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ਹਨ ਜਾਂ ਨਹੀਂ।",
  },
  three: {
    en: "The question below is followed by three statements numbered I, II and III. Decide which of the statements are sufficient to answer the question.",
    hi: "नीचे दिए गए प्रश्न के बाद तीन कथन I, II और III दिए गए हैं। तय कीजिए कि कौन-से कथन प्रश्न का उत्तर देने के लिए पर्याप्त हैं।",
    pa: "ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਤੋਂ ਬਾਅਦ ਤਿੰਨ ਕਥਨ I, II ਅਤੇ III ਦਿੱਤੇ ਗਏ ਹਨ। ਫ਼ੈਸਲਾ ਕਰੋ ਕਿ ਕਿਹੜੇ ਕਥਨ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ਹਨ।",
  },
} as const;

const ROMAN = ["I", "II", "III"] as const;
const LOCALE: Record<Lang, string> = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" };

function pick(value: Tri | undefined, lang: Lang): string {
  return value ? value[lang].trim() : "";
}

function normalizeItem(entry: LaneEntry, item: DsxItem, lang: Lang, seed: number) {
  const { lane, checkpointId } = entry;
  const dsCase: DsCase = item.dsCase;
  const stem = [pick(dsCase.intro, lang), pick(dsCase.question, lang)].filter(Boolean).join("\n");
  const statements = Object.freeze(dsCase.statements.map((statement, index) => Object.freeze({ id: ROMAN[index]!, text: statement[lang].trim() })));
  const optionDetails = Object.freeze(item.options.map((option) => Object.freeze({
    label: option.key,
    text: option.text[lang],
    isCorrect: option.isCorrect,
    semanticClass: option.semanticClass,
  })));
  const correctIndex = item.correctIndex;
  const explanation = item.explanation[lang];
  const sourceGenerationIdentity = `${lane.laneId}:${item.formId}:${dsCase.signature}`;
  const questionId = `DSF-QSX-${createHash("sha256").update(`${DSF_EXAM_V2_AUTHORITY}:${lang}:${sourceGenerationIdentity}`).digest("hex").slice(0, 24)}`;
  const questionPrompt = (item.statementCount === 3 ? DIRECTIONS.three : DIRECTIONS.two)[lang];
  const shared = {
    generationDomain: "reasoning-v1" as const,
    packageId: DSF_EXAM_V2_PACKAGE_ID,
    laneId: lane.laneId,
    sourceCheckpointId: checkpointId,
    integrationCheckpointId: DSF_EXAM_V2_CHECKPOINT_ID,
    qlId: item.qlId,
    sourceChapterId: lane.sourceChapter,
    solveMode: dsCase.familyId,
    semanticClass: item.canonicalAnswer,
    difficulty: dsCase.difficulty,
    language: lang,
    locale: LOCALE[lang],
    examProfile: item.profile,
    formId: item.formId,
    integrationAuthority: DSF_EXAM_V2_AUTHORITY,
    questionStudioDiscoverable: true as const,
    persistenceAllowed: true as const,
    reviewOnly: true as const,
    manualApprovalRequired: true as const,
    questionBankStatus: "NOT_STORED" as const,
    questionBankWritable: false as const,
    testEligibility: "INELIGIBLE" as const,
    testEligible: false as const,
    mockTestEligible: false as const,
    publiclyPublishable: false as const,
    automaticStudentPublication: false as const,
  };
  return Object.freeze({
    text: [stem, ...statements.map((statement) => `${statement.id}. ${statement.text}`)].join("\n"),
    stem,
    questionPrompt,
    directions: questionPrompt,
    statements,
    statementCount: item.statementCount,
    options: Object.freeze(optionDetails.map((option) => option.text)),
    optionDetails,
    optionCount: optionDetails.length,
    correct: correctIndex,
    correctIndex,
    answer: optionDetails[correctIndex]!.text,
    canonicalAnswer: item.canonicalAnswer,
    explanation,
    richExplanation: Object.freeze({ steps: Object.freeze(explanation.split("\n")) }),
    difficulty: dsCase.difficulty,
    difficultyLabel: dsCase.difficulty,
    renderer: "TEXT_MATH" as const,
    packageId: DSF_EXAM_V2_PACKAGE_ID,
    patternId: item.qlId,
    qlId: item.qlId,
    qlName: item.qlId === "DSF-QL-002" ? "Three-statement minimal sufficiency" : "Two-statement target determinacy",
    canonicalProblemId: lane.laneId,
    laneId: lane.laneId,
    laneLabel: lane.label,
    checkpointId: DSF_EXAM_V2_CHECKPOINT_ID,
    sourceCheckpointId: checkpointId,
    sourceChapterId: lane.sourceChapter,
    solveMode: dsCase.familyId,
    familyId: dsCase.familyId,
    targetKind: dsCase.familyId,
    domainFamily: lane.domainFamily,
    contextId: lane.laneId,
    examProfile: item.profile,
    formId: item.formId,
    topic: "Reasoning" as const,
    subtopic: "Data Sufficiency" as const,
    subject: "Reasoning Ability" as const,
    language: lang,
    locale: LOCALE[lang],
    seed,
    generationSeed: seed,
    questionId,
    questionLanguageId: questionId,
    sourceGenerationIdentity,
    contentFingerprint: createHash("sha256").update(`${lang}:${stem}:${statements.map((s) => s.text).join("|")}`).digest("hex").slice(0, 32),
    editorialSurfaceVersion: "DSF_EXAM_V2" as const,
    model: dsCase.model,
    integrationAuthority: DSF_EXAM_V2_AUTHORITY,
    integrationCheckpointId: DSF_EXAM_V2_CHECKPOINT_ID,
    runtimeMode: DSF_EXAM_V2_PACKAGE.runtimeMode,
    reviewStatus: DSF_EXAM_V2_PACKAGE.reviewStatus,
    questionStudioRegistrationStatus: "REGISTERED" as const,
    questionStudioStagingStatus: "REVIEW_QUEUE_ENABLED" as const,
    questionStudioDiscoverable: true as const,
    questionStudioGenerationEnabled: true as const,
    persistenceAllowed: true as const,
    reviewOnly: true as const,
    manualApprovalRequired: true as const,
    questionBankStatus: "NOT_STORED" as const,
    questionBankWritable: false as const,
    testEligibility: "INELIGIBLE" as const,
    testEligible: false as const,
    mockTestEligible: false as const,
    publiclyPublishable: false as const,
    automaticStudentPublication: false as const,
    generationContext: Object.freeze({ ...shared, chapter: "Data Sufficiency" as const, editorialSurfaceVersion: "DSF_EXAM_V2" as const }),
  });
}

export type DsfExamV2Question = ReturnType<typeof normalizeItem>;

// ---------------------------------------------------------------- batch

/** Three-statement answers worth asking for: "each statement alone" cannot get four safe distractors. */
const THREE_TARGETS = THREE_FAMILY_POOL.map((family) => familyKey(family)).filter((key) => key !== "I|II|III");

/** How long to keep asking for one exact answer before taking whatever answer comes. */
const TARGET_ATTEMPTS = 60;
const MAX_ATTEMPTS = 12000;
/** One lane on its own either builds what was asked for quickly or not at all. */
const SINGLE_LANE_ATTEMPTS = 2500;

export function generateDsfExamV2Batch(input: DsfExamV2Input = {}) {
  const language = normalizeLanguage(input.language);
  const ql = requestedQl(input) ?? "DSF-QL-001";
  const profile: DsxProfile = dsfProfileOf(input.examProfile, input.exam, input.patternId) ?? "BANKING";
  if (ql === "DSF-QL-002" && profile === "SSC") {
    throw new Error("Three-statement Data Sufficiency (DSF-QL-002) is a banking-exam form. Choose a banking exam profile, or ask for two-statement questions for SSC.");
  }
  const difficulty = normalizeDifficulty(input.difficulty);
  const lanes = candidateLanes(input, ql);
  const count = Math.min(50, Math.max(1, Math.floor(Number(input.count ?? 5) || 5)));
  const seedText = text(input.seed) || "dsf-exam-v2";
  const statementCount: 2 | 3 = ql === "DSF-QL-002" ? 3 : 2;
  const classes = profile === "SSC" ? SSC_CLASSES : TWO_CLASSES;
  const offset = hashText(`${seedText}:answers`);
  const questions: DsfExamV2Question[] = [];
  const seen = new Set<string>();

  for (let itemIndex = 0; itemIndex < count; itemIndex += 1) {
    // Spread the correct answers across the batch, as a real paper does.
    const wanted = statementCount === 2 ? classes[(offset + itemIndex) % classes.length]! : THREE_TARGETS[(offset + itemIndex) % THREE_TARGETS.length]!;
    let found: DsfExamV2Question | undefined;
    let lastError: unknown;
    const maxAttempts = lanes.length === 1 ? SINGLE_LANE_ATTEMPTS : MAX_ATTEMPTS;
    for (let attempt = 0; attempt < maxAttempts && !found; attempt += 1) {
      const entry = lanes[hashText(`${seedText}:lane:${itemIndex}:${attempt}`) % lanes.length]!;
      const seed = hashText(`${DSF_EXAM_V2_AUTHORITY}:${seedText}:${itemIndex}:${attempt}`) & 0x7fffffff;
      const rng = makeRng(seed);
      // SSC papers never use "each statement alone", so that answer is never left open for them.
      const keepTarget = attempt < TARGET_ATTEMPTS;
      const request: LaneRequest = statementCount === 2
        ? { statementCount, targetClass: keepTarget ? (wanted as LaneRequest["targetClass"]) : profile === "SSC" ? classes[attempt % classes.length] : undefined, difficulty }
        : { statementCount, targetFamily: keepTarget ? wanted : undefined, difficulty };
      try {
        const dsCase = entry.lane.generate(rng, request);
        if (!dsCase) continue;
        if (difficulty && dsCase.difficulty !== difficulty) continue;
        const item = buildItem(dsCase, profile, rng);
        const question = normalizeItem(entry, item, language, seed);
        if (seen.has(question.sourceGenerationIdentity) || seen.has(question.contentFingerprint)) continue;
        found = question;
      } catch (error) {
        lastError = error;
      }
    }
    if (!found) {
      throw lastError instanceof Error
        ? new Error(`Unable to generate Data Sufficiency question ${itemIndex + 1}: ${lastError.message}`)
        : new Error(`Unable to build Data Sufficiency question ${itemIndex + 1} for ${lanes.length === 1 ? lanes[0]!.lane.laneId : "the chosen lanes"}${difficulty ? ` at ${difficulty} difficulty` : ""} with ${statementCount} statements. Try another difficulty or lane.`);
    }
    seen.add(found.sourceGenerationIdentity);
    seen.add(found.contentFingerprint);
    questions.push(found);
  }

  return Object.freeze({
    packageId: DSF_EXAM_V2_PACKAGE_ID,
    integrationAuthority: DSF_EXAM_V2_AUTHORITY,
    generationContext: Object.freeze({
      generationDomain: "reasoning-v1" as const,
      packageId: DSF_EXAM_V2_PACKAGE_ID,
      chapterId: "DSF-001" as const,
      integrationCheckpointId: DSF_EXAM_V2_CHECKPOINT_ID,
      seed: seedText,
      runtimeMode: DSF_EXAM_V2_PACKAGE.runtimeMode,
      reviewStatus: DSF_EXAM_V2_PACKAGE.reviewStatus,
      lifecycleStatus: "REVIEW_ONLY" as const,
      generatableQlIds: DSF_EXAM_V2_PACKAGE.generatableQlIds,
      laneCount: DSF_EXAM_V2_LANES.length,
      selectedLaneIds: Object.freeze([...new Set(questions.map((question) => question.laneId))]),
      qlId: ql,
      examProfile: profile,
      questionBankStatus: "NOT_STORED" as const,
      questionBankWritable: false as const,
      testEligibility: "INELIGIBLE" as const,
      testEligible: false as const,
      mockTestEligible: false as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
      language,
      difficulty: difficulty ?? null,
    }),
    questions: Object.freeze(questions),
  });
}
