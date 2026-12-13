/**
 * Verbal reasoning exam-v2: a small runtime shared by Statement & Inference,
 * Statement & Arguments and Cause & Effect.
 *
 * A chapter lists its bank entries as "units", each with the exam forms it can
 * be shown in. The runtime picks units and forms from a seed, renders them,
 * checks every question and never shows the same entry twice in one batch
 * while unused entries remain.
 */

import { hash32, VxRng, VxSkip, vxProblems, type VxBuilt } from "./render-common.ts";
import type { VxDifficulty } from "./types.ts";

export type VxProfile = "SSC" | "BANKING";

export interface VxForm {
  readonly id: string;
  readonly title: string;
  /**
   * The exam family this form is printed in. SSC and state papers always
   * give four options and banking papers five, so every form has one family
   * and the matching option count.
   */
  readonly profiles: readonly [VxProfile];
  readonly optionCount: 4 | 5;
}

/** Four options in SSC and state papers, five in banking papers. */
export const VX_OPTION_COUNT: Readonly<Record<VxProfile, 4 | 5>> = { SSC: 4, BANKING: 5 };

export interface VxUnit {
  readonly id: string;
  readonly cp: string;
  readonly difficulty: VxDifficulty;
  /** Forms (by id) this entry can be shown in. */
  readonly forms: readonly string[];
}

export interface VxChapter {
  readonly chapterId: string;
  readonly cpIds: readonly string[];
  readonly forms: readonly VxForm[];
  readonly units: readonly VxUnit[];
  render(unitId: string, formId: string, rng: VxRng): VxBuilt;
}

export interface VxBatchRequest {
  readonly cpId?: string;
  /** A group of checkpoints (such as an older checkpoint that spans several question types); any of them may be picked. */
  readonly cpIds?: readonly string[];
  readonly formId?: string;
  readonly difficulty?: VxDifficulty;
  readonly profile?: VxProfile;
  readonly seed: string;
  readonly count: number;
}

export interface VxGenerated {
  readonly built: VxBuilt;
  /** Stable id: chapter, entry, form and render token; the same id always rebuilds the same question. */
  readonly itemId: string;
  readonly token: string;
}

function formAllowed(chapter: VxChapter, formId: string, profile: VxProfile | undefined): boolean {
  if (!profile) return true;
  const form = chapter.forms.find((entry) => entry.id === formId);
  return Boolean(form?.profiles.includes(profile));
}

export function vxRenderChecked(chapter: VxChapter, unitId: string, formId: string, token: string): VxBuilt {
  const built = chapter.render(unitId, formId, new VxRng(`${chapter.chapterId}:${unitId}:${formId}:${token}`));
  const form = chapter.forms.find((entry) => entry.id === formId);
  const problems = vxProblems(built);
  if (built.form !== formId) problems.push(`rendered as ${built.form}`);
  if (!form || form.optionCount !== VX_OPTION_COUNT[form.profiles[0]]) problems.push("form option count does not match its exam family");
  else if (built.options.length !== form.optionCount) problems.push(`needs ${form.optionCount} options, has ${built.options.length}`);
  if (problems.length) {
    throw new Error(`${unitId} (${formId}) is not fit to print: ${problems.join("; ")}`);
  }
  return built;
}

export function vxItemId(chapterId: string, unitId: string, formId: string, token: string): string {
  return `${chapterId}~${unitId}~${formId}~${token}`;
}

/** Rebuild a question from its item id (optionally followed by -en, -hi or -pa). */
export function vxRebuild(chapter: VxChapter, itemId: string): VxGenerated | null {
  const parts = itemId.trim().replace(/-(en|hi|pa)$/u, "").split("~");
  if (parts.length !== 4 || parts[0] !== chapter.chapterId) return null;
  const [, unitId, formId, token] = parts as [string, string, string, string];
  const unit = chapter.units.find((entry) => entry.id === unitId);
  if (!unit || !unit.forms.includes(formId) || !/^[0-9a-f]{8}$/u.test(token)) return null;
  try {
    return { built: vxRenderChecked(chapter, unitId, formId, token), itemId: vxItemId(chapter.chapterId, unitId, formId, token), token };
  } catch (error) {
    if (error instanceof VxSkip) return null;
    throw error;
  }
}

