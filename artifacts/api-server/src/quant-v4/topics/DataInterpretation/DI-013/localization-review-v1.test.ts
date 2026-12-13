import assert from "node:assert/strict";
import { DI013_TASKS, generateDi013RadarSet } from "./radar-set";
import { localizeDi013Set } from "./localization-review-v1";
import { generateDi013QuestionStudioBatch } from "./question-studio-adapter";

const BANNED = /(पहले|फिर|ज्ञात कीजिए|निकालिए|जोड़िए|लगभग|कुल योग|के मान|का मान|ਪਹਿਲਾਂ|ਫਿਰ|ਕੱਢੋ|ਜੋੜੋ|ਲਗਭਗ|ਕੁੱਲ ਜੋੜ|ਦਾ ਮੁੱਲ|ਦੇ ਮੁੱਲ)/u;
let checks = 0;
for (const locale of ["hi-IN", "pa-IN"] as const) {
  const script = locale === "hi-IN" ? /[ऀ-ॿ]/u : /[਀-੿]/u;
  const tasks = new Set<string>();
  for (let i = 0; i < 400; i++) {
    const source = generateDi013RadarSet({ seed: `DI013-LOCALIZATION-${i}`, examProfile: i % 2 ? "BANKING_MAINS" : "BANKING_PRELIMS" });
    const set = localizeDi013Set(source, locale);
    checks++;
    const st = set.stimulus;
    const visible = [st.title, st.instruction, st.seriesALabel, st.seriesBLabel, st.unit, ...st.points.map((p) => p.category),
      ...set.questions.flatMap((q) => [q.stem, ...q.options, q.explanation.keyIdea, ...q.explanation.steps])];
    for (const text of visible) {
      assert.doesNotMatch(text, /[A-Za-z]/u, `${locale} ${set.seed}: Latin letters in "${text}"`);
      assert.doesNotMatch(text, BANNED, `${locale} ${set.seed}: banned wording in "${text}"`);
    }
    assert.match(st.title, script);
    for (const [n, q] of set.questions.entries()) {
      tasks.add(q.kind);
      const o = source.questions[n]!;
      assert.equal(q.kind, o.kind); assert.equal(q.correctIndex, o.correctIndex); assert.equal(q.options[q.correctIndex], q.answer);
      if (/^\d/u.test(o.answer)) { assert.equal(q.answer, o.answer); assert.deepEqual(q.options, o.options); }
      else assert.equal(q.answer, st.points[source.stimulus.points.findIndex((p) => p.category === o.answer)]!.category);
      assert.match(q.stem, script); assert(q.stem.endsWith("?"), `${locale}: ${q.stem}`);
      const last = q.explanation.steps[q.explanation.steps.length - 1]!;
      assert(last.replace(/\s/gu, "").includes(q.answer.replace(/\s/gu, "")), `${locale} ${q.kind}: last step lacks the answer`);
    }
  }
  assert.deepEqual([...tasks].sort(), [...DI013_TASKS].sort());
}
for (const language of ["hi", "pa"] as const) {
  const en = await generateDi013QuestionStudioBatch({ seed: "DI013-LOC-ADAPTER", count: 40, language: "en" });
  const nat = await generateDi013QuestionStudioBatch({ seed: "DI013-LOC-ADAPTER", count: 40, language });
  nat.questions.forEach((q: any, i: number) => {
    const o = en.questions[i]!;
    assert.equal(q.language, language); assert.equal(q.taskKind, o.taskKind); assert.equal(q.correctIndex, o.correctIndex);
    assert.doesNotMatch(q.stem + q.options.join(" ") + q.explanation, /[A-Za-z]/u);
  });
}
console.log("PASS_DI_013_HI_PA_NATIVE_V2", JSON.stringify({ parityChecks: checks }));
