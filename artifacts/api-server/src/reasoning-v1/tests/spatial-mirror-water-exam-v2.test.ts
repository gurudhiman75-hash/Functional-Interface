// Mirror and Water Images (SPA-QL-001..005) exam-standard runtime.
//
// The key check re-solves every question from the rendered SVG alone: it reads
// the stimulus strokes, decides the reflection from the printed stem and the
// drawn mirror line MN, reflects the strokes itself and confirms that exactly
// one option matches, and that it is the keyed answer. It does not use the
// generator's own geometry helpers.
import assert from "node:assert/strict";
import {
  generateSpatialProductionStudioBatchV9,
  generateSpatialProductionStudioQuestionV9,
} from "../foundation/spatial/spatial-question-studio-production-v9";
import { validateLearnerVisibleExplanationV2 } from "../foundation/spatial/gap-question-perceptual-v2";

const QLS = ["SPA-QL-001", "SPA-QL-002", "SPA-QL-003", "SPA-QL-004", "SPA-QL-005"] as const;
const LANGUAGES = ["en", "hi", "pa"] as const;
const SEEDS_PER_QL = Number(process.env.MIR_WAT_SEEDS ?? 160);

type Point = { x: number; y: number };
type Primitive =
  | { kind: "S"; style: string; a: Point; b: Point }
  | { kind: "C"; style: string; c: Point; r: number };

interface ParsedSvg {
  viewBox: { minX: number; minY: number; width: number; height: number };
  items: Array<{ role: string; primitive: Primitive }>;
}

function attr(tag: string, name: string): string | undefined {
  const match = new RegExp(`\\s${name}="([^"]*)"`).exec(tag);
  return match?.[1];
}

function num(tag: string, name: string): number {
  const value = Number(attr(tag, name));
  assert.ok(Number.isFinite(value), `missing numeric ${name} in ${tag.slice(0, 80)}`);
  return value;
}

function points(tag: string): Point[] {
  return (attr(tag, "points") ?? "").trim().split(/\s+/).map((pair) => {
    const [x, y] = pair.split(",").map(Number);
    return { x: x!, y: y! };
  });
}

function parseSvg(svg: string): ParsedSvg {
  const [minX, minY, width, height] = (attr(svg.slice(0, svg.indexOf(">")), "viewBox") ?? "").split(/\s+/).map(Number);
  const items: ParsedSvg["items"] = [];
  for (const match of svg.matchAll(/<(line|circle|polyline|polygon|path)\b[^>]*>/g)) {
    const tag = match[0];
    const kind = match[1];
    assert.notEqual(kind, "path", "mirror/water options are drawn with straight strokes and circles only");
    const role = attr(tag, "data-role") ?? kind!;
    const fill = attr(tag, "fill") ?? "none";
    const style = `${fill !== "none" && fill !== "transparent" ? "filled" : "open"}:${Number(attr(tag, "stroke-width") ?? 1).toFixed(2)}`;
    if (kind === "line") {
      items.push({ role, primitive: { kind: "S", style, a: { x: num(tag, "x1"), y: num(tag, "y1") }, b: { x: num(tag, "x2"), y: num(tag, "y2") } } });
    } else if (kind === "circle") {
      items.push({ role, primitive: { kind: "C", style, c: { x: num(tag, "cx"), y: num(tag, "cy") }, r: num(tag, "r") } });
    } else {
      const list = points(tag);
      const closed = kind === "polygon";
      const tagged = closed ? `${style}:polygon` : style;
      for (let index = 0; index < (closed ? list.length : list.length - 1); index += 1) {
        const a = list[index]!;
        const b = list[(index + 1) % list.length]!;
        if (Math.hypot(a.x - b.x, a.y - b.y) < 1e-6) continue;
        items.push({ role, primitive: { kind: "S", style: tagged, a, b } });
      }
    }
  }
  return { viewBox: { minX: minX!, minY: minY!, width: width!, height: height! }, items };
}

const TOLERANCE = 0.03;
const close = (a: Point, b: Point) => Math.abs(a.x - b.x) <= TOLERANCE && Math.abs(a.y - b.y) <= TOLERANCE;

