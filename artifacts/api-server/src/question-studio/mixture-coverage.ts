// CP-007 remains available through explicit CP/QL requests only.
const ranges = [[1,11],[12,28],[29,37],[38,47],[48,60],[61,67]] as const;
const digits = (n: number) => String(n).padStart(3, "0");
export const mixtureDeck = ranges.flatMap(([first,last], index) =>
  Array.from({length:last-first+1}, (_,i) => ({
    packageId: "MAL-001", cpId: "MAL-CP-" + digits(index + 1),
    qlId: "MAL-QL-" + digits(first + i), position: i / (last-first+1),
  }))).sort((a,b) => a.position - b.position);

export function mixtureWindow(start: number, count: number) {
  if (!Number.isSafeInteger(start) || start < 0 || !Number.isInteger(count) || count < 0 || count > 50)
    throw new Error("Invalid mixture coverage window");
  const total = mixtureDeck.length, end = start + count;
  return {
    slots: Array.from({length:count}, (_,i) => mixtureDeck[(start+i)%total]!),
    progress: {start, end, total, covered:end ? (end-1)%total+1 : 0, cycle:Math.max(1,Math.ceil(end/total))},
  };
}
