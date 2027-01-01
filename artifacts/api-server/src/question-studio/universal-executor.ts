import { randomUUID } from "node:crypto";
import { mixtureDeck } from "./mixture-coverage";
import { coverageDeck } from "./number-system-coverage";
// Universal deterministic Question Studio execution. The caller is responsible
// for authenticated admin access and the existing atomic Neon review transaction.
// This module NEVER writes, approves or publishes questions.
import {
  generateQuestionStudioQuestions,
  listQuestionStudioPackages,
} from "./engine-registry";
import { supportsExactNativeReplay } from "./persisted-native-review-format";
import { prepareNativeSnapshotFromCompanions } from "./persisted-native-review";
import { DistinctQuestions, TOP_UP_DRAW, notEnoughDistinctQuestions, pickDistinctQuestions, questionContentKey } from "./distinct-questions";
import { generateProfiledQuantBatch } from "./quant-exam-profile";
import type {
  QuestionStudioEngineId,
  QuestionStudioGenerationRequest,
} from "./engine-types";

export type UniversalStudioComputeInput = {
  request: QuestionStudioGenerationRequest;
  count: number;
  selectedCpIds: string[];
  percentageQlIds?: string[];
  ratioQlIds?: string[];
  mixtureQlIds?: string[];
  numberSystemQlIds?: string[];
  examProfileId?: unknown;
  difficultyPreset?: unknown;
  difficultyDistribution?: unknown;
  forwardLegacyExamProfile?: boolean;
  difficultyFilterSupported?: boolean;
  /** Content keys of questions already saved for this chapter. */
  avoidContentKeys?: string[];
};

export type UniversalStudioComputeResult = {
  questions: Array<Record<string, unknown>>;
  generationContexts: Array<Record<string, unknown>>;
  quantPlan: Awaited<ReturnType<typeof generateProfiledQuantBatch>>["plan"] | null;
  engineId: QuestionStudioEngineId;
  packageId: string;
};

function fail(code: string, message: string): never {
  throw Object.assign(new Error(message), { statusCode: 400, code });
}

