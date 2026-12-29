import assert from "node:assert/strict";
import { GEO_EXAM_ADDITIONS_V1, geoExamAdditionsV1, localizeGeoExamAdditionV1 } from "./geo-exam-additions-v1";
import { knowledgeV1GeoLak001QuestionStudioAdapterV1 as lakes } from "../../question-studio/engines/knowledge-v1-geo-lak-001-adapter-v1";
import { knowledgeV1GeoRiv001QuestionStudioAdapterV1 as rivers } from "../../question-studio/engines/knowledge-v1-geo-riv-001-adapter-v1";

assert.equal(GEO_EXAM_ADDITIONS_V1.length, 22);
assert.equal(new Set(GEO_EXAM_ADDITIONS_V1.map((q) => q.questionId)).size, 22);
for (const addition of GEO_EXAM_ADDITIONS_V1) {
  assert.ok(addition.questionId.startsWith(`${addition.cpId}-X`));
  assert.ok(addition.cpId.startsWith(`${addition.packageId}-CP`));
  for (const language of ["en", "hi", "pa"] as const) {
    const surface = localizeGeoExamAdditionV1(addition.questionId, language)!;
    assert.equal(surface.options.length, 4);
    assert.equal(new Set(surface.options).size, 4);
    assert.equal(surface.canonicalAnswer, surface.options[addition.correctIndex]);
    const text = [surface.stem, ...surface.options, surface.explanation].join(" ");
    if (language === "hi") assert.ok(/[\u0900-\u097F]/.test(surface.stem) && !/[\u0A00-\u0A7F]/.test(text));
    if (language === "pa") assert.ok(/[\u0A00-\u0A7F]/.test(surface.stem) && !/[\u0900-\u0963]/.test(text));
  }
}
assert.equal(localizeGeoExamAdditionV1("GEO-RIV-001-CP001-Q001", "pa"), null);

// The adapters serve an addition's own text in every language, through both localizers.
for (const [adapter, packageId, count] of [[lakes, "GEO-LAK-001", 50], [rivers, "GEO-RIV-001", 50]] as const) {
  const ids = new Set(geoExamAdditionsV1(packageId).map((q) => q.questionId));
  let seen = 0;
  for (let draw = 0; draw < 40 && !seen; draw += 1) {
    const out = await adapter.generate({ packageId, language: "pa", count, seed: `geo-exam-additions-${draw}` });
    for (const q of out.questions) {
      const id = [...ids].find((known) => [q.sourceQuestionId, q.canonicalItemId, q.questionId].some((v) => String(v ?? "").startsWith(known)));
      if (!id) continue;
      seen += 1;
      assert.equal(q.stem, localizeGeoExamAdditionV1(id, "pa")!.stem);
      assert.equal((q.options as string[])[q.correctIndex as number], localizeGeoExamAdditionV1(id, "pa")!.canonicalAnswer);
    }
  }
  assert.ok(seen > 0, `${packageId}: no addition was served`);
}
