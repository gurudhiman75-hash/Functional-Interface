/** Checkpoints that can really give a question for this request, so a chapter mix never lands on an empty one. */
export function checkpointsThatDraw<T extends string>(cpIds: readonly T[], draw: (cpId: T) => unknown): readonly T[] {
  const filled = cpIds.filter((cpId) => {
    try { draw(cpId); return true; } catch { return false; }
  });
  return filled.length ? filled : cpIds;
}
