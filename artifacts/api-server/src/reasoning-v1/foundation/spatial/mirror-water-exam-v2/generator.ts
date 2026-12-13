// Exam-standard generator for Mirror and Water Images (MIR-001 / WAT-001).
//
//   SPA-QL-001  mirror image of a figure, mirror MN on the right, left or below (Easy)
//   SPA-QL-002  mirror image of a word or letter-number combination (Medium)
//   SPA-QL-003  mirror or water image of a clock diagram (Medium)
//   SPA-QL-004  water image of a figure (Easy)
//   SPA-QL-005  water image of a word, combination or number (Medium)
//
// Options are built from the same parts as the correct answer with one
// typical student slip each (wrong axis, half turn, moved but not flipped,
// one character left unflipped and so on). Every option is checked to look
// different from every other, and the answer letter is drawn at random.
import { validateSpatialPerceptualOptionUniquenessV2 } from "../gap-question-perceptual-v2";
import { hashSpatialSeed, SpatialSeededRandom } from "../seed";
import type { SpatialNode, SpatialPoint, SpatialScene } from "../types";
import { validateSpatialOptionUniqueness, validateSpatialScene } from "../validator";
import {
  ARROW_DIRECTIONS,
  CELL_CENTRE,
  frameCells,
  frameNodes,
  flipPartNodes,
  mirroredCell,
  partNodes,
  type Cell,
  type FigurePart,
  type FigurePartKind,
  type FrameKind,
} from "./figures";
import { glyphLooksSameAfter, type GlyphFlip } from "./glyphs";
import {
  CLUSTER_DIGITS,
  CLUSTER_LETTERS,
  MIRROR_WORDS,
  NUMBER_DIGITS,
  WATER_WORDS,
} from "./pools";
import {
  circle,
  glyphNodes,
  line,
  mapNodePoints,
  scene,
  stringViewBox,
  visualKey,
  INK,
  STRING_PAD,
  type PlacedGlyph,
} from "./scene";
import {
  clockText,
  figureText,
  stringText,
  type ClockFacts,
  type ClockTrap,
  type ExamLanguage,
  type FigureFacts,
  type FigureTrap,
  type FlipAxis,
  type LearnerText,
  type Letter,
  type Placement,
  type Reflection,
  type StringFacts,
  type StringTrap,
} from "./text";

export const MIRROR_WATER_EXAM_QL_IDS = ["SPA-QL-001", "SPA-QL-002", "SPA-QL-003", "SPA-QL-004", "SPA-QL-005"] as const;
export type MirrorWaterExamQlId = (typeof MIRROR_WATER_EXAM_QL_IDS)[number];
export const MIRROR_WATER_EXAM_LANGUAGES: readonly ExamLanguage[] = ["en", "hi", "pa"];

export function isMirrorWaterExamQlId(value: string): value is MirrorWaterExamQlId {
  return (MIRROR_WATER_EXAM_QL_IDS as readonly string[]).includes(value);
}

export interface MirrorWaterExamItem {
  qlId: MirrorWaterExamQlId;
  generationSeed: string;
  mode: string;
  stimulusScenes: SpatialScene[];
  optionScenes: SpatialScene[];
  correctIndex: 0 | 1 | 2 | 3;
  text: Readonly<Record<ExamLanguage, LearnerText>>;
}

const LETTERS: readonly Letter[] = ["A", "B", "C", "D"];
type Op = "NONE" | "LEFT_RIGHT" | "TOP_BOTTOM" | "HALF_TURN";

function otherAxis(axis: FlipAxis): FlipAxis {
  return axis === "LEFT_RIGHT" ? "TOP_BOTTOM" : "LEFT_RIGHT";
}

function opPoint(p: SpatialPoint, op: Op, centre: SpatialPoint): SpatialPoint {
  switch (op) {
    case "NONE": return p;
    case "LEFT_RIGHT": return { x: 2 * centre.x - p.x, y: p.y };
    case "TOP_BOTTOM": return { x: p.x, y: 2 * centre.y - p.y };
    case "HALF_TURN": return { x: 2 * centre.x - p.x, y: 2 * centre.y - p.y };
  }
}

