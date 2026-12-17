import { gcdMany, stableHash } from "./math";
import type { Rap001Variables } from "./types";

// Keep historical batches (including coin-v2) on their original arithmetic.
export const RAP001_VARIANT = "rap-v4";
export function usesRatioV4(seed?: string) {
  return seed?.split(":").includes(RAP001_VARIANT) ?? false;
}
export function usesVariedValues(seed?: string) {
  return usesRatioV4(seed) || (seed?.split(":").includes("rap-v3") ?? false);
}

// Mix the whole seed before taking a small remainder. Consecutive field
// labels otherwise force adjacent numbers and repeat the same few tuples.
export function draw(seed: string, field: string, size: number) {
  let h = stableHash(seed + ":" + field);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) % size;
}

export function distinctParts(seed: string, size: number, count: number) {
  const pool = Array.from({ length: size }, (_, i) => i + 1);
  return Array.from({ length: count }, (_, i) => pool.splice(draw(seed, String(i), pool.length), 1)[0]!);
}

// Use unequal reduced fractions, keeping the resulting cross-products small.
const fractions: [number, number][] = [];
for (let d = 2; d <= 10; d++) {
  for (let n = 1; n < d; n++) {
    if (gcdMany([n, d]) === 1) fractions.push([n, d]);
  }
}

export function fractionPair(seed: string): Rap001Variables {
  const [a,b] = distinctParts(seed, fractions.length, 2);
  const [numerator1,denominator1] = fractions[a! - 1]!;
  const [numerator2,denominator2] = fractions[b! - 1]!;
  return { numerator1, denominator1, numerator2, denominator2 };
}

// For mean and third proportionals, a common scale keeps the result
// integral even when the inputs are not perfect squares.
export function proportionValues(seed: string, third: boolean) {
  const scale = 1 + draw(seed, "scale", usesRatioV4(seed) ? 9 : 5);
  const limit = usesRatioV4(seed) ? 324 : 144;
  const [a,b] = distinctParts(seed, Math.floor(Math.sqrt(limit / scale)), 2);
  return { numA: scale * a! * a!, numB: scale * (third ? a! : b!) * b! };
}