function samePrimitive(left: Primitive, right: Primitive): boolean {
  if (left.kind !== right.kind || left.style !== right.style) return false;
  if (left.kind === "C" && right.kind === "C") return close(left.c, right.c) && Math.abs(left.r - right.r) <= TOLERANCE;
  if (left.kind === "S" && right.kind === "S") return (close(left.a, right.a) && close(left.b, right.b)) || (close(left.a, right.b) && close(left.b, right.a));
  return false;
}

/** Same drawing: every stroke and circle of one has a partner in the other. */
function sameDrawing(left: readonly Primitive[], right: readonly Primitive[]): boolean {
  if (left.length !== right.length) return false;
  const used = new Array(right.length).fill(false);
  for (const primitive of left) {
    const index = right.findIndex((candidate, at) => !used[at] && samePrimitive(primitive, candidate));
    if (index < 0) return false;
    used[index] = true;
  }
  return true;
}

function reflect(primitive: Primitive, axis: "LR" | "TB", centre: Point): Primitive {
  const map = (p: Point): Point => (axis === "LR" ? { x: 2 * centre.x - p.x, y: p.y } : { x: p.x, y: 2 * centre.y - p.y });
  return primitive.kind === "C"
    ? { ...primitive, c: map(primitive.c) }
    : { ...primitive, a: map(primitive.a), b: map(primitive.b) };
}

/** Decide the reflection only from what the learner sees: the English stem and the drawn MN line. */
function axisFromPrintedQuestion(stem: string, stimulus: ParsedSvg): "LR" | "TB" {
  if (/water image/i.test(stem)) return "TB";
  assert.match(stem, /mirror image/i);
  const mirror = stimulus.items.filter((item) => item.role === "mirror-line");
  if (/at MN as shown/.test(stem)) {
    assert.equal(mirror.length, 1, "a stem that says MN must draw the mirror line");
    assert.equal(stimulus.items.filter((item) => item.role === "mirror-label").length > 0, true, "M and N must be labelled");
    const line = mirror[0]!.primitive;
    assert.equal(line.kind, "S");
    if (line.kind !== "S") throw new Error("unreachable");
    const vertical = Math.abs(line.a.x - line.b.x) < 1e-6;
    const horizontal = Math.abs(line.a.y - line.b.y) < 1e-6;
    assert.ok(vertical !== horizontal, "MN is drawn straight up-down or straight across");
    return vertical ? "LR" : "TB";
  }
  assert.match(stem, /placed vertically to its right/);
  assert.equal(mirror.length, 0, "no MN line when the stem names the mirror's side");
  return "LR";
}

function resolve(question: { stem: string; stimulusSvgs: string[]; optionSvgs: string[] }): number[] {
  const stimulus = parseSvg(question.stimulusSvgs[0]!);
  const options = question.optionSvgs.map(parseSvg);
  const box = options[0]!.viewBox;
  for (const option of options) assert.deepEqual(option.viewBox, box, "options share one frame");
  const axis = axisFromPrintedQuestion(question.stem, stimulus);
  const centre = { x: box.minX + box.width / 2, y: box.minY + box.height / 2 };
  const object = stimulus.items.filter((item) => item.role !== "mirror-line" && item.role !== "mirror-label").map((item) => item.primitive);
  const image = object.map((primitive) => reflect(primitive, axis, centre));
  for (const option of options) {
    for (const item of option.items) assert.ok(item.role !== "mirror-line" && item.role !== "mirror-label", "options never show the mirror line");
  }
  return options.map((option, index) => (sameDrawing(image, option.items.map((item) => item.primitive)) ? index : -1)).filter((index) => index >= 0);
}

const LETTERS = ["A", "B", "C", "D"];
const results: Record<string, { items: number; slots: number[]; modes: Record<string, number> }> = {};