/** Neutral node ids so nothing in the SVG hints at which option is which. */
function finish(id: string, viewBox: SpatialScene["viewBox"], nodes: SpatialNode[]): SpatialScene {
  return scene(id, viewBox, nodes.map((node, index) => ({ ...node, id: `n${index}` })));
}

interface Choice<T extends string> {
  trap: T;
  scene: SpatialScene;
  detail?: { part?: FigurePartKind; chars?: string[] };
}

/** Places the correct scene and three distractors; returns null if any two options look the same. */
function arrange<T extends string>(
  rng: SpatialSeededRandom,
  generationSeed: string,
  correct: SpatialScene,
  distractors: Choice<T>[],
): { options: SpatialScene[]; correctIndex: 0 | 1 | 2 | 3; placed: Array<Choice<T> & { letter: Letter }> } | null {
  if (distractors.length !== 3) return null;
  const keys = new Set<string>([visualKey(correct)]);
  for (const choice of distractors) {
    const key = visualKey(choice.scene);
    if (keys.has(key)) return null;
    keys.add(key);
  }
  // answer slot from its own hash so it stays uniform whatever the content draws did
  const correctIndex = (hashSpatialSeed(`${generationSeed}:answer-slot`) % 4) as 0 | 1 | 2 | 3;
  const order = rng.shuffle(distractors);
  const options: SpatialScene[] = [];
  const placed: Array<Choice<T> & { letter: Letter }> = [];
  let next = 0;
  for (let slot = 0; slot < 4; slot += 1) {
    if (slot === correctIndex) {
      options.push(correct);
      continue;
    }
    const choice = order[next++]!;
    options.push(choice.scene);
    placed.push({ ...choice, letter: LETTERS[slot]! });
  }
  const renamed = options.map((option, index) => ({ ...option, id: `option-${index}` }));
  if (!validateSpatialOptionUniqueness(renamed).ok) return null;
  if (!validateSpatialPerceptualOptionUniquenessV2(renamed).ok) return null;
  return { options: renamed, correctIndex, placed };
}

/** Pick distractors: every `required` group contributes one, the rest are drawn at random. */
function pickDistractors<T extends string>(
  rng: SpatialSeededRandom,
  correct: SpatialScene,
  pool: Choice<T>[],
  required: ReadonlyArray<readonly T[]>,
): Choice<T>[] | null {
  const correctKey = visualKey(correct);
  const usable: Choice<T>[] = [];
  const seen = new Set<string>([correctKey]);
  for (const choice of rng.shuffle(pool)) {
    const key = visualKey(choice.scene);
    if (seen.has(key)) continue;
    seen.add(key);
    usable.push(choice);
  }
  const chosen: Choice<T>[] = [];
  for (const group of required) {
    const candidate = usable.find((choice) => group.includes(choice.trap) && !chosen.includes(choice));
    if (!candidate) return null;
    chosen.push(candidate);
  }
  for (const choice of usable) {
    if (chosen.length >= 3) break;
    if (!chosen.includes(choice) && !chosen.some((other) => other.trap === choice.trap)) chosen.push(choice);
  }
  return chosen.length === 3 ? chosen : null;
}

/** The two traps worth explaining: near misses first, then the wrong axis, then the rest. */
function trapsToExplain<T extends string>(placed: Array<Choice<T> & { letter: Letter }>, priority: readonly T[]) {
  return [...placed]
    .sort((a, b) => priority.indexOf(a.trap) - priority.indexOf(b.trap) || a.letter.localeCompare(b.letter))
    .slice(0, 2)
    .sort((a, b) => a.letter.localeCompare(b.letter));
}

function texts<F>(facts: F, render: (language: ExamLanguage, facts: F) => LearnerText): Record<ExamLanguage, LearnerText> {
  return { en: render("en", facts), hi: render("hi", facts), pa: render("pa", facts) };
}

