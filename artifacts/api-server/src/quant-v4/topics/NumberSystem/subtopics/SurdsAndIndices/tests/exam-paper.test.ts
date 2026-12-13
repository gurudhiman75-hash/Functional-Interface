import assert from "node:assert/strict";
import { generateSriQuestionStudioBatchV1 as generate } from "../question-studio-v1";
import { SRI_PERMANENT_ALLOCATION_V1 as allocations } from "../permanent-allocation-v1";

for (const packageId of [undefined, "SRI-001", "SRI-002"]) {
  const width = packageId ? 6 : 12;
  for (const difficulty of ["Mixed", "Easy", "Medium", "Hard"]) {
    const request = { packageId, difficulty, seed: "exam-mix", count: width };
    const batch = await generate(request);
    const { eligibleCheckpoints, coveredCheckpoints, missingCheckpoints } = batch.generationContext;
    if (difficulty === "Mixed") assert.equal(eligibleCheckpoints.length, width);
    assert.deepEqual(missingCheckpoints, []);
    assert.deepEqual(coveredCheckpoints, eligibleCheckpoints);
    assert.equal(
      new Set(batch.questions.slice(0, eligibleCheckpoints.length).map((q) => q.canonicalProblemId)).size,
      eligibleCheckpoints.length,
    );
    const short = await generate({ ...request, count: 2 });
    assert.deepEqual(short.questionPackages, batch.questionPackages.slice(0, 2));
    assert.equal(
      short.generationContext.missingCheckpoints.length,
      Math.max(0, eligibleCheckpoints.length - 2),
    );
  }
  if (packageId) {
    const full = await generate({ packageId, count: 29, seed: "all-ql" });
    assert.equal(new Set(full.questions.map((q) => q.qlId)).size, 29);
  }
}

const variants = new Set<string>(),
  members = new Set<string>();
let checked = 0;
for (const a of allocations) {
  for (let seed = 0; seed < 25; seed++) {
    const req = { packageId: a.packageId, questionLanguageId: a.qlId, count: 1, seed: "sample-" + seed };
    let reference: unknown;
    for (const language of ["en", "hi", "pa"] as const) {
      const result = await generate({ ...req, language });
      const q = result.questions[0]!,
        source = result.questionPackages[0]!;
      const text = [q.text, q.explanation, ...q.options].join("\n");
      members.add(source.sourceCandidateId);
      if (source.state.variant) variants.add(String(source.state.variant));
      assert.equal(q.canonicalProblemId, a.checkpointId);
      assert.equal(q.answer, q.options[q.correctIndex]);
      assert.equal(q.answer, q.packageExplanation.answer);
      assert.equal(new Set(q.options).size, 4);
      assert.equal(q.verification.solverVerifierAgree, true);
      assert.doesNotMatch(text, /NaN|Infinity|\[object|Given:|Asked:|Method:|दिया है:|ਪੁੱਛਿਆ ਹੈ:/u);
      const formulae = [...text.matchAll(/\\\((.*?)\\\)/g)].map((m) => m[1]!).sort();
      assert.ok(formulae.length);
      for (const f of formulae) {
        assert.doesNotMatch(f, /undefined|\\[()]|[ऀ-੿]/u);
        let level = 0;
        for (const ch of f) {
          if (ch === "{") level++;
          if (ch === "}") level--;
          assert.ok(level >= 0);
        }
        assert.equal(level, 0);
      }
      const prose = text.replace(/\\\(.*?\\\)/g, "");
      assert.doesNotMatch(prose, /[\\^{}]/u);
      if (language !== "en") assert.doesNotMatch(prose, /[A-HJ-Z]|[a-z]/u);
      const identity = [q.correctIndex, q.canonicalAnswer.key, source.state, formulae];
      if (reference) assert.deepEqual(identity, reference, a.qlId + "/" + seed);
      reference = identity;
      if (source.sourceCandidateId === "C009-H") assert.match(q.text, /A\+B\\sqrt/);
      if (source.sourceCandidateId === "C012-A") assert.ok(Number(source.state.radicand) <= 5000);
      if (source.sourceCandidateId === "C005-F") assert.ok(Number(source.state.product) < 10000);
      if (source.state.variant === "order-roots") {
        const { a, b, c } = source.state;
        const values = [Math.sqrt(+a!), Math.cbrt(+b!), Math.sqrt(Math.sqrt(+c!))];
        const expected = [0, 1, 2]
          .sort((i, j) => values[i]! - values[j]!)
          .map((i) => "ABC"[i])
          .join("<");
        assert.equal(q.answer, mathOrder(expected));
      }
      if (language === "en" && ["C007-D", "C007-E", "C008-H"].includes(source.sourceCandidateId)) {
        assert.equal(q.options.filter((o) => /irrational|surd/i.test(o)).length, 1);
      }
      checked++;
    }
  }
}
function mathOrder(order: string) {
  return "\\(" + order + "\\)";
}
assert.equal(members.size, 92);
assert.deepEqual([...variants].sort(), [
  "divide-roots",
  "like-square",
  "negative-tail",
  "order-roots",
  "reciprocal-sum",
  "remove-cross-term",
  "square-difference",
  "square-roots",
]);
console.log({ checked, members: members.size, variants: variants.size });
