// Preserve every stated rate. Choose a nearby starting count for which all
// intermediate groups are whole, including groups omitted from the answer.
export function compatibleCount(base: number, factors: readonly number[]): number {
  const works = (n: number) => factors.every(f => Math.abs(n * f - Math.round(n * f)) < 1e-8);
  if (works(base)) return base;
  for (let delta = 1; delta <= 1000000; delta++) {
    if (works(base + delta)) return base + delta;
    if (base > delta && works(base - delta)) return base - delta;
  }
  throw new Error("No integral count for the selected percentage stages");
}

export function subgroupTotal(total: number, share: number, first: number, second: number) {
  const part = share / 100;
  return compatibleCount(total, [part, part * (1 + first / 100), (1 - part) * (1 + second / 100)]);
}