function allValid(item: MirrorWaterExamItem): boolean {
  return [...item.stimulusScenes, ...item.optionScenes].every((entry) => validateSpatialScene(entry).ok);
}

// ------------------------------------------------------------- mirror line MN

const LABEL_SCALE = 0.55;

/**
 * The mirror MN as exam papers draw it: a straight line beside (or under) the
 * object, with M at one end and N at the other.
 */
function mirrorLine(placement: Placement, box: { width: number; height: number }, gap: number, scale = LABEL_SCALE): { nodes: SpatialNode[]; viewBox: SpatialScene["viewBox"] } {
  const labelHeight = 16 * scale;
  const labelWidth = 10 * scale;
  const labels = (m: SpatialPoint, n: SpatialPoint) => [
    ...glyphNodes([{ character: "M", flip: "NONE" }], "label-m", scale, m, 1.4),
    ...glyphNodes([{ character: "N", flip: "NONE" }], "label-n", scale, n, 1.4),
  ];
  const mirrorNode = (a: SpatialPoint, b: SpatialPoint) => {
    const node = line("mirror", a, b, { strokeWidth: 1.8 });
    node.role = "mirror-line";
    return node;
  };
  if (placement === "RIGHT" || placement === "LEFT") {
    const x = placement === "RIGHT" ? box.width + gap : -gap;
    const top = -labelHeight - 2;
    const bottom = box.height + labelHeight + 2;
    const minX = placement === "RIGHT" ? 0 : x - labelWidth / 2 - 2;
    const maxX = placement === "RIGHT" ? x + labelWidth / 2 + 2 : box.width;
    return {
      nodes: [
        mirrorNode({ x, y: 0 }, { x, y: box.height }),
        ...labels({ x: x - labelWidth / 2, y: top + 0.5 }, { x: x - labelWidth / 2, y: box.height + 1.5 }),
      ],
      viewBox: { minX, minY: top, width: maxX - minX, height: bottom - top },
    };
  }
  if (placement === "BELOW") {
    const y = box.height + gap;
    const left = -labelWidth - 3;
    const right = box.width + labelWidth + 3;
    return {
      nodes: [
        mirrorNode({ x: 0, y }, { x: box.width, y }),
        ...labels({ x: left + 0.5, y: y - labelHeight / 2 }, { x: box.width + 2.5, y: y - labelHeight / 2 }),
      ],
      viewBox: { minX: left, minY: 0, width: right - left, height: y + labelHeight / 2 + 2 },
    };
  }
  return { nodes: [], viewBox: { minX: 0, minY: 0, width: box.width, height: box.height } };
}

function axisForPlacement(placement: Placement): FlipAxis {
  return placement === "BELOW" || placement === "WATER" ? "TOP_BOTTOM" : "LEFT_RIGHT";
}

// -------------------------------------------------------------------- figures

const FIGURE_BOX = { width: 100, height: 100 };
const FIGURE_CENTRE = { x: 50, y: 50 };
const PART_KINDS: readonly FigurePartKind[] = ["ARROW", "FLAG", "DOT", "RING", "TRIANGLE", "HOOK", "STEPS", "HALF_CIRCLE", "KEY"];
const FRAMES: readonly FrameKind[] = ["SQUARE", "SQUARE", "SQUARE", "CIRCLE", "CIRCLE", "SQUARE_DIAGONAL_DOWN", "SQUARE_DIAGONAL_UP", "OPEN"];

interface FigureSpec {
  frame: FrameKind;
  parts: FigurePart[];
}

function cellAfter(cell: Cell, op: Op): Cell {
  return op === "NONE" ? cell : mirroredCell(cell, op);
}

