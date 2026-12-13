// Scene helpers for the Mirror and Water Images exam runtime: building nodes,
// reflecting them, and a canonical "looks the same" key used to keep options apart.
import type { SpatialNode, SpatialPoint, SpatialScene, SpatialStyle } from "../types";
import { glyphStrokes, GLYPH_HEIGHT, GLYPH_WIDTH, type GlyphFlip } from "./glyphs";

export const INK = "#111";
export const SHADE = "#9ca3af";

export type Axis = "LEFT_RIGHT" | "TOP_BOTTOM";

const r3 = (value: number) => Math.round(value * 1000) / 1000;

export function line(id: string, a: SpatialPoint, b: SpatialPoint, style: SpatialStyle = {}): SpatialNode {
  return { kind: "line", id, start: a, end: b, style: { stroke: INK, strokeWidth: 2, lineCap: "round", ...style } };
}

export function polyline(id: string, points: SpatialPoint[], style: SpatialStyle = {}): SpatialNode {
  return { kind: "polyline", id, points, style: { stroke: INK, strokeWidth: 2, fill: "none", lineCap: "round", lineJoin: "round", ...style } };
}

export function polygon(id: string, points: SpatialPoint[], style: SpatialStyle = {}): SpatialNode {
  return { kind: "polygon", id, points, style: { stroke: INK, strokeWidth: 2, fill: "none", lineJoin: "round", ...style } };
}

export function circle(id: string, center: SpatialPoint, radius: number, style: SpatialStyle = {}): SpatialNode {
  return { kind: "circle", id, center, radius, style: { stroke: INK, strokeWidth: 2, fill: "none", ...style } };
}

export function mapNodePoints(node: SpatialNode, map: (p: SpatialPoint) => SpatialPoint): SpatialNode {
  const m = (p: SpatialPoint) => { const q = map(p); return { x: r3(q.x), y: r3(q.y) }; };
  switch (node.kind) {
    case "line": return { ...node, start: m(node.start), end: m(node.end) };
    case "circle": return { ...node, center: m(node.center) };
    case "polygon":
    case "polyline": return { ...node, points: node.points.map(m) };
    case "arc": throw new Error("Mirror/Water runtime does not use arc nodes.");
  }
}

export function reflectPoint(p: SpatialPoint, axis: Axis, centre: SpatialPoint): SpatialPoint {
  return axis === "LEFT_RIGHT" ? { x: 2 * centre.x - p.x, y: p.y } : { x: p.x, y: 2 * centre.y - p.y };
}

export function halfTurnPoint(p: SpatialPoint, centre: SpatialPoint): SpatialPoint {
  return { x: 2 * centre.x - p.x, y: 2 * centre.y - p.y };
}

export function scene(id: string, viewBox: SpatialScene["viewBox"], nodes: SpatialNode[]): SpatialScene {
  return { version: "1.0", id, viewBox, nodes };
}

// ---------- glyph strings ----------

export const GLYPH_PITCH = 15;
export const STRING_PAD = 4;
export const STRING_STROKE = 1.8;

export interface PlacedGlyph {
  character: string;
  flip: GlyphFlip;
}

export function stringViewBox(length: number) {
  return { minX: 0, minY: 0, width: r3(length * GLYPH_PITCH - (GLYPH_PITCH - GLYPH_WIDTH) + 2 * STRING_PAD), height: GLYPH_HEIGHT + 2 * STRING_PAD };
}

export function glyphNodes(glyphs: readonly PlacedGlyph[], idPrefix = "glyph", scale = 1, origin: SpatialPoint = { x: STRING_PAD, y: STRING_PAD }, strokeWidth = STRING_STROKE): SpatialNode[] {
  const nodes: SpatialNode[] = [];
  glyphs.forEach((glyph, slot) => {
    glyphStrokes(glyph.character, glyph.flip).forEach((stroke, strokeIndex) => {
      nodes.push(polyline(`${idPrefix}-${slot}-${strokeIndex}`, stroke.map(([x, y]) => ({
        x: r3(origin.x + (slot * GLYPH_PITCH + x) * scale),
        y: r3(origin.y + y * scale),
      })), { strokeWidth }));
    });
  });
  for (const node of nodes) node.role = idPrefix.startsWith("label") ? "mirror-label" : "glyph";
  return nodes;
}

// ---------- canonical visual key ----------

function pt(p: SpatialPoint): string {
  return `${(Math.round(p.x * 10) / 10).toFixed(1)},${(Math.round(p.y * 10) / 10).toFixed(1)}`;
}

function segments(points: readonly SpatialPoint[], closed: boolean): string[] {
  const out: string[] = [];
  const count = closed ? points.length : points.length - 1;
  for (let index = 0; index < count; index += 1) {
    const a = pt(points[index]!);
    const b = pt(points[(index + 1) % points.length]!);
    if (a === b) continue;
    out.push(a < b ? `${a}>${b}` : `${b}>${a}`);
  }
  return out;
}

/** Order-independent description of what a scene looks like. Two scenes with the same key look identical. */
export function visualKey(input: SpatialScene, ignoreRoles: readonly string[] = []): string {
  const parts: string[] = [];
  for (const node of input.nodes) {
    if (node.role && ignoreRoles.includes(node.role)) continue;
    const style = `${node.style?.fill ?? "none"}/${node.style?.strokeWidth ?? 2}/${(node.style?.dashArray ?? []).join(".")}`;
    switch (node.kind) {
      case "line": parts.push(...segments([node.start, node.end], false).map((s) => `S${style}:${s}`)); break;
      case "polyline": parts.push(...segments(node.points, false).map((s) => `S${style}:${s}`)); break;
      case "polygon": parts.push(`G${style}:${segments(node.points, true).sort().join(";")}`); break;
      case "circle": parts.push(`C${style}:${pt(node.center)}:${(Math.round(node.radius * 10) / 10).toFixed(1)}`); break;
      case "arc": parts.push(`A:${pt(node.center)}`); break;
    }
  }
  return parts.sort().join("|");
}
