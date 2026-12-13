import assert from "node:assert/strict";
import { DI011_CONTEXT_IDS, DI011_PAIR_KINDS, DI011_TASK_KINDS, DI011_TASK_KINDS_BY_PAIR, generateDi011MixedSet } from "./mixed-set";
import { renderDi011MixedSvg } from "./mixed-svg";
import { fmt } from "./common";
import type { Di011Lang } from "./types";

// DI-011 V2: five truly linked layouts. Every question must need both displays
// (or a rule printed under the chart), every stem must read like a printed exam
// question, and Hindi and Punjabi must be written in their own words.
const LANGS: Di011Lang[] = ["en", "hi", "pa"];
const SCRIPT: Record<Exclude<Di011Lang, "en">, RegExp> = { hi: /[ऀ-ॿ]/u, pa: /[਀-੿]/u };
const LATIN_WORD = /[A-Za-z]{2,}/u;
const pairs = new Set<string>(), tasks = new Set<string>(), contexts = new Set<string>();
const kindsPerSet: number[] = [];
let questions = 0;

for (let i = 0; i < 600; i++) {
  const seed = `DI-011-V2-STRESS-${i}`;
  const examProfile = i % 2 ? "BANKING_MAINS" : "BANKING_PRELIMS";
  const a = generateDi011MixedSet({ seed, examProfile });
  const b = generateDi011MixedSet({ seed, examProfile });
  assert.deepEqual(a, b, `${seed}: deterministic replay failed`);
  assert.equal(a.questions.length, 5);
  assert.deepEqual(
    a.questions.map((q) => q.difficulty),
    examProfile === "BANKING_MAINS" ? ["Medium", "Medium", "Hard", "Hard", "Hard"] : ["Easy", "Medium", "Medium", "Hard", "Hard"],
    `${seed}: difficulty plan`,
  );
  const s = a.stimulus;
  pairs.add(s.pairKind);
  contexts.add(`${s.pairKind}:${s.contextId}`);
  assert(DI011_CONTEXT_IDS[s.pairKind].includes(s.contextId), `${seed}: unknown context ${s.contextId}`);
  assert.equal(s.rows.length, 5);
  assert.equal(new Set(s.rows.map((r) => r.category)).size, 5, `${seed}: duplicate category`);
  assert.equal(new Set(a.questions.map((q) => `${q.kind}:${q.refs.join(",")}`)).size, 5, `${seed}: repeated question in one set`);
  kindsPerSet.push(new Set(a.questions.map((q) => q.kind)).size);

  for (const lang of LANGS) {
    const st = a.stimuli[lang];
    assert.equal(st.pairKind, s.pairKind);
    assert.deepEqual(st.rows.map((r) => [r.a, r.b, r.c]), s.rows.map((r) => [r.a, r.b, r.c]), `${seed}/${lang}: data differs between languages`);
    const svg = renderDi011MixedSvg(st);
    assert(svg.startsWith("<svg") && svg.includes(`data-pair-kind="${s.pairKind}"`) && svg.includes(`data-language="${lang}"`));
    assert(!svg.includes("undefined") && !svg.includes("NaN"), `${seed}/${lang}: broken chart text`);
    for (const row of st.rows) assert(svg.includes(row.category), `${seed}/${lang}: category not visible: ${row.category}`);
    for (const [side, d] of [["left", st.left], ["right", st.right]] as const) {
      for (const row of st.rows) {
        const raw = d.field === "split" ? `${row.b}:${row.c}` : String(d.field === "a" ? row.a : row.b);
        assert(svg.includes(`data-${side}-value="${raw}"`), `${seed}/${lang}: ${side} value not visible for ${row.category}`);
      }
    }
    if (s.total !== undefined) assert(svg.includes(fmt(s.total)), `${seed}/${lang}: printed total missing`);
    if (lang !== "en") {
      for (const text of [st.title, st.instruction, st.note ?? "", st.categoryHeader, st.left.title, st.right.title, st.left.header, st.right.header, ...st.rows.map((r) => r.category)]) {
        assert.doesNotMatch(text, LATIN_WORD, `${seed}/${lang}: English in chart text: ${text}`);
      }
      assert.match(st.title, SCRIPT[lang]);
    }
  }

  for (const q of a.questions) {
    questions++;
    tasks.add(q.kind);
    assert(DI011_TASK_KINDS_BY_PAIR[s.pairKind].includes(q.kind), `${seed}: ${q.kind} does not belong to ${s.pairKind}`);
    assert.equal(q.options.length, 5, `${seed}: expected five options`);
    assert.equal(new Set(q.options).size, 5, `${seed}: options must be unique`);
    assert.equal(q.options[q.correctIndex], q.answer, `${seed}: answer/index drift`);
    assert(q.stem.endsWith("?"), `${seed}: stem is not a question: ${q.stem}`);
    assert(!/^(Find|Add|Calculate|Compare|First|Then)\b/u.test(q.stem), `${seed}: instruction-style stem: ${q.stem}`);
    assert(!/≈|approximately|\$|\\\(|\\frac/u.test(q.stem + q.explanation.steps.join(" ")), `${seed}: approximate or raw LaTeX text`);
    assert(q.explanation.steps.length >= 2, `${seed}: explanation too thin`);
    const wholeAnswer = /^−?[\d,]+%?$/u.test(q.answer);
    if (wholeAnswer) for (const o of q.options) if (/^−?[\d,.]+%?$/u.test(o)) assert(!o.includes("."), `${seed}/${q.kind}: decimal distractor beside whole answer: ${o}`);
    // Every option has the same shape as the answer (a % beside a %, a ratio beside a ratio).
    const shape = (v: string) => (/^\d+:\d+$/u.test(v) ? "ratio" : v.endsWith("%") ? "pct" : /^−?[\d,.]+$/u.test(v) ? "num" : "label");
    assert.equal(new Set(q.options.map(shape)).size, 1, `${seed}/${q.kind}: mixed option shapes: ${q.options.join(" | ")}`);
    if (shape(q.answer) === "label") assert(q.options.every((o) => s.rows.some((r) => r.category === o)), `${seed}: label option is not a category`);

    // The answer appears in the last working line, in every language.
    const enLast = q.explanation.steps.at(-1)!;
    const bare = (v: string) => v.replace(/%$/u, "");
    if (shape(q.answer) !== "label") assert(enLast.replace(/\s/gu, "").includes(bare(q.answer).replace(/\s/gu, "")), `${seed}/${q.kind}: answer missing from last step: ${enLast}`);
    else assert(enLast.includes(q.answer), `${seed}/${q.kind}: answer missing from last step: ${enLast}`);

    for (const lang of ["hi", "pa"] as const) {
      const L = q.localized[lang];
      assert.equal(L.options.length, 5);
      assert.equal(new Set(L.options).size, 5, `${seed}/${lang}: options must be unique`);
      assert.equal(L.options[q.correctIndex], L.answer, `${seed}/${lang}: answer/index drift`);
      assert(L.stem.endsWith("?"), `${seed}/${lang}: stem is not a question: ${L.stem}`);
      assert.match(L.stem, SCRIPT[lang]);
      for (const text of [L.stem, L.answer, ...L.options, L.explanation.keyIdea, ...L.explanation.steps]) {
        assert.doesNotMatch(text, LATIN_WORD, `${seed}/${lang}/${q.kind}: English inside ${lang}: ${text}`);
      }
      assert.doesNotMatch(L.stem, /(ज्ञात कीजिए|निकालिए|जोड़िए|ਕੱਢੋ|ਜੋੜੋ|ਪਤਾ ਕਰੋ)/u, `${seed}/${lang}: instruction-style stem`);
      if (shape(q.answer) !== "label") {
        assert.equal(L.answer, q.answer, `${seed}/${lang}: numeric answer differs from English`);
        assert.deepEqual(L.options, q.options, `${seed}/${lang}: numeric options differ from English`);
        assert(L.explanation.steps.at(-1)!.replace(/\s/gu, "").includes(bare(q.answer).replace(/\s/gu, "")), `${seed}/${lang}/${q.kind}: answer missing from last step`);
      } else {
        assert(a.stimuli[lang].rows.some((r) => r.category === L.answer), `${seed}/${lang}: label answer not a category`);
        assert(L.explanation.steps.at(-1)!.includes(L.answer), `${seed}/${lang}/${q.kind}: answer missing from last step`);
      }
    }
  }
}

// Fixed-layout sweep: every context of every layout is reachable on request.
for (const pairKind of DI011_PAIR_KINDS) {
  for (const contextId of DI011_CONTEXT_IDS[pairKind]) {
    const set = generateDi011MixedSet({ seed: `DI-011-V2-CTX-${contextId}`, examProfile: "BANKING_MAINS", pairKind, contextId });
    assert.equal(set.stimulus.pairKind, pairKind);
    assert.equal(set.stimulus.contextId, contextId);
    contexts.add(`${pairKind}:${contextId}`);
  }
}

const allContexts = DI011_PAIR_KINDS.flatMap((p) => DI011_CONTEXT_IDS[p].map((c) => `${p}:${c}`));
assert.deepEqual([...pairs].sort(), [...DI011_PAIR_KINDS].sort(), "Not every linked layout was exercised.");
assert.deepEqual([...tasks].sort(), [...DI011_TASK_KINDS].sort(), "Not every DI-011 question type was exercised.");
assert.deepEqual([...contexts].sort(), allContexts.sort(), "Not every context was exercised.");
const meanKinds = kindsPerSet.reduce((x, y) => x + y, 0) / kindsPerSet.length;
assert(meanKinds >= 4.5, `Sets repeat question types too often (mean ${meanKinds})`);
console.log("DI011_MIXED_MULTI_CHART_V2", JSON.stringify({ sets: 600, questions, pairKinds: [...pairs].sort(), taskKinds: tasks.size, contexts: allContexts.length, meanDistinctKindsPerSet: Number(meanKinds.toFixed(2)), languages: LANGS }));
