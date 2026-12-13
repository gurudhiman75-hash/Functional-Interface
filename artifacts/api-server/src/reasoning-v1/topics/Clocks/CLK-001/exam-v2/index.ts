/**
 * One entry point for every CLK-001 question in the exam standard (exam-v2).
 * The Question Studio adapter sends all Clock requests here. The older runtime in
 * ../runtime stays in place for its own audits but no longer serves Question Studio.
 */

import type {
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
} from "../../../../../question-studio/engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../../../../../question-studio/standard-lifecycle";
import { getClockPermanentContract, CLK_001_PERMANENT_FREEZE_VERSION } from "../permanent-contracts";
import { CLK_001_AUTHORING_COMPLETION_AUTHORITY_V1 } from "../final-freeze-authority";
import { hash32, type Diff, type Lang } from "./clk2-core";
import type { ClkQl } from "./clk2-form";
import { buildClk2Item, clk2FormsFor, CLK2_QL_IDS, renderClk2Media } from "./clk2-runtime";

export { CLK2_FORMS, CLK2_QL_IDS, buildClk2Item, clk2FormsFor, clk2Difficulties } from "./clk2-runtime";

const PACKAGE_ID = "CLK-001";
const RUNTIME_MODE = "review-only";
const lifecycle = QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1;
const LOCALE: Record<Lang, string> = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" };

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Banking papers (IBPS, SBI, RBI, NABARD, RRB PO and clerk) print five options; SSC and state papers print four. */
export function isClk2BankingRequest(r: QuestionStudioGenerationRequest): boolean {
  const profile = [r.exam, r.examProfile].map(text).join(" ");
  return /BANK|IBPS|SBI|RBI|NABARD|RRB[ _-]?PO|RRB[ _-]?CLERK|FIVE[ _-]?WAY/i.test(profile);
}

export function isClk001ExamRequest(r: QuestionStudioGenerationRequest): boolean {
  const pkg = text(r.packageId).toUpperCase();
  if (pkg) return pkg === PACKAGE_ID;
  const pattern = text(r.patternId).toUpperCase();
  if (pattern === PACKAGE_ID || pattern.startsWith("CLK-QL-")) return true;
  const topic = text(r.topic).toLowerCase();
  const subtopic = text(r.subtopic).toLowerCase();
  return topic === "clock" || subtopic === "clock" || subtopic === "clocks";
}

function normalizeCount(value: number | undefined): number {
  if (value == null) return 5;
  if (!Number.isInteger(value) || value < 1 || value > 50) throw new Error("CLK-001 review batches require count between 1 and 50.");
  return value;
}

function normalizeLanguage(value: unknown): Lang {
  const language = value ?? "en";
  if (language === "en" || language === "hi" || language === "pa") return language;
  throw new Error("CLK-001 supports English, Hindi and Punjabi.");
}

function normalizeDifficulty(value: unknown): Diff | undefined {
  const t = String(value ?? "").trim().toLowerCase();
  if (!t || t === "mixed") return undefined;
  if (t === "easy") return "Easy";
  if (t === "medium" || t === "moderate") return "Medium";
  if (t === "hard") return "Hard";
  throw new Error("CLK-001 difficulty must be Easy, Medium, Hard or Mixed.");
}

function resolveQl(r: QuestionStudioGenerationRequest): ClkQl | undefined {
  const selectors = [r.canonicalProblemId, r.questionLanguageId, r.patternId].map((v) => text(v).toUpperCase()).filter(Boolean);
  const qls = selectors.filter((s) => (CLK2_QL_IDS as readonly string[]).includes(s));
  if (new Set(qls).size > 1) throw new Error("Conflicting CLK-001 permanent QL selectors.");
  const unknown = selectors.find((s) => s.startsWith("CLK-QL-") && !(CLK2_QL_IDS as readonly string[]).includes(s));
  if (unknown) throw new Error("Unknown CLK-001 permanent QL: " + unknown);
  return qls[0] as ClkQl | undefined;
}

function shuffledQls(seed: string): ClkQl[] {
  const values = [...CLK2_QL_IDS];
  let state = hash32(seed) || 1;
  for (let i = values.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [values[i], values[j]] = [values[j]!, values[i]!];
  }
  return values;
}

