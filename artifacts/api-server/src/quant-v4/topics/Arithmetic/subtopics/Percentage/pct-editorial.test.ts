import { PCT_007_EXTRA_DEFINITIONS } from "./PCT-007/foundation/exam-extras";
import assert from "node:assert/strict";
import { runPct001Pipeline } from "./PCT-001";
import { runPct002Pipeline } from "./PCT-002";
import { runPct005Pipeline } from "./PCT-005";
import { runPct006Pipeline } from "./PCT-006";
import { runPct007Pipeline } from "./PCT-007";
import { toQuestionStudioPreview } from "../../../../generation-engine-core";

for (const language of ["en", "hi", "pa"] as const) {
  for (const id of ["050", "150", "250", "350", "450"]) {
    const seed = "brine-" + id;
    const p = runPct001Pipeline("PCT-CP-006", { language, seed, questionLanguageId: "PCT-QL-" + id });
    const v = p.parameters.variables;
    const start = Number(v.totalMixture);
    const added = Number(p.solver.numericAnswer);
    assert(Number(v.newRate) <= 25 && added > 0 && Number.isInteger(added));
    assert.equal(start * Number(v.percentageRate) + 100 * added, (start + added) * Number(v.newRate));
    assert.doesNotMatch(p.stem, /litres|लीटर|ਲੀਟਰ/);
  }

  for (const id of ["050", "150"]) {
    const p = runPct002Pipeline("PCT-CP-010", { language, seed: "counts", questionLanguageId: "PCT-QL-" + id });
    assert.doesNotMatch(p.explanation.lines.join(" "), /₹|Rs\./);
  }

  // The first change is a rise and the second a fall. Undo the fall first.
  const seed = "pct-reaudit:PCT-005:PCT-QL-014:0";
  const p = runPct005Pipeline("PCT-CP-007", { language, seed, questionLanguageId: "PCT-QL-014" });
  const steps = p.explanation.lines.join(" ");
  assert.match(steps, /562\.5.*625.*500/);
  assert.equal(p.solver.numericAnswer, 500);

  const comparison = runPct006Pipeline("PCT-CP-007", {
    language, seed: "pct-reaudit:PCT-006:PCT-QL-301:0", questionLanguageId: "PCT-QL-301",
  });
  assert.match(comparison.explanation.lines.join(" "), /6000.*120.*7200.*8000.*125.*10000.*2800/);
  const marks = runPct007Pipeline("PCT-CP-002", {
    language, seed: "pct-reaudit:PCT-007:PCT-QL-502:0", questionLanguageId: "PCT-QL-502",
  });
  const preview = toQuestionStudioPreview(marks, { seed: marks.questionId });
  assert.doesNotMatch(preview.explanation, /35\\%=70/);
  assert.match(preview.explanation, /20\+50=70/);
}
for (const id of ["007", "008", "081", "086"]) {
  for (let i = 0; i < 32; i++) {
    const question = runPct002Pipeline("PCT-CP-004", {
      seed: `different-amounts:${i}`, questionLanguageId: "PCT-QL-" + id,
    });
    const { knownValue, targetValue } = question.parameters.variables;
    assert.notEqual(knownValue, targetValue, question.stem);
  }
}

const cricket = PCT_007_EXTRA_DEFINITIONS.find(def => def.questionLanguageId === "PCT-QL-510")!;
assert(cricket.cases.length >= 10);
for (const data of cricket.cases) {
  const score = Number(data.baseValue);
  const fours = score * Number(data.rate1) / 400;
  const sixes = score * Number(data.rate2) / 600;
  assert(Number.isInteger(fours) && Number.isInteger(sixes));
  assert.equal(cricket.run(data).value, score - 4 * fours - 6 * sixes);
}

for (const language of ["hi", "pa"] as const) {
  for (const [id, topic] of [["030", /चौड़ाई|ਚੌੜਾਈ/], ["031", /समय|ਸਮੇਂ/], ["034", /मज़दूरी|ਮਜ਼ਦੂਰੀ/]] as const) {
    const p = runPct001Pipeline("PCT-CP-004", { language, seed: "topic", questionLanguageId: "PCT-QL-" + id });
    const text = p.explanation.lines.join(" ");
    assert.match(text, topic);
    assert.doesNotMatch(text, /खपत|ਖਪਤ|अब गणना करें|ਹੁਣ ਗਣਨਾ ਕਰੋ|\{answer\}/);
  }

  const change = runPct006Pipeline("PCT-CP-009", {
    language, seed: "pct-reaudit:PCT-006:PCT-QL-442:0", questionLanguageId: "PCT-QL-442",
  });
  assert.match(change.stem, /प्रतिशत अंकों|ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਾਂ/);
  assert.match(change.explanation.lines.join(" "), /50-40=10.*10.*40.*25/);

  const drying = runPct007Pipeline("PCT-CP-006", {
    language, seed: "pct-reaudit:PCT-007:PCT-QL-251:0", questionLanguageId: "PCT-QL-251",
  });
  assert.match(drying.explanation.lines.join(" "), /70.*30.*75.*40/);
  assert.equal(drying.solver.numericAnswer, 40);
}
console.log("Percentage editorial regressions passed in all three languages.");
