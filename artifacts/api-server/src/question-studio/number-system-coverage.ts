import {
  NUMBER_SYSTEM_FINAL_CHECKPOINT_ALLOCATIONS as allocations,
  formatNumberSystemQlId,
} from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/design/number-system-final-allocation-authority";

// Interleave checkpoints. A fixed permutation also keeps the tail and head
// distinct when a review batch straddles two cycles.
export const coverageDeck = Array.from(
  { length: Math.max(...allocations.map(cp => cp.permanentQlCount)) },
  (_, round) => allocations.flatMap(cp => round < cp.permanentQlCount ? [{
    packageId: cp.packageId, cpId: cp.cpId,
    qlId: formatNumberSystemQlId(cp.firstQlNumber + round),
  }] : []),
).flat();

export function coverageWindow(start: number, count: number) {
  if (!Number.isSafeInteger(start) || start < 0 || !Number.isInteger(count) || count < 0 || count > 50)
    throw new Error("Invalid Number System coverage window");
  const total = coverageDeck.length;
  const end = start + count;
  const covered = end === 0 ? 0 : ((end - 1) % total) + 1;
  return {
    slots: Array.from({ length: count }, (_, index) => coverageDeck[(start + index) % total]!),
    progress: { start, end, total, covered, cycle: Math.max(1, Math.ceil(end / total)) },
  };
}