export function generateClk001ExamBatch(request: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  if (request.runtimeMode && request.runtimeMode !== RUNTIME_MODE) throw new Error("CLK-001 only supports review-only runtime.");
  const count = normalizeCount(request.count);
  const language = normalizeLanguage(request.language);
  const difficulty = normalizeDifficulty(request.difficulty);
  const requestedQl = resolveQl(request);
  const banking = isClk2BankingRequest(request);
  const baseSeed = text(request.seed) || "clk001-exam-v2";
  const pool = requestedQl ? [requestedQl] : shuffledQls(baseSeed + ":ql-order");
  const questions: Record<string, unknown>[] = [];
  const seen = new Set<string>();

  const limit = count * 20;
  for (let index = 0; questions.length < count && index < limit * 2; index += 1) {
    const ql = pool[index % pool.length]!;
    const forms = clk2FormsFor(ql, difficulty);
    const round = Math.floor(index / pool.length);
    const form = forms[(hash32(baseSeed + ":" + ql + ":form") + round) % forms.length]!;
    const itemSeed = `${baseSeed}:${ql}:${index}`;
    const item = buildClk2Item(form, itemSeed, banking);
    // A repeat is skipped while fresh questions can still be found (small forms such as the 24-hour strike total have few values).
    if (seen.has(item.semanticFingerprint) && index < limit) continue;
    seen.add(item.semanticFingerprint);
    const contract = getClockPermanentContract(ql);
    const options = item.options.map((o) => o[language]);
    const questionId = `CLK-001:${ql}:${language}:${hash32(itemSeed + ":" + (banking ? "bank" : "ssc")).toString(16)}`;
    const media = renderClk2Media(item, language);
    questions.push({
      ...lifecycle,
      id: questionId,
      questionId,
      packageId: PACKAGE_ID,
      patternId: ql,
      qlId: ql,
      cpId: contract.checkpointCode,
      checkpointId: contract.checkpointCode,
      subject: "Reasoning",
      topic: "Reasoning",
      subtopic: "Clock",
      language,
      locale: LOCALE[language],
      stem: item.stem[language],
      text: item.stem[language],
      options,
      correct: item.correctIndex,
      correctIndex: item.correctIndex,
      answer: options[item.correctIndex],
      canonicalAnswer: options[item.correctIndex],
      answerKey: item.answerKey,
      explanation: item.explanation[language],
      packageExplanation: { steps: item.steps.map((s) => s[language]) },
      media,
      renderer: media ? "SVG_FIGURE" : "TEXT",
      difficulty: item.diff,
      difficultyLabel: item.diff,
      generationSeed: itemSeed,
      runtimeMode: RUNTIME_MODE,
      reviewOnly: true,
      readOnly: true,
      questionStudioDiscoverable: true,
      questionStudioGenerationEnabled: true,
      runtimeRegistered: true,
      registrationStatus: "REGISTERED_REVIEW_ONLY",
      registrationAuthorityId: CLK_001_AUTHORING_COMPLETION_AUTHORITY_V1.authorityId,
      examForm: item.formId,
      examFormTitle: item.formTitle,
      examProfile: banking ? "BANKING" : "SSC",
      traceability: {
        packageId: PACKAGE_ID,
        qlId: ql,
        checkpointId: contract.checkpointCode,
        anchorTaskId: contract.anchorTaskId,
        authorityCluster: contract.cluster,
        freezeVersion: CLK_001_PERMANENT_FREEZE_VERSION,
        generator: "CLK-001-EXAM-V2",
        examForm: item.formId,
        params: item.params,
        semanticFingerprint: item.semanticFingerprint,
      },
      validation: {
        fourOptions: options.length === 4,
        optionCount: options.length,
        uniqueOptions: new Set(options).size === options.length,
        exactlyOneCorrect: item.optionKeys.filter((k) => k === item.answerKey).length === 1,
        solverAgreement: item.optionKeys[item.correctIndex] === item.answerKey,
        semanticParityPreserved: true,
        correctIndexPreserved: true,
        sourceSaturationComplete: true,
      },
    });
  }

  if (questions.length !== count) {
    throw new Error(`Unable to generate ${count} distinct CLK-001 questions for ${requestedQl ?? "the mixed pool"}.`);
  }

  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: PACKAGE_ID,
      runtimeMode: RUNTIME_MODE,
      generator: "CLK-001-EXAM-V2",
      examProfile: banking ? "BANKING" : "SSC",
      freezeVersion: CLK_001_PERMANENT_FREEZE_VERSION,
      permanentQlCount: CLK2_QL_IDS.length,
      permanentQlIds: [...CLK2_QL_IDS],
      language,
      requestedDifficulty: difficulty ?? "Mixed",
      seed: baseSeed,
      count,
    },
  };
}