function drawFigure(spec: FigureSpec, frameOp: Op, moveOp: Op, flipOp: Op, slipIndex = -1): SpatialNode[] {
  const nodes = frameNodes(spec.frame).map((node) => mapNodePoints(node, (p) => opPoint(p, frameOp, FIGURE_CENTRE)));
  for (const node of nodes) node.role = "frame";
  spec.parts.forEach((part, index) => {
    const at = CELL_CENTRE[cellAfter(part.cell, moveOp)];
    const flip = index === slipIndex ? "NONE" : flipOp;
    nodes.push(...(flip === "NONE" ? partNodes(part, `p${index}`, at) : flipPartNodes(part, `p${index}`, flip, at)));
  });
  return nodes;
}

function partChangesUnder(part: FigurePart, op: Exclude<Op, "NONE">): boolean {
  const at = { x: 0, y: 0 };
  const before = scene("a", { minX: -20, minY: -20, width: 40, height: 40 }, partNodes(part, "p", at));
  const after = scene("b", { minX: -20, minY: -20, width: 40, height: 40 }, flipPartNodes(part, "p", op, at));
  return visualKey(before) !== visualKey(after);
}

function reflectArrow(degrees: number, op: Op): number {
  const norm = (value: number) => ((value % 360) + 360) % 360;
  switch (op) {
    case "NONE": return norm(degrees);
    case "LEFT_RIGHT": return norm(180 - degrees);
    case "TOP_BOTTOM": return norm(-degrees);
    case "HALF_TURN": return norm(degrees + 180);
  }
}

function randomPart(rng: SpatialSeededRandom, kind: FigurePartKind, cell: Cell): FigurePart {
  switch (kind) {
    case "ARROW": return { kind, cell, variant: rng.pick(ARROW_DIRECTIONS) };
    case "FLAG": return { kind, cell, variant: rng.int(0, 1) };
    case "KEY": return { kind, cell, variant: rng.pick([0, 90, 180, 270, 45, 315]) };
    case "DOT":
    case "RING": return { kind, cell, variant: 0 };
    default: return { kind, cell, variant: rng.int(0, 3) };
  }
}

