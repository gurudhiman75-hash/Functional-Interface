import assert from "node:assert/strict";
import { GEO_001_QUESTION_STUDIO_CP_IDS, GEO_001_QUESTION_STUDIO_QL_IDS, generateGeo001StandardQuestionStudioBatch } from "../question-studio-standard-integration";
import { GEO_CP015_ENTRIES, GEO_CP015_MODES, generateGeoCp015Item, isGeoCp015Selector, type GeoCp015Lang } from "../geo-cp015-exam-gap-runtime";

const LANGS: readonly GeoCp015Lang[] = ["en", "hi", "pa"];
const near = (a: number, b: number, msg: string) => assert.ok(Math.abs(a - b) < 1e-6, `${msg}: ${a} vs ${b}`);
const dist = (p: number[], q: number[]) => Math.hypot(p[0]! - q[0]!, p[1]! - q[1]!);
const angleAt = (p: number[], q: number[], r: number[]) => {
  const a = [p[0]! - q[0]!, p[1]! - q[1]!], b = [r[0]! - q[0]!, r[1]! - q[1]!];
  return (Math.acos((a[0]! * b[0]! + a[1]! * b[1]!) / (Math.hypot(a[0]!, a[1]!) * Math.hypot(b[0]!, b[1]!))) * 180) / Math.PI;
};

// 1. shape: 9 modes x 3 difficulties, never part of the default Geometry chapter
assert.equal(GEO_CP015_ENTRIES.length, 27);
assert.equal(new Set(GEO_CP015_ENTRIES.map((e) => e.solveMode)).size, GEO_CP015_MODES.length);
assert.ok(isGeoCp015Selector("GEO-CP-015") && isGeoCp015Selector("GEO-003-QL-004") && !isGeoCp015Selector("GEO-CP-014"));
assert.equal(GEO_001_QUESTION_STUDIO_CP_IDS.length, 14, "GEO-CP-015 must not join the default CP list");
assert.equal(GEO_001_QUESTION_STUDIO_QL_IDS.length, 102, "default QL count must stay 102 (CP01-CP14 after the exam-pattern refinement)");
const normal = await generateGeo001StandardQuestionStudioBatch({ seed: "default-mix", count: 80, language: "en" });
assert.ok(normal.questions.every((q: any) => q.canonicalProblemId !== "GEO-CP-015"));

