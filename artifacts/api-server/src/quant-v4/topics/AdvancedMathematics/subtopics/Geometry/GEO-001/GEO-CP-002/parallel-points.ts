// Keep the marked angle and the transversal consistent, including obtuse givens.
export function parallelPoints(degrees: number) {
  const slopeX = 1 / Math.tan(degrees * Math.PI / 180);
  const point = (id: string, x: number, y: number) => ({ id, label: id, x, y });
  const onTransversal = (id: string, y: number) => point(id, 130 + (y - 90) * slopeX, y);
  return [
    point("A", 10, 50), onTransversal("P", 50), point("B", 250, 50),
    point("C", 10, 130), onTransversal("Q", 130), point("D", 250, 130),
    onTransversal("E", 10), onTransversal("F", 170),
  ];
}
