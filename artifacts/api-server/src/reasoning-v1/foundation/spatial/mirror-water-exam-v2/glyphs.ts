// Stroke font used by the Mirror and Water Images chapter (MIR-001 / WAT-001).
// Every glyph sits in a 10 x 16 box (x right, y down). Curves are sampled with
// steps that keep symmetric letters exactly symmetric, so a student never sees
// two options that look the same but are scored differently.

export type GlyphPoint = readonly [number, number];
export type GlyphStroke = readonly GlyphPoint[];

export const GLYPH_WIDTH = 10;
export const GLYPH_HEIGHT = 16;

function arc(cx: number, cy: number, rx: number, ry: number, fromDeg: number, toDeg: number, steps = 24): GlyphPoint[] {
  const points: GlyphPoint[] = [];
  for (let index = 0; index <= steps; index += 1) {
    const angle = ((fromDeg + ((toDeg - fromDeg) * index) / steps) * Math.PI) / 180;
    points.push([round(cx + rx * Math.cos(angle)), round(cy + ry * Math.sin(angle))]);
  }
  return points;
}

function round(value: number): number {
  return Math.round(value * 1000) / 1000;
}

function rotateHalfTurn(strokes: readonly GlyphStroke[]): GlyphStroke[] {
  return strokes.map((stroke) => stroke.map(([x, y]) => [round(GLYPH_WIDTH - x), round(GLYPH_HEIGHT - y)] as GlyphPoint));
}

const SIX: GlyphStroke[] = [
  arc(5, 11, 4.5, 5, 0, 360, 32),
  [[8.5, 0.5], [5.5, 1.6], [3, 3.6], [1.3, 6.4], [0.5, 11]],
];

export const GLYPHS: Readonly<Record<string, readonly GlyphStroke[]>> = Object.freeze({
  A: [[[0, 16], [5, 0], [10, 16]], [[2, 9.6], [8, 9.6]]],
  B: [
    [[0, 0], [0, 16]],
    [[0, 0], [6, 0], ...arc(6, 4, 3.5, 4, -90, 90, 12), [0, 8]],
    [[0, 8], [6, 8], ...arc(6, 12, 3.5, 4, -90, 90, 12), [0, 16]],
  ],
  C: [arc(5.5, 8, 4.5, 8, 45, 315, 24)],
  D: [[[0, 0], [0, 16]], [[0, 0], [3.5, 0], ...arc(3.5, 8, 6, 8, -90, 90, 16), [0, 16]]],
  E: [[[10, 0], [0, 0], [0, 16], [10, 16]], [[0, 8], [7, 8]]],
  F: [[[10, 0], [0, 0], [0, 16]], [[0, 7.5], [7, 7.5]]],
  G: [[...arc(5.5, 8, 4.5, 8, -40, -360, 24), [6, 8]]],
  H: [[[0, 0], [0, 16]], [[10, 0], [10, 16]], [[0, 8], [10, 8]]],
  I: [[[5, 0], [5, 16]], [[2, 0], [8, 0]], [[2, 16], [8, 16]]],
  J: [[[3, 0], [10, 0]], [[8, 0], [8, 12], ...arc(4.5, 12, 3.5, 4, 0, 180, 12).slice(1)]],
  K: [[[0, 0], [0, 16]], [[10, 0], [0, 8], [10, 16]]],
  L: [[[0, 0], [0, 16], [10, 16]]],
  M: [[[0, 16], [0, 0], [5, 9], [10, 0], [10, 16]]],
  N: [[[0, 16], [0, 0], [10, 16], [10, 0]]],
  O: [arc(5, 8, 5, 8, 0, 360, 32)],
  P: [[[0, 16], [0, 0], [6, 0], ...arc(6, 4.5, 4, 4.5, -90, 90, 12), [0, 9]]],
  Q: [arc(5, 8, 5, 8, 0, 360, 32), [[6, 11], [10, 16]]],
  R: [[[0, 16], [0, 0], [6, 0], ...arc(6, 4.5, 4, 4.5, -90, 90, 12), [0, 9]], [[5, 9], [10, 16]]],
  S: [[...arc(5, 4, 4.5, 4, -20, -270, 16), ...arc(5, 12, 4.5, 4, -90, 160, 16).slice(1)]],
  T: [[[0, 0], [10, 0]], [[5, 0], [5, 16]]],
  U: [[[0, 0], [0, 11], ...arc(5, 11, 5, 5, 180, 0, 16).slice(1), [10, 0]]],
  V: [[[0, 0], [5, 16], [10, 0]]],
  W: [[[0, 0], [2.5, 16], [5, 6], [7.5, 16], [10, 0]]],
  X: [[[0, 0], [10, 16]], [[10, 0], [0, 16]]],
  Y: [[[0, 0], [5, 8], [10, 0]], [[5, 8], [5, 16]]],
  Z: [[[0, 0], [10, 0], [0, 16], [10, 16]]],
  "0": [arc(5, 8, 4, 8, 0, 360, 32)],
  "1": [[[2, 3], [5, 0], [5, 16]], [[2, 16], [8, 16]]],
  "2": [[...arc(5, 4.5, 4.5, 4.5, -160, 25, 16), [0, 16], [10, 16]]],
  "3": [[...arc(5, 4, 4.5, 4, -160, 90, 16), ...arc(5, 12, 4.5, 4, -90, 160, 16).slice(1)]],
  "4": [[[7, 16], [7, 0], [0, 11], [10, 11]]],
  "5": [[[9, 0], [1, 0], [1, 7.4], ...arc(5, 11, 4.5, 5, -145, 150, 20)]],
  "6": SIX,
  "7": [[[0, 0], [10, 0], [4, 16]]],
  "8": [arc(5, 4, 4.25, 4, 0, 360, 32), arc(5, 12, 4.25, 4, 0, 360, 32)],
  "9": rotateHalfTurn(SIX),
});

export type GlyphFlip = "NONE" | "LEFT_RIGHT" | "TOP_BOTTOM" | "HALF_TURN";

export function glyphStrokes(character: string, flip: GlyphFlip = "NONE"): GlyphStroke[] {
  const strokes = GLYPHS[character];
  if (!strokes) throw new Error(`Mirror/Water stroke font has no glyph for '${character}'.`);
  return strokes.map((stroke) => stroke.map(([x, y]) => {
    if (flip === "LEFT_RIGHT") return [round(GLYPH_WIDTH - x), y] as GlyphPoint;
    if (flip === "TOP_BOTTOM") return [x, round(GLYPH_HEIGHT - y)] as GlyphPoint;
    if (flip === "HALF_TURN") return [round(GLYPH_WIDTH - x), round(GLYPH_HEIGHT - y)] as GlyphPoint;
    return [x, y] as GlyphPoint;
  }));
}

function segmentKey(strokes: readonly GlyphStroke[]): string {
  const segments: string[] = [];
  for (const stroke of strokes) {
    for (let index = 1; index < stroke.length; index += 1) {
      const a = stroke[index - 1]!;
      const b = stroke[index]!;
      const p = `${a[0].toFixed(1)},${a[1].toFixed(1)}`;
      const q = `${b[0].toFixed(1)},${b[1].toFixed(1)}`;
      if (p === q) continue;
      segments.push(p < q ? `${p}-${q}` : `${q}-${p}`);
    }
  }
  return segments.sort().join("|");
}

/** True when the glyph looks exactly the same after the given flip. */
export function glyphLooksSameAfter(character: string, flip: GlyphFlip): boolean {
  return segmentKey(glyphStrokes(character, "NONE")) === segmentKey(glyphStrokes(character, flip));
}
