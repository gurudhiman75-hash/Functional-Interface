import assert from "node:assert/strict";
import { runPrb002Pipeline as run } from "./PRB-002";
import { renderProbabilityNativePreview as preview } from "./multilingual-runtime";
import { rational, rationalMathJax } from "./shared/rational";

// Enumerate subsets directly. For ordered events count possible first/last
// choices or the two people's positions, independently of the factorial formulas.
function checkCounts(id: number, p: Readonly<Record<string, unknown>>) {
  const men = Number(p.men),
    women = Number(p.women),
    size = Number(p.committeeSize),
    people = Number(p.people);
  let hits = 0,
    total = 0;
  if (size) {
    function pick(start: number, left: number, female: number) {
      if (!left) {
        total++;
        if (
          [707, 715, 723].includes(id)
            ? female > 0
            : female === Number(p.requiredWomen)
        )
          hits++;
        return;
      }
      for (let i = start; i <= men + women - left; i++)
        pick(i + 1, left - 1, female + Number(i >= men));
    }
    pick(0, size, 0);
  } else if (p.positions) {
    hits = women;
    total = men + women;
  } else if (p.length) {
    for (let i = Number(p.minDigit); i <= Number(p.maxDigit); i++) {
      total++;
      if (i % 2 === 0) hits++;
    }
  } else if ([703, 711, 719].includes(id)) {
    hits = 1;
    total = people;
  } else
    for (let i = 0; i < people; i++)
      for (let j = 0; j < people; j++)
        if (i !== j) {
          total++;
          if ((Math.abs(i - j) === 1) === (id === 712)) hits++;
        }
  return { hits, total };
}
const stems = new Set<string>();
for (let id = 701; id <= 726; id++) {
  const questionLanguageId = "PRB-QL-" + id,
    variants = new Set<string>();
  for (let i = 0; i < 60; i++) {
    const q = run("PRB-CP-008", {
      questionLanguageId,
      seed: "diversity:" + i,
      examProfile: i % 2 ? "BANKING_MAINS" : "SSC_CGL_JSO",
    });
    const { hits, total } = checkCounts(id, q.parameters);
    const ratio = "\\(" + rationalMathJax(rational(hits, total)) + "\\)",
      reverse = [708, 716, 724].includes(id);
    assert(
      q.validation.valid,
      questionLanguageId +
        JSON.stringify(q.validation.checks.filter((c) => !c.passed)),
    );
    assert.equal(q.answer, reverse ? String(hits) : ratio);
    assert.equal(q.options[q.correctIndex], q.answer);
    assert.equal(new Set(q.options).size, i % 2 ? 5 : 4);
    assert.equal(
      q.difficultyBand,
      (q.parameters.mockPolicy as { effectiveDifficulty: string })
        .effectiveDifficulty,
    );
    variants.add(q.stem);
    stems.add(q.stem);
    const evidence = q.solver.evidence as {
      favourableOutcomeCount: string;
      totalOutcomeCount: string;
    };
    for (const v of [
      q,
      ...(["hi", "pa"] as const).map((l) => preview(q, l).presentation),
    ]) {
      const lines = v.explanation.lines;
      assert.equal(lines[0]!.split(/[.।]\s+/).length, 2, lines[0]);
      assert(
        lines.at(-1)!.includes(q.answer) && lines.at(-2)!.includes(q.answer),
        questionLanguageId,
      );
      if (reverse) assert(v.stem.includes(ratio));
      for (const count of [
        evidence.favourableOutcomeCount,
        evidence.totalOutcomeCount,
      ])
        assert(
          lines
            .slice(1, -1)
            .some(
              (l) =>
                l.includes("= " + count + ".") ||
                l.includes("= " + count + "।"),
            ),
          questionLanguageId + lines.join(" "),
        );
      assert.doesNotMatch(
        lines.join(" "),
        /undefined|NaN|symmetry|complement|sample space|unordered selection/i,
      );
    }
  }
  assert(variants.size > 1, questionLanguageId);
}
console.log({ distinct: stems.size, questions: 26 * 60, views: 26 * 60 * 3 });
