import assert from "node:assert/strict";
import { generateDi012Set, DI012_MODEL_KINDS } from "./advanced-missing-set";
import { localizeDi012Set } from "./localization-review-v1";
import { renderDi012TableHtml } from "./render-table";
import { generateDi012QuestionStudioBatch } from "./question-studio-adapter";

const SCRIPT = { "hi-IN": /[ऀ-ॿ]/u, "pa-IN": /[਀-੿]/u } as const;
const models = new Set<string>(), tasks = new Set<string>();
let checks = 0;
for (let i = 0; i < 400; i++) {
  const seed = `DI-012-HI-PA-COVERAGE-${i}`, source = generateDi012Set({ seed, examProfile: i % 2 ? "BANKING_MAINS" : "BANKING_PRELIMS" });
  models.add(source.stimulus.modelKind);
  for (const locale of ["hi-IN", "pa-IN"] as const) {
    const native = localizeDi012Set(source, locale); checks++;
    assert.deepEqual(native.fullTable, source.fullTable);
    assert.deepEqual(native.solution, source.solution);
    assert.deepEqual(native.questions.map((q) => [q.kind, q.answer, q.correctIndex, q.options, q.evidence]), source.questions.map((q) => [q.kind, q.answer, q.correctIndex, q.options, q.evidence]));
    const html = renderDi012TableHtml(native.stimulus);
    const visibleText = [native.stimulus.title, native.stimulus.instruction, native.stimulus.columnA, native.stimulus.columnB, native.stimulus.categoryHeader,
      native.stimulus.conditionHeader, native.stimulus.condition, ...native.stimulus.rows.map((r) => r.label), html.replace(/<[^>]+>/gu, " ")].join(" ");
    assert.doesNotMatch(visibleText, /[A-Za-z]/u, `${seed} ${locale}: Latin letters on the table: ${visibleText.match(/[A-Za-z][^ ]*/u)?.[0]}`);
    assert.match(native.stimulus.condition, SCRIPT[locale]);
    for (const q of native.questions) {
      tasks.add(q.kind);
      const text = [q.stem, q.explanation.keyIdea, ...q.explanation.steps, ...q.options].join(" ");
      assert.doesNotMatch(text, /[A-Za-z]/u, `${seed} ${locale}: Latin letters in ${q.kind}: ${text.match(/[A-Za-z][^ ]*/u)?.[0]}`);
      assert.match(q.stem, SCRIPT[locale]);
      assert(q.stem.endsWith("?"), `${locale}: ${q.stem}`);
      assert.doesNotMatch(q.stem + q.explanation.steps.join(" "), /(पहले|फिर|ज्ञात कीजिए|निकालिए|जोड़िए|लगभग|ਪਹਿਲਾਂ|ਫਿਰ|ਕੱਢੋ|ਜੋੜੋ|ਲਗਭਗ|का मान|ਦਾ ਮੁੱਲ)/u, `${locale}: ${q.stem}`);
      if (q.kind === "RECOVER_X" || q.kind === "RECOVER_Y") {
        const v = q.kind === "RECOVER_X" ? "x" : "y", row = native.stimulus.rows.find((r) => r.a === v || r.b === v)!;
        assert(q.stem.includes(row.label), `${locale}: recovery stem must name its row`);
      }
      assert.equal(q.options[q.correctIndex], q.answer);
    }
  }
}
assert.deepEqual([...models].sort(), [...DI012_MODEL_KINDS].sort());
assert.equal(tasks.size, 11);
const english = await generateDi012QuestionStudioBatch({ language: "en", count: 24, seed: "DI-012-ADAPTER-LOCALIZATION" });
for (const language of ["hi", "pa"] as const) {
  const localized = await generateDi012QuestionStudioBatch({ language, count: 24, seed: "DI-012-ADAPTER-LOCALIZATION" });
  assert.equal(localized.generationContext.language, language);
  assert.equal(localized.generationContext.questionBankWritable, false);
  assert.deepEqual(localized.questions.map((q: any) => q.answer), english.questions.map((q: any) => q.answer));
  for (const q of localized.questions) {
    assert.equal(q.language, language); assert.equal(q.testEligible, false); assert.equal(q.publiclyPublishable, false);
    assert.match(q.stimulusHtml, language === "hi" ? SCRIPT["hi-IN"] : SCRIPT["pa-IN"]);
  }
}
console.log("PASS_DI_012_HI_PA_NATIVE_V2", JSON.stringify({ sets: 400, parityChecks: checks, models: models.size, tasks: tasks.size }));