// 2. every item: 4 distinct options, correct index, worked explanation, no English prose in hi/pa, answer re-derived independently
for (const e of GEO_CP015_ENTRIES) {
  for (const language of LANGS) {
    for (let i = 0; i < 96; i++) {
      const q = generateGeoCp015Item({ qlId: e.qlId, seed: `t${i}`, language, index: i });
      assert.equal(new Set(q.options).size, 4, `${e.qlId} options`);
      assert.equal(q.options[q.correctIndex], q.answer);
      assert.ok(Math.abs(parseFloat(q.answer) - q.value) < 1e-9, `${e.qlId} rounded an exact answer`);
      assert.ok(q.explanationLines.length >= 2 && q.explanationLines.every((l) => l.trim().length > 8), `${e.qlId} explanation`);
      assert.ok(!/\d\.\d{3,}|NaN|undefined|Infinity/.test([q.stem, ...q.options, ...q.explanationLines].join(" ")), `${e.qlId} number formatting`);
      if (language !== "en") {
        const prose = [q.stem, ...q.explanationLines, ...q.theoremNames].join(" ").replace(/\b(cm|m|[A-Z]{1,6})\b/g, "");
        const leak = (prose.match(/[A-Za-z]{4,}/g) ?? []).filter((w) => w !== "Apollonius");
        assert.deepEqual(leak, [], `${e.qlId} ${language} English leak`);
      }
      if (language !== "en") continue;
      const p = q.params; const v = q.value;
      switch (e.solveMode) {
        case "findLadderPoleRightTriangleLength":
          if (p.L !== undefined) assert.ok(q.options.every(o => parseFloat(o) < p.L!), "height must be less than ladder length");
          if (p.L !== undefined) near(Math.sqrt(p.L! ** 2 - p.dist! ** 2), v, e.qlId);
          else if (p.x !== undefined) { near(p.x!, v, e.qlId); near((p.H! - p.x!) ** 2, p.x! ** 2 + p.g! ** 2, "broken pole closes"); }
          else near(dist([0, p.hA!], [p.gap!, p.hB!]), v, e.qlId);
          break;
        case "findAltitudeOrSegmentOnHypotenuse":
          if (p.p !== undefined) { const B = [p.p!, Math.sqrt(p.p! * p.q!)]; near(dist(B, [p.p!, 0]), v, e.qlId); near((B[0]! - 0) * (B[0]! - (p.p! + p.q!)) + B[1]! ** 2, 0, "B on the semicircle"); }
          else if (p.seg !== undefined) { near(p.a! ** 2 / p.c!, v, e.qlId); near(Math.hypot(p.a!, p.b!), p.c!, "hypotenuse"); }
          else { const c = Math.hypot(p.a!, p.b!); near((p.a! * p.b!) / c, v, e.qlId); }
          break;
        case "findRightTriangleInradiusCircumradius": {
          const { a, b, c } = p as Record<string, number>;
          if (p.area !== undefined) { const s = (a! + b! + c!) / 2; near(Math.sqrt(s * (s - a!) * (s - b!) * (s - c!)) / s, v, e.qlId); }
          else if (e.difficulty === "Easy") near(c! / 2, v, e.qlId);
          else near((a! * b!) / (a! + b! + c!), v, e.qlId);
          break;
        }
        case "findConcentricCircleChordRelation":
          if (p.ring !== undefined) near((p.chord! / 2) ** 2, v, e.qlId);
          else if (e.difficulty === "Easy") near(2 * Math.sqrt(p.R! ** 2 - p.rr! ** 2), v, e.qlId);
          else near(Math.hypot(p.rr!, p.h!), v, e.qlId);
          break;
        case "findCommonTangentLengthOrCentreDistance":
          if (p.a !== undefined) near(2 * Math.sqrt(p.a! * p.b!), v, e.qlId);
          else if (e.difficulty === "Easy") near(Math.sqrt(p.dd! ** 2 - (p.r1! - p.r2!) ** 2), v, e.qlId);
          else near(Math.sqrt(p.dd! ** 2 - (p.r1! + p.r2!) ** 2), v, e.qlId);
          break;
        case "findParallelChordsDistance":
          if (p.dist !== undefined) near(Math.sqrt(p.R! ** 2 - p.h! ** 2), v, e.qlId);
          else { const d1 = Math.sqrt(p.R! ** 2 - p.hA! ** 2), d2 = Math.sqrt(p.R! ** 2 - p.hh2! ** 2); near(p.opposite ? d1 + d2 : Math.abs(d1 - d2), v, e.qlId); }
          break;
        case "findRhombusTrapeziumLength":
          if (p.d1 !== undefined) near(Math.hypot(p.d1! / 2, p.d2! / 2), v, e.qlId);
          else if (p.rs !== undefined) near((p.a! - p.b!) / 2, v, e.qlId);
          else near((p.a! + p.b!) / 2, v, e.qlId);
          break;
        case "findTriangleCentreAngle": {
          const A = (p.A! * Math.PI) / 180, C = ((180 - p.A! - (p.A! <= 60 ? 70 : 62)) * Math.PI) / 180;
          const Ap = [1, 0], Bp = [Math.cos(2 * C), Math.sin(2 * C)], Cp = [Math.cos(2 * C + 2 * A), Math.sin(2 * C + 2 * A)], O = [0, 0];
          const H = [Ap[0]! + Bp[0]! + Cp[0]!, Ap[1]! + Bp[1]! + Cp[1]!];
          if (e.difficulty === "Easy") near(angleAt(Bp, O, Cp), v, e.qlId);
          else if (e.difficulty === "Medium") near(angleAt(Bp, H, Cp), v, e.qlId);
          else near(angleAt(O, Bp, Cp), v, e.qlId);
          break;
        }
        case "findMedianParallelogramRelation":
          if (p.sumSq !== undefined) {
            const x = p.x!, y = p.y!, z = p.z!; const cx = (x * x + y * y - z * z) / (2 * x), cy = Math.sqrt(y * y - cx * cx);
            const Ap = [0, 0], Bp = [x, 0], Cp = [cx, cy]; const mid = (P: number[], Q: number[]) => [(P[0]! + Q[0]!) / 2, (P[1]! + Q[1]!) / 2];
            near(dist(Ap, mid(Bp, Cp)) ** 2 + dist(Bp, mid(Ap, Cp)) ** 2 + dist(Cp, mid(Ap, Bp)) ** 2, v, e.qlId);
          } else if (p.c !== undefined) {
            const a = p.a!, b = p.b!, c = p.c!; const cx = (c * c + a * a - b * b) / (2 * a), cy = Math.sqrt(c * c - cx * cx);
            near(dist([cx, cy], [a / 2, 0]), v, e.qlId);
          } else {
            const a = p.a!, b = p.b!, d1 = p.d1!; const u = (d1 * d1 - a * a - b * b) / (2 * a), w = Math.sqrt(b * b - u * u);
            near(dist([a, 0], [u, w]), v, e.qlId);
          }
          break;
      }
    }
  }
}

