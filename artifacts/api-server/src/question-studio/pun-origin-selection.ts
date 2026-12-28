import { CP020_FAMILIES } from "../punjabi-v1/packages/PUN-001/checkpoints/CP020";
import type { PunjabiDifficulty } from "../punjabi-v1/core/types";
import { punKey } from "./pun-selection";

type Family = (typeof CP020_FAMILIES)[number];
type Entry = { key: string; ids: readonly string[] };
// Cache only immutable selection data. Learner history stays request-local.
const catalog = new Map<string, Entry[]>();
function entries(f: Family) {
  let rows = catalog.get(f.familyId);
  if (!rows) {
    rows = Array.from({ length: f.semanticCapacity }, (_, i) => {
      const q = f.generate(i + 1, f.targetDifficulties[0]!);
      return { key: punKey(q.stem, q.options), ids: q.metadata.authorityIds };
    });
    catalog.set(f.familyId, rows);
  }
  return rows;
}
export function originBatch(history?: Set<string>) {
  const used = history ?? new Set<string>();
  const vocabulary = new Set<string>();
  const counts = new Map<string, number>();
  const exhausted = new Set<string>();
  return (level: PunjabiDifficulty, mixed: boolean, id: string | undefined, seed: number, offset: number) => {
    const eligible = CP020_FAMILIES.filter(
      (f) =>
        !exhausted.has(f.familyId) &&
        (!id || f.familyId === id) &&
        (mixed || f.targetDifficulties.includes(level)),
    );
    const start = eligible.length ? offset % eligible.length : 0;
    const order = [...eligible.slice(start), ...eligible.slice(0, start)];
    order.sort((a, b) => (counts.get(a.familyId) ?? 0) - (counts.get(b.familyId) ?? 0));
    // First avoid all previously shown words, then avoid repeated targets.
    // Only relax vocabulary when necessary. Never relax question exclusions.
    for (const pass of [0, 1, 2]) {
      for (const family of order) {
        if (exhausted.has(family.familyId)) continue;
        const rows = entries(family);
        let remaining = false;
        for (let step = 0; step < rows.length; step++) {
          const { key, ids } = rows[(seed - 1 + step) % rows.length]!;
          if (used.has(key)) continue;
          remaining = true;
          if (pass === 0 && ids.some((x) => vocabulary.has(x))) continue;
          if (pass === 1 && vocabulary.has(ids[0]!)) continue;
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
      new Error("No unused questions remain for PUN-001-CP020. Reduce the count or change the selection."),
      { statusCode: 409 },
    );
  };
}
