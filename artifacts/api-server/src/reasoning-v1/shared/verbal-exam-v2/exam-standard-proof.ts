/**
 * Shared proof for the verbal exam-v2 chapters (Statement & Inference,
 * Statement & Arguments, Cause & Effect).
 *
 * For every bank entry and every form it can be shown in, the proof renders
 * many seeds and checks that:
 * - the question is fit to print in English, Hindi and Punjabi (no markup,
 *   no English words in Hindi or Punjabi, unique options, answer line last);
 * - an independent solver, which reads the printed question and looks up the
 *   hand-written flags in the bank, finds exactly one correct option, and it
 *   is the keyed one;
 * - the question can be rebuilt from its item id;
 * - every checkpoint and every form is produced, and batches honour the
 *   checkpoint and profile filters.
 */

import assert from "node:assert/strict";
import { VxSkip, type VxBuilt } from "./render-common.ts";
import { VX_OPTION_COUNT, vxGenerateBatch, vxItemId, vxRebuild, vxRenderChecked, type VxChapter, type VxProfile } from "./runtime.ts";

/** Returns the English text of the option that must be correct. */
export type VxSolver = (built: VxBuilt) => string;

export const norm = (value: string): string => value.trim().replace(/[.।?]$/u, "").trim();

/** Lines "I. ...", "II. ..." of an English stem, in printed order. */
export function romanLines(stem: string): string[] {
  return [...stem.matchAll(/^(?:I|II|III|IV|V)\. (.+)$/gmu)].map((match) => match[1]!);
}

/** Lines "1. ...", "2. ..." of an English stem, keyed by number. */
export function numberedLines(stem: string): Map<number, string> {
  return new Map([...stem.matchAll(/^(\d)\. (.+)$/gmu)].map((match) => [Number(match[1]), match[2]!] as const));
}

const ROMAN = ["I", "II", "III", "IV", "V"];

/** Combination answer in English, written out independently of the renderer. */
export function comboAnswer(truth: readonly boolean[]): string {
  const members = truth.flatMap((value, index) => (value ? [ROMAN[index]!] : []));
  if (!members.length) return "None of them";
  if (members.length === truth.length) return `All of ${ROMAN.slice(0, truth.length - 1).join(", ")} and ${ROMAN[truth.length - 1]}`;
  if (members.length === 1) return `Only ${members[0]}`;
  return `Only ${members.slice(0, -1).join(", ")} and ${members[members.length - 1]}`;
}

const token = (index: number) => (Math.imul(index + 1, 2654435761) >>> 0).toString(16).padStart(8, "0");

export interface VxProofStats {
  rendered: number;
  skipped: number;
  units: number;
  byForm: Record<string, number>;
  byCp: Record<string, number>;
}

export function proveVxChapter(chapter: VxChapter, solve: VxSolver, seedsPerForm = 40): VxProofStats {
  const stats: VxProofStats = { rendered: 0, skipped: 0, units: chapter.units.length, byForm: {}, byCp: {} };
  assert.equal(new Set(chapter.units.map((unit) => unit.id)).size, chapter.units.length, "unit ids must be unique");

  for (const unit of chapter.units) {
    assert.ok(chapter.cpIds.includes(unit.cp), `${unit.id}: unknown checkpoint ${unit.cp}`);
    for (const formId of unit.forms) {
      assert.ok(chapter.forms.some((form) => form.id === formId), `${unit.id}: unknown form ${formId}`);
      let made = 0;
      for (let index = 0; index < seedsPerForm; index += 1) {
        let built: VxBuilt;
        try {
          built = vxRenderChecked(chapter, unit.id, formId, token(index));
        } catch (error) {
          if (error instanceof VxSkip) {
            stats.skipped += 1;
            continue;
          }
          throw error;
        }
        made += 1;
        const where = `${unit.id} ${formId} ${token(index)}`;
        assert.equal(built.sourceId, unit.id, `${where}: source id`);
        assert.equal(built.cp, unit.cp, `${where}: checkpoint`);
        assert.equal(built.form, formId, `${where}: form`);

        const expected = norm(solve(built));
        const hits = built.options.flatMap((option, position) => (norm(option.en) === expected ? [position] : []));
        assert.equal(hits.length, 1, `${where}: the solver's answer "${expected}" must appear exactly once among the options`);
        assert.equal(built.correct, hits[0], `${where}: keyed option ${built.correct + 1} but the solver finds option ${hits[0]! + 1}`);

        const rebuilt = vxRebuild(chapter, `${vxItemId(chapter.chapterId, unit.id, formId, token(index))}-hi`);
        assert.ok(rebuilt, `${where}: rebuild failed`);
        assert.deepEqual(rebuilt.built, built, `${where}: rebuild differs`);

        stats.rendered += 1;
        stats.byForm[formId] = (stats.byForm[formId] ?? 0) + 1;
        stats.byCp[unit.cp] = (stats.byCp[unit.cp] ?? 0) + 1;
      }
      assert.ok(made > 0, `${unit.id} never renders in ${formId}`);
    }
  }

  for (const cpId of chapter.cpIds) assert.ok(stats.byCp[cpId], `checkpoint ${cpId} is never produced`);
  for (const form of chapter.forms) assert.ok(stats.byForm[form.id], `form ${form.id} is never produced`);

  for (const cpId of chapter.cpIds) {
    const batch = vxGenerateBatch(chapter, { cpId, seed: `proof-${cpId}`, count: 8 });
    assert.equal(batch.length, 8, `${cpId}: batch size`);
    for (const item of batch) assert.equal(item.built.cp, cpId, `${cpId}: batch returned ${item.built.cp}`);
  }
  for (const profile of ["SSC", "BANKING"] as const satisfies readonly VxProfile[]) {
    const allowed = new Set(chapter.forms.filter((form) => form.profiles.includes(profile)).map((form) => form.id));
    const batch = vxGenerateBatch(chapter, { profile, seed: `proof-${profile}`, count: 30 });
    assert.equal(batch.length, 30, `${profile}: batch size`);
    for (const item of batch) {
      assert.ok(allowed.has(item.built.form), `${profile}: form ${item.built.form} is not used in ${profile} papers`);
      assert.equal(item.built.options.length, VX_OPTION_COUNT[profile], `${profile}: ${item.itemId} has ${item.built.options.length} options`);
    }
    assert.equal(new Set(batch.map((item) => item.itemId)).size, batch.length, `${profile}: batch repeats a question`);
    // Every checkpoint can be printed in this exam family with the right number of options.
    for (const cpId of chapter.cpIds) {
      const scoped = vxGenerateBatch(chapter, { cpId, profile, seed: `proof-${profile}-${cpId}`, count: 4 });
      for (const item of scoped) {
        assert.equal(item.built.cp, cpId, `${profile} ${cpId}: batch returned ${item.built.cp}`);
        assert.equal(item.built.options.length, VX_OPTION_COUNT[profile], `${profile} ${cpId}: ${item.itemId} has ${item.built.options.length} options`);
      }
    }
  }
  return stats;
}
