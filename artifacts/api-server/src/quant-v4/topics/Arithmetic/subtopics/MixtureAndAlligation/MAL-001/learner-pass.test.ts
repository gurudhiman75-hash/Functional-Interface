import assert from "node:assert/strict";
import { runMal001QuestionStudioPipeline as generate } from "./question-studio-adapter";

for (const language of ["en", "hi", "pa"] as const) {
  for (const [id, answer, calculation] of [
    [31, "40", String.raw`1-\frac{3}{4}`],
    [36, "160", String.raw`40 \div  \frac{1}{4}`],
    [62, "16", String.raw`\frac{x}{24}=\frac{48-x}{48}`],
    [65, "23", String.raw`\frac{35}{3}`],
    [66, "35", String.raw`\frac{100+x}{6x}`],
    [67, "75", "100 - 25 = 75"],
  ] as const) {
    const cp = id < 38 ? "MAL-CP-003" : "MAL-CP-006";
    const input = {
      questionLanguageId: "MAL-QL-0" + id,
      seed: "editor-0",
      language,
    };
    const before = generate(cp, { ...input, skipDisplayTidy: true });
    const after = generate(cp, input);
    assert.deepEqual(after.options, before.options);
    assert.equal(after.correctIndex, before.correctIndex);
    assert.equal(after.answer, before.answer);
    assert.equal(after.answer.match(/\d+/)?.[0], answer);
    const e = after.explanation as { lines: string[]; visibleLines?: string[] };
    const shown = (e.visibleLines ?? e.lines).join("\n");
    assert.ok(
      shown.replaceAll(" ", "").includes(calculation.replaceAll(" ", "")),
      shown,
    );
    assert.equal(e.lines.at(-1)?.endsWith(after.answer), true);
    assert.doesNotMatch(shown, /\b1x\b|NaN|undefined|Infinity/);
    if (id === 65) assert.ok(after.stem.includes(String.raw`11\,\frac{2}{3}`));
  }
  const reduced = generate("MAL-CP-006", {
    questionLanguageId: "MAL-QL-065",
    seed: "tidy:1",
    language,
  });
  assert.doesNotMatch(
    JSON.stringify(reduced.explanation),
    /37\s*:\s*24\s*=\s*37\s*:\s*24/,
  );
}