function figureItem(qlId: "SPA-QL-001" | "SPA-QL-004", generationSeed: string): MirrorWaterExamItem | null {
  const rng = new SpatialSeededRandom(`${generationSeed}:mirror-water-exam-v2`);
  const reflection: Reflection = qlId === "SPA-QL-001" ? "MIRROR" : "WATER";
  const placement: Placement = reflection === "WATER"
    ? "WATER"
    : rng.pick<Placement>(["RIGHT", "RIGHT", "RIGHT", "RIGHT", "LEFT", "LEFT", "BELOW", "BELOW", "NONE"]);
  const axis = axisForPlacement(placement);

  const frame = rng.pick(FRAMES);
  const cells = rng.shuffle(frameCells(frame));
  const count = cells.length >= 3 ? rng.int(2, 3) : 2;
  const kinds = rng.shuffle(PART_KINDS).slice(0, count);
  const spec: FigureSpec = { frame, parts: kinds.map((kind, index) => randomPart(rng, kind, cells[index]!)) };

  const turning = spec.parts.map((part, index) => ({ part, index })).filter(({ part }) => partChangesUnder(part, axis));
  if (turning.length === 0) return null;

  const make = (id: string, nodes: SpatialNode[]) => finish(id, { minX: 0, minY: 0, ...FIGURE_BOX }, nodes);
  const original = make("original", drawFigure(spec, "NONE", "NONE", "NONE"));
  const correct = make("correct", drawFigure(spec, axis, axis, axis));
  const slipTarget = rng.pick(turning);
  const pool: Choice<FigureTrap>[] = [
    { trap: "OTHER_AXIS", scene: make("d", drawFigure(spec, otherAxis(axis), otherAxis(axis), otherAxis(axis))) },
    { trap: "HALF_TURN", scene: make("d", drawFigure(spec, "HALF_TURN", "HALF_TURN", "HALF_TURN")) },
    { trap: "MOVED_NOT_FLIPPED", scene: make("d", drawFigure(spec, axis, axis, "NONE")) },
    { trap: "FLIPPED_NOT_MOVED", scene: make("d", drawFigure(spec, "NONE", "NONE", axis)) },
    { trap: "ORIGINAL", scene: original },
  ];
  if (spec.parts.length >= 2 && turning.length >= 2) {
    pool.push({ trap: "SLIP", scene: make("d", drawFigure(spec, axis, axis, axis, slipTarget.index)), detail: { part: slipTarget.part.kind } });
  }
  const distractors = pickDistractors(rng, correct, pool, [["OTHER_AXIS"]]);
  if (!distractors) return null;
  const arranged = arrange(rng, generationSeed, correct, distractors);
  if (!arranged) return null;
  if (visualKey(original) === visualKey(correct)) return null;

  // the part we talk about: an arrow that turns, else a flag that turns, else any part that turns
  const preferred = turning.find(({ part }) => part.kind === "ARROW")
    ?? turning.find(({ part }) => part.kind === "FLAG")
    ?? turning[0]!;
  const key = preferred.part;
  const facts: FigureFacts = {
    reflection,
    placement,
    axis,
    keyPart: {
      kind: key.kind,
      from: key.cell,
      to: cellAfter(key.cell, axis),
      arrowFrom: key.kind === "ARROW" ? reflectArrow(key.variant, "NONE") : undefined,
      arrowTo: key.kind === "ARROW" ? reflectArrow(key.variant, axis) : undefined,
      changesShape: true,
    },
    answer: LETTERS[arranged.correctIndex]!,
    traps: trapsToExplain(arranged.placed, ["SLIP", "MOVED_NOT_FLIPPED", "FLIPPED_NOT_MOVED", "OTHER_AXIS", "HALF_TURN", "ORIGINAL"])
      .map((entry) => ({ letter: entry.letter, trap: entry.trap, part: entry.detail?.part })),
  };

  const mirror = mirrorLine(placement, FIGURE_BOX, 10);
  const stimulus = scene("stimulus", mirror.viewBox, [...drawFigure(spec, "NONE", "NONE", "NONE"), ...mirror.nodes]);
  return {
    qlId,
    generationSeed,
    mode: reflection === "MIRROR" ? `MIRROR_FIGURE_${placement}` : "WATER_FIGURE",
    stimulusScenes: [finish("stimulus", stimulus.viewBox, stimulus.nodes)],
    optionScenes: arranged.options,
    correctIndex: arranged.correctIndex,
    text: texts(facts, figureText),
  };
}

// -------------------------------------------------------------------- strings

type StringSubject = StringFacts["subject"];

function pickString(rng: SpatialSeededRandom, reflection: Reflection, subject: StringSubject): string {
  if (subject === "WORD") return rng.pick(reflection === "MIRROR" ? MIRROR_WORDS : WATER_WORDS);
  if (subject === "NUMBER") {
    const length = rng.int(6, 8);
    let text = rng.pick(NUMBER_DIGITS.filter((digit) => digit !== "0"));
    while (text.length < length) {
      const next = rng.pick(NUMBER_DIGITS);
      if (next !== text[text.length - 1]) text += next;
    }
    return text;
  }
  const length = rng.int(6, 8);
  const digits = rng.int(2, 3);
  const chosen = [
    ...rng.shuffle(CLUSTER_DIGITS).slice(0, digits),
    ...rng.shuffle(CLUSTER_LETTERS).slice(0, length - digits),
  ];
  return rng.shuffle(chosen).join("");
}

function placed(characters: readonly string[], flip: GlyphFlip): PlacedGlyph[] {
  return characters.map((character) => ({ character, flip }));
}

