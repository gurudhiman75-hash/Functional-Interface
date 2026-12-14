import assert from "node:assert/strict";
import { runPrb002Pipeline as run } from "./PRB-002";
import { renderProbabilityNativePreview as preview } from "./multilingual-runtime";
import { rational, rationalMathJax } from "./shared/rational";

const stems = new Set<string>();
for (let id = 801; id <= 824; id++) {
  const questionLanguageId = "PRB-QL-" + id,
    variants = new Set<string>();
  for (let i = 0; i < 60; i++) {
    const q = run("PRB-CP-009", {
      questionLanguageId,
      seed: "diversity:" + i,
      examProfile: i % 2 ? "BANKING_MAINS" : "SSC_CGL_JSO",
    });
    const p = q.parameters;
    assert(
      q.validation.valid,
      questionLanguageId +
        JSON.stringify(q.validation.checks.filter((c) => !c.passed)),
    );
    assert(
      q.independentVerification.matched &&
        q.independentVerification.method === "DIRECT_ENUMERATION",
    );
    assert.equal(q.options[q.correctIndex], q.answer);
    assert.equal(new Set(q.options).size, i % 2 ? 5 : 4);
    assert.equal(
      q.difficultyBand,
      (p.mockPolicy as { effectiveDifficulty: string }).effectiveDifficulty,
    );
    variants.add(q.stem);
    stems.add(q.stem);
    const total = Number(p.total),
      both = Number(p.overlap),
      atLeast = Number(p.aCount) + Number(p.bCount) - both;
    if ([807, 815, 823].includes(id)) {
      assert.equal(q.event.type, "INTERSECTION");
      assert(q.stem.includes(String(atLeast)));
    }
    if ([808, 816, 824].includes(id)) {
      assert(q.stem.includes(String(total - atLeast)));
      assert(q.stem.includes(String(both)));
      assert(
        q.answer.includes(rationalMathJax(rational(atLeast - both, total))),
      );
    }
    if (id === 805) assert(q.stem.includes("or neither"));
    for (const v of [
      q,
      ...(["hi", "pa"] as const).map((l) => preview(q, l).presentation),
    ]) {
      const lines = v.explanation.lines;
      assert.equal(lines[0]!.split(/[.।]\s+/).length, 2, lines[0]);
      assert(
        lines.at(-1)!.includes(q.answer) && lines.at(-2)!.includes(q.answer),
        questionLanguageId + lines.join(" "),
      );
      assert.doesNotMatch(
        lines.join(" "),
        /inclusion.exclusion|undefined|NaN|sample space|limits|reaching|ਸੰਦਰਭ ਬਣਾਈ|संदर्भ को/i,
      );
    }
  }
  assert(variants.size > 1, questionLanguageId);
}
console.log({ distinct: stems.size, questions: 24 * 60, views: 24 * 60 * 3 });