// 3. Question Studio serves it only on explicit request
const byCp: any = await generateGeo001StandardQuestionStudioBatch({ canonicalProblemId: "GEO-CP-015", seed: "x", count: 9, language: "hi" });
assert.equal(byCp.questions.length, 9);
assert.ok(byCp.questions.every((q: any) => q.canonicalProblemId === "GEO-CP-015" && q.reviewOnly === true && q.packageId === "GEO-001" && q.language === "hi"));
const byQl: any = await generateGeo001StandardQuestionStudioBatch({ questionLanguageId: "GEO-003-QL-009", seed: "y", count: 3, language: "pa" });
assert.ok(byQl.questions.every((q: any) => q.qlId === "GEO-003-QL-009"));
const hard: any = await generateGeo001StandardQuestionStudioBatch({ canonicalProblemId: "GEO-CP-015", difficulty: "Hard", seed: "z", count: 6, language: "en" });
assert.ok(hard.questions.every((q: any) => q.difficulty === "Hard"));
await assert.rejects(() => generateGeo001StandardQuestionStudioBatch({ questionLanguageId: "GEO-003-QL-099", count: 1 }), /Unknown question language/);
await assert.rejects(() => generateGeo001StandardQuestionStudioBatch({
  canonicalProblemId: "GEO-CP-014", questionLanguageId: "GEO-003-QL-009",
}), /Unknown canonical problem/);
await assert.rejects(() => generateGeo001StandardQuestionStudioBatch({
  questionLanguageId: "GEO-003-QL-001", difficulty: "Hard",
}), /no QL matching/);
for (const difficulty of ["Easy", "moderate", "Hard", "Mixed"]) {
  const count = difficulty === "Mixed" ? 27 : 9;
  const request = { canonicalProblemId: "GEO-CP-015", difficulty, count, seed: "cp15-parity" };
  const baseline = await generateGeo001StandardQuestionStudioBatch({ ...request, language: "en" });
  assert.equal(new Set(baseline.questions.map(q => q.qlId)).size, count);
  for (const language of LANGS) {
    const batch = await generateGeo001StandardQuestionStudioBatch({ ...request, language });
    assert.equal(batch.questions.length, count);
    batch.questions.forEach((q, i) => {
      const en = baseline.questions[i]!;
      assert.equal(q.qlId, en.qlId);
      assert.deepEqual(q.options, en.options);
      assert.equal(q.correctIndex, en.correctIndex);
      if (difficulty !== "Mixed") assert.equal(q.difficulty, difficulty === "moderate" ? "Medium" : difficulty);
      assert.ok(!q.questionBankWritable && !q.testEligible && !q.publiclyPublishable);
    });
  }
}
console.log(JSON.stringify({ test: "geo-cp015-exam-gap-runtime", qls: GEO_CP015_ENTRIES.length, status: "PASS" }));