export function validateUniversalStudioComputeInput(input: UniversalStudioComputeInput) {
  if (!input || typeof input !== "object" || !input.request || typeof input.request !== "object") {
    fail("INVALID_UNIVERSAL_GENERATION_REQUEST", "Generation input is required");
  }
  if (!Number.isInteger(input.count) || input.count < 1 || input.count > 50 ||
      input.request.count !== input.count) {
    fail("INVALID_UNIVERSAL_GENERATION_COUNT", "Question count must be between 1 and 50");
  }
  if (input.request.nativeGroupedReview !== undefined && typeof input.request.nativeGroupedReview !== "boolean") {
    fail("INVALID_UNIVERSAL_GENERATION_REQUEST", "Invalid native grouped review selector");
  }
  const packageId = input.request.packageId;
  if (!packageId || typeof packageId !== "string") {
    fail("UNREGISTERED_UNIVERSAL_PACKAGE", "A registered package is required for remote generation");
  }
  const pkg = listQuestionStudioPackages().find((item) => item.packageId === packageId);
  if (!pkg || !pkg.enabled) {
    fail("UNREGISTERED_UNIVERSAL_PACKAGE", "The requested Question Studio package is unavailable");
  }
  if (input.request.engineId !== pkg.engineId) {
    fail("UNIVERSAL_ENGINE_PACKAGE_MISMATCH", "The selected package does not belong to the requested engine");
  }
  if (!input.request.language || !pkg.supportedLanguages.includes(input.request.language)) {
    fail("UNSUPPORTED_UNIVERSAL_LANGUAGE", "This package does not support the selected language");
  }
  // Some source-governed packages (e.g. NUM-001/NUM-002) cannot filter
  // by Easy/Medium/Hard. The canonical admin route passes undefined for
  // these packages, while mixed generation is an allowed planning request.
  // Do not demand a difficulty filter or synthesize one for the worker.
  const requestedDifficulty = input.request.difficulty;
  if (pkg.difficultyFilterSupported === false) {
    if (requestedDifficulty !== undefined && requestedDifficulty !== "Mixed") {
      fail("DIFFICULTY_FILTER_UNSUPPORTED", `Package ${pkg.packageId} does not support difficulty filtering`);
    }
  } else if (typeof requestedDifficulty !== "string" ||
      !["Easy", "Medium", "Hard", "Mixed"].includes(requestedDifficulty)) {
    fail("INVALID_UNIVERSAL_DIFFICULTY", "Invalid Question Studio difficulty");
  }
  const selected = input.selectedCpIds;
  if (!Array.isArray(selected) || selected.length > input.count ||
      selected.length > 50 || selected.some((x) => typeof x !== "string") ||
      new Set(selected).size !== selected.length) {
    fail("INVALID_UNIVERSAL_CP_SELECTION", "Invalid selected CP list");
  }
  const allowed = new Set([...pkg.cpIds, ...(pkg.dynamicCandidateCpIds ?? [])]);
  if (selected.some((cp) => !allowed.has(cp))) {
    fail("INVALID_UNIVERSAL_CP_SELECTION", "The selected CP does not belong to this package");
  }
  if (input.request.canonicalProblemId &&
      (selected.length !== 1 || input.request.canonicalProblemId !== selected[0])) {
    fail("INVALID_UNIVERSAL_CP_SELECTION", "Canonical CP and selected CP list disagree");
  }
  if (pkg.supportedRuntimeModes?.length &&
      input.request.runtimeMode &&
      !pkg.supportedRuntimeModes.includes(input.request.runtimeMode)) {
    fail("UNSUPPORTED_UNIVERSAL_RUNTIME_MODE", "Invalid runtime mode for this package");
  }
  if (pkg.supportedDifficulties?.length && input.request.difficulty !== "Mixed" &&
      !pkg.supportedDifficulties.includes(input.request.difficulty as "Easy" | "Medium" | "Hard") &&
      pkg.difficultyFilterSupported !== false) {
    fail("UNSUPPORTED_UNIVERSAL_DIFFICULTY", "This package does not support the selected difficulty");
  }
  if (input.forwardLegacyExamProfile !== undefined && typeof input.forwardLegacyExamProfile !== "boolean") {
    fail("INVALID_UNIVERSAL_GENERATION_REQUEST", "Invalid exam profile selector");
  }
  if (input.difficultyFilterSupported !== undefined && typeof input.difficultyFilterSupported !== "boolean") {
    fail("INVALID_UNIVERSAL_GENERATION_REQUEST", "Invalid difficulty filter selector");
  }
  return pkg;
}

const SMALL_DRAWS = [10, 5, 3, 1];

