import type { GenerationPackage } from './api';

/** Measured pools stop counting here, so this value means "at least this many". */
export const AVAILABILITY_CAP = 50;

/**
 * Different questions one checkpoint can give. `undefined` means it was never measured,
 * and an unmeasured choice is never hidden or limited.
 */
export function cpAvailable(pkg: GenerationPackage, cpId: string, difficulty: string, banking: boolean): number | undefined {
  const counts = { ...pkg.availability?.counts?.[cpId], ...(banking ? pkg.availability?.banking?.[cpId] : undefined) };
  const key = pkg.difficultyFilterSupported === false ? 'Any' : difficulty;
  if (key !== 'Mixed') return counts[key];
  const values = Object.values(counts);
  return values.length ? Math.min(AVAILABILITY_CAP, values.reduce((sum, value) => sum + value, 0)) : undefined;
}

/**
 * Largest batch that can be filled without repeats, or `undefined` when there is no known limit.
 * Chosen checkpoints share a batch evenly; a whole-chapter mix can draw on every checkpoint.
 */
export function batchLimit(pkg: GenerationPackage, selected: readonly string[], all: readonly string[], difficulty: string, banking: boolean): number | undefined {
  const values = (selected.length ? selected : all).map((cpId) => cpAvailable(pkg, cpId, difficulty, banking));
  if (!values.length || values.some((value) => value === undefined)) return undefined;
  const known = values as number[];
  if (!selected.length) {
    return known.some((value) => value >= AVAILABILITY_CAP) ? undefined : known.reduce((sum, value) => sum + value, 0);
  }
  // Question n goes to checkpoint n % k, so the first checkpoint to run dry sets the limit.
  const limit = Math.min(...known.map((value, index) => value >= AVAILABILITY_CAP ? Infinity : value * known.length + index));
  return Number.isFinite(limit) ? limit : undefined;
}

export function availableLabel(count: number | undefined): string {
  if (count === undefined) return '';
  if (count === 0) return 'none available';
  return `${count >= AVAILABILITY_CAP ? `${AVAILABILITY_CAP}+` : count} available`;
}