function stringItem(qlId: "SPA-QL-002" | "SPA-QL-005", generationSeed: string): MirrorWaterExamItem | null {
  const rng = new SpatialSeededRandom(`${generationSeed}:mirror-water-exam-v2`);
  const reflection: Reflection = qlId === "SPA-QL-002" ? "MIRROR" : "WATER";
  const placement: Placement = reflection === "WATER"
    ? "WATER"
    : rng.pick<Placement>(["RIGHT", "RIGHT", "RIGHT", "RIGHT", "BELOW", "BELOW", "NONE", "NONE"]);
  const axis = axisForPlacement(placement);
  const subject: StringSubject = reflection === "MIRROR"
    ? rng.pick<StringSubject>(["WORD", "WORD", "WORD", "COMBINATION", "COMBINATION"])
    : rng.pick<StringSubject>(["WORD", "WORD", "COMBINATION", "COMBINATION", "NUMBER"]);
  const text = pickString(rng, reflection, subject);
  const characters = [...text];

  const flipOf = (a: FlipAxis): GlyphFlip => a;
  const changing = characters.map((character, index) => ({ character, index })).filter(({ character }) => !glyphLooksSameAfter(character, flipOf(axis)));
  if (changing.length < 3) return null;

  const box = stringViewBox(characters.length);
  const make = (id: string, glyphs: PlacedGlyph[]) => finish(id, box, glyphNodes(glyphs));
  const lr = axis === "LEFT_RIGHT";
  const reversed = [...characters].reverse();
  const correctGlyphs = lr ? placed(reversed, "LEFT_RIGHT") : placed(characters, "TOP_BOTTOM");
  const correct = make("correct", correctGlyphs);

  const slip = rng.pick(changing);
  const slipGlyphs = correctGlyphs.map((glyph, position) => {
    const sourceIndex = lr ? characters.length - 1 - position : position;
    return sourceIndex === slip.index ? { character: glyph.character, flip: "NONE" as GlyphFlip } : glyph;
  });
  const swapCandidates = correctGlyphs
    .map((glyph, position) => ({ position, a: glyph.character, b: correctGlyphs[position + 1]?.character }))
    .filter((entry) => entry.b !== undefined && entry.a !== entry.b);
  const swap = swapCandidates.length ? rng.pick(swapCandidates) : null;
  const swapGlyphs = swap ? correctGlyphs.map((glyph, position) => (
    position === swap.position ? correctGlyphs[position + 1]! : position === swap.position + 1 ? correctGlyphs[position - 1]! : glyph
  )) : null;

  const pool: Choice<StringTrap>[] = [
    { trap: "SLIP", scene: make("d", slipGlyphs), detail: { chars: [slip.character] } },
    { trap: "HALF_TURN", scene: make("d", placed(reversed, "HALF_TURN")) },
  ];
  if (swapGlyphs && swap) {
    // name the swapped pair in reading order of the original text
    const pair = lr ? [swap.b!, swap.a] : [swap.a, swap.b!];
    pool.push({ trap: "SWAP_PAIR", scene: make("d", swapGlyphs), detail: { chars: pair } });
  }
  if (lr) {
    pool.push(
      { trap: "OTHER_AXIS", scene: make("d", placed(characters, "TOP_BOTTOM")) },
      { trap: "REVERSED_ONLY", scene: make("d", placed(reversed, "NONE")) },
      { trap: "FLIPPED_ONLY", scene: make("d", placed(characters, "LEFT_RIGHT")) },
    );
  } else {
    pool.push(
      { trap: "OTHER_AXIS", scene: make("d", placed(reversed, "LEFT_RIGHT")) },
      { trap: "WRONG_FLIP", scene: make("d", placed(characters, "LEFT_RIGHT")) },
      { trap: "REVERSED_AND_FLIPPED", scene: make("d", placed(reversed, "TOP_BOTTOM")) },
    );
  }
  const nearMiss: StringTrap[] = ["SLIP", "SWAP_PAIR"];
  const wrongRule: StringTrap[] = lr ? ["OTHER_AXIS", "REVERSED_ONLY", "FLIPPED_ONLY"] : ["OTHER_AXIS", "WRONG_FLIP", "REVERSED_AND_FLIPPED"];
  const distractors = pickDistractors(rng, correct, pool, [nearMiss, wrongRule]);
  if (!distractors) return null;
  const original = make("original", placed(characters, "NONE"));
  if (visualKey(original) === visualKey(correct)) return null;
  const arranged = arrange(rng, generationSeed, correct, distractors);
  if (!arranged) return null;

  const unchanged = [...new Set(characters.filter((character) => glyphLooksSameAfter(character, flipOf(axis))))];
  const facts: StringFacts = {
    reflection,
    placement,
    axis,
    subject,
    text,
    unchanged,
    example: changing[0]!.character,
    answer: LETTERS[arranged.correctIndex]!,
    traps: trapsToExplain(arranged.placed, ["SLIP", "SWAP_PAIR", "OTHER_AXIS", "REVERSED_ONLY", "FLIPPED_ONLY", "WRONG_FLIP", "REVERSED_AND_FLIPPED", "HALF_TURN"])
      .map((entry) => ({ letter: entry.letter, trap: entry.trap, chars: entry.detail?.chars })),
  };

  const mirror = mirrorLine(placement, box, 5, 0.6);
  const stimulusNodes = [...glyphNodes(placed(characters, "NONE")), ...mirror.nodes];
  return {
    qlId,
    generationSeed,
    mode: `${reflection}_${subject}_${placement}`,
    stimulusScenes: [finish("stimulus", mirror.viewBox, stimulusNodes)],
    optionScenes: arranged.options,
    correctIndex: arranged.correctIndex,
    text: texts(facts, stringText),
  };
}

