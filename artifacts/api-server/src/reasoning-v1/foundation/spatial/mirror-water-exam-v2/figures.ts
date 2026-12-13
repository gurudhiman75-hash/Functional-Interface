// Exam-style line figures for mirror and water image questions: a frame with
// two or three small parts (arrow, flag, dot, shaded triangle and so on) placed
// in different corners. Every part is drawn from plain lines so it reads like
// the figures in SSC papers.
import type { SpatialNode, SpatialPoint } from "../types";
import { circle, line, mapNodePoints, polygon, polyline, INK, SHADE } from "./scene";

export type FigurePartKind = "ARROW" | "FLAG" | "DOT" | "RING" | "TRIANGLE" | "HOOK" | "STEPS" | "HALF_CIRCLE" | "KEY";
export type Cell = "TL" | "TR" | "BL" | "BR";

export const CELLS: readonly Cell[] = ["TL", "TR", "BL", "BR"];
export const CELL_CENTRE: Readonly<Record<Cell, SpatialPoint>> = {
  TL: { x: 32, y: 32 }, TR: { x: 68, y: 32 }, BL: { x: 32, y: 68 }, BR: { x: 68, y: 68 },
};

export type FrameKind = "SQUARE" | "SQUARE_DIAGONAL_DOWN" | "SQUARE_DIAGONAL_UP" | "CIRCLE" | "OPEN";

/** Cells that stay clear of the frame's inner lines. */
export function frameCells(frame: FrameKind): readonly Cell[] {
  if (frame === "SQUARE_DIAGONAL_DOWN") return ["TR", "BL"]; // diagonal from top-left to bottom-right
  if (frame === "SQUARE_DIAGONAL_UP") return ["TL", "BR"];
  return CELLS;
}

export function frameNodes(frame: FrameKind): SpatialNode[] {
  const square = polygon("frame", [{ x: 12, y: 12 }, { x: 88, y: 12 }, { x: 88, y: 88 }, { x: 12, y: 88 }]);
  switch (frame) {
    case "SQUARE": return [square];
    case "SQUARE_DIAGONAL_DOWN": return [square, line("frame-diagonal", { x: 12, y: 12 }, { x: 88, y: 88 })];
    case "SQUARE_DIAGONAL_UP": return [square, line("frame-diagonal", { x: 12, y: 88 }, { x: 88, y: 12 })];
    case "CIRCLE": return [circle("frame", { x: 50, y: 50 }, 43)];
    case "OPEN": return [line("frame-base", { x: 10, y: 92 }, { x: 90, y: 92 }), line("frame-side", { x: 10, y: 92 }, { x: 10, y: 8 })];
  }
}

export interface FigurePart {
  kind: FigurePartKind;
  /** Direction in degrees for arrows (0 = right, 90 = down) or a variant number for other parts. */
  variant: number;
  cell: Cell;
}