export async function executeUniversalStudioCompute(
  input: UniversalStudioComputeInput,
): Promise<UniversalStudioComputeResult> {
  const pkg = validateUniversalStudioComputeInput(input);
  const request = input.request;
  const avoidContentKeys = Array.isArray(input.avoidContentKeys)
    ? input.avoidContentKeys.filter((key) => typeof key === "string").slice(0, 2000) : [];
  const generatedQuestions: Array<Record<string, unknown>> = [];
  const generationContexts: Array<Record<string, unknown>> = [];
  let quantPlan: UniversalStudioComputeResult["quantPlan"] = null;
  // Remembers each English batch request so Hindi/Punjabi can be generated from
  // the very same request when a saved question cannot be replayed from a seed.
  const batchRequests = new Map<string, Record<string, unknown>>();
  const tagBatch = (batchRequest: Record<string, unknown>, questions: Array<Record<string, unknown>>) => {
    const key = `b${batchRequests.size}`;
    batchRequests.set(key, batchRequest);
    return questions.map((question, index) => ({ ...question, nativeCompanionRef: { key, index } }));
  };

  if (input.percentageQlIds !== undefined) {
    const ids = input.percentageQlIds;
    if (!/^PCT-00[1-7]$/.test(pkg.packageId) || !Array.isArray(ids) || ids.length !== input.count ||
        new Set(ids).size !== ids.length || input.selectedCpIds.length || input.numberSystemQlIds ||
        input.ratioQlIds !== undefined || input.mixtureQlIds || request.canonicalProblemId || request.questionLanguageId || request.patternId || request.difficulty !== "Mixed")
      fail("INVALID_PERCENTAGE_SELECTION", "Invalid Percentage coverage request");
    const {percentageDeck} = await import("./percentage-coverage");
    const {generateQuestion} = await import("../quant-v4/generation-engine");
    for (const id of ids) {
      const slot = percentageDeck.find(s => s.packageId === pkg.packageId && s.qlId === id);
      if (!slot || !pkg.cpIds.includes(slot.cpId)) fail("INVALID_PERCENTAGE_QL", "Unknown Percentage template");
      const draw = {packageId:slot.packageId, language:request.language, count:1,
        canonicalProblemId:slot.cpId, questionLanguageId:id, seed:String(request.seed) + ":" + slot.coverageId};
      const batch = await generateQuestion(draw);
      const q = batch.questions[0] as Record<string, unknown> | undefined;
      if (!q || q.questionLanguageId !== id || q.packageId !== slot.packageId || q.canonicalProblemId !== slot.cpId)
        fail("PERCENTAGE_TEMPLATE_MISMATCH", "Expected " + slot.packageId + "/" + id);
      generatedQuestions.push(...tagBatch({...request,...draw,difficulty:undefined}, [{...q, packageId:slot.packageId, qlId:id,
        engineId:pkg.engineId, selectedCpId:slot.cpId}]));
    }
    generationContexts.push({packageId:pkg.packageId,percentageQlIds:ids,difficultyFilterApplied:false});
  } else if (input.ratioQlIds !== undefined) {
    const ids = input.ratioQlIds;
    if (!/^RAP-00[1-4]$/.test(pkg.packageId) || !Array.isArray(ids) || ids.length !== input.count ||
        new Set(ids).size !== ids.length || input.selectedCpIds.length || input.numberSystemQlIds ||
        input.mixtureQlIds || request.questionLanguageId || request.patternId || request.difficulty !== "Mixed")
      fail("INVALID_RATIO_SELECTION", "Invalid ratio coverage request");
    const {ratioDeck, ratioDrawSeed} = await import("./ratio-coverage");
    const {generateQuestion} = await import("../quant-v4/generation-engine");
    for (const id of ids) {
      const slot = ratioDeck.find(s => s.packageId === pkg.packageId && s.qlId === id);
      if (!slot || !pkg.cpIds.includes(slot.cpId)) fail("INVALID_RATIO_QL", "Unknown ratio template");
      const draw = {packageId:slot.packageId, language:request.language, count:1,
        canonicalProblemId:slot.cpId, questionLanguageId:id, seed:ratioDrawSeed(String(request.seed), slot)};
      const batch = await generateQuestion(draw);
      const q = batch.questions[0] as Record<string, unknown> | undefined;
      if (!q || q.questionLanguageId !== id || q.packageId !== slot.packageId || q.canonicalProblemId !== slot.cpId)
        fail("RATIO_TEMPLATE_MISMATCH", "Expected " + slot.packageId + "/" + id);
      generatedQuestions.push(...tagBatch({...request,...draw,difficulty:undefined}, [{...q, packageId:slot.packageId, qlId:id,
        engineId:pkg.engineId, selectedCpId:slot.cpId}]));
    }
    generationContexts.push({packageId:pkg.packageId,ratioQlIds:ids,difficultyFilterApplied:false});
  } else if (input.mixtureQlIds !== undefined) {
    const ids = input.mixtureQlIds;
    if (pkg.packageId !== "MAL-001" || !Array.isArray(ids) || ids.length !== input.count ||
        new Set(ids).size !== ids.length || input.selectedCpIds.length || input.numberSystemQlIds ||
        request.questionLanguageId || request.patternId || request.difficulty !== "Mixed")
      fail("INVALID_MIXTURE_SELECTION", "Invalid Mixture and Alligation coverage request");
    const {generateMal001StandardQuestionStudioBatch} = await import("../quant-v4/topics/Arithmetic/subtopics/MixtureAndAlligation/MAL-001/question-studio-standard-integration");
    for (const id of ids) {
      const slot = mixtureDeck.find(s => s.qlId === id);
      if (!slot || !pkg.cpIds.includes(slot.cpId)) fail("INVALID_MIXTURE_QL", "Unknown mixture template");
      const draw = {...request, count:1, difficulty:undefined, canonicalProblemId:slot.cpId,
        questionLanguageId:id, seed:String(request.seed) + ":" + id};
      const batch = await generateMal001StandardQuestionStudioBatch(draw);
      const q = batch?.questions[0];
      if (q?.metadata?.questionLanguageId !== id || q.metadata.canonicalProblemId !== slot.cpId)
        fail("MIXTURE_TEMPLATE_MISMATCH", "Expected " + id);
      generatedQuestions.push(...tagBatch(draw, [{...q, qlId:id, questionLanguageId:id,
        engineId:pkg.engineId, canonicalProblemId:slot.cpId, selectedCpId:slot.cpId}]));
    }
    generationContexts.push({ packageId:pkg.packageId, mixtureQlIds:ids, difficultyFilterApplied:false });
  } else if (input.numberSystemQlIds !== undefined) {
    const ids = input.numberSystemQlIds;
    if (!Array.isArray(ids) || ids.length !== input.count || new Set(ids).size !== ids.length ||
        input.selectedCpIds.length || pkg.engineId !== "quant-v4" || request.questionLanguageId || request.patternId)
      fail("INVALID_NUMBER_COVERAGE", "Expected distinct Number System templates");
    const { generateNumberSystemEngineBatch } = await import("./quant-number-system");
    for (const id of ids) {
      const slot = coverageDeck.find(s => s.qlId === id && s.packageId === pkg.packageId);
      if (!slot || !pkg.cpIds.includes(slot.cpId))
        fail("INVALID_NUMBER_COVERAGE", "Template outside the registered package");
      const draw = { ...request, count: 1, difficulty: undefined, canonicalProblemId: slot.cpId,
        questionLanguageId: id, seed: String(request.seed) + ":" + id };
      const batch = await generateNumberSystemEngineBatch(draw);
      const q = batch?.questions?.[0] as Record<string, unknown> | undefined;
      if (!q || q.qlId !== id || q.canonicalProblemId !== slot.cpId)
        fail("NUMBER_COVERAGE_MISMATCH", "Expected " + id);
      generatedQuestions.push(...tagBatch(draw, [{ ...q, packageId: slot.packageId,
        selectedCpId: slot.cpId, engineId: pkg.engineId, generationContext: batch?.generationContext }]));
    }
    generationContexts.push({ packageId: pkg.packageId, numberSystemQlIds: ids, difficultyFilterApplied: false });
  } else if (pkg.engineId === "quant-v4") {
    // GEO-001 frozen QLs have checkpoint-specific difficulty availability.
    // Mixed exam profiles cannot assign a Hard slot to a CP with no Hard QLs.
    const supportedDifficultiesByCp = pkg.packageId === "GEO-001" && input.selectedCpIds.length
      ? await (async () => {
          const { listGeo001CpSupportedDifficulties } = await import(
            "../quant-v4/topics/AdvancedMathematics/subtopics/Geometry/question-studio-standard-integration"
          );
          return Object.fromEntries(input.selectedCpIds.map(cpId => [cpId, listGeo001CpSupportedDifficulties(cpId)]));
        })()
      : undefined;
    const result = await generateProfiledQuantBatch({
      supportedDifficultiesByCp,
      avoidContentKeys,
      request,
      count: input.count,
      selectedCpIds: input.selectedCpIds,
      availableCpIds: request.runtimeMode === "DYNAMIC_CANDIDATE"
        ? pkg.dynamicCandidateCpIds ?? pkg.cpIds
        : pkg.packageId === "MAL-001" && !input.selectedCpIds.length ? pkg.cpIds.filter(id => id !== "MAL-CP-007") : pkg.cpIds,
      examProfileId: input.examProfileId,
      difficultyPreset: input.difficultyPreset,
      difficultyDistribution: input.difficultyDistribution,
      // Derive source authority from the registered package, not a remote
      // caller's optional field. This preserves source labels for Number System
      // even when an authorized staging request omits the explicit override.
      forwardLegacyExamProfile: input.forwardLegacyExamProfile === true || pkg.packageId === "NUM-001" || pkg.packageId === "SAP",
      difficultyFilterSupported: pkg.difficultyFilterSupported !== false
        && input.difficultyFilterSupported !== false,
      generateCandidateBatch: async (candidateRequest) => {
        const candidate = await generateQuestionStudioQuestions({ ...candidateRequest, engineId: "quant-v4" });
        return Array.isArray(candidate.questions)
          ? { ...candidate, questions: tagBatch({ ...candidateRequest, engineId: "quant-v4" } as Record<string, unknown>, candidate.questions as Array<Record<string, unknown>>) }
          : candidate;
      },
    });
    quantPlan = result.plan;
    generatedQuestions.push(...result.questions);
    generationContexts.push(...result.generationContexts.map((item) => ({
      cpId: item.cpId, difficulty: item.difficulty, context: item.context,
    })));
  } else {
    const parts = input.selectedCpIds.length
      ? input.selectedCpIds.map((cpId, index) => ({
          cpId,
          count: Math.floor(input.count / input.selectedCpIds.length) +
            (index < input.count % input.selectedCpIds.length ? 1 : 0),
        })).filter((x) => x.count > 0)
      : [{ cpId: undefined, count: input.count }];

    const distinct = new DistinctQuestions(avoidContentKeys);
    const freshSeed = randomUUID();
    for (const [index, item] of parts.entries()) {
      const cpSeed = request.seed && item.cpId
        ? `${request.seed}:cp:${item.cpId}:slot:${index + 1}`
        : request.seed;
      const partRequest = { ...request, count: item.count, seed: cpSeed, canonicalProblemId: item.cpId };
      // Some chapters accept only small batches. Start with a size they take; the top-up below draws the rest.
      const drawBatch = async (base: typeof partRequest) => {
        for (const size of [base.count, ...SMALL_DRAWS.filter((value) => value < base.count)]) {
          const sized = { ...base, count: size };
          try { return { sized, batch: await generateQuestionStudioQuestions(sized) }; }
          catch (error) { lastError = error; }
        }
        throw lastError;
      };
      let lastError: unknown;
      const { sized: firstRequest, batch: result } = await drawBatch(partRequest);
      const drawMore = (cpId: string | undefined, seed: string) => async (round: number, missing: number) => {
        const { sized, batch } = await drawBatch({
          ...partRequest, canonicalProblemId: cpId, count: Math.min(firstRequest.count, Math.max(TOP_UP_DRAW, missing)), seed: `${seed}:more:${round}`,
        });
        return tagBatch(sized as Record<string, unknown>, batch.questions as Array<Record<string, unknown>>);
      };
      if (result.engineId !== pkg.engineId ||
          !Array.isArray(result.questions) || result.questions.length !== firstRequest.count) {
        throw Object.assign(new Error("Question Studio returned an incomplete or mismatched batch"), {
          statusCode: 422, code: "UNIVERSAL_GENERATION_BATCH_MISMATCH",
        });
      }
      const context = { ...(result.generationContext ?? {}), engineId: result.engineId };
      generationContexts.push({ cpId: item.cpId, context });
      const taggedQuestions = await pickDistinctQuestions<Record<string, unknown>>({
        count: item.count,
        first: tagBatch(firstRequest as Record<string, unknown>, result.questions as Array<Record<string, unknown>>),
        distinct,
        more: drawMore(item.cpId, cpSeed ?? freshSeed),
      });
      if (!item.cpId && !request.questionLanguageId && !request.patternId) {
        // The chapter's own mix ran out: take what single checkpoints still have.
        for (const cpId of pkg.cpIds) {
          if (taggedQuestions.length >= item.count) break;
          taggedQuestions.push(...await pickDistinctQuestions<Record<string, unknown>>({
            count: item.count - taggedQuestions.length, first: [], distinct,
            more: drawMore(cpId, `${cpSeed ?? freshSeed}:refill:${cpId}`),
          }));
        }
      }
      if (taggedQuestions.length < item.count) throw notEnoughDistinctQuestions({
        scope: `${item.cpId ?? pkg.packageId}${request.difficulty && request.difficulty !== "Mixed" ? ` at ${request.difficulty}` : ""}`,
        requested: item.count, available: taggedQuestions.length,
      });
      for (const question of taggedQuestions) {
        generatedQuestions.push({
          ...question,
          canonicalProblemId: typeof question.canonicalProblemId === "string" && question.canonicalProblemId.trim()
            ? question.canonicalProblemId : item.cpId,
          selectedCpId: item.cpId,
          engineId: result.engineId,
          generationContext: context,
        });
      }
    }
  }
  if (generatedQuestions.length !== input.count) {
    throw Object.assign(new Error("Generated question count did not match the request"), {
      statusCode: 422, code: "UNIVERSAL_GENERATION_BATCH_MISMATCH",
    });
  }
  // Compute-only Universal worker already owns the chapter engines. Prepare
  // the released Hindi/Punjabi variants here, not in the isolated task
  // receiver. The receiver validates fingerprint and answer mapping before
  // saving; none of these candidate variants is automatically approved.
  const normalizedQuestions=generatedQuestions.map(question=>{
    const {nativeReviewSnapshot:_discardedUntrustedSnapshot,...safe}=question;
    return {
      ...safe,
      packageId:typeof safe.packageId==="string"&&safe.packageId.trim()?safe.packageId:pkg.packageId,
      language:typeof safe.language==="string"&&safe.language.trim()?safe.language:request.language,
    };
  });
  const companionCache = new Map<string, Promise<Array<Record<string, unknown>> | null>>();
  const companionBatch = (key: string, language: "hi" | "pa") => {
    const cacheKey = `${key}:${language}`;
    if (!companionCache.has(cacheKey)) {
      const original = batchRequests.get(key);
      companionCache.set(cacheKey, original
        ? generateQuestionStudioQuestions({ ...original, language } as never)
            .then((out) => (Array.isArray(out.questions) ? out.questions as Array<Record<string, unknown>> : null))
            .catch((error) => {
              console.warn("[native-review] companion batch failed", { packageId: pkg.packageId, language, reason: error instanceof Error ? error.message : String(error) });
              return null;
            })
        : Promise.resolve(null));
    }
    return companionCache.get(cacheKey)!;
  };
  // Second attempt: ask for the English question's exact checkpoint and
  // question-language ID in the other language (frozen question banks).
  const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
  const companionByQuestionLanguage = async (
    key: string, index: number, language: "hi" | "pa", english: Record<string, unknown>,
  ): Promise<Record<string, unknown> | null> => {
    const original = batchRequests.get(key);
    const cpId = text(english.canonicalProblemId || english.selectedCpId || english.cpId);
    const qlId = text(english.questionLanguageId || english.qlId);
    if (!original || !qlId || index > 60) return null;
    const tag = language.toUpperCase();
    for (const candidateQl of [...new Set([qlId, qlId.replace(/-EN\b/, `-${tag}`).replace(/:en\b/, `:${language}`)])]) {
      try {
        const out = await generateQuestionStudioQuestions({
          ...original, language, count: index + 1,
          ...(cpId ? { canonicalProblemId: cpId } : {}), questionLanguageId: candidateQl,
        } as never);
        const found = Array.isArray(out.questions) ? out.questions[index] as Record<string, unknown> | undefined : undefined;
        if (found) return found;
      } catch { /* try the next spelling */ }
    }
    return null;
  };
  const nativeSnapshots=await (await import("./persisted-native-review"))
    .prepareNativeReviewBatch(normalizedQuestions, ["hi", "pa"], async (question) => {
      if (supportsExactNativeReplay(pkg.packageId)) return undefined;
      const ref = question.nativeCompanionRef as { key?: string; index?: number } | undefined;
      if (!ref || typeof ref.key !== "string" || typeof ref.index !== "number") return undefined;
      const [hi, pa] = await Promise.all((["hi", "pa"] as const).map(async (language) => {
        if (!pkg.supportedLanguages.includes(language)) return [] as Array<Record<string, unknown>>;
        const candidates: Array<Record<string, unknown>> = [];
        const aligned = (await companionBatch(ref.key!, language))?.[ref.index!];
        if (aligned) candidates.push(aligned);
        if (aligned && prepareNativeSnapshotFromCompanions(question, [language], { [language]: aligned }, true)
          ?.variants[0]?.status === "verified") return candidates;
        const exact = await companionByQuestionLanguage(ref.key!, ref.index!, language, question);
        if (exact) candidates.push(exact);
        return candidates;
      }));
      const companions: Record<string, Array<Record<string, unknown>>> = {};
      if (hi.length) companions.hi = hi;
      if (pa.length) companions.pa = pa;
      return companions;
    });
  const completeQuestions=normalizedQuestions.map((question,index)=>{
    const { nativeCompanionRef: _ref, ...clean } = question;
    return {
      ...clean,
      contentKey: questionContentKey(clean),
      ...(nativeSnapshots[index]?{nativeReviewSnapshot:nativeSnapshots[index]}:{}),
    };
  });
  return { questions: completeQuestions, generationContexts, quantPlan, engineId: pkg.engineId, packageId: pkg.packageId };
}