// --------------------------------------------------------------------- clocks

const CLOCK_CENTRE = { x: 50, y: 50 };
const HOUR_HAND = { length: 22, width: 4.5 };
const MINUTE_HAND = { length: 33, width: 2.2 };

function handPoint(angle: number, length: number): SpatialPoint {
  const radians = (angle * Math.PI) / 180;
  return { x: Math.round((50 + length * Math.sin(radians)) * 1000) / 1000, y: Math.round((50 - length * Math.cos(radians)) * 1000) / 1000 };
}

function clockScene(id: string, hourAngle: number, minuteAngle: number): SpatialScene {
  const nodes: SpatialNode[] = [circle("face", CLOCK_CENTRE, 44, { strokeWidth: 2.2 })];
  nodes[0]!.role = "clock-face";
  for (let k = 0; k < 12; k += 1) {
    const quarter = k % 3 === 0;
    const tick = line(`tick-${k}`, handPoint(k * 30, quarter ? 35 : 39), handPoint(k * 30, 44), { strokeWidth: quarter ? 2.6 : 1.6, lineCap: "butt" });
    tick.role = "clock-tick";
    nodes.push(tick);
  }
  const hour = line("hour", CLOCK_CENTRE, handPoint(hourAngle, HOUR_HAND.length), { strokeWidth: HOUR_HAND.width });
  hour.role = "hour-hand";
  const minute = line("minute", CLOCK_CENTRE, handPoint(minuteAngle, MINUTE_HAND.length), { strokeWidth: MINUTE_HAND.width });
  minute.role = "minute-hand";
  const pivot = circle("pivot", CLOCK_CENTRE, 2.6, { fill: INK, strokeWidth: 1 });
  pivot.role = "clock-pivot";
  nodes.push(hour, minute, pivot);
  return finish(id, { minX: 0, minY: 0, width: 100, height: 100 }, nodes);
}

function imageAngle(angle: number, op: Op): number {
  const norm = (value: number) => ((value % 360) + 360) % 360;
  switch (op) {
    case "NONE": return norm(angle);
    case "LEFT_RIGHT": return norm(-angle);
    case "TOP_BOTTOM": return norm(180 - angle);
    case "HALF_TURN": return norm(angle + 180);
  }
}

function angleGap(a: number, b: number): number {
  const diff = Math.abs((((a - b) % 360) + 360) % 360);
  return Math.min(diff, 360 - diff);
}