/** Local drawing of a part around (0, 0), roughly within ±11. */
function localPart(kind: FigurePartKind, variant: number, id: string): SpatialNode[] {
  switch (kind) {
    case "ARROW": {
      const nodes = [
        line(`${id}-shaft`, { x: -11, y: 0 }, { x: 11, y: 0 }),
        polyline(`${id}-head`, [{ x: 5, y: -6 }, { x: 11, y: 0 }, { x: 5, y: 6 }]),
      ];
      const a = (variant * Math.PI) / 180;
      return nodes.map((node) => mapNodePoints(node, (p) => ({ x: p.x * Math.cos(a) - p.y * Math.sin(a), y: p.x * Math.sin(a) + p.y * Math.cos(a) })));
    }
    case "FLAG": {
      const s = variant === 0 ? 1 : -1; // 0 = flag flies to the right
      return [
        line(`${id}-pole`, { x: -4 * s, y: -11 }, { x: -4 * s, y: 11 }),
        polygon(`${id}-cloth`, [{ x: -4 * s, y: -11 }, { x: 9 * s, y: -6 }, { x: -4 * s, y: -1 }], { fill: SHADE, strokeWidth: 1.6 }),
      ];
    }
    case "DOT": return [circle(`${id}-dot`, { x: 0, y: 0 }, 4, { fill: INK, strokeWidth: 1 })];
    case "RING": return [circle(`${id}-ring`, { x: 0, y: 0 }, 6)];
    case "TRIANGLE": {
      // right angle in one corner: 0 TL, 1 TR, 2 BR, 3 BL
      const corners: SpatialPoint[] = [{ x: -9, y: -9 }, { x: 9, y: -9 }, { x: 9, y: 9 }, { x: -9, y: 9 }];
      const v = ((variant % 4) + 4) % 4;
      return [polygon(`${id}-tri`, [corners[v]!, corners[(v + 1) % 4]!, corners[(v + 3) % 4]!], { fill: SHADE, strokeWidth: 1.6 })];
    }
    case "HOOK": {
      // L shape; variant = corner of the bend: 0 BL, 1 TL, 2 TR, 3 BR
      const bends: SpatialPoint[] = [{ x: -9, y: 9 }, { x: -9, y: -9 }, { x: 9, y: -9 }, { x: 9, y: 9 }];
      const v = ((variant % 4) + 4) % 4;
      const b = bends[v]!;
      return [polyline(`${id}-hook`, [{ x: b.x, y: -b.y }, b, { x: -b.x * 0.6, y: b.y }])];
    }
    case "STEPS": {
      const pts: SpatialPoint[] = [{ x: -10, y: 9 }, { x: -3.5, y: 9 }, { x: -3.5, y: 1 }, { x: 3.5, y: 1 }, { x: 3.5, y: -7 }, { x: 10, y: -7 }];
      const fx = variant === 1 || variant === 2 ? -1 : 1;
      const fy = variant === 2 || variant === 3 ? -1 : 1;
      return [polyline(`${id}-steps`, pts.map((p) => ({ x: p.x * fx, y: p.y * fy })))];
    }
    case "HALF_CIRCLE": {
      // flat side faces: 0 left (bulge right), 1 up (bulge down), 2 right, 3 down
      const pts: SpatialPoint[] = [];
      for (let k = 0; k <= 12; k += 1) {
        const a = (-90 + (180 * k) / 12) * Math.PI / 180;
        pts.push({ x: -4 + 12 * Math.cos(a) * 0.85, y: 10 * Math.sin(a) });
      }
      const a = (((variant % 4) + 4) % 4) * Math.PI / 2;
      return [polygon(`${id}-half`, pts, { fill: INK, strokeWidth: 1 })].map((node) => mapNodePoints(node, (p) => ({ x: p.x * Math.cos(a) - p.y * Math.sin(a), y: p.x * Math.sin(a) + p.y * Math.cos(a) })));
    }
    case "KEY": {
      const nodes = [
        circle(`${id}-bow`, { x: -7, y: 0 }, 4),
        line(`${id}-blade`, { x: -3, y: 0 }, { x: 11, y: 0 }),
        line(`${id}-bit`, { x: 7, y: 0 }, { x: 7, y: 5 }),
        line(`${id}-bit2`, { x: 11, y: 0 }, { x: 11, y: 5 }),
      ];
      const a = (variant * Math.PI) / 180;
      return nodes.map((node) => mapNodePoints(node, (p) => ({ x: p.x * Math.cos(a) - p.y * Math.sin(a), y: p.x * Math.sin(a) + p.y * Math.cos(a) })));
    }
  }
}

/** Parts are drawn at this scale so they read clearly at phone size. */
const PART_SCALE = 1.3;

function placeLocal(node: SpatialNode, at: SpatialPoint): SpatialNode {
  const moved = mapNodePoints(node, (p) => ({ x: p.x * PART_SCALE + at.x, y: p.y * PART_SCALE + at.y }));
  return moved.kind === "circle" ? { ...moved, radius: Math.round(moved.radius * PART_SCALE * 1000) / 1000 } : moved;
}

export function partNodes(part: FigurePart, id: string, at: SpatialPoint = CELL_CENTRE[part.cell]): SpatialNode[] {
  return localPart(part.kind, part.variant, id).map((node) => {
    const moved = placeLocal(node, at);
    moved.role = `part-${part.kind.toLowerCase()}`;
    return moved;
  });
}

/** The same part after flipping it in place (its own drawing reflected or turned). */
export function flipPartNodes(part: FigurePart, id: string, how: "LEFT_RIGHT" | "TOP_BOTTOM" | "HALF_TURN", at: SpatialPoint): SpatialNode[] {
  const local = localPart(part.kind, part.variant, id).map((node) => mapNodePoints(node, (p) => ({
    x: how === "TOP_BOTTOM" ? p.x : -p.x,
    y: how === "LEFT_RIGHT" ? p.y : -p.y,
  })));
  return local.map((node) => {
    const moved = placeLocal(node, at);
    moved.role = `part-${part.kind.toLowerCase()}`;
    return moved;
  });
}

export function mirroredCell(cell: Cell, how: "LEFT_RIGHT" | "TOP_BOTTOM" | "HALF_TURN"): Cell {
  const top = cell[0] === "T";
  const left = cell[1] === "L";
  const nextTop = how === "LEFT_RIGHT" ? top : !top;
  const nextLeft = how === "TOP_BOTTOM" ? left : !left;
  return `${nextTop ? "T" : "B"}${nextLeft ? "L" : "R"}` as Cell;
}

export const ARROW_DIRECTIONS = [0, 45, 90, 135, 180, 225, 270, 315] as const;