/** Entries and forms that match a request, before any seed is applied. */
export function vxCandidates(chapter: VxChapter, request: Omit<VxBatchRequest, "seed" | "count">): { unit: VxUnit; formId: string }[] {
  if (request.cpId && !chapter.cpIds.includes(request.cpId)) {
    throw new Error(`${request.cpId} is not a checkpoint of ${chapter.chapterId}.`);
  }
  for (const cpId of request.cpIds ?? []) {
    if (!chapter.cpIds.includes(cpId)) throw new Error(`${cpId} is not a checkpoint of ${chapter.chapterId}.`);
  }
  if (request.formId && !chapter.forms.some((form) => form.id === request.formId)) {
    throw new Error(`${request.formId} is not a question form of ${chapter.chapterId}.`);
  }
  const pairs: { unit: VxUnit; formId: string }[] = [];
  for (const unit of chapter.units) {
    if (request.cpId && unit.cp !== request.cpId) continue;
    if (request.cpIds?.length && !request.cpIds.includes(unit.cp)) continue;
    if (request.difficulty && unit.difficulty !== request.difficulty) continue;
    for (const formId of unit.forms) {
      if (request.formId && formId !== request.formId) continue;
      if (!formAllowed(chapter, formId, request.profile)) continue;
      pairs.push({ unit, formId });
    }
  }
  return pairs;
}

/** A batch of checked questions; the same request always gives the same batch. */
export function vxGenerateBatch(chapter: VxChapter, request: VxBatchRequest): VxGenerated[] {
  let candidates = vxCandidates(chapter, request);
  if (!candidates.length && request.profile && !request.formId) {
    // Some checkpoints are printed in one exam family only; fall back to every form.
    candidates = vxCandidates(chapter, { ...request, profile: undefined });
  }
  if (!candidates.length) {
    throw Object.assign(
      new Error(`${chapter.chapterId} has no ${request.difficulty?.toLowerCase() ?? ""} questions for this selection. Choose Mixed difficulty or another checkpoint.`.replace(/ {2}/g, " ")),
      { statusCode: 422, code: "QUESTION_STUDIO_CHECKPOINT_DIFFICULTY_UNAVAILABLE" },
    );
  }
  const rng = new VxRng(`${chapter.chapterId}:batch:${request.seed}`);
  const out: VxGenerated[] = [];
  const usedUnits = new Set<string>();
  const usedForms = new Map<string, number>();
  for (let index = 0; index < request.count; index += 1) {
    // Prefer entries not used yet in this batch, then forms used least so far.
    const fresh = candidates.filter((entry) => !usedUnits.has(entry.unit.id));
    const pool = fresh.length ? fresh : candidates;
    const least = Math.min(...pool.map((entry) => usedForms.get(entry.formId) ?? 0));
    const balanced = pool.filter((entry) => (usedForms.get(entry.formId) ?? 0) === least);
    const order = rng.shuffle(balanced);
    let made: VxGenerated | null = null;
    for (const choice of order) {
      for (let attempt = 0; attempt < 6 && !made; attempt += 1) {
        const token = hash32(`${request.seed}:${index}:${choice.unit.id}:${choice.formId}:${attempt}`).toString(16).padStart(8, "0");
        try {
          const built = vxRenderChecked(chapter, choice.unit.id, choice.formId, token);
          made = { built, itemId: vxItemId(chapter.chapterId, choice.unit.id, choice.formId, token), token };
        } catch (error) {
          if (!(error instanceof VxSkip)) throw error;
        }
      }
      if (made) break;
    }
    if (!made) throw new Error(`${chapter.chapterId} could not build question ${index + 1} for seed ${request.seed}.`);
    out.push(made);
    usedUnits.add(made.built.sourceId);
    usedForms.set(made.built.form, (usedForms.get(made.built.form) ?? 0) + 1);
  }
  return out;
}

/** Map a Question Studio exam name or profile to an exam family. */
export function vxProfileOf(...values: readonly unknown[]): VxProfile | undefined {
  for (const value of values) {
    const text = typeof value === "string" ? value.trim().toLowerCase() : "";
    if (!text) continue;
    if (/bank|ibps|sbi|rbi|\bpo\b|clerk|2x5|3x5|4x5|five/u.test(text)) return "BANKING";
    if (/ssc|cgl|chsl|cpo|mts|railway|rrb|ntpc|punjab|psssb|ppsc|police|2x4|four/u.test(text)) return "SSC";
  }
  return undefined;
}