function clockItem(generationSeed: string): MirrorWaterExamItem | null {
  const rng = new SpatialSeededRandom(`${generationSeed}:mirror-water-exam-v2`);
  const reflection: Reflection = rng.int(0, 2) === 0 ? "WATER" : "MIRROR";
  const axis: FlipAxis = reflection === "MIRROR" ? "LEFT_RIGHT" : "TOP_BOTTOM";
  const hour = rng.int(1, 12);
  const minute = rng.int(0, 11) * 5;
  const hourAngle = ((hour % 12) * 30 + minute / 2) % 360;
  const minuteAngle = minute * 6;
  if (angleGap(hourAngle, minuteAngle) < 18) return null;

  const at = (op: Op) => ({ hour: imageAngle(hourAngle, op), minute: imageAngle(minuteAngle, op) });
  const image = at(axis);
  const correct = clockScene("correct", image.hour, image.minute);
  const original = clockScene("original", hourAngle, minuteAngle);
  if (visualKey(original) === visualKey(correct)) return null;

  const other = at(otherAxis(axis));
  const half = at("HALF_TURN");
  const pool: Choice<ClockTrap>[] = [
    { trap: "OTHER_AXIS", scene: clockScene("d", other.hour, other.minute) },
    { trap: "HALF_TURN", scene: clockScene("d", half.hour, half.minute) },
    { trap: "ORIGINAL", scene: original },
    { trap: "SWAPPED_HANDS", scene: clockScene("d", image.minute, image.hour) },
  ];
  if (minute >= 15 && minute <= 45) {
    const wrongSide = imageAngle(((hour % 12) * 30 - minute / 2 + 360) % 360, axis);
    pool.push({ trap: "HOUR_SLIP", scene: clockScene("d", wrongSide, image.minute) });
  }
  const distractors = pickDistractors(rng, correct, pool, [["OTHER_AXIS", "ORIGINAL"], ["SWAPPED_HANDS", "HOUR_SLIP"]]);
  if (!distractors) return null;
  const arranged = arrange(rng, generationSeed, correct, distractors);
  if (!arranged) return null;

  const facts: ClockFacts = {
    reflection,
    hour,
    minute,
    hourAngle,
    minuteAngle,
    imageHourAngle: image.hour,
    imageMinuteAngle: image.minute,
    answer: LETTERS[arranged.correctIndex]!,
    traps: trapsToExplain(arranged.placed, ["HOUR_SLIP", "SWAPPED_HANDS", "OTHER_AXIS", "ORIGINAL", "HALF_TURN"])
      .map((entry) => ({ letter: entry.letter, trap: entry.trap })),
  };
  return {
    qlId: "SPA-QL-003",
    generationSeed,
    mode: reflection === "MIRROR" ? "MIRROR_CLOCK_DIAGRAM" : "WATER_CLOCK_DIAGRAM",
    stimulusScenes: [{ ...original, id: "stimulus" }],
    optionScenes: arranged.options,
    correctIndex: arranged.correctIndex,
    text: texts(facts, clockText),
  };
}

// ---------------------------------------------------------------------- entry

export function generateMirrorWaterExamItemV2(qlId: MirrorWaterExamQlId, seed: string): MirrorWaterExamItem {
  const base = String(seed ?? "").trim();
  if (!base) throw new Error("Mirror and Water Images generation requires an explicit seed.");
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const generationSeed = `${base}:${qlId}:X${attempt}`;
    const item = qlId === "SPA-QL-001" || qlId === "SPA-QL-004"
      ? figureItem(qlId, generationSeed)
      : qlId === "SPA-QL-003"
        ? clockItem(generationSeed)
        : stringItem(qlId, generationSeed);
    if (item && allValid(item)) return item;
  }
  throw new Error(`${qlId}/${base}: unable to generate a Mirror and Water Images question.`);
}

// Exposed for the stroke-level re-solve test.
export const MIRROR_WATER_EXAM_GEOMETRY = Object.freeze({ STRING_PAD, FIGURE_CENTRE, CLOCK_CENTRE });