for (const qlId of QLS) {
  const summary = { items: 0, slots: [0, 0, 0, 0], modes: {} as Record<string, number> };
  results[qlId] = summary;
  for (let index = 0; index < SEEDS_PER_QL; index += 1) {
    const seed = `mir-wat-exam-${index}`;
    const byLanguage = LANGUAGES.map((language) => generateSpatialProductionStudioQuestionV9({ qlId, seed, language }) as any);
    const en = byLanguage[0];

    // 1. exactly one option is the true reflection, and it is the key
    assert.equal(en.optionSvgs.length, 4, `${qlId}/${seed}: SSC form has four options`);
    const matches = resolve(en);
    assert.deepEqual(matches, [en.correctIndex], `${qlId}/${seed}: re-solving from the picture must give only option ${en.answer}, got ${matches.map((m) => LETTERS[m]).join(",") || "none"}`);
    assert.equal(en.answer, LETTERS[en.correctIndex]);

    // 2. no two options look the same, and none is just the stimulus redrawn when that is the answer
    const parsedOptions = en.optionSvgs.map((svg: string) => parseSvg(svg).items.map((item) => item.primitive));
    for (let a = 0; a < 4; a += 1) for (let b = a + 1; b < 4; b += 1) {
      assert.ok(!sameDrawing(parsedOptions[a], parsedOptions[b]), `${qlId}/${seed}: options ${LETTERS[a]} and ${LETTERS[b]} look identical`);
    }

    // 3. the three languages show the same picture and the same key
    for (const localized of byLanguage.slice(1)) {
      assert.deepEqual(localized.stimulusSvgs, en.stimulusSvgs, `${qlId}/${seed}: stimulus differs by language`);
      assert.deepEqual(localized.optionSvgs, en.optionSvgs, `${qlId}/${seed}: options differ by language`);
      assert.equal(localized.correctIndex, en.correctIndex);
      assert.equal(localized.canonicalItemId, en.canonicalItemId);
      assert.equal(localized.mode, en.mode);
    }

    // 4. learner text
    assert.ok(validateLearnerVisibleExplanationV2(Object.values(en.explanation) as string[]).ok, `${qlId}/${seed}: English explanation names a visible feature and the decision`);
    for (const question of byLanguage) {
      const text = [question.stem, ...Object.values(question.explanation)].join(" ");
      const optionWord = question.language === "en" ? "[Oo]ption" : question.language === "hi" ? "विकल्प" : "ਵਿਕਲਪ";
      assert.match(question.explanation.application, new RegExp(`${optionWord} \\(?${question.answer}\\b`),
        `${qlId}/${seed}/${question.language}: the worked step names the answer option`);
      assert.doesNotMatch(text, /Option [1-4]\b|vector|glyph|orientation mark|secondary figure|undefined|NaN|\$|\\\(/, `${qlId}/${seed}/${question.language}: no internal or broken wording`);
      for (const part of Object.values(question.explanation) as string[]) assert.ok(part.trim().length > 20, `${qlId}/${seed}: explanation part too short`);
      if (question.language === "hi") {
        assert.match(question.stem, /[ऀ-ॿ]/);
        assert.ok(text.includes("।") && !/[.]\s*$/.test(question.stem), `${qlId}/${seed}: Hindi uses the danda`);
        assert.match(question.stem, /(दर्पण|जल) प्रतिबिंब/);
      }
      if (question.language === "pa") {
        assert.match(question.stem, /[਀-੿]/);
        assert.ok(text.includes("।") && !/[.]\s*$/.test(question.stem), `${qlId}/${seed}: Punjabi uses the danda`);
        assert.match(question.stem, /(ਦਰਪਣ|ਜਲ) ਪ੍ਰਤੀਬਿੰਬ/);
      }
      if (question.language !== "en") {
        // Latin letters only where the picture itself has them: option letters, M and N, or the printed word.
        const latin = text.match(/[A-Za-z]+/g) ?? [];
        for (const token of latin) assert.match(token, /^[A-Z0-9]+$|^L$/, `${qlId}/${seed}/${question.language}: stray English word '${token}'`);
      }
    }

    // 5. a clock explanation states the time the clock actually shows
    if (qlId === "SPA-QL-003") {
      const stimulus = parseSvg(en.stimulusSvgs[0]);
      const handAngle = (role: string) => {
        const hand = stimulus.items.find((item) => item.role === role)!.primitive;
        if (hand.kind !== "S") throw new Error("hand is a line");
        const tip = Math.hypot(hand.a.x - 50, hand.a.y - 50) > 1 ? hand.a : hand.b;
        return ((Math.atan2(tip.x - 50, 50 - tip.y) * 180) / Math.PI + 360) % 360;
      };
      const minuteMark = Math.round(handAngle("minute-hand") / 6) % 60;
      const hourAngle = handAngle("hour-hand");
      const hour = Math.round((hourAngle - minuteMark * 0.5 + 360) / 30) % 12 || 12;
      assert.ok(Math.abs(((hourAngle - minuteMark * 0.5 + 360) / 30) % 1) < 0.01 || Math.abs(((hourAngle - minuteMark * 0.5 + 360) / 30) % 1) > 0.99, `${qlId}/${seed}: hour hand sits where the minute hand says it should`);
      if (en.mode === "MIRROR_CLOCK_DIAGRAM") {
        const shown = /The clock shows (\d{1,2}):(\d{2})/.exec(en.explanation.observation);
        assert.ok(shown, `${qlId}/${seed}: mirror clock explanation states the time`);
        assert.equal(Number(shown[2]), minuteMark, `${qlId}/${seed}: minutes in text match the drawn minute hand`);
        assert.equal(Number(shown[1]), hour, `${qlId}/${seed}: hour in text matches the drawn hour hand`);
        const total = (720 - ((hour % 12) * 60 + minuteMark)) % 720;
        const expected = `${Math.floor(total / 60) || 12}:${String(total % 60).padStart(2, "0")}`;
        assert.ok(en.explanation.application.includes(`= ${expected}`), `${qlId}/${seed}: mirror time ${expected} in the worked step`);
      } else {
        assert.equal(en.mode, "WATER_CLOCK_DIAGRAM");
        assert.ok(en.explanation.observation.includes(`minute hand points at ${minuteMark / 5 || 12}`), `${qlId}/${seed}: water clock explanation reads the minute hand correctly`);
      }
    }

    summary.items += 1;
    summary.slots[en.correctIndex] += 1;
    summary.modes[en.mode] = (summary.modes[en.mode] ?? 0) + 1;
  }
}

// 6. the answer letter is spread evenly (a past review found an A, B, C, D cycle in a spatial chapter)
for (const [qlId, summary] of Object.entries(results)) {
  for (const count of summary.slots) {
    const share = count / summary.items;
    assert.ok(share > 0.15 && share < 0.35, `${qlId}: answer slot share ${share.toFixed(2)} is uneven (${summary.slots.join("/")})`);
  }
}

// 7. every exam form is generated
const modes = Object.values(results).flatMap((summary) => Object.keys(summary.modes));
for (const required of [
  "MIRROR_FIGURE_RIGHT", "MIRROR_FIGURE_LEFT", "MIRROR_FIGURE_BELOW", "MIRROR_FIGURE_NONE", "WATER_FIGURE",
  "MIRROR_WORD_RIGHT", "MIRROR_WORD_BELOW", "MIRROR_WORD_NONE",
  "MIRROR_COMBINATION_RIGHT", "MIRROR_COMBINATION_BELOW",
  "WATER_WORD_WATER", "WATER_COMBINATION_WATER", "WATER_NUMBER_WATER",
  "MIRROR_CLOCK_DIAGRAM", "WATER_CLOCK_DIAGRAM",
]) {
  assert.ok(modes.includes(required), `exam form ${required} is never generated`);
}

// 8. Question Studio batches stay unique
for (const qlId of QLS) {
  for (const language of LANGUAGES) {
    const batch = generateSpatialProductionStudioBatchV9({ seed: `batch-${qlId}`, count: 20, qlId, language });
    assert.equal(batch.questions.length, 20);
    assert.equal(new Set(batch.questions.map((question) => question.contentFingerprint)).size, 20);
    assert.equal(new Set(batch.questions.map((question) => question.optionSvgs.join("|"))).size, 20, `${qlId}/${language}: batch repeats a question`);
  }
}

console.log(JSON.stringify({
  ok: true,
  authority: "MIR-WAT-EXAM-V2",
  itemsResolvedPerQl: SEEDS_PER_QL,
  languages: LANGUAGES,
  answerSlots: Object.fromEntries(Object.entries(results).map(([qlId, summary]) => [qlId, summary.slots])),
  modes: Object.fromEntries(Object.entries(results).map(([qlId, summary]) => [qlId, summary.modes])),
}, null, 2));
