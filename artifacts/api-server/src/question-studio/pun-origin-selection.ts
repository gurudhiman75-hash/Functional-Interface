import { CP020_FAMILIES } from "../punjabi-v1/packages/PUN-001/checkpoints/CP020";
import { supplements, capacities } from "../punjabi-v1/packages/PUN-001/checkpoints/supplement";
import { addedFamilies, extraLimits } from "../punjabi-v1/packages/PUN-001/checkpoints/expansion";
import type { PunjabiDifficulty } from "../punjabi-v1/core/types";
import { EXAM_STYLE } from "./pun-direct-style";
import { punDirectKey, punKey } from "./pun-selection";

// Practice sets registered for these checkpoints outside their own modules.
function extraFamilies(cpId: string) {
  return addedFamilies(cpId.slice(-5)).map((f) => ({
    ...f, semanticCapacity: extraLimits.get(`PUN-001-${cpId.slice(-5)}-${f.familyId}`)!,
  }));
}
const origins = [...CP020_FAMILIES, ...extraFamilies("PUN-001-CP020")];
function familiesFor(cpId: string) {
  const cp = supplements.find((set) => set.cpId === cpId)!;
  return [...cp.families.map((f) => ({
    ...f, semanticCapacity: capacities.get(cpId + "-" + f.familyId)!,
  })), ...extraFamilies(cpId)];
}
const compounds = familiesFor("PUN-001-CP021");
const voices = familiesFor("PUN-001-CP022");
const meanings = familiesFor("PUN-001-CP023");
const phrases27 = familiesFor("PUN-001-CP027");
export function phraseBatch(history?: Set<string>, examStyle = false) { return vocabularyBatch(phrases27, "PUN-001-CP027", history, examStyle); }
const clauses = familiesFor("PUN-001-CP026");
export function clauseBatch(history?: Set<string>, examStyle = false) { return vocabularyBatch(clauses, "PUN-001-CP026", history, examStyle); }
const parts = familiesFor("PUN-001-CP025");
export function partsBatch(history?: Set<string>, examStyle = false) { return vocabularyBatch(parts, "PUN-001-CP025", history, examStyle); }
const speech = familiesFor("PUN-001-CP024");
export function speechBatch(history?: Set<string>, examStyle = false) { return vocabularyBatch(speech, "PUN-001-CP024", history, examStyle); }
export function meaningBatch(history?: Set<string>, examStyle = false) { return vocabularyBatch(meanings, "PUN-001-CP023", history, examStyle); }
type Family = (typeof CP020_FAMILIES)[number] | (typeof compounds)[number];
type Entry = { key: string; ids: readonly string[] };
// Cache only immutable selection data. Learner history stays request-local.
const catalogs = { full: new Map<Family, Entry[]>(), direct: new Map<Family, Entry[]>() };
function entries(f: Family, examStyle: boolean) {
  const catalog = examStyle ? catalogs.direct : catalogs.full;
  const keyOf = examStyle ? punDirectKey : punKey;
  let rows = catalog.get(f);
  if (!rows) {
    rows = Array.from({ length: f.semanticCapacity }, (_, i) => {
      const q = f.generate(i + 1, f.targetDifficulties[0]!);
      return { key: keyOf(q.stem, q.options), ids: q.metadata.authorityIds };
    });
    catalog.set(f, rows);
  }
  return rows;
}
export function originBatch(history?: Set<string>, examStyle = false) {
  return vocabularyBatch(origins, "PUN-001-CP020", history, examStyle);
}
export function compoundBatch(history?: Set<string>, examStyle = false) {
  return vocabularyBatch(compounds, "PUN-001-CP021", history, examStyle);
}
export function voiceBatch(history?: Set<string>, examStyle = false) {
  return vocabularyBatch(voices, "PUN-001-CP022", history, examStyle);
}
function vocabularyBatch(families: readonly Family[], cpId: string, history?: Set<string>, examStyle = false) {
  const targets = new Set<string>();
  const used = history ?? new Set<string>();
  const vocabulary = new Set<string>();
  const counts = new Map<string, number>();
  const exhausted = new Set<string>();
  return (level: PunjabiDifficulty, mixed: boolean, id: string | undefined, seed: number, offset: number) => {
    const eligible = families.filter(
      (f) =>
        !exhausted.has(f.familyId) &&
        (!id || f.familyId === id) &&
        (!examStyle || !!id || EXAM_STYLE.has(cpId + "-" + f.familyId)) &&
        (mixed || f.targetDifficulties.includes(level)),
    );
    const start = eligible.length ? offset % eligible.length : 0;
    const order = [...eligible.slice(start), ...eligible.slice(0, start)];
    order.sort((a, b) => (counts.get(a.familyId) ?? 0) - (counts.get(b.familyId) ?? 0));
    if (mixed && cpId === "PUN-001-CP020") {
      // Reserve scarce word sets before broad families draw from them.
      const remaining = new Map<Family, number>();
      for (const family of order) {
        if (!counts.has(family.familyId)) {
          remaining.set(family, entries(family, examStyle).filter(row =>
            !used.has(row.key) && !row.ids.some(id => vocabulary.has(id))).length);
        }
      }
      order.sort((a, b) => (remaining.get(a) ?? Infinity) - (remaining.get(b) ?? Infinity));
    }
    // First avoid all previously shown words, then avoid repeated targets.
    // Only relax vocabulary when necessary. Never relax question exclusions.
    for (const pass of [0, 1, 2, 3]) {
      for (const family of order) {
        if (exhausted.has(family.familyId)) continue;
        const rows = entries(family, examStyle);
        let remaining = false;
        for (let step = 0; step < rows.length; step++) {
          const { key, ids } = rows[(seed - 1 + step) % rows.length]!;
          if (used.has(key)) continue;
          remaining = true;
          if (pass === 0 && ids.some((x) => vocabulary.has(x))) continue;
          if (pass === 1 && vocabulary.has(ids[0]!)) continue;
          if (pass === 2 && targets.has(ids[0]!)) continue;
          targets.add(ids[0]!);
          used.add(key);
          ids.forEach((x) => vocabulary.add(x));
          counts.set(family.familyId, (counts.get(family.familyId) ?? 0) + 1);
          const difficulty = family.targetDifficulties[0]!;
          const generationSeed = seed + step;
          return {
            family,
            difficulty,
            generationSeed,
            question: family.generate(generationSeed, difficulty),
          };
        }
        if (!remaining) exhausted.add(family.familyId);
      }
    }
    throw Object.assign(
      new Error("No unused questions remain for " + cpId + ". Reduce the count or change the selection."),
      { statusCode: 409 },
    );
  };
}
